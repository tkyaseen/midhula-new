export type Lang = "en" | "ml";
export type ThemeMode = "dark" | "light";

export type CategoryId =
  | "guppies"
  | "swordtails"
  | "platies"
  | "zebra"
  | "betta"
  | "cichlids-angel"
  | "shrimp-crayfish"
  | "plants"
  | "food-nets"
  | "fry-edible";

export interface LocalizedText {
  en: string;
  ml: string;
}

export interface FishItem {
  id: string;
  name: string;
  category: CategoryId;
  /** Exact price from Midhula's WhatsApp price list or catalog; undefined if neither listed a price */
  price?: string;
  /** Real photo from Midhula's official WhatsApp Business catalog (excluded third-party watermarks) */
  image?: string;
  objectPosition?: string;
  alt?: LocalizedText;
  /** True if present in the official WhatsApp Business catalog export (items.json) */
  inVendorCatalog?: boolean;
  /** Search keywords: English, alternate/WhatsApp spellings, colours, fin types, Malayalam & Manglish */
  keywords: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  summary: LocalizedText;
  accent: "magenta" | "green" | "cobalt";
  keywords: string[];
}

export interface JourneyStep {
  id: string;
  stepNumber: string;
  title: LocalizedText;
  body: LocalizedText;
  image: string;
  alt: LocalizedText;
  caption: LocalizedText;
  objectPosition?: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: LocalizedText;
  caption: LocalizedText;
  url: string;
  objectPosition?: string;
}

