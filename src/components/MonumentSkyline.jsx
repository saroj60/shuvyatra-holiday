export default function MonumentSkyline({ onSelectMonument }) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-3 pb-7">
      <div className="flex items-end justify-between gap-3 sm:gap-6 border-b border-champagne-gold/30 pb-2">
        {/* 1. Eiffel Tower (Europe) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('Switzerland')}
          aria-label="Europe"
          className="group p-1.5 text-soft-sky-blue/75 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="6" x2="32" y2="14" stroke="#E5A93B" />
            <path d="M29 14 L35 14 L37 30 L27 30 Z" />
            <path d="M25 30 H39" stroke="#E5A93B" />
            <path d="M27 30 C25 40, 20 49, 14 56 H22 C25 49, 28 45, 32 45 C36 45, 39 49, 42 56 H50 C44 49, 39 40, 37 30" />
            <path d="M21 42 H43" stroke="#E5A93B" />
          </svg>
        </button>

        {/* 2. Burj Khalifa (Dubai) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('Dubai')}
          aria-label="Dubai"
          className="group p-1.5 text-champagne-gold/85 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="4" x2="32" y2="16" />
            <path d="M30 16 H34 V26 H30 Z" />
            <path d="M27 26 H37 V36 H27 Z" />
            <path d="M23 36 H41 V46 H23 Z" />
            <path d="M18 46 H46 V56 H18 Z" />
            <line x1="12" y1="56" x2="52" y2="56" />
          </svg>
        </button>

        {/* 3. Marina Bay Sands (Singapore) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('Singapore')}
          aria-label="Singapore"
          className="group p-1.5 text-soft-sky-blue/75 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 18 Q32 13, 56 17 L54 22 Q32 18, 12 22 Z" stroke="#E5A93B" />
            <path d="M16 22 L14 56 H22 L23 22" />
            <path d="M29 21 L28 56 H36 L36 21" />
            <path d="M42 22 L42 56 H50 L48 22" />
            <line x1="8" y1="56" x2="56" y2="56" />
          </svg>
        </button>

        {/* 4. Petronas Twin Towers (Malaysia) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('Malaysia')}
          aria-label="Malaysia"
          className="group p-1.5 text-soft-sky-blue/75 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="21" y1="8" x2="21" y2="16" stroke="#E5A93B" />
            <path d="M17 24 L21 16 L25 24 V56 H17 Z" />
            <line x1="43" y1="8" x2="43" y2="16" stroke="#E5A93B" />
            <path d="M39 24 L43 16 L47 24 V56 H39 Z" />
            <line x1="25" y1="36" x2="39" y2="36" stroke="#E5A93B" />
            <line x1="25" y1="40" x2="39" y2="40" />
            <line x1="10" y1="56" x2="54" y2="56" />
          </svg>
        </button>

        {/* 5. Pagoda / Mt. Fuji (Japan) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('Japan')}
          aria-label="Japan"
          className="group p-1.5 text-champagne-gold/85 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="8" x2="32" y2="15" />
            <path d="M22 22 Q32 18, 42 22 L38 15 H26 Z" />
            <path d="M18 34 Q32 30, 46 34 L40 26 H24 Z" />
            <path d="M14 46 Q32 42, 50 46 L42 38 H22 Z" />
            <rect x="26" y="46" width="12" height="10" />
            <line x1="10" y1="56" x2="54" y2="56" />
          </svg>
        </button>

        {/* 6. Sydney Opera House (Australia) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('Australia')}
          aria-label="Australia"
          className="group p-1.5 text-soft-sky-blue/75 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 48 Q18 22, 34 48" />
            <path d="M22 48 Q34 14, 48 48" stroke="#E5A93B" />
            <path d="M38 48 Q46 28, 56 48" />
            <path d="M8 48 H56 L53 56 H11 Z" />
          </svg>
        </button>

        {/* 7. Wat Arun / Thai Temple Spire (Thailand) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('Thailand')}
          aria-label="Thailand"
          className="group hidden sm:block p-1.5 text-soft-sky-blue/75 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="7" x2="32" y2="16" stroke="#E5A93B" />
            <path d="M28 24 C28 18, 36 18, 36 24 L39 36 H25 Z" />
            <path d="M20 36 H44 L47 46 H17 Z" />
            <path d="M14 46 H50 V56 H14 Z" />
            <path d="M28 56 V48 C28 45, 36 45, 36 48 V56" stroke="#E5A93B" />
          </svg>
        </button>

        {/* 8. Boudhanath Stupa (Nepal) */}
        <button
          type="button"
          onClick={() => onSelectMonument && onSelectMonument('all')}
          aria-label="Nepal"
          className="group hidden md:block p-1.5 text-champagne-gold/85 hover:text-champagne-gold transition-colors duration-state-change hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="32" y1="8" x2="32" y2="14" />
            <path d="M28 26 L32 14 L36 26 Z" />
            <rect x="27" y="26" width="10" height="6" />
            <path d="M16 46 C16 34, 48 34, 48 46 Z" />
            <path d="M11 46 H53 V56 H11 Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
