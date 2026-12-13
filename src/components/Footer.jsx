import { useState } from 'react';
import Reveal from './Reveal';

export default function Footer({ onOpenAdmin, siteSettings }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer"
      className="bg-deep-midnight-blue text-light-on-primary pt-16 pb-10 border-t border-champagne-gold/30"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-light-on-primary/15">
          {/* Company Information & WhatsApp */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="Suvayatra Holidays logo"
                className="w-11 h-11 rounded-full object-cover bg-white ring-1 ring-champagne-gold/50 shrink-0"
              />
              <span className="font-headline text-title-lg text-light-on-primary">
                {siteSettings?.companyName || 'Suvayatra Holidays'}
              </span>
            </div>
            <p className="font-body text-body-md text-soft-sky-blue max-w-sm">
              Kathmandu&apos;s trusted travel agency for holiday packages, flight booking, and visa processing. Always open to serve you.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`https://wa.me/${(siteSettings?.whatsapp || '9779803997680').replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-champagne-gold text-deep-midnight-blue px-4 py-2.5 rounded font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* International Destinations */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-lg text-champagne-gold">Destinations</h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-soft-sky-blue">
              <li>
                <a href="#destinations" className="hover:text-champagne-gold transition-colors">
                  Singapore &amp; Malaysia
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-champagne-gold transition-colors">
                  Thailand &amp; Bali
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-champagne-gold transition-colors">
                  Dubai, UAE
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-champagne-gold transition-colors">
                  Vietnam &amp; Japan
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-champagne-gold transition-colors">
                  Switzerland &amp; Australia
                </a>
              </li>
            </ul>
          </div>

          {/* Tour Categories */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-lg text-champagne-gold">Tour Categories</h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-soft-sky-blue">
              <li>
                <a href="#categories" className="hover:text-champagne-gold transition-colors">
                  Family Holidays
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-champagne-gold transition-colors">
                  Honeymoon Packages
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-champagne-gold transition-colors">
                  Group Departures
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-champagne-gold transition-colors">
                  Luxury Vacations
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-champagne-gold transition-colors">
                  Corporate &amp; Student
                </a>
              </li>
            </ul>
          </div>

          {/* Office Address & Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-label text-label-lg text-champagne-gold">Nepal Head Office</h3>
            <div className="flex flex-col gap-1.5 font-body text-body-md text-soft-sky-blue">
              <p className="text-balance">
                {siteSettings?.address || 'Koteshwor-32, Kathmandu, Nepal, 44600'}
              </p>
              <p className="tabular-nums">
                {siteSettings?.phone || '+977 980-3997680'} • Always open
              </p>
              <p>{siteSettings?.email || 'info@suvayatraholidays.com'}</p>
              <a
                href={`https://${siteSettings?.website || 'suvayatratravel.com.np'}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-champagne-gold transition-colors w-fit"
              >
                {siteSettings?.website || 'suvayatratravel.com.np'}
              </a>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 pt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for seasonal offers"
                aria-label="Email for newsletter"
                className="flex-1 rounded-sm border border-light-on-primary/25 bg-light-primary-container px-3 py-2 font-body text-body-md text-light-on-primary placeholder:text-soft-sky-blue/70 focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-sm bg-champagne-gold text-deep-midnight-blue font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="font-body text-body-md text-champagne-gold" role="status">
                Subscribed to seasonal international holiday updates.
              </p>
            )}
          </div>
        </div>
        </Reveal>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-md text-soft-sky-blue">
          <p>© 2026 Suvayatra Holidays. Travel Agency, Koteshwor-32, Kathmandu, Nepal.</p>
          <div className="flex items-center gap-5">
            <a
              href={`https://www.instagram.com/${siteSettings?.instagram || 'suvayatraholidays'}/`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-champagne-gold transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/suvayatraholidays"
              target="_blank"
              rel="noreferrer"
              className="hover:text-champagne-gold transition-colors"
            >
              Facebook
            </a>
            <a
              href={`https://${siteSettings?.website || 'suvayatratravel.com.np'}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-champagne-gold transition-colors"
            >
              Website
            </a>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-champagne-gold hover:text-white transition-colors font-medium"
              >
                Admin Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
