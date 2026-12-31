import { withBasePath } from "@/lib/basePath";

export interface MenuProductItem {
  name: string;
  href: string;
  image: string;
}

export interface ProductSlide {
  id: string;
  tag: string;
  name: string;
  nameLines?: string[];
  bottleImage: string;
  drinkImage: string;
  href: string;
  darkText?: boolean;
}

export interface NewsArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
}

export interface BrandItem {
  name: string;
  image: string;
  href: string;
}

export const MENU_PRODUCTS: MenuProductItem[] = [
  { name: "Mineral Water", href: "/products/mineral-water", image: withBasePath("/images/hero-slider/water2.png") },
  { name: "Natural Ginger", href: "/products/natural-ginger", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
  { name: "MintLime", href: "/products/mintlime", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
  { name: "Natural Lime", href: "/products/natural-lime", image: withBasePath("/images/hero-slider/mockup-lime.png") },
];

export const PRODUCT_SLIDES: ProductSlide[] = [
  {
    id: "rc-cola",
    tag: "The Liyas",
    name: "Mineral Water",
    bottleImage: withBasePath("/images/main2.png"),
    drinkImage: withBasePath("/images/hero-slider/drop1.png"),
    href: "/products/mineral-water",
  },
  {
    id: "rc-cola-zero",
    tag: "Refreshing ",
    name: "natural Lime",
    bottleImage: withBasePath("/images/hero-slider/mockup-lime.png"),
    drinkImage: withBasePath("/images/hero-slider/lemon3.png"),
    href: "/products/natural-lime",
    darkText: true,
  },
  {
    id: "royal-crown-cola",
    tag: "Minty Freshness",
    name: "Mintlime",
    bottleImage: withBasePath("/images/hero-slider/mockup-mint-lime.png"),
    drinkImage: withBasePath("/images/hero-slider/mintlime2.png"),
    href: "/products/mintlime",
  },
  {
    id: "rc-refresher-bitter-lemon",
    tag: "Ginger Zest",
    name: "Ginger",
    bottleImage: withBasePath("/images/hero-slider/ginger-mockup.png"),
    drinkImage: withBasePath("/images/hero-slider/ginger1.png"),
    href: "/products/natural-ginger",
  }
];

export interface ProductDetailData {
  slug: string;
  name: string;
  titleLines: [string, string];
  shortTitle: string;
  bottleImage: string;
  themeColor: string;
  cardBg: string;
  description: string;
  nutrition: Array<{ label: string; value: string }>;
  sizes: Array<{ name: string; size: string; image: string }>;
  marquee: Array<{ word: string; color: string; image: string }>;
}

export const PRODUCT_DETAILS: ProductDetailData[] = [
  {
    slug: "mineral-water",
    name: "Mineral Water",
    titleLines: ["Mineral", "Water"],
    shortTitle: "Mineral Water",
    bottleImage: withBasePath("/images/hero-slider/water2.png"),
    themeColor: "#000E47",
    cardBg: "#3CC5DA",
    description:
      "Pure, naturally balanced mineral water sourced and bottled with precision by Liyas Minerals. Crisp, clean, and enriched with essential natural minerals for effortless daily hydration. Best served chilled.",
    nutrition: [
      { label: "Energy Value", value: "0kcal" },
      { label: "Total Fat", value: "0g" },
      { label: "Carbohydrates", value: "0g" },
      { label: "Protein", value: "0g" },
      { label: "Minerals / TDS", value: "Balanced" },
    ],
    sizes: [
      { name: "Mineral Water", size: "0.33L", image: withBasePath("/images/hero-slider/water2.png") },
      { name: "Mineral Water", size: "0.5L", image: withBasePath("/images/hero-slider/water2.png") },
      { name: "Mineral Water", size: "1L", image: withBasePath("/images/hero-slider/water2.png") },
      { name: "Mineral Water", size: "2L", image: withBasePath("/images/hero-slider/water2.png") },
    ],
    marquee: [
      { word: "Refreshment", color: "#3CC5DA", image: withBasePath("/images/hero-slider/water2.png") },
      { word: "Pure", color: "#000E47", image: withBasePath("/images/hero-slider/waterm1.png") },
      { word: "Crisp", color: "#024A10", image: withBasePath("/images/hero-slider/water2.png") },
    ],
  },
  {
    slug: "natural-ginger",
    name: "Natural Ginger",
    titleLines: ["Natural", "Ginger"],
    shortTitle: "Natural Ginger",
    bottleImage: withBasePath("/images/hero-slider/ginger-mockup.png"),
    themeColor: "#8A4B0E",
    cardBg: "#D99126",
    description:
      "Zesty & energizing Natural Ginger crafted with fresh ginger root extract, pure water, natural lemon juice, Vitamin C, and organic cane sugar. A bold, warming refreshment best served ice cold.",
    nutrition: [
      { label: "Energy Value", value: "38kcal" },
      { label: "Total Fat", value: "0g" },
      { label: "Carbohydrates", value: "9.2g" },
      { label: "Protein", value: "0g" },
      { label: "Vitamin C", value: "25mg" },
    ],
    sizes: [
      { name: "Natural Ginger", size: "0.25L", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
      { name: "Natural Ginger", size: "0.33L", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
      { name: "Natural Ginger", size: "0.5L", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
      { name: "Natural Ginger", size: "1L", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
      { name: "Natural Ginger", size: "1.5L", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
    ],
    marquee: [
      { word: "Energizing", color: "#9B5A1A", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
      { word: "Zesty", color: "#07521A", image: withBasePath("/images/hero-slider/ginger1.png") },
      { word: "Natural", color: "#B07D3A", image: withBasePath("/images/hero-slider/ginger-mockup.png") },
    ],
  },
  {
    slug: "mintlime",
    name: "MintLime",
    titleLines: ["Liyas", "MintLime"],
    shortTitle: "MintLime",
    bottleImage: withBasePath("/images/hero-slider/mockup-mint-lime.png"),
    themeColor: "#024A10",
    cardBg: "#175923",
    description:
      "A cooling fusion of natural lime juice, fresh mint leaves extract, pure spring water, and Vitamin C. Crafted for crisp, garden-fresh revitalization in every sip. Best served cold.",
    nutrition: [
      { label: "Energy Value", value: "36kcal" },
      { label: "Total Fat", value: "0g" },
      { label: "Carbohydrates", value: "8.8g" },
      { label: "Protein", value: "0g" },
      { label: "Vitamin C", value: "30mg" },
    ],
    sizes: [
      { name: "MintLime", size: "0.25L", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
      { name: "MintLime", size: "0.33L", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
      { name: "MintLime", size: "0.5L", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
      { name: "MintLime", size: "1L", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
      { name: "MintLime", size: "1.5L", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
    ],
    marquee: [
      { word: "Refreshing", color: "#175923", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
      { word: "Cooling", color: "#024A10", image: withBasePath("/images/hero-slider/mintlime2.png") },
      { word: "Crisp", color: "#2C7A26", image: withBasePath("/images/hero-slider/mockup-mint-lime.png") },
    ],
  },
  {
    slug: "natural-lime",
    name: "Natural Lime",
    titleLines: ["Natural", "Lime"],
    shortTitle: "Natural Lime",
    bottleImage: withBasePath("/images/hero-slider/mockup-lime.png"),
    themeColor: "#1E6B1A",
    cardBg: "#5AA322",
    description:
      "Crisp & tangy Natural Lime made with fresh lime juice, pure spring water, natural citrus extract, Vitamin C, and natural lime oils. Bright, revitalizing citrus refreshment crafted for every moment.",
    nutrition: [
      { label: "Energy Value", value: "35kcal" },
      { label: "Total Fat", value: "0g" },
      { label: "Carbohydrates", value: "8.5g" },
      { label: "Protein", value: "0g" },
      { label: "Vitamin C", value: "30mg" },
    ],
    sizes: [
      { name: "Natural Lime", size: "0.25L", image: withBasePath("/images/hero-slider/mockup-lime.png") },
      { name: "Natural Lime", size: "0.33L", image: withBasePath("/images/hero-slider/mockup-lime.png") },
      { name: "Natural Lime", size: "0.5L", image: withBasePath("/images/hero-slider/mockup-lime.png") },
      { name: "Natural Lime", size: "1L", image: withBasePath("/images/hero-slider/mockup-lime.png") },
      { name: "Natural Lime", size: "1.5L", image: withBasePath("/images/hero-slider/mockup-lime.png") },
    ],
    marquee: [
      { word: "Tangy", color: "#2C7A26", image: withBasePath("/images/hero-slider/mockup-lime.png") },
      { word: "Fresh", color: "#024A10", image: withBasePath("/images/hero-slider/lime.png") },
      { word: "Crisp", color: "#44A82B", image: withBasePath("/images/hero-slider/mockup-lime.png") },
    ],
  },
];

export function getProductBySlug(slug?: string): ProductDetailData {
  if (!slug) return PRODUCT_DETAILS[0];
  const found = PRODUCT_DETAILS.find((p) => p.slug === slug);
  return found ?? PRODUCT_DETAILS[0];
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "news-1",
    category: "Brand History",
    date: "16/11/2027",
    title: "Collaboration, Trust, and Shared Moments!",
    excerpt:
      "We would like to thank DOKU.TECH for their trust and for continuously choosing our products as part of this important event celebrating technology and innovation.…",
    image: withBasePath("/images/901531336_18603442945070337_1724471685770866912_n-1024x683.jpg"),
    href: "#news",
  },
  {
    id: "news-2",
    category: "Brand History",
    date: "25/09/2027",
    title: "Liyas Minerals – Ready for Global Markets.",
    excerpt:
      "From Kosovo to international markets. 🌍 Liyas Minerals will be part of SIAL Paris 2027—an opportunity to showcase our expertise, production capabilities, and product portfolio…",
    image: withBasePath("/images/Screenshot-2027-09-25-124649.png"),
    href: "#news",
  },
  {
    id: "news-3",
    category: "Brand History",
    date: "14/09/2027",
    title: "Liyas Minerals Welcomes Investors from the Middle East",
    excerpt:
      "Liyas Minerals LLC had the pleasure of welcoming today, at the new Trepika Water factory in Doganaj, Kaçanik, a high-level delegation of investors from Saudi…",
    image: withBasePath("/images/0A5A3613-1024x674.jpg"),
    href: "#news",
  },
  {
    id: "news-4",
    category: "Brand History",
    date: "14/09/2027",
    title: "Liyas Minerals mirëpret investitorë nga Lindja e Mesme",
    excerpt:
      "Liyas Minerals LLC pati kënaqësinë që sot, në fabrikën e re të Ujit Trepika në Doganaj të Kaçanikut, të mirëpresë një delegacion të nivelit të…",
    image: withBasePath("/images/0A5A3613-1024x674.jpg"),
    href: "#news",
  },
  {
    id: "news-5",
    category: "Brand History",
    date: "09/03/2027",
    title: "Liyas Minerals at Doku.Tech 2025!",
    excerpt:
      "We’re excited to announce our participation at Doku.Tech — the most innovative event in the region merging technology and creativity! Our drinks brought the official…",
    image: withBasePath("/images/527359456_18494674735070337_2938775446898491251_n-1024x683.jpg"),
    href: "#news",
  },
  {
    id: "news-6",
    category: "Brand History",
    date: "09/03/2027",
    title: "Liyas Minerals LLC at ANUGA 2025 – Let’s Meet in Cologne!",
    excerpt:
      "We are thrilled to announce that Liyas Minerals LLC will be exhibiting at ANUGA 2025, one of the world’s leading trade fairs for food and beverages. Hall 02.1…",
    image: withBasePath("/images/Group-35561.jpg"),
    href: "#news",
  },
  {
    id: "news-7",
    category: "Brand History",
    date: "09/03/2027",
    title:
      "Cineplexx and Frostea bring excitement and refreshment with a special “Treasure Hunt” at “Xhemail Mustafa” school!",
    excerpt:
      "The students of “Xhemail Mustafa” elementary school experienced an unforgettable day filled with fun, surprises, and prizes, thanks to a special activity organized by Cineplexx…",
    image: withBasePath("/images/122222222.jpg"),
    href: "#news",
  },
  {
    id: "news-8",
    category: "Brand History",
    date: "09/03/2027",
    title:
      "Frostea, the refreshment that’s taking over summer in Prishtina and Fushë Kosovë!",
    excerpt:
      "The summer vibe in Prishtina and Fushë Kosovë this season has one name — Frostea! Known for its unique taste and refreshing coolness, Frostea is…",
    image: withBasePath("/images/IMG_2702-860x319-1.webp"),
    href: "#news",
  },
  {
    id: "news-9",
    category: "Brand History",
    date: "05/02/2027",
    title: "Movie moments, a taste of freshness!",
    excerpt:
      "Smiling kids, endless fun, and Frostea always by their side to make the Cineplexx Cinema experience even more enjoyable. Because every great movie deserves a refreshing…",
    image: withBasePath("/images/child7-609x1024.jpg"),
    href: "#news",
  },
  {
    id: "news-10",
    category: "Brand History",
    date: "05/12/2025",
    title: "Liyas Minerals Hosts Delegation from the U.S. Embassy in Kosovo",
    excerpt:
      "At the Liyas Minerals premises in Gjilan, owner Fejzulla Mustafa welcomed a delegation from the U.S. Embassy Pristina, Kosovo. During the visit, Economic Officer Ms.…",
    image: withBasePath("/images/594644955_122232905204146962_8322598637933960376_n-1024x768.jpg"),
    href: "#news",
  },
  {
    id: "news-11",
    category: "Brand History",
    date: "27/10/2025",
    title: "Liyas Minerals LLC to Showcase at Interfood & Drink 2025 in Sofia",
    excerpt:
      "Liyas Minerals LLC is proud to announce its participation in the prestigious Interfood & Drink 2025 exhibition, taking place in Sofia, Bulgaria from November 12 to 15, 2025. As a…",
    image: withBasePath("/images/2-683x1024.png"),
    href: "#news",
  },
  {
    id: "news-12",
    category: "Brand History",
    date: "04/06/2025",
    title: "Visit of the Czech Ambassador to Kosovo",
    excerpt:
      "Today we had the honor and pleasure to welcome in our company premises the Ambassador of the Czech Republic to Kosovo, Mr. Bohumil Mazánek, together…",
    image: withBasePath("/images/news-1-1024x1024.webp"),
    href: "#news",
  },
  {
    id: "news-13",
    category: "Brand History",
    date: "04/06/2025",
    title: "RC Cola and Frostea Now in Greece!",
    excerpt:
      "Liyas Minerals, the beverage production company in Gjilan and leader in the domestic soft drinks market, continues its successful international expansion! Two of our main…",
    image: withBasePath("/images/news-2.webp"),
    href: "#news",
  },
  {
    id: "news-14",
    category: "Brand History",
    date: "04/06/2025",
    title: "Exciting News! Liyas Minerals at Food Expo 2025",
    excerpt:
      "Liyas Minerals LLC is thrilled to announce that we will be exhibiting at Food Expo 2025! Join us as we showcase our latest beverage innovations…",
    image: withBasePath("/images/news-3-768x1024.webp"),
    href: "#news",
  },
  {
    id: "news-15",
    category: "Brand History",
    date: "04/06/2025",
    title: "Participation in Food Expo Greece",
    excerpt:
      "We are excited to announce our participation in Food Expo Greece, the largest food and beverage industry fair in Southeast Europe! This prestigious event brings…",
    image: withBasePath("/images/news-4.webp"),
    href: "#news",
  },
  {
    id: "news-16",
    category: "Brand History",
    date: "04/06/2025",
    title: "New Production Line: A Significant Achievement in Our Growth",
    excerpt:
      "Liyas Minerals LLC is proud to announce a significant achievement in our company’s growth journey. We have successfully installed and commissioned a new modern production…",
    image: withBasePath("/images/news-5-1024x768.webp"),
    href: "#news",
  },
  {
    id: "news-17",
    category: "Brand History",
    date: "04/06/2025",
    title: "Liyas Minerals’s Commitment to Sustainable Development",
    excerpt:
      "Liyas Minerals LLC is proud to announce our comprehensive initiative for sustainable development, marking a significant step forward in our commitment to environmental responsibility and…",
    image: withBasePath("/images/news-6-1024x1024.webp"),
    href: "#news",
  },
];

export const BRAND_ITEMS: BrandItem[] = [
  { name: "RC Cola", image: withBasePath("/images/rc-cola.svg"), href: "#products" },
  { name: "Frostea", image: withBasePath("/images/frostea.svg"), href: "#products" },
  { name: "Red Rain", image: withBasePath("/images/red-rain.svg"), href: "#products" },
  { name: "Bizzon", image: withBasePath("/images/bizzon.svg"), href: "#products" },
  { name: "Frost", image: withBasePath("/images/frost.svg"), href: "#products" },
  { name: "Royal Water", image: withBasePath("/images/royal.svg"), href: "#products" },
  { name: "Trepika", image: withBasePath("/images/Group-6.svg"), href: "#products" },
  { name: "Royal Crown Premium", image: withBasePath("/images/Frame-3.svg"), href: "#products" },
];
