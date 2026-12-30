import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogueClient } from "@/components/CatalogueClient";

export const metadata: Metadata = {
  title: "Full Catalogue & Prices",
  description:
    "Browse all 142 guppies, swordtails, platies, bettas, zebras, cichlids, crayfish, aquatic plants, live food and moina nets from Midhula Farm Hut with WhatsApp cart ordering.",
};

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="mfh-container py-20 text-center text-sm text-[var(--text-muted)]">
          Loading catalogue…
        </div>
      }
    >
      <CatalogueClient />
    </Suspense>
  );
}
