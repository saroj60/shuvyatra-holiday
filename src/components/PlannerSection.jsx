import { useEffect, useMemo, useState } from 'react';

const REGION_RATES = [
  {
    match: ['thailand', 'malaysia', 'vietnam', 'bangkok', 'phuket', 'hanoi'],
    label: 'Southeast Asia Value',
    dailyRate: 12000,
    flightPerPerson: 42000,
    visaPerPerson: 6500,
  },
  {
    match: ['singapore', 'bali', 'indonesia', 'dubai', 'uae'],
    label: 'Singapore / Bali / Dubai',
    dailyRate: 16500,
    flightPerPerson: 58000,
    visaPerPerson: 11000,
  },
  {
    match: ['japan', 'korea', 'tokyo', 'seoul', 'kyoto'],
    label: 'East Asia (Japan / Korea)',
    dailyRate: 24000,
    flightPerPerson: 112000,
    visaPerPerson: 12000,
  },
  {
    match: ['switzerland', 'europe', 'paris', 'zurich', 'australia', 'sydney', 'uk', 'london'],
    label: 'Europe / Australia',
    dailyRate: 32000,
    flightPerPerson: 148000,
    visaPerPerson: 18500,
  },
];

const DEFAULT_RATE = {
  label: 'International Standard',
  dailyRate: 16500,
  flightPerPerson: 60000,
  visaPerPerson: 10000,
};

const HOTEL_MULTIPLIERS = {
  '3-Star Comfort': 1.0,
  '4-Star Premium': 1.35,
  '5-Star Luxury': 1.85,
};

function formatNPR(amount) {
  return `NPR ${Math.round(amount).toLocaleString('en-US')}`;
}

