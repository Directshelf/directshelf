import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Check, Cpu, PackageCheck, ScanBarcode, Truck, Video } from "lucide-react";
import { cities, company } from "@/content/site";

/*
 * "Every warehouse. One control centre." (2026-12-05, v7)
 *
 * One world, one camera, no cuts (Venky: "maintain continuity, can't cut off one from other"):
 *   0. One square: a DirectShelf warehouse, carrying the logo.
 *   1. The same square opens into partitions of different sizes. The partitions ARE the square: in scene 0 they
 *      sit edge to edge; the gaps simply open. Brand A is the one in colour; the others stay faint on purpose
 *      (Venky: the boxes should be "mildly present", the point is the brand, not the grid).
 *   2. The camera pushes into Brand A's partition: the round-icon order journey (received -> picked -> packed on
 *      camera -> quality checked -> dispatched) next to the two live camera views from the earlier control-centre
 *      screen (the deck's storage and packing photos).
 *   3. The camera pulls straight back out until every city's warehouse is in frame. Brand A has a partition in
 *      each one, and a line runs from every Brand A to the control centre: one brand, many places, connected.
 *   4. The orange partitions lift out of their warehouses and come together as the shelves inside the logo's D
 *      (Venky: "the highlighted orange boxes can animate to logo ... shelves in D"). The D then settles into the
 *      wordmark on the first warehouse, which is exactly scene 0, so the loop has no seam. The company tagline
 *      fades in under the logo (Venky, 2026-12-05) and stays until the warehouse opens again.
 *
 * How it is built: a single SVG. Everything lives in world coordinates inside one <g> whose transform is the
 * camera; each scene only changes which rectangle the camera frames. Detail that belongs to one zoom level
 * (the journey, city names, the control-centre chip, the link lines) is sized in screen pixels for that level and
 * fades with distance, the way labels do on a map. The one exception is scene 4: the flying partitions change
 * shape (rectangle to shelf), which CSS cannot tween on every browser, so a short requestAnimationFrame loop
 * writes their outlines directly.
 *
 * Brands are generic labels (Brand A-G), not clients. No counts or volumes.
 * Reduced motion and the prerendered HTML show scene 1 as a still. The photos load only once the story starts.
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

/*
 * Other warehouses rearrange the partitions around Brand A, so no two look the same but Brand A always sits where
 * its link line can reach it cleanly (top centre on wide stages, top left on tall ones).
 */
const VARIANT = [0, 1, 2, 3, 1, 2, 3];
const vary = (L: Layout, tall: boolean, v: number): R[] =>
  L.tiles.map((tile, i) => {
    if (i === 0) return tile;
    if (tall) {
      let r = tile;
      if (v & 2 && i === 1) r = { ...r, h: 211 };
      if (v & 2 && i === 2) r = { ...r, y: 225, h: 240 };
      if (v & 1 && r.y >= 479) r = { ...r, x: L.w - r.x - r.w };
      return r;
    }
    const lower = tile.y >= 454;
    return (v & 1 && !lower) || (v & 2 && lower) ? { ...tile, x: L.w - tile.x - tile.w } : tile;
  });

/** Path through points with rounded corners (used for the link lines) */
const ortho = (pts: [number, number][], r: number) => {
  const p = pts.filter((q, i) => i === 0 || Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) > 0.01);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const [ax, ay] = p[i - 1];
    const [bx, by] = p[i];
    const [cx, cy] = p[i + 1];
    const l1 = Math.hypot(bx - ax, by - ay);
    const l2 = Math.hypot(cx - bx, cy - by);
    const k = Math.min(r, l1 / 2, l2 / 2);
    d += `L${bx - ((bx - ax) / l1) * k} ${by - ((by - ay) / l1) * k}Q${bx} ${by} ${bx + ((cx - bx) / l2) * k} ${by + ((cy - by) / l2) * k}`;
  }
  const e = p[p.length - 1];
  return `${d}L${e[0]} ${e[1]}`;
};

