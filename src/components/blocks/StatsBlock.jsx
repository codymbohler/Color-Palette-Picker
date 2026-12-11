import { bandTheme, tag } from "./shared.js";

const STATS = [
  ["12k", "Teams onboarded"],
  ["98%", "Renewal rate"],
  ["4.9", "Average rating"],
];

export default function StatsBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-10" style={{ backgroundColor: t.bg, color: t.text }}>
      <h2 {...tag(c, t.textRole)} className="text-base font-bold text-center mb-6">{block.headline}</h2>
      <div className="grid grid-cols-3 gap-3">
        {STATS.map(([value, label]) => (
          <div key={label} {...tag(c, t.cardRole)} className="rounded-xl p-4 text-center" style={{ backgroundColor: t.card, color: t.cardText }}>
            <div className="text-xl @md:text-2xl font-bold">{value}</div>
            <div className="h-1 w-8 rounded-full mx-auto my-2" style={{ backgroundColor: t.mark }} />
            <div className="text-xs opacity-70">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
