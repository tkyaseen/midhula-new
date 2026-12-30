import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About & Visit",
  description:
    "The family story behind Midhula Farm Hut in Nooluvally, Mupliyam-Chembuchira Road, Chembuchira, Thrissur, Kerala 680684. WhatsApp, Instagram and Google Maps directions.",
};

export default function AboutPage() {
  return <AboutClient />;
}