const flow = [
  { label: "Order received", note: "Synced into the WMS", icon: Cpu },
  { label: "Picked", note: "Barcode-scanned", icon: ScanBarcode },
  { label: "Packed on camera", note: "VMS video saved", icon: Video },
  { label: "Quality checked", note: "Before it ships", icon: PackageCheck },
  { label: "Dispatched", note: "Through a courier partner", icon: Truck },
];
const captions = [
  "One DirectShelf warehouse",
  "Each brand in its own space", // was "Shared by brands of any size" (Santosh, 2026-12-11)
  "Every order tracked to dispatch",
  "One brand, every warehouse, connected",
  "One network, run by DirectShelf",
];

const ZOOM_IN = 1300;
const STEP = 800;
// Scene 4: partitions fly into the big D, hold, then the D settles into the wordmark
const FLY_AT = 150;
const FLY = 1500;
const FLY_STAGGER = 45;
const SETTLE_AT = 2400;
const SETTLE = 1000;
const DUR = [1900, 3200, ZOOM_IN + flow.length * STEP + 1300, 5600, SETTLE_AT + SETTLE + 2200]; // last hold: time to read the tagline

const DEEP = "#0B1830";
const BLOCK = "#13243F";
const FLOOR = "#0F1D37";
const TILE = "#15274A"; // other brands: present, but quiet
const PANEL = "#101F3A";
const ORANGE = "#E8621A";
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";

/*
 * The logo (public/brand/directshelf-logo-reversed.svg). The wordmark is drawn from the file; the D mark is drawn
 * here from the same paths, in the mark's own 440-unit space, so each orange partition can land on a shelf.
 */
const LOGO_VB = { w: 759.463, h: 140 };
const MARK = { x: 29.66, y: 20, s: 0.22727, w: 373.26, h: 440 }; // where the mark sits inside the logo's viewBox
const WORDMARK_FROM = 120; // viewBox x where "irectShelf" starts
const PALE = "#F5B898";
const D_OUTLINE =
  "M0 0H153.26A220 220 0 0 1 153.26 440H0ZM80.8 80.8H153.26A139.2 139.2 0 0 1 153.26 359.2H80.8Z";
const D_SHELVES =
  "M79.3 89.8L80.8 89.8L223.96 149.71L223.96 191.21L80.8 170.55L79.3 170.55ZM79.3 179.65L80.8 179.65L223.96 200.31L223.96 239.69L80.8 260.35L79.3 260.35ZM79.3 269.45L80.8 269.45L223.96 248.79L223.96 290.29L80.8 350.2L79.3 350.2Z";
const D_BOXES = "M0 89.8H80.8V170.55H0ZM0 179.65H80.8V260.35H0ZM0 269.45H80.8V350.2H0Z";
type Quad = [number, number][]; // top-left, top-right, bottom-right, bottom-left
/* Landing spots for the flying partitions: the three shelves, then the three boxes on the D's stem */
const SHELF: { q: Quad; fill: string }[] = [
  { q: [[79.3, 89.8], [223.96, 149.71], [223.96, 191.21], [79.3, 170.55]], fill: ORANGE },
  { q: [[79.3, 179.65], [223.96, 200.31], [223.96, 239.69], [79.3, 260.35]], fill: ORANGE },
  { q: [[79.3, 269.45], [223.96, 248.79], [223.96, 290.29], [79.3, 350.2]], fill: ORANGE },
  { q: [[0, 89.8], [80.8, 89.8], [80.8, 170.55], [0, 170.55]], fill: PALE },
  { q: [[0, 179.65], [80.8, 179.65], [80.8, 260.35], [0, 260.35]], fill: PALE },
  { q: [[0, 269.45], [80.8, 269.45], [80.8, 350.2], [0, 350.2]], fill: PALE },
];
type Place = { x: number; y: number; s: number };
const quadPath = (q: Quad, m: Place) =>
  `M${q.map(([x, y]) => `${(m.x + x * m.s).toFixed(2)} ${(m.y + y * m.s).toFixed(2)}`).join("L")}Z`;
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const unit = (x: number) => Math.max(0, Math.min(1, x));

type Inset = { t: number; r: number; b: number; l: number };
/** Camera that frames world rect `r` inside the stage, clear of the caption (top) and the dots (bottom) */
const fit = (r: R, vw: number, vh: number, i: Inset, max = 99) => {
  const aw = vw - i.l - i.r;
  const ah = vh - i.t - i.b;
  const s = Math.min(aw / r.w, ah / r.h, max);
  return { s, tx: i.l + (aw - r.w * s) / 2 - r.x * s, ty: i.t + (ah - r.h * s) / 2 - r.y * s };
};

