import { ShoppingBag, Layers, Briefcase, Newspaper } from "lucide-react";
import BlogSite from "./BlogSite.jsx";
import PortfolioSite from "./PortfolioSite.jsx";
import SaasSite from "./SaasSite.jsx";
import ShopSite from "./ShopSite.jsx";

// The mock websites shown in the browser frame. Each takes the active palette.

export const MOCK_SITES = [
  { label: "nova.app", name: "SaaS landing page", Icon: Layers, Component: SaasSite },
  { label: "jrivera.design", name: "Portfolio", Icon: Briefcase, Component: PortfolioSite },
  { label: "fernweg.shop", name: "Online shop", Icon: ShoppingBag, Component: ShopSite },
  { label: "thelongread.co", name: "Editorial blog", Icon: Newspaper, Component: BlogSite },
];
