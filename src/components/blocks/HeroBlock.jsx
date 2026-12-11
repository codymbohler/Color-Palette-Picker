import { bandTheme, tag } from "./shared.js";

export default function HeroBlock({ palette: c, block }) {
  const t = bandTheme(c, block.fill);
  const centered = block.variant !== "split";
  const banner = block.variant === "banner";

  const copy = (
    <div className={centered ? "max-w-md mx-auto text-center" : ""}>
      <span
        {...tag(c, t.markRole)}
        className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
        style={{ backgroundColor: t.mark, color: t.onMark }}
      >
        New this season
      </span>
      <h1
        {...tag(c, t.textRole)}
        className={`font-bold ${banner ? "text-2xl @md:text-4xl" : "text-xl @md:text-3xl"}`}
      >
        {block.headline}
      </h1>
      <p className="text-xs @md:text-sm mt-3 opacity-75">
        A short supporting line that explains what you do and who it is for.
      </p>
      <div className={`flex flex-wrap gap-3 mt-6 ${centered ? "justify-center" : ""}`}>
        <button
          {...tag(c, t.buttonRole)}
          className="text-xs font-semibold px-5 py-2.5 rounded-full"
          style={{ backgroundColor: t.buttonBg, color: t.buttonText }}
        >
          {block.buttonLabel}
        </button>
        <button className="text-xs font-semibold px-5 py-2.5 rounded-full" style={{ border: `2px solid ${t.text}` }}>
          Learn more
        </button>
      </div>
    </div>
  );

  return (
    <div
      {...tag(c, block.fill)}
      className={`px-6 @md:px-10 ${banner ? "py-16" : "py-12"}`}
      style={{ backgroundColor: t.bg, color: t.text }}
    >
      {block.variant === "split" ? (
        <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-8 items-center">
          {copy}
          <div className="rounded-3xl p-5 flex flex-col justify-between gap-6" style={{ background: `linear-gradient(135deg, ${t.mark}, ${c.secondary.hex})` }}>
            <div className="flex gap-2">
              <span className="w-10 h-10 rounded-full" style={{ backgroundColor: t.card }} />
              <span className="w-10 h-10 rounded-full" style={{ backgroundColor: c.primary.hex }} />
            </div>
            <div {...tag(c, t.cardRole)} className="rounded-xl p-3" style={{ backgroundColor: t.card, color: t.cardText }}>
              <div className="text-xs font-semibold">Weekly overview</div>
              <div className="h-2 rounded-full mt-2" style={{ backgroundColor: `${c.secondary.hex}40` }}>
                <div className="h-2 rounded-full" style={{ width: "64%", backgroundColor: c.primary.hex }} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        copy
      )}
    </div>
  );
}
