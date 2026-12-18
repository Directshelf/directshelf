// Single source for every fact the site states.
// Rule (Brand Guidelines v1.0): claims come only from the current company deck
// ("DirectShelf Company Profile", 10 slides). Slide numbers are noted on each block.
// Never add delivery-speed claims: DirectShelf dispatches through courier partners.
// Exception (Venky, 2026-12-11): after Santosh's review call, the old site's hero copy, Scaling Challenges,
// Multi-City Growth Partner, Scale Faster Grow Stronger and the six testimonials come back word for word
// (git main @ ad0d3f9). Those blocks are marked "Old site" below and are not deck claims.

export const SITE_URL = "https://directshelf.in";

export const company = {
  name: "DirectShelf",
  // Source: GST registration certificate (Form GST REG-06, issued 08/10/2025), read 2026-12-11
  legalName: "DirectShelf Private Limited",
  gstin: "29AALCD5841L1Z2",
  tagline: "Transforming supply chains into growth engines", // Santosh, 2026-12-11; sentence case as on the old site
  // Slide 1
  positioning: "End-to-end supply chain ecosystem for omni-channel brands",
  // Reworded 2026-12-12 (Venky): the deck's slide-1 line nearly matched Prozo's hero line word for word
  summary:
    "Warehousing, fulfilment and technology under one roof. Built for brands that sell on their webstore, on marketplaces and to retail, from one stock pool.",
  mission: "Building new age transformative supply chain solutions for omni-channel brands.",
  phone: "+91 94038 93480",
  phoneHref: "tel:+919403893480",
  // Same number on WhatsApp (Venky, 2026-12-04)
  whatsappHref:
    "https://wa.me/919403893480?text=" +
    encodeURIComponent("Hi DirectShelf, I'd like to talk to your sales team about warehousing for my brand."),
  email: "support@directshelf.in", // Venky, 2026-12-05: public contact email is support@, not sales@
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

/*
 * Certifications (Venky, 2026-12-18): the GST and company-registration strip is off the public pages
 * (GSTIN stays only in the legal pages, where the entity must be identified). Venky wants a
 * "Data Security & Compliance" badge row like Prozo's (ISO 27001, ISO 9001, GDPR, SOC 1, SOC 2).
 * DirectShelf's own certifications are NOT KNOWN. Add one here only with its certificate in hand:
 * never a guessed badge. name = the standard ("ISO 9001"), kind = the word on the seal ("Certified"),
 * body = one plain line. The homepage shows the row only when this list is not empty.
 */
export type Certification = { name: string; kind: string; body: string };
export const certifications: Certification[] = [];

// Old site hero (Santosh, 2026-12-11): the line above the headline, the line under it, the badge and the two cards
export const heroOld = {
  eyebrow: "Elevating infrastructure for omni-channel brands",
  line: "One connected platform enabling seamless growth across online, offline, and every commerce channel in between.",
  badge: "Zero investment \u2022 Maximum impact",
  cards: [
    {
      title: "For your customers",
      items: ["Fast 24 hour deliveries that delight and convert", "Consistent brand experience across all cities"],
    },
    {
      title: "For your brand",
      items: ["Scale to new cities without infrastructure investment", "Complete control over customer experience and data"],
    },
  ],
};

// Old site: the problem statement (Santosh, 2026-12-11)
export const challenges = {
  label: "Scaling challenges",
  title: "Common challenges D2C brands face when scaling to new cities.",
  items: [
    {
      title: "Infrastructure investment",
      body: "Setting up warehouses and fulfilment centres in each new city requires massive capital.",
    },
    {
      title: "Operational complexity",
      body: "Managing inventory, fulfilment, and delivery across multiple cities becomes overwhelming.",
    },
    {
      title: "Brand control loss",
      body: "Relying on third-party platforms means losing control over customer experience and data.",
    },
  ],
};

// Old site: Your Multi-City Growth Partner (Santosh, 2026-12-11). The 3PL services cards sit under it.
export const growthPartner = {
  label: "Your multi-city growth partner",
  title: "Everything you need to scale your D2C brand.",
  intro: "Complete D2C enablement infrastructure that scales with your brand.",
  items: [
    {
      title: "Multi-city warehousing",
      body: "Intelligent warehouse network across major cities with AI-driven inventory placement. Cut delivery times by 40% with zero upfront investment.",
    },
    {
      title: "Complete fulfilment",
      body: "End-to-end order processing with intelligent assignment for guaranteed 24 hour delivery.",
    },
  ],
};

// Old site: Scale Faster, Grow Stronger (Santosh, 2026-12-11: "this section is important")
export const scaleStats = {
  label: "Scale faster, grow stronger",
  title: "Proven results from D2C brands scaling with DirectShelf.",
  items: [
    { value: "3x", label: "Faster city expansion", detail: "Data-driven location strategy" },
    { value: "60%", label: "Lower setup costs", detail: "Intelligent resource planning" },
    { value: "90%", label: "Faster go-to-market", detail: "Smart demand forecasting" },
  ],
};

// Slide 8 and 10
export const proof = [
  { value: "7", label: "Cities live" },
  { value: "5L+", label: "sq ft of warehouse space" },
  { value: "100+", label: "Years of combined operations experience" },
];

// Slide 8
// Pune replaced by Tirupati (Venky, 2026-12-05)
export const cities = ["Bangalore", "Mumbai", "Chennai", "Ahmedabad", "Hyderabad", "Tirupati", "Kolkata"];

// Slide 8
// Order: lead with broad D2C categories, beauty is one of many (Venky, 2026-12-18)
export const industries = [
  "Fashion",
  "FMCG",
  "Electronics",
  "Home & Living",
  "Footwear",
  "Health & Wellness",
  "Beauty & Care",
  "Cosmetics",
];

// Slide 10
export const teamWorkedWith = ["Instacart", "Zepto", "Amazon", "Blinkit", "Reliance Retail"];

// Slide 3
// Santosh, 2026-12-11: D2C and marketplaces lead; the text under the heading explains it
export const channels = {
  label: "D2C, marketplace and B2B operations",
  title: "Every order channel, under one roof, in one view.",
  intro:
    "Your webstore and marketplace orders reach one warehouse team and one stock pool. B2B orders for retailers and distributors ship from the same stock, so every channel shows in one view.",
  featured: ["Shopify and webstores", "Marketplaces"],
  items: [
    { title: "Shopify and webstores", body: "Orders sync from your store; we pick, pack and ship branded parcels." },
    { title: "Marketplaces", body: "Amazon, Flipkart, Myntra, Nykaa and more, from one shared stock pool." },
    { title: "B2B orders", body: "Retailers, distributors and modern trade, with bulk and appointment deliveries." },
    { title: "One inventory view", body: "D2C and B2B stock and orders in a single dashboard, so you never oversell." },
    { title: "Returns and peaks", body: "Every return graded and reported, plus extra capacity for festive sales." },
  ],
};

// Slide 4
// The "3PL services" label is gone (Santosh, 2026-12-11); the cards now sit under growthPartner
export const services = {
  title: "One partner from inbound to dispatch.",
  items: [
    { title: "Warehousing models", body: "Shared, dedicated, managed or on-demand space." },
    { title: "Pick, pack and ship", body: "Barcode-scanned workflows for accurate dispatch." },
    { title: "Inventory management", body: "Inward, ageing and batch control, live stock levels." },
    // Santosh, 2026-12-14: brands supply packaging; kitting and labelling not standard, done on request
    { title: "Value-added services", body: "Packing in your own packaging material, with kitting and labelling on request." },
    { title: "Returns processing", body: "Every return graded, restocked and reported to your brand." },
    { title: "Technology", body: "WMS for live stock and orders, plus a control tower." }, // Open APIs removed: not offered (Santosh, 2026-12-11)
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
  closing: "Our control centre monitors every warehouse in real time. Complete visibility and accountability.",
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

// Old site testimonials, word for word with name and role (Venky, 2026-12-11: keep all six).
// Only the brand name spelling is fixed ("Reene" was a typo for Renée).
export const testimonials = [
  {
    metric: "25% faster turnaround",
    quote:
      "With DirectShelf managing our B2B/B2C warehousing and fulfillment, we've seen a significant improvement in turnaround times and customer satisfaction. Their attention to detail in handling delicate cosmetic products and maintaining inventory hygiene is commendable. They've helped us scale with confidence.",
    brand: "Renée Cosmetics",
    category: "Beauty & Cosmetics",
    person: "Aritra Barmanray",
    role: "Head of Supply Chain",
    logo: "/logos/testimonials/Renee Cosmetic.png",
  },
  {
    metric: "20% faster fulfilment",
    quote:
      "Sustainability is at the core of what we do, and DirectShelf aligns well with our philosophy. Their organized warehousing, minimal wastage approach, and reliable fulfillment have made a noticeable difference. We now spend less time worrying about operations and more time building our brand.",
    brand: "Ecoright",
    category: "Sustainable Fashion",
    person: "Karan Modi",
    role: "Operations Manager",
    logo: "/logos/testimonials/ecoright_logo.jpeg",
  },
  {
    metric: "Fresh & on-time delivery",
    quote:
      "DirectShelf has played a major role in improving our supply chain efficiency and customer satisfaction. Their warehouse solutions have streamlined our inventory handling, while their fast and dependable last-mile delivery network ensures our coffee products reach customers fresh and on time. Since partnering with them, we've experienced enhanced customer experience, faster order fulfillment, and noticeable savings in logistics and operational costs. DirectShelf truly understands the needs of modern consumer brands.",
    brand: "Brew & Bliss",
    category: "Beverages & Coffee",
    person: "Pruthvi Neelakantarao",
    role: "Business Head",
    logo: "/logos/testimonials/Bru&Bliss.svg",
  },
  {
    metric: "Premium partner",
    quote:
      "DirectShelf has brought a level of precision and consistency to our operations that truly reflects the premium experience we promise our customers. From inventory accuracy to fast, error-free order processing, their team ensures every shipment meets our quality standards. They've become an integral part of our supply chain.",
    brand: "Kimirica",
    category: "Luxury Lifestyle",
    person: "Hardik Gupta",
    role: "Supply Chain Operations Manager",
    logo: "/logos/testimonials/Kimirica.jpeg",
  },
  {
    metric: "Reduced delivery timelines",
    quote:
      "DirectShelf has been a game-changer for our corporate gifting operations. Timely deliveries and seamless order management are critical in our business, especially during festive and bulk corporate campaigns. Their efficient warehouse solutions and dependable last-mile delivery network have helped us enhance customer experience, reduce delivery timelines, and optimize operational costs significantly. With DirectShelf managing our logistics, we are able to focus more on creating memorable gifting experiences for our clients with complete peace of mind.",
    brand: "HappyWrap",
    category: "Corporate Gifting",
    person: "Srikanth Kokalla",
    role: "CEO",
    logo: "/logos/testimonials/Happywrap.jpeg",
  },
  {
    metric: "Exceeded customer expectations",
    quote:
      "Partnering with DirectShelf has completely transformed our fulfillment operations. As a beauty and cosmetics brand, customer experience is everything for us, and their efficient warehouse management and faster last-mile deliveries have helped us exceed customer expectations consistently. We've seen quicker turnaround times, fewer delivery issues, and significant operational cost savings since moving to DirectShelf. Their professionalism, reliability, and tech-driven approach make them a valuable logistics partner for our growing business.",
    brand: "Asa Beauty",
    category: "Beauty & Cosmetics",
    person: "Anudeep Chappa",
    role: "Chief Operating Officer",
    logo: "/logos/testimonials/Asa Beauty.jpeg",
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
    a: "Shopify and webstores, marketplaces such as Amazon, Flipkart, Myntra and Nykaa, and B2B orders for retailers, distributors and modern trade, all from one shared stock pool and one inventory view.",
  },
  {
    q: "Does DirectShelf deliver orders to my customers?",
    a: "We pick, pack and dispatch every order through our courier partners and track every shipment to your customer.",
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
    q: "How do our orders reach DirectShelf?",
    a: "Orders sync automatically from Shopify, marketplaces and B2B channels into our WMS, with a control tower watching every warehouse.",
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
      "Warehousing, fulfilment and B2B dispatch for omni-channel brands in 7 Indian cities. 5L+ sq ft, video-recorded packing, a WMS and a control tower.",
  },
  {
    path: "/careers",
    title: "Careers | DirectShelf",
    description:
      "Open roles at DirectShelf: Senior Sales Manager, Sales Lead and HR Operations. Email your CV to hr@directshelf.in.",
  },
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
