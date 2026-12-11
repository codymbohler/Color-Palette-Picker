import ArticleBlock from "./ArticleBlock.jsx";
import CtaBlock from "./CtaBlock.jsx";
import FeaturesBlock from "./FeaturesBlock.jsx";
import FooterBlock from "./FooterBlock.jsx";
import HeroBlock from "./HeroBlock.jsx";
import NavBlock from "./NavBlock.jsx";
import NewsletterBlock from "./NewsletterBlock.jsx";
import PricingBlock from "./PricingBlock.jsx";
import ProductsBlock from "./ProductsBlock.jsx";
import StatsBlock from "./StatsBlock.jsx";
import TestimonialBlock from "./TestimonialBlock.jsx";

// Maps each block type in lib/blocks.js to the component that renders it.
export const BLOCK_COMPONENTS = {
  nav: NavBlock,
  hero: HeroBlock,
  features: FeaturesBlock,
  article: ArticleBlock,
  stats: StatsBlock,
  testimonial: TestimonialBlock,
  pricing: PricingBlock,
  products: ProductsBlock,
  cta: CtaBlock,
  newsletter: NewsletterBlock,
  footer: FooterBlock,
};
