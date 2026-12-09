import { useState } from "react";
import { extractColors } from "../lib/extract.js";

// Screenshot import state lives in the main component (through this hook) so the
// extracted colors survive switching tools while the user applies them.
export default function useColorExtraction() {
  const [colors, setColors] = useState([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [dismissed, setDismissed] = useState([]);
  const [hideNeutrals, setHideNeutrals] = useState(false);

  function handleUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setIsExtracting(true);
    setColors([]);
    setDismissed([]);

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

        setColors(extractColors(data));
        setIsExtracting(false);
      };
      img.onerror = () => setIsExtracting(false);
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  return {
    colors,
    isExtracting,
    dismissed,
    hideNeutrals,
    handleUpload,
    dismiss: (hex) => setDismissed((prev) => (prev.includes(hex) ? prev : [...prev, hex])),
    restore: () => setDismissed([]),
    toggleNeutrals: () => setHideNeutrals((prev) => !prev),
  };
}
