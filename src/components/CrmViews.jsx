import {
  CRM_AGENTS,
  CRM_SOURCES,
  CRM_STAGES,
  formatNPR,
  getStageMeta,
  isPassportExpiringSoon,
} from './crmConstants';

export function CrmAgendaView({ leads, onSelectLead, onToggleTask }) {
  const today = new Date().toISOString().slice(0, 10);
  const in14Days = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);

  const followUpsDue = leads
    .filter((l) => l.stage !== 'Lost' && l.stage !== 'Booked' && l.followUpDate && l.followUpDate <= today)
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));

  const upcomingDepartures = leads
    .filter((l) => l.stage !== 'Lost' && l.travelDate && l.travelDate >= today && l.travelDate <= in14Days)
    .sort((a, b) => a.travelDate.localeCompare(b.travelDate));

  const passportAlerts = leads.filter(
    (l) => l.stage !== 'Lost' && isPassportExpiringSoon(l.visaInfo?.passportExpiry)
  );

  const pendingTasks = leads
    .filter((l) => l.stage !== 'Lost')
    .flatMap((lead) =>
      (lead.tasks || [])
        .filter((t) => !t.done)
        .map((task) => ({ ...task, lead }))
    )
    .sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Follow-Ups Due Today / Overdue */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-rose-600" aria-hidden="true">
              notifications_active
            </span>
            <h3 className="font-headline text-headline-sm text-light-primary">
              Follow-Ups Due &amp; Overdue
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-label text-label-sm tabular-nums">
            {followUpsDue.length}
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {followUpsDue.map((lead) => {
            const stageMeta = getStageMeta(lead.stage);
            const isOverdue = lead.followUpDate < today;
            return (
              <div
                key={lead.id}
                onClick={() => onSelectLead(lead.id)}
                className="p-3.5 rounded bg-light-surface border border-light-outline-variant hover:border-champagne-gold cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-title text-title-sm text-light-primary">{lead.name}</div>
                  <div className="font-body text-[12px] text-light-on-surface-variant">
                    {lead.destination} • {lead.assignedTo}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2 py-0.5 rounded-full font-label text-[11px] border ${stageMeta.color}`}>
                    {stageMeta.label}
                  </span>
                  <span
                    className={`font-label text-[11px] tabular-nums ${
                      isOverdue ? 'text-rose-700 font-semibold' : 'text-amber-700'
                    }`}
                  >
                    {isOverdue ? `Overdue (${lead.followUpDate})` : 'Today'}
                  </span>
                </div>
              </div>
            );
          })}
          {followUpsDue.length === 0 && (
            <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
              All follow-ups are up to date!
            </p>
          )}
        </div>
      </div>

      {/* Pending Tasks Across All Leads */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-gold-text" aria-hidden="true">
              checklist
            </span>
            <h3 className="font-headline text-headline-sm text-light-primary">
              Open Operations Tasks
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-gold-text font-label text-label-sm tabular-nums">
            {pendingTasks.length}
          </span>
        </div>

        <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
          {pendingTasks.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded bg-light-surface border border-light-outline-variant flex items-center justify-between gap-3"
            >
              <label className="flex items-start gap-2.5 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => onToggleTask(item.lead.id, item.id)}
                  className="mt-1 rounded border-light-outline text-light-primary"
                />
                <div>
                  <div className="font-body text-body-md text-light-primary">{item.title}</div>
                  <button
                    type="button"
                    onClick={() => onSelectLead(item.lead.id)}
                    className="font-label text-[11px] text-gold-text hover:underline"
                  >
                    {item.lead.name} • {item.lead.destination}
                  </button>
                </div>
              </label>
              <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums shrink-0">
                {item.dueDate || 'No date'}
              </span>
            </div>
          ))}
          {pendingTasks.length === 0 && (
            <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
              No pending tasks.
            </p>
          )}
        </div>
      </div>

      {/* Upcoming Departures (Next 14 Days) */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
              flight_takeoff
            </span>
            <h3 className="font-headline text-headline-sm text-light-primary">
              Upcoming Departures (14 Days)
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 font-label text-label-sm tabular-nums">
            {upcomingDepartures.length}
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {upcomingDepartures.map((lead) => (
            <div
              key={lead.id}
              onClick={() => onSelectLead(lead.id)}
              className="p-3.5 rounded bg-light-surface border border-light-outline-variant hover:border-champagne-gold cursor-pointer flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-title text-title-sm text-light-primary">{lead.name}</div>
                <div className="font-body text-[12px] text-light-on-surface-variant">
                  {lead.destination} • PNR: {lead.flightInfo?.pnr || 'Pending'} ({lead.flightInfo?.ticketStatus || 'Not Issued'})
                </div>
              </div>
              <span className="font-label text-label-sm text-light-primary tabular-nums shrink-0">
                {lead.travelDate}
              </span>
            </div>
          ))}
          {upcomingDepartures.length === 0 && (
            <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
              No departures scheduled in the next 14 days.
            </p>
          )}
        </div>
      </div>

      {/* Passport Expiry Warnings (< 6 Months) */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-amber-600" aria-hidden="true">
              badge
            </span>
            <h3 className="font-headline text-headline-sm text-light-primary">
              Passport Validity Alerts (&lt; 6 Months)
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-label text-label-sm tabular-nums">
            {passportAlerts.length}
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {passportAlerts.map((lead) => (
            <div
              key={lead.id}
              onClick={() => onSelectLead(lead.id)}
              className="p-3.5 rounded bg-amber-50/60 border border-amber-200 hover:border-amber-400 cursor-pointer flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-title text-title-sm text-light-primary">{lead.name}</div>
                <div className="font-body text-[12px] text-amber-900">
                  {lead.destination} • Needs passport renewal check before visa filing
                </div>
              </div>
              <span className="font-label text-label-sm text-rose-700 tabular-nums shrink-0">
                Exp: {lead.visaInfo?.passportExpiry}
              </span>
            </div>
          ))}
          {passportAlerts.length === 0 && (
            <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
              All recorded passports have 6+ months validity.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function CrmAnalyticsView({ leads }) {
  const totalRevenue = leads
    .filter((l) => l.stage === 'Booked')
    .reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
  const totalSupplierCost = leads
    .filter((l) => l.stage === 'Booked')
    .reduce((s, l) => s + (Number(l.supplierCost) || 0), 0);
  const netProfit = Math.max(0, totalRevenue - totalSupplierCost);

  const stageRows = CRM_STAGES.map((s) => {
    const items = leads.filter((l) => l.stage === s.id);
    const val = items.reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0);
    return { ...s, count: items.length, val };
  });
  const maxStageCount = Math.max(1, ...stageRows.map((r) => r.count));

  const sourceRows = CRM_SOURCES.map((src) => {
    const items = leads.filter((l) => l.source === src);
    const booked = items.filter((l) => l.stage === 'Booked');
    const rev = booked.reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0);
    const rate = items.length ? Math.round((booked.length / items.length) * 100) : 0;
    return { source: src, total: items.length, booked: booked.length, rate, rev };
  }).filter((r) => r.total > 0);

  const agentRows = CRM_AGENTS.map((agent) => {
    const items = leads.filter((l) => l.assignedTo === agent);
    const booked = items.filter((l) => l.stage === 'Booked');
    const pipeline = items
      .filter((l) => l.stage !== 'Lost')
      .reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0);
    const collected = items.reduce((sum, l) => sum + (Number(l.paidAmount) || 0), 0);
    return { agent, total: items.length, booked: booked.length, pipeline, collected };
  }).filter((r) => r.total > 0);

  return (
    <div className="flex flex-col gap-6">
      {/* Profit & Margin Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5">
          <span className="font-label text-label-sm text-gold-text uppercase">Booked Revenue</span>
          <p className="font-headline text-headline-md text-light-primary mt-1 tabular-nums">
            {formatNPR(totalRevenue)}
          </p>
        </div>
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5">
          <span className="font-label text-label-sm text-gold-text uppercase">Supplier Costs</span>
          <p className="font-headline text-headline-md text-light-on-surface-variant mt-1 tabular-nums">
            {formatNPR(totalSupplierCost)}
          </p>
        </div>
        <div className="bg-light-surface-container-low border border-emerald-200 rounded-md p-5">
          <span className="font-label text-label-sm text-emerald-700 uppercase">Estimated Net Profit</span>
          <p className="font-headline text-headline-md text-emerald-700 mt-1 tabular-nums">
            {formatNPR(netProfit)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stage Funnel */}
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
          <h3 className="font-headline text-headline-sm text-light-primary border-b border-light-outline-variant pb-3">
            Pipeline Funnel by Stage
          </h3>
          <div className="flex flex-col gap-3">
            {stageRows.map((row) => (
              <div key={row.id} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[13px] font-label">
                  <span className="text-light-primary">
                    {row.label} ({row.count})
                  </span>
                  <span className="text-gold-text tabular-nums">{formatNPR(row.val)}</span>
                </div>
                <div className="w-full h-2.5 bg-light-surface-container rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.dot}`}
                    style={{ width: `${Math.round((row.count / maxStageCount) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Source ROI */}
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
          <h3 className="font-headline text-headline-sm text-light-primary border-b border-light-outline-variant pb-3">
            Lead Source ROI
          </h3>
          <table className="w-full text-left border-collapse font-body text-body-md">
            <thead>
              <tr className="border-b border-light-outline-variant font-label text-label-sm text-light-on-surface-variant uppercase">
                <th className="py-2">Source</th>
                <th className="py-2">Leads</th>
                <th className="py-2">Booked</th>
                <th className="py-2">Conv.</th>
                <th className="py-2 text-right">Booked NPR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {sourceRows.map((r) => (
                <tr key={r.source}>
                  <td className="py-2.5 font-title text-title-sm text-light-primary">{r.source}</td>
                  <td className="py-2.5 tabular-nums">{r.total}</td>
                  <td className="py-2.5 tabular-nums">{r.booked}</td>
                  <td className="py-2.5 tabular-nums">{r.rate}%</td>
                  <td className="py-2.5 text-right tabular-nums font-medium text-light-primary">
                    {formatNPR(r.rev)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Agent Performance */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
        <h3 className="font-headline text-headline-sm text-light-primary border-b border-light-outline-variant pb-3">
          Specialist Performance
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-body text-body-md min-w-[600px]">
            <thead>
              <tr className="border-b border-light-outline-variant font-label text-label-sm text-light-on-surface-variant uppercase">
                <th className="py-2">Specialist</th>
                <th className="py-2">Assigned Leads</th>
                <th className="py-2">Booked Deals</th>
                <th className="py-2">Active Pipeline (NPR)</th>
                <th className="py-2 text-right">Collected (NPR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {agentRows.map((a) => (
                <tr key={a.agent}>
                  <td className="py-2.5 font-title text-title-sm text-light-primary">{a.agent}</td>
                  <td className="py-2.5 tabular-nums">{a.total}</td>
                  <td className="py-2.5 tabular-nums">{a.booked}</td>
                  <td className="py-2.5 tabular-nums">{formatNPR(a.pipeline)}</td>
                  <td className="py-2.5 text-right tabular-nums text-emerald-700 font-medium">
                    {formatNPR(a.collected)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
