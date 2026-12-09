import { Clock } from "lucide-react";
import { contrastText } from "../../lib/color.js";
import { role } from "./roles.js";

const POSTS = [
  ["Food", "What a Lisbon market taught me about patience", "5 min"],
  ["Culture", "Why small libraries still matter", "7 min"],
  ["Design", "The quiet case for fewer fonts", "4 min"],
];

const TOPICS = ["All", "Travel", "Food", "Culture", "Design"];

export default function BlogSite({ palette: c }) {
  const onPrimary = contrastText(c.primary.hex);
  const onAccent = contrastText(c.accent.hex);
  const thumbColors = [c.primary.hex, c.secondary.hex, c.accent.hex];

  return (
    <div {...role(c, "background")} className="@container" style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: c.surface.hex }}>
        <span className="font-bold text-sm" style={{ color: c.text.hex }}>The Long Read</span>
        <div className="hidden @md:flex items-center gap-5 text-xs" style={{ color: c.text.hex, opacity: 0.7 }}>
          <span>Essays</span>
          <span>Interviews</span>
          <span>About</span>
        </div>
      </div>

      {/* Topics */}
      <div className="flex flex-wrap gap-2 px-6 @md:px-10 pt-6">
        {TOPICS.map((topic, i) => (
          <span
            key={topic}
            {...(i === 0 ? role(c, "primary") : {})}
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={i === 0 ? { backgroundColor: c.primary.hex, color: onPrimary } : { backgroundColor: c.surface.hex, color: c.text.hex }}
          >
            {topic}
          </span>
        ))}
      </div>

      {/* Featured article */}
      <div className="px-6 @md:px-10 py-6">
        <div
          {...role(c, "secondary")}
          className="h-36 rounded-2xl p-3 flex items-start"
          style={{ background: `linear-gradient(135deg, ${c.secondary.hex}, ${c.primary.hex})` }}
        >
          <span
            {...role(c, "accent")}
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: c.accent.hex, color: onAccent }}
          >
            Travel
          </span>
        </div>
        <h1 {...role(c, "text")} className="text-lg @md:text-2xl font-bold mt-4 max-w-md" style={{ color: c.text.hex }}>
          Slow mornings in a small coastal town
        </h1>
        <div className="flex items-center gap-2 mt-3 text-xs" style={{ color: c.text.hex, opacity: 0.65 }}>
          <span className="w-6 h-6 rounded-full" style={{ backgroundColor: c.accent.hex }} />
          By Elena Cho
          <Clock size={12} />
          6 minute read
        </div>
        <p className="text-xs @md:text-sm mt-4 max-w-lg" style={{ color: c.text.hex, opacity: 0.8 }}>
          The harbor wakes before the town does. By seven, the bakery has a line out the door and the fishing boats are
          already coming home with the morning's catch.
        </p>
        <div className="flex gap-4 my-5 max-w-lg">
          <div {...role(c, "accent")} className="w-1.5 rounded-full self-stretch flex-shrink-0" style={{ backgroundColor: c.accent.hex }} />
          <p className="text-sm @md:text-base font-semibold" style={{ color: c.primary.hex }}>
            Nothing here is in a hurry, and somehow everything gets done.
          </p>
        </div>
        <p className="text-xs @md:text-sm max-w-lg" style={{ color: c.text.hex, opacity: 0.8 }}>
          I came for a weekend and stayed for a week, mostly because no one could tell me what time the ferry actually left.
        </p>
      </div>

      {/* More articles */}
      <div className="px-6 @md:px-10 pb-8">
        <h2 className="text-sm font-bold mb-3" style={{ color: c.text.hex }}>More to read</h2>
        <div className="space-y-3">
          {POSTS.map(([tag, title, time], i) => (
            <div key={title} {...role(c, "surface")} className="flex items-center gap-3 rounded-xl p-3" style={{ backgroundColor: c.surface.hex }}>
              <div className="w-14 h-14 rounded-lg flex-shrink-0" style={{ backgroundColor: thumbColors[i % 3] }} />
              <div className="min-w-0">
                <span className="text-xs font-semibold" style={{ color: c.primary.hex }}>{tag}</span>
                <div className="text-xs @md:text-sm font-semibold" style={{ color: c.text.hex }}>{title}</div>
                <span className="text-xs font-semibold" style={{ color: c.secondary.hex }}>{time} read</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscribe */}
      <div {...role(c, "primary")} className="px-6 @md:px-10 py-8 text-center" style={{ backgroundColor: c.primary.hex, color: onPrimary }}>
        <h2 className="text-base font-bold">One good essay, every Sunday</h2>
        <p className="text-xs mt-1 opacity-80">No ads. Unsubscribe whenever.</p>
        <div className="flex gap-2 max-w-xs mx-auto mt-4">
          <div className="flex-1 rounded-full px-3 py-2 text-xs text-left" style={{ backgroundColor: c.background.hex, color: c.text.hex }}>
            you@example.com
          </div>
          <button className="text-xs font-semibold px-4 py-2 rounded-full" style={{ backgroundColor: c.accent.hex, color: onAccent }}>
            Subscribe
          </button>
        </div>
      </div>

      <div {...role(c, "surface")} className="flex items-center justify-between px-6 py-4 text-xs" style={{ backgroundColor: c.surface.hex, color: c.text.hex }}>
        <span className="font-bold">The Long Read</span>
        <span style={{ opacity: 0.6 }}>Written slowly since 2019</span>
      </div>
    </div>
  );
}
