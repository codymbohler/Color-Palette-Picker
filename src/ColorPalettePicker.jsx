import React, { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  Palette as PaletteIcon,
  ShoppingBag,
  Layers,
  Briefcase,
  Newspaper,
  X,
  Plus,
  ArrowLeft,
  RefreshCw,
  Star,
  Download,
  MoreHorizontal,
  Pencil,
  Upload,
  CircleCheckBig,
  TriangleAlert,
  CircleX,
  Copy,
  Check,
  Wand2,
  Eye,
  Type,
  Heading1,
  AlignLeft,
  Search,
} from "lucide-react";

/* ----------------------------------------------------------------
   Color data & math
   ---------------------------------------------------------------- */

// Authoritative CSS4 extended color keywords (name, hex), trimmed of
// duplicate spellings (grey/gray) and renamed per branding pass, used
// to find a colloquial name for any generated or user-picked color.
const NAMED_COLORS = [
  ["Alice Blue", "#F0F8FF"], ["Antique White", "#FAEBD7"], ["Aqua", "#00FFFF"],
  ["Aquamarine", "#7FFFD4"], ["Azure", "#F0FFFF"], ["Beige", "#F5F5DC"],
  ["Bisque", "#FFE4C4"], ["Black", "#000000"], ["Blanched Almond", "#FFEBCD"],
  ["Blue", "#0000FF"], ["Blue Violet", "#8A2BE2"], ["Brown", "#A52A2A"],
  ["Burlywood", "#DEB887"], ["Cadet Blue", "#5F9EA0"], ["Chartreuse", "#7FFF00"],
  ["Chocolate", "#D2691E"], ["Clay", "#CD5C5C"], ["Coral", "#FF7F50"], ["Cornflower Blue", "#6495ED"],
  ["Cornsilk", "#FFF8DC"], ["Crimson", "#DC143C"], ["Dark Blue", "#00008B"],
  ["Dark Cyan", "#008B8B"], ["Dark Goldenrod", "#B8860B"], ["Dark Gray", "#A9A9A9"],
  ["Dark Green", "#006400"], ["Dark Khaki", "#BDB76B"], ["Dark Magenta", "#8B008B"],
  ["Dark Olive Green", "#556B2F"], ["Dark Orange", "#FF8C00"], ["Dark Orchid", "#9932CC"],
  ["Dark Red", "#8B0000"], ["Dark Salmon", "#E9967A"], ["Dark Sea Green", "#8FBC8F"],
  ["Dark Slate Blue", "#483D8B"], ["Dark Slate Gray", "#2F4F4F"], ["Dark Turquoise", "#00CED1"],
  ["Dark Violet", "#9400D3"], ["Deep Pink", "#FF1493"], ["Deep Sky Blue", "#00BFFF"],
  ["Dim Gray", "#696969"], ["Dodger Blue", "#1E90FF"], ["Firebrick", "#B22222"],
  ["Floral White", "#FFFAF0"], ["Forest Green", "#228B22"], ["Fuchsia", "#FF00FF"],
  ["Gainsboro", "#DCDCDC"], ["Ghost White", "#F8F8FF"], ["Gold", "#FFD700"],
  ["Goldenrod", "#DAA520"], ["Gray", "#808080"], ["Green", "#008000"],
  ["Green Yellow", "#ADFF2F"], ["Honeydew", "#F0FFF0"], ["Hot Pink", "#FF69B4"],
  ["Indigo", "#4B0082"], ["Ivory", "#FFFFF0"],
  ["Khaki", "#F0E68C"], ["Lace", "#FDF5E6"], ["Lavender", "#E6E6FA"], ["Lavender Blush", "#FFF0F5"],
  ["Lawn Green", "#7CFC00"], ["Lemon Chiffon", "#FFFACD"], ["Light Blue", "#ADD8E6"],
  ["Light Coral", "#F08080"], ["Light Cyan", "#E0FFFF"], ["Light Goldenrod Yellow", "#FAFAD2"],
  ["Light Gray", "#D3D3D3"], ["Light Green", "#90EE90"], ["Light Pink", "#FFB6C1"],
  ["Light Salmon", "#FFA07A"], ["Light Sea Green", "#20B2AA"], ["Light Sky Blue", "#87CEFA"],
  ["Light Slate Gray", "#778899"], ["Light Steel Blue", "#B0C4DE"], ["Light Yellow", "#FFFFE0"],
  ["Lime", "#00FF00"], ["Lime Green", "#32CD32"], ["Linen", "#FAF0E6"],
  ["Magenta", "#FF00FF"], ["Maroon", "#800000"], ["Medium Aquamarine", "#66CDAA"],
  ["Medium Blue", "#0000CD"], ["Medium Orchid", "#BA55D3"], ["Medium Purple", "#9370DB"],
  ["Medium Sea Green", "#3CB371"], ["Medium Slate Blue", "#7B68EE"], ["Medium Spring Green", "#00FA9A"],
  ["Medium Turquoise", "#48D1CC"], ["Medium Violet Red", "#C71585"], ["Midnight Blue", "#191970"],
  ["Mint Cream", "#F5FFFA"], ["Misty Rose", "#FFE4E1"], ["Moccasin", "#FFE4B5"],
  ["Navajo White", "#FFDEAD"], ["Navy", "#000080"],
  ["Olive", "#808000"], ["Olive Love", "#6B8E23"], ["Orange", "#FFA500"],
  ["Orange Red", "#FF4500"], ["Orchid", "#DA70D6"], ["Pale Goldenrod", "#EEE8AA"],
  ["Pale Green", "#98FB98"], ["Pale Turquoise", "#AFEEEE"], ["Pale Violet Red", "#DB7093"],
  ["Papaya Whip", "#FFEFD5"], ["Peach Puff", "#FFDAB9"], ["Peru", "#CD853F"],
  ["Pink", "#FFC0CB"], ["Plum", "#DDA0DD"], ["Powder Blue", "#B0E0E6"],
  ["Purple", "#800080"], ["Rebecca Purple", "#663399"], ["Red", "#FF0000"],
  ["Rosy Brown", "#BC8F8F"], ["Royal Blue", "#4169E1"], ["Saddle Brown", "#8B4513"],
  ["Salmon", "#FA8072"], ["Sandy Brown", "#F4A460"], ["Sea Green", "#2E8B57"],
  ["Seashell", "#FFF5EE"], ["Sienna", "#A0522D"], ["Silver", "#C0C0C0"],
  ["Sky Blue", "#87CEEB"], ["Slate Blue", "#6A5ACD"], ["Slate Gray", "#708090"],
  ["Snow", "#FFFAFA"], ["Spring Green", "#00FF7F"], ["Steel Blue", "#4682B4"],
  ["Tan", "#D2B48C"], ["Teal", "#008080"], ["Thistle", "#D8BFD8"],
  ["Tomato", "#FF6347"], ["Turquoise", "#40E0D0"], ["Violet", "#EE82EE"],
  ["Wheat", "#F5DEB3"], ["White", "#FFFFFF"], ["White Smoke", "#F5F5F5"], ["Wine", "#9E2E53"],
  ["Yellow", "#FFFF00"], ["Yellow Green", "#9ACD32"],
].map(([name, hex]) => ({ name, hex }));

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function hexToRgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r, g, b;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function nearestColorName(hex) {
  const { r, g, b } = hexToRgb(hex);
  let best = NAMED_COLORS[0];
  let bestDist = Infinity;
  for (const entry of NAMED_COLORS) {
    const c = hexToRgb(entry.hex);
    const dist = (r - c.r) ** 2 + (g - c.g) ** 2 + (b - c.b) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      best = entry;
    }
  }
  return best.name;
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}

