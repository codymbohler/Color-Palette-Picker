import { Copy, Check } from "lucide-react";

export default function ExportSection({ chrome, formats, text, exportFormat, setExportFormat, copied, onCopy }) {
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
