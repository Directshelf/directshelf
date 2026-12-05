import { useEffect, useRef, useState } from "react";
import { Check, Cpu, PackageCheck, ScanBarcode, Truck, Video } from "lucide-react";
import { cities } from "@/content/site";

/*
 * "Every warehouse. One control centre." (2026-12-05, v4)
 * Venky: v3 looked complicated. This tells one idea at a time, as a looping four-scene story:
 *   0. One square: a DirectShelf warehouse.
 *   1. The square splits into a collage of brand partitions (shared warehousing).
 *   2. Zoom into one brand's partition: an order goes received -> picked -> packed on camera -> quality checked
 *      -> dispatched through a courier partner.
 *   3. Zoom out: that warehouse is one of every live city's warehouses, all watched by one control centre.
 * Brands are generic labels (Brand A-F), not clients. Every claim is already on the site; no counts or volumes.
 * Motion: a timer walks the scenes after mount. Under prefers-reduced-motion, and in the prerendered HTML, it
 * stays on scene 1 (the collage) with a caption, as a still image.
 */

const brands = ["Brand A", "Brand B", "Brand C", "Brand D", "Brand E", "Brand F"];
const flow = [
  { label: "Order received", icon: Cpu },
  { label: "Picked", icon: ScanBarcode },
  { label: "Packed on camera", icon: Video },
  { label: "Quality checked", icon: PackageCheck },
  { label: "Dispatched", icon: Truck },
];
const captions = [
  "A DirectShelf warehouse",
  "Shared by many brands, each in its own partition",
  "Inside Brand A's partition: from order to dispatch",
  "Every warehouse. One control centre.",
];
// Scene lengths in ms; scene 2 = zoom (1100) + one beat per step + a hold
const STEP_MS = 850;
const durations = [1800, 3400, 1100 + flow.length * STEP_MS + 1500, 4200];

/** Warehouse partitions: 3 columns x 2 rows */
const cell = (i: number) => ({ left: `${(i % 3) * 33.333}%`, top: `${Math.floor(i / 3) * 50}%` });

