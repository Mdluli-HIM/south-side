import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SouthSideProductDetail from "@/components/south-side/south-side-product-detail";
import {
  getProductBySlug,
  shopProducts,
} from "@/components/south-side/south-side-shop-data";

type ProductPageProps = {
  params: Promise<{
    code: string;
  }>;
};

export function generateStaticParams() {
  return shopProducts.map((product) => ({
    code: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { code } = await params;
  const product = getProductBySlug(code);

  if (!product) {
    return {
      title: "Product — Xibelani",
    };
  }

  return {
    title: `${product.code} — Xibelani`,
    description: `View ${product.name} by Xibelani. Order via Instagram using item code ${product.code}.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { code } = await params;
  const product = getProductBySlug(code);

  if (!product) {
    notFound();
  }

  return <SouthSideProductDetail product={product} />;
}
