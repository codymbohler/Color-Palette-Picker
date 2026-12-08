import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import ExportSection from "../ExportSection.jsx";
import { FONT_CATEGORIES, CATEGORY_BY_KEY, FONT_LIST, FONT_BY_NAME, FONT_ROLES, FONT_SAMPLES, fontStack, loadPreview, FONT_EXPORT_FORMATS, buildFontExportString } from "../../lib/fonts.js";

function FontRow({ family, selected, chrome, onSelect }) {
  useEffect(() => {
    loadPreview(family);
  }, [family]);
  const category = CATEGORY_BY_KEY[FONT_BY_NAME[family].category];
  return (
    <button
      role="option"
      aria-selected={selected}
      onClick={onSelect}
      className="flex items-center justify-between gap-2 text-left px-3 py-2 rounded-xl transition-colors duration-150"
      style={{
        backgroundColor: selected ? chrome.accent : chrome.bg,
        color: selected ? chrome.accentText : chrome.text,
        border: `1px solid ${selected ? chrome.accent : chrome.border}`,
      }}
    >
      <span className="text-base truncate" style={{ fontFamily: fontStack(family) }}>{family}</span>
      <span className="text-xs flex-shrink-0 opacity-70">{category.label}</span>
    </button>
  );
}

export default function FontPanel({
  chrome,
  fonts,
  activeRole,
  setActiveRole,
  onSelectFont,
  onChangeFont,
  exportFormat,
  setExportFormat,
  copied,
  onCopy,
}) {
  const [category, setCategory] = useState("sans");
  const [query, setQuery] = useState("");
  const current = fonts[activeRole];
  const meta = FONT_BY_NAME[current.family];
  const q = query.trim().toLowerCase();
  const visible = FONT_LIST.filter((f) => (q ? f.name.toLowerCase().includes(q) : f.category === category));
  const roleLabel = FONT_ROLES.find((r) => r.key === activeRole).label;

  return (
    <>
      <div className="grid grid-cols-2 gap-1 mb-4">
        {FONT_ROLES.map((role) => {
          const RoleIcon = role.Icon;
          const active = activeRole === role.key;
          return (
            <button
              key={role.key}
              onClick={() => setActiveRole(role.key)}
              aria-pressed={active}
              className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold transition-colors duration-150 min-w-0"
              style={{
                backgroundColor: active ? chrome.accent : chrome.bg,
                color: active ? chrome.accentText : chrome.text,
                border: `1px solid ${active ? chrome.accent : chrome.border}`,
              }}
            >
              <RoleIcon size={16} />
              {role.label}
              <span className="font-normal opacity-75 truncate max-w-full">{fonts[role.key].family}</span>
            </button>
          );
        })}
      </div>

      <h2 className="text-sm font-bold mb-3" style={{ color: chrome.text }}>{roleLabel} font</h2>

      <div className="rounded-2xl p-3 mb-4" style={{ backgroundColor: chrome.bg, border: `1px solid ${chrome.border}` }}>
        <div className="text-xs mb-1.5" style={{ color: chrome.textSecondary }}>
          {meta.name}, {CATEGORY_BY_KEY[meta.category].label.toLowerCase()}
        </div>
        <div
          className="text-xl leading-snug"
          style={{
            color: chrome.text,
            fontFamily: fontStack(current.family),
            fontWeight: current.weight,
            letterSpacing: `${current.letterSpacing}em`,
          }}
        >
          {FONT_SAMPLES[activeRole]}
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm font-semibold mb-2" style={{ color: chrome.text }}>Weight</div>
        <div className="flex flex-wrap gap-1.5">
          {meta.weights.map((w) => {
            const active = current.weight === w;
            return (
              <button
                key={w}
                onClick={() => onChangeFont(activeRole, { weight: w })}
                aria-pressed={active}
                className="text-xs font-semibold px-2.5 py-1 rounded-full transition-colors duration-150"
                style={{
                  backgroundColor: active ? chrome.accent : chrome.bg,
                  color: active ? chrome.accentText : chrome.text,
                  border: `1px solid ${active ? chrome.accent : chrome.border}`,
                }}
              >
                {w}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold" style={{ color: chrome.text }}>Letter spacing</span>
          <span className="text-xs font-mono" style={{ color: chrome.textSecondary }}>
            {current.letterSpacing.toFixed(3)}em
          </span>
        </div>
        <input
          type="range"
          min="-0.05"
          max="0.2"
          step="0.005"
          value={current.letterSpacing}
          onChange={(e) => onChangeFont(activeRole, { letterSpacing: Number(e.target.value) })}
          className="plain-slider"
          style={{ "--track": chrome.textSecondary }}
          aria-label={`${roleLabel} letter spacing, currently ${current.letterSpacing.toFixed(3)} em`}
        />
      </div>

      <div className="relative mb-2">
        <Search
          size={13}
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: chrome.textSecondary }}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search all fonts"
          aria-label="Search fonts"
          className="w-full text-xs rounded-full pl-8 pr-3 py-2"
          style={{ backgroundColor: chrome.bg, color: chrome.text, border: `1px solid ${chrome.border}` }}
        />
      </div>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {FONT_CATEGORIES.map((c) => {
          const active = !q && category === c.key;
          return (
            <button
              key={c.key}
              onClick={() => {
                setQuery("");
                setCategory(c.key);
              }}
              aria-pressed={active}
              className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-150"
              style={{
                backgroundColor: active ? chrome.accent : chrome.bg,
                color: active ? chrome.accentText : chrome.text,
                border: `1px solid ${active ? chrome.accent : chrome.border}`,
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <div role="listbox" aria-label={`${roleLabel} font options`} className="flex flex-col gap-1 max-h-72 overflow-y-auto pr-1 mb-4">
        {visible.length === 0 && (
          <div className="text-xs py-2" style={{ color: chrome.textSecondary }}>No fonts match "{query}".</div>
        )}
        {visible.map((f) => (
          <FontRow
            key={f.name}
            family={f.name}
            selected={f.name === current.family}
            chrome={chrome}
            onSelect={() => onSelectFont(activeRole, f)}
          />
        ))}
      </div>

      <div className="mt-auto pt-4">
        <div className="pt-3" style={{ borderTop: `1px solid ${chrome.border}` }}>
          <ExportSection
            chrome={chrome}
            formats={FONT_EXPORT_FORMATS}
            text={buildFontExportString(exportFormat, fonts)}
            exportFormat={exportFormat}
            setExportFormat={setExportFormat}
            copied={copied}
            onCopy={onCopy}
          />
        </div>
      </div>
    </>
  );
}
