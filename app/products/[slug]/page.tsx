import type { Metadata } from "next";
import { getProductBySlug, PRODUCT_DETAILS } from "@/data/siteData";
import ProductsPageClient from "@/components/ProductsPageClient";

interface ProductSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCT_DETAILS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return {
    title: `${product.name} | Liyas Minerals`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductSlugPageProps) {
  const { slug } = await params;
  return <ProductsPageClient slug={slug} />;
}
