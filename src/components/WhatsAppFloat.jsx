export default function WhatsAppFloat({ whatsapp = '+977 9714584128' }) {
  const digits = whatsapp.replace(/[^0-9]/g, '');
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    'Hello SeaShell Tours & Travels, I would like to enquire about flights, visas, or holiday packages.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 left-4 z-50 group inline-flex items-center gap-2 bg-[#25D366] text-white px-3.5 py-2.5 rounded-full shadow-xl hover:bg-[#1EBE5D] hover:-translate-y-0.5 transition-all duration-state-change"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.55 1.74 6.53L3 29l6.65-1.74A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.6c-2.02 0-4-.54-5.73-1.56l-.41-.24-3.95 1.03 1.05-3.85-.27-.4A10.56 10.56 0 0 1 5.4 16c0-5.84 4.76-10.6 10.6-10.6 5.84 0 10.6 4.76 10.6 10.6 0 5.84-4.76 10.6-10.6 10.6zm5.81-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
      </svg>
      <span className="font-label text-label-lg whitespace-nowrap hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
