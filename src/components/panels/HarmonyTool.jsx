import { useState } from "react";
import { hexToRgba } from "../../lib/color.js";
import { DEFAULT_HARMONY, HARMONY_TYPES, buildPalette } from "../../lib/harmony.js";

export default function HarmonyTool({ chrome, onApply }) {
  const [type, setType] = useState(DEFAULT_HARMONY.type);
  const [hue, setHue] = useState(DEFAULT_HARMONY.hue);
  const preview = buildPalette(type, hue);

  function applyType(newType) {
    setType(newType);
    onApply(buildPalette(newType, hue));
  }

  function applyHue(newHue) {
    setHue(newHue);
    onApply(buildPalette(type, newHue));
  }

  return (
    <div>
      <p className="text-xs mb-4" style={{ color: chrome.textSecondary }}>
        Generates a full starting palette and applies it live. Every color stays editable afterward.
      </p>
      <div className="flex flex-wrap gap-2 mb-5">
        {HARMONY_TYPES.map((t) => (
          <button
            key={t.key}
            onClick={() => applyType(t.key)}
            className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-150"
            style={{
              backgroundColor: type === t.key ? chrome.accent : chrome.bg,
              color: type === t.key ? chrome.accentText : chrome.text,
              border: `1px solid ${type === t.key ? chrome.accent : chrome.border}`,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold" style={{ color: chrome.text }}>Hue</span>
          <div className="flex items-center gap-2">
            <span
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: preview.primary.hex, border: `1px solid ${hexToRgba("#000000", 0.1)}` }}
            />
            <span className="text-xs font-semibold" style={{ color: chrome.text }}>{preview.primary.name}</span>
            <span className="text-xs font-mono" style={{ color: chrome.textSecondary }}>{hue}&deg;</span>
          </div>
        </div>
        <input
          type="range"
          min="0"
          max="359"
          value={hue}
          onChange={(e) => applyHue(Number(e.target.value))}
          className="hue-slider"
          aria-label={`Base hue, currently ${hue} degrees`}
        />
      </div>
    </div>
  );
}
