import { LayoutTemplate, Palette as PaletteIcon, Type } from "lucide-react";

const SECTIONS = [
  { key: "color", label: "Color Palette", Icon: PaletteIcon },
  { key: "font", label: "Font Selector", Icon: Type },
  { key: "page", label: "Page Builder", Icon: LayoutTemplate },
];

export default function SectionNav({ chrome, activeSection, onSelect, className }) {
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
