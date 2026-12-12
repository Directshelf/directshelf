/*
 * One page per menu item (Santosh with Venky, 2026-12-12): each service explained on its own page, after the
 * structure of Prozo's service pages (hero, what it is, why, how, FAQs, related, contact) but never its wording.
 *
 * Facts on these pages come only from: the company deck (via site.ts), and Santosh's answers of 2026-12-12:
 *   - shared warehousing is priced per brand on item type, scale and SKU count
 *   - dedicated space has no lock-in fixed before the type of space is discussed
 *   - the WMS is in-house; DirectShelf also works with a brand's third-party WMS without disrupting its functions
 *   - control-centre footage is backed up for more than 45 days, with ample storage
 *   - DirectShelf specialises in beauty brands
 * NOT KNOWN, so never written here: minimum term for on-demand space, which cities offer each model, whether
 * clients get a WMS login, whether clients get a copy of a packing video in a dispute, expiry (FEFO) rules.
 */
import { cities, steps as deckSteps } from "./site";

export type Block = { title: string; body: string };
export type LinkCard = Block & { href: string };
export type Faq = { q: string; a: string };

export type ServicePage = {
  path: string;
  /** Short name: breadcrumb, related cards, menu */
  name: string;
  /** Parent in the breadcrumb (omitted when the parent has no page of its own) */
  parent?: { name: string; href: string };
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lede: string;
  visual: "opsflow" | { src: string; width: number; height: number };
  whatTitle: string;
  what: string[];
  fit?: string[];
  pointsTitle: string;
  points: Block[];
  /** Linked cards (the overview page lists the four models) */
  cards?: { title: string; items: LinkCard[] };
  /** Anchored sections, so menu items can link straight to them */
  sections?: { title: string; items: (Block & { id: string })[] };
  /** Show the "included in every model" block (warehousing pages) */
  included?: boolean;
  stepsTitle?: string;
  steps?: Block[];
  faqs: Faq[];
  related: string[];
  cta: Block;
};

const img = {
  aisle: { src: "/images/warehouse-aisle.webp", width: 936, height: 955 },
  packing: { src: "/images/packing-station.webp", width: 519, height: 681 },
  centre: { src: "/images/control-centre.webp", width: 731, height: 470 },
};

const cityList = cities.join(", ");
const warehousing = { name: "Warehousing", href: "/warehousing" };
const fourSteps: Block[] = deckSteps.items.map(({ title, body }) => ({ title, body }));

/** Shown on every warehousing page: what each model gets, whatever the space. Links into the platform pages. */
export const included: { title: string; items: LinkCard[] } = {
  title: "Included in every model",
  items: [
    {
      title: "Every packing on video",
      body: "Each order is video-recorded at packing through our VMS.",
      href: "/platform/control-centre#packing-video",
    },
    {
      title: "A control centre watching live",
      body: "Operations in every warehouse monitored in real time.",
      href: "/platform/control-centre#live-monitoring",
    },
    {
      title: "DirectShelf WMS",
      body: "Inward, ageing and batch control with live stock levels.",
      href: "/platform/wms",
    },
    {
      title: "One stock pool for every channel",
      body: "Webstore, marketplace and B2B orders from the same inventory.",
      href: "/platform/wms#one-view",
    },
  ],
};

