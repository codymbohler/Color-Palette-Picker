// The block catalog for the Page Builder, plus helpers to create and validate blocks.
//
// A block is a plain object: { id, type, variant, fill, headline, buttonLabel }.
// "fill" is the palette role the block's band is filled with. Variants may set a
// default fill, which is applied when the variant is chosen.

export const FILL_ROLES = ["background", "surface", "primary", "secondary", "accent"];

export const BLOCK_CATEGORIES = ["Navigation", "Hero", "Content", "Commerce", "Action", "Footer"];

export const BLOCK_TYPES = {
  nav: {
    label: "Navigation bar",
    category: "Navigation",
    fill: "surface",
    headline: "Your Brand",
    headlineLabel: "Brand name",
    button: "Get started",
  },
  hero: {
    label: "Hero",
    category: "Hero",
    fill: "background",
    headline: "Plan your week without the chaos",
    headlineLabel: "Headline",
    button: "Start free trial",
    variants: [
      { key: "split", label: "Split", fill: "background" },
      { key: "centered", label: "Centered", fill: "background" },
      { key: "banner", label: "Banner", fill: "primary" },
    ],
  },
  features: {
    label: "Feature cards",
    category: "Content",
    fill: "background",
    headline: "Everything you need",
    headlineLabel: "Headline",
    variants: [
      { key: "cards", label: "Cards" },
      { key: "list", label: "List" },
    ],
  },
  article: {
    label: "Article",
    category: "Content",
    fill: "background",
    headline: "Slow mornings in a small coastal town",
    headlineLabel: "Headline",
    variants: [
      { key: "text", label: "Text" },
      { key: "quote", label: "With pull quote" },
    ],
  },
  stats: {
    label: "Stats row",
    category: "Content",
    fill: "surface",
    headline: "Trusted by teams everywhere",
    headlineLabel: "Headline",
  },
  testimonial: {
    label: "Testimonial",
    category: "Content",
    fill: "surface",
    headline: "This changed how our whole team works.",
    headlineLabel: "Quote",
  },
  pricing: {
    label: "Pricing plans",
    category: "Commerce",
    fill: "background",
    headline: "Simple pricing",
    headlineLabel: "Headline",
  },
  products: {
    label: "Product grid",
    category: "Commerce",
    fill: "background",
    headline: "New this week",
    headlineLabel: "Headline",
  },
  cta: {
    label: "Call to action",
    category: "Action",
    fill: "primary",
    headline: "Ready to get started?",
    headlineLabel: "Headline",
    button: "Get started",
  },
  newsletter: {
    label: "Newsletter signup",
    category: "Action",
    fill: "secondary",
    headline: "Join the list",
    headlineLabel: "Headline",
    button: "Subscribe",
  },
  footer: {
    label: "Footer",
    category: "Footer",
    fill: "surface",
    headline: "Your Brand",
    headlineLabel: "Brand name",
  },
};

// What a brand-new page starts with.
export const STARTER_PAGE = ["nav", "hero", "footer"];

let counter = 0;
function newId() {
  counter += 1;
  return `b${Date.now().toString(36)}${counter}`;
}

export function makeBlock(type) {
  const def = BLOCK_TYPES[type];
  const variant = def.variants ? def.variants[0] : null;
  return {
    id: newId(),
    type,
    variant: variant ? variant.key : null,
    fill: (variant && variant.fill) || def.fill,
    headline: def.headline,
    buttonLabel: def.button || "",
  };
}

export function isValidBlock(block) {
  if (!block || typeof block !== "object") return false;
  const def = BLOCK_TYPES[block.type];
  if (!def || typeof block.id !== "string" || !FILL_ROLES.includes(block.fill)) return false;
  if (typeof block.headline !== "string" || typeof block.buttonLabel !== "string") return false;
  return def.variants ? def.variants.some((v) => v.key === block.variant) : block.variant === null;
}
