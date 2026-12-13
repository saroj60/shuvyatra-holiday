import { useMemo, useState } from 'react';
import {
  CRM_AGENTS,
  CRM_PRIORITIES,
  CRM_SOURCES,
  CRM_STAGES,
  DEFAULT_CRM_LEADS,
  DEFAULT_VISA_CHECKLIST,
  formatNPR,
  getPriorityBadge,
  getStageMeta,
  isPassportExpiringSoon,
} from './crmConstants';
import { CrmAgendaView, CrmAnalyticsView } from './CrmViews';
import CrmInsights from './CrmInsights';
import CrmLeadDrawer from './CrmLeadDrawer';
import CrmQuoteModal from './CrmQuoteModal';

export { DEFAULT_CRM_LEADS };

const EMPTY_LEAD_FORM = {
  name: '',
  phone: '',
  email: '',
  destination: '',
  travelDate: '',
  travelers: 2,
  estimatedValue: 150000,
  supplierCost: 125000,
  paidAmount: 0,
  stage: 'New',
  priority: 'Medium',
  source: 'WhatsApp',
  assignedTo: 'Unassigned',
  followUpDate: new Date().toISOString().slice(0, 10),
  tagsText: 'Holiday',
  initialNote: '',
};

export default function CrmPanel({
  leads,
  packages,
  onAddLead,
  onUpdateLead,
  onDeleteLead,
}) {
  const [viewMode, setViewMode] = useState('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');

  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [quoteModalLead, setQuoteModalLead] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newForm, setNewForm] = useState(EMPTY_LEAD_FORM);
  const [draggedLeadId, setDraggedLeadId] = useState(null);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  // Duplicate detection in New Lead modal
  const duplicateMatch = useMemo(() => {
    const cleanPhone = newForm.phone.replace(/[^0-9]/g, '');
    const cleanEmail = newForm.email.trim().toLowerCase();
    if (cleanPhone.length < 7 && !cleanEmail) return null;
    return (
      leads.find((l) => {
        const lp = (l.phone || '').replace(/[^0-9]/g, '');
        const le = (l.email || '').trim().toLowerCase();
        return (
          (cleanPhone.length >= 7 && lp && lp.endsWith(cleanPhone.slice(-8))) ||
          (cleanEmail && le && le === cleanEmail)
        );
      }) || null
    );
  }, [leads, newForm.phone, newForm.email]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (stageFilter !== 'All' && lead.stage !== stageFilter) return false;
      if (priorityFilter !== 'All' && lead.priority !== priorityFilter) return false;
      if (sourceFilter !== 'All' && lead.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        (lead.phone || '').toLowerCase().includes(q) ||
        (lead.email || '').toLowerCase().includes(q) ||
        (lead.destination || '').toLowerCase().includes(q) ||
        (lead.flightInfo?.pnr || '').toLowerCase().includes(q) ||
        (lead.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [leads, searchQuery, stageFilter, priorityFilter, sourceFilter]);

  const metrics = useMemo(() => {
    const active = leads.filter((l) => l.stage !== 'Lost');
    const booked = leads.filter((l) => l.stage === 'Booked');
    const pipelineValue = active.reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0);
    const bookedValue = booked.reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0);
    const collectedValue = leads.reduce((sum, l) => sum + (Number(l.paidAmount) || 0), 0);
    const today = new Date().toISOString().slice(0, 10);
    const dueFollowUps = active.filter((l) => l.followUpDate && l.followUpDate <= today).length;
    const passportAlerts = active.filter((l) => isPassportExpiringSoon(l.visaInfo?.passportExpiry)).length;
    const conversionRate = leads.length ? Math.round((booked.length / leads.length) * 100) : 0;
    return {
      total: leads.length,
      bookedCount: booked.length,
      pipelineValue,
      bookedValue,
      collectedValue,
      dueFollowUps,
      passportAlerts,
      conversionRate,
    };
  }, [leads]);

  const handleCreateLead = (e) => {
    e.preventDefault();
    const tags = newForm.tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const created = {
      id: `crm-${Date.now()}`,
      name: newForm.name.trim(),
      phone: newForm.phone.trim(),
      email: newForm.email.trim(),
      destination: newForm.destination.trim(),
      travelDate: newForm.travelDate,
      travelers: Number(newForm.travelers) || 1,
      estimatedValue: Number(newForm.estimatedValue) || 0,
      supplierCost: Number(newForm.supplierCost) || 0,
      paidAmount: Number(newForm.paidAmount) || 0,
      stage: newForm.stage,
      priority: newForm.priority,
      source: newForm.source,
      assignedTo: newForm.assignedTo,
      followUpDate: newForm.followUpDate,
      tags,
      createdAt: new Date().toISOString().slice(0, 10),
      flightInfo: {
        airline: '',
        route: '',
        pnr: '',
        ticketStatus: 'Not Issued',
        baggage: '',
      },
      visaInfo: {
        passportExpiry: '',
        appointmentDate: '',
        visaStatus: 'Pending',
        checklist: DEFAULT_VISA_CHECKLIST.map((d) => ({ ...d })),
      },
      notes: newForm.initialNote.trim()
        ? [
            {
              id: `n-${Date.now()}`,
              type: 'Note',
              text: newForm.initialNote.trim(),
              timestamp: new Date().toLocaleString(),
            },
          ]
        : [],
      tasks: [],
    };
    onAddLead(created);
    setNewForm(EMPTY_LEAD_FORM);
    setShowNewModal(false);
    setSelectedLeadId(created.id);
  };

  const handleStageChange = (lead, nextStage) => {
    if (lead.stage === nextStage) return;
    const logNote = {
      id: `n-${Date.now()}`,
      type: 'Stage',
      text: `Moved stage from ${lead.stage} → ${nextStage}`,
      timestamp: new Date().toLocaleString(),
    };
    onUpdateLead(lead.id, {
      stage: nextStage,
      notes: [logNote, ...(lead.notes || [])],
    });
  };

  const handleToggleTaskFromAgenda = (leadId, taskId) => {
    const target = leads.find((l) => l.id === leadId);
    if (!target) return;
    onUpdateLead(leadId, {
      tasks: (target.tasks || []).map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
    });
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Name',
      'Phone',
      'Email',
      'Destination',
      'Travel Date',
      'Travelers',
      'Stage',
      'Priority',
      'Source',
      'Assigned To',
      'Quote (NPR)',
      'Supplier Cost (NPR)',
      'Paid (NPR)',
      'PNR',
      'Follow-up Date',
      'Created At',
    ];
    const rows = filteredLeads.map((l) => [
      l.id,
      l.name,
      l.phone,
      l.email,
      l.destination,
      l.travelDate,
      l.travelers,
      l.stage,
      l.priority,
      l.source,
      l.assignedTo,
      l.estimatedValue,
      l.supplierCost || 0,
      l.paidAmount,
      l.flightInfo?.pnr || '',
      l.followUpDate,
      l.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `suvayatra-crm-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-slate-200 rounded-md p-4 shadow-xs">
          <span className="font-label text-label-sm font-bold text-gold-text uppercase">Active Pipeline</span>
          <p className="font-headline text-headline-sm font-bold text-deep-midnight-blue mt-1 tabular-nums">
            {formatNPR(metrics.pipelineValue)}
          </p>
          <span className="font-body text-[12px] font-medium text-slate-600">
            {metrics.total} total leads
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4 shadow-xs">
          <span className="font-label text-label-sm font-bold text-gold-text uppercase">Confirmed Bookings</span>
          <p className="font-headline text-headline-sm font-bold text-emerald-700 mt-1 tabular-nums">
            {formatNPR(metrics.bookedValue)}
          </p>
          <span className="font-body text-[12px] font-medium text-slate-600">
            {metrics.bookedCount} booked deals
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4 shadow-xs">
          <span className="font-label text-label-sm font-bold text-gold-text uppercase">Revenue Collected</span>
          <p className="font-headline text-headline-sm font-bold text-deep-midnight-blue mt-1 tabular-nums">
            {formatNPR(metrics.collectedValue)}
          </p>
          <span className="font-body text-[12px] font-medium text-slate-600">
            Advance &amp; full payments
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4 shadow-xs">
          <span className="font-label text-label-sm font-bold text-gold-text uppercase">Conversion Rate</span>
          <p className="font-headline text-headline-sm font-bold text-deep-midnight-blue mt-1 tabular-nums">
            {metrics.conversionRate}%
          </p>
          <span className="font-body text-[12px] font-medium text-slate-600">
            Lead → Booked ratio
          </span>
        </div>

        <div
          onClick={() => setViewMode('agenda')}
          className="col-span-2 lg:col-span-1 bg-white border border-slate-200 hover:border-champagne-gold rounded-md p-4 shadow-xs cursor-pointer transition-colors"
        >
          <span className="font-label text-label-sm font-bold text-gold-text uppercase">Action Alerts</span>
          <p className="font-headline text-headline-sm font-bold text-rose-700 mt-1 tabular-nums">
            {metrics.dueFollowUps} due • {metrics.passportAlerts} passport
          </p>
          <span className="font-body text-[12px] font-medium text-slate-600">
            Click to open Agenda
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border border-slate-200 rounded-md p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, phone, PNR, trip..."
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface pl-9 pr-3 py-2 font-body text-body-md"
            />
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            aria-label="Filter by stage"
            className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-label text-label-md text-light-primary"
          >
            <option value="All">All Stages</option>
            {CRM_STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by priority"
            className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-label text-label-md text-light-primary"
          >
            <option value="All">All Priorities</option>
            {CRM_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p} Priority
              </option>
            ))}
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            aria-label="Filter by source"
            className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-label text-label-md text-light-primary"
          >
            <option value="All">All Sources</option>
            {CRM_SOURCES.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="inline-flex rounded-sm border border-light-outline-variant bg-light-surface p-0.5">
            {[
              { id: 'kanban', label: 'Board', icon: 'view_kanban' },
              { id: 'table', label: 'Table', icon: 'table_rows' },
              { id: 'agenda', label: 'Agenda', icon: 'event_note' },
              { id: 'analytics', label: 'Analytics', icon: 'bar_chart' },
              { id: 'insights', label: 'AI Insights', icon: 'auto_awesome' },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setViewMode(v.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-sm font-label text-label-md transition-colors ${
                  viewMode === v.id
                    ? 'bg-deep-midnight-blue text-champagne-gold'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {v.icon}
                </span>
                <span>{v.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 border border-light-outline-variant bg-light-surface px-3.5 py-2 rounded font-label text-label-md text-light-primary hover:border-light-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              download
            </span>
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="inline-flex items-center gap-1.5 bg-light-primary text-light-on-primary px-4 py-2 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px] text-champagne-gold" aria-hidden="true">
              person_add
            </span>
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* VIEW: KANBAN BOARD */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4 items-start">
          {CRM_STAGES.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.stage === stage.id);
            const stageTotal = stageLeads.reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);

            return (
              <div
                key={stage.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (!draggedLeadId) return;
                  const dragged = leads.find((l) => l.id === draggedLeadId);
                  if (dragged) handleStageChange(dragged, stage.id);
                  setDraggedLeadId(null);
                }}
                className="bg-light-surface-container border border-light-outline-variant rounded-md p-3 flex flex-col gap-3 min-h-[260px]"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-light-outline-variant">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${stage.dot}`} />
                    <h3 className="font-title text-title-sm text-light-primary">{stage.label}</h3>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-light-surface text-light-primary font-label text-label-sm border border-light-outline-variant tabular-nums">
                    {stageLeads.length}
                  </span>
                </div>

                <div className="font-label text-[11px] text-gold-text tabular-nums -mt-1">
                  {formatNPR(stageTotal)}
                </div>

                <div className="flex flex-col gap-2.5">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => setDraggedLeadId(lead.id)}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="bg-light-surface-container-low border border-light-outline-variant hover:border-champagne-gold rounded-md p-3 cursor-pointer shadow-sm transition-all flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-title text-title-sm text-light-primary leading-snug">
                          {lead.name}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-label border shrink-0 ${getPriorityBadge(
                            lead.priority
                          )}`}
                        >
                          {lead.priority}
                        </span>
                      </div>

                      <p className="font-body text-[12px] text-light-on-surface-variant line-clamp-1">
                        {lead.destination || 'General Enquiry'}
                      </p>

                      <div className="flex items-center justify-between text-[11px] font-label text-light-primary tabular-nums pt-1 border-t border-light-outline-variant/60">
                        <span>{formatNPR(lead.estimatedValue)}</span>
                        <span className="text-light-on-surface-variant">{lead.travelers} pax</span>
                      </div>

                      <div className="flex items-center justify-between gap-1 text-[11px] text-light-on-surface-variant">
                        <span className="truncate">
                          {lead.flightInfo?.pnr ? `PNR: ${lead.flightInfo.pnr}` : lead.source}
                        </span>
                        {lead.followUpDate && (
                          <span className="inline-flex items-center gap-0.5 shrink-0 tabular-nums">
                            <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                              event
                            </span>
                            {lead.followUpDate.slice(5)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  {stageLeads.length === 0 && (
                    <p className="text-center font-body text-[12px] text-light-on-surface-variant/70 py-6">
                      Drop lead here
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW: TABLE */}
      {viewMode === 'table' && (
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[920px]">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container font-label text-label-sm text-light-primary uppercase">
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Destination / PNR</th>
                <th className="py-3 px-4">Stage</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Value (NPR)</th>
                <th className="py-3 px-4">Follow-Up</th>
                <th className="py-3 px-4">Agent</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
              {filteredLeads.map((lead) => {
                const stageMeta = getStageMeta(lead.stage);
                return (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLeadId(lead.id)}
                    className="hover:bg-light-surface cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="font-title text-title-sm text-light-primary">{lead.name}</div>
                      <div className="text-[12px] text-light-on-surface-variant tabular-nums">
                        {lead.phone || lead.email || 'No contact'}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-light-primary">{lead.destination}</div>
                      <div className="text-[12px] text-light-on-surface-variant">
                        {lead.travelers} pax • {lead.source}
                        {lead.flightInfo?.pnr ? ` • PNR: ${lead.flightInfo.pnr}` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={lead.stage}
                        onChange={(e) => handleStageChange(lead, e.target.value)}
                        aria-label={`Stage for ${lead.name}`}
                        className={`px-2.5 py-1 rounded-full font-label text-label-sm border ${stageMeta.color}`}
                      >
                        {CRM_STAGES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-label-sm border ${getPriorityBadge(
                          lead.priority
                        )}`}
                      >
                        {lead.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4 tabular-nums">
                      <div className="font-medium text-light-primary">{formatNPR(lead.estimatedValue)}</div>
                      {Number(lead.paidAmount) > 0 && (
                        <div className="text-[11px] text-emerald-700">
                          Paid: {formatNPR(lead.paidAmount)}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 tabular-nums text-light-on-surface-variant">
                      {lead.followUpDate || '—'}
                    </td>
                    <td className="py-3 px-4 text-light-on-surface-variant">{lead.assignedTo}</td>
                    <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setQuoteModalLead(lead)}
                          title="PDF Quote / Invoice"
                          className="p-1.5 rounded border border-light-outline-variant text-light-primary hover:bg-light-secondary-container"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            picture_as_pdf
                          </span>
                        </button>
                        {lead.phone && (
                          <a
                            href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            title="WhatsApp"
                            className="p-1.5 rounded border border-light-outline-variant text-emerald-700 hover:bg-emerald-50"
                          >
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                              chat
                            </span>
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-light-on-surface-variant">
                    No leads match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* VIEW: AGENDA */}
      {viewMode === 'agenda' && (
        <CrmAgendaView
          leads={leads}
          onSelectLead={(id) => setSelectedLeadId(id)}
          onToggleTask={handleToggleTaskFromAgenda}
        />
      )}

      {/* VIEW: ANALYTICS */}
      {viewMode === 'analytics' && <CrmAnalyticsView leads={leads} />}

      {/* VIEW: AI INSIGHTS */}
      {viewMode === 'insights' && (
        <CrmInsights leads={leads} onSelectLead={(id) => setSelectedLeadId(id)} />
      )}

      {/* NEW LEAD MODAL (with Duplicate Detection) */}
      {showNewModal && (
        <div
          className="fixed inset-0 z-50 bg-deep-midnight-blue/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-label="Add New CRM Lead"
        >
          <form
            onSubmit={handleCreateLead}
            className="bg-light-surface-container-low border border-champagne-gold/60 rounded-md w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 shadow-2xl"
          >
            <div className="sm:col-span-2 flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h3 className="font-headline text-headline-sm text-light-primary">Add New CRM Lead</h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="p-1.5 rounded-full hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {duplicateMatch && (
              <div className="sm:col-span-2 bg-amber-50 border border-amber-300 rounded p-3 flex items-center justify-between gap-3">
                <div className="text-[13px] text-amber-900">
                  <strong>Possible duplicate:</strong> {duplicateMatch.name} ({duplicateMatch.phone || duplicateMatch.email}) already exists in <strong>{duplicateMatch.stage}</strong>.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewModal(false);
                    setSelectedLeadId(duplicateMatch.id);
                  }}
                  className="px-3 py-1 rounded bg-amber-700 text-white font-label text-label-sm shrink-0"
                >
                  Open Existing
                </button>
              </div>
            )}

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Client Name *</span>
              <input
                type="text"
                required
                value={newForm.name}
                onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                placeholder="e.g. Ramesh Thapa"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Phone / WhatsApp *</span>
              <input
                type="text"
                required
                value={newForm.phone}
                onChange={(e) => setNewForm({ ...newForm, phone: e.target.value })}
                placeholder="+977 98XXXXXXXX"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Email</span>
              <input
                type="email"
                value={newForm.email}
                onChange={(e) => setNewForm({ ...newForm, email: e.target.value })}
                placeholder="client@email.com"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Destination / Package *</span>
              <input
                type="text"
                required
                list="crm-packages-list"
                value={newForm.destination}
                onChange={(e) => setNewForm({ ...newForm, destination: e.target.value })}
                placeholder="e.g. Bali Honeymoon Escape"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
              <datalist id="crm-packages-list">
                {packages.map((p) => (
                  <option key={p.id} value={p.title} />
                ))}
              </datalist>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Travel Date</span>
              <input
                type="date"
                value={newForm.travelDate}
                onChange={(e) => setNewForm({ ...newForm, travelDate: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Travelers</span>
              <input
                type="number"
                min="1"
                value={newForm.travelers}
                onChange={(e) => setNewForm({ ...newForm, travelers: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Quote Value (NPR)</span>
              <input
                type="number"
                min="0"
                step="1000"
                value={newForm.estimatedValue}
                onChange={(e) => setNewForm({ ...newForm, estimatedValue: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Supplier Cost (NPR)</span>
              <input
                type="number"
                min="0"
                step="1000"
                value={newForm.supplierCost}
                onChange={(e) => setNewForm({ ...newForm, supplierCost: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Next Follow-Up Date</span>
              <input
                type="date"
                value={newForm.followUpDate}
                onChange={(e) => setNewForm({ ...newForm, followUpDate: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Stage</span>
              <select
                value={newForm.stage}
                onChange={(e) => setNewForm({ ...newForm, stage: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              >
                {CRM_STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Priority</span>
              <select
                value={newForm.priority}
                onChange={(e) => setNewForm({ ...newForm, priority: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              >
                {CRM_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Lead Source</span>
              <select
                value={newForm.source}
                onChange={(e) => setNewForm({ ...newForm, source: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              >
                {CRM_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Assigned Specialist</span>
              <select
                value={newForm.assignedTo}
                onChange={(e) => setNewForm({ ...newForm, assignedTo: e.target.value })}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              >
                {CRM_AGENTS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Tags (comma separated)</span>
              <input
                type="text"
                value={newForm.tagsText}
                onChange={(e) => setNewForm({ ...newForm, tagsText: e.target.value })}
                placeholder="Honeymoon, Visa, Flight"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="sm:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">Initial Note</span>
              <textarea
                rows={2}
                value={newForm.initialNote}
                onChange={(e) => setNewForm({ ...newForm, initialNote: e.target.value })}
                placeholder="Requirements, hotel preference, visa status..."
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>

            <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
              >
                Create Lead
              </button>
            </div>
          </form>
        </div>
      )}

      {/* LEAD DETAIL SLIDE-OVER DRAWER */}
      <CrmLeadDrawer
        lead={selectedLead}
        onClose={() => setSelectedLeadId(null)}
        onStageChange={handleStageChange}
        onUpdateLead={onUpdateLead}
        onDeleteLead={onDeleteLead}
        onOpenQuoteModal={(l) => setQuoteModalLead(l)}
      />

      {/* PRINTABLE QUOTE / INVOICE MODAL */}
      <CrmQuoteModal lead={quoteModalLead} onClose={() => setQuoteModalLead(null)} />
    </div>
  );
}
