import SwatchRow from "../SwatchRow.jsx";
import { ROLE_ORDER } from "../../lib/harmony.js";

export default function CustomTool({ chrome, palette, onChange }) {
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
