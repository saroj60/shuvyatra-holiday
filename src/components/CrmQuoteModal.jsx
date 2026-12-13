import { formatNPR } from './crmConstants';

export default function CrmQuoteModal({ lead, onClose }) {
  if (!lead) return null;

  const quoteTotal = Number(lead.estimatedValue) || 0;
  const paid = Number(lead.paidAmount) || 0;
  const balance = Math.max(0, quoteTotal - paid);
  const perTraveler = lead.travelers > 0 ? Math.round(quoteTotal / lead.travelers) : quoteTotal;

  return (
    <div
      className="fixed inset-0 z-[60] bg-deep-midnight-blue/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-label="Printable Quote and Invoice"
    >
      <div className="bg-white text-slate-900 rounded-md w-full max-w-3xl shadow-2xl overflow-hidden border border-champagne-gold/60">
        {/* Action Bar (hidden when printing) */}
        <div className="bg-deep-midnight-blue text-white px-6 py-3 flex items-center justify-between print:hidden">
          <span className="font-label text-label-md text-champagne-gold">
            Suvayatra Holidays — Official Quotation / Invoice
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-champagne-gold text-deep-midnight-blue px-4 py-1.5 rounded font-label text-label-md hover:bg-light-secondary-container"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                print
              </span>
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-light-primary-container text-soft-sky-blue hover:text-white"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Printable Document */}
        <div className="p-8 md:p-10 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.jpg"
                alt="Suvayatra Holidays Logo"
                className="w-16 h-16 rounded-full object-cover border border-slate-200"
              />
              <div>
                <h2 className="font-headline text-2xl text-deep-midnight-blue font-bold">
                  Suvayatra Holidays
                </h2>
                <p className="text-sm text-slate-600">
                  Koteshwor-32, Kathmandu, Nepal, 44600
                </p>
                <p className="text-sm text-slate-600">
                  +977 980-3997680 • info@suvayatraholidays.com • suvayatratravel.com.np
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-block px-3 py-1 rounded bg-slate-100 text-deep-midnight-blue font-label text-xs uppercase tracking-wider">
                {paid > 0 ? 'Booking Invoice' : 'Travel Quotation'}
              </span>
              <p className="text-sm text-slate-600 mt-2 tabular-nums">
                Ref: <strong className="text-slate-900">{lead.id.toUpperCase()}</strong>
              </p>
              <p className="text-sm text-slate-600 tabular-nums">
                Date: {new Date().toISOString().slice(0, 10)}
              </p>
            </div>
          </div>

          {/* Client & Trip Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-4 rounded border border-slate-200">
            <div>
              <span className="text-xs font-label uppercase text-slate-500">Prepared For</span>
              <p className="font-title text-base text-slate-900 font-semibold mt-1">{lead.name}</p>
              {lead.phone && <p className="text-sm text-slate-600 tabular-nums">{lead.phone}</p>}
              {lead.email && <p className="text-sm text-slate-600">{lead.email}</p>}
            </div>
            <div>
              <span className="text-xs font-label uppercase text-slate-500">Trip Summary</span>
              <p className="font-title text-base text-slate-900 font-semibold mt-1">
                {lead.destination}
              </p>
              <p className="text-sm text-slate-600">
                Travelers: {lead.travelers} • Travel Date: {lead.travelDate || 'To be confirmed'}
              </p>
              {lead.flightInfo?.airline && (
                <p className="text-sm text-slate-600">
                  Flight: {lead.flightInfo.airline} ({lead.flightInfo.route})
                </p>
              )}
            </div>
          </div>

          {/* Line Items */}
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-deep-midnight-blue text-xs font-label uppercase text-slate-600">
                <th className="py-2.5">Description</th>
                <th className="py-2.5 text-center">Travelers</th>
                <th className="py-2.5 text-right">Per Person (NPR)</th>
                <th className="py-2.5 text-right">Total (NPR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              <tr>
                <td className="py-3.5">
                  <div className="font-semibold text-slate-900">{lead.destination}</div>
                  <div className="text-slate-600 text-xs">
                    Includes flights, hotel accommodation, transfers &amp; visa assistance as discussed.
                  </div>
                </td>
                <td className="py-3.5 text-center tabular-nums">{lead.travelers}</td>
                <td className="py-3.5 text-right tabular-nums">{formatNPR(perTraveler)}</td>
                <td className="py-3.5 text-right tabular-nums font-semibold">{formatNPR(quoteTotal)}</td>
              </tr>
            </tbody>
          </table>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full sm:w-72 flex flex-col gap-2 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between">
                <span className="text-slate-600">Grand Total</span>
                <span className="font-semibold tabular-nums">{formatNPR(quoteTotal)}</span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Advance / Paid</span>
                <span className="font-semibold tabular-nums">{formatNPR(paid)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-deep-midnight-blue border-t border-slate-300 pt-2">
                <span>Balance Due</span>
                <span className="tabular-nums">{formatNPR(balance)}</span>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
            <span>Thank you for choosing Suvayatra Holidays — Always Open for You.</span>
            <span>Quotation valid for 7 days subject to airline &amp; hotel availability.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
