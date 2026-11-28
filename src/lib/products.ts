export type Category = "clothes" | "shoes" | "perfumes";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number; // PKR
  tag?: string;
  colour: string;
  images: string[]; // first = main, second = hover
  sizes?: string[];
  look?: number; // runway look it belongs to (0-5)
  notes?: { top: string; heart: string; base: string };
  model?: boolean; // has a 3D viewer
  description: string;
};

const clothesSizes = ["XS", "S", "M", "L", "XL"];
const shoeSizes = ["39", "40", "41", "42", "43", "44"];

const c = (i: number) => `/media/clothes/c${i}.webp`;
const s = (i: number) => `/media/shoes/s${i}.webp`;
const p = (i: number) => `/media/perfumes/p${i}.webp`;
const l = (i: number) => `/media/looks/l${i}.webp`;

export const products: Product[] = [
  { slug: "linen-kurta-shirt", name: "Linen Kurta Shirt", category: "clothes", price: 8900, colour: "Ivory", images: [c(1), l(1)], sizes: clothesSizes, look: 0, tag: "New", description: "Oversized kurta-shirt in washed Pakistani linen with a hidden placket and side vents." },
  { slug: "wide-trouser-charcoal", name: "Wide Trouser", category: "clothes", price: 7400, colour: "Charcoal", images: [c(2), l(1)], sizes: clothesSizes, look: 0, description: "High-rise wide trouser in a fluid wool blend that falls straight to the shoe." },
  { slug: "long-trench", name: "Long Trench", category: "clothes", price: 24900, colour: "Sand", images: [c(3), l(2)], sizes: clothesSizes, look: 1, tag: "Signature", description: "Double-breasted trench in water-resistant cotton gabardine, cut long and relaxed." },
  { slug: "silk-slip-dress", name: "Silk Slip Dress", category: "clothes", price: 16500, colour: "Black", images: [c(4), l(2)], sizes: clothesSizes, look: 1, description: "Bias-cut slip dress in heavy sand-washed silk with fine adjustable straps." },
  { slug: "olive-bomber", name: "Bomber Jacket", category: "clothes", price: 18900, colour: "Olive", images: [c(5), l(3)], sizes: clothesSizes, look: 2, description: "Clean bomber in brushed twill with a ribbed collar and two-way zip." },
  { slug: "pleated-trouser-cream", name: "Pleated Trouser", category: "clothes", price: 8200, colour: "Cream", images: [c(6), l(3)], sizes: clothesSizes, look: 2, description: "Double-pleated trouser with a soft taper and a pressed front crease." },
  { slug: "structured-blazer", name: "Structured Blazer", category: "clothes", price: 21500, colour: "Ink", images: [c(7), l(4)], sizes: clothesSizes, look: 3, tag: "New", description: "Sharp-shouldered single-button blazer, half-lined for warm evenings." },
  { slug: "wide-leg-trouser-black", name: "Wide-Leg Trouser", category: "clothes", price: 9800, colour: "Black", images: [c(8), l(4)], sizes: clothesSizes, look: 3, description: "Matching wide-leg trouser with a flat front and a long, clean line." },
  { slug: "camel-overshirt", name: "Overshirt", category: "clothes", price: 12900, colour: "Camel", images: [c(9), l(5)], sizes: clothesSizes, look: 4, description: "Heavy brushed-cotton overshirt with patch pockets, worn open or closed." },
  { slug: "fine-knit", name: "Fine Knit", category: "clothes", price: 9400, colour: "Black", images: [c(10), l(5)], sizes: clothesSizes, look: 4, description: "Lightweight merino crew knit that layers under everything." },
  { slug: "pleated-maxi", name: "Pleated Maxi Dress", category: "clothes", price: 19800, colour: "Off-white", images: [c(11), l(6)], sizes: clothesSizes, look: 5, tag: "Signature", description: "Sunray-pleated maxi dress that moves with every step." },
  { slug: "leather-belt", name: "Thin Leather Belt", category: "clothes", price: 4200, colour: "Brown", images: [c(12), l(6)], sizes: ["S", "M", "L"], look: 5, description: "Vegetable-tanned leather belt with a brushed brass buckle." },

  { slug: "court-sneaker-ivory", name: "Court Sneaker", category: "shoes", price: 14900, colour: "Ivory", images: [s(1), `/media/shoes/s1b.webp`], sizes: shoeSizes, tag: "New", description: "Low-top leather sneaker on a stitched rubber cupsole." },
  { slug: "chelsea-boot", name: "Chelsea Boot", category: "shoes", price: 22900, colour: "Dark brown", images: [s(2), `/media/shoes/s2b.webp`], sizes: shoeSizes, description: "Suede Chelsea boot with elastic gussets and a stacked heel." },
  { slug: "penny-loafer", name: "Penny Loafer", category: "shoes", price: 17900, colour: "Black", images: [s(3), `/media/shoes/s3b.webp`], sizes: shoeSizes, description: "Polished calf loafer with a hand-sewn moc toe." },
  { slug: "peshawari-sandal", name: "Peshawari Sandal", category: "shoes", price: 9900, colour: "Tan", images: [s(4), `/media/shoes/s4b.webp`], sizes: shoeSizes, tag: "Handmade", description: "Traditional Peshawari chappal, reworked with a cushioned modern sole." },
  { slug: "knit-runner", name: "Knit Runner", category: "shoes", price: 12900, colour: "Sand", images: [s(5), `/media/shoes/s5b.webp`], sizes: shoeSizes, description: "Breathable knit upper on a light foam sole for long city days." },
  { slug: "studio-runner", name: "Studio Runner", category: "shoes", price: 15900, colour: "Midnight", images: ["/media/shoes/s7.webp", "/media/shoes/s7.webp"], sizes: shoeSizes, tag: "3D view", model: true, description: "Our running shoe in three colourways. Turn it in 3D and switch colours before you choose." },
  { slug: "mule-slide", name: "Leather Mule", category: "shoes", price: 11500, colour: "Cream", images: [s(6), `/media/shoes/s6b.webp`], sizes: shoeSizes, description: "Soft-backed leather mule that slips on in one move." },

  { slug: "noon-01-zenith", name: "No. 01 Zenith", category: "perfumes", price: 13900, colour: "Eau de parfum", images: [p(1), `/media/perfumes/p1b.webp`], sizes: ["50 ml", "100 ml"], tag: "Bestseller", notes: { top: "Bergamot, cardamom", heart: "Neroli, white tea", base: "Musk, cedar" }, description: "Bright midday light on white stone. Clean, warm and close to the skin." },
  { slug: "noon-02-oud-dusk", name: "No. 02 Oud Dusk", category: "perfumes", price: 17900, colour: "Eau de parfum", images: [p(2), `/media/perfumes/p2b.webp`], sizes: ["50 ml", "100 ml"], notes: { top: "Saffron, pink pepper", heart: "Rose, oud", base: "Amber, leather" }, description: "Smoked oud and rose for the hour after sunset." },
  { slug: "noon-03-motia", name: "No. 03 Motia", category: "perfumes", price: 12900, colour: "Eau de parfum", images: [p(3), `/media/perfumes/p3b.webp`], sizes: ["50 ml", "100 ml"], tag: "New", notes: { top: "Green mandarin", heart: "Motia jasmine, tuberose", base: "Sandalwood" }, description: "Fresh motia garlands, the scent of summer weddings." },
  { slug: "noon-04-vetiver", name: "No. 04 Khus", category: "perfumes", price: 12900, colour: "Eau de parfum", images: [p(4), `/media/perfumes/p4b.webp`], sizes: ["50 ml", "100 ml"], notes: { top: "Lime, ginger", heart: "Khus vetiver", base: "Oakmoss, tonka" }, description: "Cool khus and wet earth after the first monsoon rain." },
];

