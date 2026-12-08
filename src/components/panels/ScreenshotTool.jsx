import { Upload } from "lucide-react";
import { hexToRgba } from "../../lib/color.js";

export default function ScreenshotTool({ chrome, extractedColors, isExtracting, onUpload }) {
  return (
    <div>
      <p className="text-xs mb-3" style={{ color: chrome.textSecondary }}>
        Upload an image of an app or site to see its most common colors as hex codes.
      </p>
      <label
        className="flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2 rounded-full cursor-pointer mb-4"
        style={{ backgroundColor: chrome.accent, color: chrome.accentText }}
      >
        <Upload size={14} />
        Upload screenshot
        <input type="file" accept="image/*" onChange={onUpload} className="hidden" />
      </label>
      {isExtracting && (
        <div className="text-xs" style={{ color: chrome.textSecondary }}>Analyzing image...</div>
      )}
      {!isExtracting && extractedColors.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {extractedColors.map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-xl p-2"
              style={{ backgroundColor: chrome.bg, border: `1px solid ${chrome.border}` }}
            >
              <div
                className="w-8 h-8 rounded-lg flex-shrink-0"
                style={{ backgroundColor: c.hex, border: `1px solid ${hexToRgba("#000000", 0.08)}` }}
              />
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate" style={{ color: chrome.text }}>{c.name}</div>
                <div className="text-xs font-mono" style={{ color: chrome.textSecondary }}>{c.hex}</div>
              </div>
            </div>
          ))}
        </div>
      )}
      {!isExtracting && extractedColors.length === 0 && (
        <div className="text-xs" style={{ color: chrome.textSecondary }}>No image analyzed yet.</div>
      )}
    </div>
  );
}
