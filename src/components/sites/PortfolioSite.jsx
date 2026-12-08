import { contrastText } from "../../lib/color.js";

export default function PortfolioSite({ palette: c }) {
  const projects = [
    ["Fintech dashboard redesign", "UX"],
    ["Onboarding flow for a health app", "Mobile"],
    ["Design system for a logistics startup", "Systems"],
  ];
  const tagColor = (tag) => (tag === "UX" ? c.primary.hex : tag === "Mobile" ? c.secondary.hex : c.accent.hex);
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>J. Rivera</span>
        <div className="flex items-center gap-5 text-xs" style={{ color: c.text.hex, opacity: 0.7 }}>
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
        </div>
      </div>
      <div className="px-6 sm:px-10 py-10">
        <span
          className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
          style={{ backgroundColor: c.accent.hex, color: contrastText(c.accent.hex) }}
        >
          Available for work
        </span>
        <h1 className="text-xl sm:text-2xl font-bold" style={{ color: c.text.hex }}>Jordan Rivera</h1>
        <p className="text-xs sm:text-sm mt-2 max-w-sm" style={{ color: c.text.hex, opacity: 0.65 }}>
          Product designer focused on clear, usable interfaces for small teams.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 sm:px-10 pb-10">
        {projects.map(([title, tag]) => (
          <div key={title} className="rounded-xl overflow-hidden" style={{ backgroundColor: c.surface.hex }}>
            <div className="h-20" style={{ backgroundColor: tagColor(tag) }} />
            <div className="p-3">
              <span className="text-xs font-semibold" style={{ color: c.primary.hex }}>{tag}</span>
              <div className="text-xs mt-1" style={{ color: c.text.hex }}>{title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
