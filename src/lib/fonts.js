import { Heading1, AlignLeft } from "lucide-react";

// Font data and helpers: a curated set of Google Fonts grouped by category.
// Each entry lists the weights available for that family. Weights are always
// requested as an explicit list, which keeps every Google Fonts request valid
// for both static and variable families.

export const FONT_CATEGORIES = [
  { key: "sans", label: "Sans", generic: "sans-serif" },
  { key: "serif", label: "Serif", generic: "serif" },
  { key: "display", label: "Display", generic: "sans-serif" },
  { key: "mono", label: "Mono", generic: "monospace" },
];

export const CATEGORY_BY_KEY = Object.fromEntries(FONT_CATEGORIES.map((c) => [c.key, c]));

const WEIGHTS_ALL = [100, 200, 300, 400, 500, 600, 700, 800, 900];

const WEIGHTS_300_700 = [300, 400, 500, 600, 700];

const WEIGHTS_300_800 = [300, 400, 500, 600, 700, 800];

export const FONT_LIST = [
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

export const FONT_BY_NAME = Object.fromEntries(FONT_LIST.map((f) => [f.name, f]));

export const FONT_ROLES = [
  { key: "heading", label: "Heading", Icon: Heading1 },
  { key: "body", label: "Body", Icon: AlignLeft },
];

export const FONT_SAMPLES = {
  heading: "Plan your week without the chaos",
  body: "Nova keeps a team's tasks, docs and deadlines in one calm, shared view.",
};

function genericFor(family) {
  return CATEGORY_BY_KEY[FONT_BY_NAME[family].category].generic;
}

// A full CSS font-family value with a generic fallback.
export function fontStack(family) {
  return `'${family}', ${genericFor(family)}`;
}

export function nearestWeight(weights, target) {
  return weights.reduce((best, w) => (Math.abs(w - target) < Math.abs(best - target) ? w : best), weights[0]);
}

// Weight used for the semibold emphasis in the mock sites (buttons, labels):
// the first available weight at least 200 above the Body weight.
export function emphasisWeight(family, bodyWeight) {
  const weights = FONT_BY_NAME[family].weights;
  return weights.find((w) => w >= bodyWeight + 200) ?? weights[weights.length - 1];
}

// entries: [{ family, weights: [400, 700] }]. Same family twice is merged.
export function googleFontsUrl(entries) {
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

export function loadPreview(family) {
  if (previewLoaded.has(family)) return;
  previewLoaded.add(family);
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = googleFontsUrl([{ family, weights: [400] }]);
  document.head.appendChild(link);
}

export const FONT_EXPORT_FORMATS = [
  { key: "link", label: "Google Fonts Link" },
  { key: "css", label: "CSS Variables" },
  { key: "tailwind", label: "Tailwind" },
];

export function buildFontExportString(format, fonts) {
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