export const FARM_DATA = {
  business: {
    name: "Midhula Farm Hut",
    shortName: "MFH",
    tagline: {
      en: "Find your need and feel the reality",
      ml: "നിങ്ങളുടെ ആവശ്യം കണ്ടെത്തൂ, യാഥാർത്ഥ്യം അറിയൂ",
    },
    whatsappNumber: "918129120437",
    whatsappDisplay: "+91 81291 20437",
    secondaryPhone: "+91 86064 28768",
    instagramHandle: "@midhula_farm_hut",
    instagramUrl: "https://www.instagram.com/midhula_farm_hut/",
    youtubeUrl: "https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ",
    youtubeShortsUrl: "https://www.youtube.com/@midhulafarmhutshorts4050",
    originPostUrl: "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1",
    facebookUrl: "https://www.facebook.com/people/Midhula-Farm-Hut/100064083908669/",
    googleReviewsUrl: "https://g.page/midhula-farm-hut",
    justdialUrl: "https://www.justdial.com/Thrissur/Midhula-Farm-Hut-Chembuchira/9999PX487-X487-230225083927-R6F7_BZDET",
    mapsUrl: "https://maps.app.goo.gl/p2U7QPN2D6KcnkoA9",
    verifiedStats: [
      {
        id: "google",
        platform: "Google Reviews",
        value: "4.7 / 5",
        meta: "120 reviews",
        url: "https://g.page/midhula-farm-hut",
      },
      {
        id: "justdial",
        platform: "Justdial",
        value: "4.6 / 5",
        meta: "121 ratings",
        url: "https://www.justdial.com/Thrissur/Midhula-Farm-Hut-Chembuchira/9999PX487-X487-230225083927-R6F7_BZDET",
      },
      {
        id: "youtube",
        platform: "YouTube",
        value: "91.6K+",
        meta: "729 videos",
        url: "https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ",
      },
      {
        id: "instagram",
        platform: "Instagram",
        value: "28.6K+",
        meta: "1,555 posts",
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
    ],
    youtubeGuides: [
      {
        id: "yt-green-zebra",
        title: { en: "Green zebra breeding guide", ml: "ഗ്രീൻ സീബ്ര ബ്രീഡിംഗ്" },
        tag: "Breeding · Malayalam",
        views: "235K+ views",
        image: "/images/catalog/parrot-green-vailtail-zebra.webp",
        url: "https://www.youtube.com/watch?v=QX29cm7MyLs",
      },
      {
        id: "yt-moina",
        title: { en: "Moina culture using papaya leaf", ml: "പപ്പായ ഇല കൊണ്ട് മൊയ്ന കൾച്ചർ" },
        tag: "Live feed",
        views: "185K+ views",
        image: "/images/catalog/moina.webp",
        url: "https://www.youtube.com/watch?v=NDsRFq-HTw4",
      },
      {
        id: "yt-artemia",
        title: { en: "Peqon artemia capsule hatching", ml: "ആർട്ടീമിയ ക്യാപ്സൂൾ ഹാച്ചിംഗ്" },
        tag: "Hatching guide",
        views: "136K+ views",
        image: "/images/catalog/moina-net.webp",
        url: "https://www.youtube.com/watch?v=gBHRU-Lm16I",
      },
      {
        id: "yt-flakes",
        title: { en: "Artemia & spirulina flakes guide", ml: "ആർട്ടീമിയ & സ്പിരുലിന തീറ്റ" },
        tag: "Fish food",
        views: "Official guide",
        image: "/images/catalog/flakes-food.webp",
        url: "https://www.youtube.com/watch?v=fe6TWzJuCHg",
      },
      {
        id: "yt-guppy-buy",
        title: { en: "Guppy buying guide", ml: "ഗപ്പി വാങ്ങുമ്പോൾ ശ്രദ്ധിക്കേണ്ടവ" },
        tag: "Care · Malayalam",
        views: "Official guide",
        image: "/images/catalog/afr.webp",
        url: "https://www.youtube.com/watch?v=Kv2Ib_ttIMc",
      },
      {
        id: "yt-showcase",
        title: { en: "Multi-species farm showcase", ml: "ഫാം ഷോകേസ് വീഡിയോ" },
        tag: "Farm tour",
        views: "Official guide",
        image: "/images/catalog/polar-blue.webp",
        url: "https://www.youtube.com/watch?v=6mtpcGiUBJE",
      },
    ],
    addressLines: [
      "Nooluvally, Mupliyam-Chembuchira Road",
      "Chembuchira, Thrissur, Kerala 680684",
    ],
    addressSingleLine:
      "Nooluvally, Mupliyam-Chembuchira Road, Chembuchira, Thrissur, Kerala 680684",
    addressMl: [
      "നൂലുവള്ളി, മുപ്ലിയം-ചെമ്പൂച്ചിറ റോഡ്",
      "ചെമ്പൂച്ചിറ, തൃശ്ശൂർ, കേരളം 680684",
    ],
    siteUrl: "https://midhula-new.vercel.app",
    logoPath: "/images/brand/logo-mark.webp",
    logoPngPath: "/images/brand/logo-transparent.png",
    ogImagePath: "/images/brand/og-image.jpg",
    heroVideoPath: "/video/hero-betta.mp4",
    heroPosterPath: "/images/hero/hero-betta-poster.webp",
  },

  nav: {
    fish: { en: "All fish", ml: "മീനുകൾ" },
    catalog: { en: "Catalogue", ml: "കാറ്റലോഗ്" },
    journey: { en: "Pond to tank", ml: "യാത്ര" },
    farm: { en: "The farm", ml: "ഫാം" },
    instagram: { en: "Instagram", ml: "ഇൻസ്റ്റാഗ്രാം" },
    visit: { en: "Visit", ml: "വിലാസം" },
    whatsapp: { en: "WhatsApp", ml: "വാട്സാപ്പ്" },
    search: { en: "Search", ml: "തിരയുക" },
    darkMode: { en: "Dark mode", ml: "ഡാർക്ക് മോഡ്" },
    lightMode: { en: "Light mode", ml: "ലൈറ്റ് മോഡ്" },
    menuOpen: { en: "Open menu", ml: "മെനു തുറക്കുക" },
    menuClose: { en: "Close menu", ml: "മെനു അടയ്ക്കുക" },
  },

  hero: {
    headline: {
      en: "Freshwater fish bred in Thrissur, Kerala",
      ml: "തൃശ്ശൂരിൽ വളർത്തിയ ശുദ്ധജല മത്സ്യങ്ങൾ",
    },
    subline: {
      en: "Family-run ornamental and edible fish farm in Nooluvally, Chembuchira — with courier delivery across India.",
      ml: "നൂലുവള്ളി, ചെമ്പൂച്ചിറയിലെ കുടുംബ സംരംഭമായ അലങ്കാര-ഭക്ഷ്യ മത്സ്യ ഫാം. ഇന്ത്യയിലുടനീളം കൊറിയർ സൗകര്യം.",
    },
    primaryCta: { en: "Order on WhatsApp", ml: "വാട്സാപ്പിൽ ഓർഡർ ചെയ്യൂ" },
    secondaryCta: { en: "Search all fish & prices", ml: "എല്ലാ മീനുകളും വിലയും കാണൂ" },
    posterAlt: {
      en: "Red and violet betta fish swimming with rising bubbles at Midhula Farm Hut",
      ml: "മിഥുല ഫാം ഹട്ടിലെ ചുവപ്പും വയലറ്റും നിറമുള്ള ബെറ്റ മത്സ്യം",
    },
    defaultWhatsappMessage:
      "Hi Midhula Farm Hut, I saw your homepage and would like to ask about available fish.",
    catalogWhatsappMessage:
      "Hi Midhula Farm Hut, I clicked your vendor catalogue on your website and would like to check current stock and order on WhatsApp.",
  },

  vendorCatalog: {
    heading: {
      en: "Official WhatsApp vendor catalogue",
      ml: "ഔദ്യോഗിക വാട്സാപ്പ് വെണ്ടർ കാറ്റലോഗ്",
    },
    subline: {
      en: "From Midhula Farm Hut’s WhatsApp Business selection. Tap to ask about current availability directly on WhatsApp.",
      ml: "മിഥുല ഫാം ഹട്ടിന്റെ വാട്സാപ്പ് ബിസിനസ് ശേഖരത്തിൽ നിന്നുള്ള ഇനങ്ങൾ. ഇന്നത്തെ ലഭ്യത അറിയാൻ വാട്സാപ്പിൽ ചോദിക്കൂ.",
    },
    cardLabel: {
      en: "WhatsApp Business Catalogue",
      ml: "വാട്സാപ്പ് ബിസിനസ് കാറ്റലോഗ്",
    },
    cta: {
      en: "Ask about the catalogue",
      ml: "കാറ്റലോഗിനെക്കുറിച്ച് ചോദിക്കൂ",
    },
    metaEntries: {
      en: "Tap to check current availability on WhatsApp",
      ml: "ഇന്നത്തെ ലഭ്യത വാട്സാപ്പിൽ ചോദിക്കൂ",
    },
    previewItems: [
      { id: "p-afr", name: "AFR guppy", image: "/images/catalog/afr.webp" },
      { id: "p-metal", name: "Metal red", image: "/images/catalog/metal-red.webp" },
      { id: "p-violet", name: "Violet king cobra", image: "/images/catalog/vilot-king-kobra.webp" },
      { id: "p-betta", name: "Blue fancy betta", image: "/images/catalog/beeta.webp" },
      { id: "p-terror", name: "Green terror", image: "/images/catalog/green-terror.webp" },
      { id: "p-sword", name: "Lyretail swordtail", image: "/images/catalog/pineapple-short-body-layertail-swordtail.webp" },
      { id: "p-cray", name: "Valentine pink crayfish", image: "/images/catalog/pink-cray-fish.webp" },
      { id: "p-net", name: "Moina nets", image: "/images/catalog/moina-net.webp" },
    ],
  },

  fishSection: {
    heading: {
      en: "All fish, plants, food and prices",
      ml: "എല്ലാ മീനുകളും ചെടികളും തീറ്റയും വിലകളും",
    },
    intro: {
      en: "Every variety from Midhula Farm Hut’s official WhatsApp catalogue and price list. Search by name, colour, fin type or Malayalam term.",
      ml: "വാട്സാപ്പ് കാറ്റലോഗിലെയും വിലപ്പട്ടികയിലെയും എല്ലാ ഇനങ്ങളും. പേര്, നിറം, അല്ലെങ്കിൽ മലയാളം വാക്കുകൾ ഉപയോഗിച്ച് തിരയാം.",
    },
    searchPlaceholder: {
      en: "Search fish, colour, plant, ₹150…",
      ml: "ഗപ്പി, ബെറ്റ, കോയി, ചെടി… തിരയൂ",
    },
    allLabel: { en: "All", ml: "എല്ലാം" },
    photosOnlyLabel: { en: "With photos", ml: "ചിത്രമുള്ളവ" },
    catalogOnlyLabel: { en: "Vendor catalogue", ml: "കാറ്റലോഗ്" },
    clearSearch: { en: "Clear", ml: "നീക്കം ചെയ്യൂ" },
    askLabel: { en: "Ask on WhatsApp", ml: "വാട്സാപ്പിൽ ചോദിക്കൂ" },
    askPriceText: { en: "Ask price", ml: "വില ചോദിക്കൂ" },
    vendorBadge: { en: "Catalogue", ml: "കാറ്റലോഗ്" },
    showingLabel: { en: "Showing", ml: "കാണിക്കുന്നത്" },
    itemsLabel: { en: "items", ml: "ഇനങ്ങൾ" },
    noResultsTitle: {
      en: "No matching variety found",
      ml: "ചേരുന്ന ഇനങ്ങൾ കണ്ടെത്തിയില്ല",
    },
    noResultsBody: {
      en: "Try a shorter word (like red, koi, dumbo, plant or betta) — or ask directly on WhatsApp.",
      ml: "മറ്റൊരു വാക്ക് തിരയൂ, അല്ലെങ്കിൽ നേരിട്ട് വാട്സാപ്പിൽ ചോദിക്കൂ.",
    },
    priceDisclaimer: {
      en: "Prices combine Midhula Farm Hut’s shared WhatsApp price sheet and official Business catalogue export. Please confirm live availability and courier charges on WhatsApp before ordering.",
      ml: "വിലകൾ ഫാമിന്റെ വാട്സാപ്പ് വിലപ്പട്ടികയിൽ നിന്നും ബിസിനസ് കാറ്റലോഗിൽ നിന്നും എടുത്തതാണ്. ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് ഇന്നത്തെ ലഭ്യതയും കൊറിയർ നിരക്കും ഉറപ്പാക്കൂ.",
    },
  },

  categories: [
    {
      id: "guppies",
      label: { en: "Guppies", ml: "ഗപ്പികൾ" },
      summary: {
        en: "Outdoor-raised guppy lines including dragon, dumbo, tuxedo, koi, ribbon, mosaic and grass varieties.",
        ml: "ഡ്രാഗൺ, ഡംബോ, ടക്സീഡോ, കോയി, റിബൺ, മൊസൈക്, ഗ്രാസ് ഗപ്പി ഇനങ്ങൾ.",
      },
      accent: "green",
      keywords: ["guppy", "guppies", "livebearer", "ഗപ്പി", "ഗപ്പികൾ"],
    },
    {
      id: "swordtails",
      label: { en: "Swordtails", ml: "സോഡ്‌ടെയിൽ" },
      summary: {
        en: "Koi, tuxedo, albino, lyretail, pineapple and wagtail swordtail varieties.",
        ml: "കോയി, ടക്സീഡോ, അൽബിനോ, ലയർടെയിൽ, പൈനാപ്പിൾ സോഡ്‌ടെയിലുകൾ.",
      },
      accent: "magenta",
      keywords: ["swordtail", "sword", "sordtail", "സോഡ്‌ടെയിൽ", "സോർഡ്‌ടെയിൽ"],
    },
    {
      id: "platies",
      label: { en: "Platies", ml: "പ്ലാറ്റികൾ" },
      summary: {
        en: "Hardy community platies — red top, midnight, balloon, bumblebee, calico, pintail and high-fin lines.",
        ml: "റെഡ് ടോപ്പ്, മിഡ്‌നൈറ്റ്, ബലൂൺ, ബംബിൾബീ, കലിക്കോ, പിൻടെയിൽ പ്ലാറ്റികൾ.",
      },
      accent: "magenta",
      keywords: ["platy", "platies", "platty", "പ്ലാറ്റി", "പ്ലാറ്റികൾ"],
    },
    {
      id: "zebra",
      label: { en: "Zebra danios", ml: "സീബ്ര" },
      summary: {
        en: "Standard and flowing veiltail zebra danios in green, yellow, blue, golden and red.",
        ml: "പച്ച, മഞ്ഞ, നീല, ഗോൾഡൻ, ചുവപ്പ് സീബ്രകളും വെയ്ൽടെയിൽ ഇനങ്ങളും.",
      },
      accent: "green",
      keywords: ["zebra", "danio", "veiltail", "glow", "glofish", "സീബ്ര"],
    },
    {
      id: "betta",
      label: { en: "Bettas", ml: "ബെറ്റ" },
      summary: {
        en: "Fancy bettas, galaxy multicolour plakats, milky white dumbo OHM and red OHM lines.",
        ml: "ഫാൻസി, ഗാലക്സി മൾട്ടികളർ പ്ലക്കാട്ട്, ഡംബോ OHM, റെഡ് OHM ബെറ്റകൾ.",
      },
      accent: "cobalt",
      keywords: ["betta", "beeta", "fighter", "plakat", "ohm", "ബെറ്റ", "ഫൈറ്റർ"],
    },
    {
      id: "cichlids-angel",
      label: { en: "Cichlids & angel", ml: "സിക്ലിഡ് & എയ്ഞ്ചൽ" },
      summary: {
        en: "Polar blue and white parrots, zebra convicts, green terrors, red jewels, golden rams, rainbow cichlids and angelfish.",
        ml: "പോളാർ പാരറ്റ്, സീബ്ര കോൺവിക്റ്റ്, ഗ്രീൻ ടെറർ, റെഡ് ജുവൽ, എയ്ഞ്ചൽ ഫിഷ്.",
      },
      accent: "cobalt",
      keywords: ["cichlid", "angel", "angelfish", "parrot", "സിക്ലിഡ്", "എയ്ഞ്ചൽ"],
    },
    {
      id: "shrimp-crayfish",
      label: { en: "Shrimp, crayfish & snail", ml: "ചെമ്മീൻ & ക്രേഫിഷ്" },
      summary: {
        en: "Freshwater shrimp, Valentine pink, electric blue, red and white crayfish, plus apple snails.",
        ml: "ശുദ്ധജല ചെമ്മീൻ, പിങ്ക്/നീല/ചുവപ്പ്/വെള്ള ക്രേഫിഷ്, ആപ്പിൾ ഒച്ച്.",
      },
      accent: "magenta",
      keywords: ["shrimp", "crayfish", "lobster", "snail", "ചെമ്മീൻ", "ക്രേഫിഷ്", "ഒച്ച്"],
    },
    {
      id: "plants",
      label: { en: "Water plants", ml: "ജലസസ്യങ്ങൾ" },
      summary: {
        en: "Easy live aquarium and outdoor tub plants including foxtail, hygrophila, cabomba, moss, anubias and floaters.",
        ml: "ഫോക്സ്ടെയിൽ, ഹൈഗ്രോഫില, കബോംബ, മോസ്, അനൂബിയാസ് തുടങ്ങിയ ജലസസ്യങ്ങൾ.",
      },
      accent: "green",
      keywords: ["plant", "plants", "aquatic", "moss", "ചെടി", "ജലസസ്യം"],
    },
    {
      id: "food-nets",
      label: { en: "Food, moina & nets", ml: "തീറ്റ, മൊയ്ന & വല" },
      summary: {
        en: "Artemia and spirulina flakes, Princewean, artemia capsules, live moina culture and fine moina nets.",
        ml: "ആർട്ടീമിയ, സ്പിരുലിന ഫ്ലേക്സ്, പ്രിൻസ്വീൻ, ലൈവ് മൊയ്ന, മൊയ്ന വല.",
      },
      accent: "green",
      keywords: ["food", "feed", "flakes", "moina", "artemia", "net", "തീറ്റ", "മൊയ്ന", "വല"],
    },
    {
      id: "fry-edible",
      label: { en: "Fry & edible fish", ml: "കുഞ്ഞുങ്ങൾ & ഭക്ഷ്യമത്സ്യം" },
      summary: {
        en: "Ornamental fry and edible fish raised at the farm. Message WhatsApp for current batches and prices.",
        ml: "അലങ്കാര മത്സ്യക്കുഞ്ഞുങ്ങളും ഭക്ഷ്യ മത്സ്യങ്ങളും. ലഭ്യതയും വിലയും വാട്സാപ്പിൽ ചോദിക്കൂ.",
      },
      accent: "cobalt",
      keywords: ["fry", "babies", "edible", "food fish", "കുഞ്ഞുങ്ങൾ", "ഭക്ഷ്യമത്സ്യം"],
    },
  ] as CategoryMeta[],

  /** Complete merged list from BOTH official WhatsApp Business catalog (81 entries deduplicated) AND shared WhatsApp price list */
  allItems: [
    // ── GUPPIES (all catalog + all price sheet) ──
    {
      id: "afr",
      name: "AFR (Albino Full Red)",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/afr.webp",
      inVendorCatalog: true,
      alt: {
        en: "Albino Full Red guppies in a clear glass jar backed by a banana leaf on Kerala red soil",
        ml: "വാഴയിലയുടെ പശ്ചാത്തലത്തിൽ ഗ്ലാസ് ജാറിലുള്ള AFR ഗപ്പികൾ",
      },
      keywords: ["afr", "albino full red", "red guppy", "albino", "chuvappu", "full red", "outdoor", "ഗപ്പി", "ചുവപ്പ്"],
    },
    {
      id: "metal-red",
      name: "Metal red guppy",
      category: "guppies",
      image: "/images/catalog/metal-red.webp",
      inVendorCatalog: true,
      alt: {
        en: "Metal red guppies swimming in an outdoor sunlit glass jar in front of a banana leaf",
        ml: "വാഴയിലയ്ക്ക് മുന്നിലെ ജാറിലുള്ള മെറ്റൽ റെഡ് ഗപ്പികൾ",
      },
      keywords: ["metal red", "metallic red", "guppy", "red", "mosaic", "outdoor", "ഗപ്പി", "മെറ്റൽ റെഡ്"],
    },
    {
      id: "violet-king-cobra",
      name: "Violet king cobra",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/vilot-king-kobra.webp",
      inVendorCatalog: true,
      alt: {
        en: "Violet king cobra guppies inside a sunlit glass jar on Kerala red earth",
        ml: "ഗ്ലാസ് ജാറിലെ വയലറ്റ് കിങ് കോബ്ര ഗപ്പികൾ",
      },
      keywords: ["violet king cobra", "vilot king kobra", "cobra", "purple", "violet", "guppy", "ഗപ്പി", "വയലറ്റ്"],
    },
    {
      id: "purple-berry-dragon",
      name: "Purple berry dragon",
      category: "guppies",
      price: "₹180 / pair",
      image: "/images/catalog/purple-berry-dragon.webp",
      inVendorCatalog: true,
      alt: {
        en: "Purple berry dragon guppy inside a green-rimmed fine mesh scoop net",
        ml: "വലയ്ക്കുള്ളിൽ എടുത്ത പർപ്പിൾ ബെറി ഡ്രാഗൺ ഗപ്പി",
      },
      keywords: ["purple berry dragon", "dragon", "purple", "blue", "net", "guppy", "ഗപ്പി", "ഡ്രാഗൺ"],
    },
    {
      id: "chilli-mosaic-dumbo",
      name: "Chilli mosaic dumbo",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/chilli-mosic-dumbo.webp",
      inVendorCatalog: true,
      alt: {
        en: "Chilli mosaic dumbo ear guppy resting in a wet palm",
        ml: "കയ്യിലുള്ള ചില്ലി മൊസൈക് ഡംബോ ഗപ്പി",
      },
      keywords: ["chilli mosaic dumbo", "chillimosic dumbo", "chilli mosic", "dumbo ear", "big ear", "red", "blue", "mosaic", "ഗപ്പി", "ഡംബോ"],
    },
    {
      id: "dark-knight-red-dragon",
      name: "Dark knight red dragon curly dorsal",
      category: "guppies",
      price: "₹250 / pair",
      image: "/images/catalog/dark-knight-red-dragon-curly-dorsal.webp",
      inVendorCatalog: true,
      alt: {
        en: "Four views of Dark knight red dragon curly dorsal guppies",
        ml: "ഡാർക് നൈറ്റ് റെഡ് ഡ്രാഗൺ കർലി ഡോർസൽ ഗപ്പി",
      },
      keywords: ["dark knight", "dark night red dragon curly dorsal", "red dragon", "curly dorsal", "black", "orange", "guppy", "ഡ്രാഗൺ", "ഗപ്പി"],
    },
    {
      id: "peacock-blue",
      name: "Peacock blue",
      category: "guppies",
      price: "₹120 / pair",
      image: "/images/catalog/pecoak-blue.webp",
      inVendorCatalog: true,
      alt: {
        en: "Peacock blue guppy resting in a wet palm",
        ml: "കയ്യിലുള്ള പീകോക്ക് ബ്ലൂ ഗപ്പി",
      },
      keywords: ["peacock blue", "pecoak blue", "blue", "neela", "metallic", "beginner", "guppy", "നീല", "ഗപ്പി"],
    },
    {
      id: "golden-yellow-tuxedo",
      name: "Golden yellow tuxedo",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/golden-yellow-tuxedo.webp",
      inVendorCatalog: true,
      alt: {
        en: "Overhead view of golden yellow tuxedo guppies in a black breeding tub",
        ml: "കറുത്ത ടബിലെ ഗോൾഡൻ യെല്ലോ ടക്സീഡോ ഗപ്പികൾ",
      },
      keywords: ["golden yellow tuxedo", "yellow tuxedo", "yello tuxedo", "gold", "yellow", "manja", "tub", "guppy", "മഞ്ഞ", "ഗപ്പി"],
    },
    {
      id: "jet-black",
      name: "Jet black",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/jet-black.webp",
      inVendorCatalog: true,
      alt: {
        en: "Jet black guppy silhouetted over a sunlit green water leaf",
        ml: "പച്ച ഇലയ്ക്ക് മുകളിലെ ജെറ്റ് ബ്ലാക്ക് ഗപ്പി",
      },
      keywords: ["jet black", "black guppy", "full black", "karuppu", "guppy", "കറുപ്പ്", "ഗപ്പി"],
    },
    {
      id: "koi-tuxedo",
      name: "Koi tuxedo",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/koi-tuxedo.webp",
      inVendorCatalog: true,
      alt: { en: "Koi tuxedo guppy inspected closely in hand", ml: "കോയി ടക്സീഡോ ഗപ്പി" },
      keywords: ["koi tuxedo", "koi", "red head", "tuxedo", "guppy", "കോയി", "ഗപ്പി"],
    },
    {
      id: "metal-black-lace",
      name: "Metal black lace",
      category: "guppies",
      price: "₹120 / pair",
      image: "/images/catalog/metal-black-lace-ribbon.webp",
      inVendorCatalog: true,
      alt: { en: "Metal black lace ribbon guppies", ml: "മെറ്റൽ ബ്ലാക്ക് ലേസ് ഗപ്പികൾ" },
      keywords: ["metal black lace", "metal black lace ribbon", "ribbon", "black", "silver", "lace", "guppy", "ഗപ്പി"],
    },
    {
      id: "metal-black",
      name: "Metal black",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/metal-black.webp",
      inVendorCatalog: true,
      alt: { en: "Metal black guppy with wide dark tail", ml: "മെറ്റൽ ബ്ലാക്ക് ഗപ്പി" },
      keywords: ["metal black", "black", "delta", "guppy", "കറുപ്പ്", "ഗപ്പി"],
    },
    {
      id: "see-through-koi",
      name: "See-through koi",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/see-through-koi.webp",
      inVendorCatalog: true,
      alt: { en: "Group of translucent see-through koi guppies", ml: "സീ-ത്രൂ കോയി ഗപ്പികൾ" },
      keywords: ["see-through koi", "see through koi", "transparent", "koi", "red", "guppy", "കോയി", "ഗപ്പി"],
    },
    {
      id: "snow-white",
      name: "Snow white",
      category: "guppies",
      price: "₹250 / pair",
      image: "/images/catalog/snow-white.webp",
      inVendorCatalog: true,
      alt: { en: "Snow white guppies photographed side by side", ml: "സ്നോ വൈറ്റ് ഗപ്പികൾ" },
      keywords: ["snow white", "white guppy", "vella", "platinum white", "guppy", "വെള്ള", "ഗപ്പി"],
    },
    {
      id: "srilankan-snow-white",
      name: "Sri Lankan snow white",
      category: "guppies",
      price: "₹250",
      image: "/images/catalog/srilankan-snow-white.webp",
      inVendorCatalog: true,
      alt: { en: "Sri Lankan snow white guppy photographed in wet hand", ml: "ശ്രീലങ്കൻ സ്നോ വൈറ്റ് ഗപ്പി" },
      keywords: ["srilankan snow white", "sri lankan", "snow white", "ribbon", "white", "guppy", "വെള്ള", "ഗപ്പി"],
    },
    {
      id: "japanese-blue-tail",
      name: "Japanese blue tail",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/japanese-blue-tail.webp",
      inVendorCatalog: true,
      alt: { en: "Japanese blue tail guppy", ml: "ജാപ്പനീസ് ബ്ലൂ ടെയിൽ ഗപ്പി" },
      keywords: ["japanese blue", "japanese blue tail", "blue tail", "neela", "guppy", "നീല", "ഗപ്പി"],
    },
    {
      id: "hb-white",
      name: "HB white",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/hb-white.webp",
      inVendorCatalog: true,
      alt: { en: "Half-black white guppy", ml: "HB വൈറ്റ് ഗപ്പി" },
      keywords: ["hb white", "half black white", "tuxedo white", "white", "black", "guppy", "ഗപ്പി"],
    },
    {
      id: "red-cap-santa",
      name: "Red cap santa",
      category: "guppies",
      price: "₹200 / pair",
      image: "/images/catalog/red-head-santa.webp",
      inVendorCatalog: true,
      alt: { en: "Red head santa guppy photographed in hand", ml: "റെഡ് ക്യാപ് സാന്റാ ഗപ്പി" },
      keywords: ["red cap santa", "red head santa", "santa", "red", "white", "guppy", "ഗപ്പി"],
    },
    {
      id: "golden-flamingo",
      name: "Golden flamingo",
      category: "guppies",
      price: "₹200 / pair",
      image: "/images/catalog/golden-flemingo.webp",
      inVendorCatalog: true,
      alt: { en: "Golden flamingo guppies", ml: "ഗോൾഡൻ ഫ്ലെമിംഗോ ഗപ്പികൾ" },
      keywords: ["golden flamingo", "golden flemingo", "gold", "red", "orange", "guppy", "ഗപ്പി"],
    },
    {
      id: "blue-grass",
      name: "Blue grass high dorsal",
      category: "guppies",
      price: "₹200 / pair",
      image: "/images/catalog/blue-grass.webp",
      inVendorCatalog: true,
      alt: { en: "Blue grass guppy with patterned fan tail", ml: "ബ്ലൂ ഗ്രാസ് ഗപ്പി" },
      keywords: ["blue grass", "blue grass high dorsal", "high dorsal", "grass", "blue", "neela", "guppy", "ഗപ്പി"],
    },
    {
      id: "galaxy-blue-tail",
      name: "Galaxy blue tail",
      category: "guppies",
      price: "₹200 / pair",
      image: "/images/catalog/galaxy-blue-tail-guppy.webp",
      inVendorCatalog: true,
      alt: { en: "Galaxy blue tail guppy", ml: "ഗാലക്സി ബ്ലൂ ടെയിൽ ഗപ്പി" },
      keywords: ["galaxy blue tail", "galaxy", "blue tail", "spotted", "guppy", "ഗപ്പി"],
    },
    {
      id: "pandora-blue-mosaic",
      name: "Pandora blue mosaic",
      category: "guppies",
      price: "₹150 / pair",
      image: "/images/catalog/padora-blue-mosic.webp",
      inVendorCatalog: true,
      alt: { en: "Pandora blue mosaic guppy", ml: "പാൻഡോറ ബ്ലൂ മൊസൈക് ഗപ്പി" },
      keywords: ["pandora blue mosaic", "padora blue mosic", "pandora", "mosaic", "blue", "guppy", "ഗപ്പി"],
    },
    {
      id: "yello-tuxedo-new",
      name: "Yellow tuxedo (glass bowl line)",
      category: "guppies",
      price: "₹120",
      image: "/images/catalog/yello-tuxedo-new.webp",
      inVendorCatalog: true,
      alt: { en: "Yellow tuxedo guppy inside a clear glass bowl surrounded by green plants", ml: "ഗ്ലാസ് ബൗളിലെ യെല്ലോ ടക്സീഡോ ഗപ്പി" },
      keywords: ["yellow tuxedo", "yello tuxedo new", "bowl", "yellow", "outdoor", "guppy", "മഞ്ഞ", "ഗപ്പി"],
    },
    {
      id: "full-gold-gullwing-ribbon",
      name: "Full gold gullwing ribbon guppy",
      category: "guppies",
      image: "/images/catalog/full-gold-gullwing-ribbon-guppy.webp",
      inVendorCatalog: true,
      objectPosition: "center 35%",
      alt: { en: "Full gold gullwing ribbon guppy over a red fine-mesh net", ml: "ഫുൾ ഗോൾഡ് ഗൾവിങ് റിബൺ ഗപ്പി" },
      keywords: ["full gold", "gullwing", "ribbon", "24k gold", "gold", "yellow", "guppy", "ഗപ്പി"],
    },
    {
      id: "albino-silverado-guppy",
      name: "Albino silverado guppy",
      category: "guppies",
      image: "/images/catalog/albino-silverado-guppy.webp",
      inVendorCatalog: true,
      alt: { en: "Albino silverado guppy with bright red fan tail", ml: "അൽബിനോ സിൽവറാഡോ ഗപ്പി" },
      keywords: ["albino silverado", "silverado", "red tail", "albino", "guppy", "ഗപ്പി"],
    },
    {
      id: "red-lace-guppy",
      name: "Red lace guppy",
      category: "guppies",
      image: "/images/catalog/red-lace-guppy.webp",
      inVendorCatalog: true,
      alt: { en: "Red lace guppy with snakeskin pattern", ml: "റെഡ് ലേസ് ഗപ്പി" },
      keywords: ["red lace", "snakeskin", "lace", "red", "guppy", "ഗപ്പി"],
    },
    {
      id: "red-tuxedo-guppy-catalog",
      name: "Red tuxedo guppy",
      category: "guppies",
      image: "/images/catalog/red-tuxedo.webp",
      inVendorCatalog: true,
      alt: { en: "Red tuxedo guppy", ml: "റെഡ് ടക്സീഡോ ഗപ്പി" },
      keywords: ["red tuxedo", "tuxedo", "red", "chuvappu", "guppy", "ഗപ്പി"],
    },
    {
      id: "mixed-guppies",
      name: "Mixed guppies",
      category: "guppies",
      image: "/images/catalog/mixed-guppies.webp",
      inVendorCatalog: true,
      alt: { en: "School of mixed colourful guppies in a clear container", ml: "പലനിറത്തിലുള്ള മിക്സഡ് ഗപ്പികൾ" },
      keywords: ["mixed guppies", "mix guppy", "combo", "assorted", "beginner", "colour", "guppy", "മിക്സഡ്", "ഗപ്പി"],
    },
    {
      id: "mixed-tank-guppies",
      name: "Mixed fancy guppies (blue tank)",
      category: "guppies",
      image: "/images/catalog/mixed.webp",
      inVendorCatalog: true,
      alt: { en: "Mixed fancy guppies inside a bright blue-lit jar", ml: "മിക്സഡ് ഫാൻസി ഗപ്പികൾ" },
      keywords: ["mixed", "mixed fancy", "combo", "assorted", "tank", "guppy", "ഗപ്പി"],
    },
    {
      id: "red-grass",
      name: "Red grass",
      category: "guppies",
      price: "₹120 / pair",
      inVendorCatalog: true,
      keywords: ["red grass", "grass guppy", "red", "guppy", "ഗപ്പി"],
    },
    { id: "ivory-green", name: "Ivory green", category: "guppies", price: "₹200 / pair", keywords: ["ivory green", "iovary green", "green", "white", "guppy", "ഗപ്പി"] },
    { id: "platinum-red-dumbo", name: "Platinum red dumbo new line", category: "guppies", price: "₹150 / pair", keywords: ["platinum red dumbo", "dumbo", "red", "platinum", "new line", "guppy", "ഡംബോ", "ഗപ്പി"] },
    { id: "purple-mosaic-new", name: "Purple mosaic new", category: "guppies", price: "₹200 / pair", keywords: ["purple mosaic", "purple", "mosaic", "guppy", "ഗപ്പി"] },
    { id: "red-mosaic", name: "Red mosaic", category: "guppies", price: "₹150 / pair", keywords: ["red mosaic", "red mosic", "mosaic", "red", "guppy", "ഗപ്പി"] },
    { id: "blue-koi", name: "Blue koi", category: "guppies", price: "₹200 / pair", keywords: ["blue koi", "koi", "blue", "guppy", "കോയി", "ഗപ്പി"] },
    { id: "yellow-pinku", name: "Yellow pinku", category: "guppies", price: "₹150 / pair", keywords: ["yellow pinku", "pinku", "yellow", "pink", "guppy", "ഗപ്പി"] },
    { id: "green-diamond", name: "Green diamond", category: "guppies", price: "₹250 / pair", keywords: ["green diamond", "green diomond", "green", "guppy", "ഗപ്പി"] },
    { id: "platinum-koi-dumbo", name: "Platinum koi dumbo", category: "guppies", price: "₹250 / pair", keywords: ["platinum koi dumbo", "koi", "dumbo", "platinum", "guppy", "ഡംബോ", "കോയി", "ഗപ്പി"] },
    { id: "platinum-koi", name: "Platinum koi", category: "guppies", price: "₹200 / pair", keywords: ["platinum koi", "koi", "platinum", "guppy", "കോയി", "ഗപ്പി"] },
    { id: "albino-koi", name: "Albino koi", category: "guppies", price: "₹250 / pair", keywords: ["albino koi", "albino", "koi", "red eye", "guppy", "കോയി", "ഗപ്പി"] },
    { id: "blue-panda", name: "Blue panda", category: "guppies", price: "₹150 / pair", keywords: ["blue panda", "panda", "blue", "black", "guppy", "ഗപ്പി"] },
    { id: "afr-high-dorsal", name: "AFR high dorsal Chinese line", category: "guppies", price: "₹200 / pair", keywords: ["afr high dorsal", "chinese line", "albino full red", "red", "guppy", "ഗപ്പി"] },
    { id: "taiwan-blue", name: "Taiwan blue", category: "guppies", price: "₹200 / pair", keywords: ["taiwan blue", "blue", "neela", "guppy", "ഗപ്പി"] },
    { id: "yellow-tiger-swallow-ribbon", name: "Yellow tiger swallow ribbon", category: "guppies", price: "₹400 / pair", keywords: ["yellow tiger swallow ribbon", "tiger", "swallow", "ribbon", "yellow", "guppy", "ഗപ്പി"] },
    { id: "yellow-tiger", name: "Yellow tiger", category: "guppies", price: "₹200 / pair", keywords: ["yellow tiger", "tiger", "yellow", "cobra", "guppy", "ഗപ്പി"] },
    { id: "albino-tuxedo-dumbo", name: "Albino tuxedo dumbo", category: "guppies", price: "₹200 / pair", keywords: ["albino tuxedo dumbo", "albino", "tuxedo", "dumbo", "guppy", "ഡംബോ", "ഗപ്പി"] },
    { id: "platinum-green-dumbo", name: "Platinum green dumbo", category: "guppies", price: "₹300 / pair", keywords: ["platinum green dumbo", "green", "dumbo", "platinum", "guppy", "ഡംബോ", "ഗപ്പി"] },
    { id: "black-eye-koi", name: "Black eye koi", category: "guppies", price: "₹200 / pair", keywords: ["black eye koi", "koi", "black eye", "guppy", "കോയി", "ഗപ്പി"] },
    { id: "hb-red-curly", name: "HB red curly", category: "guppies", price: "₹200 / pair", keywords: ["hb red curly", "curly", "half black red", "red", "guppy", "ഗപ്പി"] },
    { id: "afr-white-ear", name: "AFR white ear", category: "guppies", price: "₹250 / pair", keywords: ["afr white ear", "white ear", "dumbo", "albino full red", "guppy", "ഗപ്പി"] },
    { id: "magenta-tiger", name: "Magenta tiger", category: "guppies", price: "₹180 / pair", keywords: ["magenta tiger", "majenta tiger", "pink", "magenta", "tiger", "guppy", "ഗപ്പി"] },
    { id: "yellow-mosaic", name: "Yellow mosaic", category: "guppies", price: "₹200 / pair", keywords: ["yellow mosaic", "yellow mosic", "yellow", "mosaic", "guppy", "ഗപ്പി"] },
    { id: "red-dragon", name: "Red dragon", category: "guppies", price: "₹150 / pair", keywords: ["red dragon", "dragon", "red", "guppy", "ഡ്രാഗൺ", "ഗപ്പി"] },
    { id: "green-santa", name: "Green santa", category: "guppies", price: "₹250 / pair", keywords: ["green santa", "santa", "green", "guppy", "ഗപ്പി"] },

    // ── SWORDTAILS ──
    {
      id: "pineapple-short-body-lyretail",
      name: "Pineapple short-body lyretail swordtail",
      category: "swordtails",
      price: "₹1,000",
      image: "/images/catalog/pineapple-short-body-layertail-swordtail.webp",
      inVendorCatalog: true,
      alt: { en: "Pineapple short-body lyretail swordtail held gently over a green farm net", ml: "പൈനാപ്പിൾ ലൈയർടെയിൽ സോഡ്‌ടെയിൽ" },
      keywords: ["pineapple short body layertail swordtail", "pineapple", "lyretail", "layertail", "short body", "swordtail", "yellow", "red", "സോഡ്‌ടെയിൽ"],
    },
    {
      id: "layertail-red-black-eye",
      name: "Lyretail red black eye swordtail",
      category: "swordtails",
      price: "₹500 / pair",
      image: "/images/catalog/layertail-swordtail-black-eye.webp",
      inVendorCatalog: true,
      alt: { en: "Four views of red black-eye lyretail swordtails", ml: "റെഡ് ബ്ലാക്ക് ഐ ലൈയർടെയിൽ സോഡ്‌ടെയിൽ" },
      keywords: ["layertail red black eye", "lyretail", "layertail swordtail black eye", "red", "swordtail", "സോഡ്‌ടെയിൽ"],
    },
    {
      id: "sankekoi-swordtail",
      name: "Sanke koi swordtail",
      category: "swordtails",
      price: "₹250 / pair",
      image: "/images/catalog/sankekoi-swordtail.webp",
      inVendorCatalog: true,
      alt: { en: "Sanke koi swordtail with red, white and black markings", ml: "സാങ്കേ കോയി സോഡ്‌ടെയിൽ" },
      keywords: ["sankekoi swordtail", "sanke koi", "koi", "tricolour", "red", "black", "white", "swordtail", "കോയി", "സോഡ്‌ടെയിൽ"],
    },
    {
      id: "berlin-koi-swordtail",
      name: "Berlin koi swordtail",
      category: "swordtails",
      price: "₹200 / pair",
      image: "/images/catalog/berlin-koi-swordtail.webp",
      inVendorCatalog: true,
      alt: { en: "Berlin koi swordtail", ml: "ബെർലിൻ കോയി സോഡ്‌ടെയിൽ" },
      keywords: ["berlin koi swordtail", "berlin", "koi", "orange", "black", "swordtail", "സോഡ്‌ടെയിൽ"],
    },
    {
      id: "kohasu-koi-swordtail",
      name: "Kohaku koi swordtail (black eye)",
      category: "swordtails",
      price: "₹200 / pair",
      image: "/images/catalog/kohasu-koi-swordtail-black-eye.webp",
      inVendorCatalog: true,
      alt: { en: "Kohaku koi swordtails with red and white markings", ml: "കൊഹാകു കോയി സോഡ്‌ടെയിൽ" },
      keywords: ["kohasu koi swordtail", "kohaku", "black eye", "koi", "red", "white", "swordtail", "സോഡ്‌ടെയിൽ"],
    },
    {
      id: "red-tuxedo-swordtail",
      name: "Red tuxedo swordtail",
      category: "swordtails",
      price: "₹200 / pair",
      image: "/images/catalog/red-tuxedo-swordtail.webp",
      inVendorCatalog: true,
      alt: { en: "Red tuxedo swordtails", ml: "റെഡ് ടക്സീഡോ സോഡ്‌ടെയിൽ" },
      keywords: ["red tuxedo swordtail", "tuxedo", "red", "black", "swordtail", "സോഡ്‌ടെയിൽ"],
    },
    {
      id: "green-tuxedo-swordtail",
      name: "Green tuxedo swordtail",
      category: "swordtails",
      price: "₹180 / pair",
      image: "/images/catalog/green-tuxedo-swordtail.webp",
      inVendorCatalog: true,
      alt: { en: "Green tuxedo swordtail", ml: "ഗ്രീൻ ടക്സീഡോ സോഡ്‌ടെയിൽ" },
      keywords: ["green tuxedo swordtail", "tuxedo", "green", "pacha", "swordtail", "സോഡ്‌ടെയിൽ"],
    },
    { id: "calico-swordtail", name: "Calico swordtail", category: "swordtails", price: "₹200 / pair", keywords: ["calico swordtail", "calico", "spotted", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "red-swordtail", name: "Red swordtail", category: "swordtails", price: "₹60 / pair", keywords: ["red swordtail", "red", "chuvappu", "beginner", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "koi-swordtail-black-eye", name: "Koi swordtail black eye", category: "swordtails", price: "₹200 / pair", keywords: ["koi swordtail black eye", "koi", "black eye", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "albino-swordtail-red", name: "Albino swordtail red", category: "swordtails", price: "₹150 / pair", keywords: ["albino swordtail red", "albino", "red", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "albino-yellow-swordtail", name: "Albino yellow swordtail", category: "swordtails", price: "₹250 / pair", keywords: ["albino yellow swordtail", "albino", "yellow", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "wild-swordtail", name: "Wild swordtail", category: "swordtails", price: "₹100 / pair", keywords: ["wild swordtail", "wild", "green", "hardy", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "pineapple-swordtail", name: "Pineapple swordtail", category: "swordtails", price: "₹200 / pair", keywords: ["pineapple swordtail", "pineapple", "yellow", "orange", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "yellow-swordtail", name: "Yellow swordtail", category: "swordtails", price: "₹500 / pair", keywords: ["yellow swordtail", "yellow", "manja", "swordtail", "സോഡ്‌ടെയിൽ"] },
    { id: "wagtail-swordtail", name: "Wagtail swordtail", category: "swordtails", price: "₹200 / pair", keywords: ["wagtail swordtail", "wagtail", "black tail", "swordtail", "സോഡ്‌ടെയിൽ"] },

    // ── PLATIES ──
    {
      id: "midnight-platy",
      name: "Midnight platy",
      category: "platies",
      price: "₹60 / pair",
      image: "/images/catalog/midnight-platy.webp",
      inVendorCatalog: true,
      objectPosition: "center 68%",
      alt: { en: "Midnight platies freshly scooped in a white mesh net", ml: "വെള്ള വലയിലെ മിഡ്‌നൈറ്റ് പ്ലാറ്റികൾ" },
      keywords: ["midnight platy", "black", "gold", "platy", "platty", "പ്ലാറ്റി"],
    },
    {
      id: "balloon-platy",
      name: "Balloon platy",
      category: "platies",
      price: "₹60 / pair",
      image: "/images/catalog/baloon-platty.webp",
      inVendorCatalog: true,
      alt: { en: "Red balloon platy", ml: "ബലൂൺ പ്ലാറ്റി" },
      keywords: ["balloon platy", "baloon platty", "short body", "red", "platy", "പ്ലാറ്റി"],
    },
    {
      id: "bumblebee-platy",
      name: "Bumblebee platy",
      category: "platies",
      price: "₹150 / pair",
      image: "/images/catalog/bumblebee-platy.webp",
      inVendorCatalog: true,
      alt: { en: "Yellow and black bumblebee platy", ml: "ബംബിൾബീ പ്ലാറ്റി" },
      keywords: ["bumblebee platy", "yellow", "black", "platy", "പ്ലാറ്റി"],
    },
    {
      id: "calico-platy",
      name: "Calico platy",
      category: "platies",
      price: "₹200 / pair",
      image: "/images/catalog/calico-platy.webp",
      inVendorCatalog: true,
      alt: { en: "Red and black speckled calico platy", ml: "കലിക്കോ പ്ലാറ്റി" },
      keywords: ["calico platy", "red", "black", "spotted", "platy", "പ്ലാറ്റി"],
    },
    {
      id: "red-pintail-platy",
      name: "Red pintail platy",
      category: "platies",
      price: "₹200 / pair",
      image: "/images/catalog/pintail-platy.webp",
      inVendorCatalog: true,
      alt: { en: "Pintail platies", ml: "പിൻടെയിൽ പ്ലാറ്റി" },
      keywords: ["red pintail platy", "pintail", "yellow", "orange", "platy", "പ്ലാറ്റി"],
    },
    {
      id: "neon-platy",
      name: "Neon platy",
      category: "platies",
      price: "₹150 / pair",
      inVendorCatalog: true,
      keywords: ["neon platy", "blue", "glow", "platy", "പ്ലാറ്റി"],
    },
    { id: "red-top-platy", name: "Red top platy", category: "platies", price: "₹50 / pair", keywords: ["red top", "red", "platy", "beginner", "പ്ലാറ്റി"] },
    { id: "mickey-mouse-high-fin", name: "Mickey mouse high fin platy", category: "platies", price: "₹250 / pair", keywords: ["mickey mouse high fin", "high fin", "mickey mouse", "platy", "പ്ലാറ്റി"] },
    { id: "fancy-highfin-platy", name: "Fancy high fin platy", category: "platies", price: "₹150 / pair", keywords: ["fancy highfin", "high fin", "platy", "പ്ലാറ്റി"] },
    { id: "red-wagtail-platy", name: "Red wagtail platy", category: "platies", price: "₹80 / pair", keywords: ["red wagtail", "red", "wagtail", "platy", "പ്ലാറ്റി"] },
    { id: "red-wagtail-high-fin", name: "Red wagtail high fin platy", category: "platies", price: "₹200 / pair", keywords: ["red wagtail high fin", "high fin", "wagtail", "platy", "പ്ലാറ്റി"] },
    { id: "red-wagtail-pintail", name: "Red wagtail pintail platy", category: "platies", price: "₹200 / pair", keywords: ["red wagtail pintail", "pintail", "wagtail", "platy", "പ്ലാറ്റി"] },
    { id: "mickey-mouse-platy", name: "Mickey mouse platy", category: "platies", price: "₹50 / pair", keywords: ["mickey mouse", "beginner", "community", "platy", "പ്ലാറ്റി"] },
    { id: "red-top-wagtail-pintail", name: "Red top wagtail pintail platy", category: "platies", price: "₹500 / pair", keywords: ["red top wagtail pintail", "pintail", "wagtail", "platy", "പ്ലാറ്റി"] },

    // ── ZEBRA DANIOS ──
    {
      id: "parrot-green-veiltail-zebra",
      name: "Parrot green veiltail zebra",
      category: "zebra",
      price: "₹350 / pair",
      image: "/images/catalog/parrot-green-vailtail-zebra.webp",
      inVendorCatalog: true,
      objectPosition: "center 48%",
      alt: { en: "Parrot green veiltail zebra in palm over a blue tub", ml: "പാരറ്റ് ഗ്രീൻ വെയ്ൽടെയിൽ സീബ്ര" },
      keywords: ["parrot green veiltail zebra", "wailtale", "vailtail", "glow", "green", "zebra", "danio", "സീബ്ര"],
    },
    {
      id: "yellow-veiltail-zebra",
      name: "Yellow veiltail zebra",
      category: "zebra",
      price: "₹400 / pair",
      image: "/images/catalog/yellow-vailtail-zebra.webp",
      inVendorCatalog: true,
      alt: { en: "Yellow veiltail zebra danio", ml: "യെല്ലോ വെയ്ൽടെയിൽ സീബ്ര" },
      keywords: ["yellow veiltail zebra", "wailtale", "vailtail", "yellow", "glow", "zebra", "danio", "സീബ്ര"],
    },
    { id: "dark-green-zebra", name: "Dark green zebra", category: "zebra", price: "₹25 / piece", keywords: ["dark green zebra", "green", "glow", "zebra", "danio", "സീബ്ര"] },
    { id: "yellow-zebra", name: "Yellow zebra", category: "zebra", price: "₹20 / piece", keywords: ["yellow zebra", "yellow", "glow", "zebra", "danio", "സീബ്ര"] },
    { id: "wild-blue-zebra", name: "Wild blue zebra", category: "zebra", price: "₹10 / piece", keywords: ["wild blue zebra", "blue", "zebra", "danio", "cheap", "schooling", "സീബ്ര"] },
    { id: "golden-zebra", name: "Golden zebra", category: "zebra", price: "₹12 / piece", keywords: ["golden zebra", "gold", "zebra", "danio", "schooling", "സീബ്ര"] },
    { id: "fluorescent-green-veiltail-zebra", name: "Fluorescent green veiltail zebra", category: "zebra", price: "₹350 / pair", keywords: ["fluorescent green veiltail zebra", "flourascent", "veiltail", "wailtale", "green", "zebra", "സീബ്ര"] },
    { id: "blue-veiltail-zebra", name: "Blue veiltail zebra", category: "zebra", price: "₹250 / pair", keywords: ["blue veiltail zebra", "veiltail", "wailtale", "blue", "zebra", "സീബ്ര"] },
    { id: "golden-veiltail-zebra", name: "Golden veiltail zebra", category: "zebra", price: "₹250 / pair", keywords: ["golden veiltail zebra", "veiltail", "wailtale", "gold", "zebra", "സീബ്ര"] },
    { id: "red-veiltail-zebra", name: "Red veiltail zebra", category: "zebra", price: "₹500 / pair", keywords: ["red veiltail zebra", "veiltail", "wailtale", "red", "glow", "zebra", "സീബ്ര"] },

    // ── BETTAS ──
    {
      id: "fancy-betta",
      name: "Fancy betta",
      category: "betta",
      price: "₹150–200 / pair",
      image: "/images/catalog/beeta.webp",
      inVendorCatalog: true,
      alt: { en: "Blue fancy betta flaring in a sunlit glass jar at Midhula Farm Hut", ml: "ഗ്ലാസ് ജാറിലെ നീല ഫാൻസി ബെറ്റ" },
      keywords: ["fancy betta", "beeta", "blue betta", "fighter", "jar fish", "betta", "ബെറ്റ", "ഫൈറ്റർ"],
    },
    {
      id: "galaxy-multicolour-plakat",
      name: "Galaxy multicolour plakat betta",
      category: "betta",
      price: "₹400–500 / pair",
      image: "/images/catalog/galaxy-multicolour-plakart-betta.webp",
      inVendorCatalog: true,
      alt: { en: "Three views of a galaxy multicolour plakat betta held in a wet palm", ml: "ഗാലക്സി മൾട്ടികളർ പ്ലക്കാട്ട് ബെറ്റ" },
      keywords: ["galaxy multicolour plakat", "plakart", "koi betta", "multicolour", "fighter", "betta", "ബെറ്റ"],
    },
    {
      id: "red-ohm-betta",
      name: "Red OHM betta",
      category: "betta",
      image: "/images/catalog/red-ohm.webp",
      inVendorCatalog: true,
      alt: { en: "Red over-halfmoon betta", ml: "റെഡ് OHM ബെറ്റ" },
      keywords: ["red ohm", "halfmoon", "over halfmoon", "red", "fighter", "betta", "ബെറ്റ"],
    },
    { id: "milky-white-dumbo-ohm", name: "Milky white dumbo OHM betta", category: "betta", price: "₹150–300 / pair", keywords: ["milky white dumbo ohm", "white", "dumbo", "halfmoon", "betta", "fighter", "ബെറ്റ"] },

    // ── CICHLIDS & ANGEL ──
    {
      id: "green-terror",
      name: "Green terror",
      category: "cichlids-angel",
      price: "₹600 / pair",
      image: "/images/catalog/green-terror.webp",
      inVendorCatalog: true,
      alt: { en: "Iridescent green terror cichlid held closely in hand", ml: "കയ്യിലുള്ള ഗ്രീൻ ടെറർ സിക്ലിഡ്" },
      keywords: ["green terror", "cichlid", "semi aggressive", "monster", "blue", "green", "orange tail", "സിക്ലിഡ്"],
    },
    {
      id: "polar-blue-parrot",
      name: "Polar blue parrot",
      category: "cichlids-angel",
      price: "₹300 / pair",
      image: "/images/catalog/polar-blue.webp",
      inVendorCatalog: true,
      alt: { en: "Four views of striped polar blue parrot cichlids", ml: "പോളാർ ബ്ലൂ പാരറ്റ് സിക്ലിഡ്" },
      keywords: ["polar blue", "polar parrot", "parrot fish", "convict", "striped", "cichlid", "പാരറ്റ്", "സിക്ലിഡ്"],
    },
    {
      id: "red-jewel",
      name: "Red jewel cichlid",
      category: "cichlids-angel",
      price: "₹400 / pair",
      image: "/images/catalog/red-jewel.webp",
      inVendorCatalog: true,
      alt: { en: "Pair of speckled red jewel cichlids", ml: "റെഡ് ജുവൽ സിക്ലിഡ്" },
      keywords: ["red jewel", "jewel cichlid", "red", "cichlid", "സിക്ലിഡ്"],
    },
    {
      id: "blue-zebra-convict",
      name: "Blue zebra convict",
      category: "cichlids-angel",
      price: "₹400 / pair",
      image: "/images/catalog/zebra-convict-cichlid.webp",
      inVendorCatalog: true,
      alt: { en: "Striped zebra convict cichlid", ml: "സീബ്ര കോൺവിക്റ്റ് സിക്ലിഡ്" },
      keywords: ["blue zebra convict", "zebra convict", "convict cichlid", "striped", "cichlid", "സിക്ലിഡ്"],
    },
    {
      id: "zebra-convict-classic",
      name: "Zebra convict (classic line)",
      category: "cichlids-angel",
      price: "₹400 / pair",
      image: "/images/catalog/zebra-convict.webp",
      inVendorCatalog: true,
      alt: { en: "Zebra convict cichlid over sand", ml: "സീബ്ര കോൺവിക്റ്റ് സിക്ലിഡ്" },
      keywords: ["zebra convict", "convict", "cichlid", "സിക്ലിഡ്"],
    },
    {
      id: "golden-ram-cichlid",
      name: "Golden ram cichlid",
      category: "cichlids-angel",
      image: "/images/catalog/golden-ram-cichlid.webp",
      inVendorCatalog: true,
      alt: { en: "Golden ram dwarf cichlid", ml: "ഗോൾഡൻ റാം സിക്ലിഡ്" },
      keywords: ["golden ram cichlid", "ram", "dwarf cichlid", "yellow", "gold", "cichlid", "സിക്ലിഡ്"],
    },
    {
      id: "rainbow-cichlid",
      name: "Rainbow cichlid",
      category: "cichlids-angel",
      image: "/images/catalog/rainbow-cichlid.webp",
      inVendorCatalog: true,
      alt: { en: "Golden yellow rainbow cichlid", ml: "റെയിൻബോ സിക്ലിഡ്" },
      keywords: ["rainbow cichlid", "yellow", "gold", "cichlid", "സിക്ലിഡ്"],
    },
    {
      id: "angel-group",
      name: "Angelfish (marble / platinum / blue)",
      category: "cichlids-angel",
      price: "₹20–50 / piece",
      image: "/images/catalog/angel.webp",
      inVendorCatalog: true,
      alt: { en: "Freshwater angelfish in planted tank", ml: "എയ്ഞ്ചൽ ഫിഷ്" },
      keywords: ["angel", "angelfish", "marble angel", "platinum white angel", "blue angel", "എയ്ഞ്ചൽ"],
    },
    { id: "polar-white-parrot", name: "Polar white parrot", category: "cichlids-angel", price: "₹400 / pair", keywords: ["polar white", "polar parrot", "white", "parrot", "cichlid", "സിക്ലിഡ്"] },
    { id: "white-zebra-convict", name: "White zebra convict", category: "cichlids-angel", price: "₹400 / pair", keywords: ["white zebra convict", "convict", "white", "cichlid", "സിക്ലിഡ്"] },
    { id: "marble-angel", name: "Marble angel", category: "cichlids-angel", price: "₹20–50 / piece", keywords: ["marble angel", "angelfish", "angel", "എയ്ഞ്ചൽ"] },
    { id: "platinum-white-angel", name: "Platinum white angel", category: "cichlids-angel", price: "₹20–50 / piece", keywords: ["platinum white angel", "white", "angelfish", "angel", "എയ്ഞ്ചൽ"] },
    { id: "blue-angel", name: "Blue angel", category: "cichlids-angel", price: "₹20–50 / piece", keywords: ["blue angel", "angelfish", "blue", "angel", "എയ്ഞ്ചൽ"] },

    // ── SHRIMP, CRAYFISH & SNAIL ──
    {
      id: "valentine-pink-crayfish",
      name: "Valentine pink crayfish",
      category: "shrimp-crayfish",
      price: "₹500 / pair",
      image: "/images/catalog/pink-cray-fish.webp",
      inVendorCatalog: true,
      objectPosition: "center 40%",
      alt: { en: "Valentine pink crayfish on farm mesh netting", ml: "വാലന്റൈൻ പിങ്ക് ക്രേഫിഷ്" },
      keywords: ["valentine pink crayfish", "valatine pink", "pink crayfish", "pink cray fish", "lobster", "crayfish", "ക്രേഫിഷ്"],
    },
    {
      id: "electric-blue-crayfish",
      name: "Electric blue crayfish",
      category: "shrimp-crayfish",
      price: "₹500 / pair",
      image: "/images/catalog/blue-crayfish.webp",
      inVendorCatalog: true,
      alt: { en: "Electric blue freshwater crayfish", ml: "ഇലക്ട്രിക് ബ്ലൂ ക്രേഫിഷ്" },
      keywords: ["electric blue crayfish", "blue crayfish", "blue", "lobster", "crayfish", "ക്രേഫിഷ്"],
    },
    {
      id: "red-crayfish",
      name: "Red crayfish",
      category: "shrimp-crayfish",
      price: "₹350 / pair",
      image: "/images/catalog/red-cray-fish.webp",
      inVendorCatalog: true,
      alt: { en: "Bright red freshwater crayfish", ml: "റെഡ് ക്രേഫിഷ്" },
      keywords: ["red crayfish", "red cray fish", "red", "lobster", "crayfish", "ക്രേഫിഷ്"],
    },
    {
      id: "red-sakura-shrimp",
      name: "Red sakura shrimp",
      category: "shrimp-crayfish",
      price: "₹50 / piece",
      image: "/images/catalog/red-sakura.webp",
      inVendorCatalog: true,
      alt: { en: "Red sakura dwarf freshwater shrimp", ml: "റെഡ് സകുറ ചെമ്മീൻ" },
      keywords: ["red sakura", "red shrimp", "cherry shrimp", "shrimp", "ചെമ്മീൻ"],
    },
    {
      id: "red-rilli-shrimp",
      name: "Red rili shrimp",
      category: "shrimp-crayfish",
      price: "₹50 / piece",
      inVendorCatalog: true,
      keywords: ["red rilli", "rili shrimp", "shrimp", "red", "ചെമ്മീൻ"],
    },
    {
      id: "apple-snail",
      name: "Apple snail",
      category: "shrimp-crayfish",
      image: "/images/catalog/apple-snail.webp",
      inVendorCatalog: true,
      alt: { en: "Yellow freshwater apple snails", ml: "ആപ്പിൾ ഒച്ച്" },
      keywords: ["apple snail", "snail", "yellow", "algae eater", "cleaner", "ഒച്ച്"],
    },
    { id: "white-crayfish", name: "White crayfish", category: "shrimp-crayfish", price: "₹350 / pair", keywords: ["white crayfish", "white", "lobster", "crayfish", "ക്രേഫിഷ്"] },
    { id: "yellow-shrimp", name: "Yellow freshwater shrimp", category: "shrimp-crayfish", price: "₹50 / piece", keywords: ["yellow shrimp", "shrimp", "yellow", "ചെമ്മീൻ"] },
    { id: "blue-shrimp", name: "Blue freshwater shrimp", category: "shrimp-crayfish", price: "₹50 / piece", keywords: ["blue shrimp", "shrimp", "blue", "ചെമ്മീൻ"] },
    { id: "black-shrimp", name: "Black freshwater shrimp", category: "shrimp-crayfish", price: "₹50 / piece", keywords: ["black shrimp", "shrimp", "black", "ചെമ്മീൻ"] },

    // ── WATER PLANTS ──
    {
      id: "hygrophila-difformis",
      name: "Hygrophila difformis",
      category: "plants",
      price: "₹50 / pack",
      image: "/images/catalog/hygrophilla.webp",
      inVendorCatalog: true,
      alt: { en: "Bright green Hygrophila difformis growing outdoors in pond water", ml: "ഹൈഗ്രോഫില ജലസസ്യം" },
      keywords: ["hygrophila difformis", "hygrophilla", "water wisteria", "plant", "green", "ചെടി", "ജലസസ്യം"],
    },
    {
      id: "foxtail",
      name: "Foxtail",
      category: "plants",
      price: "₹50 / pack",
      image: "/images/catalog/foxtail.webp",
      inVendorCatalog: true,
      alt: { en: "Fresh green foxtail aquatic plant strands", ml: "ഫോക്സ്ടെയിൽ ജലസസ്യം" },
      keywords: ["foxtail", "hornwort", "plant", "breeding", "fry cover", "green", "ചെടി"],
    },
    {
      id: "amazon-sword",
      name: "Amazon sword",
      category: "plants",
      price: "₹50 / pack",
      image: "/images/catalog/amazon-sord.webp",
      inVendorCatalog: true,
      alt: { en: "Amazon sword aquatic plant", ml: "ആമസോൺ സോർഡ് ചെടി" },
      keywords: ["amazon sword", "amazon sord", "echinodorus", "plant", "ചെടി"],
    },
    {
      id: "vallisneria",
      name: "Vallisneria",
      category: "plants",
      price: "₹50 / pack",
      image: "/images/catalog/valiserniya.webp",
      inVendorCatalog: true,
      alt: { en: "Vallisneria grassy aquarium plant", ml: "വാലിസ്നേരിയ ജലസസ്യം" },
      keywords: ["vallisneria", "valiserniya", "valisernia", "grass plant", "plant", "ചെടി"],
    },
    {
      id: "christmas-moss",
      name: "Christmas moss",
      category: "plants",
      price: "₹100 / pack",
      image: "/images/catalog/christmas-moss.webp",
      inVendorCatalog: true,
      alt: { en: "Green Christmas moss clump", ml: "ക്രിസ്മസ് മോസ്" },
      keywords: ["christmas moss", "moss", "shrimp plant", "plant", "മോസ്", "ചെടി"],
    },
    {
      id: "water-cabbage",
      name: "Water cabbage",
      category: "plants",
      price: "₹50 / pack",
      image: "/images/catalog/water-cabage.webp",
      inVendorCatalog: true,
      alt: { en: "Floating green water cabbage plants", ml: "വാട്ടർ കാബേജ്" },
      keywords: ["water cabbage", "water cabage", "floating plant", "pistia", "pond", "ചെടി"],
    },
    {
      id: "anubias-nano",
      name: "Anubias nano",
      category: "plants",
      price: "₹100 / pack",
      image: "/images/catalog/anubias-nano.webp",
      inVendorCatalog: true,
      alt: { en: "Compact green Anubias nano held in hand", ml: "അനൂബിയാസ് നാനോ" },
      keywords: ["anubias nano", "anubias", "low light", "plant", "ചെടി"],
    },
    {
      id: "poppy-lily",
      name: "Water poppy / lily",
      category: "plants",
      image: "/images/catalog/poppy-lily.webp",
      inVendorCatalog: true,
      alt: { en: "Yellow blooming floating water poppy lily", ml: "വാട്ടർ പോപ്പി ലില്ലി" },
      keywords: ["poppy lily", "water poppy", "lily", "yellow flower", "floating", "pond", "ചെടി"],
    },
    { id: "java-fern", name: "Java fern", category: "plants", price: "₹100 / pack", inVendorCatalog: true, keywords: ["java fern", "fern", "low light", "plant", "ചെടി"] },
    { id: "guppy-grass", name: "Guppy grass", category: "plants", price: "₹50 / pack", keywords: ["guppy grass", "najas", "fry cover", "floating", "plant", "ചെടി"] },
    { id: "pearl-weed", name: "Pearl weed", category: "plants", price: "₹50 / pack", keywords: ["pearl weed", "carpet plant", "plant", "ചെടി"] },
    { id: "cabomba", name: "Cabomba", category: "plants", price: "₹50 / pack", keywords: ["cabomba", "stem plant", "green", "plant", "ചെടി"] },
    { id: "red-cabomba", name: "Red cabomba", category: "plants", price: "₹70 / pack", keywords: ["red cabomba", "red plant", "cabomba", "plant", "ചെടി"] },

    // ── FISH FOOD, LIVE FEED & NETS ──
    {
      id: "flakes-food",
      name: "OSI artemia & spirulina flakes",
      category: "food-nets",
      price: "₹100 / pack",
      image: "/images/catalog/flakes-food.webp",
      inVendorCatalog: true,
      alt: { en: "Packed bags of green spirulina, orange artemia flakes and fish pellets on the farm wooden table", ml: "സ്പിരുലിന, ആർട്ടീമിയ ഫ്ലേക്ക് പാക്കറ്റുകൾ" },
      keywords: ["flakes food", "osi artemia flakes", "spirulina flakes", "fish food", "pellet", "തീറ്റ", "ഫ്ലേക്സ്"],
    },
    {
      id: "osi-artemia-flakes-macro",
      name: "OSI artemia flakes (close-up pack)",
      category: "food-nets",
      price: "₹100 / pack",
      image: "/images/catalog/osi-artemia-flakes-food.webp",
      inVendorCatalog: true,
      alt: { en: "Close-up texture of artemia fish food flakes", ml: "ആർട്ടീമിയ ഫ്ലേക്സ്" },
      keywords: ["osi artemia flakes", "artemia", "brine shrimp flakes", "fish food", "തീറ്റ"],
    },
    {
      id: "moina-culture",
      name: "Live moina culture",
      category: "food-nets",
      price: "₹50",
      image: "/images/catalog/moina.webp",
      inVendorCatalog: true,
      alt: { en: "Dense live moina culture in clear glass jar", ml: "ലൈവ് മൊയ്ന കൾച്ചർ" },
      keywords: ["moina", "live food", "daphnia", "fry food", "live culture", "മൊയ്ന", "തീറ്റ"],
    },
    {
      id: "moina-net",
      name: "Moina net",
      category: "food-nets",
      price: "₹60 / piece",
      image: "/images/catalog/moina-net.webp",
      inVendorCatalog: true,
      objectPosition: "center 35%",
      alt: { en: "Hand holding blue fine-mesh moina nets outdoors in front of Kerala palms and red earth", ml: "നീല മൊയ്ന വലകൾ" },
      keywords: ["moina net", "fish net", "fine mesh net", "scoop net", "blue net", "വല", "മൊയ്ന വല"],
    },
    { id: "princewean", name: "Princewean", category: "food-nets", price: "₹100 / pack", keywords: ["princewean", "fry food", "powder food", "micro feed", "fish food", "തീറ്റ"] },
    { id: "osi-artemia-capsule", name: "OSI artemia capsule", category: "food-nets", price: "₹15 / pack", keywords: ["osi artemia capsule", "artemia capsule", "brine shrimp", "hatching", "fish food", "തീറ്റ"] },

    // ── FRY & EDIBLE FISH (enquiry only — no invented photos or prices) ──
    {
      id: "ornamental-fry",
      name: "Ornamental fish fry",
      category: "fry-edible",
      keywords: ["fry", "guppy fry", "platy fry", "babies", "combo", "കുഞ്ഞുങ്ങൾ", "മീൻകുഞ്ഞുങ്ങൾ"],
    },
    {
      id: "edible-fish",
      name: "Edible fish batches",
      category: "fry-edible",
      keywords: ["edible fish", "food fish", "farming", "pond fish", "aquaculture", "ഭക്ഷ്യമത്സ്യം"],
    },
  ] as FishItem[],

  journey: {
    heading: {
      en: "From our pond to your tank",
      ml: "കുളത്തിൽ നിന്ന് നിങ്ങളുടെ ടാങ്കിലേക്ക്",
    },
    intro: {
      en: "Every stage pictured here comes straight from our own camera roll — raised outdoors in Nooluvally, checked by hand, scooped with fine mesh and settled into planted water.",
      ml: "ഇവിടെ കാണിക്കുന്ന ഓരോ ഘട്ടവും ഞങ്ങളുടെ ഫാമിൽ നിന്ന് പകർത്തിയ യഥാർത്ഥ ചിത്രങ്ങളാണ്.",
    },
    courierNoteTitle: {
      en: "Next step: courier delivery across India",
      ml: "അടുത്ത ഘട്ടം: ഇന്ത്യയിലുടനീളം കൊറിയർ",
    },
    courierNoteBody: {
      en: "Live ornamental fish are packed with oxygen for courier delivery across India. Message us on WhatsApp to confirm dispatch days, courier charges, payment methods and arrival terms for your PIN code before ordering.",
      ml: "ഇന്ത്യയിലുടനീളം കൊറിയർ വഴി ഓക്സിജൻ പാക്കിംഗിൽ മത്സ്യങ്ങൾ അയക്കുന്നു. ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് ഡിസ്പാച്ച് ദിവസങ്ങളും കൊറിയർ നിരക്കും പേയ്മെന്റ്-എത്തിച്ചേരൽ നിബന്ധനകളും വാട്സാപ്പിൽ ഉറപ്പാക്കൂ.",
    },
    steps: [
      {
        id: "raised",
        stepNumber: "01",
        title: {
          en: "Raised outdoors in Thrissur light",
          ml: "തൃശ്ശൂരിലെ വെയിലിൽ വളർത്തി",
        },
        body: {
          en: "Guppies and livebearers are photographed in sunlit glass jars right beside banana leaves and Kerala laterite soil — true daylight colour, no photo filters.",
          ml: "വാഴയിലയ്ക്കും ചുവന്ന മണ്ണിനും അരികിൽ ഗ്ലാസ് ജാറുകളിൽ പ്രകൃതിദത്ത വെളിച്ചത്തിൽ തന്നെയാണ് മീനുകളെ കാണിക്കുന്നത്.",
        },
        image: "/images/catalog/afr.webp",
        alt: {
          en: "Albino Full Red guppies swimming in a sunlit glass jar against a green banana leaf on Kerala red soil",
          ml: "കേരളത്തിലെ മണ്ണിലും വാഴയിലയ്ക്ക് മുന്നിലുമായി ഗ്ലാസ് ജാറിലുള്ള AFR ഗപ്പികൾ",
        },
        caption: {
          en: "AFR guppies · glass jar outdoors",
          ml: "AFR ഗപ്പികൾ · ഔട്ട്ഡോർ ഗ്ലാസ് ജാർ",
        },
      },
      {
        id: "checked",
        stepNumber: "02",
        title: {
          en: "Checked closely in a wet palm",
          ml: "നനഞ്ഞ കയ്യിൽ നേരിട്ട് പരിശോധിച്ച്",
        },
        body: {
          en: "Before fish are grouped for an order, fins, dorsal shape and colour are checked up close in hand.",
          ml: "ഓർഡറിനായി തിരഞ്ഞെടുക്കുന്നതിന് മുമ്പ് ചിറകുകളും നിറവും ആരോഗ്യവും കയ്യിൽ വെച്ച് നേരിട്ട് പരിശോധിക്കുന്നു.",
        },
        image: "/images/catalog/pineapple-short-body-layertail-swordtail.webp",
        alt: {
          en: "Pineapple short-body lyretail swordtail inspected gently in a wet hand above a green net",
          ml: "പച്ച വലയ്ക്ക് മുകളിൽ കയ്യിൽ വെച്ച് പരിശോധിക്കുന്ന സോഡ്‌ടെയിൽ",
        },
        caption: {
          en: "Lyretail swordtail · hand check over net",
          ml: "ലൈയർടെയിൽ സോഡ്‌ടെയിൽ · പരിശോധന",
        },
      },
      {
        id: "netted",
        stepNumber: "03",
        title: {
          en: "Scooped gently with fine mesh",
          ml: "മൃദുവായ വലയിൽ കോരിയെടുത്ത്",
        },
        body: {
          en: "Fine-mesh nets protect long ribbon tails and fragile scales as fish are separated from breeding tubs.",
          ml: "നീണ്ട വാലുകൾക്കും ചിറകുകൾക്കും കേടുപാടുകൾ വരാതിരിക്കാൻ മൃദുവായ മെഷ് വലകളാണ് ഉപയോഗിക്കുന്നത്.",
        },
        image: "/images/catalog/purple-berry-dragon.webp",
        alt: {
          en: "Purple berry dragon guppy floating calmly inside a green-rimmed fine mesh scoop net",
          ml: "വലയ്ക്കുള്ളിൽ ശാന്തമായി നീന്തുന്ന പർപ്പിൾ ബെറി ഡ്രാഗൺ ഗപ്പി",
        },
        caption: {
          en: "Purple berry dragon · fine-mesh scoop net",
          ml: "പർപ്പിൾ ബെറി ഡ്രാഗൺ · മെഷ് വല",
        },
      },
      {
        id: "settled",
        stepNumber: "04",
        title: {
          en: "Settled in calm, planted water",
          ml: "ശാന്തമായ ചെടിനിറഞ്ഞ വെള്ളത്തിലേക്ക്",
        },
        body: {
          en: "Healthy lines thrive right at home in clean planted bowls and tanks alongside live food like moina and flakes.",
          ml: "വൃത്തിയുള്ള ജലസസ്യങ്ങളുള്ള ബൗളുകളിലും ടാങ്കുകളിലും ഞങ്ങളുടെ മീനുകൾ സന്തോഷത്തോടെ വളരുന്നു.",
        },
        image: "/images/catalog/yello-tuxedo-new.webp",
        alt: {
          en: "Yellow tuxedo guppy inside a clear glass bowl surrounded by green garden foliage and rocks",
          ml: "പച്ചച്ചെടികൾക്ക് നടുവിലെ ഗ്ലാസ് ബൗളിൽ നീന്തുന്ന യെല്ലോ ടക്സീഡോ ഗപ്പി",
        },
        caption: {
          en: "Yellow tuxedo · settled in clear glass bowl",
          ml: "യെല്ലോ ടക്സീഡോ · ഗ്ലാസ് ബൗൾ",
        },
      },
    ] as JourneyStep[],
  },

  farmStory: {
    heading: {
      en: "The farm and the family behind it",
      ml: "ഫാമും ഇതിന് പിന്നിലെ കുടുംബവും",
    },
    paragraphs: [
      {
        en: "Midhula Farm Hut began from a simple personal love for keeping fish in Nooluvally, Chembuchira, and grew steadily into a family-run ornamental and edible fish farm in Thrissur.",
        ml: "തൃശ്ശൂരിലെ ചെമ്പൂച്ചിറ നൂലുവള്ളിയിൽ മത്സ്യപരിപാലനത്തോടുള്ള ഇഷ്ടത്തിൽ നിന്ന് തുടങ്ങിയതാണ് മിഥുല ഫാം ഹട്ട്. ഇന്ന് ഇത് ഒരു കുടുംബ സംരംഭമായ അലങ്കാര-ഭക്ഷ്യ മത്സ്യ ഫാമാണ്.",
      },
      {
        en: "The farm is named with affection in honor of the founder’s sister, Midhula. Alongside breeding guppies, swordtails, platies, bettas, cichlids and crayfish, the family cultures live moina, shares packed fish food, and raises edible fish.",
        ml: "സ്ഥാപകന്റെ സഹോദരി മിഥുലയുടെ ഓർമ്മയ്ക്കായി സ്നേഹപൂർവ്വമാണ് ഫാമിന് ഈ പേര് നൽകിയത്. അലങ്കാര മത്സ്യങ്ങൾക്കൊപ്പം ലൈവ് മൊയ്ന, തീറ്റ, ജലസസ്യങ്ങൾ, ഭക്ഷ്യ മത്സ്യങ്ങൾ എന്നിവയും ഇവിടെ വളർത്തുന്നു.",
      },
      {
        en: "Every photograph in this story comes straight from the farm’s own working day — blue moina nets held against Thrissur palms and hand-tied feed packets laid out on the wooden table.",
        ml: "ഈ കഥയിലെ ഓരോ ചിത്രവും ഫാമിലെ ദൈനംദിന ജോലികളിൽ നിന്നുള്ള യഥാർത്ഥ ദൃശ്യങ്ങളാണ് — തൃശ്ശൂരിലെ പച്ചപ്പിന് മുന്നിലെ മൊയ്ന വലകളും മരമേശയിലെ തീറ്റപ്പാക്കറ്റുകളും.",
      },
    ],
    primaryImage: {
      src: "/images/catalog/moina-net.webp",
      alt: {
        en: "Hand holding blue moina nets outdoors in front of Kerala palms and red laterite soil",
        ml: "കേരളത്തിലെ പച്ചപ്പിനും മണ്ണിനും മുന്നിൽ പിടിച്ച നീല മൊയ്ന വലകൾ",
      },
      caption: {
        en: "Fine moina nets outdoors in Nooluvally, Thrissur",
        ml: "നൂലുവള്ളിയിലെ ഔട്ട്ഡോർ മൊയ്ന വലകൾ",
      },
    },
    secondaryImage: {
      src: "/images/catalog/flakes-food.webp",
      alt: {
        en: "Hand-tied packets of spirulina flakes, artemia flakes and fish pellets on the farm wooden table",
        ml: "ഫാമിലെ മേശയിൽ തയ്യാറാക്കിയ മത്സ്യത്തീറ്റ പാക്കറ്റുകൾ",
      },
      caption: {
        en: "Artemia and spirulina flake packs on the farm table",
        ml: "ആർട്ടീമിയ, സ്പിരുലിന തീറ്റ പാക്കറ്റുകൾ",
      },
    },
  },

  instagramSection: {
    heading: { en: "From Instagram", ml: "ഇൻസ്റ്റാഗ്രാമിൽ നിന്ന്" },
    intro: {
      en: "Real snapshots from our farm archive. Follow @midhula_farm_hut for daily tank updates and new batches.",
      ml: "ഫാമിൽ നിന്നുള്ള യഥാർത്ഥ ദൃശ്യങ്ങൾ. പുതിയ ബാച്ചുകളും വിശേഷങ്ങളും കാണാൻ @midhula_farm_hut പിന്തുടരൂ.",
    },
    cta: {
      en: "Open @midhula_farm_hut on Instagram",
      ml: "ഇൻസ്റ്റാഗ്രാമിൽ @midhula_farm_hut തുറക്കൂ",
    },
    posts: [
      {
        id: "ig-1",
        image: "/images/catalog/afr.webp",
        alt: { en: "AFR guppies in an outdoor sunlit jar beside a banana leaf", ml: "വാഴയിലയ്ക്ക് മുന്നിലെ ജാറിലെ AFR ഗപ്പികൾ" },
        caption: { en: "AFR guppies in natural Thrissur light", ml: "പ്രകൃതിദത്ത വെളിച്ചത്തിൽ AFR ഗപ്പികൾ" },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-2",
        image: "/images/catalog/green-terror.webp",
        alt: { en: "Green terror cichlid held closely in wet hand", ml: "കയ്യിൽ വെച്ചെടുത്ത ഗ്രീൻ ടെറർ" },
        caption: { en: "Green terror close-up check", ml: "ഗ്രീൻ ടെറർ ക്ലോസപ്പ്" },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-3",
        image: "/images/catalog/jet-black.webp",
        alt: { en: "Jet black guppy silhouetted over a sunlit green water leaf", ml: "പച്ച ഇലയ്ക്ക് മുകളിലെ ജെറ്റ് ബ്ലാക്ക് ഗപ്പി" },
        caption: { en: "Jet black over pond leaf", ml: "ജല ഇലയ്ക്ക് മുകളിൽ ജെറ്റ് ബ്ലാക്ക്" },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-4",
        image: "/images/catalog/beeta.webp",
        alt: { en: "Electric blue fancy betta inside a sunlit glass jar", ml: "ഗ്ലാസ് ജാറിലെ നീല ബെറ്റ മത്സ്യം" },
        caption: { en: "Blue betta in daylight jar", ml: "നീല ഫാൻസി ബെറ്റ" },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-5",
        image: "/images/catalog/chilli-mosic-dumbo.webp",
        alt: { en: "Chilli mosaic dumbo ear guppy in wet palm", ml: "കയ്യിലെ ചില്ലി മൊസൈക് ഡംബോ ഗപ്പി" },
        caption: { en: "Chilli mosaic dumbo ear", ml: "ചില്ലി മൊസൈക് ഡംബോ" },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-6",
        image: "/images/catalog/golden-yellow-tuxedo.webp",
        alt: { en: "School of golden yellow tuxedo guppies in black breeding tub", ml: "കറുത്ത ടബിലെ ഗോൾഡൻ യെല്ലോ ടക്സീഡോ ഗപ്പികൾ" },
        caption: { en: "Golden yellow tuxedo tub", ml: "ഗോൾഡൻ യെല്ലോ ടക്സീഡോ" },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
    ] as InstagramPost[],
  },

  visitSection: {
    heading: { en: "Order and visit", ml: "ഓർഡർ ചെയ്യാനും ഫാമിൽ വരാനും" },
    intro: {
      en: "Message us directly on WhatsApp to confirm availability, courier charges to your PIN code, or plan a visit to Nooluvally.",
      ml: "മീനുകളുടെ ലഭ്യതയും കൊറിയർ നിരക്കും അറിയാനും ഫാം സന്ദർശിക്കാനും വാട്സാപ്പിൽ നേരിട്ട് മെസ്സേജ് അയക്കൂ.",
    },
    whatsappLabel: { en: "WhatsApp", ml: "വാട്സാപ്പ്" },
    whatsappCta: { en: "Chat on WhatsApp", ml: "വാട്സാപ്പിൽ ചാറ്റ് ചെയ്യൂ" },
    instagramLabel: { en: "Instagram", ml: "ഇൻസ്റ്റാഗ്രാം" },
    youtubeLabel: { en: "YouTube guides", ml: "യൂട്യൂബ് വീഡിയോകൾ" },
    addressLabel: { en: "Address", ml: "വിലാസം" },
    mapsCta: { en: "Open in Google Maps", ml: "ഗൂഗിൾ മാപ്പിൽ കാണൂ" },
    courierTag: {
      en: "Courier delivery available across India",
      ml: "ഇന്ത്യയിലുടനീളം കൊറിയർ സൗകര്യം",
    },
  },

  whyChooseUs: [
    {
      id: "outdoor",
      title: { en: "Bred in Thrissur daylight", ml: "തൃശ്ശൂരിലെ പ്രകൃതിദത്ത വെളിച്ചത്തിൽ" },
      body: {
        en: "Raised outdoors in Nooluvally ponds and tubs — hardy lines acclimatised to Kerala climate.",
        ml: "നൂലുവള്ളിയിലെ കുളങ്ങളിലും ടബുകളിലും വളർത്തിയ ആരോഗ്യമുള്ള ഇനങ്ങൾ.",
      },
    },
    {
      id: "honest-photos",
      title: { en: "No photo filters", ml: "യഥാർത്ഥ ചിത്രങ്ങൾ മാത്രം" },
      body: {
        en: "Fish are photographed straight from our jars in natural sunlight so colours match what arrives.",
        ml: "കൃത്രിമ ഫിൽട്ടറുകൾ ഇല്ലാതെ സ്വാഭാവിക വെളിച്ചത്തിലെടുത്ത യഥാർത്ഥ ഫോട്ടോകൾ.",
      },
    },
    {
      id: "oxygen-pack",
      title: { en: "Oxygen-packed courier", ml: "ഓക്സിജൻ പാക്കിംഗ് & കൊറിയർ" },
      body: {
        en: "Live ornamental fish are packed with oxygen for dispatch across Kerala and India.",
        ml: "കേരളത്തിലേക്കും ഇന്ത്യയിലുടനീളവും ഓക്സിജൻ നിറച്ച ബാഗുകളിൽ സുരക്ഷിതമായി അയക്കുന്നു.",
      },
    },
    {
      id: "direct-family",
      title: { en: "Direct family WhatsApp", ml: "കുടുംബവുമായി നേരിട്ട് വാട്സാപ്പ്" },
      body: {
        en: "No middlemen or payment guesswork — confirm stock, prices and courier charges directly with the farm.",
        ml: "ഇടനിലക്കാരില്ലാതെ ഫാമുമായി നേരിട്ട് ലഭ്യതയും നിരക്കും ഉറപ്പാക്കാം.",
      },
    },
  ],

  orderingPolicies: [
    {
      id: "packing",
      label: { en: "Packing & shipping area", ml: "പാക്കിംഗും വിതരണവും" },
      value: {
        en: "Oxygen-packed live fish courier available across Kerala & India.",
        ml: "കേരളത്തിലേക്കും ഇന്ത്യയിലുടനീളവും ഓക്സിജൻ പാക്കിംഗിൽ കൊറിയർ സൗകര്യം.",
      },
      confirmed: true,
    },
    {
      id: "dispatch",
      label: { en: "Dispatch days", ml: "ഡിസ്പാച്ച് ദിവസങ്ങൾ" },
      value: {
        en: "Confirm the next dispatch date on WhatsApp before ordering.",
        ml: "ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് അടുത്ത ഡിസ്പാച്ച് ദിവസം വാട്സാപ്പിൽ ഉറപ്പാക്കൂ.",
      },
      confirmed: false,
    },
    {
      id: "charges",
      label: { en: "Courier charges", ml: "കൊറിയർ നിരക്ക്" },
      value: {
        en: "Shared directly on WhatsApp based on your order size and PIN code.",
        ml: "ഓർഡറിന്റെ വലിപ്പവും പിൻ കോഡും അനുസരിച്ച് വാട്സാപ്പിൽ നിരക്ക് അറിയിക്കും.",
      },
      confirmed: false,
    },
    {
      id: "doa",
      label: { en: "Dead-on-arrival (DOA) & reporting", ml: "എത്തിച്ചേരൽ നിബന്ധനകൾ (DOA)" },
      value: {
        en: "Please ask for the current replacement policy and unboxing steps on WhatsApp before payment.",
        ml: "പേയ്മെന്റിന് മുമ്പ് നിലവിലെ റീപ്ലേസ്‌മെന്റ് നിബന്ധനകൾ വാട്സാപ്പിൽ ചോദിച്ചുറപ്പാക്കൂ.",
      },
      confirmed: false,
    },
    {
      id: "payment",
      label: { en: "Payment methods", ml: "പേയ്മെന്റ് രീതികൾ" },
      value: {
        en: "No online checkout on this site — confirm accepted payment methods on WhatsApp.",
        ml: "ഈ വെബ്സൈറ്റിൽ ഓൺലൈൻ പേയ്മെന്റ് ഇല്ല — വാട്സാപ്പിൽ ഉറപ്പാക്കൂ.",
      },
      confirmed: false,
    },
    {
      id: "hours",
      label: { en: "Farm visiting hours", ml: "സന്ദർശന സമയം" },
      value: {
        en: "Please confirm a visiting time on WhatsApp before driving to Nooluvally.",
        ml: "ഫാമിലേക്ക് വരുന്നതിന് മുമ്പ് വാട്സാപ്പിൽ സമയം ഉറപ്പാക്കൂ.",
      },
      confirmed: false,
    },
  ],

  galleryPreview: [
    {
      id: "gp-1",
      src: "/images/catalog/purple-berry-dragon.webp",
      alt: { en: "Purple berry dragon guppy inside a fine-mesh net", ml: "വലയ്ക്കുള്ളിലെ പർപ്പിൾ ബെറി ഡ്രാഗൺ ഗപ്പി" },
      label: { en: "Purple berry dragon", ml: "പർപ്പിൾ ബെറി ഡ്രാഗൺ" },
    },
    {
      id: "gp-2",
      src: "/images/catalog/pink-cray-fish.webp",
      alt: { en: "Valentine pink crayfish at Midhula Farm Hut", ml: "വാലന്റൈൻ പിങ്ക് ക്രേഫിഷ്" },
      label: { en: "Valentine pink crayfish", ml: "വാലന്റൈൻ പിങ്ക് ക്രേഫിഷ്" },
    },
    {
      id: "gp-3",
      src: "/images/catalog/kohasu-koi-swordtail-black-eye.webp",
      alt: { en: "Kohaku koi swordtail pair with red and white markings", ml: "കൊഹാകു കോയി സോഡ്‌ടെയിൽ" },
      label: { en: "Kohaku koi swordtail", ml: "കൊഹാകു കോയി സോഡ്‌ടെയിൽ" },
    },
    {
      id: "gp-4",
      src: "/images/catalog/midnight-platy.webp",
      alt: { en: "Midnight platy in clear water", ml: "മിഡ്നൈറ്റ് പ്ലാറ്റി" },
      label: { en: "Midnight platy", ml: "മിഡ്നൈറ്റ് പ്ലാറ്റി" },
    },
    {
      id: "gp-5",
      src: "/images/catalog/hygrophilla.webp",
      alt: { en: "Hygrophila difformis aquatic plant bunch", ml: "ഹൈഗ്രോഫില ജലസസ്യം" },
      label: { en: "Hygrophila difformis", ml: "ഹൈഗ്രോഫില" },
    },
    {
      id: "gp-6",
      src: "/images/catalog/yello-tuxedo-new.webp",
      alt: { en: "Yellow tuxedo guppy inside a glass bowl beside foliage", ml: "ഗ്ലാസ് ബൗളിലെ യെല്ലോ ടക്സീഡോ ഗപ്പി" },
      label: { en: "Yellow tuxedo", ml: "യെല്ലോ ടക്സീഡോ" },
    },
  ],

  footer: {
    note: {
      en: "Family-run ornamental and edible fish farm · Thrissur, Kerala",
      ml: "കുടുംബ സംരംഭമായ അലങ്കാര-ഭക്ഷ്യ മത്സ്യ ഫാം · തൃശ്ശൂർ, കേരളം",
    },
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${FARM_DATA.business.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildFishWhatsAppUrl(fishName: string, price?: string): string {
  const priceBit = price ? ` (${price})` : " (Ask price)";
  return buildWhatsAppUrl(
    `Hi Midhula Farm Hut, I would like to ask about ${fishName}${priceBit}. Is it available now?`
  );
}

/** Single-source-of-truth counts calculated directly from FARM_DATA.allItems */
export const TOTAL_ITEM_COUNT = FARM_DATA.allItems.length;
export const PHOTO_ITEM_COUNT = FARM_DATA.allItems.filter((i) => Boolean(i.image)).length;
export const VENDOR_CATALOG_COUNT = FARM_DATA.allItems.filter((i) => Boolean(i.inVendorCatalog)).length;
export function getCategoryCount(id: CategoryId): number {
  return FARM_DATA.allItems.filter((i) => i.category === id).length;
}

