export default function ModeButton({ Icon, active, onClick, chrome, label }) {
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
