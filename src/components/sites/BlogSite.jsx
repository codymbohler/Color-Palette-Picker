import { contrastText } from "../../lib/color.js";

export default function BlogSite({ palette: c }) {
  const posts = [
    ["Food", "What a Lisbon market taught me about patience"],
    ["Culture", "Why small libraries still matter"],
  ];
  return (
    <div style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div className="flex items-center px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>The Long Read</span>
      </div>
      <div className="px-6 sm:px-10 py-8">
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{ backgroundColor: c.accent.hex, color: contrastText(c.accent.hex) }}
        >
          Travel
        </span>
        <h1 className="text-lg sm:text-xl font-bold mt-3 max-w-sm" style={{ color: c.text.hex }}>
          Slow mornings in a small coastal town
        </h1>
        <p className="text-xs mt-2" style={{ color: c.text.hex, opacity: 0.6 }}>By Elena Cho, 6 minute read</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-6 sm:px-10 pb-10">
        {posts.map(([tag, title]) => (
          <div key={title} className="rounded-xl p-4" style={{ backgroundColor: c.surface.hex }}>
            <span className="text-xs font-semibold" style={{ color: c.primary.hex }}>{tag}</span>
            <div className="text-xs sm:text-sm mt-1 font-semibold" style={{ color: c.text.hex }}>{title}</div>
            <span className="text-xs mt-2 inline-block font-semibold" style={{ color: c.secondary.hex }}>
              Read more
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