function contrastText(hex) {
  return relativeLuminance(hex) > 0.45 ? "#16181D" : "#FFFFFF";
}

function contrastRatio(hexA, hexB) {
  const lA = relativeLuminance(hexA);
  const lB = relativeLuminance(hexB);
  const lighter = Math.max(lA, lB);
  const darker = Math.min(lA, lB);
  return (lighter + 0.05) / (darker + 0.05);
}

function wcagLevel(ratio) {
  if (ratio >= 7) return "aaa";
  if (ratio >= 4.5) return "aa";
  if (ratio >= 3) return "large";
  return "fail";
}

const LEVEL_META = {
  aaa: { label: "AAA", color: "#16A34A", Icon: CircleCheckBig },
  aa: { label: "AA", color: "#16A34A", Icon: CircleCheckBig },
  large: { label: "AA Large", color: "#D97706", Icon: TriangleAlert },
  fail: { label: "Fail", color: "#DC2626", Icon: CircleX },
};

/* ----------------------------------------------------------------
   Palette harmony generators — used by the Harmony Generator tool
   to produce a full starting palette from a type + base hue. Once
   generated, every color is freely editable on its own.
   ---------------------------------------------------------------- */

const GENERATORS = {
  monochromatic: (h) => ({
    primary: hslToHex(h, 62, 38),
    secondary: hslToHex(h, 30, 68),
    accent: hslToHex(h, 72, 55),
    background: hslToHex(h, 25, 97),
    surface: hslToHex(h, 28, 92),
    text: hslToHex(h, 30, 15),
  }),
  analogous: (h) => ({
    primary: hslToHex(h, 55, 42),
    secondary: hslToHex(h - 30, 40, 55),
    accent: hslToHex(h + 30, 65, 55),
    background: hslToHex(h, 22, 97),
    surface: hslToHex(h - 30, 25, 93),
    text: hslToHex(h, 25, 15),
  }),
  complementary: (h) => ({
    primary: hslToHex(h, 55, 40),
    secondary: hslToHex(h, 28, 68),
    accent: hslToHex(h + 180, 65, 50),
    background: hslToHex(h, 20, 97),
    surface: hslToHex(h + 180, 22, 94),
    text: hslToHex(h, 25, 14),
  }),
  splitComplementary: (h) => ({
    primary: hslToHex(h, 55, 40),
    secondary: hslToHex(h + 150, 45, 52),
    accent: hslToHex(h + 210, 60, 55),
    background: hslToHex(h, 20, 97),
    surface: hslToHex(h, 18, 93),
    text: hslToHex(h, 25, 14),
  }),
  triadic: (h) => ({
    primary: hslToHex(h, 55, 42),
    secondary: hslToHex(h + 120, 40, 48),
    accent: hslToHex(h + 240, 55, 52),
    background: hslToHex(h, 18, 97),
    surface: hslToHex(h, 18, 93),
    text: hslToHex(h, 25, 14),
  }),
};

const HARMONY_TYPES = [
  { key: "monochromatic", label: "Monochromatic" },
  { key: "analogous", label: "Analogous" },
  { key: "complementary", label: "Complementary" },
  { key: "splitComplementary", label: "Split-Complementary" },
  { key: "triadic", label: "Triadic" },
];

const ROLE_ORDER = ["background", "surface", "text", "primary", "secondary", "accent"];

