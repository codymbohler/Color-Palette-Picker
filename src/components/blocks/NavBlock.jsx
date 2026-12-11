import { bandTheme, tag } from "./shared.js";

export default function NavBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: t.bg, color: t.text }}>
      <span className="font-bold text-sm">{block.headline}</span>
      <div className="hidden @md:flex items-center gap-5 text-xs opacity-70">
        <span>Product</span>
        <span>Pricing</span>
        <span>About</span>
      </div>
      <button
        {...tag(c, t.buttonRole)}
        className="text-xs font-semibold px-4 py-2 rounded-full"
        style={{ backgroundColor: t.buttonBg, color: t.buttonText }}
      >
        {block.buttonLabel}
      </button>
    </div>
  );
}
