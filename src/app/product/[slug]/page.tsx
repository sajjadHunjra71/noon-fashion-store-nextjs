import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import ProductView from "@/components/ProductView";
import ProductCard from "@/components/ProductCard";
import { products, bySlug, looks } from "@/lib/products";

export const dynamicParams = false;
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const look = p.look !== undefined ? looks[p.look] : undefined;
  const pair = look?.pieces.filter((s) => s !== p.slug).map((s) => bySlug(s)!) ?? [];
  const more = products.filter((x) => x.category === p.category && x.slug !== p.slug && !pair.includes(x)).slice(0, 4 - pair.length);
  return (
    <>
      <ProductView p={p} />
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec__head">
            <h2 className="display" style={{ fontSize: "clamp(36px,4vw,60px)" }}>{look ? <>Complete <em>the look</em></> : <>You may <em>also like</em></>}</h2>
            <Link className="link" href={`/shop/${p.category}`}>See all</Link>
          </div>
          <div className="grid">{[...pair, ...more].map((x) => <ProductCard key={x.slug} p={x} />)}</div>
        </div>
      </section>
    </>
  );
}
