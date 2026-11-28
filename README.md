<p align="center"><img src="public/icon.svg" width="72" alt="Noon logo"></p>

<h1 align="center">Noon</h1>
<p align="center"><b>A premium online store for clothes, shoes and perfume, with editorial motion built on real e-commerce UX research.</b></p>
<p align="center"><a href="https://noon-fashion-store-nextjs.vercel.app"><b>Live demo</b></a></p>

<p align="center"><img src="docs/runway.gif" alt="The runway rail: drag and the line of looks walks forward while the product rail scrolls in sync" width="900"></p>

Noon is a personal fashion label from Pakistan. The name is the hour when the sun stands straight above you, and the logo is the Arabic letter ن. I designed and built the whole storefront end to end: brand, art direction, imagery pipeline, motion design and front-end engineering.

## Highlights

| | |
|---|---|
| **Runway rail.** Six looks stand in a line that recedes into soft haze. Drag, swipe, use the arrow keys or the buttons and the line walks forward one look, while the "In this look" rail scrolls in sync and the look number rolls over. Scrolling away pushes the line further back. | <img src="docs/home.jpg" alt="Home page hero"> |
| **Category flood.** Clothes, Shoes and Perfumes each flood the screen in their own colour from the point you tap. A giant word drifts behind the product as you scroll and crossfades when you switch. | <img src="docs/categories.jpg" alt="Category switch"> |
| **Perfume scroll film.** The scene starts in near-black and warms to amber as you scroll. The bottle turns and settles, a glint crosses the glass and the top, heart and base notes rise one by one. | <img src="docs/perfume.jpg" alt="Perfume scroll film"> |
| **Real 3D shoe.** Turn the Studio Runner and switch colourways instantly (glTF `KHR_materials_variants`), lit in code so nothing loads from a CDN. | <img src="docs/shoe-3d.jpg" alt="3D shoe viewer"> |
| **Product pages.** Thumbnails on desktop, a swipe gallery on phones, size chips with a clear error state, "Complete the look", and a thumbnail that flies into the bag. | <img src="docs/product.jpg" alt="Product page"> |
| **Bag and checkout.** Persistent bag, free-delivery progress, Pakistani cities and phone format, and Card (Stripe), Apple Pay, Google Pay, PayPal, JazzCash, Easypaisa and cash on delivery. Payments are mocked for the demo. | <img src="docs/checkout.jpg" alt="Checkout"> |

<p align="center"><img src="docs/phone.jpg" width="300" alt="Noon on a phone"></p>

## Motion, with restraint

- Headings rise line by line from behind a mask. Product grids stagger by column and alternate columns drift slightly while scrolling.
- The ن in "The name" is drawn stroke by stroke as you scroll in. The footer wordmark rises letter by letter.
- The header hides on scroll down and returns on scroll up.
- No auto-rotating carousels and no scroll-jacking on product lists or checkout (Baymard, NN/g). The runway listens only to sideways swipes, so page scroll is never trapped.
- Prices, forms and checkout stay still and fast. Every effect, including smooth scrolling, switches off when the visitor prefers reduced motion.

## Design system

Ivory studio ground that matches the product photography, ink type and one warm "noon sun" accent used sparingly. Bodoni Moda for display, Inter for UI, all colours as CSS tokens with AA contrast for text.

## Stack

Next.js 15 (App Router, every page statically generated) · TypeScript · Tailwind CSS 4 · GSAP 3 (ScrollTrigger, SplitText, Flip) · Lenis · Zustand · three.js with React Three Fiber and drei.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Credits

- Product, model and campaign imagery was generated for this project and cut out with a background-removal pipeline.
- 3D shoe: "Materials Variants Shoe" by Shopify, CC BY 4.0, from the Khronos glTF Sample Assets.
- The ن mark is drawn from the Amiri typeface (SIL Open Font License).
