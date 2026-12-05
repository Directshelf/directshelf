import { openRoles } from "./careers";
// Single source for every fact the site states.
// Rule (Brand Guidelines v1.0): claims come only from the current company deck
// ("DirectShelf Company Profile", 10 slides). Slide numbers are noted on each block.
// Never add delivery-speed claims: DirectShelf dispatches through courier partners.

export const SITE_URL = "https://directshelf.in";

export const company = {
  name: "DirectShelf",
  tagline: "Transforming Supply Chains into Engines of Growth",
  // Slide 1
  positioning: "End-to-end supply chain ecosystem for omni-channel brands",
  summary:
    "Warehousing. Logistics. Technology. Unified on one platform, built for brands going online to offline, and offline to online.",
  mission: "Building new age transformative supply chain solutions for omni-channel brands.",
  phone: "+91 94038 93480",
  phoneHref: "tel:+919403893480",
  // Same number on WhatsApp (Venky, 2026-12-04)
  whatsappHref:
    "https://wa.me/919403893480?text=" +
    encodeURIComponent("Hi DirectShelf, I'd like to talk to your ops team about warehousing for my brand."),
  email: "sales@directshelf.in",
  // Source (2026-12-05, Venky approved): GST certificate (No.71, Eagle Street, Hosur Road, 560025) and the
  // offer letters (No.71, 1st Floor, Ebony Building, Eagle Street, Langford Town, 560025). The old
  // "7/1 Ebony, Richmond Road" from LinkedIn was a misreading of No.71.
  address: {
    street: "No. 71, Ebony Building, Eagle Street, Langford Town",
    postalCode: "560025",
    city: "Bengaluru",
    region: "Karnataka",
    country: "IN",
  },
  zippstorUrl: "https://zippstor.com/",
  /*
   * Official social pages. Paste the full URL; an empty string hides that icon everywhere
   * (footer and structured data). Never fill in a guessed URL.
   */
  social: {
    linkedin: "https://www.linkedin.com/company/directshelfin/",
    instagram: "https://www.instagram.com/directshelf_official/",
  },
};

// Slide 8 and 10
export const proof = [
  { value: "7", label: "Cities live" },
  { value: "5L+", label: "sq ft of warehouse space" },
  { value: "100+", label: "Years of combined operations experience" },
];

// Slide 8
export const cities = ["Bangalore", "Mumbai", "Chennai", "Ahmedabad", "Hyderabad", "Pune", "Kolkata"];

// Slide 8
export const industries = [
  "Cosmetics",
  "Fashion",
  "Footwear",
  "FMCG",
  "Home & Living",
  "Beauty & Care",
  "Electronics",
  "Health & Wellness",
];

// Slide 10
export const teamWorkedWith = ["Instacart", "Zepto", "Amazon", "Blinkit", "Reliance Retail"];

// Slide 3
export const channels = {
  label: "D2C, marketplace and B2B operations",
  title: "Every order channel, under one roof, in one view.",
  items: [
    { title: "Shopify and webstores", body: "Orders sync from your store; we pick, pack and ship branded parcels." },
    { title: "Marketplaces", body: "Amazon, Flipkart, Myntra, Nykaa and more, from one shared stock pool." },
    { title: "Quick commerce", body: "Replenish quick-commerce platforms with fast, accurate dispatch." },
    { title: "B2B orders", body: "Retailers, distributors and modern trade, with bulk and appointment deliveries." },
    { title: "One inventory view", body: "D2C and B2B stock and orders in a single dashboard, so you never oversell." },
    { title: "Returns and peaks", body: "Clear status on every return, plus extra capacity for festive sales." },
  ],
};

// Slide 4
export const services = {
  label: "3PL services",
  title: "One partner from inbound to dispatch.",
  items: [
    { title: "Warehousing models", body: "Shared, dedicated, managed or on-demand space." },
    { title: "Pick, pack and ship", body: "Barcode-scanned workflows for accurate dispatch." },
    { title: "Inventory management", body: "Inward, ageing and batch control, live stock levels." },
    { title: "Value-added services", body: "Kitting, labelling, barcoding, custom packaging." },
    { title: "Logistics network", body: "Courier partners for surface, air and city deliveries." },
    { title: "Technology", body: "WMS and OMS with open APIs, plus a control tower." },
  ],
};

