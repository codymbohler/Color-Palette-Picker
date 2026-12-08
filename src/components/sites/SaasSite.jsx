import { contrastText } from "../../lib/color.js";

export default function SaasSite({ palette: c }) {
  const features = [
    ["Shared calendars", "Everyone sees the plan."],
    ["Smart reminders", "Nothing gets missed."],
    ["Simple reports", "Progress at a glance."],
  ];
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>Nova</span>
        <div className="hidden sm:flex items-center gap-5 text-xs" style={{ color: c.text.hex, opacity: 0.7 }}>
          <span>Product</span>
          <span>Pricing</span>
          <span>About</span>
        </div>
        <button
          className="text-xs font-semibold px-4 py-2 rounded-full"
          style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
        >
          Get started
        </button>
      </div>
      <div className="px-6 sm:px-10 py-10 sm:py-14 text-center flex flex-col items-center">
        <h1 className="text-xl sm:text-2xl font-bold max-w-md" style={{ color: c.text.hex }}>
          Plan your week without the chaos
        </h1>
        <p className="text-xs sm:text-sm mt-3 max-w-sm" style={{ color: c.text.hex, opacity: 0.65 }}>
          Nova keeps a team's tasks, docs and deadlines in one calm, shared view.
        </p>
        <div className="flex gap-3 mt-6">
          <button
            className="text-xs font-semibold px-5 py-2.5 rounded-full"
            style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
          >
            Start free trial
          </button>
          <button
            className="text-xs font-semibold px-5 py-2.5 rounded-full"
            style={{ border: `1px solid ${c.secondary.hex}`, color: c.text.hex }}
          >
            Watch demo
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 sm:px-10 pb-10">
        {features.map(([title, desc]) => (
          <div key={title} className="rounded-xl p-4" style={{ backgroundColor: c.surface.hex }}>
            <div className="w-7 h-7 rounded-full mb-3" style={{ backgroundColor: c.accent.hex }} />
            <div className="text-xs font-semibold" style={{ color: c.text.hex }}>{title}</div>
            <div className="text-xs mt-1" style={{ color: c.text.hex, opacity: 0.6 }}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
