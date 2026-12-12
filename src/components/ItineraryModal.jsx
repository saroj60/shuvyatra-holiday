import { useEffect } from 'react';

export default function ItineraryModal({ pkg, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!pkg) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pkg, onClose]);

  if (!pkg) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-deep-midnight-blue/70 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in bg-light-surface-container-low border border-light-outline-variant rounded-md max-w-lg w-full p-6 flex flex-col gap-4 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-md text-gold-text">{pkg.duration}</span>
            <h3 id="modal-title" className="font-headline text-headline-sm text-light-primary mt-1">
              {pkg.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary modal"
            className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-sky-blue transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="border-t border-b border-light-outline-variant py-4 flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">
          {pkg.itinerary.map((step) => (
            <p key={step.day}>
              <strong className="text-light-primary">{step.day}:</strong> {step.detail}
            </p>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="font-label text-label-md text-light-on-surface-variant block">
              Starting Price
            </span>
            <span className="font-title text-title-lg text-light-primary tabular-nums">
              {pkg.price}
            </span>
          </div>
          <a
            href="#planner"
            onClick={() => {
              onRequestQuote(pkg);
              onClose();
            }}
            className="bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            Request Full PDF &amp; Quote
          </a>
        </div>
      </div>
    </div>
  );
}