export const looks = [
  { n: 1, title: "Linen, unhurried", pieces: ["linen-kurta-shirt", "wide-trouser-charcoal"] },
  { n: 2, title: "The long coat", pieces: ["long-trench", "silk-slip-dress"] },
  { n: 3, title: "Olive weekend", pieces: ["olive-bomber", "pleated-trouser-cream"] },
  { n: 4, title: "All black", pieces: ["structured-blazer", "wide-leg-trouser-black"] },
  { n: 5, title: "Camel layers", pieces: ["camel-overshirt", "fine-knit"] },
  { n: 6, title: "Pleats at dusk", pieces: ["pleated-maxi", "leather-belt"] },
];

export const bySlug = (slug: string) => products.find((x) => x.slug === slug);
export const byCategory = (c: Category) => products.filter((x) => x.category === c);
export const formatPKR = (n: number) => "Rs " + n.toLocaleString("en-PK");

export const categoryMeta: Record<Category, { label: string; word: string; tone: string; ink: string; blurb: string; hero: string }> = {
  clothes: { label: "Clothes", word: "WEAR", tone: "#d9cbb6", ink: "#1b1712", blurb: "Linen, wool and silk cut for heat, travel and long evenings.", hero: "/media/clothes/c3-cut.webp" },
  shoes: { label: "Shoes", word: "WALK", tone: "#c3c6b8", ink: "#151a14", blurb: "Leather made by hand in Peshawar and Sialkot, built to be worn every day.", hero: "/media/shoes/s2-cut.webp" },
  perfumes: { label: "Perfumes", word: "SCENT", tone: "#d8b8a6", ink: "#20120c", blurb: "Four fragrances made in small batches, from bright noon to late dusk.", hero: "/media/perfumes/p2-cut.webp" },
};

/** Background-free cut-out of the main photo (made with rembg), used by the 3D product cards. */
export const cutOf = (p: Product) => `/media/cut/${p.images[0].split("/").pop()}`;
