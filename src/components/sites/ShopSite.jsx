import { ShoppingBag } from "lucide-react";
import { contrastText } from "../../lib/color.js";

export default function ShopSite({ palette: c }) {
  const products = [
    ["Canvas tote", "$38"],
    ["Wool scarf", "$54"],
    ["Leather notebook", "$29"],
  ];
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>Fernweg</span>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
        >
          <ShoppingBag size={14} />
        </button>
      </div>
      <div
        className="px-6 sm:px-10 py-3 text-center text-xs font-semibold"
        style={{ backgroundColor: c.accent.hex, color: contrastText(c.accent.hex) }}
      >
        End of season sale: 20% off everything
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 sm:px-10 py-8">
        {products.map(([name, price]) => (
          <div key={name} className="rounded-xl overflow-hidden" style={{ backgroundColor: c.surface.hex }}>
            <div className="h-24" style={{ backgroundColor: c.secondary.hex, opacity: 0.55 }} />
            <div className="p-3">
              <div className="text-xs font-semibold" style={{ color: c.text.hex }}>{name}</div>
              <div className="text-xs mt-0.5" style={{ color: c.text.hex, opacity: 0.6 }}>{price}</div>
              <button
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
