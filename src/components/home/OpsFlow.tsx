import { useEffect, useState } from "react";
import { Check, CircleDot, Cpu, DoorOpen, PackageCheck, ScanBarcode, ShieldCheck, Truck, Video } from "lucide-react";
import { cities } from "@/content/site";

/*
 * Control centre view (2026-12-05).
 * v1 (hub-and-spoke diagram) was rejected by Venky as too close to Prozo's animation. v2 shows DirectShelf's own
 * control centre screen. v3 (this) adds, at Venky's request, the shared-warehouse mechanism and one control centre
 * watching many warehouses:
 *   - Warehouse network: all live cities, each online; the screen switches between sites, one order cycle each.
 *   - Camera wall (real deck photos) captioned with the site on screen.
 *   - Shared warehouse floor: one floor, three brands (Brand A/B/C, illustrative, not clients), each in its own
 *     zone with open bays; the bay being picked lights up in the current order's brand zone.
 *   - Order journey: received (WMS), picked (barcode), packed on camera (VMS), quality checked, dispatched
 *     (courier partner); each order has a brand and a channel.
 *   - Gate and movement log, and a D2C + B2B inventory strip.
 * Every label comes from claims on this site (shared warehousing, monitored operations, "Every warehouse. One
 * control centre."). No counts, volumes or other made-up numbers; the only live figure is the IST clock.
 * Motion: a tick every 1.6 s after mount, never under prefers-reduced-motion (then everything shows complete).
 */

const channels = ["Shopify webstore", "Marketplace", "B2B order"];
const stages = [
  { label: "Order received", note: "Synced into the WMS", icon: Cpu },
  { label: "Picked", note: "Barcode-scanned", icon: ScanBarcode },
  { label: "Packed on camera", note: "VMS video saved", icon: Video },
  { label: "Quality checked", note: "Before it ships", icon: PackageCheck },
  { label: "Dispatched", note: "Through a courier partner", icon: Truck },
];
const gateLog = [
  { text: "Vehicle in, gate pass verified", icon: DoorOpen },
  { text: "Inward stock scanned and recorded", icon: ScanBarcode },
  { text: "Outward movement logged", icon: Truck },
  { text: "Keyless access, 24/7 security", icon: ShieldCheck },
];

/* Shared floor: 3 rows x 12 bays. Each brand owns a zone; "." is an open bay (space to grow into). */
const brands = [
  { key: "A", label: "Brand A", color: "#E8621A" },
  { key: "B", label: "Brand B", color: "#6F9BE0" },
  { key: "C", label: "Brand C", color: "#E9EEF6" },
] as const;
const FLOOR = ["AAAAA.BBBB.C", "AAAA.BBBBBCC", "AAA..BBB.CCC"];
const bayColor = (k: string) => brands.find((b) => b.key === k)?.color;
/* Bays to light up when an order of that brand is picked (row, col), cycled per order */
const pickBays: Record<string, [number, number][]> = {
  A: [[0, 2], [1, 1], [2, 0]],
  B: [[1, 7], [0, 8], [2, 6]],
  C: [[2, 10], [1, 11], [0, 11]],
};

const Camera = ({ src, label, tag, pos }: { src: string; label: string; tag: string; pos: string }) => (
  <figure className="relative aspect-[16/10] overflow-hidden rounded-lg bg-black ring-1 ring-white/10">
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover opacity-80 saturate-[0.65]"
      style={{ objectPosition: pos }}
    />
    <span aria-hidden="true" className="ds-scan pointer-events-none absolute inset-x-0 top-0 h-1/3" />
    <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/80 to-transparent px-2.5 pb-2 pt-6">
      <span className="truncate font-mono text-[10px] uppercase tracking-wider text-white/85 sm:text-[11px]">{label}</span>
      <span className="shrink-0 font-mono text-[10px] text-white/60">{tag}</span>
    </figcaption>
    <span className="absolute left-2.5 top-2 inline-flex items-center gap-1.5 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] text-white">
      <span className="ds-rec h-1.5 w-1.5 rounded-full bg-[#E5484D]" />
      REC
    </span>
  </figure>
);

const PanelLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">{children}</p>
);

const useIstClock = (on: boolean) => {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
    setT(fmt());
    if (!on) return;
    const id = window.setInterval(() => setT(fmt()), 1000);
    return () => window.clearInterval(id);
  }, [on]);
  return t;
};

