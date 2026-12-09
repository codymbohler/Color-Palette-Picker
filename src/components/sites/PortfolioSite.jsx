import { ArrowRight } from "lucide-react";
import { contrastText } from "../../lib/color.js";
import { role } from "./roles.js";

const PROJECTS = [
  ["UX", "Fintech dashboard redesign"],
  ["Mobile", "Onboarding flow for a health app"],
  ["Systems", "Design system for a logistics startup"],
];

const SKILLS = ["Research", "Prototyping", "Design systems", "Accessibility", "Workshops"];

// Small abstract compositions that stand in for project screenshots.
function Thumb({ palette: c, index }) {
  const fills = [c.primary.hex, c.secondary.hex, c.accent.hex];
  const bg = fills[index % 3];
  const shapes = [c.surface.hex, c.accent.hex, c.primary.hex];
  return (
    <div {...role(c, ["primary", "secondary", "accent"][index % 3])} className="h-24 p-3 flex items-end gap-2" style={{ backgroundColor: bg }}>
      <div className="w-1/4 h-2/3 rounded-md" style={{ backgroundColor: c.surface.hex }} />
      <div className="w-1/4 h-full rounded-md" style={{ backgroundColor: shapes[(index + 1) % 3], opacity: 0.95 }} />
      <div className="flex-1 h-1/2 rounded-md" style={{ backgroundColor: c.surface.hex, opacity: 0.85 }} />
    </div>
  );
}

export default function PortfolioSite({ palette: c }) {
  const onPrimary = contrastText(c.primary.hex);
  const onAccent = contrastText(c.accent.hex);
  const dots = [c.primary.hex, c.secondary.hex, c.accent.hex];

  return (
    <div {...role(c, "background")} className="@container" style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>J. Rivera</span>
        <div className="flex items-center gap-5 text-xs" style={{ color: c.text.hex }}>
          <span style={{ opacity: 0.7 }}>Work</span>
          <span style={{ opacity: 0.7 }}>About</span>
          <span
            {...role(c, "primary")}
            className="font-semibold px-3.5 py-1.5 rounded-full"
            style={{ backgroundColor: c.primary.hex, color: onPrimary }}
          >
            Contact
          </span>
        </div>
      </div>

      {/* Hero */}
      <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-8 items-center px-6 @md:px-10 py-10">
        <div>
          <span
            {...role(c, "accent")}
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: c.accent.hex, color: onAccent }}
          >
            Available for work
          </span>
          <h1 {...role(c, "text")} className="text-xl @md:text-3xl font-bold" style={{ color: c.text.hex }}>Jordan Rivera</h1>
          <p className="text-xs @md:text-sm mt-2 max-w-sm" style={{ color: c.text.hex, opacity: 0.65 }}>
            Product designer focused on clear, usable interfaces for small teams.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-5">
            <button
              {...role(c, "primary")}
              className="text-xs font-semibold px-5 py-2.5 rounded-full"
              style={{ backgroundColor: c.primary.hex, color: onPrimary }}
            >
              See my work
            </button>
            <span {...role(c, "secondary")} className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full" style={{ border: `2px solid ${c.secondary.hex}`, color: c.text.hex }}>
              Read my story <ArrowRight size={12} />
            </span>
          </div>
        </div>

        <div
          {...role(c, "primary")}
          className="rounded-3xl p-5 flex flex-col justify-between gap-6"
          style={{ background: `linear-gradient(135deg, ${c.primary.hex}, ${c.secondary.hex})` }}
        >
          <div className="flex gap-2">
            <span className="w-10 h-10 rounded-full" style={{ backgroundColor: c.accent.hex }} />
            <span className="w-10 h-10 rounded-full" style={{ backgroundColor: c.surface.hex }} />
            <span className="w-10 h-10 rounded-full" style={{ backgroundColor: c.background.hex, opacity: 0.6 }} />
          </div>
          <div className="rounded-xl p-3" style={{ backgroundColor: c.surface.hex }}>
            <div className="text-xs font-semibold" style={{ color: c.text.hex }}>Case study: Fintech dashboard</div>
            <div className="h-2 rounded-full mt-2" style={{ backgroundColor: `${c.secondary.hex}40` }}>
              <div className="h-2 rounded-full" style={{ width: "64%", backgroundColor: c.primary.hex }} />
            </div>
          </div>
        </div>
      </div>

      {/* Selected work */}
      <div className="px-6 @md:px-10 pb-8">
        <h2 className="text-sm font-bold mb-4" style={{ color: c.text.hex }}>Selected work</h2>
        <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4">
          {PROJECTS.map(([tag, title], i) => (
            <div key={title} {...role(c, "surface")} className="rounded-xl overflow-hidden" style={{ backgroundColor: c.surface.hex }}>
              <Thumb palette={c} index={i} />
              <div className="p-3">
                <span className="text-xs font-semibold" style={{ color: c.primary.hex }}>{tag}</span>
                <div className="text-xs mt-1" style={{ color: c.text.hex }}>{title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="px-6 @md:px-10 pb-8">
        <h2 className="text-sm font-bold mb-3" style={{ color: c.text.hex }}>What I do</h2>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill, i) => (
            <span
              key={skill}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{ backgroundColor: c.surface.hex, color: c.text.hex }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: dots[i % 3] }} />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Quote */}
      <div className="px-6 @md:px-10 pb-10">
        <div {...role(c, "surface")} className="flex gap-4 rounded-xl p-4" style={{ backgroundColor: c.surface.hex }}>
          <div {...role(c, "accent")} className="w-1.5 rounded-full self-stretch flex-shrink-0" style={{ backgroundColor: c.accent.hex }} />
          <div>
            <p className="text-xs @md:text-sm" style={{ color: c.text.hex }}>
              Jordan turned a messy pile of requirements into something our customers actually enjoy using.
            </p>
            <div className="text-xs mt-2 font-semibold" style={{ color: c.text.hex, opacity: 0.65 }}>Priya Nair, Head of Product</div>
          </div>
        </div>
      </div>

      {/* Closing call to action */}
      <div {...role(c, "primary")} className="px-6 @md:px-10 py-10 text-center" style={{ backgroundColor: c.primary.hex, color: onPrimary }}>
        <h2 className="text-lg font-bold">Let's work together</h2>
        <p className="text-xs mt-2 opacity-80">Booking projects for next quarter.</p>
        <button
          className="text-xs font-semibold mt-5 px-5 py-2.5 rounded-full"
          style={{ backgroundColor: onPrimary, color: c.primary.hex }}
        >
          Say hello
        </button>
      </div>

      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4 text-xs" style={{ backgroundColor: c.surface.hex, color: c.text.hex }}>
        <span className="font-bold">J. Rivera</span>
        <span style={{ opacity: 0.6 }}>Designed in Lisbon</span>
      </div>
    </div>
  );
}
