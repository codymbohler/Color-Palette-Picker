import { contrastText } from "../../lib/color.js";
import { bandTheme, tag } from "./shared.js";

const PRODUCTS = [
  ["Canvas tote", "$38", null, "New"],
  ["Wool scarf", "$43", "$54", "Sale"],
  ["Leather notebook", "$29", null, null],
];

export default function ProductsBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  const tints = [c.secondary.hex, c.primary.hex, c.accent.hex];
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-10" style={{ backgroundColor: t.bg, color: t.text }}>
      <h2 {...tag(c, t.textRole)} className="text-base font-bold mb-4">{block.headline}</h2>
      <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4">
        {PRODUCTS.map(([name, price, oldPrice, badge], i) => (
          <div key={name} {...tag(c, t.cardRole)} className="rounded-xl overflow-hidden" style={{ backgroundColor: t.card, color: t.cardText }}>
            <div className="h-28 p-2 flex items-start" style={{ background: `linear-gradient(160deg, ${tints[i % 3]}, ${t.card})` }}>
              {badge && (
                <span
                  {...tag(c, t.markRole)}
                  className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: t.mark, color: t.onMark }}
                >
                  {badge}
                </span>
              )}
            </div>
            <div className="p-3">
              <div className="text-xs font-semibold">{name}</div>
              <div className="text-xs mt-0.5 flex items-center gap-2">
                <span className="font-bold" style={{ color: c.primary.hex }}>{price}</span>
                {oldPrice && <span className="line-through opacity-50">{oldPrice}</span>}
              </div>
              <button
                {...tag(c, "primary")}
                className="text-xs font-semibold mt-2 px-3 py-1.5 rounded-full w-full"
                style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
