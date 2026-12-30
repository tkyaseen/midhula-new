import type { Metadata } from "next";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Explore 71 real farm photos of guppies, swordtails, platies, bettas, cichlids, crayfish, aquatic plants and live moina from Midhula Farm Hut, Thrissur.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
