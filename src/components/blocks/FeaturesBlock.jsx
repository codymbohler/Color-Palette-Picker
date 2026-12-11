import { Bell, Calendar, Check, TrendingUp } from "lucide-react";
import { bandTheme, tag } from "./shared.js";

const FEATURES = [
  [Calendar, "Shared calendars", "Everyone sees the plan."],
  [Bell, "Smart reminders", "Nothing gets missed."],
  [TrendingUp, "Simple reports", "Progress at a glance."],
];

export default function FeaturesBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-10" style={{ backgroundColor: t.bg, color: t.text }}>
      <h2 {...tag(c, t.textRole)} className="text-base font-bold text-center mb-6">{block.headline}</h2>
      {block.variant === "list" ? (
        <div className="max-w-md mx-auto space-y-3">
          {FEATURES.map(([, title, desc]) => (
            <div key={title} className="flex items-start gap-3">
              <span
                {...tag(c, t.markRole)}
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: t.mark, color: t.onMark }}
              >
                <Check size={13} />
              </span>
              <div>
                <div className="text-xs font-semibold">{title}</div>
                <div className="text-xs opacity-70">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4">
          {FEATURES.map(([FeatureIcon, title, desc]) => (
            <div key={title} {...tag(c, t.cardRole)} className="rounded-xl p-4" style={{ backgroundColor: t.card, color: t.cardText }}>
              <div
                {...tag(c, t.markRole)}
                className="w-9 h-9 rounded-full mb-3 flex items-center justify-center"
                style={{ backgroundColor: t.mark, color: t.onMark }}
              >
                <FeatureIcon size={16} />
              </div>
              <h3 className="text-xs font-semibold">{title}</h3>
              <div className="text-xs mt-1 opacity-70">{desc}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
