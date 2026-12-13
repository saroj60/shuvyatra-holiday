import { useState } from 'react';
import {
  CRM_AGENTS,
  CRM_PRIORITIES,
  CRM_STAGES,
  DEFAULT_VISA_CHECKLIST,
  VISA_DOC_STATUSES,
  WHATSAPP_TEMPLATES,
  formatNPR,
  isPassportExpiringSoon,
} from './crmConstants';

export default function CrmLeadDrawer({
  lead,
  onClose,
  onStageChange,
  onUpdateLead,
  onDeleteLead,
  onOpenQuoteModal,
}) {
  const [drawerTab, setDrawerTab] = useState('overview');
  const [selectedTemplateId, setSelectedTemplateId] = useState('greeting');
  const [noteText, setNoteText] = useState('');
  const [noteType, setNoteType] = useState('Call');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDue, setTaskDue] = useState(new Date().toISOString().slice(0, 10));
  const [paymentAdd, setPaymentAdd] = useState('');

  if (!lead) return null;

  const visaInfo = lead.visaInfo || {
    passportExpiry: '',
    appointmentDate: '',
    visaStatus: 'Pending',
    checklist: DEFAULT_VISA_CHECKLIST.map((d) => ({ ...d })),
  };
  const flightInfo = lead.flightInfo || {
    airline: '',
    route: '',
    pnr: '',
    ticketStatus: 'Not Issued',
    baggage: '',
  };

  const quoteTotal = Number(lead.estimatedValue) || 0;
  const supplierCost = Number(lead.supplierCost) || 0;
  const paidAmount = Number(lead.paidAmount) || 0;
  const balanceDue = Math.max(0, quoteTotal - paidAmount);
  const netProfit = quoteTotal - supplierCost;
  const marginPct = quoteTotal > 0 ? Math.round((netProfit / quoteTotal) * 100) : 0;
  const passportWarn = isPassportExpiringSoon(visaInfo.passportExpiry);

  const activeTemplate =
    WHATSAPP_TEMPLATES.find((t) => t.id === selectedTemplateId) || WHATSAPP_TEMPLATES[0];

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    const entry = {
      id: `n-${Date.now()}`,
      type: noteType,
      text: noteText.trim(),
      timestamp: new Date().toLocaleString(),
    };
    onUpdateLead(lead.id, { notes: [entry, ...(lead.notes || [])] });
    setNoteText('');
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    const entry = {
      id: `t-${Date.now()}`,
      title: taskTitle.trim(),
      dueDate: taskDue,
      done: false,
    };
    onUpdateLead(lead.id, { tasks: [...(lead.tasks || []), entry] });
    setTaskTitle('');
  };

  const handleToggleTask = (taskId) => {
    onUpdateLead(lead.id, {
      tasks: (lead.tasks || []).map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
    });
  };

  const handleRecordPayment = (e) => {
    e.preventDefault();
    const amt = Number(paymentAdd);
    if (!amt || amt <= 0) return;
    const nextPaid = paidAmount + amt;
    const logNote = {
      id: `n-${Date.now()}`,
      type: 'Payment',
      text: `Recorded payment of ${formatNPR(amt)}. Total paid: ${formatNPR(nextPaid)}.`,
      timestamp: new Date().toLocaleString(),
    };
    onUpdateLead(lead.id, {
      paidAmount: nextPaid,
      notes: [logNote, ...(lead.notes || [])],
    });
    setPaymentAdd('');
  };

  const updateVisaField = (patch) => {
    onUpdateLead(lead.id, { visaInfo: { ...visaInfo, ...patch } });
  };

  const updateChecklistStatus = (docId, status) => {
    const baseList = visaInfo.checklist?.length ? visaInfo.checklist : DEFAULT_VISA_CHECKLIST;
    updateVisaField({
      checklist: baseList.map((d) => (d.id === docId ? { ...d, status } : d)),
    });
  };

  const updateFlightField = (patch) => {
    onUpdateLead(lead.id, { flightInfo: { ...flightInfo, ...patch } });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-midnight-blue/50 backdrop-blur-xs flex justify-end print:hidden"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-light-surface h-full overflow-y-auto shadow-2xl border-l border-champagne-gold/40 flex flex-col"
        aria-label={`Lead details for ${lead.name}`}
      >
        {/* Header */}
        <div className="bg-deep-midnight-blue text-light-on-primary p-6 flex items-start justify-between gap-4 border-b border-champagne-gold/30">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-champagne-gold/20 border border-champagne-gold/50 text-champagne-gold font-label text-label-sm">
                {lead.source}
              </span>
              <span className="font-label text-label-sm text-soft-sky-blue">
                Created {lead.createdAt}
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-white mt-2">{lead.name}</h3>
            <p className="font-body text-body-md text-soft-sky-blue">
              {lead.destination} • {lead.travelers} traveler(s)
              {lead.travelDate ? ` • ${lead.travelDate}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-light-primary-container text-soft-sky-blue hover:text-white"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Drawer Sub-Tabs */}
        <div className="bg-light-surface-container border-b border-light-outline-variant px-6 py-2.5 flex items-center gap-2">
          {[
            { id: 'overview', label: 'Overview & Quote', icon: 'receipt_long' },
            { id: 'visa-flight', label: 'Visa & Flight', icon: 'flight_takeoff' },
            { id: 'tasks-notes', label: `Tasks & Notes (${(lead.tasks || []).length})`, icon: 'history' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setDrawerTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-md transition-colors ${
                drawerTab === t.id
                  ? 'bg-deep-midnight-blue text-champagne-gold'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {t.icon}
              </span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6 flex flex-col gap-5">
          {/* TAB 1: OVERVIEW & QUOTE */}
          {drawerTab === 'overview' && (
            <>
              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-2">
                {lead.phone && (
                  <a
                    href={`tel:${lead.phone.replace(/[^0-9+]/g, '')}`}
                    className="inline-flex items-center gap-1.5 border border-light-outline-variant bg-light-surface-container-low px-3 py-2 rounded font-label text-label-md text-light-primary hover:border-light-primary"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      call
                    </span>
                    <span>{lead.phone}</span>
                  </a>
                )}
                {lead.email && (
                  <a
                    href={`mailto:${lead.email}`}
                    className="inline-flex items-center gap-1.5 border border-light-outline-variant bg-light-surface-container-low px-3 py-2 rounded font-label text-label-md text-light-primary hover:border-light-primary"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      mail
                    </span>
                    <span>Email</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(lead)}
                  className="inline-flex items-center gap-1.5 bg-deep-midnight-blue text-champagne-gold px-3.5 py-2 rounded font-label text-label-md hover:bg-light-primary-container"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    picture_as_pdf
                  </span>
                  <span>PDF Quote / Invoice</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteLead(lead.id);
                    onClose();
                  }}
                  className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded border border-error/40 text-error font-label text-label-md hover:bg-error/10"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    delete
                  </span>
                </button>
              </div>

              {/* WhatsApp Template Sender */}
              {lead.phone && (
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-md p-4 flex flex-col gap-2.5">
                  <span className="font-label text-label-sm text-emerald-800 uppercase">
                    WhatsApp Quick Templates
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={selectedTemplateId}
                      onChange={(e) => setSelectedTemplateId(e.target.value)}
                      className="flex-1 min-w-[180px] rounded-sm border border-emerald-300 bg-white px-3 py-1.5 font-body text-body-md text-slate-900"
                    >
                      {WHATSAPP_TEMPLATES.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.label}
                        </option>
                      ))}
                    </select>
                    <a
                      href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        activeTemplate.build(lead)
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#25D366] text-white px-4 py-1.5 rounded font-label text-label-md hover:bg-[#1EBE5D]"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        chat
                      </span>
                      <span>Send Template</span>
                    </a>
                  </div>
                  <p className="font-body text-[12px] text-emerald-900/80 italic">
                    &ldquo;{activeTemplate.build(lead)}&rdquo;
                  </p>
                </div>
              )}

              {/* Pipeline Stage Stepper */}
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
                <span className="font-label text-label-sm text-gold-text uppercase">Pipeline Stage</span>
                <div className="flex flex-wrap gap-1.5">
                  {CRM_STAGES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onStageChange(lead, s.id)}
                      className={`px-3 py-1.5 rounded-full font-label text-label-sm border transition-colors ${
                        lead.stage === s.id
                          ? 'bg-deep-midnight-blue text-champagne-gold border-deep-midnight-blue'
                          : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Core Fields */}
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-primary">Priority</span>
                  <select
                    value={lead.priority}
                    onChange={(e) => onUpdateLead(lead.id, { priority: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                  >
                    {CRM_PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-primary">Assigned To</span>
                  <select
                    value={lead.assignedTo}
                    onChange={(e) => onUpdateLead(lead.id, { assignedTo: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                  >
                    {CRM_AGENTS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-primary">Travel Date</span>
                  <input
                    type="date"
                    value={lead.travelDate || ''}
                    onChange={(e) => onUpdateLead(lead.id, { travelDate: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-primary">Next Follow-Up</span>
                  <input
                    type="date"
                    value={lead.followUpDate || ''}
                    onChange={(e) => onUpdateLead(lead.id, { followUpDate: e.target.value })}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                  />
                </label>
              </div>

              {/* Quotation, Supplier Cost & Profit Margin */}
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-gold-text uppercase">
                    Quotation, Cost &amp; Payments (NPR)
                  </span>
                  <span
                    className={`font-label text-label-sm px-2 py-0.5 rounded-full ${
                      netProfit >= 0
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    Profit: {formatNPR(netProfit)} ({marginPct}%)
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-2">
                    <span className="block text-[11px] font-label text-light-on-surface-variant">
                      Quote Total
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={quoteTotal}
                      onChange={(e) =>
                        onUpdateLead(lead.id, { estimatedValue: Number(e.target.value) || 0 })
                      }
                      className="w-full text-center font-title text-title-sm text-light-primary bg-transparent border-b border-light-outline-variant mt-0.5 tabular-nums"
                    />
                  </div>
                  <div className="bg-light-surface border border-light-outline-variant rounded p-2">
                    <span className="block text-[11px] font-label text-light-on-surface-variant">
                      Supplier Cost
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={supplierCost}
                      onChange={(e) =>
                        onUpdateLead(lead.id, { supplierCost: Number(e.target.value) || 0 })
                      }
                      className="w-full text-center font-title text-title-sm text-light-on-surface-variant bg-transparent border-b border-light-outline-variant mt-0.5 tabular-nums"
                    />
                  </div>
                  <div className="bg-light-surface border border-light-outline-variant rounded p-2">
                    <span className="block text-[11px] font-label text-light-on-surface-variant">
                      Paid
                    </span>
                    <span className="block font-title text-title-sm text-emerald-700 mt-1 tabular-nums">
                      {formatNPR(paidAmount)}
                    </span>
                  </div>
                  <div className="bg-light-surface border border-light-outline-variant rounded p-2">
                    <span className="block text-[11px] font-label text-light-on-surface-variant">
                      Balance Due
                    </span>
                    <span className="block font-title text-title-sm text-rose-700 mt-1 tabular-nums">
                      {formatNPR(balanceDue)}
                    </span>
                  </div>
                </div>

                <form onSubmit={handleRecordPayment} className="flex gap-2">
                  <input
                    type="number"
                    min="100"
                    step="500"
                    value={paymentAdd}
                    onChange={(e) => setPaymentAdd(e.target.value)}
                    placeholder="Record payment (NPR)"
                    className="flex-1 rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded bg-champagne-gold text-deep-midnight-blue font-label text-label-md hover:bg-light-secondary-container"
                  >
                    Record Payment
                  </button>
                </form>
              </div>
            </>
          )}

          {/* TAB 2: VISA & FLIGHT */}
          {drawerTab === 'visa-flight' && (
            <>
              {/* Flight PNR Tracker */}
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
                <span className="font-label text-label-sm text-gold-text uppercase">
                  Flight &amp; PNR Tracker
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Airline</span>
                    <input
                      type="text"
                      value={flightInfo.airline || ''}
                      onChange={(e) => updateFlightField({ airline: e.target.value })}
                      placeholder="e.g. Qatar Airways"
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">PNR / Booking Ref</span>
                    <input
                      type="text"
                      value={flightInfo.pnr || ''}
                      onChange={(e) => updateFlightField({ pnr: e.target.value.toUpperCase() })}
                      placeholder="e.g. QR49XM"
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md uppercase"
                    />
                  </label>
                  <label className="col-span-2 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Flight Route</span>
                    <input
                      type="text"
                      value={flightInfo.route || ''}
                      onChange={(e) => updateFlightField({ route: e.target.value })}
                      placeholder="e.g. KTM → DXB → KTM"
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Ticket Status</span>
                    <select
                      value={flightInfo.ticketStatus || 'Not Issued'}
                      onChange={(e) => updateFlightField({ ticketStatus: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                    >
                      <option>Not Issued</option>
                      <option>Hold / Reserved</option>
                      <option>Issued</option>
                      <option>Cancelled</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Baggage Allowance</span>
                    <input
                      type="text"
                      value={flightInfo.baggage || ''}
                      onChange={(e) => updateFlightField({ baggage: e.target.value })}
                      placeholder="e.g. 30kg + 7kg"
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                    />
                  </label>
                </div>
              </div>

              {/* Passport & Visa Checklist */}
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-gold-text uppercase">
                    Passport &amp; Visa Checklist
                  </span>
                  {passportWarn && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-label text-[11px]">
                      Passport &lt; 6 mo!
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Passport Expiry</span>
                    <input
                      type="date"
                      value={visaInfo.passportExpiry || ''}
                      onChange={(e) => updateVisaField({ passportExpiry: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">VFS / Embassy Date</span>
                    <input
                      type="date"
                      value={visaInfo.appointmentDate || ''}
                      onChange={(e) => updateVisaField({ appointmentDate: e.target.value })}
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary">Visa Status</span>
                    <input
                      type="text"
                      value={visaInfo.visaStatus || ''}
                      onChange={(e) => updateVisaField({ visaStatus: e.target.value })}
                      placeholder="e.g. VFS Scheduled"
                      className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  {(visaInfo.checklist?.length ? visaInfo.checklist : DEFAULT_VISA_CHECKLIST).map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded bg-light-surface border border-light-outline-variant"
                    >
                      <span className="font-body text-[13px] text-light-primary">{doc.label}</span>
                      <select
                        value={doc.status}
                        onChange={(e) => updateChecklistStatus(doc.id, e.target.value)}
                        className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-2 py-1 font-label text-label-sm"
                      >
                        {VISA_DOC_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 3: TASKS & NOTES */}
          {drawerTab === 'tasks-notes' && (
            <>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
                <span className="font-label text-label-sm text-gold-text uppercase">
                  Tasks &amp; Reminders
                </span>
                <form onSubmit={handleAddTask} className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="e.g. Send visa checklist..."
                    className="flex-1 min-w-[160px] rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                  />
                  <input
                    type="date"
                    value={taskDue}
                    onChange={(e) => setTaskDue(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-body text-body-md"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md"
                  >
                    Add
                  </button>
                </form>
                <div className="flex flex-col gap-2">
                  {(lead.tasks || []).map((t) => (
                    <label
                      key={t.id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded bg-light-surface border border-light-outline-variant cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={t.done}
                          onChange={() => handleToggleTask(t.id)}
                          className="rounded border-light-outline text-light-primary"
                        />
                        <span
                          className={`font-body text-body-md ${
                            t.done ? 'line-through text-light-on-surface-variant' : 'text-light-primary'
                          }`}
                        >
                          {t.title}
                        </span>
                      </div>
                      <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums shrink-0">
                        {t.dueDate}
                      </span>
                    </label>
                  ))}
                  {(!lead.tasks || lead.tasks.length === 0) && (
                    <p className="font-body text-[12px] text-light-on-surface-variant">
                      No follow-up tasks yet.
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
                <span className="font-label text-label-sm text-gold-text uppercase">
                  Activity Log &amp; Notes
                </span>
                <form onSubmit={handleAddNote} className="flex gap-2">
                  <select
                    value={noteType}
                    onChange={(e) => setNoteType(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-2.5 py-1.5 font-label text-label-md"
                  >
                    <option>Call</option>
                    <option>WhatsApp</option>
                    <option>Email</option>
                    <option>Meeting</option>
                    <option>Note</option>
                  </select>
                  <input
                    type="text"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Log a call, WhatsApp chat, or visa update..."
                    className="flex-1 rounded-sm border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-md"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md"
                  >
                    Log
                  </button>
                </form>

                <div className="flex flex-col gap-2.5 max-h-72 overflow-y-auto pt-1">
                  {(lead.notes || []).map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded bg-light-surface border border-light-outline-variant flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between text-[11px] font-label">
                        <span className="text-gold-text uppercase">{n.type}</span>
                        <span className="text-light-on-surface-variant tabular-nums">{n.timestamp}</span>
                      </div>
                      <p className="font-body text-body-md text-light-primary">{n.text}</p>
                    </div>
                  ))}
                  {(!lead.notes || lead.notes.length === 0) && (
                    <p className="font-body text-[12px] text-light-on-surface-variant">
                      No activity logged yet.
                    </p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
