import { useMemo, useState } from 'react';
import {
  CRM_SOURCES,
  formatNPR,
  isPassportExpiringSoon,
} from './crmConstants';

const STAGE_WEIGHTS = {
  New: 0.15,
  Contacted: 0.3,
  Quoted: 0.55,
  'Visa / Docs': 0.75,
  Booked: 1.0,
  Lost: 0,
};

const QUICK_AI_QUESTIONS = [
  'Which high-value deals need attention today?',
  'What is our weighted revenue forecast?',
  'Show pending payment balances',
  'Which lead source performs best?',
  'Any passport or visa risks?',
];

export default function CrmInsights({ leads, onSelectLead }) {
  const [question, setQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState(null);

  const analysis = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const active = leads.filter((l) => l.stage !== 'Lost');
    const booked = leads.filter((l) => l.stage === 'Booked');

    // Weighted revenue & profit forecast
    const weightedRevenue = Math.round(
      active.reduce(
        (sum, l) => sum + (Number(l.estimatedValue) || 0) * (STAGE_WEIGHTS[l.stage] ?? 0.2),
        0
      )
    );
    const weightedProfit = Math.round(
      active.reduce((sum, l) => {
        const profit = (Number(l.estimatedValue) || 0) - (Number(l.supplierCost) || 0);
        return sum + Math.max(0, profit) * (STAGE_WEIGHTS[l.stage] ?? 0.2);
      }, 0)
    );

    // Top source by booked revenue or lead count
    const sourceStats = CRM_SOURCES.map((src) => {
      const items = leads.filter((l) => l.source === src);
      const won = items.filter((l) => l.stage === 'Booked');
      const rev = won.reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
      const conv = items.length ? Math.round((won.length / items.length) * 100) : 0;
      return { src, count: items.length, won: won.length, rev, conv };
    }).filter((s) => s.count > 0);
    const bestSource = [...sourceStats].sort((a, b) => b.rev - a.rev || b.conv - a.conv)[0] || null;

    // Actionable recommendations
    const recommendations = [];

    const dueHighValue = active
      .filter((l) => l.stage !== 'Booked' && l.followUpDate && l.followUpDate <= today)
      .sort((a, b) => (Number(b.estimatedValue) || 0) - (Number(a.estimatedValue) || 0));
    dueHighValue.slice(0, 2).forEach((l) => {
      recommendations.push({
        id: `rec-due-${l.id}`,
        severity: 'high',
        icon: 'priority_high',
        title: `Follow up with ${l.name} (${formatNPR(l.estimatedValue)})`,
        detail: `${l.destination} is in "${l.stage}" and follow-up was due ${l.followUpDate}.`,
        lead: l,
      });
    });

    const unpaidBooked = booked.filter(
      (l) => (Number(l.estimatedValue) || 0) > (Number(l.paidAmount) || 0)
    );
    unpaidBooked.slice(0, 2).forEach((l) => {
      const due = (Number(l.estimatedValue) || 0) - (Number(l.paidAmount) || 0);
      recommendations.push({
        id: `rec-pay-${l.id}`,
        severity: 'medium',
        icon: 'payments',
        title: `Collect ${formatNPR(due)} balance from ${l.name}`,
        detail: `Booking confirmed for ${l.destination}; ${formatNPR(l.paidAmount)} paid so far.`,
        lead: l,
      });
    });

    const passportRisks = active.filter((l) => isPassportExpiringSoon(l.visaInfo?.passportExpiry));
    passportRisks.forEach((l) => {
      recommendations.push({
        id: `rec-pass-${l.id}`,
        severity: 'high',
        icon: 'badge',
        title: `Passport expiry alert for ${l.name}`,
        detail: `Expires ${l.visaInfo?.passportExpiry} — verify 6-month rule before visa filing.`,
        lead: l,
      });
    });

    const unassigned = active.filter((l) => !l.assignedTo || l.assignedTo === 'Unassigned');
    unassigned.slice(0, 2).forEach((l) => {
      recommendations.push({
        id: `rec-assign-${l.id}`,
        severity: 'low',
        icon: 'person_add',
        title: `Assign specialist to ${l.name}`,
        detail: `New ${l.source} lead for ${l.destination} is currently unassigned.`,
        lead: l,
      });
    });

    return {
      activeCount: active.length,
      bookedCount: booked.length,
      weightedRevenue,
      weightedProfit,
      bestSource,
      recommendations,
      unpaidBooked,
      dueHighValue,
      passportRisks,
    };
  }, [leads]);

  const answerQuestion = (rawQuery) => {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return;

    if (q.includes('forecast') || q.includes('revenue') || q.includes('profit')) {
      setAiAnswer({
        headline: 'Weighted Revenue & Profit Forecast',
        summary: `Based on current pipeline stages, projected revenue is ${formatNPR(
          analysis.weightedRevenue
        )} with an estimated net profit of ${formatNPR(analysis.weightedProfit)} across ${
          analysis.activeCount
        } active deals.`,
        leads: leads.filter((l) => l.stage !== 'Lost' && l.stage !== 'Booked').slice(0, 3),
      });
      return;
    }

    if (q.includes('balance') || q.includes('payment') || q.includes('due') && q.includes('pay')) {
      const totalDue = analysis.unpaidBooked.reduce(
        (s, l) => s + Math.max(0, (Number(l.estimatedValue) || 0) - (Number(l.paidAmount) || 0)),
        0
      );
      setAiAnswer({
        headline: 'Pending Payment Balances',
        summary:
          analysis.unpaidBooked.length > 0
            ? `${analysis.unpaidBooked.length} booked client(s) have a total remaining balance of ${formatNPR(
                totalDue
              )}.`
            : 'All booked clients have paid in full.',
        leads: analysis.unpaidBooked,
      });
      return;
    }

    if (q.includes('source') || q.includes('channel') || q.includes('roi') || q.includes('best')) {
      setAiAnswer({
        headline: 'Top Performing Lead Channel',
        summary: analysis.bestSource
          ? `${analysis.bestSource.src} is your strongest channel with ${analysis.bestSource.count} lead(s), ${analysis.bestSource.won} booking(s) (${analysis.bestSource.conv}% conversion), and ${formatNPR(
              analysis.bestSource.rev
            )} in booked revenue.`
          : 'Not enough lead source data yet.',
        leads: analysis.bestSource
          ? leads.filter((l) => l.source === analysis.bestSource.src).slice(0, 3)
          : [],
      });
      return;
    }

    if (q.includes('passport') || q.includes('visa') || q.includes('risk')) {
      const visaLeads = leads.filter((l) => l.stage === 'Visa / Docs');
      setAiAnswer({
        headline: 'Passport & Visa Risk Scan',
        summary: `Found ${analysis.passportRisks.length} passport validity warning(s) (< 6 months) and ${visaLeads.length} active file(s) currently in Visa / Docs stage.`,
        leads: [...analysis.passportRisks, ...visaLeads].slice(0, 4),
      });
      return;
    }

    // Default: high-value deals needing attention
    const topDeals = leads
      .filter((l) => l.stage !== 'Lost' && l.stage !== 'Booked')
      .sort((a, b) => (Number(b.estimatedValue) || 0) - (Number(a.estimatedValue) || 0))
      .slice(0, 4);
    setAiAnswer({
      headline: 'Priority Deals Requiring Action',
      summary: `You have ${analysis.dueHighValue.length} follow-up(s) due today/overdue. Focusing on the top ${topDeals.length} open deals represents ${formatNPR(
        topDeals.reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0)
      )} in potential bookings.`,
      leads: topDeals,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    answerQuestion(question);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* AI Forecast Banner */}
      <div className="bg-deep-midnight-blue text-white rounded-md p-6 border border-champagne-gold/40 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2 flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-champagne-gold/20 border border-champagne-gold/50 text-champagne-gold font-label text-label-sm font-bold uppercase">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              auto_awesome
            </span>
            <span>Suvayatra AI CRM Insights</span>
          </div>
          <h2 className="font-headline text-headline-md font-bold text-white">
            Smart Pipeline Forecast &amp; Next Best Actions
          </h2>
          <p className="font-body text-body-md text-soft-sky-blue">
            Live analysis of your {leads.length} CRM leads, stage conversion probabilities, payment balances, and visa readiness.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-light-primary-container/90 border border-champagne-gold/30 rounded-md p-3.5">
            <span className="font-label text-[11px] font-bold text-champagne-gold uppercase">
              Weighted Forecast
            </span>
            <p className="font-headline text-title-lg font-bold text-white mt-1 tabular-nums">
              {formatNPR(analysis.weightedRevenue)}
            </p>
          </div>
          <div className="bg-light-primary-container/90 border border-champagne-gold/30 rounded-md p-3.5">
            <span className="font-label text-[11px] font-bold text-champagne-gold uppercase">
              Projected Profit
            </span>
            <p className="font-headline text-title-lg font-bold text-emerald-300 mt-1 tabular-nums">
              {formatNPR(analysis.weightedProfit)}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive AI Q&A Copilot */}
      <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col gap-4 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px] text-deep-midnight-blue" aria-hidden="true">
            psychology
          </span>
          <h3 className="font-headline text-headline-sm font-bold text-deep-midnight-blue">
            Ask AI About Your Pipeline
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask e.g. 'What is our revenue forecast?' or 'Show pending balances'..."
            className="flex-1 rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 font-body text-body-md text-slate-900 focus:border-deep-midnight-blue focus:ring-1 focus:ring-deep-midnight-blue"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 bg-deep-midnight-blue text-champagne-gold px-5 py-2.5 rounded font-label text-label-md font-bold hover:bg-light-primary-container transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              auto_awesome
            </span>
            <span>Analyze</span>
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {QUICK_AI_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => {
                setQuestion(q);
                answerQuestion(q);
              }}
              className="px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-deep-midnight-blue font-label text-[12px] font-semibold text-deep-midnight-blue transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {aiAnswer && (
          <div className="mt-1 p-4 rounded-md bg-sky-50/70 border border-sky-200 flex flex-col gap-3">
            <div className="font-title text-title-md font-bold text-deep-midnight-blue">
              {aiAnswer.headline}
            </div>
            <p className="font-body text-body-md font-medium text-slate-800">{aiAnswer.summary}</p>
            {aiAnswer.leads.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {aiAnswer.leads.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onSelectLead(l.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-slate-200 hover:border-deep-midnight-blue font-label text-[12px] font-semibold text-deep-midnight-blue shadow-2xs"
                  >
                    <span>{l.name}</span>
                    <span className="text-gold-text tabular-nums">{formatNPR(l.estimatedValue)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Prioritized AI Action Recommendations */}
      <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col gap-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="font-headline text-headline-sm font-bold text-deep-midnight-blue">
            Recommended Next Actions ({analysis.recommendations.length})
          </h3>
          {analysis.bestSource && (
            <span className="font-label text-label-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Top Channel: {analysis.bestSource.src} ({analysis.bestSource.conv}% conv.)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {analysis.recommendations.map((rec) => {
            const badgeStyle =
              rec.severity === 'high'
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : rec.severity === 'medium'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-sky-50 text-sky-800 border-sky-200';
            return (
              <div
                key={rec.id}
                onClick={() => onSelectLead(rec.lead.id)}
                className="p-4 rounded-md border border-slate-200 hover:border-deep-midnight-blue cursor-pointer flex items-start gap-3 transition-colors bg-white"
              >
                <div className={`w-9 h-9 rounded-md border flex items-center justify-center shrink-0 ${badgeStyle}`}>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {rec.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-title text-title-sm font-bold text-deep-midnight-blue">
                    {rec.title}
                  </div>
                  <p className="font-body text-[13px] font-medium text-slate-600 mt-0.5">
                    {rec.detail}
                  </p>
                </div>
                <span className="material-symbols-outlined text-[18px] text-slate-400 shrink-0" aria-hidden="true">
                  chevron_right
                </span>
              </div>
            );
          })}
          {analysis.recommendations.length === 0 && (
            <p className="md:col-span-2 text-center font-body text-body-md text-slate-600 py-6">
              Everything looks great — no urgent action alerts right now!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
