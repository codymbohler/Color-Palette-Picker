import { nearestColorName } from "./color.js";

// Frequency binning: snap each pixel to a coarser color grid so near-identical
// colors (anti-aliasing, JPEG noise) count together. Then walk the buckets from
// most to least common and skip any whose color is almost the same as one
// already kept, so the list holds distinct colors rather than ten shades of the
// page background.
//
// data is the flat RGBA array from canvas getImageData.
export function extractColors(data, { maxColors = 14, bucketSize = 24, minDistance = 32 } = {}) {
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

  const kept = [];
  const ranked = Array.from(buckets.values()).sort((x, y) => y.count - x.count);
  for (const bucket of ranked) {
    const color = {
      r: Math.round(bucket.r / bucket.count),
      g: Math.round(bucket.g / bucket.count),
      b: Math.round(bucket.b / bucket.count),
    };
    const isDuplicate = kept.some(
      (k) => (k.r - color.r) ** 2 + (k.g - color.g) ** 2 + (k.b - color.b) ** 2 < minDistance ** 2
    );
    if (isDuplicate) continue;
    kept.push(color);
    if (kept.length === maxColors) break;
  }

  return kept.map(({ r, g, b }) => {
    const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
    return { hex, name: nearestColorName(hex) };
  });
}
