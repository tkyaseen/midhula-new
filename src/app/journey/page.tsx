import type { Metadata } from "next";
import { JourneyClient } from "@/components/JourneyClient";

export const metadata: Metadata = {
  title: "Pond to Tank Journey",
  description:
    "Follow how ornamental fish are raised outdoors in Nooluvally, checked by hand, scooped in fine-mesh nets and settled into planted water at Midhula Farm Hut.",
};

export default function JourneyPage() {
  return <JourneyClient />;
}
