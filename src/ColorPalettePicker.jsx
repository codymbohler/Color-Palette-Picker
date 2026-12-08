import { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  Palette as PaletteIcon,
  Pencil,
  Upload,
  Wand2,
  Eye,
} from "lucide-react";
import BrowserFrame from "./components/BrowserFrame.jsx";
import ExportSection from "./components/ExportSection.jsx";
import ModeButton from "./components/ModeButton.jsx";
import SectionNav from "./components/SectionNav.jsx";
import ContrastTool from "./components/panels/ContrastTool.jsx";
import CustomTool from "./components/panels/CustomTool.jsx";
import FontPanel from "./components/panels/FontPanel.jsx";
import HarmonyTool from "./components/panels/HarmonyTool.jsx";
import ScreenshotTool from "./components/panels/ScreenshotTool.jsx";
import { MOCK_SITES } from "./components/sites/index.js";
import { hexToRgba, nearestColorName, contrastText } from "./lib/color.js";
import { EXPORT_FORMATS, buildExportString } from "./lib/export.js";
import { FONT_BY_NAME, fontStack, nearestWeight, emphasisWeight, googleFontsUrl } from "./lib/fonts.js";
import { buildPalette } from "./lib/harmony.js";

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
    </div>
  );
}
