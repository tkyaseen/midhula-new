# Midhula Farm Hut — Multi-Page Storefront

Flipkart-inspired, mobile-first bilingual (**English / മലയാളം**) multi-page storefront built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Lucide React** using Midhula Farm Hut's official WhatsApp Business catalogue photos, logo, swimming hero video, and shared WhatsApp price list.

## Routes

- **`/`** — Short scrolling showcase (swimming betta hero, category quick rail, infinite marquee ticker, smooth horizontal *Farm jar favourites* carousel, animated-border Official WhatsApp Vendor Catalogue banner, 3 page gateway cards, compact Instagram strip).
- **`/catalogue`** — Full searchable **142-item** catalogue from both the official WhatsApp Business export and shared price sheet, with Malayalam/English/price/spelling keyword search, sort, filters (`With photos`, `Vendor catalogue`, `Priced only`), Quick View modal, and bulk **Add to Cart**.
- **`/gallery`** — **71 clean real farm photos** with category filters and a keyboard-navigable lightbox modal (`←`, `→`, `Esc`) + Add to Cart.
- **`/journey`** — Scroll-driven **Pond to Tank** timeline across the 4 stages supported by real farm photos.
- **`/about`** — Family story, Nooluvally origin, feed/net photos, WhatsApp, Instagram, YouTube, and Google Maps link.

## Key Features

- **Bulk Cart → One WhatsApp Order:** Add multiple fish, plants, food, or unpriced items across any page, adjust quantities, optionally add Name & City/PIN code, and send everything together in one formatted WhatsApp message.
- **Logo-Strict Dark Mode + Light Mode:** Zero-FOUC persistence defaulting to the MFH circular logo theme (`#0a090a` / `#222222` perforated carbon disc / `#f2f0f1` silver / `#ab1076` magenta / `#0f8f11` green / `#111e9a` cobalt).
- **Flipkart-Style Animated Mega-Dropdown & Live Search:** Hover/click spring dropdown menus with real thumbnails + instant navbar search suggestions.
- **Single Admin-Ready Data Source:** [`src/data/farmData.ts`](src/data/farmData.ts).

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
```
