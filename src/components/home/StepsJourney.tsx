import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PackagePlus, ScanBarcode, ShoppingCart, Truck, type LucideIcon } from "lucide-react";
import { steps } from "@/content/site";
import { cn } from "@/lib/utils";

const icons: LucideIcon[] = [PackagePlus, ShoppingCart, ScanBarcode, Truck];

// useLayoutEffect warns during SSR; this keeps the same timing in the browser only
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Geo = { w: number; h: number; segs: string[] };

/**
 * The 4 steps joined by a dotted, curving line. As the visitor scrolls, the line draws one
 * segment at a time and each step lights up when the line reaches it.
 * - Desktop: steps in a row, line runs left to right; a slow draw tied to scroll position.
 * - Phones: steps stacked, line runs down the left; it follows a reading line at 60% of the viewport.
 * - The drawn line is Safety Orange (Venky, 2026-12-05); step numbers stay light, never orange; the CSS transition eases it so it trails the scroll.
 * - Prerendered HTML shows all steps; the line is added after hydration. Reduced motion: drawn in full.
 */
const StepsJourney = () => {
  const wrap = useRef<HTMLOListElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const masks = useRef<(SVGPathElement | null)[]>([]);
  const [geo, setGeo] = useState<Geo | null>(null);

  // Geometry: centre of each node, relative to the list, joined by S-curves
  useIsoLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const pts = nodes.current.map((n) => {
        const r = n!.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, r: r.width / 2 };
      });
      const segs = pts.slice(0, -1).map((a, i) => {
        const b = pts[i + 1];
        const horizontal = Math.abs(b.x - a.x) > Math.abs(b.y - a.y);
        const sign = i % 2 === 0 ? -1 : 1; // alternate the bulge so the line weaves
        if (horizontal) {
          const x1 = a.x + a.r + 6;
          const x2 = b.x - b.r - 6;
          const dx = x2 - x1;
          const h = 26 * sign;
          return `M${x1} ${a.y}C${x1 + dx / 3} ${a.y + h} ${x1 + (2 * dx) / 3} ${b.y - h} ${x2} ${b.y}`;
        }
        const y1 = a.y + a.r + 6;
        const y2 = b.y - b.r - 6;
        const dy = y2 - y1;
        const h = 18 * sign;
        return `M${a.x} ${y1}C${a.x + h} ${y1 + dy / 3} ${b.x - h} ${y1 + (2 * dy) / 3} ${b.x} ${y2}`;
      });
      setGeo({ w: box.width, h: box.height, segs });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Progress: write straight to the DOM on scroll (no re-render per frame)
  useEffect(() => {
    const el = wrap.current;
    if (!el || !geo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = nodes.current.length;

    const apply = (segProgress: number[]) => {
      segProgress.forEach((p, k) => {
        const m = masks.current[k];
        if (m) m.style.strokeDashoffset = String(1 - p);
      });
      // Step 0 lights as soon as drawing starts; step k+1 when segment k is complete
      const lit = [segProgress[0] > 0 || reduce, ...segProgress.map((p) => p >= 0.999)];
      lit.forEach((on, i) => {
        items.current[i]?.toggleAttribute("data-active", on);
      });
    };

    if (reduce) {
      apply(Array(n - 1).fill(1));
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const box = el.getBoundingClientRect();
      const ys = nodes.current.map((nd) => nd!.getBoundingClientRect().top + nd!.offsetHeight / 2);
      const stacked = ys[n - 1] - ys[0] > 40;
      let segProgress: number[];
      if (stacked) {
        // Phones: the line follows a reading line at 60% of the viewport
        const read = vh * 0.6;
        segProgress = ys.slice(0, -1).map((y, k) => clamp((read - y) / (ys[k + 1] - y)));
        if (read < ys[0]) segProgress[0] = 0;
      } else {
        // Desktop row: a slow draw, spread over the scroll from list top at 92% of the viewport to 22%
        const p = clamp((vh * 0.92 - box.top) / (vh * 0.7));
        segProgress = Array.from({ length: n - 1 }, (_, k) => clamp(p * (n - 1) - k));
      }
      apply(segProgress);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [geo]);

  return (
    <ol ref={wrap} className="relative grid gap-6 lg:grid-cols-4 lg:gap-8">
      {geo && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-visible"
          width={geo.w}
          height={geo.h}
          viewBox={`0 0 ${geo.w} ${geo.h}`}
        >
          <defs>
            {geo.segs.map((d, k) => (
              <mask key={k} id={`ds-step-mask-${k}`} maskUnits="userSpaceOnUse" x="-50" y="-50" width={geo.w + 100} height={geo.h + 100}>
                <path
                  ref={(r) => (masks.current[k] = r)}
                  d={d}
                  pathLength={1}
                  fill="none"
                  stroke="#fff"
                  strokeWidth="8"
                  strokeDasharray="1 1"
                  strokeDashoffset="1"
                  className="ds-step-draw"
                />
              </mask>
            ))}
          </defs>
          {geo.segs.map((d, k) => (
            <g key={k}>
              {/* Faint track, then the Safety Orange dotted line revealed by the mask */}
              <path d={d} fill="none" stroke="#14284B" strokeOpacity="0.16" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="0.1 9" />
              <path
                d={d}
                fill="none"
                stroke="#E8621A"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="0.1 9"
                mask={`url(#ds-step-mask-${k})`}
              />
            </g>
          ))}
        </svg>
      )}

      {steps.items.map((s, i) => {
        const Icon = icons[i];
        return (
          <li
            key={s.n}
            ref={(r) => (items.current[i] = r)}
            className="ds-step group relative flex items-center gap-4 lg:flex-col lg:items-stretch lg:gap-5"
          >
            {/* Icon node: centred above its card on desktop, centred beside it on phones */}
            <span
              ref={(r) => (nodes.current[i] = r)}
              className="ds-step-node relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-border bg-white text-ds-slate shadow-sm lg:self-center"
            >
              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="ds-step-card relative z-10 flex-1 rounded-card border border-border bg-white p-4 pt-9 md:p-6 md:pt-11">
              {/* Step number, inside the card's top-left corner, kept light */}
              <span
                aria-hidden="true"
                className="ds-step-num absolute left-4 top-3 font-mono text-sm font-medium leading-5 text-ds-slate/50 md:left-6 md:top-4"
              >
                {Number(s.n)}
              </span>
              <span className="sr-only">Step {Number(s.n)}: </span>
              <h3 className="text-xl font-bold leading-7">{s.title}</h3>
              <p className="mt-2 text-base leading-[26px] text-ds-slate">{s.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export default StepsJourney;
