import type { Metadata } from "next";
import { HomeShowcase } from "@/components/HomeShowcase";
import { FARM_DATA, TOTAL_ITEM_COUNT } from "@/data/farmData";

export const metadata: Metadata = {
  title: "Midhula Farm Hut — Ornamental & edible fish farm in Thrissur, Kerala",
  description: `Family-run fish farm in Nooluvally, Chembuchira, Thrissur. Browse ${TOTAL_ITEM_COUNT} guppies, swordtails, platies, bettas, cichlids, crayfish, aquatic plants & live food with WhatsApp ordering and All-India courier.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Midhula Farm Hut — Thrissur, Kerala",
    description: `Living colour bred at our family farm in Nooluvally. Explore ${TOTAL_ITEM_COUNT} varieties with real daylight photos and direct WhatsApp ordering.`,
    url: "/",
    images: [{ url: FARM_DATA.business.ogImagePath, width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return <HomeShowcase />;
}
