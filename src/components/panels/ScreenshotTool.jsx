import { useState } from "react";
import { Upload, X } from "lucide-react";
import { hexToRgba, isNeutral } from "../../lib/color.js";
import { ROLE_INFO, ROLE_ORDER } from "../../lib/harmony.js";

export default function ScreenshotTool({ chrome, palette, extraction, onApplyRole }) {
  const { colors, isExtracting, dismissed, hideNeutrals, handleUpload, dismiss, restore, toggleNeutrals } = extraction;
  const [selectedHex, setSelectedHex] = useState(null);

  const visible = colors.filter((c) => !dismissed.includes(c.hex) && !(hideNeutrals && isNeutral(c.hex)));
  const selected = visible.find((c) => c.hex === selectedHex) || null;

  const pill = (active) => ({
    backgroundColor: active ? chrome.accent : chrome.bg,
    color: active ? chrome.accentText : chrome.text,
    border: `1px solid ${active ? chrome.accent : chrome.border}`,
  });

  return (
    <div>
      <p className="text-xs mb-3" style={{ color: chrome.textSecondary }}>
        Upload an image of an app or site, pick a color from it, then choose which role it should fill.
        Hide any color you don't want to use.
      </p>
      <label
        className="flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2 rounded-full cursor-pointer mb-4"
        style={{ backgroundColor: chrome.accent, color: chrome.accentText }}
      >
        <Upload size={14} />
        Upload screenshot
        <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
      </label>

      {isExtracting && (
        <div className="text-xs" style={{ color: chrome.textSecondary }}>Analyzing image...</div>
      )}

      {!isExtracting && colors.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <button
              onClick={toggleNeutrals}
              aria-pressed={hideNeutrals}
              className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-150"
              style={pill(hideNeutrals)}
            >
              Hide neutrals
            </button>
            {dismissed.length > 0 && (
              <button
                onClick={restore}
                className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-150"
                style={pill(false)}
              >
                Restore {dismissed.length} hidden
              </button>
            )}
          </div>

          {visible.length === 0 ? (
            <div className="text-xs" style={{ color: chrome.textSecondary }}>
              Every color is hidden. Turn off Hide neutrals or restore the hidden colors.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {visible.map((c) => {
                const isSelected = selected !== null && selected.hex === c.hex;
                const usedBy = ROLE_ORDER.filter((role) => palette[role].hex === c.hex);
                return (
                  <div key={c.hex} className="relative">
                    <button
                      onClick={() => setSelectedHex(isSelected ? null : c.hex)}
                      aria-pressed={isSelected}
                      aria-label={`${c.name} ${c.hex}`}
                      className="flex items-center gap-2 rounded-xl p-2 pr-7 w-full text-left"
                      style={{
                        backgroundColor: chrome.bg,
                        border: `1px solid ${isSelected ? chrome.accent : chrome.border}`,
                        boxShadow: isSelected ? `0 0 0 1px ${chrome.accent}` : "none",
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex-shrink-0"
                        style={{ backgroundColor: c.hex, border: `1px solid ${hexToRgba("#000000", 0.08)}` }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate" style={{ color: chrome.text }}>{c.name}</div>
                        <div className="text-xs font-mono" style={{ color: chrome.textSecondary }}>{c.hex}</div>
                        {usedBy.length > 0 && (
                          <div className="text-xs truncate" style={{ color: chrome.textSecondary }}>
                            Used: {usedBy.map((role) => ROLE_INFO[role].label).join(", ")}
                          </div>
                        )}
                      </div>
                    </button>
                    <button
                      onClick={() => dismiss(c.hex)}
                      aria-label={`Hide ${c.name} ${c.hex}`}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ color: chrome.textSecondary }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {selected && (
            <div
              className="mt-4 rounded-2xl p-3"
              style={{ backgroundColor: chrome.bg, border: `1px solid ${chrome.border}` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: selected.hex, border: `1px solid ${hexToRgba("#000000", 0.12)}` }}
                />
                <span className="text-xs font-semibold truncate" style={{ color: chrome.text }}>
                  Apply {selected.name} to
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5" role="group" aria-label={`Apply ${selected.name} to a role`}>
                {ROLE_ORDER.map((role) => {
                  const active = palette[role].hex === selected.hex;
                  return (
                    <button
                      key={role}
                      onClick={() => onApplyRole(role, selected.hex)}
                      aria-pressed={active}
                      className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-full min-w-0 transition-colors duration-150"
                      style={pill(active)}
                    >
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: palette[role].hex, border: `1px solid ${hexToRgba("#000000", 0.2)}` }}
                      />
                      <span className="truncate">{ROLE_INFO[role].label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {!isExtracting && colors.length === 0 && (
        <div className="text-xs" style={{ color: chrome.textSecondary }}>No image analyzed yet.</div>
      )}
    </div>
  );
}
