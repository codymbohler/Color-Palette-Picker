import { Check } from "lucide-react";
import { contrastText } from "../../lib/color.js";
import { bandTheme, tag } from "./shared.js";

const PLANS = [
  ["Starter", "$0", ["3 projects", "Basic reports"], false],
  ["Team", "$12", ["Unlimited projects", "Shared calendars", "Priority support"], true],
  ["Business", "$29", ["Everything in Team", "Admin controls"], false],
];

export default function PricingBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  // The featured plan is Primary, or Accent when the band is already Primary.
  const featuredRole = block.fill === "primary" ? "accent" : "primary";
  const featuredBg = c[featuredRole].hex;
  const featuredText = contrastText(featuredBg);
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-10" style={{ backgroundColor: t.bg, color: t.text }}>
      <h2 {...tag(c, t.textRole)} className="text-base font-bold text-center mb-6">{block.headline}</h2>
      <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4">
        {PLANS.map(([name, price, perks, featured]) => (
          <div
            key={name}
            {...tag(c, featured ? featuredRole : t.cardRole)}
            className="rounded-xl p-4"
            style={featured ? { backgroundColor: featuredBg, color: featuredText } : { backgroundColor: t.card, color: t.cardText }}
          >
            <div className="text-xs font-semibold">{name}</div>
            <div className="text-xl font-bold mt-1">
              {price}
              <span className="text-xs font-normal opacity-70"> /user</span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2 text-xs">
                  <Check size={12} className="flex-shrink-0" style={{ color: featured ? featuredText : t.mark }} />
                  {perk}
                </li>
              ))}
            </ul>
            <button
              className="text-xs font-semibold mt-4 px-4 py-2 rounded-full w-full"
              style={featured ? { backgroundColor: featuredText, color: featuredBg } : { border: `2px solid ${c.secondary.hex}` }}
            >
              Choose {name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
