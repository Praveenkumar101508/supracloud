import type { Metadata } from "next";
import { ProductPage } from "@/app/components/ProductPage";
import { getProduct } from "@/lib/products";

const product = getProduct("matchr");

export const metadata: Metadata = {
  title: "Matchr: AI career assistant",
  description: product.summary,
  alternates: { canonical: "/matchr" },
};

export default function Page() {
  return <ProductPage product={product} />;
}
