import { CircleCheckBig, TriangleAlert, CircleX } from "lucide-react";
import { hexToRgba, contrastText, contrastRatio, wcagLevel } from "../../lib/color.js";

const LEVEL_META = {
  aaa: { label: "AAA", color: "#16A34A", Icon: CircleCheckBig },
  aa: { label: "AA", color: "#16A34A", Icon: CircleCheckBig },
  large: { label: "AA Large", color: "#D97706", Icon: TriangleAlert },
  fail: { label: "Fail", color: "#DC2626", Icon: CircleX },
};

export default function ContrastTool({ chrome, palette }) {
  const pairs = [
    { label: "Text on Background", fgHex: palette.text.hex, bgHex: palette.background.hex },
    { label: "Text on Surface", fgHex: palette.text.hex, bgHex: palette.surface.hex },
    { label: "Primary button text", fgHex: contrastText(palette.primary.hex), bgHex: palette.primary.hex },
    { label: "Secondary button text", fgHex: contrastText(palette.secondary.hex), bgHex: palette.secondary.hex },
    { label: "Accent button text", fgHex: contrastText(palette.accent.hex), bgHex: palette.accent.hex },
  ];
  return (
    <div>
      <p className="text-xs mb-4" style={{ color: chrome.textSecondary }}>
        WCAG contrast ratios for the role pairings used across the mock site.
      </p>
      <div className="flex flex-col gap-2">
        {pairs.map((pair) => {
          const ratio = contrastRatio(pair.fgHex, pair.bgHex);
          const level = wcagLevel(ratio);
          const meta = LEVEL_META[level];
          const LevelIcon = meta.Icon;
          return (
            <div
              key={pair.label}
              className="rounded-2xl p-2.5 flex items-center gap-3"
              style={{ backgroundColor: chrome.bg, border: `1px solid ${chrome.border}` }}
            >
              <div
                className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center text-sm font-bold"
                style={{ backgroundColor: pair.bgHex, color: pair.fgHex, border: `1px solid ${hexToRgba("#000000", 0.08)}` }}
              >
                Aa
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold" style={{ color: chrome.text }}>{pair.label}</div>
                <div className="text-xs font-mono mt-0.5" style={{ color: chrome.textSecondary }}>{ratio.toFixed(2)}:1</div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0" style={{ color: meta.color }}>
                <LevelIcon size={14} />
                <span className="text-xs font-bold">{meta.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
