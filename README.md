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
| **3D product cards.** Every product is cut out of its photo so it can turn in perspective as its card scrolls up the screen, with a light sheen sliding across it and a floor shadow that stretches with the turn. On desktop it also leans toward the pointer. Quick view lets you pick a size and add to bag without leaving the page. | <img src="docs/cards.jpg" alt="3D product cards"> |
| **Category flood.** Clothes, Shoes and Perfumes each flood the screen in their own colour from the point you tap, and each has its own layout: a layered trench for clothes, a live 3D shoe on a dark stage, and a numbered fragrance index. | <img src="docs/categories.jpg" alt="Category switch with the live 3D shoe"> |
| **The six looks.** A pinned sideways walk through the season. Each look unclips and settles as it reaches the centre, and hotspots on the photo open the two pieces it is made of. On phones it becomes a native swipe. | <img src="docs/lookbook.jpg" alt="The six looks with a product hotspot open"> |
| **Perfume scroll film.** The scene starts in near-black and warms to amber as you scroll. The bottle turns and settles, a glint crosses the glass and the top, heart and base notes rise one by one. | <img src="docs/perfume.jpg" alt="Perfume scroll film"> |
| **Real 3D shoe.** Turn the Studio Runner and switch colourways instantly (glTF `KHR_materials_variants`), lit in code so nothing loads from a CDN. | <img src="docs/shoe-3d.jpg" alt="3D shoe viewer"> |
| **Product pages.** A crossfading gallery with hover zoom on desktop and a tap-to-zoom view on phones, size chips with a clear error state, quantity, a sticky buy panel, an added-to-bag toast, "Complete the look", and a thumbnail that flies into the bag. | <img src="docs/product.jpg" alt="Product page"> |
| **Menus and search.** A mega menu per category with a feature image and three picks, a full-screen phone menu, and instant search (press <kbd>/</kbd>) across names, colours and perfume notes. | <img src="docs/mega.jpg" alt="Mega menu"><br><img src="docs/search.jpg" alt="Search overlay"> |
| **Bag and checkout.** Persistent bag with lines that fold away on remove, free-delivery progress, Pakistani cities and phone format, and Card (Stripe), Apple Pay, Google Pay, PayPal, JazzCash, Easypaisa and cash on delivery. The checkout is a demo: it never takes payment and says so plainly at the end. | <img src="docs/checkout.jpg" alt="Checkout"> |

<p align="center"><img src="docs/phone.jpg" width="300" alt="Noon on a phone"></p>

## Motion, with restraint

- Headings rise line by line from behind a mask. Product grids stagger by column and alternate columns drift slightly while scrolling.
- The ن in "The name" is drawn stroke by stroke as you scroll in. The footer wordmark rises letter by letter.
- The header sits clear over the hero, hides on scroll down and returns on scroll up.
- Every scroll timeline runs inside a GSAP context that is reverted on unmount, with lighter timelines on phones via `gsap.matchMedia`. Heavy 3D only loads when it is about to be seen, and falls back to a photo without WebGL.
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
