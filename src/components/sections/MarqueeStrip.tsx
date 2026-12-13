const TICKER_ITEMS = [
  "Manpower Supply",
  "Facility Management",
  "Housekeeping Services",
  "Industrial Manpower",
  "Skilled & Unskilled Labour",
  "Security Services",
  "Electrical & Plumbing",
  "Boiler Erection Support",
];

export function MarqueeStrip() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Service highlights"
      className="overflow-hidden border-y border-blue-400/30 bg-blue-600 py-4 text-white"
    >
      <div className="animate-marquee flex items-center gap-10">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="font-display inline-flex items-center gap-10 whitespace-nowrap text-2xl font-bold uppercase tracking-[0.06em] sm:text-3xl"
          >
            {item}
            <span className="h-2 w-2 rounded-full bg-white/70" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
