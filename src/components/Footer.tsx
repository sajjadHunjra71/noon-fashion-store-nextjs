import Link from "next/link";
import FooterWord from "./FooterWord";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__grid">
          <div>
            <h4>Noon</h4>
            <p style={{ maxWidth: 340, fontSize: 15, lineHeight: 1.6, color: "rgba(239,234,226,.8)" }}>
              Clothes, shoes and perfume made in Pakistan for long hot days and slow evenings.
            </p>
          </div>
          <div><h4>Shop</h4><ul><li><Link href="/shop/clothes">Clothes</Link></li><li><Link href="/shop/shoes">Shoes</Link></li><li><Link href="/shop/perfumes">Perfumes</Link></li></ul></div>
          <div><h4>Help</h4><ul><li>Delivery in 2 to 4 days</li><li>Free returns in 14 days</li><li>Cash on delivery</li></ul></div>
          <div><h4>Pay with</h4><ul><li>Visa, Mastercard</li><li>Apple Pay, Google Pay</li><li>PayPal, JazzCash, Easypaisa</li></ul></div>
        </div>
        <FooterWord />
        <div className="ftr__note">
          <span>© 2026 Noon. Demo store, no real orders are taken.</span>
          <span>3D shoe: “Materials Variants Shoe” by Shopify, CC BY 4.0, via Khronos.</span>
        </div>
      </div>
    </footer>
  );
}
