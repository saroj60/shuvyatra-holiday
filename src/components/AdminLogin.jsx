export const STAFF_ACCOUNTS = [
  {
    id: 'admin',
    role: 'admin',
    roleLabel: 'Administrator',
    name: 'Suvayatra Admin',
    icon: 'admin_panel_settings',
    description: 'Full access to CRM, Packages, Destinations, Enquiries & Settings.',
    allowedTabs: ['crm', 'packages', 'destinations', 'enquiries', 'settings'],
  },
  {
    id: 'sales',
    role: 'sales',
    roleLabel: 'Sales Executive',
    name: 'Priya T. (Sales)',
    icon: 'trending_up',
    description: 'Manage CRM leads, quotations, WhatsApp follow-ups & enquiries.',
    allowedTabs: ['crm', 'enquiries'],
  },
  {
    id: 'ticket',
    role: 'ticket',
    roleLabel: 'Ticket Officer',
    name: 'Rohan S. (Ticketing)',
    icon: 'airplane_ticket',
    description: 'Manage flight PNRs, ticket issuance, visa docs & departure agenda.',
    allowedTabs: ['crm', 'enquiries'],
  },
  {
    id: 'package',
    role: 'package',
    roleLabel: 'Tour Package Manager',
    name: 'Aarav K. (Packages)',
    icon: 'luggage',
    description: 'Create & update Holiday Packages, itineraries & Destinations.',
    allowedTabs: ['packages', 'destinations'],
  },
];

export default function AdminLogin({ onLogin, onBackHome }) {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-4 md:p-6">
      <div className="w-full max-w-3xl bg-white rounded-md overflow-hidden shadow-lg border border-slate-200 p-6 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 mb-6">
          <div className="flex items-center gap-3.5">
            <img
              src="/logo.jpg"
              alt="Suvayatra Holidays logo"
              className="w-12 h-12 rounded-full object-cover bg-white ring-1 ring-slate-200"
            />
            <div>
              <h1 className="font-headline text-headline-sm font-bold text-deep-midnight-blue leading-tight">
                Suvayatra Holidays
              </h1>
              <span className="font-label text-label-sm font-bold text-gold-text uppercase">
                Staff &amp; CRM Portal — Direct Login
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 font-label text-label-md font-semibold text-deep-midnight-blue hover:text-gold-text transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Live Website</span>
          </button>
        </div>

        <p className="font-body text-body-md font-semibold text-slate-800 mb-5">
          Choose your department to enter the portal directly:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STAFF_ACCOUNTS.map((acc) => (
            <button
              key={acc.id}
              type="button"
              onClick={() => onLogin(acc)}
              className="text-left p-5 rounded-md border border-slate-200 bg-white hover:border-deep-midnight-blue hover:bg-deep-midnight-blue hover:text-white group transition-all flex flex-col justify-between gap-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md bg-deep-midnight-blue text-champagne-gold group-hover:bg-champagne-gold group-hover:text-deep-midnight-blue flex items-center justify-center shrink-0 transition-colors">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {acc.icon}
                  </span>
                </div>
                <div>
                  <div className="font-headline text-title-lg font-bold text-deep-midnight-blue group-hover:text-white leading-tight">
                    {acc.roleLabel}
                  </div>
                  <div className="font-body text-[13px] font-medium text-slate-700 group-hover:text-soft-sky-blue mt-1">
                    {acc.description}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200 group-hover:border-white/15">
                <span className="font-label text-label-sm font-bold text-gold-text group-hover:text-champagne-gold">
                  {acc.name}
                </span>
                <span className="inline-flex items-center gap-1 font-label text-label-md font-bold text-deep-midnight-blue group-hover:text-champagne-gold">
                  <span>Enter</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
