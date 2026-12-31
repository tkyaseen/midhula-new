import type { Metadata } from "next";
import { JourneyClient } from "@/components/JourneyClient";
import { FARM_DATA } from "@/data/farmData";

export const metadata: Metadata = {
  title: "Pond to Tank Journey",
  description:
    "Follow how ornamental fish are raised outdoors in Nooluvally, checked by hand, scooped in fine-mesh nets and settled into planted water at Midhula Farm Hut.",
  alternates: { canonical: "/journey" },
  openGraph: {
    title: "Pond to Tank Journey | Midhula Farm Hut",
    description:
      "See how our fish are raised in Thrissur daylight, inspected in hand, netted gently and prepared for home tanks.",
    url: "/journey",
    images: [{ url: FARM_DATA.business.ogImagePath, width: 1200, height: 630 }],
  },
};

export default function JourneyPage() {
  return <JourneyClient />;
}
