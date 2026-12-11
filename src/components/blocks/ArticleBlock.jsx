import { bandTheme, tag } from "./shared.js";

export default function ArticleBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  return (
    <div {...tag(c, block.fill)} className="px-6 @md:px-10 py-10" style={{ backgroundColor: t.bg, color: t.text }}>
      <div className="max-w-lg">
        <span
          {...tag(c, t.markRole)}
          className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3"
          style={{ backgroundColor: t.mark, color: t.onMark }}
        >
          Travel
        </span>
        <h2 {...tag(c, t.textRole)} className="text-lg @md:text-2xl font-bold">{block.headline}</h2>
        <div className="flex items-center gap-2 mt-3 text-xs opacity-70">
          <span className="w-6 h-6 rounded-full" style={{ backgroundColor: t.mark }} />
          By Elena Cho, 6 minute read
        </div>
        <p className="text-xs @md:text-sm mt-4 opacity-85">
          The harbor wakes before the town does. By seven, the bakery has a line out the door and the fishing boats are
          already coming home with the morning's catch.
        </p>
        {block.variant === "quote" && (
          <div className="flex gap-4 my-5">
            <div {...tag(c, t.markRole)} className="w-1.5 rounded-full self-stretch flex-shrink-0" style={{ backgroundColor: t.mark }} />
            <p className="text-sm @md:text-base font-semibold">Nothing here is in a hurry, and somehow everything gets done.</p>
          </div>
        )}
        <p className="text-xs @md:text-sm mt-4 opacity-85">
          I came for a weekend and stayed for a week, mostly because no one could tell me what time the ferry actually left.
        </p>
      </div>
    </div>
  );
}
