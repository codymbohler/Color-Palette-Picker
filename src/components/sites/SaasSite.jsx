import { Bell, Calendar, Check, TrendingUp } from "lucide-react";
import { contrastText } from "../../lib/color.js";
import { role } from "./roles.js";

const FEATURES = [
  [Calendar, "Shared calendars", "Everyone sees the plan."],
  [Bell, "Smart reminders", "Nothing gets missed."],
  [TrendingUp, "Simple reports", "Progress at a glance."],
];

const PLANS = [
  ["Starter", "$0", ["3 projects", "Basic reports"], false],
  ["Team", "$12", ["Unlimited projects", "Shared calendars", "Priority support"], true],
  ["Business", "$29", ["Everything in Team", "Admin controls"], false],
];

const BARS = [38, 62, 48, 80, 58, 92, 70];

export default function SaasSite({ palette: c }) {
  const onPrimary = contrastText(c.primary.hex);
  const onAccent = contrastText(c.accent.hex);
  const barColors = [c.primary.hex, c.secondary.hex, c.accent.hex];

  return (
    <div {...role(c, "background")} className="@container" style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>Nova</span>
        <div className="hidden @md:flex items-center gap-5 text-xs" style={{ color: c.text.hex, opacity: 0.7 }}>
          <span>Product</span>
          <span>Pricing</span>
          <span>About</span>
        </div>
        <button
          {...role(c, "primary")}
          className="text-xs font-semibold px-4 py-2 rounded-full"
          style={{ backgroundColor: c.primary.hex, color: onPrimary }}
        >
          Get started
        </button>
      </div>

      {/* Hero */}
      <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-8 items-center px-6 @md:px-10 py-10 @md:py-14">
        <div>
          <span
            {...role(c, "accent")}
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: c.accent.hex, color: onAccent }}
          >
            New: team timelines
          </span>
          <h1 {...role(c, "text")} className="text-xl @md:text-3xl font-bold max-w-md" style={{ color: c.text.hex }}>
            Plan your week without the chaos
          </h1>
          <p className="text-xs @md:text-sm mt-3 max-w-sm" style={{ color: c.text.hex, opacity: 0.65 }}>
            Nova keeps a team's tasks, docs and deadlines in one calm, shared view.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              {...role(c, "primary")}
              className="text-xs font-semibold px-5 py-2.5 rounded-full"
              style={{ backgroundColor: c.primary.hex, color: onPrimary }}
            >
              Start free trial
            </button>
            <button
              {...role(c, "secondary")}
              className="text-xs font-semibold px-5 py-2.5 rounded-full"
              style={{ border: `2px solid ${c.secondary.hex}`, color: c.text.hex }}
            >
              Watch demo
            </button>
          </div>
        </div>

        <div {...role(c, "surface")} className="rounded-2xl p-4" style={{ backgroundColor: c.surface.hex, border: `1px solid ${c.secondary.hex}40` }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs" style={{ color: c.text.hex, opacity: 0.6 }}>Tasks completed</div>
              <div className="text-xl font-bold" style={{ color: c.text.hex }}>128</div>
            </div>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: `${c.accent.hex}33`, color: c.text.hex }}
            >
              On track
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-24 mt-4">
            {BARS.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, backgroundColor: barColors[i % 3] }} />
            ))}
          </div>
          <div className="h-2 rounded-full mt-4" style={{ backgroundColor: `${c.secondary.hex}40` }}>
            <div className="h-2 rounded-full" style={{ width: "72%", backgroundColor: c.primary.hex }} />
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4 px-6 @md:px-10 pb-10">
        {FEATURES.map(([FeatureIcon, title, desc]) => (
          <div key={title} {...role(c, "surface")} className="rounded-xl p-4" style={{ backgroundColor: c.surface.hex }}>
            <div
              {...role(c, "accent")}
              className="w-9 h-9 rounded-full mb-3 flex items-center justify-center"
              style={{ backgroundColor: c.accent.hex, color: onAccent }}
            >
              <FeatureIcon size={16} />
            </div>
            <h2 className="text-xs font-semibold" style={{ color: c.text.hex }}>{title}</h2>
            <div className="text-xs mt-1" style={{ color: c.text.hex, opacity: 0.6 }}>{desc}</div>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="px-6 @md:px-10 pb-10">
        <h2 className="text-sm font-bold text-center mb-5" style={{ color: c.text.hex }}>Simple pricing</h2>
        <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4">
          {PLANS.map(([name, price, perks, featured]) => (
            <div
              key={name}
              {...role(c, featured ? "primary" : "surface")}
              className="rounded-xl p-4"
              style={featured ? { backgroundColor: c.primary.hex, color: onPrimary } : { backgroundColor: c.surface.hex, color: c.text.hex }}
            >
              <div className="text-xs font-semibold">{name}</div>
              <div className="text-xl font-bold mt-1">
                {price}
                <span className="text-xs font-normal opacity-70"> /user</span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-xs">
                    <Check size={12} className="flex-shrink-0" style={{ color: featured ? onPrimary : c.accent.hex }} />
                    {perk}
                  </li>
                ))}
              </ul>
              <button
                className="text-xs font-semibold mt-4 px-4 py-2 rounded-full w-full"
                style={featured ? { backgroundColor: onPrimary, color: c.primary.hex } : { border: `2px solid ${c.secondary.hex}`, color: c.text.hex }}
              >
                Choose {name}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Closing call to action */}
      <div {...role(c, "primary")} className="px-6 @md:px-10 py-10 text-center" style={{ backgroundColor: c.primary.hex, color: onPrimary }}>
        <h2 className="text-lg font-bold">Ready for a calmer week?</h2>
        <p className="text-xs mt-2 opacity-80">Start free. No card needed.</p>
        <button
          className="text-xs font-semibold mt-5 px-5 py-2.5 rounded-full"
          style={{ backgroundColor: onPrimary, color: c.primary.hex }}
        >
          Start free trial
        </button>
      </div>

      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4 text-xs" style={{ backgroundColor: c.surface.hex, color: c.text.hex }}>
        <span className="font-bold">Nova</span>
        <span style={{ opacity: 0.6 }}>Terms, Privacy, Contact</span>
      </div>
    </div>
  );
}
