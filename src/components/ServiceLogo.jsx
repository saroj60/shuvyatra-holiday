export default function ServiceLogo({ type }) {
  switch (type) {
    case 'flights':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-14 h-14 shrink-0"
          role="img"
          aria-label="Flight Ticketing logo"
        >
          <circle cx="32" cy="32" r="30" fill="#E3F2FA" stroke="#073566" strokeWidth="2.5" />
          <path
            d="M12 42 C22 36, 42 48, 52 38"
            fill="none"
            stroke="#0A8FD3"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="46" cy="18" r="5" fill="#E5A93B" />
          <path
            d="M16 28 C26 16, 40 14, 49 21"
            fill="none"
            stroke="#073566"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          <path
            d="M44 21 L32 25 L24 19 L21 21 L26 28 L19 31 L15 28 L13 30 L18 35 L22 39 L24 37 L23 33 L30 30 L34 39 L37 37 L35 28 L46 24 C48 23, 47 20, 44 21 Z"
            fill="#073566"
          />
        </svg>
      );

    case 'visa':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-14 h-14 shrink-0"
          role="img"
          aria-label="Visa Assistance logo"
        >
          <circle cx="32" cy="32" r="30" fill="#E3F2FA" stroke="#073566" strokeWidth="2.5" />
          <rect x="17" y="14" width="24" height="34" rx="3" fill="#073566" />
          <rect x="20" y="17" width="18" height="28" rx="1.5" fill="none" stroke="#E5A93B" strokeWidth="1.2" />
          <circle cx="29" cy="27" r="5.5" fill="none" stroke="#E5A93B" strokeWidth="1.5" />
          <ellipse cx="29" cy="27" rx="2.5" ry="5.5" fill="none" stroke="#E5A93B" strokeWidth="1.2" />
          <line x1="23.5" y1="27" x2="34.5" y2="27" stroke="#E5A93B" strokeWidth="1.2" />
          <rect x="23" y="36" width="12" height="2.2" rx="1" fill="#E3F2FA" />
          <circle cx="43" cy="41" r="9" fill="#E5A93B" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M39 41 L42 44 L47.5 38"
            fill="none"
            stroke="#073566"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'holidays':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-14 h-14 shrink-0"
          role="img"
          aria-label="Holiday Packages logo"
        >
          <circle cx="32" cy="32" r="30" fill="#FFF2D6" stroke="#073566" strokeWidth="2.5" />
          <circle cx="42" cy="20" r="6" fill="#E5A93B" />
          <path
            d="M10 42 Q21 36 32 42 T54 42"
            fill="none"
            stroke="#0A8FD3"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <rect x="18" y="24" width="24" height="19" rx="3" fill="#073566" />
          <path
            d="M25 24 V20 C25 18.5, 26 17.5, 27.5 17.5 H32.5 C34 17.5, 35 18.5, 35 20 V24"
            fill="none"
            stroke="#073566"
            strokeWidth="2.4"
          />
          <line x1="24" y1="24" x2="24" y2="43" stroke="#E5A93B" strokeWidth="2.2" />
          <line x1="36" y1="24" x2="36" y2="43" stroke="#E5A93B" strokeWidth="2.2" />
          <circle cx="44" cy="40" r="6.5" fill="#E5A93B" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M44 36.5 V43.5 M40.5 40 H47.5" stroke="#073566" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'honeymoon':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-14 h-14 shrink-0"
          role="img"
          aria-label="Honeymoon Escapes logo"
        >
          <circle cx="32" cy="32" r="30" fill="#FFF2D6" stroke="#9A6312" strokeWidth="2.5" />
          <circle cx="32" cy="28" r="10" fill="#E5A93B" opacity="0.9" />
          <path
            d="M11 42 Q21 37 32 42 T53 42"
            fill="none"
            stroke="#0A8FD3"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M32 39 C32 39, 20 31, 20 23.5 C20 19.8, 23 17, 26.5 17 C29 17, 31 18.5, 32 20.5 C33 18.5, 35 17, 37.5 17 C41 17, 44 19.8, 44 23.5 C44 31, 32 39, 32 39 Z"
            fill="#073566"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'groups':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-14 h-14 shrink-0"
          role="img"
          aria-label="Group Departures logo"
        >
          <circle cx="32" cy="32" r="30" fill="#E3F2FA" stroke="#073566" strokeWidth="2.5" />
          <circle cx="32" cy="24" r="5" fill="#E5A93B" />
          <path d="M23 41 C23 34, 41 34, 41 41" fill="#073566" />
          <circle cx="20" cy="27" r="4" fill="#0A8FD3" />
          <path d="M13 42 C13 36.5, 25 36.5, 25 42" fill="#0A8FD3" />
          <circle cx="44" cy="27" r="4" fill="#0A8FD3" />
          <path d="M39 42 C39 36.5, 51 36.5, 51 42" fill="#0A8FD3" />
          <path
            d="M16 47 H48"
            stroke="#E5A93B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'corporate':
    default:
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-14 h-14 shrink-0"
          role="img"
          aria-label="Corporate & Travel Insurance logo"
        >
          <circle cx="32" cy="32" r="30" fill="#E3F2FA" stroke="#073566" strokeWidth="2.5" />
          <rect x="15" y="23" width="34" height="22" rx="3" fill="#073566" />
          <path
            d="M25 23 V19 C25 17.8, 26 17, 27.2 17 H36.8 C38 17, 39 17.8, 39 19 V23"
            fill="none"
            stroke="#073566"
            strokeWidth="2.5"
          />
          <path d="M15 32 H49" stroke="#0A8FD3" strokeWidth="2" />
          <rect x="29" y="29" width="6" height="6" rx="1.2" fill="#E5A93B" />
        </svg>
      );
  }
}