const ROLE_INFO = {
  primary: { label: "Primary", usage: "main buttons, links and headings" },
  secondary: { label: "Secondary", usage: "secondary buttons and supporting text" },
  accent: { label: "Accent", usage: "highlights and call-to-action moments" },
  background: { label: "Background", usage: "the page background" },
  surface: { label: "Surface", usage: "cards, nav bars and panels" },
  text: { label: "Text", usage: "body copy and headings" },
};

function buildPalette(typeKey, hue) {
  const raw = GENERATORS[typeKey](hue);
  const roles = {};
  for (const key of ROLE_ORDER) {
    roles[key] = { hex: raw[key], name: nearestColorName(raw[key]) };
  }
  return roles;
}

/* ----------------------------------------------------------------
   Small UI pieces
   ---------------------------------------------------------------- */

function ModeButton({ Icon, active, onClick, chrome, label }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150"
      style={{
        backgroundColor: active ? chrome.accent : "transparent",
        color: active ? chrome.accentText : chrome.textSecondary,
        boxShadow: active ? "inset 0 2px 5px rgba(0,0,0,0.32)" : "none",
      }}
    >
      <Icon size={16} strokeWidth={2.25} />
    </button>
  );
}

// The primary control: one row per role, a click opens the native
// color picker, and the whole app (including the mock preview and,
// in palette mode, the app chrome itself) updates immediately.
function SwatchRow({ roleKey, color, chrome, onChange }) {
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

function BrowserFrame({ chrome, sites, activeIndex, onSelect, contentBg, children }) {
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

/* ----------------------------------------------------------------
   Mock website templates (each takes the active palette)
   ---------------------------------------------------------------- */

function SaasSite({ palette: c }) {
  const features = [
    ["Shared calendars", "Everyone sees the plan."],
    ["Smart reminders", "Nothing gets missed."],
    ["Simple reports", "Progress at a glance."],
  ];
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>Nova</span>
        <div className="hidden sm:flex items-center gap-5 text-xs" style={{ color: c.text.hex, opacity: 0.7 }}>
          <span>Product</span>
          <span>Pricing</span>
          <span>About</span>
        </div>
        <button
          className="text-xs font-semibold px-4 py-2 rounded-full"
          style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
        >
          Get started
        </button>
      </div>
      <div className="px-6 sm:px-10 py-10 sm:py-14 text-center flex flex-col items-center">
        <h1 className="text-xl sm:text-2xl font-bold max-w-md" style={{ color: c.text.hex }}>
          Plan your week without the chaos
        </h1>
        <p className="text-xs sm:text-sm mt-3 max-w-sm" style={{ color: c.text.hex, opacity: 0.65 }}>
          Nova keeps a team's tasks, docs and deadlines in one calm, shared view.
        </p>
        <div className="flex gap-3 mt-6">
          <button
            className="text-xs font-semibold px-5 py-2.5 rounded-full"
            style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
          >
            Start free trial
          </button>
          <button
            className="text-xs font-semibold px-5 py-2.5 rounded-full"
            style={{ border: `1px solid ${c.secondary.hex}`, color: c.text.hex }}
          >
            Watch demo
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 sm:px-10 pb-10">
        {features.map(([title, desc]) => (
          <div key={title} className="rounded-xl p-4" style={{ backgroundColor: c.surface.hex }}>
            <div className="w-7 h-7 rounded-full mb-3" style={{ backgroundColor: c.accent.hex }} />
            <div className="text-xs font-semibold" style={{ color: c.text.hex }}>{title}</div>
            <div className="text-xs mt-1" style={{ color: c.text.hex, opacity: 0.6 }}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioSite({ palette: c }) {
  const projects = [
    ["Fintech dashboard redesign", "UX"],
    ["Onboarding flow for a health app", "Mobile"],
    ["Design system for a logistics startup", "Systems"],
  ];
  const tagColor = (tag) => (tag === "UX" ? c.primary.hex : tag === "Mobile" ? c.secondary.hex : c.accent.hex);
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>J. Rivera</span>
        <div className="flex items-center gap-5 text-xs" style={{ color: c.text.hex, opacity: 0.7 }}>
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
        </div>
      </div>
      <div className="px-6 sm:px-10 py-10">
        <span
          className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
          style={{ backgroundColor: c.accent.hex, color: contrastText(c.accent.hex) }}
        >
          Available for work
        </span>
        <h1 className="text-xl sm:text-2xl font-bold" style={{ color: c.text.hex }}>Jordan Rivera</h1>
        <p className="text-xs sm:text-sm mt-2 max-w-sm" style={{ color: c.text.hex, opacity: 0.65 }}>
          Product designer focused on clear, usable interfaces for small teams.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 sm:px-10 pb-10">
        {projects.map(([title, tag]) => (
          <div key={title} className="rounded-xl overflow-hidden" style={{ backgroundColor: c.surface.hex }}>
            <div className="h-20" style={{ backgroundColor: tagColor(tag) }} />
            <div className="p-3">
              <span className="text-xs font-semibold" style={{ color: c.primary.hex }}>{tag}</span>
              <div className="text-xs mt-1" style={{ color: c.text.hex }}>{title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShopSite({ palette: c }) {
  const products = [
    ["Canvas tote", "$38"],
    ["Wool scarf", "$54"],
    ["Leather notebook", "$29"],
  ];
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>Fernweg</span>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
        >
          <ShoppingBag size={14} />
        </button>
      </div>
      <div
        className="px-6 sm:px-10 py-3 text-center text-xs font-semibold"
        style={{ backgroundColor: c.accent.hex, color: contrastText(c.accent.hex) }}
      >
        End of season sale: 20% off everything
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 sm:px-10 py-8">
        {products.map(([name, price]) => (
          <div key={name} className="rounded-xl overflow-hidden" style={{ backgroundColor: c.surface.hex }}>
            <div className="h-24" style={{ backgroundColor: c.secondary.hex, opacity: 0.55 }} />
            <div className="p-3">
              <div className="text-xs font-semibold" style={{ color: c.text.hex }}>{name}</div>
              <div className="text-xs mt-0.5" style={{ color: c.text.hex, opacity: 0.6 }}>{price}</div>
              <button
                className="text-xs font-semibold mt-2 px-3 py-1.5 rounded-full w-full"
                style={{ backgroundColor: c.primary.hex, color: contrastText(c.primary.hex) }}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlogSite({ palette: c }) {
  const posts = [
    ["Food", "What a Lisbon market taught me about patience"],
    ["Culture", "Why small libraries still matter"],
  ];
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>The Long Read</span>
      </div>
      <div className="px-6 sm:px-10 py-8">
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{ backgroundColor: c.accent.hex, color: contrastText(c.accent.hex) }}
        >
          Travel
        </span>
        <h1 className="text-lg sm:text-xl font-bold mt-3 max-w-sm" style={{ color: c.text.hex }}>
          Slow mornings in a small coastal town
        </h1>
        <p className="text-xs mt-2" style={{ color: c.text.hex, opacity: 0.6 }}>By Elena Cho, 6 minute read</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-6 sm:px-10 pb-10">
        {posts.map(([tag, title]) => (
          <div key={title} className="rounded-xl p-4" style={{ backgroundColor: c.surface.hex }}>
            <span className="text-xs font-semibold" style={{ color: c.primary.hex }}>{tag}</span>
            <div className="text-xs sm:text-sm mt-1 font-semibold" style={{ color: c.text.hex }}>{title}</div>
            <span className="text-xs mt-2 inline-block font-semibold" style={{ color: c.secondary.hex }}>
              Read more
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCK_SITES = [
  { label: "nova.app", name: "SaaS landing page", Icon: Layers, Component: SaasSite },
  { label: "jrivera.design", name: "Portfolio", Icon: Briefcase, Component: PortfolioSite },
  { label: "fernweg.shop", name: "Online shop", Icon: ShoppingBag, Component: ShopSite },
  { label: "thelongread.co", name: "Editorial blog", Icon: Newspaper, Component: BlogSite },
];

/* ----------------------------------------------------------------
   Dev-ready export
   ---------------------------------------------------------------- */

const EXPORT_FORMATS = [
  { key: "raw", label: "Raw" },
  { key: "css", label: "CSS Variables" },
  { key: "tailwind", label: "Tailwind" },
  { key: "json", label: "JSON" },
];

function buildExportString(format, palette) {
  const entries = ROLE_ORDER.map((k) => [k, palette[k].hex]);
  if (format === "raw") {
    return entries.map(([, v]) => v).join("\n");
  }
  if (format === "css") {
    return `:root {\n${entries.map(([k, v]) => `  --color-${k}: ${v};`).join("\n")}\n}`;
  }
  if (format === "tailwind") {
    return `colors: {\n${entries.map(([k, v]) => `  ${k}: '${v}',`).join("\n")}\n}`;
  }
  if (format === "json") {
    return `{\n${entries.map(([k, v], i) => `  "${k}": "${v}"${i < entries.length - 1 ? "," : ""}`).join("\n")}\n}`;
  }
  return "";
}

/* ----------------------------------------------------------------
   Font data & helpers: a curated set of Google Fonts grouped by
   category. Each entry lists the weights available for that family.
   Weights are always requested as an explicit list, which keeps every
   Google Fonts request valid for both static and variable families.
   ---------------------------------------------------------------- */

const FONT_CATEGORIES = [
  { key: "sans", label: "Sans", generic: "sans-serif" },
  { key: "serif", label: "Serif", generic: "serif" },
  { key: "display", label: "Display", generic: "sans-serif" },
  { key: "mono", label: "Mono", generic: "monospace" },
];

const CATEGORY_BY_KEY = Object.fromEntries(FONT_CATEGORIES.map((c) => [c.key, c]));

const WEIGHTS_ALL = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const WEIGHTS_300_700 = [300, 400, 500, 600, 700];
const WEIGHTS_300_800 = [300, 400, 500, 600, 700, 800];

const FONT_LIST = [
  // Sans
  ["Inter", "sans", WEIGHTS_ALL],
  ["Roboto", "sans", [300, 400, 500, 700, 900]],
  ["Open Sans", "sans", WEIGHTS_300_800],
  ["Lato", "sans", [300, 400, 700, 900]],
  ["Montserrat", "sans", WEIGHTS_ALL],
  ["Poppins", "sans", WEIGHTS_300_800],
  ["Nunito", "sans", WEIGHTS_300_800],
  ["Work Sans", "sans", WEIGHTS_300_800],
  ["DM Sans", "sans", WEIGHTS_300_700],
  ["Manrope", "sans", WEIGHTS_300_800],
  ["Raleway", "sans", WEIGHTS_300_800],
  ["Source Sans 3", "sans", [300, 400, 600, 700, 900]],
  ["Rubik", "sans", WEIGHTS_300_800],
  ["Outfit", "sans", WEIGHTS_300_700],
  ["Plus Jakarta Sans", "sans", WEIGHTS_300_800],
  ["Figtree", "sans", WEIGHTS_300_800],
  ["Lexend", "sans", WEIGHTS_300_700],
  ["Space Grotesk", "sans", WEIGHTS_300_700],
  // Serif
  ["Playfair Display", "serif", [400, 500, 600, 700, 800, 900]],
  ["Merriweather", "serif", [300, 400, 700, 900]],
  ["Lora", "serif", [400, 500, 600, 700]],
  ["Libre Baskerville", "serif", [400, 700]],
  ["Cormorant Garamond", "serif", WEIGHTS_300_700],
  ["EB Garamond", "serif", [400, 500, 600, 700, 800]],
  ["Crimson Text", "serif", [400, 600, 700]],
  ["PT Serif", "serif", [400, 700]],
  ["Source Serif 4", "serif", [300, 400, 500, 600, 700, 900]],
  ["DM Serif Display", "serif", [400]],
  ["Fraunces", "serif", WEIGHTS_300_800],
  ["Bitter", "serif", WEIGHTS_300_800],
  ["Noto Serif", "serif", WEIGHTS_300_700],
  ["Roboto Slab", "serif", WEIGHTS_300_700],
  // Display
  ["Bebas Neue", "display", [400]],
  ["Oswald", "display", WEIGHTS_300_700],
  ["Anton", "display", [400]],
  ["Abril Fatface", "display", [400]],
  ["Righteous", "display", [400]],
  ["Lobster", "display", [400]],
  ["Pacifico", "display", [400]],
  ["Archivo Black", "display", [400]],
  ["Alfa Slab One", "display", [400]],
  ["Caveat", "display", [400, 500, 600, 700]],
  ["Permanent Marker", "display", [400]],
  ["Syne", "display", [400, 500, 600, 700, 800]],
  ["Unbounded", "display", WEIGHTS_300_700],
  // Mono
  ["JetBrains Mono", "mono", WEIGHTS_300_700],
  ["Fira Code", "mono", WEIGHTS_300_700],
  ["Source Code Pro", "mono", WEIGHTS_300_700],
  ["IBM Plex Mono", "mono", WEIGHTS_300_700],
  ["Roboto Mono", "mono", WEIGHTS_300_700],
  ["Space Mono", "mono", [400, 700]],
  ["DM Mono", "mono", [300, 400, 500]],
  ["Inconsolata", "mono", WEIGHTS_300_700],
].map(([name, category, weights]) => ({ name, category, weights }));

const FONT_BY_NAME = Object.fromEntries(FONT_LIST.map((f) => [f.name, f]));

const FONT_ROLES = [
  { key: "heading", label: "Heading", Icon: Heading1 },
  { key: "body", label: "Body", Icon: AlignLeft },
];

const FONT_SAMPLES = {
  heading: "Plan your week without the chaos",
  body: "Nova keeps a team's tasks, docs and deadlines in one calm, shared view.",
};

function genericFor(family) {
  return CATEGORY_BY_KEY[FONT_BY_NAME[family].category].generic;
}

// A full CSS font-family value with a generic fallback.
function fontStack(family) {
  return `'${family}', ${genericFor(family)}`;
}

function nearestWeight(weights, target) {
  return weights.reduce((best, w) => (Math.abs(w - target) < Math.abs(best - target) ? w : best), weights[0]);
}

// Weight used for the semibold emphasis in the mock sites (buttons, labels):
// the first available weight at least 200 above the Body weight.
function emphasisWeight(family, bodyWeight) {
  const weights = FONT_BY_NAME[family].weights;
  return weights.find((w) => w >= bodyWeight + 200) ?? weights[weights.length - 1];
}

// entries: [{ family, weights: [400, 700] }]. Same family twice is merged.
function googleFontsUrl(entries) {
  const merged = new Map();
  for (const { family, weights } of entries) {
    const set = merged.get(family) || new Set();
    weights.forEach((w) => set.add(w));
    merged.set(family, set);
  }
  const params = Array.from(merged, ([family, set]) => {
    const list = Array.from(set).sort((a, b) => a - b).join(";");
    return `family=${family.replace(/ /g, "+")}:wght@${list}`;
  });
  return `https://fonts.googleapis.com/css2?${params.join("&")}&display=swap`;
}

// Font-list rows preview themselves in their own typeface. Only the
// regular weight is requested, and only once per family.
const previewLoaded = new Set();
function loadPreview(family) {
  if (previewLoaded.has(family)) return;
  previewLoaded.add(family);
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = googleFontsUrl([{ family, weights: [400] }]);
  document.head.appendChild(link);
}

const FONT_EXPORT_FORMATS = [
  { key: "link", label: "Google Fonts Link" },
  { key: "css", label: "CSS Variables" },
  { key: "tailwind", label: "Tailwind" },
];

function buildFontExportString(format, fonts) {
  const roles = FONT_ROLES.map((r) => r.key);
  if (format === "link") {
    const url = googleFontsUrl(roles.map((r) => ({ family: fonts[r].family, weights: [fonts[r].weight] })));
    return [
      '<link rel="preconnect" href="https://fonts.googleapis.com">',
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
      `<link href="${url}" rel="stylesheet">`,
    ].join("\n");
  }
  if (format === "css") {
    const lines = [];
    for (const r of roles) {
      lines.push(`  --font-${r}: ${fontStack(fonts[r].family)};`);
      lines.push(`  --font-weight-${r}: ${fonts[r].weight};`);
      lines.push(`  --letter-spacing-${r}: ${fonts[r].letterSpacing}em;`);
    }
    return `:root {\n${lines.join("\n")}\n}`;
  }
  if (format === "tailwind") {
    const lines = roles.map(
      (r) =>
        `  ${r}: ['${fonts[r].family}', '${genericFor(fonts[r].family)}'], // weight ${fonts[r].weight}, letter-spacing ${fonts[r].letterSpacing}em`
    );
    return `fontFamily: {\n${lines.join("\n")}\n}`;
  }
  return "";
}

/* ----------------------------------------------------------------
   Section navigation (left sidebar) and the Font Selector panel
   ---------------------------------------------------------------- */

const SECTIONS = [
  { key: "color", label: "Color Palette", Icon: PaletteIcon },
  { key: "font", label: "Font Selector", Icon: Type },
];

function SectionNav({ chrome, activeSection, onSelect, className }) {
  return (
    <nav aria-label="Design tools" className={className}>
      {SECTIONS.map((section) => {
        const SectionIcon = section.Icon;
        const active = activeSection === section.key;
        return (
          <button
            key={section.key}
            onClick={() => onSelect(section.key)}
            aria-current={active ? "page" : undefined}
            className="flex items-center gap-2.5 w-full text-left text-sm font-semibold px-3 py-2.5 rounded-xl transition-colors duration-150"
            style={{
              backgroundColor: active ? chrome.accent : chrome.bg,
              color: active ? chrome.accentText : chrome.text,
              border: `1px solid ${active ? chrome.accent : chrome.border}`,
            }}
          >
            <SectionIcon size={16} className="flex-shrink-0" />
            <span className="truncate">{section.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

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

function FontPanel({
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

/* ----------------------------------------------------------------
   Secondary tool panels
   ---------------------------------------------------------------- */

function CustomTool({ chrome, palette, onChange }) {
  return (
    <div>
      <p className="text-xs mb-2" style={{ color: chrome.textSecondary }}>Click a swatch to pick a color.</p>
      <div className="flex flex-col gap-1.5">
        {ROLE_ORDER.map((roleKey) => (
          <SwatchRow key={roleKey} roleKey={roleKey} color={palette[roleKey]} chrome={chrome} onChange={onChange} />
        ))}
      </div>
    </div>
  );
}

function HarmonyTool({ chrome, onApply }) {
  const [type, setType] = useState("monochromatic");
  const [hue, setHue] = useState(216);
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

function ScreenshotTool({ chrome, extractedColors, isExtracting, onUpload }) {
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

function ContrastTool({ chrome, palette }) {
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

function ExportSection({ chrome, formats, text, exportFormat, setExportFormat, copied, onCopy }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        {formats.map((f) => (
          <button
            key={f.key}
            onClick={() => setExportFormat(f.key)}
            className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-150"
            style={{
              backgroundColor: exportFormat === f.key ? chrome.accent : chrome.bg,
              color: exportFormat === f.key ? chrome.accentText : chrome.text,
              border: `1px solid ${exportFormat === f.key ? chrome.accent : chrome.border}`,
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
      <pre
        className="text-xs font-mono rounded-xl p-3 overflow-x-auto mb-3"
        style={{ backgroundColor: chrome.bg, color: chrome.text, border: `1px solid ${chrome.border}` }}
      >
        {text}
      </pre>
      <button
        onClick={() => onCopy(text)}
        className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full"
        style={{ backgroundColor: chrome.accent, color: chrome.accentText }}
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

const TOOLS = [
  { key: "custom", label: "Custom", short: "Custom", Icon: Pencil },
  { key: "harmony", label: "Harmony Generator", short: "Harmony", Icon: Wand2 },
  { key: "screenshot", label: "Screenshot Import", short: "Import", Icon: Upload },
  { key: "contrast", label: "Contrast Checker", short: "Contrast", Icon: Eye },
];

function computeChrome(appTheme, palette) {
  if (appTheme === "dark") {
    return {
      bg: "#0F1115",
      surface: "#171A20",
      border: hexToRgba("#FFFFFF", 0.1),
      text: "#F2F3F5",
      textSecondary: "#9AA0AC",
      accent: "#F2F3F5",
      accentText: "#0F1115",
    };
  }
  if (appTheme === "palette") {
    return {
      bg: palette.background.hex,
      surface: palette.surface.hex,
      border: hexToRgba(palette.text.hex, 0.16),
      text: palette.text.hex,
      textSecondary: palette.secondary.hex,
      accent: palette.primary.hex,
      accentText: contrastText(palette.primary.hex),
    };
  }
  return {
    bg: "#F4F5F7",
    surface: "#FFFFFF",
    border: hexToRgba("#15171C", 0.1),
    text: "#15171C",
    textSecondary: "#6B7280",
    accent: "#15171C",
    accentText: "#FFFFFF",
  };
}

/* ----------------------------------------------------------------
   Main app
   ---------------------------------------------------------------- */

export default function ColorPalettePicker() {
  const [palette, setPalette] = useState(() => buildPalette("monochromatic", 216));
  const [appTheme, setAppTheme] = useState("dark");
  const [mockIndex, setMockIndex] = useState(0);
  const [extractedColors, setExtractedColors] = useState([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [exportFormat, setExportFormat] = useState("raw");
  const [copied, setCopied] = useState(false);
  const [activeTool, setActiveTool] = useState("custom");
  const [activeSection, setActiveSection] = useState("color");
  const [fonts, setFonts] = useState({
    heading: { family: "Inter", weight: 700, letterSpacing: 0 },
    body: { family: "Inter", weight: 400, letterSpacing: 0 },
  });
  const [activeFontRole, setActiveFontRole] = useState("heading");
  const [fontExportFormat, setFontExportFormat] = useState("link");

  const chrome = computeChrome(appTheme, palette);
  const CurrentSite = MOCK_SITES[mockIndex].Component;
  const activeToolMeta = TOOLS.find((t) => t.key === activeTool);

  const headingFamily = fonts.heading.family;
  const bodyFamily = fonts.body.family;
  // CSS variables read by the .fp-site and [data-fonts] rules in the style block below.
  const fontVars = {
    "--font-heading": fontStack(headingFamily),
    "--font-body": fontStack(bodyFamily),
    "--w-heading": String(fonts.heading.weight),
    "--w-body": String(fonts.body.weight),
    "--w-emph": String(emphasisWeight(bodyFamily, fonts.body.weight)),
    "--ls-heading": `${fonts.heading.letterSpacing}em`,
    "--ls-body": `${fonts.body.letterSpacing}em`,
  };

  // Keep one stylesheet link in sync with the two selected families. All of a
  // family's weights are requested so changing weight needs no new download.
  useEffect(() => {
    const url = googleFontsUrl(
      [headingFamily, bodyFamily].map((family) => ({ family, weights: FONT_BY_NAME[family].weights }))
    );
    let link = document.getElementById("selected-fonts");
    if (!link) {
      link = document.createElement("link");
      link.id = "selected-fonts";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    if (link.getAttribute("href") !== url) link.setAttribute("href", url);
  }, [headingFamily, bodyFamily]);

  function selectFont(role, meta) {
    setFonts((prev) => ({
      ...prev,
      [role]: { ...prev[role], family: meta.name, weight: nearestWeight(meta.weights, prev[role].weight) },
    }));
  }

  function updateFont(role, changes) {
    setFonts((prev) => ({ ...prev, [role]: { ...prev[role], ...changes } }));
  }

  function updateRole(roleKey, hex) {
    setPalette((prev) => ({ ...prev, [roleKey]: { hex, name: nearestColorName(hex) } }));
  }

  function handleScreenshotUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setIsExtracting(true);
    setExtractedColors([]);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Downscale before sampling so the pixel loop stays fast and simple
        // regardless of how large the original screenshot is.
        const maxDim = 150;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const { data } = ctx.getImageData(0, 0, w, h);

        // Frequency binning: snap each pixel to a coarser color grid so
        // near-identical colors (anti-aliasing, JPEG noise) count together.
        const bucketSize = 24;
        const buckets = new Map();
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 128) continue; // skip transparent pixels
          const key = [
            Math.round(r / bucketSize),
            Math.round(g / bucketSize),
            Math.round(b / bucketSize),
          ].join(",");
          const bucket = buckets.get(key);
          if (bucket) {
            bucket.r += r;
            bucket.g += g;
            bucket.b += b;
            bucket.count += 1;
          } else {
            buckets.set(key, { r, g, b, count: 1 });
          }
        }

        const top = Array.from(buckets.values())
          .sort((x, y) => y.count - x.count)
          .slice(0, 8)
          .map((bucket) => {
            const r = Math.round(bucket.r / bucket.count);
            const g = Math.round(bucket.g / bucket.count);
            const b = Math.round(bucket.b / bucket.count);
            const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
            return { hex, name: nearestColorName(hex) };
          });

        setExtractedColors(top);
        setIsExtracting(false);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  function handleCopyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        })
        .catch(() => {});
    }
  }

  return (
    <div
      className="w-full font-sans min-h-screen lg:min-h-0 lg:h-screen lg:flex lg:flex-col"
      data-fonts={appTheme === "palette" ? "on" : "off"}
      style={{ ...fontVars, backgroundColor: chrome.bg, color: chrome.text, transition: "background-color 250ms, color 250ms" }}
    >
      {/* Header */}
      <header
        className="flex items-center justify-between gap-4 px-5 py-3 flex-shrink-0"
        style={{ backgroundColor: chrome.surface, borderBottom: `1px solid ${chrome.border}` }}
      >
        <h1
          className="font-black text-base sm:text-xl md:text-2xl tracking-tight"
          style={{ color: chrome.text, lineHeight: 1.1 }}
        >
          COLOR PALETTE PICKER
        </h1>
        <div
          className="flex items-center gap-1 p-1 rounded-full flex-shrink-0"
          style={{ backgroundColor: chrome.bg, border: `1px solid ${chrome.border}` }}
        >
          <ModeButton Icon={Sun} active={appTheme === "light"} onClick={() => setAppTheme("light")} chrome={chrome} label="Light mode" />
          <ModeButton Icon={Moon} active={appTheme === "dark"} onClick={() => setAppTheme("dark")} chrome={chrome} label="Dark mode" />
          <ModeButton Icon={PaletteIcon} active={appTheme === "palette"} onClick={() => setAppTheme("palette")} chrome={chrome} label="Palette mode" />
        </div>
      </header>

      <div className="flex flex-col lg:flex-row lg:flex-1 lg:min-h-0">
        {/* Left sidebar: section switcher (drives the right panel) */}
        <aside
          className="hidden lg:block lg:order-1 lg:w-72 xl:w-80 flex-shrink-0 p-4 lg:border-r lg:overflow-y-auto"
          style={{ backgroundColor: chrome.surface, borderColor: chrome.border }}
        >
          <SectionNav
            chrome={chrome}
            activeSection={activeSection}
            onSelect={setActiveSection}
            className="flex flex-col gap-1.5"
          />
        </aside>

        {/* Center: live preview */}
        <main className="order-1 lg:order-2 lg:flex-1 min-w-0 p-4 lg:p-6 flex flex-col lg:min-h-0">
          <BrowserFrame
            chrome={chrome}
            sites={MOCK_SITES}
            activeIndex={mockIndex}
            onSelect={setMockIndex}
            contentBg={palette.background.hex}
          >
            <div className="fp-site">
              <CurrentSite palette={palette} />
            </div>
          </BrowserFrame>
        </main>

        {/* Right sidebar: tools */}
        <aside
          className="order-3 lg:w-80 xl:w-96 flex-shrink-0 p-4 border-t lg:border-t-0 lg:border-l lg:overflow-y-auto flex flex-col"
          style={{ backgroundColor: chrome.surface, borderColor: chrome.border }}
        >
          <SectionNav
            chrome={chrome}
            activeSection={activeSection}
            onSelect={setActiveSection}
            className="lg:hidden grid grid-cols-2 gap-1.5 mb-4"
          />
          {activeSection === "font" ? (
            <FontPanel
              chrome={chrome}
              fonts={fonts}
              activeRole={activeFontRole}
              setActiveRole={setActiveFontRole}
              onSelectFont={selectFont}
              onChangeFont={updateFont}
              exportFormat={fontExportFormat}
              setExportFormat={setFontExportFormat}
              copied={copied}
              onCopy={handleCopyText}
            />
          ) : (
            <>
              <div className="grid grid-cols-4 gap-1 mb-4">
                {TOOLS.map((tool) => {
                  const ToolIcon = tool.Icon;
                  const active = activeTool === tool.key;
                  return (
                    <button
                      key={tool.key}
                      onClick={() => setActiveTool(tool.key)}
                      title={tool.label}
                      aria-label={tool.label}
                      aria-pressed={active}
                      className="flex flex-col items-center gap-1 py-2 rounded-xl text-xs font-semibold transition-colors duration-150"
                      style={{
                        backgroundColor: active ? chrome.accent : chrome.bg,
                        color: active ? chrome.accentText : chrome.text,
                        border: `1px solid ${active ? chrome.accent : chrome.border}`,
                      }}
                    >
                      <ToolIcon size={16} />
                      {tool.short}
                    </button>
                  );
                })}
              </div>

              <h2 className="text-sm font-bold mb-3" style={{ color: chrome.text }}>{activeToolMeta.label}</h2>

              {activeTool === "custom" && <CustomTool chrome={chrome} palette={palette} onChange={updateRole} />}
              {activeTool === "harmony" && <HarmonyTool chrome={chrome} onApply={setPalette} />}
              {activeTool === "screenshot" && (
                <ScreenshotTool chrome={chrome} extractedColors={extractedColors} isExtracting={isExtracting} onUpload={handleScreenshotUpload} />
              )}
              {activeTool === "contrast" && <ContrastTool chrome={chrome} palette={palette} />}

              {(activeTool === "custom" || activeTool === "harmony") && (
                <div className="mt-auto pt-4">
                  <div className="pt-3" style={{ borderTop: `1px solid ${chrome.border}` }}>
                    <ExportSection
                      chrome={chrome}
                      formats={EXPORT_FORMATS}
                      text={buildExportString(exportFormat, palette)}
                      exportFormat={exportFormat}
                      setExportFormat={setExportFormat}
                      copied={copied}
                      onCopy={handleCopyText}
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </aside>
      </div>

      <style>{`
        .hue-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 10px;
          border-radius: 9999px;
          background: linear-gradient(
            to right,
            hsl(0, 70%, 55%), hsl(60, 70%, 55%), hsl(120, 70%, 55%),
            hsl(180, 70%, 55%), hsl(240, 70%, 55%), hsl(300, 70%, 55%), hsl(360, 70%, 55%)
          );
          outline: none;
        }
        .hue-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 2px solid rgba(0, 0, 0, 0.25);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
          cursor: pointer;
        }
        .hue-slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 2px solid rgba(0, 0, 0, 0.25);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
          cursor: pointer;
        }
        .hue-slider::-moz-range-track {
          height: 10px;
          border-radius: 9999px;
        }

        .plain-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 10px;
          border-radius: 9999px;
          background: color-mix(in srgb, var(--track) 35%, transparent);
          outline: none;
        }
        .plain-slider:focus-visible {
          outline: 2px solid var(--track);
          outline-offset: 3px;
        }
        .plain-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 2px solid rgba(0, 0, 0, 0.25);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
          cursor: pointer;
        }
        .plain-slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 2px solid rgba(0, 0, 0, 0.25);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
          cursor: pointer;
        }
        .plain-slider::-moz-range-track {
          height: 10px;
          border-radius: 9999px;
          background: transparent;
        }

        /* Selected fonts in the mock sites. These rules are unlayered, so they
           win over Tailwind's font-bold / font-semibold utilities. Brand names
           and headings use the Heading font; everything else uses Body, with
           semibold emphasis following the Body weight. */
        .fp-site {
          font-family: var(--font-body);
          font-weight: var(--w-body);
          letter-spacing: var(--ls-body);
        }
        .fp-site .font-semibold {
          font-weight: var(--w-emph);
        }
        .fp-site h1,
        .fp-site h2,
        .fp-site .font-bold {
          font-family: var(--font-heading);
          font-weight: var(--w-heading);
          letter-spacing: var(--ls-heading);
        }

        /* Palette mode: the app's own interface wears the selected fonts too. */
        [data-fonts="on"] {
          font-family: var(--font-body);
          letter-spacing: var(--ls-body);
        }
        [data-fonts="on"] h1,
        [data-fonts="on"] h2 {
          font-family: var(--font-heading);
          font-weight: var(--w-heading);
          letter-spacing: var(--ls-heading);
        }
      `}</style>
    </div>
  );
}