// Slide 6
export const monitored = {
  label: "Monitored operations",
  title: "Every order on camera. Every movement on record.",
  items: [
    "Every order packing video-recorded through VMS",
    "Central Control Centre monitors operations in real time",
    "Vehicle, gate pass and material movement tracked digitally",
    "Inward, outward and inventory moves recorded end to end",
    "Any discrepancy or theft traced via records and CCTV",
    "24/7 security with keyless access control",
  ],
  closing: "Every warehouse. One control centre. Complete visibility and accountability.",
};

// Slide 5 (step 4 wording kept to courier dispatch, per the brand delivery rule)
export const steps = {
  label: "How it works",
  title: "A simple 4-step journey from inventory to your customer.",
  items: [
    { n: "01", title: "Send inventory", body: "Ship your inventory to our strategically located fulfilment centres across India." },
    { n: "02", title: "Receive orders", body: "We receive orders automatically from all your channels: Shopify, Amazon, B2B and more." },
    { n: "03", title: "Process orders", body: "Our team picks, packs and quality-checks every order with accuracy and to your brand guidelines." },
    { n: "04", title: "Manage shipping", body: "We dispatch via our courier network and track every shipment to your customer." },
  ],
  // 60 s explainer (repo/directshelf-explainer, built 2026-12-04). Voice-over with burned-in subtitles; the four steps
  // above are its text equivalent. Its end card says "Go live in 72 hours. Zero setup cost." (open question Q2).
  video: {
    src: "/videos/directshelf-explainer.mp4",
    poster: "/videos/directshelf-explainer-poster.webp",
    label: "DirectShelf explainer video: one order's journey from your stock to your customer, 1 minute, with subtitles",
    caption: "Watch one order go from your stock to your customer. 1 min, with sound and subtitles.",
  },
};

// Slide 7
export const models = {
  label: "Cost-effective",
  title: "Lower cost than other 3PLs. Full control.",
  items: [
    { title: "Shared warehousing", body: "Cost-conscious brands. Perfect for testing new markets or seasonal spikes." },
    { title: "Dedicated space", body: "Exclusive warehouse area just for your inventory. Full control, faster dispatch." },
    { title: "Managed & on-demand", body: "We run it all. Scale up and down instantly without long-term contracts." },
  ],
};

// Slide 2
export const values = [
  { title: "Customer centric", body: "Your success is our success. Solutions built around your needs." },
  { title: "Act as per customer", body: "We adapt to your model, growth pace and market dynamics." },
  { title: "Agile and responsive", body: "Fast decisions, rapid execution. No bureaucracy slows you." },
  { title: "Innovation first", body: "Continuously optimising tech to give you a competitive edge." },
];

// Slide 9
export const testimonials = [
  {
    metric: "Turnaround -25%",
    quote: "Attention to detail in handling delicate cosmetics and inventory hygiene is truly commendable.",
    brand: "Renée",
    category: "Cosmetics",
    logo: "/logos/testimonials/Renee Cosmetic.png",
  },
  {
    metric: "Precision & consistency",
    quote: "Every shipment meets our quality standards. Accuracy and error-free processing, every time.",
    brand: "Kimirica",
    category: "Personal care",
    logo: "/logos/testimonials/Kimirica.jpeg",
  },
  {
    metric: "20% faster fulfilment",
    quote: "We now spend less time on operations and more time building our brand.",
    brand: "Ecoright",
    category: "Sustainable bags",
    logo: "/logos/testimonials/ecoright_logo.jpeg",
  },
];

