"use client";
import Link from "next/link";
import { formatPKR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { flyToBag } from "@/lib/fly";

export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const add = useCart((s) => s.add);
  const hasAlt = p.images[1] && p.images[1] !== p.images[0];
  const quick = p.sizes?.includes("M") ? "M" : p.sizes?.includes("50 ml") ? "50 ml" : p.sizes?.includes("41") ? "41" : p.sizes?.[0];
  return (
    <div className="pcard" data-flip={p.slug}>
      <Link href={`/product/${p.slug}`} aria-label={`${p.name}, ${p.colour}, ${formatPKR(p.price)}`}>
        <div className="pcard__shot">
          {p.tag && <span className="pcard__tag">{p.tag}</span>}
          <img className={`main ${hasAlt ? "has-alt" : ""}`} src={p.images[0]} alt="" loading={eager ? "eager" : "lazy"} />
          {hasAlt && <img className="alt" src={p.images[1]} alt="" loading="lazy" />}
        </div>
        <div className="pcard__meta">
          <div>{p.name}<small>{p.colour}</small></div>
          <div className="price">{formatPKR(p.price)}</div>
        </div>
      </Link>
      <button className="plus pcard__add" aria-label={`Quick add ${p.name}, ${quick}`} onClick={(e) => {
        add(p.slug, quick);
        flyToBag(e.currentTarget.parentElement?.querySelector(".pcard__shot"), p.images[0]);
      }} />
    </div>
  );
}
