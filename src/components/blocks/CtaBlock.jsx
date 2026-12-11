import { bandTheme, tag } from "./shared.js";

export default function CtaBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-10 text-center" style={{ backgroundColor: t.bg, color: t.text }}>
      <h2 {...tag(c, t.textRole)} className="text-lg font-bold">{block.headline}</h2>
      <p className="text-xs mt-2 opacity-80">Start free. No card needed.</p>
      <button
        {...tag(c, t.buttonRole)}
        className="text-xs font-semibold mt-5 px-5 py-2.5 rounded-full"
        style={{ backgroundColor: t.buttonBg, color: t.buttonText }}
      >
        {block.buttonLabel}
      </button>
    </div>
  );
}
