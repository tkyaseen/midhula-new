# Midhula Farm Hut — Homepage

Mobile-first bilingual (**English / മലയാളം**) homepage built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** using Midhula Farm Hut's official WhatsApp Business catalogue photos, logo, swimming hero video, and shared WhatsApp price list.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Checks

```bash
npm run lint
npm run build
npm run start
```

## Editing Content (Admin-Panel Ready)

All text (English and Malayalam), fish categories, featured photos, the complete WhatsApp price list, the 4-step Pond-to-Tank journey, Instagram showcase entries, Google Maps link, and WhatsApp number live in one typed file:

- [`src/data/farmData.ts`](src/data/farmData.ts)

### Swapping in Missing Photos Later

- **Farm overview / founder portrait:** replace `/images/catalog/moina-net.webp` in `FARM_DATA.farmStory.primaryImage`.
- **Packing & courier step:** add a step to `FARM_DATA.journey.steps` once oxygen-bag / `"LIVE FISH"` box photos are available.
- **Fry & edible fish photos:** add `featured` items and set `enquiryOnly: false` on the `fry-edible` category.
- **Direct Instagram post URLs:** update `url` on each entry in `FARM_DATA.instagramSection.posts`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Open [vercel.com/new](https://vercel.com/new) and import the `midhula-new` repository.
3. Keep the detected **Next.js** preset and optionally set `NEXT_PUBLIC_SITE_URL` to your final domain (used for canonical URL, Open Graph image, and `LocalBusiness` schema).
4. Click **Deploy**.
