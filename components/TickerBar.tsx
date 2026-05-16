const items = [
  "MBA & Business",
  "Technology & AI",
  "Computer Science",
  "Commerce & Finance",
  "Law & Forensics",
  "Data Science",
  "Quantum Computing",
  "Cyber Security",
  "Aviation & Hospitality",
  "Life Sciences",
];

export default function TickerBar() {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden bg-gold-500 py-3.5 select-none">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 mx-6">
            <span className="font-body font-semibold text-navy-950 text-sm tracking-wide uppercase">
              {item}
            </span>
            <span className="text-navy-950/40 text-lg font-thin">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
