"use client";
import Image from "next/image";
import { useEffect } from "react";
import { useUI } from "@/lib/ui";
import { useCart } from "@/lib/cart";

/** Small "added to bag" confirmation with a shortcut to the bag. */
export default function Toast() {
  const t = useUI((s) => s.toast);
  const dismiss = useUI((s) => s.dismiss);
  const setOpen = useCart((s) => s.setOpen);
  useEffect(() => {
    if (!t) return;
    const id = window.setTimeout(dismiss, 3600);
    return () => window.clearTimeout(id);
  }, [t, dismiss]);
  return (
    <div className="toast-wrap" aria-live="polite">
      {t && (
        <div className="toast" key={t.id} role="status">
          <span className="toast__img"><Image src={t.img} alt="" width={44} height={55} /></span>
          <span className="toast__txt"><b>Added to bag</b><small>{t.name}{t.detail ? ` · ${t.detail}` : ""}</small></span>
          <button className="link" onClick={() => { dismiss(); setOpen(true); }}>View bag</button>
        </div>
      )}
    </div>
  );
}
