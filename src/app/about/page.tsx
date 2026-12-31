import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";
import { FARM_DATA } from "@/data/farmData";

export const metadata: Metadata = {
  title: "Order, Courier & Visit",
  description:
    "Check ordering and delivery info, send a quick WhatsApp quote enquiry, call the farm directly, or get directions to Midhula Farm Hut in Nooluvally, Chembuchira, Thrissur.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Order, Courier & Visit | Midhula Farm Hut",
    description:
      "Direct phone and WhatsApp contact, delivery policy summary, farm story and directions to Nooluvally, Chembuchira, Thrissur 680684.",
    url: "/about",
    images: [{ url: FARM_DATA.business.ogImagePath, width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
