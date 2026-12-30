export type Lang = "en" | "ml";

export interface LocalizedText {
  en: string;
  ml: string;
}

export interface FeaturedItem {
  id: string;
  name: string;
  price?: string;
  note?: LocalizedText;
  image: string;
  alt: LocalizedText;
  objectPosition?: string;
  /** True for farm-hand / outdoor jar / tub photos that showcase the farm directly */
  aspect?: "landscape" | "square" | "portrait";
}

export interface PriceRow {
  name: string;
  price: string;
}

export interface FishCategory {
  id: string;
  label: LocalizedText;
  summary: LocalizedText;
  /** Accent line matching Midhula's own WhatsApp price-list heart triad (magenta / green / cobalt) */
  accent: "magenta" | "green" | "cobalt";
  featured: FeaturedItem[];
  priceListTitle?: LocalizedText;
  priceList?: PriceRow[];
  /** For categories where real photography is not yet available (e.g. fry & edible fish) */
  enquiryOnly?: boolean;
  enquiryPrompt?: string;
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
    instagramHandle: "@midhula_farm_hut",
    instagramUrl: "https://www.instagram.com/midhula_farm_hut/",
    youtubeUrl: "https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ",
    mapsUrl: "https://maps.app.goo.gl/p2U7QPN2D6KcnkoA9",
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
    siteUrl: "https://midhulafarmhut.vercel.app",
    logoPath: "/images/brand/logo-mark.webp",
    logoPngPath: "/images/brand/logo-transparent.png",
    ogImagePath: "/images/brand/og-image.jpg",
    heroVideoPath: "/video/hero-betta.mp4",
    heroPosterPath: "/images/hero/hero-betta-poster.webp",
    heroPosterJpgPath: "/images/hero/hero-betta-poster.jpg",
  },

  nav: {
    fish: { en: "Our fish", ml: "മീനുകൾ" },
    journey: { en: "Pond to tank", ml: "യാത്ര" },
    farm: { en: "The farm", ml: "ഫാം" },
    instagram: { en: "Instagram", ml: "ഇൻസ്റ്റാഗ്രാം" },
    visit: { en: "Order & visit", ml: "ബന്ധപ്പെടൂ" },
    whatsapp: { en: "WhatsApp", ml: "വാട്സാപ്പ്" },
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
    secondaryCta: { en: "See our fish", ml: "മീനുകൾ കാണൂ" },
    posterAlt: {
      en: "Red and violet betta fish swimming with rising bubbles at Midhula Farm Hut",
      ml: "മിഥുല ഫാം ഹട്ടിലെ ചുവപ്പും വയലറ്റും നിറമുള്ള ബെറ്റ മത്സ്യം",
    },
    defaultWhatsappMessage:
      "Hi Midhula Farm Hut, I saw your homepage and would like to ask about available fish.",
  },

  fishSection: {
    heading: { en: "Our fish and farm stock", ml: "ഞങ്ങളുടെ മീനുകളും ശേഖരവും" },
    intro: {
      en: "Browse varieties from our official WhatsApp catalogue and price list. Tap any item to ask about today’s availability on WhatsApp.",
      ml: "ഞങ്ങളുടെ ഔദ്യോഗിക വാട്സാപ്പ് കാറ്റലോഗിലെയും വിലപ്പട്ടികയിലെയും ഇനങ്ങൾ കാണൂ. ഇന്നത്തെ ലഭ്യത അറിയാൻ വാട്സാപ്പിൽ ചോദിക്കാം.",
    },
    priceDisclaimer: {
      en: "Prices are from Midhula Farm Hut’s shared WhatsApp list. Please confirm current availability and courier details before ordering.",
      ml: "വിലകൾ ഫാമിന്റെ വാട്സാപ്പ് വിലപ്പട്ടിക പ്രകാരമുള്ളതാണ്. ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് ഇപ്പോഴത്തെ ലഭ്യതയും കൊറിയർ വിവരങ്ങളും വാട്സാപ്പിൽ ഉറപ്പാക്കൂ.",
    },
    askLabel: { en: "Ask about this fish", ml: "ഇതിനെക്കുറിച്ച് ചോദിക്കൂ" },
    askShort: { en: "Ask", ml: "ചോദിക്കൂ" },
    fullListToggleShow: { en: "See full WhatsApp price list", ml: "മുഴുവൻ വിലപ്പട്ടിക കാണൂ" },
    fullListToggleHide: { en: "Hide price list", ml: "വിലപ്പട്ടിക മറയ്ക്കൂ" },
    allFilterNote: {
      en: "Swipe categories to browse all fish, plants, food, fry and edible fish.",
      ml: "എല്ലാ മീനുകളും ചെടികളും തീറ്റയും കാണാൻ വിഭാഗങ്ങൾ നീക്കി നോക്കൂ.",
    },
  },

  categories: [
    {
      id: "guppies",
      label: { en: "Guppies", ml: "ഗപ്പികൾ" },
      summary: {
        en: "Outdoor-raised guppy lines photographed in sunlit glass jars and breeding tubs at the farm.",
        ml: "ഫാമിലെ വെയിലേൽക്കുന്ന ഗ്ലാസ് ജാറുകളിലും ടബുകളിലും വളർത്തുന്ന ഗപ്പി ഇനങ്ങൾ.",
      },
      accent: "green",
      featured: [
        {
          id: "afr",
          name: "AFR (Albino Full Red)",
          price: "₹150 / pair",
          image: "/images/catalog/afr.webp",
          aspect: "landscape",
          alt: {
            en: "Albino Full Red guppies in a clear glass jar backlit by a banana leaf over Kerala red soil at Midhula Farm Hut",
            ml: "വാഴയിലയുടെ പശ്ചാത്തലത്തിൽ ഗ്ലാസ് ജാറിലുള്ള AFR ഗപ്പികൾ",
          },
        },
        {
          id: "metal-red",
          name: "Metal red guppy",
          image: "/images/catalog/metal-red.webp",
          aspect: "landscape",
          alt: {
            en: "Metal red guppies swimming in an outdoor sunlit glass tank in front of a banana leaf at Midhula Farm Hut",
            ml: "വാഴയിലയ്ക്ക് മുന്നിലെ ജാറിലുള്ള മെറ്റൽ റെഡ് ഗപ്പികൾ",
          },
        },
        {
          id: "violet-king-cobra",
          name: "Violet king cobra",
          price: "₹150 / pair",
          image: "/images/catalog/vilot-king-kobra.webp",
          aspect: "landscape",
          alt: {
            en: "Violet king cobra guppies inside a sunlit glass jar on Kerala soil at Midhula Farm Hut",
            ml: "വെളിച്ചമുള്ള ഗ്ലാസ് ജാറിലെ വയലറ്റ് കിങ് കോബ്ര ഗപ്പികൾ",
          },
        },
        {
          id: "purple-berry-dragon",
          name: "Purple berry dragon",
          price: "₹180 / pair",
          image: "/images/catalog/purple-berry-dragon.webp",
          aspect: "square",
          alt: {
            en: "Purple berry dragon guppy photographed inside a green-rimmed fine mesh net over water",
            ml: "വലയ്ക്കുള്ളിൽ എടുത്ത പർപ്പിൾ ബെറി ഡ്രാഗൺ ഗപ്പിയുടെ ചിത്രം",
          },
        },
        {
          id: "chilli-mosaic-dumbo",
          name: "Chilli mosaic dumbo",
          price: "₹150 / pair",
          image: "/images/catalog/chilli-mosic-dumbo.webp",
          aspect: "landscape",
          alt: {
            en: "Chilli mosaic dumbo ear guppy resting briefly in a wet palm for close inspection",
            ml: "കയ്യിൽ വെച്ച് പരിശോധിക്കുന്ന ചില്ലി മൊസൈക് ഡംബോ ഗപ്പി",
          },
        },
        {
          id: "dark-knight-red-dragon",
          name: "Dark knight red dragon curly dorsal",
          price: "₹250 / pair",
          image: "/images/catalog/dark-knight-red-dragon-curly-dorsal.webp",
          aspect: "square",
          alt: {
            en: "Four views of Dark knight red dragon curly dorsal guppies photographed at Midhula Farm Hut",
            ml: "ഡാർക് നൈറ്റ് റെഡ് ഡ്രാഗൺ കർലി ഡോർസൽ ഗപ്പിയുടെ നാല് ദൃശ്യങ്ങൾ",
          },
        },
        {
          id: "peacock-blue",
          name: "Peacock blue",
          price: "₹120 / pair",
          image: "/images/catalog/pecoak-blue.webp",
          aspect: "square",
          alt: {
            en: "Peacock blue guppy photographed in a wet hand at Midhula Farm Hut",
            ml: "നനഞ്ഞ കയ്യിലുള്ള പീകോക്ക് ബ്ലൂ ഗപ്പി",
          },
        },
        {
          id: "golden-yellow-tuxedo",
          name: "Golden yellow tuxedo",
          price: "₹150 / pair",
          image: "/images/catalog/golden-yellow-tuxedo.webp",
          aspect: "square",
          alt: {
            en: "Overhead view of golden yellow tuxedo guppies swimming in a black farm tub",
            ml: "കറുത്ത ടബിൽ നീന്തുന്ന ഗോൾഡൻ യെല്ലോ ടക്സീഡോ ഗപ്പികൾ",
          },
        },
        {
          id: "jet-black",
          name: "Jet black",
          price: "₹150 / pair",
          image: "/images/catalog/jet-black.webp",
          aspect: "landscape",
          alt: {
            en: "Jet black guppy silhouetted over a sunlit green water leaf",
            ml: "പച്ച ഇലയ്ക്ക് മുകളിലൂടെ നീന്തുന്ന ജെറ്റ് ബ്ലാക്ക് ഗപ്പി",
          },
        },
      ],
      priceListTitle: {
        en: "All guppy varieties on WhatsApp price list",
        ml: "വാട്സാപ്പ് ലിസ്റ്റിലുള്ള എല്ലാ ഗപ്പി ഇനങ്ങളും",
      },
      priceList: [
        { name: "Peacock blue", price: "₹120 / pair" },
        { name: "Metal black lace", price: "₹120 / pair" },
        { name: "Red grass", price: "₹120 / pair" },
        { name: "Violet king cobra", price: "₹150 / pair" },
        { name: "Koi tuxedo", price: "₹150 / pair" },
        { name: "Jet black", price: "₹150 / pair" },
        { name: "See-through koi", price: "₹150 / pair" },
        { name: "AFR", price: "₹150 / pair" },
        { name: "Golden yellow tuxedo", price: "₹150 / pair" },
        { name: "Metal black", price: "₹150 / pair" },
        { name: "Japanese blue", price: "₹150 / pair" },
        { name: "Platinum red dumbo new line", price: "₹150 / pair" },
        { name: "Chilli mosaic dumbo", price: "₹150 / pair" },
        { name: "HB white", price: "₹150 / pair" },
        { name: "Red mosaic", price: "₹150 / pair" },
        { name: "Yellow pinku", price: "₹150 / pair" },
        { name: "Pandora blue mosaic", price: "₹150 / pair" },
        { name: "Blue panda", price: "₹150 / pair" },
        { name: "Red dragon", price: "₹150 / pair" },
        { name: "Purple berry dragon", price: "₹180 / pair" },
        { name: "Magenta tiger", price: "₹180 / pair" },
        { name: "Ivory green", price: "₹200 / pair" },
        { name: "Purple mosaic new", price: "₹200 / pair" },
        { name: "Red cap santa", price: "₹200 / pair" },
        { name: "Golden flamingo", price: "₹200 / pair" },
        { name: "Blue koi", price: "₹200 / pair" },
        { name: "Blue grass high dorsal", price: "₹200 / pair" },
        { name: "Platinum koi", price: "₹200 / pair" },
        { name: "Galaxy blue tail", price: "₹200 / pair" },
        { name: "AFR high dorsal Chinese line", price: "₹200 / pair" },
        { name: "Taiwan blue", price: "₹200 / pair" },
        { name: "Yellow tiger", price: "₹200 / pair" },
        { name: "Albino tuxedo dumbo", price: "₹200 / pair" },
        { name: "Black eye koi", price: "₹200 / pair" },
        { name: "HB red curly", price: "₹200 / pair" },
        { name: "Yellow mosaic", price: "₹200 / pair" },
        { name: "Snow white", price: "₹250 / pair" },
        { name: "Dark knight red dragon curly dorsal", price: "₹250 / pair" },
        { name: "Green diamond", price: "₹250 / pair" },
        { name: "Platinum koi dumbo", price: "₹250 / pair" },
        { name: "Albino koi", price: "₹250 / pair" },
        { name: "AFR white ear", price: "₹250 / pair" },
        { name: "Green santa", price: "₹250 / pair" },
        { name: "Platinum green dumbo", price: "₹300 / pair" },
        { name: "Yellow tiger swallow ribbon", price: "₹400 / pair" },
      ],
    },
    {
      id: "swordtails-platies",
      label: { en: "Swordtails & platies", ml: "സോഡ്‌ടെയിൽ & പ്ലാറ്റി" },
      summary: {
        en: "Hardy livebearers — koi, tuxedo, lyretail and balloon varieties ready for community tanks.",
        ml: "കമ്മ്യൂണിറ്റി ടാങ്കുകൾക്ക് അനുയോജ്യമായ കോയി, ടക്സീഡോ, ലയർടെയിൽ, ബലൂൺ ഇനങ്ങൾ.",
      },
      accent: "magenta",
      featured: [
        {
          id: "pineapple-short-body-swordtail",
          name: "Pineapple short-body lyretail swordtail",
          image: "/images/catalog/pineapple-short-body-layertail-swordtail.webp",
          aspect: "square",
          alt: {
            en: "Pineapple short-body lyretail swordtail held gently over a green farm net",
            ml: "പച്ച വലയ്ക്ക് മുകളിൽ കയ്യിലുള്ള പൈനാപ്പിൾ ലയർടെയിൽ സോഡ്‌ടെയിൽ",
          },
        },
        {
          id: "layertail-red-black-eye",
          name: "Layertail red black eye swordtail",
          price: "₹500 / pair",
          image: "/images/catalog/layertail-swordtail-black-eye.webp",
          aspect: "square",
          alt: {
            en: "Four views of red black-eye lyretail swordtails photographed at Midhula Farm Hut",
            ml: "റെഡ് ബ്ലാക്ക് ഐ ലയർടെയിൽ സോഡ്‌ടെയിലിന്റെ നാല് ചിത്രങ്ങൾ",
          },
        },
        {
          id: "sankekoi-swordtail",
          name: "Sankekoi swordtail",
          price: "₹250 / pair",
          image: "/images/catalog/sankekoi-swordtail.webp",
          aspect: "landscape",
          alt: {
            en: "Sankekoi swordtail with red, white and black markings",
            ml: "ചുവപ്പും വെളുപ്പും കറുപ്പും നിറങ്ങളുള്ള സാങ്കേകോയി സോഡ്‌ടെയിൽ",
          },
        },
        {
          id: "midnight-platy",
          name: "Midnight platy",
          price: "₹60 / pair",
          image: "/images/catalog/midnight-platy.webp",
          aspect: "square",
          objectPosition: "center 68%",
          alt: {
            en: "Midnight platies freshly scooped in a white mesh net",
            ml: "വെള്ള വലയിലുള്ള മിഡ്‌നൈറ്റ് പ്ലാറ്റികൾ",
          },
        },
        {
          id: "red-tuxedo-swordtail",
          name: "Red tuxedo swordtail",
          price: "₹200 / pair",
          image: "/images/catalog/red-tuxedo-swordtail.webp",
          aspect: "square",
          alt: {
            en: "Red tuxedo swordtails photographed side by side",
            ml: "റെഡ് ടക്സീഡോ സോഡ്‌ടെയിലുകൾ",
          },
        },
        {
          id: "calico-platy",
          name: "Calico platy",
          price: "₹200 / pair",
          image: "/images/catalog/calico-platy.webp",
          aspect: "square",
          alt: {
            en: "Red and black speckled calico platy",
            ml: "കലിക്കോ പ്ലാറ്റി മത്സ്യം",
          },
        },
      ],
      priceListTitle: {
        en: "All swordtail & platy prices",
        ml: "സോഡ്‌ടെയിൽ, പ്ലാറ്റി വിലപ്പട്ടിക",
      },
      priceList: [
        { name: "Red swordtail", price: "₹60 / pair" },
        { name: "Wild swordtail", price: "₹100 / pair" },
        { name: "Albino swordtail red", price: "₹150 / pair" },
        { name: "Green tuxedo swordtail", price: "₹180 / pair" },
        { name: "Calico swordtail", price: "₹200 / pair" },
        { name: "Kohasu koi swordtail", price: "₹200 / pair" },
        { name: "Berlin koi swordtail", price: "₹200 / pair" },
        { name: "Koi swordtail black eye", price: "₹200 / pair" },
        { name: "Red tuxedo swordtail", price: "₹200 / pair" },
        { name: "Pineapple swordtail", price: "₹200 / pair" },
        { name: "Wagtail swordtail", price: "₹200 / pair" },
        { name: "Sankekoi swordtail", price: "₹250 / pair" },
        { name: "Albino yellow swordtail", price: "₹250 / pair" },
        { name: "Layertail red black eye swordtail", price: "₹500 / pair" },
        { name: "Yellow swordtail", price: "₹500 / pair" },
        { name: "Red top platy", price: "₹50 / pair" },
        { name: "Mickey mouse platy", price: "₹50 / pair" },
        { name: "Midnight platy", price: "₹60 / pair" },
        { name: "Balloon platy", price: "₹60 / pair" },
        { name: "Red wagtail platy", price: "₹80 / pair" },
        { name: "Bumblebee platy", price: "₹150 / pair" },
        { name: "Fancy high fin platy", price: "₹150 / pair" },
        { name: "Neon platy", price: "₹150 / pair" },
        { name: "Red pintail platy", price: "₹200 / pair" },
        { name: "Red wagtail high fin platy", price: "₹200 / pair" },
        { name: "Red wagtail pintail platy", price: "₹200 / pair" },
        { name: "Calico platy", price: "₹200 / pair" },
        { name: "Mickey mouse high fin platy", price: "₹250 / pair" },
        { name: "Red top wagtail pintail platy", price: "₹500 / pair" },
      ],
    },
    {
      id: "betta-zebra",
      label: { en: "Betta & zebra", ml: "ബെറ്റ & സീബ്ര" },
      summary: {
        en: "Show bettas kept in clear jars and active zebra danio lines including veiltails.",
        ml: "ക്ലിയർ ജാറുകളിലെ ബെറ്റകളും വെയ്ൽടെയിൽ ഉൾപ്പെടെയുള്ള സീബ്രാ മത്സ്യങ്ങളും.",
      },
      accent: "cobalt",
      featured: [
        {
          id: "blue-betta",
          name: "Fancy betta",
          price: "₹150–200 / pair",
          image: "/images/catalog/beeta.webp",
          aspect: "landscape",
          alt: {
            en: "Blue fancy betta flaring inside a sunlit glass jar at Midhula Farm Hut",
            ml: "ഗ്ലാസ് ജാറിനുള്ളിലെ നീല ഫാൻസി ബെറ്റ",
          },
        },
        {
          id: "galaxy-plakat-betta",
          name: "Galaxy multicolour plakat betta",
          price: "₹400–500 / pair",
          image: "/images/catalog/galaxy-multicolour-plakart-betta.webp",
          aspect: "square",
          alt: {
            en: "Three views of a galaxy multicolour plakat betta held in a wet palm at Midhula Farm Hut",
            ml: "നനഞ്ഞ കയ്യിലുള്ള ഗാലക്സി മൾട്ടികളർ പ്ലക്കാട്ട് ബെറ്റ",
          },
        },
        {
          id: "parrot-green-veiltail-zebra",
          name: "Parrot green veiltail zebra",
          price: "₹350 / pair",
          image: "/images/catalog/parrot-green-vailtail-zebra.webp",
          aspect: "square",
          objectPosition: "center 48%",
          alt: {
            en: "Bright parrot green veiltail zebra danio photographed in palm over a blue tub",
            ml: "നീല ടബിന് മുകളിൽ കയ്യിലുള്ള പാരറ്റ് ഗ്രീൻ വെയ്ൽടെയിൽ സീബ്ര",
          },
        },
        {
          id: "yellow-veiltail-zebra",
          name: "Yellow veiltail zebra",
          price: "₹400 / pair",
          image: "/images/catalog/yellow-vailtail-zebra.webp",
          aspect: "square",
          alt: {
            en: "Yellow veiltail zebra danio with flowing fins",
            ml: "യെല്ലോ വെയ്ൽടെയിൽ സീബ്രാ മത്സ്യം",
          },
        },
      ],
      priceListTitle: {
        en: "All betta & zebra prices",
        ml: "ബെറ്റ, സീബ്ര വിലപ്പട്ടിക",
      },
      priceList: [
        { name: "Milky white dumbo OHM betta", price: "₹150–300 / pair" },
        { name: "Fancy betta", price: "₹150–200 / pair" },
        { name: "Galaxy multicolour plakat betta", price: "₹400–500 / pair" },
        { name: "Wild blue zebra", price: "₹10 / piece" },
        { name: "Golden zebra", price: "₹12 / piece" },
        { name: "Yellow zebra", price: "₹20 / piece" },
        { name: "Dark green zebra", price: "₹25 / piece" },
        { name: "Blue veiltail zebra", price: "₹250 / pair" },
        { name: "Golden veiltail zebra", price: "₹250 / pair" },
        { name: "Parrot green veiltail zebra", price: "₹350 / pair" },
        { name: "Fluorescent green veiltail zebra", price: "₹350 / pair" },
        { name: "Yellow veiltail zebra", price: "₹400 / pair" },
        { name: "Red veiltail zebra", price: "₹500 / pair" },
      ],
    },
    {
      id: "cichlids-inverts",
      label: { en: "Cichlids, angel & crayfish", ml: "സിക്ലിഡ് & ക്രേഫിഷ്" },
      summary: {
        en: "Polar blue parrots, green terrors, zebra convicts, angelfish, freshwater shrimp and crayfish.",
        ml: "പോളാർ ബ്ലൂ പാരറ്റ്, ഗ്രീൻ ടെറർ, സീബ്രാ കോൺവിക്റ്റ്, എയ്ഞ്ചൽ ഫിഷ്, ക്രേഫിഷ്, ചെമ്മീൻ.",
      },
      accent: "cobalt",
      featured: [
        {
          id: "green-terror",
          name: "Green terror",
          price: "₹600 / pair",
          image: "/images/catalog/green-terror.webp",
          aspect: "landscape",
          alt: {
            en: "Iridescent green terror cichlid inspected closely in hand at Midhula Farm Hut",
            ml: "കയ്യിൽ വെച്ചെടുത്ത ഗ്രീൻ ടെറർ സിക്ലിഡ്",
          },
        },
        {
          id: "polar-blue",
          name: "Polar blue parrot",
          price: "₹300 / pair",
          image: "/images/catalog/polar-blue.webp",
          aspect: "square",
          alt: {
            en: "Four views of striped polar blue parrot cichlids photographed at Midhula Farm Hut",
            ml: "പോളാർ ബ്ലൂ പാരറ്റ് സിക്ലിഡുകളുടെ നാല് ദൃശ്യങ്ങൾ",
          },
        },
        {
          id: "valentine-pink-crayfish",
          name: "Valentine pink crayfish",
          price: "₹500 / pair",
          image: "/images/catalog/pink-cray-fish.webp",
          aspect: "square",
          objectPosition: "center 40%",
          alt: {
            en: "Valentine pink freshwater crayfish resting on farm mesh netting with aquatic plants",
            ml: "ഫാമിലെ വലയ്ക്ക് മുകളിലുള്ള വാലന്റൈൻ പിങ്ക് ക്രേഫിഷ്",
          },
        },
        {
          id: "electric-blue-crayfish",
          name: "Electric blue crayfish",
          price: "₹500 / pair",
          image: "/images/catalog/blue-crayfish.webp",
          aspect: "landscape",
          alt: {
            en: "Electric blue freshwater crayfish over gravel",
            ml: "ഇലക്ട്രിക് ബ്ലൂ ക്രേഫിഷ്",
          },
        },
        {
          id: "red-jewel",
          name: "Red jewel cichlid",
          price: "₹400 / pair",
          image: "/images/catalog/red-jewel.webp",
          aspect: "landscape",
          alt: {
            en: "Two speckled red jewel cichlids against a dark planted background",
            ml: "റെഡ് ജുവൽ സിക്ലിഡുകൾ",
          },
        },
        {
          id: "angel",
          name: "Angelfish (marble / platinum / blue)",
          price: "₹20–50 / piece",
          image: "/images/catalog/angel.webp",
          aspect: "square",
          alt: {
            en: "Freshwater angelfish photographed in a planted tank",
            ml: "പ്ലാന്റഡ് ടാങ്കിലെ എയ്ഞ്ചൽ ഫിഷ്",
          },
        },
      ],
      priceListTitle: {
        en: "Cichlids, angelfish, shrimp & crayfish prices",
        ml: "സിക്ലിഡ്, എയ്ഞ്ചൽ, ചെമ്മീൻ, ക്രേഫിഷ് വിലകൾ",
      },
      priceList: [
        { name: "Polar blue parrot pair", price: "₹300 / pair" },
        { name: "Polar white parrot pair", price: "₹400 / pair" },
        { name: "Blue zebra convict", price: "₹400 / pair" },
        { name: "White zebra convict", price: "₹400 / pair" },
        { name: "Red jewel", price: "₹400 / pair" },
        { name: "Green terror", price: "₹600 / pair" },
        { name: "Marble angel", price: "₹20–50 / piece" },
        { name: "Platinum white angel", price: "₹20–50 / piece" },
        { name: "Blue angel", price: "₹20–50 / piece" },
        { name: "Freshwater shrimp (red / yellow / blue / black)", price: "₹50 / piece" },
        { name: "Red crayfish", price: "₹350 / pair" },
        { name: "White crayfish", price: "₹350 / pair" },
        { name: "Valentine pink crayfish", price: "₹500 / pair" },
        { name: "Electric blue crayfish", price: "₹500 / pair" },
      ],
    },
    {
      id: "plants-food",
      label: { en: "Plants, food & nets", ml: "ചെടികൾ, തീറ്റ & വല" },
      summary: {
        en: "Aquatic plants from outdoor water tubs, packed artemia and spirulina flakes, live moina and fine nets.",
        ml: "ജലസസ്യങ്ങൾ, ആർട്ടീമിയ/സ്പിരുലിന ഫ്ലേക്കുകൾ, ലൈവ് മൊയ്ന, മൊയ്ന വലകൾ.",
      },
      accent: "green",
      featured: [
        {
          id: "flakes-food",
          name: "Osi artemia & spirulina flakes",
          price: "₹100 / pack",
          image: "/images/catalog/flakes-food.webp",
          aspect: "landscape",
          alt: {
            en: "Packed bags of green spirulina, orange artemia flakes and fish pellets on a wooden table at Midhula Farm Hut",
            ml: "മരമേശയിൽ തയ്യാറാക്കിയ സ്പിരുലിന, ആർട്ടീമിയ ഫ്ലേക്ക് പാക്കറ്റുകൾ",
          },
        },
        {
          id: "moina-net",
          name: "Moina net",
          price: "₹60 / piece",
          image: "/images/catalog/moina-net.webp",
          aspect: "square",
          objectPosition: "center 35%",
          alt: {
            en: "Hand holding blue fine-mesh moina nets outdoors in front of Kerala greenery and red earth",
            ml: "കേരളത്തിലെ പച്ചപ്പിനും മണ്ണിനും മുന്നിൽ പിടിച്ച നീല മൊയ്ന വലകൾ",
          },
        },
        {
          id: "moina",
          name: "Live moina culture",
          image: "/images/catalog/moina.webp",
          aspect: "square",
          alt: {
            en: "Dense live moina culture inside a clear glass container",
            ml: "ഗ്ലാസ് പാത്രത്തിലെ ലൈവ് മൊയ്ന കൾച്ചർ",
          },
        },
        {
          id: "hygrophila",
          name: "Hygrophila difformis",
          price: "₹50 / pack",
          image: "/images/catalog/hygrophilla.webp",
          aspect: "square",
          alt: {
            en: "Bright green Hygrophila difformis growing outdoors in calm pond water",
            ml: "കുളത്തിലെ തെളിഞ്ഞ വെള്ളത്തിൽ വളരുന്ന ഹൈഗ്രോഫില ചെടി",
          },
        },
        {
          id: "foxtail",
          name: "Foxtail",
          price: "₹50 / pack",
          image: "/images/catalog/foxtail.webp",
          aspect: "landscape",
          alt: {
            en: "Fresh green foxtail aquatic plant strands",
            ml: "പച്ചനിറമുള്ള ഫോക്സ്ടെയിൽ ജലസസ്യം",
          },
        },
        {
          id: "anubias-nano",
          name: "Anubias nano",
          price: "₹100 / pack",
          image: "/images/catalog/anubias-nano.webp",
          aspect: "square",
          alt: {
            en: "Compact green Anubias nano clump held in hand",
            ml: "കയ്യിൽ പിടിച്ച അനൂബിയാസ് നാനോ ചെടി",
          },
        },
      ],
      priceListTitle: {
        en: "Water plants, fish food & net prices",
        ml: "ജലസസ്യങ്ങൾ, തീറ്റ, വല വിലകൾ",
      },
      priceList: [
        { name: "Foxtail", price: "₹50 / pack" },
        { name: "Water cabbage", price: "₹50 / pack" },
        { name: "Guppy grass", price: "₹50 / pack" },
        { name: "Amazon sword", price: "₹50 / pack" },
        { name: "Hygrophila difformis", price: "₹50 / pack" },
        { name: "Pearl weed", price: "₹50 / pack" },
        { name: "Vallisneria", price: "₹50 / pack" },
        { name: "Cabomba", price: "₹50 / pack" },
        { name: "Red cabomba", price: "₹70 / pack" },
        { name: "Christmas moss", price: "₹100 / pack" },
        { name: "Anubias nano", price: "₹100 / pack" },
        { name: "Java fern", price: "₹100 / pack" },
        { name: "Osi artemia flakes", price: "₹100 / pack" },
        { name: "Princewean", price: "₹100 / pack" },
        { name: "Osi artemia capsule", price: "₹15 / pack" },
        { name: "Moina net", price: "₹60 / piece" },
      ],
    },
    {
      id: "fry-edible",
      label: { en: "Fry & edible fish", ml: "മീൻകുഞ്ഞുങ്ങളും ഭക്ഷ്യമത്സ്യങ്ങളും" },
      summary: {
        en: "We also raise ornamental fry and edible fish at the farm. Photos and batch details aren’t published here yet — message us directly on WhatsApp to check what’s swimming this week.",
        ml: "അലങ്കാര മത്സ്യക്കുഞ്ഞുങ്ങളെയും ഭക്ഷ്യ മത്സ്യങ്ങളെയും ഞങ്ങളുടെ ഫാമിൽ വളർത്തുന്നു. ഇതിന്റെ ചിത്രങ്ങളും ബാച്ച് വിവരങ്ങളും അറിയാൻ നേരിട്ട് വാട്സാപ്പിൽ ബന്ധപ്പെടൂ.",
      },
      accent: "magenta",
      enquiryOnly: true,
      enquiryPrompt: "Fry and edible fish batches",
      featured: [],
    },
  ] as FishCategory[],

  journey: {
    heading: { en: "From our pond to your tank", ml: "കുളത്തിൽ നിന്ന് നിങ്ങളുടെ ടാങ്കിലേക്ക്" },
    intro: {
      en: "Every stage pictured here comes straight from our own camera roll — no staged packing shots, just how fish are raised, checked, and netted at Nooluvally.",
      ml: "ഇവിടെ കാണിക്കുന്ന ഓരോ ഘട്ടവും ഞങ്ങളുടെ ഫാമിൽ നിന്ന് പകർത്തിയ യഥാർത്ഥ ചിത്രങ്ങളാണ്.",
    },
    courierNoteTitle: {
      en: "Next step: courier delivery across India",
      ml: "അടുത്ത ഘട്ടം: ഇന്ത്യയിലുടനീളം കൊറിയർ",
    },
    courierNoteBody: {
      en: "Live ornamental fish are dispatched by courier across India. Packing photos aren’t included in this set yet — message us on WhatsApp for dispatch days and courier details for your PIN code.",
      ml: "ഇന്ത്യയിലുടനീളം കൊറിയർ വഴി മത്സ്യങ്ങൾ അയക്കുന്നു. പാക്കിംഗ് ചിത്രങ്ങൾ ഇതുവരെ ചേർത്തിട്ടില്ല; നിങ്ങളുടെ പിൻ കോഡിലേക്കുള്ള കൊറിയർ വിവരങ്ങൾ വാട്സാപ്പിൽ ചോദിക്കൂ.",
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
          en: "Guppies and livebearers are shown in sunlit glass jars right beside banana leaves and Kerala laterite soil — true daylight colour, zero tank filters.",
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
          ml: "ലയർടെയിൽ സോഡ്‌ടെയിൽ · പരിശോധന",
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
      en: "Real snapshots from our WhatsApp and farm archive. Follow @midhula_farm_hut for daily tank updates and new batches.",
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
        alt: {
          en: "AFR guppies in an outdoor sunlit jar beside a banana leaf",
          ml: "വാഴയിലയ്ക്ക് മുന്നിലെ ജാറിലെ AFR ഗപ്പികൾ",
        },
        caption: {
          en: "AFR guppies in natural Thrissur light",
          ml: "പ്രകൃതിദത്ത വെളിച്ചത്തിൽ AFR ഗപ്പികൾ",
        },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-2",
        image: "/images/catalog/green-terror.webp",
        alt: {
          en: "Green terror cichlid held closely in wet hand",
          ml: "കയ്യിൽ വെച്ചെടുത്ത ഗ്രീൻ ടെറർ",
        },
        caption: {
          en: "Green terror close-up check",
          ml: "ഗ്രീൻ ടെറർ ക്ലോസപ്പ്",
        },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-3",
        image: "/images/catalog/jet-black.webp",
        alt: {
          en: "Jet black guppy silhouetted over a sunlit green water leaf",
          ml: "പച്ച ഇലയ്ക്ക് മുകളിലെ ജെറ്റ് ബ്ലാക്ക് ഗപ്പി",
        },
        caption: {
          en: "Jet black over pond leaf",
          ml: "ജല ഇലയ്ക്ക് മുകളിൽ ജെറ്റ് ബ്ലാക്ക്",
        },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-4",
        image: "/images/catalog/beeta.webp",
        alt: {
          en: "Electric blue fancy betta inside a sunlit glass jar",
          ml: "ഗ്ലാസ് ജാറിലെ നീല ബെറ്റ മത്സ്യം",
        },
        caption: {
          en: "Blue betta in daylight jar",
          ml: "നീല ഫാൻസി ബെറ്റ",
        },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-5",
        image: "/images/catalog/chilli-mosic-dumbo.webp",
        alt: {
          en: "Chilli mosaic dumbo ear guppy in wet palm",
          ml: "കയ്യിലെ ചില്ലി മൊസൈക് ഡംബോ ഗപ്പി",
        },
        caption: {
          en: "Chilli mosaic dumbo ear",
          ml: "ചില്ലി മൊസൈക് ഡംബോ",
        },
        url: "https://www.instagram.com/midhula_farm_hut/",
      },
      {
        id: "ig-6",
        image: "/images/catalog/golden-yellow-tuxedo.webp",
        alt: {
          en: "School of golden yellow tuxedo guppies in black breeding tub",
          ml: "കറുത്ത ടബിലെ ഗോൾഡൻ യെല്ലോ ടക്സീഡോ ഗപ്പികൾ",
        },
        caption: {
          en: "Golden yellow tuxedo tub",
          ml: "ഗോൾഡൻ യെല്ലോ ടക്സീഡോ",
        },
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
  const priceBit = price ? ` (${price} on your list)` : "";
  return buildWhatsAppUrl(
    `Hi Midhula Farm Hut, I would like to ask about ${fishName}${priceBit}. Is it available now?`
  );
}