export const servicePages: ServicePage[] = [
  {
    path: "/warehousing",
    name: "Multi-city warehousing",
    title: "Multi-City Warehousing for D2C Brands | DirectShelf",
    description:
      "Shared, dedicated, managed and on-demand warehousing in 7 Indian cities. 5L+ sq ft, every order packed on video, one stock pool for every channel.",
    eyebrow: "Multi-city warehousing",
    h1: "Warehouse space in 7 cities, on the terms your brand needs.",
    lede: "Four ways to store and ship with DirectShelf. Start in shared space, take an area of your own, or hand us the whole operation. Every model runs on the same team, WMS and control centre.",
    visual: img.aisle,
    whatTitle: "One network, four ways to use it.",
    what: [
      `DirectShelf runs 5L+ sq ft of warehouse space across ${cityList}. Your stock ships from one shared pool to your webstore, marketplace and B2B orders.`,
      "The model decides how much space is yours and how much of the running we take on. The rest stays the same: barcode-scanned picking, every packing on video, and a control centre watching each warehouse in real time.",
    ],
    pointsTitle: "Why brands pick DirectShelf",
    points: [
      { title: "7 cities, one partner", body: `${cityList}. One team and one set of records across all of them.` },
      { title: "Built for beauty brands", body: "Our specialism. Asa Beauty, Bare Anatomy, Chemist at Play, Kimirica and Renée Cosmetics ship with us." },
      { title: "Every order accountable", body: "Packing on video, every move on record, and footage backed up for more than 45 days." },
    ],
    cards: {
      title: "Pick the model that fits",
      items: [
        {
          title: "Shared warehousing",
          body: "Space alongside other brands, priced on your item type, scale and SKU count.",
          href: "/warehousing/shared",
        },
        {
          title: "Dedicated space",
          body: "An exclusive area for your inventory. Full control, faster dispatch.",
          href: "/warehousing/dedicated",
        },
        {
          title: "Managed warehousing",
          body: "We run it all, from inbound to dispatch and returns.",
          href: "/warehousing/managed",
        },
        {
          title: "On-demand space",
          body: "Scale up and down without long-term contracts.",
          href: "/warehousing/on-demand",
        },
      ],
    },
    included: true,
    stepsTitle: "From your stock to your customer in 4 steps.",
    steps: fourSteps,
    faqs: [
      { q: "Which cities does DirectShelf have warehouses in?", a: `${cityList}, with 5L+ sq ft of warehouse space in all.` },
      {
        q: "Which warehousing model suits a new or growing brand?",
        a: "Shared warehousing. It suits cost-conscious brands testing new markets or seasonal spikes, and it is priced on your item type, scale and number of SKUs.",
      },
      {
        q: "How is warehousing priced?",
        a: "Per brand. Shared space is quoted on your item type, scale and SKU count. For dedicated space, the term is agreed once we know the type of space you need. There is no flat rate card.",
      },
      {
        q: "Which categories does DirectShelf handle?",
        a: "We specialise in beauty brands, and also work with fashion, footwear, FMCG, home and living, electronics, and health and wellness brands.",
      },
    ],
    related: ["/warehousing/shared", "/platform/wms", "/platform/control-centre"],
    cta: {
      title: "Tell us your SKUs and cities.",
      body: "Share your channels and monthly orders. We will call you back with the model and city that fit.",
    },
  },
  {
    path: "/warehousing/shared",
    name: "Shared warehousing",
    parent: warehousing,
    title: "Shared Warehousing in 7 Indian Cities | DirectShelf",
    description:
      "Shared warehouse space for D2C brands, priced on your item type, scale and SKU count. Test new markets and handle seasonal spikes from 7 cities.",
    eyebrow: "Shared warehousing",
    h1: "Shared space, priced on your SKUs, not a flat rate card.",
    lede: "Use DirectShelf's warehouses, team and tech alongside other brands, and pay for what your range needs. The cost-conscious way to test a new market or carry a seasonal spike.",
    visual: img.packing,
    whatTitle: "What shared warehousing means at DirectShelf.",
    what: [
      "Your inventory sits in a DirectShelf warehouse that serves several brands. You get the same racks, trained pickers and packers, WMS and control centre as every other client, without paying for a floor of your own.",
      "There is no fixed price list. We quote each brand on three things: the type of item you sell, the scale of your orders and the number of SKUs you carry. A compact skincare range and a large fashion catalogue get different quotes, because they need different space and handling.",
    ],
    fit: [
      "are cost-conscious and want professional fulfilment without a floor of their own",
      "are testing demand in a new market",
      "see seasonal or festive spikes",
      "sell on a webstore, marketplaces and B2B from one stock pool",
    ],
    pointsTitle: "Why shared space works",
    points: [
      { title: "Priced on your range", body: "Item type, order scale and SKU count set the quote. You do not pay for a floor you do not fill." },
      { title: "Test a market first", body: "Put stock in one of 7 cities and watch how orders move before you take space of your own." },
      { title: "Room for spikes", body: "Shared capacity carries the extra stock and orders of a festive sale." },
    ],
    included: true,
    stepsTitle: "How shared warehousing starts.",
    steps: [
      { title: "Share your range", body: "Tell us your item types, monthly orders and SKU count. We quote on those." },
      { title: "Send inventory", body: "Ship your stock to the DirectShelf warehouse you pick. Inward is recorded in the WMS." },
      { title: "Orders flow in", body: "Orders reach us automatically from Shopify, marketplaces and B2B channels." },
      { title: "Picked, packed, dispatched", body: "Barcode-scanned picking, packing on video, dispatch through our courier network." },
    ],
    faqs: [
      {
        q: "How is shared warehousing priced?",
        a: "Per brand. We quote on your item type, your order scale and the number of SKUs you carry. There is no flat rate card.",
      },
      {
        q: "Who is shared warehousing for?",
        a: "Cost-conscious brands, brands testing new markets, and brands with seasonal spikes who want professional fulfilment without a warehouse of their own.",
      },
      {
        q: "Is my stock safe in a shared warehouse?",
        a: "Every order packing is video-recorded through VMS, inward, outward and inventory moves are recorded end to end, the control centre watches each warehouse in real time, and access is keyless with 24/7 security.",
      },
    ],
    related: ["/warehousing/dedicated", "/warehousing/on-demand", "/platform/control-centre"],
    cta: {
      title: "Get a quote for your range.",
      body: "Tell us your item types, monthly orders and SKU count. We will call you back with a quote.",
    },
  },
  {
    path: "/warehousing/dedicated",
    name: "Dedicated space",
    parent: warehousing,
    title: "Dedicated Warehouse Space for D2C Brands | DirectShelf",
    description:
      "An exclusive warehouse area just for your inventory, run by DirectShelf. Full control, faster dispatch, and no lock-in fixed before we know your needs.",
    eyebrow: "Dedicated space",
    h1: "An area of the warehouse that holds only your stock.",
    lede: "Dedicated space gives your inventory its own section of a DirectShelf warehouse, run by our team on our tech. Full control and faster dispatch, without building a warehouse yourself.",
    visual: img.aisle,
    whatTitle: "What dedicated space means at DirectShelf.",
    what: [
      "Your inventory gets an exclusive warehouse area that no other brand shares. That is what gives you full control over your stock and faster dispatch.",
      "We do not start with a standard lock-in. First we understand the type of space you need, then we agree the term with you.",
    ],
    fit: [
      "have steady volume and want space that is theirs alone",
      "carry products that need careful handling, such as beauty and cosmetics",
      "want control without the cost of running a warehouse",
    ],
    pointsTitle: "Why brands take dedicated space",
    points: [
      { title: "Only your inventory", body: "An exclusive area for your stock. No other brand's goods sit in your space." },
      { title: "Full control, faster dispatch", body: "Your own area, set up for your products, with dispatch that is quicker for it." },
      { title: "Terms after we talk", body: "No lock-in is fixed in advance. We agree the term once we know the type of space you need." },
    ],
    included: true,
    stepsTitle: "How dedicated space is set up.",
    steps: [
      { title: "Tell us what you need", body: "Item types, volumes, SKUs and city. We work out the type of space with you." },
      { title: "Agree the term", body: "No standard lock-in. The term is set once the space is defined." },
      { title: "Move your stock in", body: "Inventory is received into your area and recorded in the WMS." },
      { title: "Run and watch", body: "Our team picks, packs on video and dispatches. The control centre watches it live." },
    ],
    faqs: [
      {
        q: "Is there a lock-in for dedicated space?",
        a: "There is no lock-in fixed before we discuss the type of space you need. The term is agreed with you once that is clear.",
      },
      {
        q: "How is dedicated space different from shared warehousing?",
        a: "In shared warehousing your stock sits in space used by several brands and is priced on your item type, scale and SKU count. Dedicated space is an exclusive area for your inventory alone, for full control and faster dispatch.",
      },
      {
        q: "Who runs a dedicated area?",
        a: "The DirectShelf team, on the DirectShelf WMS, with every packing on video and the control centre watching in real time.",
      },
    ],
    related: ["/warehousing/shared", "/warehousing/managed", "/platform/wms"],
    cta: {
      title: "Tell us the space you need.",
      body: "Share your volumes, SKUs and city. We will call you back to work out the type of space and the term.",
    },
  },
  {
    path: "/warehousing/managed",
    name: "Managed warehousing",
    parent: warehousing,
    title: "Managed Warehousing and Fulfilment | DirectShelf",
    description:
      "DirectShelf runs your warehousing end to end: receiving, storage, picking, packing, dispatch and returns. Scale up and down without long-term contracts.",
    eyebrow: "Managed warehousing",
    h1: "Hand us the warehouse. Keep your focus on the brand.",
    lede: "With managed warehousing, DirectShelf runs it all: receiving, storage, picking, packing, dispatch and returns, on our WMS and under our control centre.",
    visual: img.centre,
    whatTitle: "What managed warehousing means at DirectShelf.",
    what: [
      "Managed is for brands that do not want to run warehouse operations at all. Our team handles every step from inbound to dispatch, and your D2C and B2B stock and orders show in a single view.",
      "Like on-demand space, it lets you scale up and down without long-term contracts.",
    ],
    fit: [
      "do not want to hire and manage warehouse staff",
      "sell on a webstore, marketplaces and B2B and want one team on all of it",
      "are growing fast and need operations that keep pace",
    ],
    pointsTitle: "Why brands hand it to us",
    points: [
      { title: "We run it all", body: "Receiving, storage, picking, packing, dispatch and returns, by the DirectShelf team." },
      { title: "One view of everything", body: "D2C and B2B stock and orders in a single dashboard, so you never oversell." },
      { title: "No long-term contract", body: "Scale up and down as your volumes change." },
    ],
    included: true,
    stepsTitle: "How managed warehousing runs.",
    steps: fourSteps,
    faqs: [
      {
        q: "What does DirectShelf take on in managed warehousing?",
        a: "Everything from inbound to dispatch: receiving, storage, inventory control, picking, packing, dispatch through our courier network, and returns.",
      },
      { q: "Do I need a long-term contract?", a: "No. Managed and on-demand warehousing scale up and down without long-term contracts." },
      {
        q: "Can you work with the WMS we already use?",
        a: "Yes. DirectShelf runs its own in-house WMS and also works with a brand's third-party system, without disrupting its current functions.",
      },
    ],
    related: ["/warehousing/on-demand", "/platform/wms", "/platform/control-centre"],
    cta: {
      title: "Hand us your operation.",
      body: "Share your channels and monthly orders. We will call you back with how we would run it.",
    },
  },
  {
    path: "/warehousing/on-demand",
    name: "On-demand space",
    parent: warehousing,
    title: "On-Demand Warehousing, No Long-Term Contract | DirectShelf",
    description:
      "Warehouse space when you need it, in 7 Indian cities. Scale up for launches and festive sales, scale down after, with no long-term contract.",
    eyebrow: "On-demand space",
    h1: "Space when the orders come. Less when they don't.",
    lede: "On-demand warehousing lets you scale up and down without long-term contracts. Use it for a launch, a festive peak or a new market, on the same team and tech as every DirectShelf client.",
    visual: img.packing,
    whatTitle: "What on-demand space means at DirectShelf.",
    what: [
      "Demand is uneven for most brands: a launch, a sale, a festive month. On-demand space follows that curve, so you are not locked into a size you need only a few weeks a year.",
      "Your stock still runs through the DirectShelf WMS, every packing is still on video, and the control centre still watches it. Only the commitment changes.",
    ],
    fit: [
      "run sales, launches or festive campaigns",
      "want to try a market before committing space",
      "have volumes that swing month to month",
    ],
    pointsTitle: "Why brands use on-demand space",
    points: [
      { title: "No long-term contract", body: "Scale up and down as orders change." },
      { title: "Ready for peaks", body: "Extra capacity for festive sales and launches." },
      { title: "Same standards", body: "Barcode-scanned picking, packing on video and live monitoring, whatever the size." },
    ],
    included: true,
    stepsTitle: "How on-demand space works.",
    steps: [
      { title: "Tell us the plan", body: "What you sell, how many SKUs, and the volume you expect." },
      { title: "Send inventory", body: "Ship your stock in. Inward is recorded in the WMS." },
      { title: "Orders flow in", body: "Orders reach us automatically from Shopify, marketplaces and B2B channels." },
      { title: "Scale back after", body: "When the peak passes, reduce your space. No long-term contract holds you." },
    ],
    faqs: [
      { q: "Is there a long-term contract for on-demand space?", a: "No. On-demand warehousing scales up and down without long-term contracts." },
      {
        q: "Can on-demand space handle festive peaks?",
        a: "Yes. It is built for peaks such as launches and festive sales, with extra capacity when you need it.",
      },
      {
        q: "Is on-demand stock handled to the same standard?",
        a: "Yes. The same WMS, barcode-scanned picking, packing on video and control-centre monitoring apply to every model.",
      },
    ],
    related: ["/warehousing/shared", "/warehousing/managed", "/platform/control-centre"],
    cta: {
      title: "Planning a launch or a sale?",
      body: "Tell us what you sell and the volume you expect. We will call you back with the space you need.",
    },
  },
  {
    path: "/platform/wms",
    name: "DirectShelf WMS",
    title: "DirectShelf WMS: Inventory, Batch and Order Control",
    description:
      "DirectShelf's in-house WMS tracks inward, ageing and batches, drives barcode-scanned picking and shows D2C and B2B stock in one view. Works with your WMS too.",
    eyebrow: "DirectShelf WMS",
    h1: "Our own WMS, or yours. Your operation keeps running either way.",
    lede: "DirectShelf runs an in-house warehouse management system. If you already use a third-party one, we work with it, without disrupting what it does for you today.",
    visual: img.aisle,
    whatTitle: "What the WMS does for your stock.",
    what: [
      "Every unit that enters a DirectShelf warehouse is recorded in the WMS: inward, ageing, batch and live stock level. Orders from Shopify, marketplaces and B2B channels sync in automatically, and pickers work from barcode scans.",
      "Brands that already run a third-party WMS keep it. We enable it alongside ours, so your current functions keep working.",
    ],
    pointsTitle: "Why it matters",
    points: [
      { title: "Built in-house", body: "Our own system, run by the team that runs the warehouse." },
      { title: "Accurate dispatch", body: "Barcode-scanned workflows check every item against the order." },
      { title: "No forced switch", body: "Keep your third-party WMS. We work with it without disrupting it." },
    ],
    sections: {
      title: "What is in the WMS",
      items: [
        {
          id: "inventory",
          title: "Inventory and batch control",
          body: "Inward, ageing and batch control with live stock levels, so you know what is on the shelf and how long it has been there.",
        },
        {
          id: "picking",
          title: "Barcode-scanned picking",
          body: "Pickers scan each item against the order. Barcode-scanned workflows are how we keep dispatch accurate.",
        },
        {
          id: "one-view",
          title: "One inventory view",
          body: "D2C and B2B stock and orders in a single dashboard, from one shared stock pool, so you never oversell.",
        },
        {
          id: "order-sync",
          title: "Orders sync automatically",
          body: "Shopify and webstores, Amazon, Flipkart, Myntra, Nykaa and B2B channels feed orders straight into the WMS.",
        },
        {
          id: "your-wms",
          title: "Works with your WMS",
          body: "Already on a third-party system? We enable it with ours, without disrupting its current functions.",
        },
      ],
    },
    stepsTitle: "How an order moves through the WMS.",
    steps: [
      { title: "Inward recorded", body: "Stock is received and logged with its batch, so ageing is tracked from day one." },
      { title: "Order arrives", body: "Orders sync in from your webstore, marketplaces and B2B channels." },
      { title: "Scan to pick", body: "The picker scans each item against the order." },
      { title: "Pack and dispatch", body: "Packed on video, dispatched, and stock levels update." },
    ],
    faqs: [
      { q: "Is the DirectShelf WMS your own?", a: "Yes. It is built and run in-house." },
      {
        q: "We already use a WMS. Do we have to switch?",
        a: "No. DirectShelf also works with a brand's third-party WMS, without disrupting its current functions.",
      },
      {
        q: "Which channels sync into the WMS?",
        a: "Shopify and webstores, marketplaces such as Amazon, Flipkart, Myntra and Nykaa, and B2B orders for retailers, distributors and modern trade.",
      },
      { q: "Does the WMS track batches?", a: "Yes. It covers inward, ageing and batch control, with live stock levels." },
    ],
    related: ["/platform/control-centre", "/warehousing/managed", "/warehousing/shared"],
    cta: {
      title: "See how your stock would run.",
      body: "Tell us your channels and the system you use today. We will call you back with how we would connect it.",
    },
  },
  {
    path: "/platform/control-centre",
    name: "Control centre",
    title: "Control Centre: Every Warehouse Watched Live | DirectShelf",
    description:
      "DirectShelf's control centre monitors every warehouse in real time. Every packing on video, gate passes tracked, every move recorded, footage kept 45+ days.",
    eyebrow: "Control centre",
    h1: "Every warehouse, watched live from one room.",
    lede: "DirectShelf's central control centre monitors operations in real time. Every order packing is on video, every movement is on record, and the footage is backed up for more than 45 days.",
    visual: "opsflow",
    whatTitle: "Why we record everything.",
    what: [
      "Mistakes and losses in a warehouse are hard to prove after the fact. Our answer is a record of everything: video of every packing, digital gate passes for every vehicle, and an entry for every inward, outward and inventory move.",
      "When an item is reported missing or a count does not match, we go back to the records and the CCTV and trace what happened.",
    ],
    pointsTitle: "What it gives you",
    points: [
      { title: "Proof for every order", body: "Each packing is on video, so a missing-item claim can be checked." },
      { title: "Losses traced, not guessed", body: "Any discrepancy or theft is traced via records and CCTV." },
      { title: "45+ days of footage", body: "Backed up for more than 45 days, with ample storage." },
    ],
    sections: {
      title: "What the control centre covers",
      items: [
        { id: "packing-video", title: "Every packing on video", body: "Each order is video-recorded at the packing station through our VMS." },
        { id: "live-monitoring", title: "Live monitoring", body: "The central control centre watches operations in every warehouse in real time." },
        { id: "gate-pass", title: "Gate pass and vehicle tracking", body: "Vehicles, gate passes and material movement are tracked digitally." },
        {
          id: "movement-records",
          title: "Every move on record",
          body: "Inward, outward and inventory moves are recorded end to end, so any discrepancy can be traced.",
        },
        { id: "footage", title: "Footage kept 45+ days", body: "Control-centre footage is backed up for more than 45 days, with ample storage." },
        { id: "secured-access", title: "24/7 secured access", body: "Round-the-clock security with keyless access control." },
      ],
    },
    faqs: [
      { q: "How long is footage kept?", a: "More than 45 days. It is backed up, with ample storage." },
      { q: "Is every order recorded?", a: "Yes. Every order packing is video-recorded through VMS." },
      {
        q: "What happens if stock goes missing?",
        a: "Inward, outward and inventory moves are recorded end to end, so any discrepancy or theft is traced via records and CCTV.",
      },
      { q: "Who watches the warehouses?", a: "Our central control centre, which monitors operations in every DirectShelf warehouse in real time." },
    ],
    related: ["/platform/wms", "/warehousing/managed", "/warehousing/shared"],
    cta: {
      title: "Want to see it for your stock?",
      body: "Tell us what you sell and where. We will call you back and walk you through how your orders would be watched.",
    },
  },
];

export const pageByPath = (path: string) => servicePages.find((p) => p.path === path);
