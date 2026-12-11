import { bandTheme, tag } from "./shared.js";

export default function TestimonialBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-10" style={{ backgroundColor: t.bg, color: t.text }}>
      <div {...tag(c, t.cardRole)} className="flex gap-4 rounded-xl p-5 max-w-lg mx-auto" style={{ backgroundColor: t.card, color: t.cardText }}>
        <div {...tag(c, t.markRole)} className="w-1.5 rounded-full self-stretch flex-shrink-0" style={{ backgroundColor: t.mark }} />
        <div>
          <p className="text-sm @md:text-base font-semibold">{block.headline}</p>
          <div className="flex items-center gap-2 mt-3 text-xs opacity-70">
            <span className="w-6 h-6 rounded-full" style={{ backgroundColor: t.mark }} />
            Priya Nair, Head of Product
          </div>
        </div>
      </div>
    </div>
  );
}
