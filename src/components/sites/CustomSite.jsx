import { BLOCK_COMPONENTS } from "../blocks/index.js";
import { role } from "./roles.js";

// The fifth browser tab: a page assembled from the blocks chosen in the Page Builder.
export default function CustomSite({ palette: c, blocks }) {
  return (
    <div {...role(c, "background")} className="@container" style={{ backgroundColor: c.background.hex, minHeight: "460px" }}>
      {blocks.length === 0 ? (
        <div className="px-6 py-20 text-center" style={{ color: c.text.hex }}>
          <h2 className="text-base font-bold">Your page is empty</h2>
          <p className="text-xs mt-2 opacity-70">Open Page Builder and add a block to get started.</p>
        </div>
      ) : (
        blocks.map((block) => {
          const Block = BLOCK_COMPONENTS[block.type];
          return (
            <div key={block.id} id={`block-${block.id}`}>
              <Block palette={c} block={block} />
            </div>
          );
        })
      )}
    </div>
  );
}
