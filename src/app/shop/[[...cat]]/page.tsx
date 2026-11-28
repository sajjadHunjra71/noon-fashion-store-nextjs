import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ShopGrid from "@/components/ShopGrid";
import { categoryMeta, type Category } from "@/lib/products";

const cats = ["clothes", "shoes", "perfumes"];
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ cat: [] }, ...cats.map((c) => ({ cat: [c] }))];
}
export async function generateMetadata({ params }: { params: Promise<{ cat?: string[] }> }): Promise<Metadata> {
  const c = (await params).cat?.[0] as Category | undefined;
  return { title: c ? categoryMeta[c].label : "Shop all" };
}
export default async function Shop({ params }: { params: Promise<{ cat?: string[] }> }) {
  const c = (await params).cat?.[0];
  if (c && !cats.includes(c)) notFound();
  return <ShopGrid initial={(c as Category) ?? "all"} />;
}
