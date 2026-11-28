"use client";
import Link from "next/link";
import Image from "next/image";
import { formatPKR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useUI } from "@/lib/ui";
import { flyToBag } from "@/lib/fly";

const SIZES = "(max-width: 860px) 50vw, (max-width: 1100px) 33vw, 25vw";
/** A sensible default for the one-tap add: M, 50 ml, 41, or the only size. */
const quickSize = (p: Product) => p.sizes?.find((s) => s === "M" || s === "50 ml" || s === "41") ?? p.sizes?.[0];

export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const add = useCart((s) => s.add);
  const openQuick = useUI((s) => s.openQuick);
  const hasAlt = !!p.images[1] && p.images[1] !== p.images[0];
  const quick = quickSize(p);
  return (
    <div className="pcard" data-flip={p.slug}>
      <Link href={`/product/${p.slug}`} aria-label={`${p.name}, ${p.colour}, ${formatPKR(p.price)}`}>
        <div className="pcard__shot">
          {p.tag && <span className="pcard__tag">{p.tag}</span>}
          <Image className={`main ${hasAlt ? "has-alt" : ""}`} src={p.images[0]} alt="" fill sizes={SIZES} priority={eager} />
          {hasAlt && <Image className="alt" src={p.images[1]} alt="" fill sizes={SIZES} />}
        </div>
        <div className="pcard__meta">
          <div className="pcard__name">{p.name}<small>{p.colour}</small></div>
          <div className="price">{formatPKR(p.price)}</div>
        </div>
      </Link>
      <button className="pcard__quick" onClick={() => openQuick(p.slug)}>Quick view</button>
      <button className="plus pcard__add" aria-label={`Quick add ${p.name}, ${quick}`} onClick={(e) => {
        add(p.slug, quick);
        flyToBag(e.currentTarget.parentElement?.querySelector(".pcard__shot"), p.images[0]);
      }} />
    </div>
  );
}
