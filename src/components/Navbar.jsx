import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#top', id: 'top', label: 'Home' },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#destinations', id: 'destinations', label: 'Destinations' },
  { href: '#packages', id: 'packages', label: 'Packages' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#why-us', id: 'why-us', label: 'About Us' },
  { href: '#footer', id: 'footer', label: 'Contact' },
];

export default function Navbar({ currentPage, onNavigate, siteSettings }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      if (currentPage !== 'home') return;

      const scrollPos = window.scrollY + 140;
      let current = 'top';
      for (const link of NAV_LINKS) {
        if (
          link.id === 'services' ||
          link.id === 'destinations' ||
          link.id === 'packages' ||
          link.id === 'gallery' ||
          link.id === 'why-us' ||
          link.id === 'footer'
        ) {
          continue;
        }
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMobileOpen(false);
    if (link.id === 'services') {
      onNavigate('services');
    } else if (link.id === 'destinations') {
      onNavigate('destinations');
    } else if (link.id === 'packages') {
      onNavigate('packages');
    } else if (link.id === 'gallery') {
      onNavigate('gallery');
    } else if (link.id === 'why-us') {
      onNavigate('about');
    } else if (link.id === 'footer') {
      onNavigate('contact');
    } else {
      setActiveId(link.id);
      onNavigate('home', link.id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow duration-state-change ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      {/* Top Contact & Services Utility Strip */}
      <div className="hidden md:block bg-deep-midnight-blue text-soft-sky-blue border-b border-champagne-gold/25">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-9 flex items-center justify-between text-[12px] font-body">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[14px] text-champagne-gold" aria-hidden="true">
                location_on
              </span>
              <span>{siteSettings?.address || 'Kumaripati-19, Lalitpur, Nepal'}</span>
            </span>
            <span className="text-champagne-gold/50" aria-hidden="true">|</span>
            <span className="text-champagne-gold font-medium tracking-wide">
              Flights • Visa Assistance • Holiday Packages
            </span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <a
              href={`tel:${(siteSettings?.phone || '015401641').replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-champagne-gold transition-colors"
            >
              <span className="material-symbols-outlined text-[14px] text-champagne-gold" aria-hidden="true">
                call
              </span>
              <span>{siteSettings?.phone || '01-5401641'}</span>
            </a>
            <span className="text-champagne-gold/50" aria-hidden="true">|</span>
            <a
              href={`https://wa.me/${(siteSettings?.whatsapp || '9779714584128').replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-champagne-gold transition-colors"
            >
              <span className="material-symbols-outlined text-[14px] text-champagne-gold" aria-hidden="true">
                chat
              </span>
              <span>{siteSettings?.whatsapp || '+977 9714584128'}</span>
            </a>
            <span className="text-champagne-gold/50" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1 text-champagne-gold hover:text-white transition-colors font-medium"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                login
              </span>
              <span>Login</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-light-surface-container-low/95 backdrop-blur-md border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-[72px] flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, { id: 'top' })}
            className="flex items-center gap-3 shrink-0 group"
          >
            <img
              src="/logo.jpg"
              alt="SeaShell Tours & Travels Pvt. Ltd. logo"
              className="w-12 h-12 rounded-full object-cover bg-white ring-1 ring-champagne-gold/50 shadow-sm transition-transform duration-state-change group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-md md:text-title-lg text-gradient-brand leading-none tracking-tight whitespace-nowrap">
                Seashell Tours &amp; Travels
              </span>
              <span className="font-label text-label-sm text-gold-text mt-1 uppercase tracking-wider whitespace-nowrap">
                Pvt. Ltd. • Lalitpur
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                currentPage === 'services'
                  ? link.id === 'services'
                  : currentPage === 'destinations'
                    ? link.id === 'destinations'
                    : currentPage === 'packages'
                      ? link.id === 'packages'
                      : currentPage === 'gallery'
                        ? link.id === 'gallery'
                        : currentPage === 'about'
                          ? link.id === 'why-us'
                          : currentPage === 'contact'
                            ? link.id === 'footer'
                            : activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`relative whitespace-nowrap font-label text-label-lg py-1.5 transition-colors duration-state-change ${
                    isActive
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-champagne-gold transition-transform duration-state-change origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="https://wa.me/9779714584128"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-primary hover:border-champagne-gold hover:bg-light-secondary-container/40 transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                chat
              </span>
            </a>
            <a
              href="#planner"
              onClick={(e) => handleLinkClick(e, { id: 'planner' })}
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
            >
              <span>Plan Your Holiday</span>
              <span className="material-symbols-outlined text-[17px] text-champagne-gold" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-soft-sky-blue transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-light-outline-variant bg-light-surface-container-low px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                currentPage === 'services'
                  ? link.id === 'services'
                  : currentPage === 'destinations'
                    ? link.id === 'destinations'
                    : currentPage === 'packages'
                      ? link.id === 'packages'
                      : currentPage === 'gallery'
                        ? link.id === 'gallery'
                        : currentPage === 'about'
                          ? link.id === 'why-us'
                          : currentPage === 'contact'
                            ? link.id === 'footer'
                            : activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`font-label text-label-lg py-2 px-3 rounded transition-colors ${
                    isActive
                      ? 'bg-soft-sky-blue text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-2 mt-1 border-t border-light-outline-variant flex flex-col gap-2">
              <a
                href="#planner"
                onClick={(e) => handleLinkClick(e, { id: 'planner' })}
                className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg"
              >
                <span>Plan Your Holiday</span>
              </a>
              <div className="flex items-center justify-between text-[12px] text-light-on-surface-variant px-1 pt-1 tabular-nums">
                <span>01-5401641</span>
                <span>+977 9714584128</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
