import type { Metadata } from "next";
import { GalleryClient } from "@/components/GalleryClient";
import { FARM_DATA } from "@/data/farmData";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Explore 71 real farm photos of guppies, swordtails, platies, bettas, cichlids, crayfish, aquatic plants and live moina from Midhula Farm Hut, Thrissur.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Photo Gallery | Midhula Farm Hut",
    description:
      "Real daylight photographs of ornamental fish, shrimp, crayfish, plants and live feeds from Nooluvally, Thrissur.",
    url: "/gallery",
    images: [{ url: FARM_DATA.business.ogImagePath, width: 1200, height: 630 }],
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
