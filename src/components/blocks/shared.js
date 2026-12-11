import { contrastText } from "../../lib/color.js";
import { role } from "../sites/roles.js";

const COLORED_FILLS = ["primary", "secondary", "accent"];

// Everything a block needs to color itself, derived from the role its band is
// filled with. Text on a colored band uses black or white for contrast; cards sit
// on the opposite neutral so they stand out from the band; the highlight role
// (badges, icons) is Accent, or Primary when the band is already Accent; and
// buttons are Primary, inverted when the band itself is Primary.
export function bandTheme(c, fill) {
  const colored = COLORED_FILLS.includes(fill);
  const bg = c[fill].hex;
  const text = colored ? contrastText(bg) : c.text.hex;
  const cardRole = fill === "surface" ? "background" : "surface";
  const markRole = fill === "accent" ? "primary" : "accent";
  const invertButton = fill === "primary";
  return {
    fill,
    colored,
    bg,
    text,
    cardRole,
    card: c[cardRole].hex,
    cardText: c.text.hex,
    markRole,
    mark: c[markRole].hex,
    onMark: contrastText(c[markRole].hex),
    buttonRole: invertButton ? null : "primary",
    buttonBg: invertButton ? text : c.primary.hex,
    buttonText: invertButton ? bg : contrastText(c.primary.hex),
    // The Text role is only visible on neutral bands; on colored bands the text is a contrast color.
    textRole: colored ? null : "text",
  };
}

// Props that tag an element with a role for the "Show roles" view (or nothing).
export function tag(c, roleKey) {
  return roleKey ? role(c, roleKey) : {};
}
