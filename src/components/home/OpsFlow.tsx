import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Check, Cpu, PackageCheck, ScanBarcode, Truck, Video } from "lucide-react";
import { cities } from "@/content/site";

/*
 * "Every warehouse. One control centre." (2026-12-05, v5)
 *
 * One world, one camera, no cuts (Venky: "maintain continuity, can't cut off one from other"):
 *   0. One square: a DirectShelf warehouse, carrying the logo.
 *   1. The same square opens into partitions of different sizes (brands of any size share the floor).
 *      The partitions ARE the square: in scene 0 they sit edge to edge; the gaps simply open.
 *   2. The camera pushes into Brand A's partition. The round-icon order journey from the earlier control-centre
 *      screen appears inside it: received -> picked -> packed on camera -> quality checked -> dispatched.
 *   3. The camera pulls straight back out, past the warehouse, until every city's warehouse is in frame inside
 *      one control-centre outline. Then it eases back into the first warehouse and the loop restarts.
 *
 * How it is built: a single SVG. Everything lives in world coordinates inside one <g> whose transform is the
 * camera; each scene only changes which rectangle the camera frames. Detail that belongs to one zoom level
 * (the order journey, city names, the control-centre chip) is authored in screen pixels for that level and
 * fades with distance, the way labels do on a map.
 *
 * Brands are generic labels (Brand A-G), not clients. Every claim is already on the site; no counts or volumes.
 * Reduced motion and the prerendered HTML show scene 1 as a still.
 */

type R = { x: number; y: number; w: number; h: number };
type Layout = { w: number; h: number; cols: number; tiles: R[] };

const G = 14; // gap between partitions, world units

/* Partitions of different sizes. Index 0 is Brand A (the one the camera visits); the last is open space. */
const WIDE: Layout = {
  w: 1200,
  h: 720,
  cols: 4,
  tiles: [
    { x: 320, y: 0, w: 560, h: 440 },
    { x: 0, y: 0, w: 306, h: 270 },
    { x: 0, y: 284, w: 306, h: 156 },
    { x: 894, y: 0, w: 306, h: 180 },
    { x: 894, y: 194, w: 306, h: 246 },
    { x: 0, y: 454, w: 430, h: 266 },
    { x: 444, y: 454, w: 392, h: 266 },
    { x: 850, y: 454, w: 350, h: 266 },
  ],
};
const TALL: Layout = {
  w: 900,
  h: 1040,
  cols: 3,
  tiles: [
    { x: 0, y: 0, w: 440, h: 465 },
    { x: 454, y: 0, w: 446, h: 240 },
    { x: 454, y: 254, w: 446, h: 211 },
    { x: 0, y: 479, w: 330, h: 270 },
    { x: 344, y: 479, w: 556, h: 128 },
    { x: 344, y: 621, w: 556, h: 128 },
    { x: 0, y: 763, w: 520, h: 277 },
    { x: 534, y: 763, w: 366, h: 277 },
  ],
};
const names = ["Brand A", "Brand B", "Brand C", "Brand D", "Brand E", "Brand F", "Brand G", "Open space"];
/* Other warehouses reuse the layout mirrored, so no two neighbours look the same */
const VARIANT = [0, 1, 2, 3, 2, 3, 1];
const flip = (t: R, L: Layout, v: number): R => ({
  ...t,
  x: v & 1 ? L.w - t.x - t.w : t.x,
  y: v & 2 ? L.h - t.y - t.h : t.y,
});

const flow = [
  { label: "Order received", note: "Synced into the WMS", icon: Cpu },
  { label: "Picked", note: "Barcode-scanned", icon: ScanBarcode },
  { label: "Packed on camera", note: "VMS video saved", icon: Video },
  { label: "Quality checked", note: "Before it ships", icon: PackageCheck },
  { label: "Dispatched", note: "Through a courier partner", icon: Truck },
];
const captions = [
  "One DirectShelf warehouse",
  "Shared by brands of any size",
  "Every order tracked to dispatch",
  "One control centre, every warehouse",
];

