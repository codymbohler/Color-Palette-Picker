import { bandTheme, tag } from "./shared.js";

export default function FooterBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="flex items-center justify-between px-6 py-4 text-xs" style={{ backgroundColor: t.bg, color: t.text }}>
      <span className="font-bold">{block.headline}</span>
      <span className="opacity-60">Terms, Privacy, Contact</span>
    </div>
  );
}
