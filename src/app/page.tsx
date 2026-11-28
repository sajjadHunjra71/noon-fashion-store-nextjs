import Link from "next/link";
import RunwayRail from "@/components/RunwayRail";
import CategoryFlood from "@/components/CategoryFlood";
import PerfumeFilm from "@/components/PerfumeFilm";
import ProductCard from "@/components/ProductCard";
import { NoonMark } from "@/components/Logo";
import Story from "@/components/Story";
import Lookbook from "@/components/Lookbook";
import { bySlug } from "@/lib/products";

const newIn = ["linen-kurta-shirt", "studio-runner", "noon-03-motia", "structured-blazer"].map((s) => bySlug(s)!);
const words = ["Washed linen", "Hand-stitched in Peshawar", "Small-batch perfume", "Cash on delivery", "Free returns in 14 days", "Cut in Lahore"];

export default function Home() {
  return (
    <>
      <RunwayRail />
      <div className="mq" aria-hidden="true">
        <div className="mq__track">
          {[...words, ...words].map((w, i) => <span key={i}>{w}<i><NoonMark size={22} /></i></span>)}
        </div>
      </div>
      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <h2 className="display" data-split>New <em>this week</em></h2>
            <Link href="/shop" className="link">Shop all</Link>
          </div>
          <div className="grid grid--feature" data-drift>{newIn.map((p) => <div className="rv" key={p.slug}><ProductCard p={p} /></div>)}</div>
        </div>
      </section>
      <CategoryFlood />
      <PerfumeFilm />
      <Lookbook />
      <Story />
    </>
  );
}
