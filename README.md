# Color Palette Picker

A tool for designers and developers to build color palettes by hand and see
them applied to a live mock site instantly — then fine-tune, check
accessibility, and export to code.

## What it does

- **Direct color editing** — six roles (Background, Surface, Text, Primary,
  Secondary, Accent), each a click away from the native color picker. Every
  change updates the mock preview immediately.
- **Live mock preview** — four mock site templates (SaaS landing page,
  portfolio, shop, blog) rendered inside a browser-style frame, so you can
  see a palette in context rather than as isolated swatches.
- **Palette mode** — the app's own UI can wear the palette too, not just the
  preview.
- **Harmony Generator** — an optional starting point. Pick a harmony type
  (Monochromatic, Analogous, Complementary, Split-Complementary, Triadic)
  and a base hue to fill in all six roles at once, then keep editing freely.
- **Screenshot Import** — upload an image and pull its most common colors
  out as hex codes via client-side color quantization.
- **Contrast Checker** — WCAG contrast ratios for the role pairings used
  across the mock site.
- **Code Export** — copy the current palette as CSS variables, a Tailwind
  config snippet, or JSON.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production files are written to `dist/`.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) for icons

The main component lives in `src/ColorPalettePicker.jsx`.
