import { bandTheme, tag } from "./shared.js";

export default function NewsletterBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-8 text-center" style={{ backgroundColor: t.bg, color: t.text }}>
      <h2 {...tag(c, t.textRole)} className="text-base font-bold">{block.headline}</h2>
      <p className="text-xs mt-1 opacity-85">New arrivals and a welcome code.</p>
      <div className="flex gap-2 max-w-xs mx-auto mt-4">
        <div className="flex-1 rounded-full px-3 py-2 text-xs text-left" style={{ backgroundColor: c.background.hex, color: c.text.hex }}>
          you@example.com
        </div>
        <button
          {...tag(c, t.buttonRole)}
          className="text-xs font-semibold px-4 py-2 rounded-full"
          style={{ backgroundColor: t.buttonBg, color: t.buttonText }}
        >
          {block.buttonLabel}
        </button>
      </div>
    </div>
  );
}
