import { ROLE_ORDER } from "./harmony.js";

// Dev-ready export strings for the current palette.

export const EXPORT_FORMATS = [
  { key: "raw", label: "Raw" },
  { key: "css", label: "CSS Variables" },
  { key: "tailwind", label: "Tailwind" },
  { key: "json", label: "JSON" },
];

export function buildExportString(format, palette) {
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