const OpsFlow = () => {
  const [motion, setMotion] = useState(false);
  const [tick, setTick] = useState(-1); // -1 = static (SSR / reduced motion): everything complete

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMotion(true);
    setTick(0);
    const id = window.setInterval(() => setTick((t) => t + 1), 1600);
    return () => window.clearInterval(id);
  }, []);

  const clock = useIstClock(motion);
  const cycle = stages.length + 1; // one extra beat with the order complete before the next one starts
  const order = tick < 0 ? 0 : Math.floor(tick / cycle); // which order we are on
  const step = tick < 0 ? stages.length : tick % cycle; // stages done so far
  const channel = channels[order % channels.length];
  const brand = brands[order % brands.length];
  const site = cities[order % cities.length];
  const pickAt = pickBays[brand.key][order % 3];
  const picking = motion && step === 1; // the "Picked" stage is in progress
  const picked = motion && step >= 2 && step < cycle;
  const logStart = tick < 0 ? 0 : tick % gateLog.length;
  const log = [0, 1, 2].map((i) => gateLog[(logStart + i) % gateLog.length]);

  return (
    <section aria-labelledby="opsflow-title" className="bg-white py-16 md:py-24">
      <div className="container">
        <div data-reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <p className="ds-label mb-3 text-ds-slate">Inside the control centre</p>
          <h2 id="opsflow-title" className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
            Every warehouse. One control centre.
          </h2>
          <p className="mt-4 text-base leading-[26px] text-ds-slate">
            Brands share warehouse space with their own zone, stock and records. Our central control centre watches every
            warehouse in real time and tracks each order from the moment it arrives to the moment it leaves with a courier
            partner.
          </p>
        </div>

        {/* The "screen" */}
        <div
          data-reveal
          className="overflow-hidden rounded-[20px] bg-ds-deep text-white shadow-[0_40px_90px_-45px_rgba(11,24,48,0.9)] ring-1 ring-ds-navy/40"
          role="img"
          aria-label={`Illustration of the DirectShelf control centre screen watching warehouses in ${cities.join(", ")}: live cameras, a shared warehouse floor where three brands each have their own zone, one order moving from received to picked, packed on camera, quality checked and dispatched, a gate log, and one inventory view for D2C and B2B stock.`}
        >
          {/* Title bar */}
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 md:px-6">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/70 sm:text-xs">DirectShelf control centre</span>
            <span className="ml-auto inline-flex items-center gap-2 rounded-full bg-ds-orange/15 px-2.5 py-1 font-mono text-[11px] font-medium text-ds-orange">
              <span className="ds-rec h-1.5 w-1.5 rounded-full bg-ds-orange" />
              LIVE
            </span>
            <span className="hidden font-mono text-[11px] text-white/60 sm:inline">{clock ? `${clock} IST` : "IST"}</span>
          </div>

          {/* Warehouse network: one control centre, many sites */}
          <div className="flex flex-col gap-3 border-b border-white/10 px-4 py-3 md:flex-row md:items-center md:px-6">
            <PanelLabel>Warehouse network</PanelLabel>
            <ul className="flex flex-wrap gap-1.5 md:ml-auto">
              {cities.map((c) => {
                const on = motion && c === site;
                return (
                  <li
                    key={c}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs transition-colors duration-500 ${
                      on ? "bg-ds-orange text-ds-deep font-semibold" : "bg-white/[0.06] text-white/75 ring-1 ring-white/10"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-ds-deep" : "bg-emerald-400"}`} aria-hidden="true" />
                    {c}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid gap-4 p-4 md:p-6 lg:grid-cols-[1.35fr_1fr] lg:gap-6">
            {/* Left: cameras for the site on screen + shared floor */}
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-3">
                <Camera src="/images/warehouse-aisle.webp" label={`${site} · Storage`} tag="CAM 01" pos="50% 40%" />
                <Camera src="/images/packing-station.webp" label={`${site} · Packing`} tag="VMS" pos="50% 55%" />
              </div>

              <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <PanelLabel>Shared warehouse floor · {site}</PanelLabel>
                  <ul className="flex flex-wrap gap-3">
                    {brands.map((b) => (
                      <li key={b.key} className="inline-flex items-center gap-1.5 text-xs text-white/75">
                        <span className="h-2.5 w-2.5 rounded-sm" style={{ background: b.color }} aria-hidden="true" />
                        {b.label}
                      </li>
                    ))}
                    <li className="inline-flex items-center gap-1.5 text-xs text-white/55">
                      <span className="h-2.5 w-2.5 rounded-sm border border-dashed border-white/40" aria-hidden="true" />
                      Open bay
                    </li>
                  </ul>
                </div>
                <div className="mt-3 grid gap-1.5" aria-hidden="true">
                  {FLOOR.map((row, r) => (
                    <div key={r} className="grid grid-cols-12 gap-1.5">
                      {row.split("").map((k, c) => {
                        const color = bayColor(k);
                        const hot = pickAt[0] === r && pickAt[1] === c && (picking || picked);
                        return (
                          <span
                            key={c}
                            className={`relative h-5 rounded-[3px] transition-[opacity,box-shadow] duration-500 sm:h-6 ${
                              color ? "" : "border border-dashed border-white/20"
                            }`}
                            style={
                              color
                                ? {
                                    background: color,
                                    opacity: hot ? 1 : motion && k !== brand.key ? 0.28 : 0.62,
                                    boxShadow: hot ? `0 0 0 2px #0B1830, 0 0 0 4px ${color}` : undefined,
                                  }
                                : undefined
                            }
                          >
                            {hot && picking && <span className="ds-step-ping absolute inset-0 rounded-[3px] ring-2 ring-white" />}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-5 text-white/60">
                  One floor, separate zones: each brand's stock is stored, picked and recorded on its own.
                </p>
              </div>
            </div>

            {/* Right: the current order + gate log */}
            <div className="grid gap-4">
              <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <PanelLabel>Order journey</PanelLabel>
                  <span key={order} className="ds-log-in inline-flex items-center gap-2 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                    <span className="h-2 w-2 rounded-sm" style={{ background: brand.color }} aria-hidden="true" />
                    {brand.label} · {channel}
                  </span>
                </div>
                <ol className="relative mt-5 grid gap-4">
                  <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-px bg-white/10" />
                  <span
                    aria-hidden="true"
                    className="absolute left-[15px] top-3 w-px bg-ds-orange transition-[height] duration-700 ease-out"
                    style={{ height: `calc(${(Math.min(step, stages.length - 1) / (stages.length - 1)) * 100}% - 24px)` }}
                  />
                  {stages.map(({ label, note, icon: Icon }, i) => {
                    const done = i < step;
                    const current = i === step && step < stages.length;
                    return (
                      <li key={label} className="relative flex items-center gap-3">
                        <span
                          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1 transition-colors duration-500 ${
                            done
                              ? "bg-ds-orange text-ds-deep ring-ds-orange"
                              : current
                                ? "bg-ds-deep text-ds-orange ring-ds-orange"
                                : "bg-ds-deep text-white/40 ring-white/15"
                          }`}
                        >
                          {done ? <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" /> : <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
                          {current && <span aria-hidden="true" className="ds-step-ping absolute inset-0 rounded-full ring-1 ring-ds-orange" />}
                        </span>
                        <span className="min-w-0">
                          <span className={`block text-sm font-semibold transition-colors duration-500 ${done || current ? "text-white" : "text-white/50"}`}>{label}</span>
                          <span className="block text-xs text-white/50">{note}</span>
                        </span>
                        {current && (
                          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ds-orange">
                            <CircleDot className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                            In progress
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10">
                <PanelLabel>Gate and movement log · {site}</PanelLabel>
                <ul className="mt-3 grid gap-2">
                  {log.map(({ text, icon: Icon }, i) => (
                    <li
                      key={`${text}-${tick}`}
                      className={`flex items-center gap-3 text-sm ${i === 0 && motion ? "ds-log-in text-white" : "text-white/65"}`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-white/60" strokeWidth={1.75} aria-hidden="true" />
                      {text}
                      <Check className="ml-auto h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2} aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Inventory strip */}
          <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center md:px-6">
            <PanelLabel>One inventory view</PanelLabel>
            <div className="flex flex-1 items-center gap-3">
              <span className="text-xs text-white/70">D2C</span>
              <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <span className={`absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-ds-orange/0 via-ds-orange to-ds-orange/0 ${motion ? "ds-sync" : "opacity-60"}`} />
              </span>
              <span className="text-xs text-white/70">B2B</span>
            </div>
            <p className="text-xs text-white/60">Stock and orders in sync across warehouses, so you never oversell.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpsFlow;
