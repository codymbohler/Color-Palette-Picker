import { Pencil } from "lucide-react";
import { hexToRgba } from "../lib/color.js";
import { ROLE_INFO } from "../lib/harmony.js";

// The primary control: one row per role, a click opens the native
// color picker, and the whole app (including the mock preview and,
// in palette mode, the app chrome itself) updates immediately.
export default function SwatchRow({ roleKey, color, chrome, onChange }) {
  const info = ROLE_INFO[roleKey];
  return (
    <div
      className="flex items-center gap-3 rounded-2xl p-2"
      style={{ backgroundColor: chrome.bg, border: `1px solid ${chrome.border}` }}
    >
      <div
        className="relative w-12 h-12 rounded-xl flex-shrink-0 group transition-transform duration-150 hover:scale-105"
        style={{ backgroundColor: color.hex, border: `1px solid ${hexToRgba("#000000", 0.08)}` }}
      >
        <input
          type="color"
          value={color.hex}
          onChange={(e) => onChange(roleKey, e.target.value.toUpperCase())}
          aria-label={`Change the ${info.label} color`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div
          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
          style={{ backgroundColor: chrome.surface, border: `1px solid ${chrome.border}` }}
        >
          <Pencil size={10} style={{ color: chrome.text }} />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="font-semibold text-sm" style={{ color: chrome.text }}>{color.name}</span>
          <span className="font-mono text-xs" style={{ color: chrome.textSecondary }}>{color.hex}</span>
        </div>
        <div className="text-xs mt-0.5" style={{ color: chrome.textSecondary }}>
          {info.label}: {info.usage}
        </div>
      </div>
    </div>
  );
}
