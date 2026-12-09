import { hslToHex, nearestColorName } from "./color.js";

// Palette roles and the harmony generators used by the Harmony Generator tool.
// A generated palette is only a starting point; every color stays freely editable.

const GENERATORS = {
  monochromatic: (h) => ({
    primary: hslToHex(h, 62, 38),
    secondary: hslToHex(h, 30, 68),
    accent: hslToHex(h, 72, 55),
    background: hslToHex(h, 55, 94),
    surface: hslToHex(h, 60, 88),
    text: hslToHex(h, 30, 15),
  }),
  analogous: (h) => ({
    primary: hslToHex(h, 55, 42),
    secondary: hslToHex(h - 30, 40, 55),
    accent: hslToHex(h + 30, 65, 55),
    background: hslToHex(h, 50, 94),
    surface: hslToHex(h - 30, 55, 89),
    text: hslToHex(h, 25, 15),
  }),
  complementary: (h) => ({
    primary: hslToHex(h, 55, 40),
    secondary: hslToHex(h, 28, 68),
    accent: hslToHex(h + 180, 65, 50),
    background: hslToHex(h, 50, 94),
    surface: hslToHex(h + 180, 45, 90),
    text: hslToHex(h, 25, 14),
  }),
  splitComplementary: (h) => ({
    primary: hslToHex(h, 55, 40),
    secondary: hslToHex(h + 150, 45, 52),
    accent: hslToHex(h + 210, 60, 55),
    background: hslToHex(h, 50, 94),
    surface: hslToHex(h + 150, 45, 90),
    text: hslToHex(h, 25, 14),
  }),
  triadic: (h) => ({
    primary: hslToHex(h, 55, 42),
    secondary: hslToHex(h + 120, 40, 48),
    accent: hslToHex(h + 240, 55, 52),
    background: hslToHex(h, 50, 94),
    surface: hslToHex(h + 120, 48, 90),
    text: hslToHex(h, 25, 14),
  }),
};

export const HARMONY_TYPES = [
  { key: "monochromatic", label: "Monochromatic" },
  { key: "analogous", label: "Analogous" },
  { key: "complementary", label: "Complementary" },
  { key: "splitComplementary", label: "Split-Complementary" },
  { key: "triadic", label: "Triadic" },
];

// The harmony the app starts with, and the one the Harmony Generator opens on.
export const DEFAULT_HARMONY = { type: "splitComplementary", hue: 190 };

export const ROLE_ORDER = ["background", "surface", "text", "primary", "secondary", "accent"];

export const ROLE_INFO = {
  primary: { label: "Primary", usage: "main buttons, links and headings" },
  secondary: { label: "Secondary", usage: "secondary buttons and supporting text" },
  accent: { label: "Accent", usage: "highlights and call-to-action moments" },
  background: { label: "Background", usage: "the page background" },
  surface: { label: "Surface", usage: "cards, nav bars and panels" },
  text: { label: "Text", usage: "body copy and headings" },
};

export function buildPalette(typeKey, hue) {
  const raw = GENERATORS[typeKey](hue);
  const roles = {};
  for (const key of ROLE_ORDER) {
    roles[key] = { hex: raw[key], name: nearestColorName(raw[key]) };
  }
  return roles;
}
