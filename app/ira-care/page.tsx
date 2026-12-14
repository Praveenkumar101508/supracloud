import type { Metadata } from "next";
import { ProductPage } from "@/app/components/ProductPage";
import { getProduct } from "@/lib/products";

const product = getProduct("ira-care");

export const metadata: Metadata = {
  title: "IRA CARE: a companion for older people",
  description: product.summary,
  alternates: { canonical: "/ira-care" },
};

export default function Page() {
  return <ProductPage product={product} />;
}
