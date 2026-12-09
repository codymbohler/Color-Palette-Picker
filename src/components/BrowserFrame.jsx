import {
  X,
  Plus,
  ArrowLeft,
  RefreshCw,
  Star,
  Download,
  MoreHorizontal,
  Eye,
  EyeOff,
} from "lucide-react";

export default function BrowserFrame({ chrome, sites, activeIndex, onSelect, contentBg, showRoles, onToggleRoles, children }) {
  const siteLabel = sites[activeIndex].label;
  return (
    <div
      className="w-full max-w-5xl mx-auto rounded-2xl overflow-hidden flex flex-col lg:flex-1 lg:min-h-0"
      style={{ border: `1px solid ${chrome.border}`, boxShadow: "0 24px 48px -24px rgba(0,0,0,0.28)" }}
    >
      {/* Tab strip */}
      <div
        role="tablist"
        aria-label="Example sites"
        className="flex items-end gap-1 px-2 pt-2 flex-shrink-0"
        style={{ backgroundColor: chrome.bg }}
      >
        {sites.map((site, i) => {
          const active = i === activeIndex;
          const TabIcon = site.Icon;
          return (
            <button
              key={site.label}
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(i)}
              className={`flex items-center gap-2 px-3 py-2 min-w-0 text-xs font-medium transition-opacity duration-150 ${
                active ? "flex-1 rounded-t-lg" : "flex-none sm:flex-1 rounded-lg mb-1 opacity-70 hover:opacity-100"
              }`}
              style={{
                maxWidth: 240,
                ...(active ? { flexGrow: 1.5 } : {}),
                backgroundColor: active ? chrome.surface : "transparent",
                color: active ? chrome.text : chrome.textSecondary,
              }}
            >
              <TabIcon size={14} className="flex-shrink-0" />
              <span className={`truncate flex-1 text-left ${active ? "" : "hidden sm:inline"}`}>{site.name}</span>
              {active && <X size={12} className="flex-shrink-0" style={{ color: chrome.textSecondary }} />}
            </button>
          );
        })}
        <div className="flex items-center justify-center w-7 h-7 mb-1 flex-shrink-0" aria-hidden="true">
          <Plus size={14} style={{ color: chrome.textSecondary }} />
        </div>
      </div>

      {/* Toolbar */}
      <div
        className="flex items-center gap-3 px-4 py-2.5 flex-shrink-0"
        style={{ backgroundColor: chrome.surface, borderBottom: `1px solid ${chrome.border}` }}
      >
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <ArrowLeft size={14} style={{ color: chrome.textSecondary }} />
          <RefreshCw size={13} style={{ color: chrome.textSecondary }} />
        </div>
        <div
          className="flex-1 rounded-full px-3 py-1 text-xs text-left truncate"
          style={{ backgroundColor: chrome.bg, color: chrome.textSecondary }}
        >
          https://{siteLabel}
        </div>
        <button
          onClick={onToggleRoles}
          aria-pressed={showRoles}
          aria-label="Show roles"
          title="Label each area with its palette role"
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full flex-shrink-0 transition-colors duration-150"
          style={{
            backgroundColor: showRoles ? chrome.accent : chrome.bg,
            color: showRoles ? chrome.accentText : chrome.textSecondary,
          }}
        >
          {showRoles ? <Eye size={13} /> : <EyeOff size={13} />}
          <span className="hidden sm:inline">Show roles</span>
        </button>
        <Star size={14} className="flex-shrink-0" style={{ color: chrome.textSecondary }} />
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <Download size={14} style={{ color: chrome.textSecondary }} />
          <MoreHorizontal size={14} style={{ color: chrome.textSecondary }} />
        </div>
      </div>

      <div className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto" style={{ backgroundColor: contentBg }}>
        {children}
      </div>
    </div>
  );
}
