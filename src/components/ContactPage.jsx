import { useState } from 'react';
import Reveal from './Reveal';

export default function ContactPage({ onBackHome, onAddEnquiry }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Holiday Package');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAddEnquiry) {
      onAddEnquiry({
        source: 'Contact Form',
        subject: `${name} (${service})`,
        details: `${phone} • ${email} — ${message}`,
      });
    }
    setSubmitted(true);
  };

  return (
    <div className="flex-1">
      {/* Contact Hero Banner */}
      <section className="relative bg-deep-midnight-blue text-light-on-primary py-10 lg:py-14 border-b border-champagne-gold/30 overflow-hidden">
        <img
          src="/images/dubai.jpg"
          alt="International skyline at sunset"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-midnight-blue/95 via-deep-midnight-blue/85 to-deep-midnight-blue/70" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 font-label text-label-lg text-champagne-gold hover:text-light-secondary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Home</span>
            </button>
            <span className="font-label text-label-md text-soft-sky-blue/85">
              Kumaripati-19, Lalitpur • 01-5401641
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container/90 border border-champagne-gold/50">
                <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                  support_agent
                </span>
                <span className="font-label text-label-md text-champagne-gold">
                  24/7 WhatsApp &amp; Lalitpur Desk
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gradient-hero text-balance">
                Contact Us
              </h1>
              <p className="font-body text-body-lg text-soft-sky-blue max-w-2xl text-pretty">
                Reach our travel specialists in Kumaripati, Lalitpur for international flight fares, embassy visa guidance, or custom holiday quotes in NPR.
              </p>
            </div>

            {/* 3-Image Contact Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/singapore.jpg"
                  alt="Lalitpur travel consultation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Lalitpur Desk
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/story-passport.jpg"
                  alt="24/7 flight and visa support"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  24/7 Support
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-32 sm:h-36 col-span-2 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/malaysia.jpg"
                  alt="Global holiday planning"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Kumaripati-19, Lalitpur • +977 9714584128
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section id="page-content" className="scroll-mt-24 md:scroll-mt-28 py-14 lg:py-20 max-w-[1280px] mx-auto px-4 md:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-md bg-deep-midnight-blue text-champagne-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  location_on
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-primary">Head Office</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Seashell Tours and Travels Pvt. Ltd.
                  <br />
                  Kumaripati-19, Lalitpur, Nepal
                </p>
                <a
                  href="https://maps.google.com/?q=Kumaripati,+Lalitpur,+Nepal"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-md text-gold-text hover:underline mt-1"
                >
                  <span>Open in Google Maps</span>
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-md bg-deep-midnight-blue text-champagne-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  call
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="font-title text-title-md text-light-primary">Phone &amp; WhatsApp</h2>
                <div className="flex flex-col gap-1 font-body text-body-md text-light-on-surface-variant tabular-nums">
                  <a href="tel:015401641" className="hover:text-light-primary transition-colors">
                    Landline: 01-5401641
                  </a>
                  <a href="tel:+9779714584128" className="hover:text-light-primary transition-colors">
                    Mobile / WhatsApp: +977 9714584128
                  </a>
                </div>
                <a
                  href="https://wa.me/9779714584128"
                  target="_blank"
                  rel="noreferrer"
                  className="self-start inline-flex items-center gap-2 bg-champagne-gold text-deep-midnight-blue px-4 py-2 rounded font-label text-label-md hover:bg-light-secondary-container transition-colors mt-1"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    chat
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-md bg-deep-midnight-blue text-champagne-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  schedule
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-primary">
                  Email &amp; Office Hours
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  info@seashelltravels.com.np
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Sunday – Friday: 9:30 AM – 6:00 PM
                  <br />
                  Saturday: By prior appointment
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-5 shadow-sm"
            >
              <div className="md:col-span-2 flex flex-col gap-1 pb-2 border-b border-light-outline-variant">
                <span className="font-label text-label-md text-gold-text uppercase">
                  Send a Message
                </span>
                <h2 className="font-headline text-headline-sm text-light-primary">
                  Request a Call Back or Travel Quote
                </h2>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Your full name"
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">
                  Phone / WhatsApp
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="+977 98XXXXXXXX"
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Email Address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Service Needed</span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  <option>Holiday Package</option>
                  <option>Flight Ticketing</option>
                  <option>Visa Assistance</option>
                  <option>Honeymoon Escape</option>
                  <option>Group / Corporate Tour</option>
                  <option>General Enquiry</option>
                </select>
              </label>

              <label className="md:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Share your destination, travel dates, number of travelers, or visa questions..."
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                {submitted ? (
                  <p className="font-body text-body-md text-success font-medium" role="status">
                    Thank you, {name}! Your message has been received. Our Lalitpur desk will contact you shortly.
                  </p>
                ) : (
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    We reply to all enquiries within 4 business hours.
                  </span>
                )}
                <button
                  type="submit"
                  className="w-full sm:w-auto ml-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors shrink-0"
                >
                  <span>Send Message</span>
                  <span className="material-symbols-outlined text-[18px] text-champagne-gold" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
        </Reveal>

        {/* Interactive Location Map */}
        <Reveal delay={120}>
          <div className="mt-12 bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-light-surface-container border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-gold-text" aria-hidden="true">
                map
              </span>
              <h2 className="font-title text-title-md text-light-primary">
                Find Us in Kumaripati-19, Lalitpur, Nepal
              </h2>
            </div>
            <a
              href="https://maps.google.com/?q=Kumaripati-19,+Lalitpur,+Nepal"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-gold-text transition-colors"
            >
              <span>Get Directions</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
          <div className="w-full h-[360px] md:h-[420px] bg-soft-sky-blue">
            <iframe
              title="SeaShell Tours and Travels Pvt. Ltd. — Kumaripati-19, Lalitpur Map"
              src="https://www.google.com/maps?q=Kumaripati,+Lalitpur,+Nepal&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
        </Reveal>
      </section>
    </div>
  );
}
