import type { Metadata, Viewport } from "next";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SmoothScroll from "@/components/SmoothScroll";
import Reveal from "@/components/Reveal";
import QuickView from "@/components/QuickView";
import SearchOverlay from "@/components/SearchOverlay";
import Toast from "@/components/Toast";

export const metadata: Metadata = {
  title: { default: "Noon | Clothes, shoes and perfume", template: "%s | Noon" },
  description: "Noon is a Pakistani label for linen, leather and fragrance, made for long hot days and slow evenings.",
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#efeae2", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <Reveal />
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
        <QuickView />
        <SearchOverlay />
        <Toast />
      </body>
    </html>
  );
}