const OpsFlow = () => {
  const stage = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState(false);
  const [scene, setScene] = useState(1); // static default: the collage
  const [step, setStep] = useState(flow.length); // static default: flow complete

  // Start the story from the single square the first time the stage scrolls into view
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stage.current;
    if (!el) return;
    setScene(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMotion(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scene timeline
  useEffect(() => {
    if (!motion) return;
    const id = window.setTimeout(() => setScene((s) => (s + 1) % 4), durations[scene]);
    return () => window.clearTimeout(id);
  }, [scene, motion]);

  // Order steps inside the zoomed partition
  useEffect(() => {
    if (!motion) return;
    if (scene !== 2) {
      setStep(-1);
      return;
    }
    const timers = flow.map((_, i) => window.setTimeout(() => setStep(i), 1100 + i * STEP_MS));
    return () => timers.forEach(window.clearTimeout);
  }, [scene, motion]);

  const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
  const zoomed = scene === 2;
  const network = scene === 3;

  return (
    <section aria-labelledby="opsflow-title" className="bg-white py-16 md:py-24">
      <div className="container">
        <div data-reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <p className="ds-label mb-3 text-ds-slate">Shared warehousing, one control centre</p>
          <h2 id="opsflow-title" className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
            Every warehouse. One control centre.
          </h2>
          <p className="mt-4 text-base leading-[26px] text-ds-slate">
            Brands share our warehouses, each in its own partition with its own stock and records. Every order is
            tracked to dispatch, and one control centre watches every warehouse.
          </p>
        </div>

        <div
          data-reveal
          role="img"
          aria-label={`Animation: one DirectShelf warehouse splits into partitions for several brands; zooming into one brand's partition shows an order received, picked, packed on camera, quality checked and dispatched; zooming out shows warehouses in ${cities.join(", ")}, all watched by one control centre.`}
          className="relative overflow-hidden rounded-[20px] bg-ds-deep shadow-[0_40px_90px_-45px_rgba(11,24,48,0.9)] ring-1 ring-ds-navy/40"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:22px_22px]" />

          {/* Stage */}
          <div ref={stage} className="relative aspect-square [--zoom:4.3] sm:aspect-[16/10] sm:[--zoom:3.2] lg:aspect-[16/8] lg:[--zoom:3.4]">
            {/* Caption */}
            <p
              key={scene}
              className="ds-log-in absolute left-4 top-4 z-30 max-w-[80%] font-mono text-[11px] uppercase tracking-[0.12em] text-white/75 md:left-6 md:top-5 md:text-xs"
            >
              {captions[scene]}
            </p>

            {/* The warehouse: one square, then partitions; zooms into Brand A, then shrinks away */}
            <div
              className="absolute left-1/2 top-1/2 aspect-[3/2] w-[78%] sm:w-[52%] lg:w-[44%]"
              style={{
                transform: `translate(-50%, -50%) ${
                  zoomed ? "scale(var(--zoom)) translate(33.333%, 25%)" : network ? "scale(0.3)" : "scale(1)"
                }`,
                opacity: network ? 0 : 1,
                transition: `transform 1.1s ${ease}, opacity 0.6s ease ${network ? "0.4s" : "0s"}`,
              }}
            >
              {/* Scene 0: the single square */}
              <div
                className="absolute inset-0 flex items-center justify-center rounded-2xl border border-white/25 bg-[#13243F]"
                style={{ opacity: scene === 0 ? 1 : 0, transition: "opacity 0.6s ease" }}
              >
                <span className="text-center">
                  <span className="block text-lg font-bold text-white md:text-2xl">DirectShelf warehouse</span>
                  <span className="mt-1 block text-xs text-white/60 md:text-sm">One floor, ready to share</span>
                </span>
              </div>

              {/* Scenes 1-2: brand partitions */}
              {brands.map((b, i) => {
                const spread = scene >= 1;
                const a = i === 0;
                return (
                  <div
                    key={b}
                    className="absolute p-1 md:p-1.5"
                    style={{
                      ...(spread ? cell(i) : { left: "33.333%", top: "25%" }),
                      width: "33.333%",
                      height: "50%",
                      opacity: spread ? (zoomed && !a ? 0.25 : 1) : 0,
                      transform: spread ? "scale(1)" : "scale(0.6)",
                      transition: `left 0.9s ${ease} ${i * 0.08}s, top 0.9s ${ease} ${i * 0.08}s, opacity 0.6s ease ${spread ? i * 0.08 : 0}s, transform 0.9s ${ease} ${i * 0.08}s`,
                    }}
                  >
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-lg ring-1 ${
                        a ? "bg-ds-orange ring-ds-orange text-ds-deep" : "bg-[#1D3A66] ring-white/15 text-white"
                      }`}
                    >
                      <span className="text-[11px] font-bold sm:text-sm" style={{ opacity: zoomed ? 0 : 1, transition: "opacity 0.4s" }}>
                        {b}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Scene 2 overlay: the order flow inside Brand A's partition (not scaled, so text stays crisp) */}
            <div
              className="absolute inset-0 z-20 flex items-center justify-center pt-12 sm:pt-0"
              style={{ opacity: zoomed ? 1 : 0, transition: `opacity 0.5s ease ${zoomed ? "0.9s" : "0s"}`, pointerEvents: "none" }}
            >
              <div className="w-[82%] max-w-md sm:w-[46%]">
                <p className="text-center text-xl font-extrabold text-ds-deep md:text-2xl">Brand A</p>
                <ol className="mt-3 grid gap-2 sm:mt-4 sm:gap-2.5 md:mt-5">
                  {flow.map(({ label, icon: Icon }, i) => {
                    const done = i < step;
                    const now = i === step;
                    return (
                      <li
                        key={label}
                        className={`flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm font-semibold sm:py-2 transition-colors duration-500 md:text-[15px] ${
                          done ? "bg-ds-deep/85 text-white" : now ? "bg-ds-deep text-white ring-2 ring-white" : "bg-ds-deep/20 text-ds-deep/70"
                        }`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                          {done ? <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" /> : <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
                        </span>
                        {label}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Scene 3: zoom out to every warehouse, one control centre */}
            <div
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-4 pb-8 pt-14 sm:pb-6 sm:pt-12 md:gap-6 md:px-10"
              style={{
                opacity: network ? 1 : 0,
                transform: network ? "scale(1)" : "scale(1.25)",
                transition: `opacity 0.7s ease ${network ? "0.5s" : "0s"}, transform 1.1s ${ease} ${network ? "0.3s" : "0s"}`,
                pointerEvents: "none",
              }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-ds-orange px-3.5 py-1.5 text-xs font-bold text-ds-deep md:text-sm">
                <span className="ds-rec h-2 w-2 rounded-full bg-ds-deep" />
                One control centre
              </span>
              <ul className="grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4 md:gap-3">
                {cities.map((c, i) => (
                  <li
                    key={c}
                    className={`rounded-lg px-2 py-1.5 ring-1 sm:p-2 md:p-3 ${i === 0 ? "bg-[#1D3A66] ring-ds-orange" : "bg-[#13243F] ring-white/15"} ${
                      i === cities.length - 1 ? "col-span-2 sm:col-span-1" : ""
                    }`}
                    style={{ opacity: network ? 1 : 0, transition: `opacity 0.5s ease ${network ? 0.6 + i * 0.1 : 0}s` }}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold text-white md:text-sm">{c}</span>
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 grid grid-cols-3 gap-0.5 sm:mt-2" aria-hidden="true">
                      {brands.map((b, j) => (
                        <span key={b} className={`h-2 rounded-[2px] md:h-2.5 ${i === 0 && j === 0 ? "bg-ds-orange" : "bg-white/20"}`} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Scene progress */}
            {motion && (
              <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-1.5" aria-hidden="true">
                {captions.map((c, i) => (
                  <span key={c} className={`h-1.5 rounded-full transition-all duration-500 ${i === scene ? "w-6 bg-ds-orange" : "w-1.5 bg-white/30"}`} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpsFlow;
