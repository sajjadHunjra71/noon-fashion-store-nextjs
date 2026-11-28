"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPKR } from "@/lib/products";
import { useTotals, FREE_SHIP } from "./CartDrawer";

// Real providers shown as placeholders. No payment link is connected yet: placing an order is mocked.
const METHODS = [
  { id: "card", label: "Credit or debit card", note: "Secure checkout by Stripe", marks: ["VISA", "Mastercard", "Stripe"] },
  { id: "apple", label: "Apple Pay", note: "Pay with Face ID or Touch ID", marks: ["Apple Pay"] },
  { id: "google", label: "Google Pay", note: "Pay with a saved Google card", marks: ["G Pay"] },
  { id: "paypal", label: "PayPal", note: "You will be sent to PayPal to approve", marks: ["PayPal"] },
  { id: "jazzcash", label: "JazzCash", note: "Mobile wallet, approve on your phone", marks: ["JazzCash"] },
  { id: "easypaisa", label: "Easypaisa", note: "Mobile wallet, approve on your phone", marks: ["easypaisa"] },
  { id: "cod", label: "Cash on delivery", note: "Pay the rider in cash, Rs 100 fee", marks: ["COD"] },
];
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Sialkot", "Quetta", "Other"];
type Form = { email: string; phone: string; name: string; address: string; city: string; postal: string };

export default function Checkout() {
  const { rows, subtotal } = useTotals();
  const clear = useCart((s) => s.clear);
  const [mounted, setMounted] = useState(false);
  const [f, setF] = useState<Form>({ email: "", phone: "", name: "", address: "", city: "Lahore", postal: "" });
  const [ship, setShip] = useState("standard");
  const [pay, setPay] = useState("card");
  const [errs, setErrs] = useState<Partial<Record<keyof Form, string>>>({});
  const [state, setState] = useState<"form" | "paying" | "done">("form");
  const [order, setOrder] = useState("");
  useEffect(() => setMounted(true), []);

  const shipping = ship === "express" ? 650 : subtotal >= FREE_SHIP ? 0 : 350;
  const fee = pay === "cod" ? 100 : 0;
  const total = subtotal + shipping + fee;
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setF({ ...f, [k]: e.target.value }); setErrs({ ...errs, [k]: undefined }); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof errs = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Enter a valid email.";
    if (f.phone.replace(/\D/g, "").length < 10) er.phone = "Enter a phone number, e.g. 0300 1234567.";
    if (!f.name.trim()) er.name = "Enter your full name.";
    if (!f.address.trim()) er.address = "Enter your street address.";
    setErrs(er);
    if (Object.keys(er).length) { document.querySelector<HTMLInputElement>(`[name=${Object.keys(er)[0]}]`)?.focus(); return; }
    setState("paying");
    setTimeout(() => { setOrder("NN-" + Math.floor(100000 + Math.random() * 899999)); clear(); setState("done"); scrollTo(0, 0); }, 1400);
  };

  if (!mounted) return <div className="wrap" style={{ minHeight: "70vh" }} />;
  if (state === "done") return (
    <div className="wrap done">
      <div className="check"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
      <h1 className="display">Thank you, <em>{f.name.split(" ")[0]}.</em></h1>
      <p style={{ color: "var(--mute)", lineHeight: 1.6 }}>Order {order} is confirmed. This is a demo store, so no payment was taken and nothing will be shipped.</p>
      <Link href="/" className="btn" style={{ marginTop: 32 }}>Back to the store</Link>
    </div>
  );
  if (rows.length === 0) return (
    <div className="wrap done">
      <h1 className="display">Your bag is <em>empty.</em></h1>
      <Link href="/shop" className="btn">Shop the collection</Link>
    </div>
  );
  const field = (k: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, full = false) => (
    <label className={`field ${full ? "full" : ""}`}>
      {label}
      <input name={k} value={f[k]} onChange={set(k)} aria-invalid={!!errs[k]} {...props} />
      {errs[k] && <span className="err">{errs[k]}</span>}
    </label>
  );
  return (
    <form className="wrap co" onSubmit={submit} noValidate>
      <div>
        <h1 className="display">Checkout</h1>
        <fieldset className="fs"><legend>Contact</legend>
          <div className="fields">
            {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email" })}
            {field("phone", "Phone", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "03xx xxxxxxx" })}
          </div>
        </fieldset>
        <fieldset className="fs"><legend>Delivery address</legend>
          <div className="fields">
            {field("name", "Full name", { autoComplete: "name" }, true)}
            {field("address", "Street address", { autoComplete: "street-address" }, true)}
            <label className="field">City
              <select name="city" value={f.city} onChange={set("city")}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            {field("postal", "Postal code (optional)", { autoComplete: "postal-code", inputMode: "numeric" })}
          </div>
        </fieldset>
        <fieldset className="fs"><legend>Delivery</legend>
          <div className="opts">
            <label className="opt"><input type="radio" name="ship" checked={ship === "standard"} onChange={() => setShip("standard")} /><span>Standard<small>2 to 4 working days</small></span><span className="price">{subtotal >= FREE_SHIP ? "Free" : formatPKR(350)}</span></label>
            <label className="opt"><input type="radio" name="ship" checked={ship === "express"} onChange={() => setShip("express")} /><span>Express<small>Next day in Lahore, Karachi and Islamabad</small></span><span className="price">{formatPKR(650)}</span></label>
          </div>
        </fieldset>
        <fieldset className="fs"><legend>Payment</legend>
          <div className="opts">
            {METHODS.map((m) => (
              <label className="opt" key={m.id}>
                <input type="radio" name="pay" checked={pay === m.id} onChange={() => setPay(m.id)} />
                <span>{m.label}<small>{m.note}</small></span>
                <span className="pm">{m.marks.map((x) => <i key={x}>{x}</i>)}</span>
              </label>
            ))}
          </div>
          <div className="mocknote" role="note">
            <span aria-hidden="true">ⓘ</span>
            <span>Demo checkout. Payment providers are placeholders and no payment link is connected yet, so no money is taken and no card details are asked for.</span>
          </div>
        </fieldset>
      </div>
      <aside className="co__sum" aria-label="Order summary">
        <span className="eyebrow">Order summary</span>
        <div style={{ margin: "8px 0 16px" }}>
          {rows.map((r) => (
            <div className="line" key={r.slug + r.size} style={{ gridTemplateColumns: "64px 1fr auto" }}>
              <div className="line__img"><img src={r.p.images[0]} alt="" /></div>
              <div><h4>{r.p.name}</h4><small>{r.size ?? r.p.colour} · Qty {r.qty}</small></div>
              <span className="price" style={{ fontSize: 14 }}>{formatPKR(r.p.price * r.qty)}</span>
            </div>
          ))}
        </div>
        <div className="sumrow"><span>Subtotal</span><span className="price">{formatPKR(subtotal)}</span></div>
        <div className="sumrow"><span>Delivery</span><span className="price">{shipping ? formatPKR(shipping) : "Free"}</span></div>
        {fee > 0 && <div className="sumrow"><span>Cash on delivery fee</span><span className="price">{formatPKR(fee)}</span></div>}
        <div className="sumrow total"><span>Total</span><span className="price">{formatPKR(total)}</span></div>
        <button className="btn wide" type="submit" disabled={state === "paying"} style={{ marginTop: 20 }}>
          {state === "paying" ? "Processing…" : pay === "cod" ? "Place order" : `Pay ${formatPKR(total)}`}
        </button>
        <p style={{ fontSize: 12, color: "var(--mute)", marginTop: 12, textAlign: "center" }}>Free returns within 14 days.</p>
      </aside>
    </form>
  );
}
