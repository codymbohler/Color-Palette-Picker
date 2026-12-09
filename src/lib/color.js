// Color data and math: hex/HSL conversion, color naming and WCAG contrast.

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

export function hexToRgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function hslToHex(h, s, l) {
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

function hexToSaturationLightness(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return { s: s * 100, l: l * 100 };
}

// Near-white, near-black and gray colors: usually the page and the body text of
// a screenshot, so the importer can hide them. Tune the thresholds here.
export function isNeutral(hex) {
  const { s, l } = hexToSaturationLightness(hex);
  return s < 10 || l > 95 || l < 8;
}

export function nearestColorName(hex) {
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

export function contrastText(hex) {
  return relativeLuminance(hex) > 0.45 ? "#16181D" : "#FFFFFF";
}

export function contrastRatio(hexA, hexB) {
  const lA = relativeLuminance(hexA);
  const lB = relativeLuminance(hexB);
  const lighter = Math.max(lA, lB);
  const darker = Math.min(lA, lB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function wcagLevel(ratio) {
  if (ratio >= 7) return "aaa";
  if (ratio >= 4.5) return "aa";
  if (ratio >= 3) return "large";
  return "fail";
}
