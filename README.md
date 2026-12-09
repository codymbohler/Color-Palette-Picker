<img width="1918" height="1003" alt="Screenshot 2026-12-09 001329" src="https://github.com/user-attachments/assets/d9f6de83-5dfd-4a1f-bfd2-51c56f7714a1" />

# Color Palette Picker

An experimental project, and a fun way to mess around with colors and text in
a live setting. Build a color palette by hand, pick fonts, and see both applied
to a live mock site instantly — then fine-tune, check accessibility, and export
to code.

## What it does

The left panel switches between **Color Palette** and **Font Selector**, and
the right panel changes to match.

- **Direct color editing** — six roles (Background, Surface, Text, Primary,
  Secondary, Accent), each a click away from the native color picker. Every
  change updates the mock preview immediately.
- **Font Selector** — two roles (Heading and Body), each with its own font,
  weight, and letter spacing. Choose from a curated list of Google Fonts
  grouped by category (Sans, Serif, Display, Mono), or search the whole list.
- **Live mock preview** — four mock site templates (SaaS landing page,
  portfolio, shop, blog) rendered inside a browser-style frame, so you can
  see your colors and fonts in context rather than as isolated swatches.
- **Palette mode** — the app's own UI can wear the palette and the selected
  fonts too, not just the preview.
- **Harmony Generator** — an optional starting point. Pick a harmony type
  (Monochromatic, Analogous, Complementary, Split-Complementary, Triadic)
  and a base hue to fill in all six roles at once, then keep editing freely.
- **Screenshot Import** — upload an image and pull its most common colors
  out as hex codes via client-side color quantization.
- **Contrast Checker** — WCAG contrast ratios for the role pairings used
  across the mock site.
- **Code Export** — copy the current palette as CSS variables, a Tailwind
  config snippet, or JSON. The Font Selector has its own export: a Google
  Fonts link, CSS variables, or a Tailwind snippet.

## Run the application

### 1. Install Node.js

This project requires Node.js, which includes npm.

Download and install it from:
https://nodejs.org

### 2. Download the latest release & unzip

The current version is Color Palette Picker v1.2.0

### 3. Open a terminal & navigate to the app's folder

In the terminal navigate to the root folder using the cd command

```bash
cd Downloads\Color-Palette-Picker-1.2.0\Color-Palette-Picker-1.2.0
```

### 4. Install the required packages

```bash
npm install
```

### 5. Start the application

```bash
npm run dev
```

### 6. Open the local URL link in your browser.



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
- [Google Fonts](https://fonts.google.com/) for the Font Selector

Fonts load from Google Fonts, so the Font Selector needs an internet
connection to preview them.

The main component lives in `src/ColorPalettePicker.jsx`.