const ZOOM_IN = 1300;
const STEP = 800;
const DUR = [1900, 3200, ZOOM_IN + flow.length * STEP + 1300, 5200];

const DEEP = "#0B1830";
const BLOCK = "#13243F";
const FLOOR = "#0F1D37";
const TILE = "#1D3A66";
const PANEL = "#101F3A";
const ORANGE = "#E8621A";
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";

type Inset = { t: number; r: number; b: number; l: number };
/** Camera that frames world rect `r` inside the stage, clear of the caption (top) and the dots (bottom) */
const fit = (r: R, vw: number, vh: number, i: Inset, max = 99) => {
  const aw = vw - i.l - i.r;
  const ah = vh - i.t - i.b;
  const s = Math.min(aw / r.w, ah / r.h, max);
  return { s, tx: i.l + (aw - r.w * s) / 2 - r.x * s, ty: i.t + (ah - r.h * s) / 2 - r.y * s };
};

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const OpsFlow = () => {
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1200, h: 600 });
  const [motion, setMotion] = useState(false);
  const [active, setActive] = useState(false);
  const [scene, setScene] = useState(1); // still image: the open warehouse
  const [step, setStep] = useState(flow.length); // still image: journey complete

  // Stage size in px: the SVG viewBox follows it, so 1 view unit = 1 px
  useIsoLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth && el.clientHeight) setSize({ w: el.clientWidth, h: el.clientHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Start from the single square when the stage scrolls into view; pause while it is off screen
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stage.current;
    if (!el) return;
    setScene(0);
    setStep(-1);
    const io = new IntersectionObserver(
      ([e]) => {
        setActive(e.isIntersecting);
        if (e.isIntersecting) setMotion(true);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!motion || !active) return;
    const id = window.setTimeout(() => setScene((s) => (s + 1) % 4), DUR[scene]);
    return () => window.clearTimeout(id);
  }, [scene, motion, active]);

  useEffect(() => {
    if (!motion) return;
    if (scene !== 2) {
      const id = window.setTimeout(() => setStep(-1), 500); // reset once the journey has faded out
      return () => window.clearTimeout(id);
    }
    const timers = Array.from({ length: flow.length + 1 }, (_, i) =>
      window.setTimeout(() => setStep(i), ZOOM_IN + i * STEP),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [scene, motion]);

  const geo = useMemo(() => {
    const { w: vw, h: vh } = size;
    const tall = vw / vh < 1.15;
    const L = tall ? TALL : WIDE;
    const inset: Inset = tall ? { t: 54, r: 14, b: 38, l: 14 } : { t: 58, r: 32, b: 42, l: 32 };
    const A = L.tiles[0];

    const floor: R = { x: -G, y: -G, w: L.w + 2 * G, h: L.h + 2 * G };
    const camW = fit(floor, vw, vh, inset);
    const camP = fit(A, vw, vh, inset, 1.05);

    // Every warehouse on a grid; the first one stays at the origin so the camera never loses it
    const n = cities.length;
    const rows = Math.ceil(n / L.cols);
    const gx = L.w * 0.2;
    const gy = L.h * (tall ? 0.36 : 0.42);
    const pos = (i: number) => {
      const row = Math.floor(i / L.cols);
      const inRow = row === rows - 1 ? n - row * L.cols : L.cols;
      const offset = ((L.cols - inRow) * (L.w + gx)) / 2;
      return { x: offset + (i % L.cols) * (L.w + gx), y: row * (L.h + gy) };
    };
    const pad = L.w * 0.12;
    const netInset = { ...inset, t: inset.t + 16 };
    // City names are sized in screen px, so the room above the first row depends on the zoom, and the zoom on
    // the outline. Two passes settle it: a first guess, then the real thing.
    const frameFor = (top: number): R => ({
      x: -pad,
      y: -top,
      w: L.cols * L.w + (L.cols - 1) * gx + 2 * pad,
      h: top + rows * L.h + (rows - 1) * gy + pad,
    });
    const tagFor = (s: number) => Math.min(13 / s, L.w / (9 * 0.72)); // "Ahmedabad" must fit its warehouse
    const s1 = fit(frameFor(gy), vw, vh, netInset).s;
    const frame = frameFor(G + tagFor(s1) * 1.3 + 32 / s1); // name + clearance for the chip on the outline
    const camN = fit(frame, vw, vh, netInset);
    const tagFont = tagFor(camN.s);

    return { tall, L, A, floor, camW, camP, camN, pos, frame, tagFont };
  }, [size]);

  const { tall, L, A, floor, camW, camP, camN, pos, frame, tagFont } = geo;
  const closed = scene === 0;
  const zoomed = scene === 2;
  const network = scene === 3;
  const cam = zoomed ? camP : network ? camN : camW;
  const t = (v: string) => (motion ? v : "none");
  const camDur = zoomed ? ZOOM_IN / 1000 : network ? 1.6 : 1.5;

  // Sizes that belong to one zoom level, converted from screen px to world units
  const labelFont = (tall ? 12 : 14) / camW.s;
  const labelPad = (tall ? 9 : 12) / camW.s;
  const dotR = 4.5 / camN.s;

  // Order journey, authored in px for the zoomed partition
  const pw = A.w * camP.s;
  const ph = A.h * camP.s;
  const padX = pw < 400 ? 16 : 24;
  const headerH = ph < 380 ? 48 : 62;
  const pitch = (ph - headerH - (ph < 380 ? 12 : 18)) / flow.length;
  const r = Math.max(12, Math.min(22, pitch * 0.36));
  const ic = r * 0.86;
  const labelPx = pitch >= 60 ? 16 : pitch >= 48 ? 14.5 : 13.5;
  const notePx = labelPx - 3.5;
  const titlePx = ph < 380 ? 17 : 21;
  const cx = padX + r;
  const rowY = (i: number) => headerH + pitch * (i + 0.5);
  const progress = step < 0 ? 0 : Math.min(step, flow.length - 1) / (flow.length - 1);

  // Brand A's name stays put and simply ends up as the partition's title
  const aLabel = zoomed
    ? {
        x: A.x + padX / camP.s,
        y: A.y + (headerH * 0.62 - titlePx * 0.8) / camP.s,
        k: titlePx / (labelFont * camP.s),
      }
    : { x: A.x + labelPad, y: A.y + labelPad, k: 1 };

  const bandW = L.w * 0.9;

  return (
    <section aria-labelledby="opsflow-title" className="bg-white py-16 md:py-24">
      <div className="container">
        <div data-reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <p className="ds-label mb-3 text-ds-slate">Shared warehousing, one control centre</p>
          <h2 id="opsflow-title" className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
            Every warehouse. One control centre.
          </h2>
          <p className="mt-4 text-base leading-[26px] text-ds-slate">
            Brands of any size share our warehouses, each in its own partition with its own stock and records. Every
            order is tracked to dispatch, and one control centre watches every warehouse.
          </p>
        </div>

        <div
          data-reveal
          role="img"
          aria-label={`Animation: one DirectShelf warehouse opens into partitions of different sizes for several brands; the view moves into one brand's partition, where an order is received, picked, packed on camera, quality checked and dispatched; the view then pulls back to show warehouses in ${cities.join(", ")}, all inside one control centre.`}
          className="relative overflow-hidden rounded-[20px] bg-ds-deep shadow-[0_40px_90px_-45px_rgba(11,24,48,0.9)] ring-1 ring-ds-navy/40"
        >
          <div ref={stage} className="relative aspect-[3/4] sm:aspect-[16/10] lg:aspect-[2/1]">
            <svg
              viewBox={`0 0 ${size.w} ${size.h}`}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              style={{ fontFamily: "inherit" }}
            >
              <defs>
                <linearGradient id="ds-sweep-grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.09" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <clipPath id="ds-net-clip">
                  <rect x={frame.x} y={frame.y} width={frame.w} height={frame.h} rx={L.w * 0.08} />
                </clipPath>
              </defs>

              {/* The camera */}
              <g
                style={{
                  transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.s})`,
                  transition: t(`transform ${camDur}s ${EASE}`),
                }}
              >
                {/* Control centre: one outline around every warehouse, with a slow sweep across it */}
                <g style={{ opacity: network ? 1 : 0, transition: t(`opacity ${network ? "0.6s" : "0.3s"} ease ${network ? "0.9s" : "0s"}`) }}>
                  <rect
                    x={frame.x}
                    y={frame.y}
                    width={frame.w}
                    height={frame.h}
                    rx={L.w * 0.08}
                    fill="rgba(255,255,255,0.025)"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth={1.2}
                    vectorEffect="non-scaling-stroke"
                  />
                  <g clipPath="url(#ds-net-clip)">
                    <rect
                      x={0}
                      y={frame.y}
                      width={bandW}
                      height={frame.h}
                      fill="url(#ds-sweep-grad)"
                      className={network && motion ? "ds-sweep" : undefined}
                      style={
                        {
                          "--sweep-from": `${frame.x - bandW}px`,
                          "--sweep-to": `${frame.x + frame.w}px`,
                          transform: `translateX(${frame.x - bandW}px)`,
                        } as CSSProperties
                      }
                    />
                  </g>
                </g>

                {/* The other warehouses: there all along, they come into view as the camera pulls back */}
                {cities.slice(1).map((c, j) => {
                  const i = j + 1;
                  const p = pos(i);
                  return (
                    <g
                      key={c}
                      style={{
                        opacity: network ? 1 : 0,
                        transition: t(`opacity 0.6s ease ${network ? 0.35 + j * 0.07 : 0}s`),
                      }}
                    >
                      <rect
                        x={p.x - G}
                        y={p.y - G}
                        width={L.w + 2 * G}
                        height={L.h + 2 * G}
                        rx={22}
                        fill={FLOOR}
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth={1}
                        vectorEffect="non-scaling-stroke"
                      />
                      {L.tiles.map((tile, k) => {
                        const f = flip(tile, L, VARIANT[i % VARIANT.length]);
                        const open = k === L.tiles.length - 1;
                        return (
                          <rect
                            key={k}
                            x={p.x + f.x}
                            y={p.y + f.y}
                            width={f.w}
                            height={f.h}
                            rx={12}
                            fill={open ? "none" : TILE}
                            stroke={open ? "rgba(255,255,255,0.3)" : "none"}
                            strokeDasharray={open ? "3 3" : undefined}
                            strokeWidth={1}
                            vectorEffect="non-scaling-stroke"
                          />
                        );
                      })}
                    </g>
                  );
                })}

                {/* The warehouse we follow */}
                <rect
                  x={floor.x}
                  y={floor.y}
                  width={floor.w}
                  height={floor.h}
                  rx={22}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  style={{
                    fill: closed ? BLOCK : FLOOR,
                    stroke: closed ? "rgba(255,255,255,0.24)" : "rgba(255,255,255,0.14)",
                    transition: t("fill 0.8s ease, stroke 0.8s ease"),
                  }}
                />
                {L.tiles.map((tile, i) => {
                  const isA = i === 0;
                  const open = i === L.tiles.length - 1;
                  return (
                    <rect
                      key={i}
                      x={tile.x}
                      y={tile.y}
                      width={tile.w}
                      height={tile.h}
                      rx={12}
                      strokeWidth={isA ? 1.5 : 1}
                      strokeDasharray={open ? "3 3" : undefined}
                      vectorEffect="non-scaling-stroke"
                      style={{
                        // Closed: each partition grows by the gap, so together they read as one square
                        transform: closed ? `scale(${(tile.w + G) / tile.w}, ${(tile.h + G) / tile.h})` : "scale(1, 1)",
                        transformBox: "fill-box",
                        transformOrigin: "center",
                        fill: closed ? BLOCK : isA ? (zoomed ? PANEL : ORANGE) : open ? FLOOR : TILE,
                        stroke: closed
                          ? "rgba(255,255,255,0)"
                          : isA
                            ? ORANGE
                            : open
                              ? "rgba(255,255,255,0.3)"
                              : "rgba(255,255,255,0)",
                        opacity: zoomed && !isA ? 0.35 : 1,
                        transition: t(
                          `transform 0.9s ${EASE} ${closed ? 0 : i * 0.045}s, fill 0.8s ease ${closed ? 0 : i * 0.045}s, stroke 0.6s ease, opacity 0.7s ease`,
                        ),
                      }}
                    />
                  );
                })}

                {/* Partition names: readable at warehouse distance, gone when far away */}
                {L.tiles.map((tile, i) => {
                  const isA = i === 0;
                  const open = i === L.tiles.length - 1;
                  const place = isA ? aLabel : { x: tile.x + labelPad, y: tile.y + labelPad, k: 1 };
                  const show = scene === 1 || (zoomed && isA); // neighbours stay as quiet blocks while zoomed
                  return (
                    <g
                      key={i}
                      style={{
                        transform: `translate(${place.x}px, ${place.y}px) scale(${place.k})`,
                        opacity: show ? 1 : 0,
                        transition: t(
                          `transform ${camDur}s ${EASE}, opacity 0.5s ease ${scene === 1 ? 0.35 + i * 0.045 : 0}s`,
                        ),
                      }}
                    >
                      <text
                        y={labelFont * 0.8}
                        fontSize={labelFont}
                        fontWeight={700}
                        style={{
                          fill: isA ? (zoomed ? ORANGE : DEEP) : open ? "rgba(255,255,255,0.6)" : "#fff",
                          transition: t("fill 0.8s ease"),
                        }}
                      >
                        {names[i]}
                      </text>
                    </g>
                  );
                })}

                {/* The logo is the closed warehouse's face */}
                <image
                  href="/brand/directshelf-logo-reversed.svg"
                  x={L.w / 2 - (L.w * 0.5) / 2}
                  y={L.h / 2 - (L.w * 0.5) / 5.42 / 2}
                  width={L.w * 0.5}
                  height={(L.w * 0.5) / 5.42}
                  style={{
                    opacity: closed ? 1 : 0,
                    transform: closed ? "scale(1)" : "scale(0.94)",
                    transformBox: "fill-box",
                    transformOrigin: "center",
                    transition: t(`opacity 0.6s ease ${closed ? "0.5s" : "0s"}, transform 0.9s ${EASE}`),
                  }}
                />

                {/* Inside Brand A's partition: the order journey (px units at this zoom level) */}
                <g
                  style={{
                    transform: `translate(${A.x}px, ${A.y}px) scale(${1 / camP.s})`,
                    opacity: zoomed ? 1 : 0,
                    transition: t(`opacity ${zoomed ? "0.6s" : "0.3s"} ease ${zoomed ? "0.8s" : "0s"}`),
                  }}
                >
                  <text
                    x={pw - padX}
                    y={headerH * 0.62 - 1}
                    textAnchor="end"
                    fontSize={10.5}
                    fontFamily={MONO}
                    letterSpacing="0.12em"
                    fill="rgba(255,255,255,0.55)"
                  >
                    ORDER JOURNEY
                  </text>
                  <line x1={cx} y1={rowY(0)} x2={cx} y2={rowY(flow.length - 1)} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
                  <rect
                    x={cx - 0.75}
                    y={rowY(0)}
                    width={1.5}
                    height={rowY(flow.length - 1) - rowY(0)}
                    fill={ORANGE}
                    style={{
                      transform: `scaleY(${progress})`,
                      transformBox: "fill-box",
                      transformOrigin: "top",
                      transition: t("transform 0.7s ease-out"),
                    }}
                  />
                  {flow.map(({ label, note, icon: Icon }, i) => {
                    const cy = rowY(i);
                    const done = i < step;
                    const now = i === step;
                    const tx = padX + r * 2 + 14;
                    return (
                      <g key={label} style={{ opacity: done || now ? 1 : 0.5, transition: t("opacity 0.4s ease") }}>
                        {now && (
                          <circle
                            cx={cx}
                            cy={cy}
                            r={r}
                            fill="none"
                            stroke={ORANGE}
                            strokeWidth={1.5}
                            className="ds-step-ping"
                            style={{ transformBox: "fill-box", transformOrigin: "center" }}
                          />
                        )}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r}
                          strokeWidth={1.5}
                          style={{
                            fill: done ? ORANGE : PANEL,
                            stroke: done || now ? ORANGE : "rgba(255,255,255,0.24)",
                            transition: t("fill 0.4s ease, stroke 0.4s ease"),
                          }}
                        />
                        <g style={{ opacity: done ? 0 : 1, transition: t("opacity 0.3s ease") }}>
                          <Icon
                            x={cx - ic / 2}
                            y={cy - ic / 2}
                            width={ic}
                            height={ic}
                            color={now ? ORANGE : "rgba(255,255,255,0.65)"}
                            strokeWidth={1.75}
                          />
                        </g>
                        <g style={{ opacity: done ? 1 : 0, transition: t("opacity 0.3s ease") }}>
                          <Check x={cx - ic / 2} y={cy - ic / 2} width={ic} height={ic} color={DEEP} strokeWidth={2.6} />
                        </g>
                        <text x={tx} y={cy - 1} fontSize={labelPx} fontWeight={600} fill="#fff">
                          {label}
                        </text>
                        <text x={tx} y={cy + notePx + 3} fontSize={notePx} fill="rgba(255,255,255,0.55)">
                          {note}
                        </text>
                        {now && pw >= 440 && (
                          <text
                            x={pw - padX}
                            y={cy + 4}
                            textAnchor="end"
                            fontSize={10.5}
                            fontFamily={MONO}
                            letterSpacing="0.1em"
                            fill={ORANGE}
                          >
                            IN PROGRESS
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* City names and status dots: only meaningful from far away */}
                <g style={{ opacity: network ? 1 : 0, transition: t(`opacity ${network ? "0.5s" : "0.25s"} ease ${network ? "1.15s" : "0s"}`) }}>
                  {cities.map((c, i) => {
                    const p = pos(i);
                    return (
                      <g key={c}>
                        <text x={p.x - G + 2} y={p.y - G - tagFont * 0.5} fontSize={tagFont} fontWeight={600} fill="#fff" fillOpacity={0.9}>
                          {c}
                        </text>
                        <circle
                          cx={p.x + L.w + G}
                          cy={p.y - G}
                          r={dotR}
                          fill="#34D399"
                          stroke={DEEP}
                          strokeWidth={2}
                          vectorEffect="non-scaling-stroke"
                        />
                      </g>
                    );
                  })}
                  {/* Chip on the outline's top edge, in px */}
                  <g style={{ transform: `translate(${frame.x + frame.w / 2}px, ${frame.y}px) scale(${1 / camN.s})` }}>
                    <rect x={-92} y={-15} width={184} height={30} rx={15} fill={ORANGE} />
                    <circle cx={-72} cy={0} r={3.5} fill={DEEP} className={network && motion ? "ds-rec" : undefined} />
                    <text x={8} y={4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DEEP}>
                      Control centre · Live
                    </text>
                  </g>
                </g>
              </g>
            </svg>

            {/* Soft fade at the top and bottom edges, so anything the camera crops leaves quietly */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ds-deep via-ds-deep/70 to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ds-deep via-ds-deep/70 to-transparent" />

            {/* Caption */}
            <p
              key={scene}
              className={`absolute left-4 top-4 z-10 max-w-[88%] font-mono text-[11px] uppercase tracking-[0.12em] text-white/75 md:left-6 md:top-5 md:text-xs ${
                motion ? "ds-log-in" : ""
              }`}
            >
              {captions[scene]}
            </p>

            {/* Scene progress */}
            {motion && (
              <div className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5" aria-hidden="true">
                {captions.map((c, i) => (
                  <span
                    key={c}
                    className={`h-1 rounded-full transition-all duration-500 ${i === scene ? "w-6 bg-ds-orange" : "w-1 bg-white/30"}`}
                  />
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
