import type { Metadata } from "next";
import { CatalogueClient } from "@/components/CatalogueClient";
import { FARM_DATA, TOTAL_ITEM_COUNT, type CategoryId } from "@/data/farmData";
import type { PriceBand } from "@/lib/cartUtils";

export const metadata: Metadata = {
  title: "Full Catalogue & Prices",
  description: `Browse all ${TOTAL_ITEM_COUNT} guppies, swordtails, platies, bettas, zebras, cichlids, crayfish, aquatic plants, live food and moina nets from Midhula Farm Hut with WhatsApp bag ordering.`,
  alternates: { canonical: "/catalogue" },
  openGraph: {
    title: "Full Catalogue & Prices | Midhula Farm Hut",
    description: `Search ${TOTAL_ITEM_COUNT} farm varieties by colour, fish type, price band or Malayalam keywords and send one combined order on WhatsApp.`,
    url: "/catalogue",
    images: [{ url: FARM_DATA.business.ogImagePath, width: 1200, height: 630 }],
  },
};

const VALID_BANDS: PriceBand[] = ["all", "under100", "101-250", "over250"];

type CatalogueSearchParams = Promise<{
  cat?: string | string[];
  band?: string | string[];
  q?: string | string[];
  catalog?: string | string[];
}>;

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: CatalogueSearchParams;
}) {
  const resolved = await searchParams;
  const rawCat = firstParam(resolved.cat) as CategoryId;
  const initialCat: CategoryId | "all" = FARM_DATA.categories.some(
    (c) => c.id === rawCat
  )
    ? rawCat
    : "all";

  const rawBand = firstParam(resolved.band) as PriceBand;
  const initialBand: PriceBand = VALID_BANDS.includes(rawBand)
    ? rawBand
    : "all";

  const initialQuery = firstParam(resolved.q);
  const initialCatalogOnly = firstParam(resolved.catalog) === "1";

  return (
    <CatalogueClient
      key={`${initialCat}:${initialBand}:${initialQuery}:${initialCatalogOnly}`}
      initialCat={initialCat}
      initialBand={initialBand}
      initialQuery={initialQuery}
      initialCatalogOnly={initialCatalogOnly}
    />
  );
}
