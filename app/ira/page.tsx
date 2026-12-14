import type { Metadata } from "next";
import { ProductPage } from "@/app/components/ProductPage";
import { getProduct } from "@/lib/products";

const product = getProduct("ira");

export const metadata: Metadata = {
  title: "IRA: a private AI assistant",
  description: product.summary,
  alternates: { canonical: "/ira" },
};

export default function Page() {
  return <ProductPage product={product} />;
}
