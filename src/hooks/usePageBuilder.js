import { useEffect, useRef, useState } from "react";
import { STARTER_PAGE, isValidBlock, makeBlock } from "../lib/blocks.js";

const STORAGE_KEY = "design-suite:custom-page";

function loadBlocks() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved.filter(isValidBlock);
  } catch {
    // Storage unavailable or the saved value is corrupt: start from the starter page.
  }
  return STARTER_PAGE.map(makeBlock);
}

// State for the Page Builder. It lives in the main component (through this hook)
// so the custom page survives switching tools, and it is saved to local storage
// so it survives a refresh.
export default function usePageBuilder() {
  const [blocks, setBlocks] = useState(loadBlocks);
  const [selectedId, setSelectedId] = useState(null);
  const pendingScroll = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blocks));
    } catch {
      // Storage unavailable: the page simply won't persist.
    }
  }, [blocks]);

  // After a block is added, selected or moved, bring it into view in the preview.
  useEffect(() => {
    if (!pendingScroll.current) return;
    const el = document.getElementById(`block-${pendingScroll.current}`);
    pendingScroll.current = null;
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [blocks, selectedId]);

  function addBlock(type) {
    const block = makeBlock(type);
    setBlocks((prev) => [...prev, block]);
    setSelectedId(block.id);
    pendingScroll.current = block.id;
  }

  function removeBlock(id) {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
    setSelectedId((prev) => (prev === id ? null : prev));
  }

  function moveBlock(id, offset) {
    const from = blocks.findIndex((b) => b.id === id);
    const to = from + offset;
    if (from < 0 || to < 0 || to >= blocks.length) return;
    setBlocks((prev) => {
      const next = [...prev];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
    setSelectedId(id);
    pendingScroll.current = id;
  }

  function updateBlock(id, changes) {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...changes } : b)));
  }

  function selectBlock(id) {
    if (id !== selectedId) pendingScroll.current = id;
    setSelectedId(id);
  }

  function resetPage() {
    setBlocks(STARTER_PAGE.map(makeBlock));
    setSelectedId(null);
  }

  return { blocks, selectedId, addBlock, removeBlock, moveBlock, updateBlock, selectBlock, resetPage };
}
