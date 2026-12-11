import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  FileText,
  Hash,
  Image,
  Layers,
  LayoutGrid,
  Mail,
  MousePointerClick,
  PanelBottom,
  PanelTop,
  Plus,
  Quote,
  RotateCcw,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { BLOCK_CATEGORIES, BLOCK_TYPES, FILL_ROLES } from "../../lib/blocks.js";
import { ROLE_INFO } from "../../lib/harmony.js";

const BLOCK_ICONS = {
  nav: PanelTop,
  hero: Image,
  features: LayoutGrid,
  article: FileText,
  stats: Hash,
  testimonial: Quote,
  pricing: Tag,
  products: ShoppingBag,
  cta: MousePointerClick,
  newsletter: Mail,
  footer: PanelBottom,
};

const TABS = [
  { key: "blocks", label: "Blocks", Icon: Plus },
  { key: "page", label: "Page", Icon: Layers },
];

export default function PageBuilder({ chrome, palette, builder, onShowPage }) {
  const [tab, setTab] = useState("blocks");
  const [confirmReset, setConfirmReset] = useState(false);
  const { blocks, selectedId, addBlock, removeBlock, moveBlock, updateBlock, selectBlock, resetPage } = builder;
  const selected = blocks.find((b) => b.id === selectedId) || null;
  const selectedDef = selected ? BLOCK_TYPES[selected.type] : null;

  const pill = (active) => ({
    backgroundColor: active ? chrome.accent : chrome.bg,
    color: active ? chrome.accentText : chrome.text,
    border: `1px solid ${active ? chrome.accent : chrome.border}`,
  });

  // Every action also brings the custom page tab to the front of the preview.
  const act = (fn) => (...args) => {
    onShowPage();
    fn(...args);
  };

  const inputStyle = { backgroundColor: chrome.bg, color: chrome.text, border: `1px solid ${chrome.border}` };

  return (
    <>
      <div className="grid grid-cols-2 gap-1 mb-4">
        {TABS.map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            aria-pressed={tab === key}
            className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold transition-colors duration-150"
            style={pill(tab === key)}
          >
            <Icon size={16} />
            {label}
            {key === "page" && <span className="font-normal opacity-75">{blocks.length} blocks</span>}
          </button>
        ))}
      </div>

      {tab === "blocks" && (
        <div>
          <p className="text-xs mb-4" style={{ color: chrome.textSecondary }}>
            Click a block to add it to the page. You can edit and adjust blocks on the Page tab above.
          </p>
          {BLOCK_CATEGORIES.map((category) => (
            <div key={category} className="mb-4">
              <div className="text-xs font-semibold mb-1.5" style={{ color: chrome.textSecondary }}>{category}</div>
              <div className="flex flex-col gap-1">
                {Object.entries(BLOCK_TYPES)
                  .filter(([, def]) => def.category === category)
                  .map(([type, def]) => {
                    const BlockIcon = BLOCK_ICONS[type];
                    return (
                      <button
                        key={type}
                        onClick={act(() => addBlock(type))}
                        aria-label={`Add ${def.label}`}
                        className="flex items-center gap-2.5 text-left text-xs font-semibold px-3 py-2 rounded-xl transition-colors duration-150"
                        style={{ backgroundColor: chrome.bg, color: chrome.text, border: `1px solid ${chrome.border}` }}
                      >
                        <BlockIcon size={14} className="flex-shrink-0" />
                        <span className="flex-1 truncate">{def.label}</span>
                        <Plus size={14} className="flex-shrink-0" style={{ color: chrome.textSecondary }} />
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "page" && (
        <div>
          {blocks.length === 0 ? (
            <p className="text-xs mb-4" style={{ color: chrome.textSecondary }}>
              The page is empty. Add blocks from the Blocks tab.
            </p>
          ) : (
            <div className="flex flex-col gap-1 mb-4">
              {blocks.map((block, i) => {
                const def = BLOCK_TYPES[block.type];
                const BlockIcon = BLOCK_ICONS[block.type];
                const active = block.id === selectedId;
                return (
                  <div
                    key={block.id}
                    className="flex items-center gap-1 rounded-xl pr-1"
                    style={{
                      backgroundColor: chrome.bg,
                      border: `1px solid ${active ? chrome.accent : chrome.border}`,
                      boxShadow: active ? `0 0 0 1px ${chrome.accent}` : "none",
                    }}
                  >
                    <button
                      onClick={act(() => selectBlock(block.id))}
                      aria-pressed={active}
                      aria-label={`Select ${def.label}, block ${i + 1}`}
                      className="flex items-center gap-2.5 text-left text-xs font-semibold px-3 py-2 flex-1 min-w-0"
                      style={{ color: chrome.text }}
                    >
                      <BlockIcon size={14} className="flex-shrink-0" />
                      <span className="truncate">{def.label}</span>
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0 ml-auto"
                        style={{ backgroundColor: palette[block.fill].hex, border: `1px solid ${chrome.border}` }}
                        title={`Filled with ${ROLE_INFO[block.fill].label}`}
                      />
                    </button>
                    <button
                      onClick={act(() => moveBlock(block.id, -1))}
                      disabled={i === 0}
                      aria-label={`Move ${def.label} up`}
                      className="p-1 rounded-full disabled:opacity-30"
                      style={{ color: chrome.textSecondary }}
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button
                      onClick={act(() => moveBlock(block.id, 1))}
                      disabled={i === blocks.length - 1}
                      aria-label={`Move ${def.label} down`}
                      className="p-1 rounded-full disabled:opacity-30"
                      style={{ color: chrome.textSecondary }}
                    >
                      <ChevronDown size={14} />
                    </button>
                    <button
                      onClick={act(() => removeBlock(block.id))}
                      aria-label={`Remove ${def.label}`}
                      className="p-1 rounded-full"
                      style={{ color: chrome.textSecondary }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {selected ? (
            <div className="rounded-2xl p-3 mb-4" style={{ backgroundColor: chrome.bg, border: `1px solid ${chrome.border}` }}>
              <div className="text-sm font-bold mb-3" style={{ color: chrome.text }}>{selectedDef.label}</div>

              {selectedDef.variants && (
                <div className="mb-3">
                  <div className="text-xs font-semibold mb-1.5" style={{ color: chrome.textSecondary }}>Style</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDef.variants.map((v) => (
                      <button
                        key={v.key}
                        onClick={act(() =>
                          updateBlock(selected.id, { variant: v.key, ...(v.fill ? { fill: v.fill } : {}) })
                        )}
                        aria-pressed={selected.variant === v.key}
                        className="text-xs font-semibold px-3 py-1 rounded-full transition-colors duration-150"
                        style={pill(selected.variant === v.key)}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-3">
                <div className="text-xs font-semibold mb-1.5" style={{ color: chrome.textSecondary }}>Color</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {FILL_ROLES.map((fill) => (
                    <button
                      key={fill}
                      onClick={act(() => updateBlock(selected.id, { fill }))}
                      aria-pressed={selected.fill === fill}
                      className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-full min-w-0 transition-colors duration-150"
                      style={pill(selected.fill === fill)}
                    >
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: palette[fill].hex, border: `1px solid ${chrome.border}` }}
                      />
                      <span className="truncate">{ROLE_INFO[fill].label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="block mb-3">
                <span className="block text-xs font-semibold mb-1.5" style={{ color: chrome.textSecondary }}>
                  {selectedDef.headlineLabel}
                </span>
                <input
                  type="text"
                  value={selected.headline}
                  maxLength={90}
                  onChange={(e) => updateBlock(selected.id, { headline: e.target.value })}
                  className="w-full text-xs rounded-lg px-3 py-2"
                  style={inputStyle}
                />
              </label>

              {selectedDef.button && (
                <label className="block">
                  <span className="block text-xs font-semibold mb-1.5" style={{ color: chrome.textSecondary }}>
                    Button label
                  </span>
                  <input
                    type="text"
                    value={selected.buttonLabel}
                    maxLength={30}
                    onChange={(e) => updateBlock(selected.id, { buttonLabel: e.target.value })}
                    className="w-full text-xs rounded-lg px-3 py-2"
                    style={inputStyle}
                  />
                </label>
              )}
            </div>
          ) : (
            blocks.length > 0 && (
              <p className="text-xs mb-4" style={{ color: chrome.textSecondary }}>
                Select a block to change its style, color, and text.
              </p>
            )
          )}

          <button
            onClick={() => {
              if (!confirmReset) {
                setConfirmReset(true);
                return;
              }
              act(resetPage)();
              setConfirmReset(false);
            }}
            onBlur={() => setConfirmReset(false)}
            className="flex items-center justify-center gap-2 w-full text-xs font-semibold px-3 py-2 rounded-full transition-colors duration-150"
            style={pill(confirmReset)}
          >
            <RotateCcw size={13} />
            {confirmReset ? "Click again to start over" : "Start over"}
          </button>
        </div>
      )}
    </>
  );
}