export default function PlannerSection({ presetCountry, presetPreference, onAddEnquiry }) {
  const [country, setCountry] = useState(presetCountry || '');
  const [dates, setDates] = useState('');
  const [days, setDays] = useState(5);
  const [travelersCount, setTravelersCount] = useState(2);
  const [hotelTier, setHotelTier] = useState('4-Star Premium');
  const [includeFlights, setIncludeFlights] = useState(true);
  const [includeVisa, setIncludeVisa] = useState(true);
  const [includeTransfers, setIncludeTransfers] = useState(true);
  const [preferences, setPreferences] = useState(presetPreference || '');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (presetCountry) setCountry(presetCountry);
    if (presetPreference) setPreferences(presetPreference);
    setSubmitted(false);
  }, [presetCountry, presetPreference]);

  const estimate = useMemo(() => {
    const q = country.toLowerCase();
    const rate =
      REGION_RATES.find((r) => r.match.some((kw) => q.includes(kw))) || DEFAULT_RATE;
    const multiplier = HOTEL_MULTIPLIERS[hotelTier] || 1.35;

    const stayAndTours = rate.dailyRate * multiplier * days * travelersCount;
    const flights = includeFlights ? rate.flightPerPerson * travelersCount : 0;
    const visa = includeVisa ? rate.visaPerPerson * travelersCount : 0;
    const transfers = includeTransfers ? 4500 * travelersCount : 0;

    const total = stayAndTours + flights + visa + transfers;
    const perPerson = travelersCount > 0 ? total / travelersCount : total;

    return {
      tierLabel: rate.label,
      stayAndTours,
      flights,
      visa,
      transfers,
      total,
      perPerson,
    };
  }, [country, days, travelersCount, hotelTier, includeFlights, includeVisa, includeTransfers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAddEnquiry) {
      onAddEnquiry({
        source: 'Holiday Planner',
        subject: `${country} • ${dates} (${days} Days)`,
        details: `${travelersCount} Traveler(s) • ${hotelTier} • Est. ${formatNPR(
          estimate.total
        )} total (${formatNPR(estimate.perPerson)}/person)${
          preferences ? ` — ${preferences}` : ''
        }`,
      });
    }
    setSubmitted(true);
  };

  return (
    <section id="planner" className="py-16 lg:py-24 bg-deep-midnight-blue text-light-on-primary">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="font-label text-label-md text-champagne-gold uppercase">
            Bespoke Itinerary &amp; Quote Desk
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-hero text-balance">
            Your Dream Destination. Your Perfect Journey.
          </h2>
          <p className="font-body text-body-lg text-soft-sky-blue text-pretty">
            Adjust your destination, trip duration, hotel tier, and included services to see an instant rough estimate in NPR — then submit for a tailored quote within 24 hours.
          </p>

          {/* Live Rough Price Estimate Card */}
          <div className="bg-light-primary-container/90 border border-champagne-gold/50 rounded-md p-6 flex flex-col gap-4 shadow-lg">
            <div className="flex items-center justify-between gap-2 border-b border-champagne-gold/25 pb-3">
              <div>
                <span className="font-label text-label-sm text-champagne-gold uppercase block">
                  Live Rough Estimate
                </span>
                <span className="font-body text-body-md text-soft-sky-blue">
                  {estimate.tierLabel} • {days} Days • {travelersCount} Traveler{travelersCount === 1 ? '' : 's'}
                </span>
              </div>
              <span className="material-symbols-outlined text-[26px] text-champagne-gold" aria-hidden="true">
                calculate
              </span>
            </div>

            <div className="flex flex-col gap-1.5 font-body text-body-md text-soft-sky-blue tabular-nums">
              <div className="flex justify-between">
                <span>Hotels &amp; Sightseeing ({hotelTier})</span>
                <span>{formatNPR(estimate.stayAndTours)}</span>
              </div>
              {includeFlights && (
                <div className="flex justify-between">
                  <span>Est. Return Flights</span>
                  <span>{formatNPR(estimate.flights)}</span>
                </div>
              )}
              {includeVisa && (
                <div className="flex justify-between">
                  <span>Visa Assistance &amp; Filing</span>
                  <span>{formatNPR(estimate.visa)}</span>
                </div>
              )}
              {includeTransfers && (
                <div className="flex justify-between">
                  <span>Private Airport Transfers</span>
                  <span>{formatNPR(estimate.transfers)}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-champagne-gold/25 flex items-baseline justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-soft-sky-blue/80 block">
                  Rough Total
                </span>
                <span className="font-headline text-headline-md text-champagne-gold tabular-nums">
                  {formatNPR(estimate.total)}
                </span>
              </div>
              <div className="text-right">
                <span className="font-label text-label-sm text-soft-sky-blue/80 block">
                  Approx. Per Person
                </span>
                <span className="font-title text-title-md text-white tabular-nums">
                  {formatNPR(estimate.perPerson)}
                </span>
              </div>
            </div>

            <p className="font-body text-[12px] text-soft-sky-blue/75">
              *Indicative rough estimate. Exact NPR quote depends on travel dates and live airline seat availability.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-light-surface-container-low text-light-on-surface rounded-md p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-5 shadow-xl"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Preferred Country</span>
              <input
                type="text"
                required
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="e.g. Switzerland, Japan, Bali, Dubai"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Travel Dates</span>
              <input
                type="text"
                required
                value={dates}
                onChange={(e) => {
                  setDates(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="e.g. 15–22 March 2027"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">
                Trip Duration ({days} Days)
              </span>
              <input
                type="range"
                min={3}
                max={14}
                value={days}
                onChange={(e) => {
                  setDays(Number(e.target.value));
                  setSubmitted(false);
                }}
                className="w-full accent-deep-midnight-blue mt-2"
              />
              <div className="flex justify-between text-[11px] font-label text-light-on-surface-variant">
                <span>3 Days</span>
                <span>7 Days</span>
                <span>14 Days</span>
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Number of Travelers</span>
              <input
                type="number"
                min={1}
                max={30}
                value={travelersCount}
                onChange={(e) => {
                  setTravelersCount(Math.max(1, Number(e.target.value) || 1));
                  setSubmitted(false);
                }}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="md:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Hotel Tier</span>
              <select
                value={hotelTier}
                onChange={(e) => {
                  setHotelTier(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>3-Star Comfort</option>
                <option>4-Star Premium</option>
                <option>5-Star Luxury</option>
              </select>
            </label>

            <div className="md:col-span-2 flex flex-wrap gap-4 pt-1">
              <label className="inline-flex items-center gap-2 font-body text-body-md text-light-primary cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeFlights}
                  onChange={(e) => setIncludeFlights(e.target.checked)}
                  className="rounded text-success focus:ring-success"
                />
                <span>Return Flights</span>
              </label>
              <label className="inline-flex items-center gap-2 font-body text-body-md text-light-primary cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeVisa}
                  onChange={(e) => setIncludeVisa(e.target.checked)}
                  className="rounded text-success focus:ring-success"
                />
                <span>Visa Assistance</span>
              </label>
              <label className="inline-flex items-center gap-2 font-body text-body-md text-light-primary cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTransfers}
                  onChange={(e) => setIncludeTransfers(e.target.checked)}
                  className="rounded text-success focus:ring-success"
                />
                <span>Private Transfers</span>
              </label>
            </div>

            <label className="md:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Travel Preferences</span>
              <textarea
                rows={3}
                value={preferences}
                onChange={(e) => {
                  setPreferences(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Honeymoon surprises, preferred airline, dietary needs, or special excursions..."
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
              {submitted ? (
                <p className="font-body text-body-md text-success font-medium" role="status">
                  Thank you! Your custom holiday request (Est. {formatNPR(estimate.total)}) has been sent to our Kathmandu desk.
                </p>
              ) : (
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Direct consultation at Koteshwor-32, Kathmandu or WhatsApp (+977 980-3997680)
                </span>
              )}
              <button
                type="submit"
                className="w-full sm:w-auto ml-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded font-label transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
              >
                <span className="font-label text-label-lg">Create My Holiday</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
