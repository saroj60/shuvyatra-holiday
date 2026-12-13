import { useEffect, useRef, useState } from 'react';

const QUICK_PROMPTS = [
  'Show Dubai or Singapore packages',
  'Visa assistance for Nepali travelers',
  'Best honeymoon packages',
  'Office address & WhatsApp',
];

export default function TravelChatbot({
  packages,
  siteSettings,
  onNavigate,
  onOpenPlanner,
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Namaste! I am the Suvayatra AI Travel Assistant. Ask me about holiday packages, flight ticketing, visa assistance, or NPR pricing.',
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const generateReply = (userText) => {
    const q = userText.toLowerCase();

    const matchedPackages = packages.filter(
      (p) =>
        q.includes(p.destination.toLowerCase()) ||
        q.includes(p.title.toLowerCase()) ||
        (q.includes('honeymoon') &&
          (p.destination === 'Bali' ||
            p.destination === 'Thailand' ||
            p.destination === 'Switzerland'))
    );

    const asksFlight =
      q.includes('flight') || q.includes('ticket') || q.includes('airfare');
    const asksVisa =
      q.includes('visa') || q.includes('vfs') || q.includes('embassy') || q.includes('document');

    if (asksFlight) {
      const destName = matchedPackages[0]?.destination || '';
      const destNote = destName
        ? `For ${destName}, we offer direct & 1-stop connections from Kathmandu (TIA) with competitive NPR fares.`
        : 'We book international & domestic flights departing Kathmandu (TIA), Pokhara, and Bhairahawa with group fare blocks and 24/7 date-change support.';
      return {
        text: `${destNote}\n\nShare your travel dates for today's live airline seat fare.`,
        action: {
          label: destName ? `Request ${destName} Flight Quote` : 'Request Flight Quote',
          plannerCountry: destName ? `${destName} Flight Ticketing` : 'International Flight Ticketing',
        },
      };
    }

    if (asksVisa) {
      const destName = matchedPackages[0]?.destination || '';
      return {
        text: destName
          ? `We handle complete ${destName} visa documentation, checklist review, and embassy/e-Visa filing for Nepali passport holders.`
          : 'We provide end-to-end visa assistance for Nepali passport holders: Schengen, Japan, Australia, UK & USA (VFS scheduling, bank/tax audit, cover letters) plus fast e-Visas for UAE, Singapore, Thailand & Vietnam.',
        action: { label: 'Explore Visa Services', page: 'services' },
      };
    }

    if (matchedPackages.length > 0) {
      const list = matchedPackages
        .map((p) => `• ${p.title} (${p.duration}) — ${p.price}`)
        .join('\n');
      return {
        text: `Here are our matching holiday packages departing from Nepal:\n${list}\n\nAll packages include flights, hotel, transfers & visa support.`,
        action: { label: 'View All Packages', page: 'packages' },
      };
    }

    if (
      q.includes('address') ||
      q.includes('office') ||
      q.includes('contact') ||
      q.includes('phone') ||
      q.includes('whatsapp') ||
      q.includes('location')
    ) {
      return {
        text: `Visit ${siteSettings.companyName} at ${siteSettings.address}.\nCall or WhatsApp ${siteSettings.phone} — Always open.`,
        action: { label: 'Open Contact & Map', page: 'contact' },
      };
    }

    if (q.includes('package') || q.includes('price') || q.includes('tour') || q.includes('holiday')) {
      const top3 = packages
        .slice(0, 3)
        .map((p) => `• ${p.title} — ${p.price}`)
        .join('\n');
      return {
        text: `Our popular departures include:\n${top3}\n\nWhich destination would you like to explore?`,
        action: { label: 'Browse All Packages', page: 'packages' },
      };
    }

    return {
      text: 'I can help with international holiday packages (Singapore, Dubai, Bali, Thailand, Japan, Switzerland), flight fares, or visa assistance. Would you like a custom NPR quote?',
      action: { label: 'Open Holiday Planner', plannerCountry: '' },
    };
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const reply = generateReply(trimmed);
    const botMsg = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      action: reply.action,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          className="animate-modal-in w-[340px] sm:w-[380px] max-h-[520px] bg-light-surface-container-low border border-champagne-gold/50 rounded-md shadow-2xl flex flex-col overflow-hidden"
          role="dialog"
          aria-label="Suvayatra AI Travel Assistant"
        >
          {/* Chat Header */}
          <div className="bg-deep-midnight-blue text-light-on-primary px-4 py-3.5 flex items-center justify-between gap-3 border-b border-champagne-gold/30">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-champagne-gold text-deep-midnight-blue flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  smart_toy
                </span>
              </div>
              <div>
                <h3 className="font-title text-title-md text-white leading-tight">
                  Suvayatra AI Assistant
                </h3>
                <span className="font-label text-[11px] text-champagne-gold">
                  Online • Flights, Visas &amp; Packages
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI chatbot"
              className="w-8 h-8 rounded-full hover:bg-light-primary-container flex items-center justify-center text-soft-sky-blue hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-light-surface">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-1.5 max-w-[85%] ${
                  msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div
                  className={`px-3.5 py-2.5 rounded-md font-body text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-deep-midnight-blue text-white'
                      : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.action && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      if (msg.action.page) {
                        if (msg.action.page === 'packages') {
                          onNavigate('home', 'packages');
                        } else {
                          onNavigate(msg.action.page);
                        }
                      } else {
                        onOpenPlanner(
                          msg.action.plannerCountry || '',
                          'Requested via Suvayatra AI Assistant.'
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-champagne-gold/20 border border-champagne-gold text-gold-text font-label text-label-sm hover:bg-champagne-gold hover:text-deep-midnight-blue transition-colors"
                  >
                    <span>{msg.action.label}</span>
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-2 bg-light-surface-container border-t border-light-outline-variant flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-[11px] font-label text-light-primary hover:border-champagne-gold transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-light-surface-container-low border-t border-light-outline-variant flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about packages, visas, flights..."
              aria-label="Message Suvayatra AI Assistant"
              className="flex-1 min-w-0 rounded-full border border-light-outline-variant bg-light-surface px-3.5 py-2 font-body text-[13px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-light-primary text-champagne-gold hover:bg-light-primary-container flex items-center justify-center shrink-0 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close AI Travel Assistant' : 'Open AI Travel Assistant'}
        className="inline-flex items-center gap-2.5 bg-deep-midnight-blue text-white pl-4 pr-5 py-3 rounded-full shadow-xl border border-champagne-gold/60 hover:bg-light-primary-container hover:-translate-y-0.5 transition-all duration-state-change"
      >
        <span className="material-symbols-outlined text-[22px] text-champagne-gold" aria-hidden="true">
          {open ? 'close' : 'smart_toy'}
        </span>
        <span className="font-label text-label-lg whitespace-nowrap">
          {open ? 'Close Chat' : 'AI Travel Help'}
        </span>
      </button>
    </div>
  );
}
