import { Heart, Leaf, ShoppingBag, Truck } from "lucide-react";
import { contrastText } from "../../lib/color.js";
import { role } from "./roles.js";

const PRODUCTS = [
  ["Canvas tote", "$38", null, "New"],
  ["Wool scarf", "$43", "$54", "Sale"],
  ["Leather notebook", "$29", null, null],
];

const CATEGORIES = ["Bags", "Textiles", "Stationery"];

const PERKS = [
  [Truck, "Free shipping over $50"],
  [Leaf, "Sustainably made"],
  [Heart, "Made to last"],
];

export default function ShopSite({ palette: c }) {
  const onPrimary = contrastText(c.primary.hex);
  const onSecondary = contrastText(c.secondary.hex);
  const onAccent = contrastText(c.accent.hex);
  const tileColors = [c.primary.hex, c.secondary.hex, c.accent.hex];

  return (
    <div {...role(c, "background")} className="@container" style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div
        {...role(c, "accent")}
        className="px-6 @md:px-10 py-2.5 text-center text-xs font-semibold"
        style={{ backgroundColor: c.accent.hex, color: onAccent }}
      >
        End of season sale: 20% off everything
      </div>

      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>Fernweg</span>
        <div className="hidden @md:flex items-center gap-5 text-xs" style={{ color: c.text.hex, opacity: 0.7 }}>
          <span>Shop</span>
          <span>New in</span>
          <span>Sale</span>
        </div>
        <button
          {...role(c, "primary")}
          className="w-8 h-8 rounded-full flex items-center justify-center"
          aria-label="Cart"
          style={{ backgroundColor: c.primary.hex, color: onPrimary }}
        >
          <ShoppingBag size={14} />
        </button>
      </div>

      {/* Hero banner */}
      <div
        {...role(c, "primary")}
        className="grid grid-cols-1 @2xl:grid-cols-2 gap-6 items-center px-6 @md:px-10 py-10"
        style={{ background: `linear-gradient(120deg, ${c.primary.hex}, ${c.secondary.hex})`, color: onPrimary }}
      >
        <div>
          <h1 className="text-xl @md:text-3xl font-bold max-w-xs">Autumn essentials, made slowly</h1>
          <p className="text-xs @md:text-sm mt-3 max-w-xs opacity-85">
            Everyday pieces in natural fibers, built to last more than a season.
          </p>
          <button
            className="text-xs font-semibold mt-5 px-5 py-2.5 rounded-full"
            style={{ backgroundColor: onPrimary, color: c.primary.hex }}
          >
            Shop the collection
          </button>
        </div>
        <div className="hidden @md:flex items-center justify-center gap-3">
          <span className="w-20 h-20 rounded-full" style={{ backgroundColor: c.accent.hex }} />
          <span className="w-14 h-14 rounded-full" style={{ backgroundColor: c.surface.hex }} />
          <span className="w-10 h-10 rounded-full" style={{ backgroundColor: c.background.hex, opacity: 0.7 }} />
        </div>
      </div>

      {/* Perks */}
      <div className="grid grid-cols-1 @lg:grid-cols-3 gap-3 px-6 @md:px-10 pt-6">
        {PERKS.map(([PerkIcon, label]) => (
          <div key={label} className="flex items-center gap-2 text-xs font-semibold" style={{ color: c.text.hex }}>
            <span
              {...role(c, "accent")}
              className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: c.accent.hex, color: onAccent }}
            >
              <PerkIcon size={13} />
            </span>
            {label}
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="px-6 @md:px-10 pt-8">
        <h2 {...role(c, "text")} className="text-sm font-bold mb-3" style={{ color: c.text.hex }}>Shop by category</h2>
        <div className="grid grid-cols-3 gap-3">
          {CATEGORIES.map((name, i) => (
            <div key={name} {...role(c, "surface")} className="rounded-xl p-3 text-center" style={{ backgroundColor: c.surface.hex }}>
              <div className="w-10 h-10 rounded-full mx-auto mb-2" style={{ backgroundColor: tileColors[i % 3] }} />
              <div className="text-xs font-semibold" style={{ color: c.text.hex }}>{name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="px-6 @md:px-10 py-8">
        <h2 className="text-sm font-bold mb-3" style={{ color: c.text.hex }}>New this week</h2>
        <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4">
          {PRODUCTS.map(([name, price, oldPrice, badge], i) => (
            <div key={name} {...role(c, "surface")} className="rounded-xl overflow-hidden" style={{ backgroundColor: c.surface.hex }}>
              <div
                className="h-28 p-2 flex items-start"
                style={{ background: `linear-gradient(160deg, ${tileColors[(i + 1) % 3]}, ${c.surface.hex})` }}
              >
                {badge && (
                  <span
                    {...role(c, "accent")}
                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: c.accent.hex, color: onAccent }}
                  >
                    {badge}
                  </span>
                )}
              </div>
              <div className="p-3">
                <div className="text-xs font-semibold" style={{ color: c.text.hex }}>{name}</div>
                <div className="text-xs mt-0.5 flex items-center gap-2">
                  <span className="font-bold" style={{ color: c.primary.hex }}>{price}</span>
                  {oldPrice && <span className="line-through" style={{ color: c.text.hex, opacity: 0.5 }}>{oldPrice}</span>}
                </div>
                <button
                  {...role(c, "primary")}
                  className="text-xs font-semibold mt-2 px-3 py-1.5 rounded-full w-full"
                  style={{ backgroundColor: c.primary.hex, color: onPrimary }}
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div {...role(c, "secondary")} className="px-6 @md:px-10 py-8 text-center" style={{ backgroundColor: c.secondary.hex, color: onSecondary }}>
        <h2 className="text-base font-bold">Join the list</h2>
        <p className="text-xs mt-1 opacity-85">New arrivals and a 10% welcome code.</p>
        <div className="flex gap-2 max-w-xs mx-auto mt-4">
          <div className="flex-1 rounded-full px-3 py-2 text-xs text-left" style={{ backgroundColor: c.background.hex, color: c.text.hex, opacity: 0.9 }}>
            you@example.com
          </div>
          <button className="text-xs font-semibold px-4 py-2 rounded-full" style={{ backgroundColor: c.primary.hex, color: onPrimary }}>
            Subscribe
          </button>
        </div>
      </div>

      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4 text-xs" style={{ backgroundColor: c.surface.hex, color: c.text.hex }}>
        <span className="font-bold">Fernweg</span>
        <span style={{ opacity: 0.6 }}>Shipping, Returns, Contact</span>
      </div>
    </div>
  );
}