// Brands already shown on the live site as clients.
export const clients = [
  { name: "Asa Beauty", logo: "/logos/clients/Asa Beauty.jpeg" },
  { name: "Bare Anatomy", logo: "/logos/clients/Bare Anatomy.jpg" },
  { name: "Betrukind", logo: "/logos/clients/Betrukind.webp" },
  { name: "Brew & Bliss", logo: "/logos/clients/Bru&Bliss.jpg" },
  { name: "Chemist at Play", logo: "/logos/clients/Chemist at play.jpg" },
  { name: "Ecoright", logo: "/logos/clients/ecoright_logo.jpeg" },
  { name: "HappyWrap", logo: "/logos/clients/Happywrap.jpeg" },
  { name: "Innovist", logo: "/logos/clients/Innovist.png" },
  { name: "Kimirica", logo: "/logos/clients/Kimirica.jpeg" },
  { name: "NORI", logo: "/logos/clients/NORI.png" },
  { name: "Renée Cosmetics", logo: "/logos/clients/Renee Cosmetic.png" },
  { name: "SunScoop", logo: "/logos/clients/SunScoop.png" },
  { name: "Virgio Fashion", logo: "/logos/clients/Virgio Fashion.jpeg" },
];

// Every answer restates a deck fact. Rendered on the page and as FAQPage JSON-LD.
export const faqs = [
  {
    q: "Which cities does DirectShelf operate in?",
    a: `DirectShelf is live in 7 cities: ${cities.join(", ")}, with 5L+ sq ft of warehouse space.`,
  },
  {
    q: "Which sales channels can DirectShelf fulfil?",
    a: "Shopify and webstores, marketplaces such as Amazon, Flipkart, Myntra and Nykaa, quick-commerce replenishment, and B2B orders for retailers, distributors and modern trade, all from one shared stock pool and one inventory view.",
  },
  {
    q: "Does DirectShelf deliver orders to my customers?",
    a: "We pick, pack and dispatch every order through our courier partners for surface, air and city deliveries, and track every shipment to your customer.",
  },
  {
    q: "What warehousing models are available?",
    a: "Shared warehousing for testing new markets or seasonal spikes, dedicated space for exclusive control, and managed or on-demand warehousing that scales up and down without long-term contracts.",
  },
  {
    q: "How does DirectShelf prevent errors and theft?",
    a: "Every order packing is video-recorded through VMS, a central control centre monitors operations in real time, and inward, outward and inventory moves are recorded end to end. Any discrepancy is traced via records and CCTV.",
  },
  {
    q: "Can DirectShelf connect to our systems?",
    a: "Yes. DirectShelf runs a WMS and OMS with open APIs, plus a control tower. Orders sync automatically from Shopify, marketplaces and B2B channels.",
  },
  {
    q: "Which industries does DirectShelf work with?",
    a: `${industries.join(", ")}.`,
  },
];

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  /** Sitemap lastmod (YYYY-MM-DD); defaults to the build date */
  lastmod?: string;
};

export const routeMeta: RouteMeta[] = [
  {
    path: "/",
    title: "DirectShelf | 3PL Warehousing and Fulfilment for D2C Brands",
    description:
      "Warehousing, fulfilment and B2B dispatch for omni-channel brands in 7 Indian cities. 5L+ sq ft, video-recorded packing, WMS and OMS with open APIs.",
  },
  {
    path: "/careers",
    title: "Careers | DirectShelf",
    description:
      "Open roles at DirectShelf, the warehousing and fulfilment partner for omni-channel brands across 7 Indian cities.",
  },
  // One page per open role (draft roles are left out)
  ...openRoles.map((r) => ({
    path: `/careers/${r.slug}`,
    title: `${r.title} | Careers | DirectShelf`,
    description: r.summary.slice(0, 155),
  })),
  {
    // Coming-soon placeholder: kept out of Google and the sitemap until real posts exist
    path: "/blog",
    title: "Blog | DirectShelf",
    description: "The DirectShelf blog on warehousing, fulfilment and omni-channel operations. Coming soon.",
    noindex: true,
  },
  {
    path: "/privacy",
    title: "Privacy Policy | DirectShelf",
    description:
      "How DirectShelf collects, uses, shares and protects personal data from enquiries, calls and job applications, and how to exercise your rights.",
  },
  {
    path: "/terms",
    title: "Terms of Use | DirectShelf",
    description: "The terms that apply to your use of the DirectShelf website, directshelf.in.",
  },
  {
    path: "/404",
    title: "Page not found | DirectShelf",
    description: "This page does not exist. Go to the DirectShelf homepage.",
    noindex: true,
  },
];
