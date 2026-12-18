/*
 * One page per menu item (Santosh with Venky, 2026-12-12): each service explained on its own page, after the
 * structure of Prozo's service pages (hero, what it is, why, how, FAQs, related, contact) but never its wording.
 *
 * Facts on these pages come only from: the company deck (via site.ts), and Santosh's answers of 2026-12-12:
 *   - shared warehousing is priced per brand on item type, scale and SKU count
 *   - dedicated space has no lock-in fixed before the type of space is discussed
 *   - the WMS is in-house; DirectShelf also works with a brand's third-party WMS without disrupting its functions
 *   - control-centre footage is backed up for more than 45 days, with ample storage
 *   - (2026-12-12 Santosh said beauty is the specialism; Venky 2026-12-18: position for any D2C brand instead.
 *     Beauty clients stay as proof, never as the specialism.)
 * NOT KNOWN, so never written here: minimum term for on-demand space, which cities offer each model, whether
 * clients get a WMS login, whether clients get a copy of a packing video in a dispute, expiry (FEFO) rules.
 */
import { cities, steps as deckSteps } from "./site";

export type Block = { title: string; body: string };
export type LinkCard = Block & { href: string };
export type Faq = { q: string; a: string };

export type DiagramIcon =
  | "badge" | "boxes" | "briefcase" | "building" | "check" | "report" | "gift" | "handshake" | "layers" | "expand"
  | "monitor" | "package" | "packed" | "refresh" | "scan" | "bag" | "store" | "tag" | "truck" | "undo" | "users"
  | "video" | "warehouse";
export type DiagramNode = { icon: DiagramIcon; kicker: string; title: string; chips?: string[]; highlight?: boolean };
/** Hero infographic. Every label must be a fact already stated on that page. */
export type Diagram = { title: string; layout: "flow" | "list"; nodes: DiagramNode[] };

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
  /** opsflow = the control-centre animation; video = the 1-minute explainer; diagram = the page infographic */
  visual: "opsflow" | "video" | { diagram: Diagram };
  /** Hide the warehouse proof strip (cities, sq ft) under the hero, for pages it does not describe */
  hideProof?: boolean;
  whatTitle: string;
  what: string[];
  fit?: string[];
  pointsTitle: string;
  points: Block[];
  /** Linked cards (the overview page lists the four models) */
  cards?: { title: string; items: LinkCard[] };
  /** Anchored sections, so menu items can link straight to them */
  sections?: { title: string; items: (Block & { id: string })[] };
  /** Show the block of platform links (warehousing and fulfilment pages), with its heading */
  included?: string;
  /** Brand name of an old-site testimonial (site.ts) that fits this page */
  quote?: string;
  stepsTitle?: string;
  steps?: Block[];
  faqs: Faq[];
  related: string[];
  cta: Block;
};

const cityList = cities.join(", ");
const warehousing = { name: "Warehousing", href: "/warehousing" };
const fulfilment = { name: "Fulfilment", href: "/fulfilment" };
const valueAdded = { name: "Value-added services", href: "/value-added" };
const fourSteps: Block[] = deckSteps.items.map(({ title, body }) => ({ title, body }));

