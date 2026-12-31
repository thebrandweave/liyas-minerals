import type { Metadata } from "next";
import ProductsPageClient from "@/components/ProductsPageClient";

export const metadata: Metadata = {
  title: "Mineral Water | Liyas Minerals",
  description:
    "Explore Liyas Minerals — pure mineral water, Natural Ginger, MintLime, and Natural Lime.",
};

export default function ProductsPage() {
  return <ProductsPageClient slug="mineral-water" />;
}
