import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "Order, Courier & Visit",
  description:
    "Request live fish stock, check courier charges to your PIN code, or get directions to Midhula Farm Hut in Nooluvally, Chembuchira, Thrissur, Kerala 680684.",
};

export default function AboutPage() {
  return <AboutClient />;
}