/** Shown on every warehousing page: what each model gets, whatever the space. Links into the platform pages. */
export const included: { items: LinkCard[] } = {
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
    visual: {"diagram": {"title": "Four models, one team", "layout": "list", "nodes": [{"icon": "boxes", "kicker": "Shared", "title": "Racks alongside other brands", "chips": ["Priced on your SKUs"]}, {"icon": "building", "kicker": "Dedicated", "title": "An area only for your stock", "chips": ["Term agreed per space"]}, {"icon": "users", "kicker": "Managed", "title": "We run the whole operation", "chips": ["No long-term contract"]}, {"icon": "expand", "kicker": "On-demand", "title": "Extra space for launches and peaks", "chips": ["Scale up and down"]}, {"icon": "monitor", "kicker": "Every model", "title": "Same team, WMS and control centre", "chips": ["7 cities"], "highlight": true}]}},
    whatTitle: "One network, four ways to use it.",
    what: [
      `DirectShelf runs 5L+ sq ft of warehouse space across ${cityList}. Your stock ships from one shared pool to your webstore, marketplace and B2B orders.`,
      "The model decides how much space is yours and how much of the running we take on. The rest stays the same: barcode-scanned picking, every packing on video, and a control centre watching each warehouse in real time.",
    ],
    pointsTitle: "Why brands pick DirectShelf",
    points: [
      { title: "7 cities, one partner", body: `${cityList}. One team and one set of records across all of them.` },
      { title: "Built for D2C brands", body: "Fashion, beauty, FMCG, home, electronics and wellness brands store and ship with us, from one stock pool." },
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
    included: "Included in every model",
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
        a: "DirectShelf has two pricing models: pay per SKU or per order, or pay a monthly rate for your space. Within that, shared space is quoted on your item type, scale and SKU count, and for dedicated space the term is agreed once we know the type of space you need. There is no flat rate card.",
      },
      {
        q: "Which categories does DirectShelf handle?",
        a: "Any D2C category: fashion, footwear, beauty and personal care, FMCG, home and living, electronics, and health and wellness.",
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
    visual: {"diagram": {"title": "What sets your quote", "layout": "flow", "nodes": [{"icon": "package", "kicker": "Input 1", "title": "The type of item you sell"}, {"icon": "layers", "kicker": "Input 2", "title": "The scale of your orders"}, {"icon": "tag", "kicker": "Input 3", "title": "The number of SKUs you carry"}, {"icon": "badge", "kicker": "Your quote", "title": "Priced for your range", "chips": ["No flat rate card"], "highlight": true}]}},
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
    included: "Included in every model",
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
    visual: {"diagram": {"title": "Getting your own space", "layout": "flow", "nodes": [{"icon": "handshake", "kicker": "Step 1", "title": "Tell us what you need", "chips": ["Type of space", "Your products"]}, {"icon": "check", "kicker": "Step 2", "title": "Agree the term", "chips": ["No lock-in fixed in advance"]}, {"icon": "building", "kicker": "Step 3", "title": "Move your stock in", "chips": ["Only your inventory"]}, {"icon": "monitor", "kicker": "Step 4", "title": "Run and watch", "chips": ["Our team", "Our WMS", "Control centre"], "highlight": true}]}},
    whatTitle: "What dedicated space means at DirectShelf.",
    what: [
      "Your inventory gets an exclusive warehouse area that no other brand shares. That is what gives you full control over your stock and faster dispatch.",
      "We do not start with a standard lock-in. First we understand the type of space you need, then we agree the term with you.",
    ],
    fit: [
      "have steady volume and want space that is theirs alone",
      "carry products that need careful handling, such as fragile, high-value or premium items",
      "want control without the cost of running a warehouse",
    ],
    pointsTitle: "Why brands take dedicated space",
    points: [
      { title: "Only your inventory", body: "An exclusive area for your stock. No other brand's goods sit in your space." },
      { title: "Full control, faster dispatch", body: "Your own area, set up for your products, with dispatch that is quicker for it." },
      { title: "Terms after we talk", body: "No lock-in is fixed in advance. We agree the term once we know the type of space you need." },
    ],
    included: "Included in every model",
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
    visual: {"diagram": {"title": "Who does what", "layout": "flow", "nodes": [{"icon": "package", "kicker": "You send", "title": "Your inventory"}, {"icon": "warehouse", "kicker": "We run", "title": "Receiving and storage", "chips": ["Inward recorded"]}, {"icon": "scan", "kicker": "We run", "title": "Picking and packing", "chips": ["Barcode scan", "On video"]}, {"icon": "truck", "kicker": "We run", "title": "Dispatch and returns", "chips": ["Tracked"]}, {"icon": "monitor", "kicker": "You see", "title": "One dashboard", "chips": ["D2C stock", "B2B stock"], "highlight": true}]}},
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
    included: "Included in every model",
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
    visual: {"diagram": {"title": "Space that follows your orders", "layout": "flow", "nodes": [{"icon": "check", "kicker": "Plan", "title": "Tell us what is coming", "chips": ["Launch", "Festive peak", "New market"]}, {"icon": "expand", "kicker": "Peak", "title": "Extra capacity when orders rise"}, {"icon": "video", "kicker": "Same standards", "title": "Scan, pack on video, live monitoring"}, {"icon": "refresh", "kicker": "After", "title": "Scale back down", "chips": ["No long-term contract"], "highlight": true}]}},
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
    included: "Included in every model",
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
    path: "/fulfilment",
    name: "Complete fulfilment",
    title: "Order Fulfilment for D2C, Marketplace and B2B | DirectShelf",
    description:
      "Webstore, marketplace and B2B orders picked, packed and dispatched from one stock pool in 7 Indian cities. Every packing on video, every shipment tracked.",
    eyebrow: "Complete fulfilment",
    h1: "Webstore, marketplace and B2B orders, shipped from one stock pool.",
    lede: "DirectShelf picks, packs and dispatches orders from your Shopify store, from marketplaces such as Amazon, Flipkart, Myntra and Nykaa, and for your retail and distributor accounts. One team handles all of it, and every channel shows in one view.",
    visual: {"diagram": {"title": "From your channels to your customer", "layout": "flow", "nodes": [{"icon": "bag", "kicker": "Your channels", "title": "Orders from every channel", "chips": ["Shopify", "Webstore", "Amazon", "Flipkart", "Myntra", "Nykaa", "B2B"]}, {"icon": "layers", "kicker": "Order management", "title": "DirectShelf WMS", "chips": ["Or your own WMS", "One stock pool"], "highlight": true}, {"icon": "scan", "kicker": "Warehouse", "title": "Scanned, picked, packed on video", "chips": ["7 cities"]}, {"icon": "truck", "kicker": "Shipping", "title": "Our courier network", "chips": ["Marketplace logistics", "Tracked"]}]}},
    whatTitle: "Three channels, one operation.",
    what: [
      "Most brands sell in three places at once: their own webstore, marketplaces, and B2B accounts such as retailers and distributors. Run separately, that means three stock counts and three sets of mistakes to chase.",
      "At DirectShelf all three draw on the same inventory. Orders sync into our WMS automatically, our team picks by barcode scan and packs on video, and we dispatch through our courier network and track every shipment to your customer.",
    ],
    pointsTitle: "Why brands fulfil with DirectShelf",
    points: [
      { title: "One stock pool", body: "D2C and B2B orders from the same inventory, in one view, so you never oversell." },
      { title: "Every packing on video", body: "Each order is recorded at packing, so a missing-item claim can be checked." },
      { title: "Ready for peaks and returns", body: "Extra capacity for festive sales, and a report on every return." },
    ],
    cards: {
      title: "Pick your channel",
      items: [
        {
          title: "Shopify and webstores",
          body: "Orders sync from your store; we pick, pack and ship branded parcels.",
          href: "/fulfilment/webstores",
        },
        {
          title: "Marketplaces",
          body: "Amazon, Flipkart, Myntra, Nykaa and more, from one shared stock pool.",
          href: "/fulfilment/marketplaces",
        },
        {
          title: "B2B orders",
          body: "Retailers, distributors and modern trade, with bulk and appointment deliveries.",
          href: "/fulfilment/b2b",
        },
        {
          title: "How fulfilment works",
          body: "One order's journey in a 1-minute video and 4 steps.",
          href: "/fulfilment/how-it-works",
        },
      ],
    },
    included: "Behind every order",
    stepsTitle: "From your stock to your customer in 4 steps.",
    steps: fourSteps,
    quote: "Kimirica",
    faqs: [
      {
        q: "Which sales channels can DirectShelf fulfil?",
        a: "Shopify and webstores, marketplaces such as Amazon, Flipkart, Myntra and Nykaa, and B2B orders for retailers, distributors and modern trade, all from one shared stock pool.",
      },
      {
        q: "Does DirectShelf deliver orders to my customers?",
        a: "We pick, pack and dispatch every order through our courier partners and track every shipment to your customer.",
      },
      { q: "How are returns handled?", a: "Every return is received and logged, graded as per the agreed guidelines, and restocked accordingly. You get a returns report." },
      {
        q: "Which categories do you fulfil for?",
        a: "Any D2C category: fashion, footwear, beauty and personal care, FMCG, home and living, electronics, and health and wellness.",
      },
    ],
    related: ["/fulfilment/marketplaces", "/platform/wms", "/warehousing"],
    cta: {
      title: "Tell us where you sell.",
      body: "Share your channels, SKU count and monthly orders. We will call you back with how we would fulfil them.",
    },
  },
  {
    path: "/fulfilment/webstores",
    name: "Shopify and webstores",
    parent: fulfilment,
    title: "Shopify and Webstore Order Fulfilment | DirectShelf",
    description:
      "Orders from your Shopify store or webstore sync to DirectShelf automatically. We pick, pack and ship branded parcels and track each one to your customer.",
    eyebrow: "Shopify and webstores",
    h1: "Your webstore takes the order. We take it from there.",
    lede: "Orders from your Shopify store or webstore sync to DirectShelf automatically. We pick, pack and ship branded parcels, on video, and track every one to your customer.",
    visual: {"diagram": {"title": "One webstore order", "layout": "flow", "nodes": [{"icon": "store", "kicker": "Your store", "title": "A customer orders", "chips": ["Shopify", "Your webstore"]}, {"icon": "layers", "kicker": "Sync", "title": "The order reaches our WMS", "chips": ["No retyping"]}, {"icon": "video", "kicker": "Warehouse", "title": "Picked by scan, packed on video", "chips": ["Your packaging", "Your guidelines"]}, {"icon": "truck", "kicker": "Delivery", "title": "Shipped through our courier network", "chips": ["Tracked to your customer"], "highlight": true}]}},
    whatTitle: "What webstore fulfilment means at DirectShelf.",
    what: [
      "Your own store is where your brand experience lives, so the parcel has to match it. We pack and quality-check every order to your brand guidelines and ship it as a branded parcel, with the packing video-recorded.",
      "Webstore orders draw on the same stock pool as your marketplace and B2B orders, so the stock you see is the stock you have, on every channel.",
    ],
    fit: [
      "sell on Shopify or their own webstore",
      "care how the parcel looks when it arrives",
      "also sell on marketplaces or to retail and want one stock count",
    ],
    pointsTitle: "Why brands send their webstore orders to us",
    points: [
      { title: "Orders sync automatically", body: "Shopify and webstore orders reach our WMS without anyone retyping them." },
      { title: "Packed to your guidelines", body: "Every order quality-checked and packed the way your brand asks." },
      { title: "Tracked to your customer", body: "Dispatched through our courier network and tracked to delivery." },
    ],
    included: "Behind every order",
    stepsTitle: "How a webstore order moves.",
    steps: [
      { title: "Order syncs", body: "An order on Shopify or your webstore reaches our WMS automatically." },
      { title: "Picked by scan", body: "The picker scans each item against the order." },
      { title: "Packed on video", body: "Packed to your brand guidelines, quality-checked and recorded." },
      { title: "Dispatched and tracked", body: "Shipped through our courier network and tracked to your customer." },
    ],
    quote: "Ecoright",
    faqs: [
      { q: "Does DirectShelf work with Shopify?", a: "Yes. Orders from Shopify and webstores sync into our WMS automatically." },
      {
        q: "Can parcels carry our branding?",
        a: "Yes. We pick, pack and ship branded parcels and quality-check every order to your brand guidelines.",
      },
      {
        q: "Who delivers the parcel?",
        a: "We dispatch through our courier partners and track every shipment to your customer.",
      },
      { q: "What happens to returns?", a: "Every return is received and logged, graded as per the agreed guidelines, and restocked accordingly. You get a returns report." },
    ],
    related: ["/fulfilment/marketplaces", "/fulfilment/b2b", "/platform/control-centre"],
    cta: {
      title: "Send us your webstore orders.",
      body: "Tell us your store platform, SKU count and monthly orders. We will call you back with how we would ship them.",
    },
  },
  {
    path: "/fulfilment/marketplaces",
    name: "Marketplaces",
    parent: fulfilment,
    title: "Marketplace Order Fulfilment for Brands | DirectShelf",
    description:
      "Amazon, Flipkart, Myntra and Nykaa orders fulfilled from the same stock as your webstore. For any D2C brand. 7 cities, packing on video.",
    eyebrow: "Marketplaces",
    h1: "Sell on every marketplace from one shelf of stock.",
    lede: "Amazon, Flipkart, Myntra, Nykaa and more, fulfilled from the same stock pool as your webstore and B2B orders, for brands in any category.",
    visual: {"diagram": {"title": "Every marketplace, one shelf", "layout": "flow", "nodes": [{"icon": "bag", "kicker": "Marketplaces", "title": "Orders from each account", "chips": ["Amazon", "Flipkart", "Myntra", "Nykaa"]}, {"icon": "boxes", "kicker": "One stock pool", "title": "Shared with your webstore and B2B", "chips": ["No overselling"], "highlight": true}, {"icon": "video", "kicker": "Warehouse", "title": "Scanned, picked, packed on video", "chips": ["Footage 45+ days"]}, {"icon": "truck", "kicker": "Dispatch", "title": "Marketplace logistics or our couriers", "chips": ["Tracked"]}]}},
    whatTitle: "What marketplace fulfilment means at DirectShelf.",
    what: [
      "Marketplaces bring volume, and they are hard on mistakes. A wrong or missing item costs you a return, a rating and sometimes a claim. Barcode-scanned picking and video-recorded packing are how we keep those down, and how a claim gets checked.",
      "Brands already shipping with us include Asa Beauty, Bare Anatomy, Chemist at Play, Kimirica, Renée Cosmetics and Ecoright, across beauty, personal care and lifestyle.",
    ],
    fit: [
      "sell on Amazon, Flipkart, Myntra or Nykaa",
      "run a D2C brand in any category, from fashion to FMCG",
      "also run a webstore and want one stock count",
    ],
    pointsTitle: "Why marketplace sellers pick DirectShelf",
    points: [
      { title: "One stock pool", body: "Marketplace, webstore and B2B orders from the same inventory, so you never oversell." },
      { title: "Proof on every order", body: "Every packing on video, with footage backed up for more than 45 days." },
      { title: "Any D2C category", body: "Fashion, beauty, FMCG, home, electronics and wellness, all from the same setup." },
    ],
    included: "Behind every order",
    stepsTitle: "How a marketplace order moves.",
    steps: [
      { title: "Stock in once", body: "Send your inventory once. Inward is recorded in the WMS." },
      { title: "Orders arrive", body: "Orders from your marketplace accounts reach our WMS automatically." },
      { title: "Scan, pick, pack", body: "Picked by barcode scan, packed and quality-checked on video." },
      { title: "Dispatched and tracked", body: "Shipped through the marketplace's own logistics or our courier network, and tracked." },
    ],
    faqs: [
      { q: "Which marketplaces do you fulfil for?", a: "Amazon, Flipkart, Myntra, Nykaa and more, all from one shared stock pool." },
      {
        q: "Which categories do you handle?",
        a: "Any D2C category: fashion, footwear, beauty and personal care, FMCG, home and living, electronics, and health and wellness.",
      },
      {
        q: "How do you handle a missing-item claim?",
        a: "Every order packing is video-recorded through VMS and the footage is backed up for more than 45 days, so the claim can be checked against the recording.",
      },
      {
        q: "Who ships marketplace orders?",
        a: "Both routes work: the marketplace's own logistics or our courier network, whichever the order needs.",
      },
      {
        q: "Can marketplace and webstore orders share stock?",
        a: "Yes. D2C and B2B stock and orders sit in one inventory view, so you never oversell.",
      },
    ],
    related: ["/fulfilment/webstores", "/fulfilment/b2b", "/platform/control-centre"],
    cta: {
      title: "Tell us which marketplaces you sell on.",
      body: "Share your marketplaces, SKU count and monthly orders. We will call you back with how we would fulfil them.",
    },
  },
  {
    path: "/fulfilment/b2b",
    name: "B2B orders",
    parent: fulfilment,
    title: "B2B Fulfilment for Retailers and Distributors | DirectShelf",
    description:
      "Bulk orders for retailers, distributors and modern trade, shipped from the same stock as your D2C orders, with appointment deliveries. 7 Indian cities.",
    eyebrow: "B2B orders",
    h1: "Bulk orders for retail, from the same stock as your D2C.",
    lede: "DirectShelf ships B2B orders for retailers, distributors and modern trade, with bulk and appointment deliveries. They come out of the same stock pool as your webstore and marketplace orders.",
    visual: {"diagram": {"title": "A bulk order, start to slot", "layout": "flow", "nodes": [{"icon": "briefcase", "kicker": "Your buyers", "title": "A B2B order arrives", "chips": ["Retailers", "Distributors", "Modern trade"]}, {"icon": "boxes", "kicker": "Same stock", "title": "From the pool your D2C uses", "chips": ["One inventory view"], "highlight": true}, {"icon": "scan", "kicker": "Warehouse", "title": "Picked and packed in bulk", "chips": ["Barcode scan", "On video"]}, {"icon": "truck", "kicker": "Delivery", "title": "Delivered to the slot", "chips": ["Bulk", "Appointment"]}]}},
    whatTitle: "What B2B fulfilment means at DirectShelf.",
    what: [
      "B2B orders are a different job from D2C parcels: larger quantities, and deliveries booked into a store's or distributor's receiving slot.",
      "We run both from one warehouse team and one inventory, so you see D2C and B2B stock and orders in a single dashboard instead of reconciling two.",
    ],
    fit: [
      "supply retailers, distributors or modern trade chains",
      "sell D2C too and want one stock count",
      "need deliveries booked to a receiving slot",
    ],
    pointsTitle: "Why brands run B2B with us",
    points: [
      { title: "Bulk and appointment deliveries", body: "Orders for retailers, distributors and modern trade, delivered to the slot." },
      { title: "One inventory view", body: "D2C and B2B stock and orders in a single dashboard, so you never oversell." },
      { title: "A team that has done it", body: "Our team has worked with Instacart, Zepto, Amazon, Blinkit and Reliance Retail." },
    ],
    included: "Behind every order",
    stepsTitle: "How a B2B order moves.",
    steps: [
      { title: "Stock in once", body: "One inventory serves your D2C and B2B orders." },
      { title: "B2B order arrives", body: "Orders for retailers, distributors and modern trade reach our WMS." },
      { title: "Picked and packed in bulk", body: "Barcode-scanned picking and packing on video, at bulk quantities." },
      { title: "Delivered to the slot", body: "Dispatched as a bulk or appointment delivery." },
    ],
    quote: "Renée Cosmetics",
    faqs: [
      { q: "Which B2B channels do you handle?", a: "Retailers, distributors and modern trade." },
      { q: "Do you do appointment deliveries?", a: "Yes. B2B orders ship as bulk and appointment deliveries." },
      {
        q: "Can B2B and D2C orders share stock?",
        a: "Yes. Both come out of one stock pool, and you see D2C and B2B stock and orders in a single dashboard.",
      },
    ],
    related: ["/fulfilment/webstores", "/fulfilment/marketplaces", "/platform/wms"],
    cta: {
      title: "Tell us who you supply.",
      body: "Share your retail and distributor accounts and monthly volumes. We will call you back with how we would ship them.",
    },
  },
  {
    path: "/fulfilment/how-it-works",
    name: "How fulfilment works",
    parent: fulfilment,
    title: "How Fulfilment Works: 4 Steps, 1-Minute Video | DirectShelf",
    description:
      "Watch one order go from your stock to your customer in a 1-minute video. Send inventory, receive orders, process them, ship. Here is each step.",
    eyebrow: "How fulfilment works",
    h1: "Four steps from your stock to your customer.",
    lede: "Watch one order make the journey in a 1-minute video, with sound and subtitles. Then read what happens at each step.",
    visual: "video",
    whatTitle: "What happens to one order.",
    what: [
      "You send stock once. After that, every order from your webstore, marketplaces and B2B accounts runs the same route: into our WMS, picked by barcode scan, packed and quality-checked on video, dispatched and tracked.",
      "The control centre watches every step in real time, and every movement is recorded, so if something goes wrong we can trace where.",
    ],
    pointsTitle: "What you can count on",
    points: [
      { title: "Orders come in on their own", body: "From Shopify, marketplaces and B2B channels, straight into the WMS." },
      { title: "Accuracy by scan", body: "Every item scanned against the order before it is packed." },
      { title: "Tracked to your customer", body: "Every shipment tracked after dispatch." },
    ],
    sections: {
      title: "The 4 steps",
      items: [
        {
          id: "send-inventory",
          title: "Send inventory",
          body: "Ship your inventory to our fulfilment centres across 7 cities. Inward is recorded in the WMS with batch and ageing.",
        },
        {
          id: "receive-orders",
          title: "Receive orders",
          body: "Orders arrive automatically from all your channels: Shopify, Amazon, Flipkart, Myntra, Nykaa and B2B.",
        },
        {
          id: "process-orders",
          title: "Process orders",
          body: "Our team picks by barcode scan, then packs and quality-checks every order to your brand guidelines. Every packing is on video.",
        },
        {
          id: "manage-shipping",
          title: "Manage shipping",
          body: "We dispatch via our courier network and track every shipment to your customer. Returns are graded as per the agreed guidelines, restocked, and reported to you.",
        },
      ],
    },
    included: "Behind every order",
    faqs: [
      {
        q: "How do our orders reach DirectShelf?",
        a: "Orders sync automatically from Shopify, marketplaces and B2B channels into our WMS, with a control centre watching every warehouse.",
      },
      {
        q: "Is every order checked before it ships?",
        a: "Yes. Each item is scanned against the order, and every order is packed and quality-checked on video.",
      },
      { q: "What happens to returns?", a: "Every return is received and logged, graded as per the agreed guidelines, and restocked accordingly. You get a returns report." },
    ],
    related: ["/fulfilment/webstores", "/fulfilment/marketplaces", "/platform/control-centre"],
    cta: {
      title: "Want to see it with your orders?",
      body: "Tell us your channels and monthly orders. We will call you back and walk you through it.",
    },
  },
  {
    // Santosh, 2026-12-14: brands supply their own packaging material; kitting is not a standard service but can be
    // done on request; labelling is not done as standard but is available on request (Venky, 2026-12-14).
    // Packaging and kitting stay sections (too little to say); returns has its own page.
    // Santosh, 2026-12-14: value-added services become part of the brand's pricing model, and how depends on the
    // model: pay per SKU/order, or pay monthly per space (two separate offerings). Rates are NOT KNOWN.
    path: "/value-added",
    name: "Value-added services",
    title: "Value-Added Services: Packing, Returns, Kitting | DirectShelf",
    description:
      "Pick, pack and ship in your own packaging, returns graded and restocked with a report, and kitting and labelling on request, all in one DirectShelf warehouse.",
    eyebrow: "Value-added services",
    h1: "The work around the order, done where your stock already sits.",
    lede: "Packing in your own packaging, returns graded and reported, and kitting and labelling on request, handled by the same DirectShelf team that picks and packs your orders, in the same warehouse.",
    visual: {"diagram": {"title": "Around every order", "layout": "list", "nodes": [{"icon": "packed", "kicker": "Standard", "title": "Pick, pack and ship", "chips": ["Scan", "Video", "Tracking"]}, {"icon": "gift", "kicker": "Standard", "title": "Packing in your own material", "chips": ["Your brand guidelines"]}, {"icon": "undo", "kicker": "Standard", "title": "Returns graded and reported"}, {"icon": "layers", "kicker": "On request", "title": "Kitting", "chips": ["Part of your pricing model"]}, {"icon": "tag", "kicker": "On request", "title": "Labelling", "chips": ["Part of your pricing model"]}]}},
    whatTitle: "Why it happens in one place.",
    what: [
      "Sending stock to a second vendor for packing or returns adds a trip, a handover and one more place for things to go missing. At DirectShelf this work happens in the warehouse that already holds your inventory.",
      "It is recorded the same way as everything else: every packing on video, and inward, outward and inventory moves recorded end to end.",
    ],
    pointsTitle: "Why brands add these services",
    points: [
      { title: "One team, one place", body: "No second vendor and no extra trip for your stock." },
      { title: "Packed to your brand", body: "Your packaging material, your brand guidelines, branded parcels." },
      { title: "On record", body: "Every packing on video, every move recorded." },
    ],
    sections: {
      title: "What we do",
      items: [
        {
          id: "pick-pack-ship",
          title: "Pick, pack and ship",
          body: "Barcode-scanned workflows for accurate dispatch, packing on video, and tracking after dispatch. It has its own page below.",
        },
        {
          id: "custom-packaging",
          title: "Custom packaging",
          body: "We pack your orders in your own packaging material, quality-checked to your brand guidelines, and ship them as branded parcels.",
        },
        { id: "kitting", title: "Kitting on request", body: "Not a standard service today. If your range needs kits or sets, we can put them together on request, as part of your pricing model." },
        { id: "labelling", title: "Labelling on request", body: "Not a standard service either. If your products need labels, we can apply them on request, as part of your pricing model." },
        { id: "returns", title: "Returns processing", body: "Every return graded as per the agreed guidelines, restocked, and reported to you. It has its own page below." },
      ],
    },
    included: "Behind every service",
    faqs: [
      {
        q: "Which value-added services does DirectShelf offer?",
        a: "Pick, pack and ship, packing in your own packaging material, returns processing, and kitting and labelling on request.",
      },
      {
        q: "Do you supply packaging material?",
        a: "No. Brands supply their own packaging material, and we pack with it to your brand guidelines.",
      },
      { q: "Do you label products?", a: "Not as a standard service. Labelling is available on request, as part of your pricing model." },
      {
        q: "How are value-added services priced?",
        a: "They become part of your pricing model. DirectShelf offers two: pay per SKU or per order, or pay a monthly rate for your space. How value-added services are charged depends on which one you are on.",
      },
      {
        q: "Do you put together kits or gift sets?",
        a: "Not as a standard service. If your range needs kits or sets, we can do it on request.",
      },
      {
        q: "Can parcels carry our branding?",
        a: "Yes. We pick, pack and ship branded parcels and quality-check every order to your brand guidelines.",
      },
      { q: "How are returns handled?", a: "Every return is received and logged, graded as per the agreed guidelines, and restocked accordingly. You get a returns report." },
    ],
    related: ["/value-added/pick-pack-ship", "/value-added/returns", "/fulfilment"],
    cta: {
      title: "Tell us what your orders need.",
      body: "Packing, returns or kits: share what you need and your monthly orders. We will call you back.",
    },
  },
  {
    path: "/value-added/pick-pack-ship",
    name: "Pick, pack and ship",
    parent: valueAdded,
    title: "Pick, Pack and Ship Services for D2C Brands | DirectShelf",
    description:
      "Barcode-scanned picking, packing quality-checked to your brand guidelines and recorded on video, then dispatch and tracking. From 7 Indian cities.",
    eyebrow: "Pick, pack and ship",
    h1: "Scanned when picked. Filmed when packed. Tracked once shipped.",
    lede: "Every order passes the same three checks: a barcode scan against the order at picking, a video recording at packing, and tracking after dispatch.",
    visual: {"diagram": {"title": "Three checks on every order", "layout": "flow", "nodes": [{"icon": "bag", "kicker": "Start", "title": "An order arrives", "chips": ["Shopify", "Marketplaces", "B2B"]}, {"icon": "scan", "kicker": "Check 1", "title": "Scanned against the order at picking", "chips": ["Barcode"]}, {"icon": "video", "kicker": "Check 2", "title": "Recorded on video at packing", "chips": ["VMS", "45+ days"], "highlight": true}, {"icon": "truck", "kicker": "Check 3", "title": "Tracked after dispatch", "chips": ["To your customer"]}]}},
    whatTitle: "Three checks on every order.",
    what: [
      "Fulfilment goes wrong in two familiar ways: the wrong item gets picked, or nobody can prove what went in the box. We close both. Pickers scan each item against the order, and every order is packed on video and quality-checked to your brand guidelines before it ships.",
      "Orders then go out through our courier network or a marketplace's own logistics, and every shipment is tracked to your customer. B2B orders run the same way at bulk quantities, with appointment deliveries.",
    ],
    pointsTitle: "What it gives you",
    points: [
      { title: "Scan to pick", body: "Barcode-scanned workflows for accurate dispatch." },
      { title: "Packed on video", body: "Each packing recorded through VMS, footage backed up for more than 45 days." },
      { title: "Tracked after dispatch", body: "Every shipment tracked to your customer." },
    ],
    included: "Behind every order",
    stepsTitle: "How one order is picked, packed and shipped.",
    steps: [
      { title: "Order arrives", body: "From Shopify, marketplaces or B2B channels, straight into the WMS." },
      { title: "Scan to pick", body: "The picker scans each item against the order." },
      { title: "Pack on video", body: "Packed and quality-checked to your brand guidelines, on camera." },
      { title: "Dispatch and track", body: "Shipped through our courier network and tracked to your customer." },
    ],
    quote: "Kimirica",
    faqs: [
      { q: "How do you make sure the right item is picked?", a: "Pickers scan each item against the order. Barcode-scanned workflows are how we keep dispatch accurate." },
      { q: "Is every order recorded?", a: "Yes. Every order packing is video-recorded through VMS, and footage is backed up for more than 45 days." },
      { q: "Do you pack to our brand guidelines?", a: "Yes. Every order is packed and quality-checked to your brand guidelines, and ships as a branded parcel." },
      { q: "Do you ship B2B orders too?", a: "Yes. Retailers, distributors and modern trade, with bulk and appointment deliveries." },
    ],
    related: ["/value-added", "/fulfilment/webstores", "/platform/control-centre"],
    cta: {
      title: "Send us your orders.",
      body: "Tell us your channels, SKU count and monthly orders. We will call you back with how we would pick, pack and ship them.",
    },
  },
  {
    // Santosh, 2026-12-14: returns come back faulty or for a change; each is graded as per the guidelines,
    // restocked, and the brand gets a returns report. Turnaround time is NOT KNOWN, so not written.
    path: "/value-added/returns",
    name: "Returns processing",
    parent: valueAdded,
    title: "Returns Processing for D2C Brands | DirectShelf",
    description:
      "Every return received, logged and graded as per agreed guidelines, then restocked accordingly, with a returns report for your brand. 7 Indian cities.",
    eyebrow: "Returns processing",
    h1: "Every return graded, restocked and reported back to you.",
    lede: "Returns come back for different reasons: a faulty item, or a customer who wanted a change. We receive each one, grade it as per the agreed guidelines, restock it accordingly and send you a returns report.",
    visual: {"diagram": {"title": "What happens to a return", "layout": "flow", "nodes": [{"icon": "undo", "kicker": "Received", "title": "Logged when it comes back", "chips": ["Faulty", "Customer change"]}, {"icon": "check", "kicker": "Checked", "title": "Inspected item by item"}, {"icon": "badge", "kicker": "Graded", "title": "As per the agreed guidelines"}, {"icon": "boxes", "kicker": "Restocked", "title": "Back on the shelf by grade"}, {"icon": "report", "kicker": "Reported", "title": "A returns report to your brand", "highlight": true}]}},
    whatTitle: "What happens to a return at DirectShelf.",
    what: [
      "A return is stock you have already paid to make and ship. Left unchecked in a corner, it is lost twice. At DirectShelf every return is received and logged, then graded as per the guidelines agreed with your brand.",
      "It is restocked according to that grade, and you get a returns report, so you know what came back and what happened to it.",
    ],
    fit: [
      "sell on webstores and marketplaces, where returns are part of the business",
      "want to know what came back and what happened to it",
      "sell products that need a careful check before going back on the shelf, such as apparel, electronics or personal care",
    ],
    pointsTitle: "Why brands hand us their returns",
    points: [
      { title: "Graded, not guessed", body: "Each return checked and graded as per the agreed guidelines." },
      { title: "Back on the shelf", body: "Returns restocked according to their grade." },
      { title: "Reported to you", body: "A returns report for your brand." },
    ],
    included: "Behind every return",
    stepsTitle: "How a return is processed.",
    steps: [
      { title: "Received and logged", body: "Every return is received and logged when it arrives." },
      { title: "Checked", body: "Faulty item or a change of mind, each return is checked." },
      { title: "Graded", body: "Graded as per the guidelines agreed with your brand." },
      { title: "Restocked and reported", body: "Restocked according to its grade, and included in your returns report." },
    ],
    faqs: [
      { q: "What happens to a returned item?", a: "Every return is received and logged, graded as per the agreed guidelines, and restocked accordingly." },
      { q: "Do we get a returns report?", a: "Yes. Every brand gets a returns report." },
      {
        q: "How are faulty returns handled?",
        a: "Faulty items are graded like every other return, as per the guidelines agreed with your brand.",
      },
    ],
    related: ["/value-added/pick-pack-ship", "/fulfilment/marketplaces", "/platform/wms"],
    cta: {
      title: "Tell us how your returns run today.",
      body: "Share your channels and your monthly returns. We will call you back with how we would grade and restock them.",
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
    visual: {"diagram": {"title": "Where the WMS sits", "layout": "flow", "nodes": [{"icon": "bag", "kicker": "Your channels", "title": "Orders from every channel", "chips": ["Shopify", "Webstore", "Amazon", "Flipkart", "Myntra", "Nykaa", "B2B"]}, {"icon": "layers", "kicker": "Order management", "title": "DirectShelf WMS, or yours", "chips": ["No forced switch", "Inward, ageing, batch"], "highlight": true}, {"icon": "scan", "kicker": "Warehouse floor", "title": "Barcode-scanned picking"}, {"icon": "truck", "kicker": "Out the door", "title": "Packed on video and dispatched", "chips": ["Tracked"]}]}},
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
  {
    // Office spaces (2026-12-18): brought back from the old site's /office-setup page (repo commit ad0d3f9),
    // rewritten. Facts only from that page: who it serves, the six services, why-us lines, client Harbor IT.
    // NOT KNOWN, so never written: cities, office locations, sizes, rates, lease terms. Old page phone
    // +91 99027 53404 differs from the main number; main number used until Santosh confirms.
    path: "/office-spaces",
    name: "Office spaces",
    title: "Office Setup for Startups, Enterprises and GCCs | DirectShelf",
    description:
      "DirectShelf helps startups, enterprises and GCCs find, negotiate and set up office space, and move their teams in, across multiple cities.",
    eyebrow: "Office spaces",
    hideProof: true,
    h1: "Office space for teams that are growing, found and set up for you.",
    lede: "Beyond warehousing, DirectShelf helps startups, enterprises and Global Capability Centres with office setup: finding the right space, negotiating the lease, getting it ready and moving your people in, across multiple cities.",
    visual: {
      diagram: {
        title: "From requirement to move-in",
        layout: "flow",
        nodes: [
          { icon: "check", kicker: "Step 1", title: "Your requirement", chips: ["Team size", "Growth plan"] },
          { icon: "building", kicker: "Step 2", title: "Space sourced", chips: ["Office parks", "Managed offices", "Coworking"] },
          { icon: "handshake", kicker: "Step 3", title: "Lease negotiated", chips: ["Structuring", "Renewals", "Lock-in"] },
          { icon: "briefcase", kicker: "Step 4", title: "Office set up", chips: ["Vendors", "Facilities", "Readiness"] },
          { icon: "users", kicker: "Step 5", title: "Your team moves in", chips: ["Relocation support"], highlight: true },
        ],
      },
    },
    whatTitle: "What office setup means at DirectShelf.",
    what: [
      "Growing teams need offices before they have time to look for them. We take the office journey off your plate: we work out what space you need, source it, negotiate the lease, coordinate the setup and help your employees move in.",
      "Our team works between landlords, developers, facility teams, vendors and your own people, so the office is ready on the day you need it. Clients have included Harbor IT.",
    ],
    fit: [
      "are a startup moving into a larger office",
      "are an enterprise or GCC opening or expanding an office in India",
      "want one team to handle offices in several cities",
    ],
    pointsTitle: "Why teams use DirectShelf for office space",
    points: [
      { title: "A network of spaces", body: "Strong connections across commercial office parks and managed workspaces." },
      { title: "Requirement to handover", body: "One team from the first conversation to the day you get the keys." },
      { title: "Startups to GCCs", body: "Experience with startups, enterprises and Global Capability Centres." },
    ],
    sections: {
      title: "What we handle",
      items: [
        { id: "workspace-strategy", title: "Workspace strategy", body: "Office sourcing and infrastructure planning, sized for your operations and your headcount growth." },
        { id: "managed-offices", title: "Managed offices and coworking", body: "Flexible workspace for startups and fast-moving teams that want to expand quickly at a controlled cost." },
        { id: "enterprise-setup", title: "Enterprise office setup", body: "Large-format offices and multi-city expansion for enterprises and GCC operations." },
        { id: "lease-negotiation", title: "Lease negotiation", body: "Commercial discussions, lease structuring, renewals, lock-in terms and the documentation around them." },
        { id: "setup-execution", title: "Setup and execution", body: "Infrastructure readiness, vendor coordination, facility management and occupancy planning." },
        { id: "relocation", title: "Employee relocation support", body: "Coordinating employee moves, workspace readiness and onboarding logistics." },
      ],
    },
    faqs: [
      { q: "Who is this for?", a: "Startups, enterprises and Global Capability Centres that need to open, expand or move an office." },
      { q: "Do you negotiate the lease?", a: "Yes. We handle the commercial discussions, lease structuring, renewals, lock-in terms and documentation." },
      { q: "Do you help our employees move?", a: "Yes. We coordinate employee relocation, workspace readiness and onboarding logistics." },
      { q: "Is this part of your warehousing service?", a: "It is a separate DirectShelf service. You can use it with or without our warehousing." },
    ],
    related: ["/warehousing/dedicated", "/warehousing", "/fulfilment"],
    cta: {
      title: "Planning an office move or expansion?",
      body: "Tell us your team size, the city and when you need to move in. We will call you back.",
    },
  },
];

export const pageByPath = (path: string) => servicePages.find((p) => p.path === path);
