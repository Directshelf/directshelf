import {
  ArrowDown,
  Boxes,
  CalendarClock,
  Check,
  ClipboardCheck,
  FileText,
  Home,
  Lock,
  type LucideIcon,
  Monitor,
  Package,
  PackageCheck,
  PackageOpen,
  Plug,
  ScanLine,
  ShoppingBag,
  Store,
  Truck,
  Undo2,
  Video,
  Warehouse,
} from "lucide-react";
import type { ArtKey } from "@/content/pages";
import { cities } from "@/content/site";
import { cn } from "@/lib/utils";

/*
 * Service-page hero art (2026-12-18, second pass). Venky: the first set of infographics all looked the same
 * (one icon-list template) and did not read. Now each page gets its own picture of the thing it sells:
 * a map, a rack plan, a floor plan, a chart, a conveyor, a ledger, a dashboard. Drawn in code (SVG and HTML),
 * so nothing is a photo, it costs nothing and it stays sharp. Every label is a fact stated on that page.
 * Sample numbers (stock counts, chart bars) are marked "Illustration" and claim nothing.
 */

const O = "#E8621A"; // Safety Orange
const MONO = "'IBM Plex Mono', ui-monospace, monospace";

const Frame = ({
  title,
  sample,
  note,
  children,
}: {
  title: string;
  sample?: boolean;
  note?: string;
  children: React.ReactNode;
}) => (
  <div className="p-5 sm:p-7">
    <div className="flex items-center justify-between gap-3">
      <p className="ds-label text-white/70">{title}</p>
      {sample && (
        <span className="ds-label shrink-0 rounded-full border border-white/20 px-2 py-0.5 text-[10px] text-white/60">
          Illustration
        </span>
      )}
    </div>
    <div className="mt-5">{children}</div>
    {note && <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-white/80">{note}</p>}
  </div>
);

const Legend = ({ items }: { items: { label: string; swatch: string; outline?: boolean }[] }) => (
  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/85">
    {items.map((i) => (
      <li key={i.label} className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-3 w-3 rounded-[3px]"
          style={i.outline ? { border: "1.5px dashed rgba(255,255,255,0.45)" } : { background: i.swatch }}
        />
        {i.label}
      </li>
    ))}
  </ul>
);

const Tile = ({ icon: Icon, label, className }: { icon: LucideIcon; label: string; className?: string }) => (
  <div className={cn("flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5", className)}>
    <Icon className="h-5 w-5 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
    <span className="text-sm font-semibold leading-5 text-white">{label}</span>
  </div>
);

/* ------------------------------------------------------------------ /warehousing: the 7-city map */

const PIN = "M0 0C-1.6-4.4-8-9.6-8-15.4A8 8 0 1 1 8-15.4C8-9.6 1.6-4.4 0 0Z";
// Same projection as home/IndiaMap.tsx; dx/dy place each name clear of its neighbours
const mapPins: Record<string, { x: number; y: number; dx: number; dy: number; anchor: "start" | "end" }> = {
  Ahmedabad: { x: 92.8, y: 341.9, dx: 18, dy: -10, anchor: "start" },
  Mumbai: { x: 99.2, y: 430.5, dx: 18, dy: -10, anchor: "start" },
  Hyderabad: { x: 216.4, y: 467.8, dx: 18, dy: -12, anchor: "start" },
  Kolkata: { x: 422.7, y: 352.2, dx: 18, dy: -10, anchor: "start" },
  Bangalore: { x: 197.7, y: 563.6, dx: -18, dy: -6, anchor: "end" },
  Tirupati: { x: 235.8, y: 549.5, dx: 20, dy: -26, anchor: "start" },
  Chennai: { x: 253.6, y: 561.2, dx: 20, dy: 4, anchor: "start" },
};

const NetworkMap = () => {
  const live = cities.filter((c) => mapPins[c]);
  return (
    <Frame title={`${live.length} cities, one network`} note="One team, one WMS and one control centre across every city.">
      <div className="relative mx-auto max-w-[340px]">
        <img
          src="/images/india-outline.svg"
          alt=""
          width={612}
          height={696}
          className="absolute inset-0 h-full w-full opacity-70 [filter:brightness(0)_invert(1)]"
        />
        <svg viewBox="0 0 612 696" role="img" aria-label={`Map of India with DirectShelf's cities: ${live.join(", ")}`} className="relative block h-auto w-full">
          {live.map((city) => {
            const p = mapPins[city];
            return (
              <g key={city}>
                <g transform={`translate(${p.x} ${p.y}) scale(1.35)`}>
                  <path d={PIN} fill={O} stroke="#fff" strokeWidth="1.5" />
                  <circle cy="-15.4" r="3.2" fill="#fff" />
                </g>
                <text x={p.x + p.dx} y={p.y - 15 + p.dy + 8} textAnchor={p.anchor} fontSize="25" fontWeight="600" fill="#fff">
                  {city}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Frame>
  );
};

/* ------------------------------------------------------------------ /warehousing/shared: rack plan */

const rackMap = ["BBBBCCCDD", "BBBYYCCDD", "BBYYYDDD_", "CCY___D__"];
const rackFill: Record<string, string> = { B: "#6F8FCB", C: "#57B2B0", D: "#A39AD6", Y: O };

const SharedRacks = () => (
  <Frame title="One warehouse, several brands" note="You pay for the space your range needs, not for a floor of your own.">
    <svg viewBox="0 0 360 176" role="img" aria-label="Top view of warehouse racks shared by several brands, with your brand's bays highlighted" className="block h-auto w-full">
      {rackMap.map((row, r) =>
        row.split("").map((code, c) => {
          const x = 12 + c * 38;
          const y = [8, 44, 96, 132][r];
          return code === "_" ? (
            <rect key={`${r}-${c}`} x={x + 0.75} y={y + 0.75} width="30.5" height="28.5" rx="4" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="4 3" />
          ) : (
            <rect key={`${r}-${c}`} x={x} y={y} width="32" height="30" rx="4" fill={rackFill[code]} opacity={code === "Y" ? 1 : 0.7} />
          );
        }),
      )}
      {/* The aisle between the two rack blocks */}
      <text x="180" y="89" textAnchor="middle" fontSize="9" fontFamily={MONO} letterSpacing="0.12em" fill="rgba(255,255,255,0.55)">
        AISLE
      </text>
    </svg>
    <Legend
      items={[
        { label: "Your brand", swatch: O },
        { label: "Other brands", swatch: "#6F8FCB" },
        { label: "Free bays", swatch: "", outline: true },
      ]}
    />
    <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
      {["Item type", "Order scale", "SKU count"].map((f, i) => (
        <span key={f} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-white/50">+</span>}
          <span className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-white/90">{f}</span>
        </span>
      ))}
      <span aria-hidden="true" className="text-white/50">=</span>
      <span className="rounded-full bg-ds-orange px-3 py-1 font-semibold text-ds-deep">Your quote</span>
    </div>
  </Frame>
);

/* ------------------------------------------------------------------ /warehousing/dedicated: floor plan */

const DedicatedPlan = () => (
  <Frame title="Your own area of the floor" note="Only your inventory inside. The term is agreed once we know the space you need.">
    <svg viewBox="0 0 360 222" role="img" aria-label="Warehouse floor plan with one fenced area marked for your brand only" className="block h-auto w-full">
      <rect x="8" y="8" width="344" height="192" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
      {/* Dock doors */}
      {[48, 104].map((x) => (
        <rect key={x} x={x} y="196" width="38" height="8" rx="2" fill="rgba(255,255,255,0.55)" />
      ))}
      <text x="48" y="218" fontSize="9" fontFamily={MONO} letterSpacing="0.12em" fill="rgba(255,255,255,0.6)">
        DOCKS
      </text>
      {/* Shared floor */}
      {[28, 50, 88, 110, 148].map((y) => (
        <rect key={y} x="24" y={y} width="126" height="14" rx="3" fill="rgba(255,255,255,0.14)" />
      ))}
      <text x="24" y="182" fontSize="9" fontFamily={MONO} letterSpacing="0.12em" fill="rgba(255,255,255,0.6)">
        SHARED FLOOR
      </text>
      {/* Your area */}
      <rect x="172" y="22" width="166" height="164" rx="10" fill="rgba(232,98,26,0.1)" stroke={O} strokeWidth="2" strokeDasharray="7 5" />
      <Lock x={186} y={34} size={15} color="#fff" strokeWidth={2} />
      <text x="207" y="46" fontSize="10.5" fontFamily={MONO} fontWeight="500" letterSpacing="0.1em" fill="#fff">
        YOUR BRAND ONLY
      </text>
      {[64, 86, 124, 146].map((y) => (
        <rect key={y} x="188" y={y} width="134" height="14" rx="3" fill={O} />
      ))}
    </svg>
    <ul className="mt-4 flex flex-wrap gap-2 text-sm text-white/90">
      {["Our team", "Our WMS", "Control centre"].map((t) => (
        <li key={t} className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1">
          {t}
        </li>
      ))}
    </ul>
  </Frame>
);

/* ------------------------------------------------------------------ /warehousing/managed: who does what */

const ManagedSplit = () => (
  <Frame title="Who does what">
    <p className="ds-label mb-2 text-[10px] text-white/60">You</p>
    <Tile icon={Package} label="Send your inventory" />
    <ArrowDown className="mx-auto my-2 h-5 w-5 text-white/50" strokeWidth={1.75} aria-hidden="true" />
    <div className="rounded-xl border-2 border-ds-orange bg-ds-orange/10 p-3">
      <p className="ds-label mb-2 text-[10px] text-white">DirectShelf runs all of this</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {(
          [
            [ClipboardCheck, "Receiving"],
            [Warehouse, "Storage"],
            [ScanLine, "Picking"],
            [Video, "Packing"],
            [Truck, "Dispatch"],
            [Undo2, "Returns"],
          ] as [LucideIcon, string][]
        ).map(([icon, label]) => (
          <Tile key={label} icon={icon} label={label} className="border-white/20 bg-ds-deep/60 px-2.5" />
        ))}
      </div>
    </div>
    <ArrowDown className="mx-auto my-2 h-5 w-5 text-white/50" strokeWidth={1.75} aria-hidden="true" />
    <p className="ds-label mb-2 text-[10px] text-white/60">You</p>
    <Tile icon={Monitor} label="See D2C and B2B stock in one dashboard" />
  </Frame>
);

/* ------------------------------------------------------------------ /warehousing/on-demand: space follows orders */

const orders = [38, 44, 40, 74, 52, 118, 128, 56];
const space = [60, 60, 60, 92, 60, 146, 146, 72];

const OnDemandChart = () => {
  const bx = (i: number) => 20 + i * 42;
  // Step line: the space in use, sitting just above the orders
  const line = space.map((s, i) => `${i === 0 ? "M" : "L"}${bx(i) - 6} ${160 - s} H${bx(i) + 36}`).join(" ");
  return (
    <Frame title="Space that follows your orders" sample note="Space goes up for a launch or a festive sale, and back down after. No long-term contract.">
      <svg viewBox="0 0 360 176" role="img" aria-label="Chart: the space you use rises with your orders at a launch and a festive sale, then drops back" className="block h-auto w-full">
        <path d={`${line} V160 H14 Z`} fill="rgba(232,98,26,0.12)" />
        {orders.map((h, i) => (
          <rect key={i} x={bx(i)} y={160 - h} width="30" height={h} rx="3" fill="rgba(255,255,255,0.28)" />
        ))}
        <path d={line} fill="none" stroke={O} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <line x1="10" y1="160.5" x2="352" y2="160.5" stroke="rgba(255,255,255,0.4)" />
        <text x={bx(3) + 15} y={160 - 92 - 9} textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">
          Launch
        </text>
        <text x={bx(5) + 36} y={160 - 146 - 6} textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">
          Festive sale
        </text>
        <text x="352" y="173" textAnchor="end" fontSize="9" fontFamily={MONO} letterSpacing="0.12em" fill="rgba(255,255,255,0.6)">
          TIME
        </text>
      </svg>
      <Legend
        items={[
          { label: "Your orders", swatch: "rgba(255,255,255,0.4)" },
          { label: "Space you use", swatch: O },
        ]}
      />
    </Frame>
  );
};

/* ------------------------------------------------------------------ /fulfilment: every channel, one stock pool */

const Pill = ({ children }: { children: React.ReactNode }) => (
  <li className="rounded-full border border-white/20 bg-white/[0.07] px-3 py-1 text-sm text-white/90">{children}</li>
);

const Curves = ({ from, to }: { from: number[]; to: number[] }) => (
  <svg viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true" className="block h-9 w-full">
    {from.flatMap((a) =>
      to.map((b) => (
        <path
          key={`${a}-${b}`}
          d={`M${a} 0 C${a} 20 ${b} 16 ${b} 36`}
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
        />
      )),
    )}
  </svg>
);

const FulfilmentFunnel = () => (
  <Frame title="Every channel, one stock pool">
    <ul className="flex flex-wrap justify-center gap-1.5">
      {["Shopify", "Webstore", "Amazon", "Flipkart", "Myntra", "Nykaa", "B2B"].map((c) => (
        <Pill key={c}>{c}</Pill>
      ))}
    </ul>
    <Curves from={[30, 90, 150, 210, 270]} to={[150]} />
    <div className="mx-auto flex max-w-[300px] items-center gap-3 rounded-xl border-2 border-ds-orange bg-ds-orange/10 px-4 py-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ds-orange text-ds-deep">
        <Boxes className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div>
        <p className="text-base font-bold leading-6 text-white">One stock pool</p>
        <p className="text-sm leading-5 text-white/75">Picked by scan, packed on video</p>
      </div>
    </div>
    <Curves from={[150]} to={[75, 225]} />
    <div className="grid grid-cols-2 gap-3">
      {(
        [
          [Home, "Your customers", "Courier network, tracked"],
          [Store, "Retail and distributors", "Bulk and appointment deliveries"],
        ] as [LucideIcon, string, string][]
      ).map(([Icon, title, body]) => (
        <div key={title} className="rounded-xl border border-white/15 bg-white/[0.06] p-3 text-center">
          <Icon className="mx-auto h-6 w-6 text-white" strokeWidth={1.75} aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold leading-5 text-white">{title}</p>
          <p className="mt-0.5 text-xs leading-4 text-white/70">{body}</p>
        </div>
      ))}
    </div>
  </Frame>
);

/* ------------------------------------------------------------------ /fulfilment/webstores: phone and parcel */

const WebstorePhone = () => (
  <Frame title="From checkout to your customer" note="Shipped through our courier network and tracked to your customer.">
    <div className="grid grid-cols-[auto_1fr] items-center gap-5">
      {/* The shopper's phone */}
      <div aria-hidden="true" className="w-[124px] rounded-[22px] border-2 border-white/40 bg-ds-deep p-2">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/30" />
        <p className="rounded bg-white/10 px-1.5 py-0.5 text-center font-mono text-[9px] text-white/70">your-store.in</p>
        <div className="mt-2 flex h-16 items-center justify-center rounded-lg bg-white/10">
          <ShoppingBag className="h-7 w-7 text-white/80" strokeWidth={1.5} />
        </div>
        <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/25" />
        <div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/15" />
        <p className="mt-2 flex items-center justify-center gap-1 rounded-md bg-ds-orange py-1.5 text-[10px] font-bold text-ds-deep">
          <Check className="h-3 w-3" strokeWidth={3} /> Order placed
        </p>
      </div>
      {/* What DirectShelf does with it */}
      <ol className="space-y-3">
        {(
          [
            [Plug, "Syncs to our WMS", "No retyping"],
            [ScanLine, "Picked by scan", "Checked against the order"],
            [Video, "Packed on video", "In your packaging"],
            [Truck, "Dispatched", "Tracked to delivery"],
          ] as [LucideIcon, string, string][]
        ).map(([Icon, title, body]) => (
          <li key={title} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-ds-navy">
              <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-5 text-white">{title}</span>
              <span className="block text-xs leading-4 text-white/70">{body}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  </Frame>
);

/* ------------------------------------------------------------------ /fulfilment/marketplaces: stock ledger */

const sold: [string, number][] = [
  ["Amazon", 3],
  ["Flipkart", 2],
  ["Myntra", 1],
  ["Nykaa", 2],
  ["Your webstore", 4],
];

const MarketplaceLedger = () => {
  const start = 120;
  const left = start - sold.reduce((n, [, q]) => n + q, 0);
  return (
    <Frame title="One count across every marketplace" sample note="Every channel sells from the same number, so you never oversell.">
      <div className="rounded-xl border border-white/15 bg-ds-deep/70 p-4">
        <div className="flex items-end justify-between border-b border-white/15 pb-3">
          <div>
            <p className="ds-label text-[10px] text-white/60">One SKU, this morning</p>
            <p className="mt-1 text-sm font-semibold text-white">Units on the shelf</p>
          </div>
          <p className="font-mono text-3xl font-medium leading-none text-white">{start}</p>
        </div>
        <ul>
          {sold.map(([name, q]) => (
            <li key={name} className="flex items-center justify-between border-b border-dashed border-white/10 py-2 text-sm">
              <span className="text-white/90">{name}</span>
              <span className="font-mono text-white/80">&minus;{q}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-ds-orange px-3 py-2.5 text-ds-deep">
          <span className="text-sm font-bold">Left, on every channel</span>
          <span className="font-mono text-2xl font-medium leading-none">{left}</span>
        </div>
      </div>
    </Frame>
  );
};

/* ------------------------------------------------------------------ /fulfilment/b2b: the delivery slip */

const B2BSlip = () => (
  <Frame title="A bulk order, delivered to the slot">
    <div className="rounded-xl bg-white p-4 text-ds-ink">
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-ds-navy/25 pb-3">
        <div>
          <p className="ds-label text-[10px] text-ds-slate">B2B order</p>
          <p className="mt-0.5 text-lg font-bold leading-6">Bulk delivery</p>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ds-navy text-white">
          <Truck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>
      <dl className="divide-y divide-ds-navy/10 text-sm">
        <div className="py-3">
          <dt className="ds-label text-[10px] text-ds-slate">Deliver to</dt>
          <dd className="mt-1.5 flex flex-wrap gap-1.5">
            {["Retailers", "Distributors", "Modern trade"].map((t) => (
              <span key={t} className="rounded-full bg-ds-grey px-2.5 py-1 font-medium">
                {t}
              </span>
            ))}
          </dd>
        </div>
        <div className="flex items-center gap-3 py-3">
          <CalendarClock className="h-5 w-5 shrink-0 text-ds-navy" strokeWidth={1.75} aria-hidden="true" />
          <div>
            <dt className="ds-label text-[10px] text-ds-slate">Delivery</dt>
            <dd className="font-semibold">Bulk, or to an appointment slot</dd>
          </div>
        </div>
        <div className="flex items-center gap-3 pt-3">
          <Boxes className="h-5 w-5 shrink-0 text-ds-navy" strokeWidth={1.75} aria-hidden="true" />
          <div>
            <dt className="ds-label text-[10px] text-ds-slate">Stock from</dt>
            <dd className="font-semibold">The same pool as your D2C orders</dd>
          </div>
        </div>
      </dl>
      {/* Pallets going out */}
      <svg viewBox="0 0 300 44" aria-hidden="true" className="mt-4 block h-auto w-full">
        {[0, 1, 2, 3].map((p) => (
          <g key={p} transform={`translate(${6 + p * 62} 0)`}>
            {[0, 1].flatMap((r) =>
              [0, 1].map((c) => (
                <rect key={`${r}-${c}`} x={c * 23} y={r * 17} width="21" height="15" rx="2" fill={p === 3 ? O : "#14284B"} opacity={p === 3 ? 1 : 0.85 - p * 0.2} />
              )),
            )}
            <rect x="-2" y="35" width="48" height="4" rx="1.5" fill="#14284B" opacity="0.35" />
          </g>
        ))}
        <path d="M258 20 H288 M281 13 L289 20 L281 27" fill="none" stroke="#14284B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </Frame>
);

/* ------------------------------------------------------------------ /value-added: what goes into the box */

const Callout = ({ tag, title, align }: { tag: string; title: string; align: "left" | "right" }) => (
  <div className={align === "left" ? "text-right" : "text-left"}>
    <p className={cn("ds-label text-[10px]", tag === "On request" ? "text-white/60" : "text-white")}>{tag}</p>
    <p className="mt-0.5 text-sm font-semibold leading-5 text-white">{title}</p>
  </div>
);

const ValueAddedBox = () => (
  <Frame title="Around every order">
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
      <div className="space-y-6">
        <Callout tag="Standard" title="Your own packaging material" align="left" />
        <Callout tag="On request" title="Kitting" align="left" />
      </div>
      <svg viewBox="0 0 120 128" aria-hidden="true" className="block h-auto w-[112px] sm:w-[156px]">
        {/* Products standing in the open carton */}
        <rect x="32" y="26" width="20" height="36" rx="3" fill={O} />
        <rect x="56" y="16" width="16" height="46" rx="3" fill="rgba(255,255,255,0.75)" />
        <rect x="76" y="32" width="14" height="30" rx="3" fill="rgba(255,255,255,0.4)" />
        {/* Flaps */}
        <path d="M18 56 L4 38 H44 L60 56 Z" fill="#1d3763" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M102 56 L116 38 H76 L60 56 Z" fill="#1d3763" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Carton */}
        <rect x="18" y="56" width="84" height="64" rx="3" fill="#1d3763" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        <rect x="30" y="76" width="60" height="22" rx="3" fill="#fff" />
        <text x="60" y="90.5" textAnchor="middle" fontSize="8" fontFamily={MONO} fontWeight="600" letterSpacing="0.06em" fill="#0B1830">
          YOUR BRAND
        </text>
      </svg>
      <div className="space-y-6">
        <Callout tag="Standard" title="Packed to your guidelines" align="right" />
        <Callout tag="On request" title="Labelling" align="right" />
      </div>
    </div>
    <div className="mt-6 grid grid-cols-2 gap-2">
      <Tile icon={PackageCheck} label="Pick, pack and ship" />
      <Tile icon={Undo2} label="Returns graded and reported" />
    </div>
  </Frame>
);

/* ------------------------------------------------------------------ /value-added/pick-pack-ship: the line */

const Conveyor = () => (
  <Frame title="Three checks on every order">
    <svg viewBox="0 0 360 132" role="img" aria-label="A packing line: a parcel scanned at picking, filmed at packing, and loaded on a tracked truck" className="block h-auto w-full">
      {/* Belt */}
      <rect x="8" y="104" width="246" height="10" rx="5" fill="rgba(255,255,255,0.18)" />
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={20 + i * 22} cy="109" r="3" fill="rgba(255,255,255,0.5)" />
      ))}
      {/* 1. Scan */}
      <path d="M28 104 V44 H92 V104" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
      <rect x="50" y="40" width="20" height="9" rx="2" fill="#fff" />
      <path d="M60 49 L40 86 H80 Z" fill="rgba(232,98,26,0.18)" />
      <rect x="40" y="74" width="40" height="30" rx="3" fill="#1d3763" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
      {[47, 51, 56, 59, 64, 68, 72].map((x, i) => (
        <rect key={x} x={x} y="81" width={i % 2 ? 1.5 : 2.5} height="16" fill="#fff" />
      ))}
      <line x1="38" y1="89" x2="82" y2="89" stroke={O} strokeWidth="2.5" strokeLinecap="round" />
      {/* 2. Film */}
      <rect x="166" y="30" width="26" height="15" rx="3" fill="#fff" />
      <path d="M192 34 L202 29 V46 L192 41 Z" fill="#fff" />
      <circle cx="173" cy="37.5" r="2.8" fill={O} />
      <text x="208" y="41" fontSize="9.5" fontFamily={MONO} fontWeight="600" letterSpacing="0.08em" fill="#fff">
        REC
      </text>
      <path d="M179 45 L156 76 M179 45 L204 76" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="160" y="74" width="40" height="30" rx="3" fill="#1d3763" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
      <rect x="176" y="74" width="8" height="30" fill="rgba(255,255,255,0.35)" />
      {/* 3. Track */}
      <g transform="translate(300 52) scale(1.1)">
        <path d={PIN} fill={O} stroke="#fff" strokeWidth="1.5" />
        <circle cy="-15.4" r="3.2" fill="#fff" />
      </g>
      <rect x="270" y="66" width="46" height="40" rx="3" fill="#1d3763" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
      <path d="M316 80 H332 L344 93 V106 H316 Z" fill="#1d3763" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="262" y1="114.5" x2="352" y2="114.5" stroke="rgba(255,255,255,0.3)" />
      {[284, 330].map((x) => (
        <circle key={x} cx={x} cy="108" r="6.5" fill="#0B1830" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
      ))}
    </svg>
    <ol className="mt-4 grid grid-cols-3 gap-2 text-center">
      {[
        ["Check 1", "Scanned at picking"],
        ["Check 2", "Filmed at packing"],
        ["Check 3", "Tracked after dispatch"],
      ].map(([n, t]) => (
        <li key={n}>
          <p className="ds-label text-[10px] text-white/60">{n}</p>
          <p className="mt-1 text-sm font-semibold leading-5 text-white">{t}</p>
        </li>
      ))}
    </ol>
  </Frame>
);

/* ------------------------------------------------------------------ /value-added/returns: the loop */

type LoopNode = { x: number; y: number; icon: LucideIcon; label: string; lx: number; ly: number; anchor: "start" | "middle" | "end" };
// lx/ly place each label outside the ring, clear of the arrows
const loop: LoopNode[] = [
  { x: 180, y: 52, icon: PackageOpen, label: "Return arrives", lx: 0, ly: -34, anchor: "middle" },
  { x: 272, y: 144, icon: ClipboardCheck, label: "Checked", lx: 34, ly: 5, anchor: "start" },
  { x: 180, y: 236, icon: Check, label: "Graded", lx: 0, ly: 44, anchor: "middle" },
  { x: 88, y: 144, icon: Boxes, label: "Restocked", lx: -34, ly: 5, anchor: "end" },
];

const ReturnsLoop = () => (
  <Frame title="What happens to a return" note="Graded as per the agreed guidelines, restocked by grade, and reported to you.">
    <svg viewBox="-44 0 448 292" role="img" aria-label="A loop: a return arrives, is checked, graded and restocked, with a returns report sent to your brand" className="mx-auto block h-auto w-full max-w-[440px]">
      <defs>
        <marker id="ds-loop-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L8 5 L1 9" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      {[
        "M209.95 57.01 A92 92 0 0 1 266.99 114.05",
        "M266.99 173.95 A92 92 0 0 1 209.95 230.99",
        "M150.05 230.99 A92 92 0 0 1 93.01 173.95",
        "M93.01 114.05 A92 92 0 0 1 150.05 57.01",
      ].map((d, i) => (
        <path key={d} d={d} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeDasharray={i === 3 ? "5 5" : undefined} markerEnd="url(#ds-loop-arrow)" />
      ))}
      {loop.map(({ x, y, icon: Icon, label, lx, ly, anchor }, i) => (
        <g key={label}>
          <circle cx={x} cy={y} r="25" fill={i === 3 ? O : "#fff"} />
          <Icon x={x - 12} y={y - 12} size={24} color="#0B1830" strokeWidth={1.9} />
          <text x={x + lx} y={y + ly} textAnchor={anchor} fontSize="13.5" fontWeight="600" fill="#fff">
            {label}
          </text>
        </g>
      ))}
      {/* The report goes to the brand */}
      <FileText x={166} y={112} size={28} color="#fff" strokeWidth={1.6} />
      <text x="180" y="160" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">
        Returns report
      </text>
      <text x="180" y="176" textAnchor="middle" fontSize="11.5" fill="rgba(255,255,255,0.75)">
        to your brand
      </text>
    </svg>
  </Frame>
);

/* ------------------------------------------------------------------ /platform/wms: the inventory screen */

const stockRows: [string, string, number, number][] = [
  ["SKU A", "Batch 03", 12, 510],
  ["SKU B", "Batch 02", 45, 340],
  ["SKU C", "Batch 01", 78, 64],
  ["SKU D", "Batch 03", 6, 120],
];

const WmsScreen = () => (
  <Frame title="Your stock, as the WMS sees it" sample>
    <div className="overflow-hidden rounded-xl border border-white/15 bg-ds-deep/80">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        {[0, 1, 2].map((d) => (
          <span key={d} aria-hidden="true" className="h-2 w-2 rounded-full bg-white/25" />
        ))}
        <p className="ml-2 font-mono text-[11px] text-white/70">Inventory</p>
        <p className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-white">
          <span aria-hidden="true" className="ds-rec h-1.5 w-1.5 rounded-full bg-ds-orange" /> Live
        </p>
      </div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="ds-label text-[10px] text-white/60">
            <th className="px-3 py-2 font-medium">Item</th>
            <th className="px-2 py-2 font-medium">Batch</th>
            <th className="px-2 py-2 font-medium">Ageing</th>
            <th className="px-3 py-2 text-right font-medium">Units</th>
          </tr>
        </thead>
        <tbody>
          {stockRows.map(([sku, batch, days, units]) => (
            <tr key={sku} className="border-t border-white/10">
              <td className="px-3 py-2.5 font-semibold text-white">{sku}</td>
              <td className="px-2 py-2.5 text-white/80">{batch}</td>
              <td className="px-2 py-2.5">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-12 overflow-hidden rounded-full bg-white/15">
                    <span className="block h-full rounded-full" style={{ width: `${Math.min(100, days * 1.25)}%`, background: days > 60 ? O : "#fff" }} />
                  </span>
                  <span className="font-mono text-xs text-white/80">{days}d</span>
                </span>
              </td>
              <td className="px-3 py-2.5 text-right font-mono text-white">{units}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border-t border-white/10 px-3 py-2.5">
        <p className="ds-label text-[10px] text-white/60">Orders syncing in from</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {["Shopify", "Amazon", "Flipkart", "Myntra", "Nykaa", "B2B"].map((c) => (
            <li key={c} className="rounded-full border border-white/20 px-2.5 py-0.5 text-xs text-white/90">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="mt-3">
      <Tile icon={Plug} label="Already on a WMS? We work with yours." />
    </div>
  </Frame>
);

/* ------------------------------------------------------------------ /office-spaces: the floor plan */

const Chair = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="3.2" fill="rgba(255,255,255,0.55)" />;

const OfficePlan = () => (
  <Frame title="An office, ready for your team">
    <svg viewBox="0 0 360 200" role="img" aria-label="Office floor plan with desks for your team, two meeting rooms, a cabin and a reception" className="block h-auto w-full">
      <rect x="6" y="6" width="348" height="188" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      {/* Walls, with door gaps */}
      <path
        d="M236 6 V60 M236 78 V90 H354 M295 6 V90 M6 128 H60 M78 128 H106 V194 M276 194 V128 H300 M318 128 H354"
        fill="none"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="2"
      />
      {/* Desks for the team */}
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <g key={`${r}-${c}`}>
            <rect x={24 + c * 40} y={22 + r * 32} width="30" height="12" rx="2.5" fill={O} />
            <Chair x={39 + c * 40} y={41 + r * 32} />
          </g>
        )),
      )}
      {/* Meeting rooms */}
      {[265.5, 324.5].map((cx) => (
        <g key={cx}>
          <rect x={cx - 14} y="34" width="28" height="26" rx="6" fill="rgba(255,255,255,0.3)" />
          <Chair x={cx - 21} y={47} />
          <Chair x={cx + 21} y={47} />
          <Chair x={cx} y={27} />
          <Chair x={cx} y={67} />
        </g>
      ))}
      {/* Cabin and reception */}
      <rect x="296" y="150" width="40" height="13" rx="2.5" fill="rgba(255,255,255,0.3)" />
      <Chair x={316} y={171} />
      <path d="M22 150 H66 V176" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <Chair x={40} y={166} />
      {(
        [
          [24, 120, "YOUR TEAM"],
          [244, 84, "MEETING"],
          [14, 189, "RECEPTION"],
          [284, 189, "CABIN"],
        ] as [number, number, string][]
      ).map(([x, y, t]) => (
        <text key={t} x={x} y={y} fontSize="8.5" fontFamily={MONO} letterSpacing="0.12em" fill="rgba(255,255,255,0.7)">
          {t}
        </text>
      ))}
    </svg>
    <ol className="mt-5 grid grid-cols-2 gap-2">
      {["Space sourced", "Lease negotiated", "Office set up", "Team moved in"].map((s, i) => (
        <li key={s} className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-sm font-semibold text-white">
          <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full", i === 3 ? "bg-ds-orange text-ds-deep" : "bg-white text-ds-navy")}>
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
          {s}
        </li>
      ))}
    </ol>
  </Frame>
);

const art: Record<ArtKey, () => JSX.Element> = {
  network: NetworkMap,
  shared: SharedRacks,
  dedicated: DedicatedPlan,
  managed: ManagedSplit,
  onDemand: OnDemandChart,
  fulfilment: FulfilmentFunnel,
  webstore: WebstorePhone,
  marketplace: MarketplaceLedger,
  b2b: B2BSlip,
  valueAdded: ValueAddedBox,
  conveyor: Conveyor,
  returns: ReturnsLoop,
  wms: WmsScreen,
  office: OfficePlan,
};

const Art = ({ name }: { name: ArtKey }) => {
  const Picture = art[name];
  return <Picture />;
};

export default Art;
