import type { Metadata, Viewport } from "next";
import {
  Baloo_Chettan_2,
  Noto_Sans,
  Noto_Sans_Malayalam,
} from "next/font/google";
import { FARM_DATA } from "@/data/farmData";
import "./globals.css";

const balooChettan2 = Baloo_Chettan_2({
  subsets: ["latin", "malayalam"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo-chettan-2",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoSansMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-malayalam",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  FARM_DATA.business.siteUrl;

export const viewport: Viewport = {
  themeColor: "#0b0a0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Midhula Farm Hut — Ornamental & edible fish farm in Thrissur, Kerala",
  description:
    "Family-run fish farm in Nooluvally, Chembuchira, Thrissur. Browse all 140+ guppies, swordtails, platies, bettas, cichlids, crayfish, aquatic plants, live food and prices with WhatsApp ordering across India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: FARM_DATA.business.name,
    title: "Midhula Farm Hut — Thrissur, Kerala",
    description:
      "Find your need and feel the reality. Guppies, swordtails, bettas, cichlids, plants, fish food and edible fish from Nooluvally, Chembuchira.",
    images: [
      {
        url: FARM_DATA.business.ogImagePath,
        width: 1200,
        height: 630,
        alt: "Midhula Farm Hut — Ornamental & edible fish farm in Thrissur, Kerala",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Midhula Farm Hut — Thrissur, Kerala",
    description:
      "Family-run ornamental & edible fish farm in Chembuchira, Thrissur. Order on WhatsApp (+91 81291 20437).",
    images: [FARM_DATA.business.ogImagePath],
  },
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('mfh-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: FARM_DATA.business.name,
    description:
      "Family-run ornamental and edible fish farm in Nooluvally, Chembuchira, Thrissur, Kerala. Guppies, swordtails, platies, bettas, cichlids, fry, aquatic plants, fish food and edible fish with courier delivery across India.",
    slogan: FARM_DATA.business.tagline.en,
    url: siteUrl,
    image: `${siteUrl}${FARM_DATA.business.ogImagePath}`,
    logo: `${siteUrl}${FARM_DATA.business.logoPngPath}`,
    telephone: "+918129120437",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nooluvally, Mupliyam-Chembuchira Road, Chembuchira",
      addressLocality: "Thrissur",
      addressRegion: "Kerala",
      postalCode: "680684",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    hasMap: FARM_DATA.business.mapsUrl,
    sameAs: [FARM_DATA.business.instagramUrl, FARM_DATA.business.youtubeUrl],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${balooChettan2.variable} ${notoSans.variable} ${notoSansMalayalam.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