/** One live camera view inside the zoomed partition (px units) */
const Cam = ({
  id,
  x,
  y,
  w,
  h,
  href,
  label,
  tag,
  on,
  live,
}: {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  href: string;
  label: string;
  tag: string;
  on: boolean;
  live: boolean;
}) => (
  <g>
    <clipPath id={id}>
      <rect x={x} y={y} width={w} height={h} rx={8} />
    </clipPath>
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#060D1A" />
    <g clipPath={`url(#${id})`}>
      <image
        href={href}
        x={x}
        y={y}
        width={w}
        height={h}
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0.82, filter: "saturate(0.7)" }}
      />
      <rect x={x} y={y + h - 22} width={w} height={22} fill="rgba(6,13,26,0.62)" />
    </g>
    <text x={x + 8} y={y + h - 7.5} fontSize={9} fontFamily={MONO} letterSpacing="0.08em" fill="rgba(255,255,255,0.9)">
      {label}
    </text>
    {w >= 170 && (
      <text x={x + w - 8} y={y + h - 7.5} textAnchor="end" fontSize={9} fontFamily={MONO} fill="rgba(255,255,255,0.6)">
        {tag}
      </text>
    )}
    <rect x={x + 7} y={y + 7} width={36} height={15} rx={3} fill="rgba(6,13,26,0.6)" />
    <circle cx={x + 14.5} cy={y + 14.5} r={2.5} fill="#E5484D" className={live ? "ds-rec" : undefined} />
    <text x={x + 20.5} y={y + 17.6} fontSize={8.5} fontFamily={MONO} fill="#fff">
      REC
    </text>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={8}
      fill="none"
      style={{
        stroke: on ? ORANGE : "rgba(255,255,255,0.16)",
        strokeWidth: on ? 1.75 : 1,
        transition: "stroke 0.4s ease, stroke-width 0.4s ease",
      }}
    />
  </g>
);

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
    const id = window.setTimeout(() => setScene((s) => (s + 1) % DUR.length), DUR[scene]);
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
    return () => timers.forEach((id) => window.clearTimeout(id));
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
    const pad = L.w * (tall ? 0.2 : 0.12);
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
    const frame = frameFor(G + tagFor(s1) * 1.3 + 44 / s1); // name + room for the chip and the link trunk
    const camN = fit(frame, vw, vh, netInset);
    const s = camN.s;
    const tagFont = tagFor(s);

    // Link lines: control centre chip -> Brand A in every warehouse.
    // Wide: a trunk under the chip, then a drop to the top centre of each Brand A; the second row sits half a
    // step across, so its drops run down the gaps between first-row warehouses.
    // Tall: a trunk, then one line down the gap left of each column, with a short branch into each Brand A.
    const ccx = frame.x + frame.w / 2;
    const y0 = frame.y + 15 / s;
    const yT = frame.y + 28 / s;
    const links = cities.map((_, i) => {
      const p = pos(i);
      if (!tall) {
        const tx = p.x + A.x + A.w / 2;
        return { d: ortho([[ccx, y0], [ccx, yT], [tx, yT], [tx, p.y]], 9 / s), x: tx, y: p.y };
      }
      const xb = Math.round(p.x / (L.w + gx)) * (L.w + gx) - gx / 2;
      const py = p.y + A.h / 2;
      return { d: ortho([[ccx, y0], [ccx, yT], [xb, yT], [xb, py], [p.x, py]], 6 / s), x: p.x, y: py };
    });

    // The logo on the closed warehouse, the D mark at rest inside it, and the same mark large and centred
    const logoW = L.w * (tall ? 0.62 : 0.5);
    const k = logoW / LOGO_VB.w;
    // Tagline under the logo, sized in screen px; on tall stages it breaks into two lines before " into "
    const cut = company.tagline.indexOf(" into ");
    const tagLines = tall && cut > 0 ? [company.tagline.slice(0, cut), company.tagline.slice(cut + 1)] : [company.tagline];
    const longest = Math.max(...tagLines.map((l) => l.length));
    const tagSize = Math.min((tall ? 13 : 15) / camW.s, (L.w * (tall ? 0.9 : 0.8)) / (longest * 0.55));
    const tagGap = tagSize * 1.1;
    const tagBlock = tagGap + tagLines.length * tagSize * 1.35;
    const logoH = LOGO_VB.h * k;
    const logo = { x: L.w / 2 - logoW / 2, y: L.h / 2 - (logoH + tagBlock) / 2, w: logoW, h: logoH };
    const tag = { lines: tagLines, size: tagSize, y: logo.y + logoH + tagGap };
    const wordX = logo.x + WORDMARK_FROM * k;
    const markRest: Place = { x: logo.x + MARK.x * k, y: logo.y + MARK.y * k, s: MARK.s * k };
    const bigS = Math.min(L.h * 0.5, (L.w * 0.5 * MARK.h) / MARK.w) / MARK.h;
    const markBig: Place = { x: L.w / 2 - (MARK.w * bigS) / 2, y: L.h / 2 - (MARK.h * bigS) / 2, s: bigS };
    // Where each flying partition starts: Brand A in every warehouse
    const starts: Quad[] = cities.map((_, i) => {
      const p = pos(i);
      const x = p.x + A.x;
      const y = p.y + A.y;
      return [[x, y], [x + A.w, y], [x + A.w, y + A.h], [x, y + A.h]];
    });

    return { tall, L, A, floor, camW, camP, camN, pos, frame, tagFont, links, logo, wordX, markRest, markBig, starts, tag };
  }, [size]);

  // Scene 4: move each orange partition onto its shelf in the D, then carry the D into the wordmark
  const pieces = useRef<(SVGPathElement | null)[]>([]);
  const mark = useRef<SVGGElement>(null);
  const sceneAt = useRef(0);
  useIsoLayoutEffect(() => {
    sceneAt.current = performance.now();
  }, [scene]);
  useIsoLayoutEffect(() => {
    if (!motion || scene !== 4) return;
    const { starts, markBig, markRest } = geo;
    let raf = 0;
    const draw = () => {
      const now = performance.now() - sceneAt.current;
      const b = easeInOut(unit((now - SETTLE_AT) / SETTLE));
      const m: Place = {
        x: markBig.x + (markRest.x - markBig.x) * b,
        y: markBig.y + (markRest.y - markBig.y) * b,
        s: markBig.s + (markRest.s - markBig.s) * b,
      };
      mark.current?.setAttribute("transform", `translate(${m.x.toFixed(2)} ${m.y.toFixed(2)}) scale(${m.s.toFixed(5)})`);
      starts.forEach((from, i) => {
        const a = easeInOut(unit((now - FLY_AT - i * FLY_STAGGER) / FLY));
        const to = SHELF[i % SHELF.length].q;
        const pts = from.map(([x, y], c) => {
          const tx = m.x + to[c][0] * m.s;
          const ty = m.y + to[c][1] * m.s;
          return `${(x + (tx - x) * a).toFixed(2)} ${(y + (ty - y) * a).toFixed(2)}`;
        });
        pieces.current[i]?.setAttribute("d", `M${pts.join("L")}Z`);
      });
      if (now < SETTLE_AT + SETTLE + 60) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [scene, motion, geo]);

  const { tall, L, A, floor, camW, camP, camN, pos, frame, tagFont, links, logo, wordX, markRest, tag } = geo;
  const closed = scene === 0;
  const finale = scene === 4;
  const shut = closed || finale; // the warehouse is one square again
  const zoomed = scene === 2;
  const network = scene === 3;
  const cam = zoomed ? camP : network ? camN : camW;
  const t = (v: string) => (motion ? v : "none");
  const camDur = zoomed ? ZOOM_IN / 1000 : network ? 1.6 : 1.5;

  // Sizes that belong to one zoom level, converted from screen px to world units
  const labelFont = (tall ? 12 : 14) / camW.s;
  const labelPad = (tall ? 9 : 12) / camW.s;
  const dotR = 4 / camN.s;

  // Inside the zoomed partition, in px: title, journey, and the two camera views
  const pw = A.w * camP.s;
  const ph = A.h * camP.s;
  const side = !tall && pw >= 340; // cameras beside the journey; on phones they sit in a row above it
  const padX = pw < 400 ? 16 : 24;
  const padB = ph < 380 ? 10 : 18;
  const headerH = tall ? 42 : ph < 380 ? 48 : 62;
  const camGap = side ? 10 : 8;
  const camBox = side
    ? { x: pw * 0.58, w: pw - padX - pw * 0.58, h: (ph - headerH - padB - camGap) / 2 }
    : { x: padX, w: (pw - 2 * padX - camGap) / 2, h: Math.round(ph * 0.19) };
  const rowsTop = side ? headerH : headerH + camBox.h + 8;
  const pitch = (ph - rowsTop - padB) / flow.length;
  const r = Math.max(12, Math.min(22, pitch * 0.36));
  const ic = r * 0.86;
  const labelPx = pitch >= 60 ? 16 : pitch >= 48 ? 14.5 : 13.5;
  const notePx = labelPx - 3.5;
  const titlePx = ph < 380 ? 17 : 21;
  const cx = padX + r;
  const rowY = (i: number) => rowsTop + pitch * (i + 0.5);
  const progress = step < 0 ? 0 : Math.min(step, flow.length - 1) / (flow.length - 1);

  // Brand A's name stays put and simply ends up as the partition's title
  const aLabel = zoomed
    ? {
        x: A.x + padX / camP.s,
        y: A.y + (headerH * 0.62 - titlePx * 0.8) / camP.s,
        k: titlePx / (labelFont * camP.s),
      }
    : { x: A.x + labelPad, y: A.y + labelPad, k: 1 };

  return (
    <section aria-labelledby="opsflow-title" className="bg-white py-16 md:py-24">
      <div className="container">
        <div data-reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          {/* Reworded after Santosh's review (2026-12-11): shared warehousing is not the lead statement */}
          <p className="ds-label mb-3 text-ds-slate">Live control centre</p>
          <h2 id="opsflow-title" className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
            Your stock in {cities.length} cities, watched live from our control centre.
          </h2>
          <p className="mt-4 text-base leading-[26px] text-ds-slate">
            Follow one brand from its space in our warehouse to every city it sells from. Each order is tracked from
            receipt to dispatch, and our control centre monitors every warehouse in real time.
          </p>
        </div>

        <div
          data-reveal
          role="img"
          aria-label={`Animation: one DirectShelf warehouse opens into partitions of different sizes for several brands; the view moves into one brand's partition, where live camera views sit beside an order being received, picked, packed on camera, quality checked and dispatched; the view then pulls back to show warehouses in ${cities.join(", ")}, with the same brand in each one and every one linked to a single control centre; finally that brand's partitions come together as the shelves in the D of the DirectShelf logo, above the line ${company.tagline}.`}
          className="relative overflow-hidden rounded-[20px] bg-ds-deep shadow-[0_40px_90px_-45px_rgba(11,24,48,0.9)] ring-1 ring-ds-navy/40"
        >
          <div ref={stage} className="relative aspect-[3/4] sm:aspect-[16/10] lg:aspect-[2/1]">
            <svg
              viewBox={`0 0 ${size.w} ${size.h}`}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              style={{ fontFamily: "inherit" }}
            >
              {/* The camera */}
              <g
                style={{
                  transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.s})`,
                  transition: t(`transform ${camDur}s ${EASE}`),
                }}
              >
                {/* Control centre: one outline around every warehouse */}
                <rect
                  x={frame.x}
                  y={frame.y}
                  width={frame.w}
                  height={frame.h}
                  rx={L.w * 0.08}
                  fill="rgba(255,255,255,0.02)"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth={1.2}
                  vectorEffect="non-scaling-stroke"
                  style={{
                    opacity: network ? 1 : 0,
                    transition: t(`opacity ${network ? "0.6s" : "0.3s"} ease ${network ? "0.9s" : "0s"}`),
                  }}
                />

                {/* The other warehouses: there all along, they come into view as the camera pulls back */}
                {cities.slice(1).map((c, j) => {
                  const i = j + 1;
                  const p = pos(i);
                  const tiles = vary(L, tall, VARIANT[i % VARIANT.length]);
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
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth={1}
                        vectorEffect="non-scaling-stroke"
                      />
                      {tiles.map((tile, k) => {
                        const open = k === tiles.length - 1;
                        return (
                          <rect
                            key={k}
                            x={p.x + tile.x}
                            y={p.y + tile.y}
                            width={tile.w}
                            height={tile.h}
                            rx={12}
                            fill={k === 0 ? ORANGE : open ? "none" : TILE}
                            stroke={open ? "rgba(255,255,255,0.18)" : "none"}
                            strokeDasharray={open ? "3 3" : undefined}
                            strokeWidth={1}
                            vectorEffect="non-scaling-stroke"
                            // Brand A hands over to its flying twin the instant scene 4 starts
                            opacity={k === 0 && finale ? 0 : 1}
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
                    fill: shut ? BLOCK : FLOOR,
                    stroke: shut ? "rgba(255,255,255,0.24)" : "rgba(255,255,255,0.1)",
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
                        transform: shut ? `scale(${(tile.w + G) / tile.w}, ${(tile.h + G) / tile.h})` : "scale(1, 1)",
                        transformBox: "fill-box",
                        transformOrigin: "center",
                        fill: shut ? BLOCK : isA ? (zoomed ? PANEL : ORANGE) : open ? FLOOR : TILE,
                        stroke: shut
                          ? "rgba(255,255,255,0)"
                          : isA
                            ? ORANGE
                            : open
                              ? "rgba(255,255,255,0.18)"
                              : "rgba(255,255,255,0)",
                        // In scene 4 Brand A's own tile gives way at once to the piece that flies off
                        opacity: finale && isA ? 0 : zoomed && !isA ? 0.5 : 1,
                        transition: t(
                          `transform 0.9s ${EASE} ${shut ? 0 : i * 0.045}s, fill 0.8s ease ${shut ? 0 : i * 0.045}s, stroke ${finale && isA ? "0s" : "0.6s"} ease, opacity ${finale && isA ? "0s" : "0.7s"} ease`,
                        ),
                      }}
                    />
                  );
                })}

                {/* Partition names: Brand A's is the strong one; the rest are quiet */}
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
                        fontWeight={isA ? 700 : 500}
                        style={{
                          fill: isA ? (zoomed ? ORANGE : DEEP) : open ? "rgba(255,255,255,0.32)" : "rgba(255,255,255,0.46)",
                          transition: t("fill 0.8s ease"),
                        }}
                      >
                        {names[i]}
                      </text>
                    </g>
                  );
                })}

                {/* The logo is the closed warehouse's face: the wordmark from the file, the D mark as vectors */}
                <clipPath id="ds-wordmark">
                  <rect x={wordX} y={logo.y} width={logo.x + logo.w - wordX} height={logo.h} />
                </clipPath>
                <g clipPath="url(#ds-wordmark)">
                  <image
                    href="/brand/directshelf-logo-reversed.svg"
                    x={logo.x}
                    y={logo.y}
                    width={logo.w}
                    height={logo.h}
                    style={{
                      opacity: shut ? 1 : 0,
                      transition: t(
                        `opacity 0.6s ease ${finale ? (SETTLE_AT + SETTLE * 0.55) / 1000 : closed ? 0.5 : 0}s`,
                      ),
                    }}
                  />
                </g>
                <g
                  ref={mark}
                  transform={`translate(${markRest.x.toFixed(2)} ${markRest.y.toFixed(2)}) scale(${markRest.s.toFixed(5)})`}
                  style={{
                    opacity: shut ? 1 : 0,
                    transition: t(`opacity 0.6s ease ${finale ? (FLY_AT + FLY * 0.55) / 1000 : closed ? 0.5 : 0}s`),
                  }}
                >
                  <path d={D_OUTLINE} fillRule="evenodd" fill="#fff" />
                  {/* At rest the mark carries its own shelves; in scene 4 the flying partitions are the shelves */}
                  <g opacity={finale ? 0 : 1}>
                    <path d={D_SHELVES} fill={ORANGE} />
                    <path d={D_BOXES} fill={PALE} />
                  </g>
                </g>
                {/* Tagline under the logo: arrives after the wordmark, leaves when the warehouse opens */}
                <text
                  x={L.w / 2}
                  y={tag.y}
                  textAnchor="middle"
                  fontSize={tag.size}
                  fontWeight={500}
                  fill="rgba(255,255,255,0.72)"
                  style={{
                    opacity: shut ? 1 : 0,
                    transition: t(`opacity 0.7s ease ${finale ? (SETTLE_AT + SETTLE) / 1000 : closed ? 0.8 : 0}s`),
                  }}
                >
                  {tag.lines.map((line, i) => (
                    <tspan key={line} x={L.w / 2} dy={i === 0 ? tag.size * 0.8 : tag.size * 1.35}>
                      {line}
                    </tspan>
                  ))}
                </text>

                {/* Scene 4: every Brand A partition, on its way to a shelf. Shelves are drawn before the boxes. */}
                <g opacity={finale ? 1 : 0}>
                  {cities
                    .map((_, i) => i)
                    .sort((a, b) => Number(a % SHELF.length >= 3) - Number(b % SHELF.length >= 3))
                    .map((i) => {
                      const to = SHELF[i % SHELF.length];
                      return (
                        <path
                          key={i}
                          ref={(el) => {
                            pieces.current[i] = el;
                          }}
                          d={quadPath(to.q, markRest)}
                          style={{
                            fill: finale ? to.fill : ORANGE,
                            transition: finale && motion ? `fill 0.9s ease ${(FLY_AT + FLY * 0.4) / 1000}s` : "none",
                          }}
                        />
                      );
                    })}
                </g>

                {/* Inside Brand A's partition (px units at this zoom level) */}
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
                    LIVE VIEW
                  </text>

                  {/* The two camera views from the control centre. Loaded only once the story is running. */}
                  {motion && (
                    <>
                      <Cam
                        id="ds-cam-1"
                        x={camBox.x}
                        y={headerH}
                        w={camBox.w}
                        h={camBox.h}
                        href="/images/warehouse-aisle.webp"
                        label="STORAGE"
                        tag="CAM 01"
                        on={step === 1}
                        live={zoomed}
                      />
                      <Cam
                        id="ds-cam-2"
                        x={side ? camBox.x : camBox.x + camBox.w + camGap}
                        y={side ? headerH + camBox.h + camGap : headerH}
                        w={camBox.w}
                        h={camBox.h}
                        href="/images/packing-station.webp"
                        label="PACKING"
                        tag="VMS"
                        on={step === 2}
                        live={zoomed}
                      />
                    </>
                  )}

                  {/* Order journey */}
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
                        {now && side && pw >= 520 && (
                          <text
                            x={camBox.x - 14}
                            y={cy + 4}
                            textAnchor="end"
                            fontSize={10}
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

                {/* Far view: Brand A in every warehouse, each linked to the control centre */}
                <g
                  style={{
                    opacity: network ? 1 : 0,
                    transition: t(`opacity ${network ? "0.4s" : "0.25s"} ease ${network ? "1.2s" : "0s"}`),
                  }}
                >
                  {links.map((l, i) => (
                    <path
                      key={i}
                      d={l.d}
                      pathLength={1}
                      fill="none"
                      stroke={ORANGE}
                      strokeWidth={1.4 / camN.s}
                      strokeLinecap="round"
                      strokeDasharray="1 1"
                      style={{
                        strokeDashoffset: network || !motion ? 0 : 1,
                        transition: t(
                          network ? `stroke-dashoffset 1s ${EASE} ${1.3 + i * 0.09}s` : "stroke-dashoffset 0s linear 0.3s",
                        ),
                      }}
                    />
                  ))}
                  {links.map((l, i) => (
                    <circle
                      key={i}
                      cx={l.x}
                      cy={l.y}
                      r={3.2 / camN.s}
                      fill={ORANGE}
                      stroke={DEEP}
                      strokeWidth={1.5}
                      vectorEffect="non-scaling-stroke"
                      style={{
                        opacity: network || !motion ? 1 : 0,
                        transition: t(network ? `opacity 0.3s ease ${2.1 + i * 0.09}s` : "opacity 0s linear 0.3s"),
                      }}
                    />
                  ))}

                  {/* City names (with a halo so a line never runs through the letters) and status dots */}
                  {cities.map((c, i) => {
                    const p = pos(i);
                    return (
                      <g key={c}>
                        <text
                          x={p.x - G + 2}
                          y={p.y - G - tagFont * 0.5}
                          fontSize={tagFont}
                          fontWeight={600}
                          fill="rgba(255,255,255,0.9)"
                          stroke={DEEP}
                          strokeWidth={4}
                          strokeLinejoin="round"
                          paintOrder="stroke"
                          vectorEffect="non-scaling-stroke"
                        >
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
