"use client";
import type { Product } from "@/lib/products";

export default function SizePicker({ p, size, onPick, warn }: { p: Product; size?: string; onPick: (s: string) => void; warn: boolean }) {
  if (!p.sizes) return null;
  const isPerfume = p.category === "perfumes";
  return (
    <>
      <div className="row-label"><b>{isPerfume ? "Bottle" : "Size"}</b>{!isPerfume && <span>Fits true to size</span>}</div>
      <div className="sizes" role="radiogroup" aria-label={isPerfume ? "Bottle size" : "Size"}>
        {p.sizes.map((s) => (
          <button key={s} type="button" className="size" role="radio" aria-checked={size === s} onClick={() => onPick(s)}>{s}</button>
        ))}
      </div>
      <div className="size-msg" aria-live="polite">{warn ? `Please choose a ${isPerfume ? "bottle" : "size"} first.` : ""}</div>
    </>
  );
}
