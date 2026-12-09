import { ROLE_INFO } from "../../lib/harmony.js";

// Spread onto any element that carries a palette role. The "Show roles" view
// reads this attribute to outline the element and label it with the role name
// and hex. Avoid putting it on absolutely positioned elements: the view makes
// labeled elements position: relative.
export function role(palette, key) {
  return { "data-role": `${ROLE_INFO[key].label} ${palette[key].hex}` };
}
