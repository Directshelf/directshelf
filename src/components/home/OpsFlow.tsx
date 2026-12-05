import { useEffect, useState } from "react";
import { cities } from "@/content/site";

/*
 * "Control tower" visual (2026-12-05). Inspired by the idea of Prozo's animated hub diagram (Venky: "we do not want
 * to copy the same thing, but that kind of view"), drawn from DirectShelf's own flow and claims on this site:
 * channels in -> DirectShelf fulfilment centres + WMS -> pick and pack on video, quality check, dispatch through
 * courier partners; watched by the control centre; one inventory view. No logistics, OMS or quick commerce.
 *
 * Pure SVG. Order "dots" travel the dashed paths with SMIL animateMotion; they are added only after mount and
 * never when the visitor prefers reduced motion, so the prerendered HTML is a static, readable diagram.
 */

type Node = { x: number; y: number; w: number; h: number; title: string; sub: string; tone?: "hub" | "watch" };

const NAVY_CARD = "#13243F";
const ORANGE = "#E8621A";

const NodeBox = ({ n }: { n: Node }) => {
  const hub = n.tone === "hub";
  const watch = n.tone === "watch";
  return (
    <g>
      {hub && <rect x={n.x - 8} y={n.y - 8} width={n.w + 16} height={n.h + 16} rx={20} fill={ORANGE} opacity={0.12} />}
      <rect
        x={n.x}
        y={n.y}
        width={n.w}
        height={n.h}
        rx={hub ? 14 : 10}
        fill={hub ? "#1D3A66" : NAVY_CARD}
        stroke={hub ? ORANGE : "#FFFFFF"}
        strokeOpacity={hub ? 0.9 : 0.16}
        strokeWidth={hub ? 1.5 : 1}
      />
      {watch && (
        <g>
          <circle cx={n.x + 16} cy={n.y + n.h / 2} r={4} fill={ORANGE} className="ds-live-dot" />
          <circle cx={n.x + 16} cy={n.y + n.h / 2} r={4} fill="none" stroke={ORANGE} className="ds-live-ring" />
        </g>
      )}
      <text
        x={watch ? n.x + 30 : n.x + n.w / 2}
        y={n.y + (n.sub ? n.h / 2 - 3 : n.h / 2 + 5)}
        textAnchor={watch ? "start" : "middle"}
        fill="#FFFFFF"
        fontSize={hub ? 17 : 13}
        fontWeight={hub ? 800 : 700}
      >
        {n.title}
      </text>
      {n.sub && (
        <text
          x={watch ? n.x + 30 : n.x + n.w / 2}
          y={n.y + n.h / 2 + 14}
          textAnchor={watch ? "start" : "middle"}
          fill="#FFFFFF"
          fillOpacity={0.62}
          fontSize={hub ? 12 : 11}
        >
          {n.sub}
        </text>
      )}
    </g>
  );
};

const Flow = ({ d, dur, delay, color, animate }: { d: string; dur: number; delay: number; color: string; animate: boolean }) => (
  <g>
    <path d={d} fill="none" stroke="#FFFFFF" strokeOpacity={0.22} strokeWidth={1.4} strokeDasharray="3 6" strokeLinecap="round" />
    {animate && (
      <circle r={4} fill={color}>
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={d} />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
      </circle>
    )}
  </g>
);

const Label = ({ x, y, text, anchor = "middle" }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={anchor} fill="#FFFFFF" fillOpacity={0.5} fontSize={10.5} letterSpacing={1.2} fontFamily="'IBM Plex Mono', monospace">
    {text}
  </text>
);

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
};
const vcurve = (x1: number, y1: number, x2: number, y2: number) => {
  const my = (y1 + y2) / 2;
  return `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
};

/* ---------- Desktop: left to right ---------- */
const DesktopFlow = ({ animate }: { animate: boolean }) => {
  const left: Node[] = [
    { x: 40, y: 118, w: 210, h: 56, title: "Webstores", sub: "Shopify and D2C sites" },
    { x: 40, y: 210, w: 210, h: 56, title: "Marketplaces", sub: "Amazon, Flipkart, Myntra, Nykaa" },
    { x: 40, y: 302, w: 210, h: 56, title: "B2B and modern trade", sub: "Retailers and distributors" },
  ];
  const right: Node[] = [
    { x: 750, y: 118, w: 210, h: 56, title: "Pick and pack", sub: "Barcode-scanned, on VMS video" },
    { x: 750, y: 210, w: 210, h: 56, title: "Quality check", sub: "Every order, before it ships" },
    { x: 750, y: 302, w: 210, h: 56, title: "Dispatch", sub: "Through our courier partners" },
  ];
  const hub: Node = { x: 390, y: 196, w: 220, h: 84, title: "DirectShelf", sub: `Fulfilment centres + WMS · ${cities.length} cities`, tone: "hub" };
  const top: Node = { x: 405, y: 46, w: 190, h: 50, title: "Control centre", sub: "Live CCTV and VMS", tone: "watch" };
  const bottom: Node = { x: 405, y: 378, w: 190, h: 50, title: "One inventory view", sub: "D2C and B2B stock" };

  return (
    <svg viewBox="0 0 1000 460" className="hidden h-auto w-full md:block" role="img" aria-labelledby="opsflow-d">
      <title id="opsflow-d">
        Orders from webstores, marketplaces and B2B flow into DirectShelf's fulfilment centres and WMS, then through pick and
        pack, quality check and dispatch, watched by the control centre, with one inventory view.
      </title>
      <Label x={145} y={100} text="SALES CHANNELS" />
      <Label x={855} y={100} text="FULFILMENT" />
      {left.map((n, i) => (
        <Flow key={n.title} d={curve(n.x + n.w, n.y + n.h / 2, hub.x, hub.y + 22 + i * 20)} dur={2.6} delay={i * 0.7} color={ORANGE} animate={animate} />
      ))}
      {right.map((n, i) => (
        <Flow key={n.title} d={curve(hub.x + hub.w, hub.y + 22 + i * 20, n.x, n.y + n.h / 2)} dur={2.6} delay={1.3 + i * 0.7} color="#FFFFFF" animate={animate} />
      ))}
      <Flow d={`M500 ${top.y + top.h} L500 ${hub.y}`} dur={1.8} delay={0.4} color={ORANGE} animate={animate} />
      <Flow d={`M500 ${hub.y + hub.h} L500 ${bottom.y}`} dur={1.8} delay={1} color="#FFFFFF" animate={animate} />
      {[...left, ...right, top, bottom].map((n) => (
        <NodeBox key={n.title} n={n} />
      ))}
      <NodeBox n={hub} />
    </svg>
  );
};

/* ---------- Phones: top to bottom ---------- */
const MobileFlow = ({ animate }: { animate: boolean }) => {
  const top: Node = { x: 70, y: 16, w: 220, h: 46, title: "Control centre", sub: "Live CCTV and VMS", tone: "watch" };
  const ins: Node[] = [
    { x: 8, y: 116, w: 108, h: 46, title: "Webstores", sub: "" },
    { x: 126, y: 116, w: 108, h: 46, title: "Marketplaces", sub: "" },
    { x: 244, y: 116, w: 108, h: 46, title: "B2B trade", sub: "" },
  ];
  const hub: Node = { x: 60, y: 222, w: 240, h: 74, title: "DirectShelf", sub: `Fulfilment centres + WMS · ${cities.length} cities`, tone: "hub" };
  const outs: Node[] = [
    { x: 8, y: 356, w: 108, h: 46, title: "Pick and pack", sub: "" },
    { x: 126, y: 356, w: 108, h: 46, title: "Quality check", sub: "" },
    { x: 244, y: 356, w: 108, h: 46, title: "Dispatch", sub: "" },
  ];
  const bottom: Node = { x: 70, y: 450, w: 220, h: 46, title: "One inventory view", sub: "D2C and B2B stock" };

  return (
    <svg viewBox="0 0 360 512" className="block h-auto w-full md:hidden" role="img" aria-labelledby="opsflow-m">
      <title id="opsflow-m">
        Orders from webstores, marketplaces and B2B trade flow into DirectShelf's fulfilment centres and WMS, then through pick
        and pack, quality check and dispatch, watched by the control centre.
      </title>
      {/* Labels sit at the right edge so no flow line runs through them */}
      <Label x={352} y={104} text="SALES CHANNELS" anchor="end" />
      <Label x={352} y={424} text="FULFILMENT" anchor="end" />
      <Flow d={`M180 ${top.y + top.h} L180 ${ins[1].y}`} dur={1.4} delay={0} color={ORANGE} animate={animate} />
      {ins.map((n, i) => (
        <Flow key={n.title} d={vcurve(n.x + n.w / 2, n.y + n.h, 140 + i * 40, hub.y)} dur={2.2} delay={i * 0.6} color={ORANGE} animate={animate} />
      ))}
      {outs.map((n, i) => (
        <Flow key={n.title} d={vcurve(140 + i * 40, hub.y + hub.h, n.x + n.w / 2, n.y)} dur={2.2} delay={1.1 + i * 0.6} color="#FFFFFF" animate={animate} />
      ))}
      <Flow d={`M180 ${outs[1].y + outs[1].h} L180 ${bottom.y}`} dur={1.4} delay={0.8} color="#FFFFFF" animate={animate} />
      {[top, ...ins, ...outs, bottom].map((n) => (
        <NodeBox key={n.title} n={n} />
      ))}
      <NodeBox n={hub} />
    </svg>
  );
};

const OpsFlow = () => {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section aria-labelledby="opsflow-title" className="bg-white py-16 md:py-24">
      <div className="container">
        <div data-reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <p className="ds-label mb-3 text-ds-slate">One control tower</p>
          <h2 id="opsflow-title" className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
            Every channel in. Every order out. Watched end to end.
          </h2>
          <p className="mt-4 text-base leading-[26px] text-ds-slate">
            Orders from your webstore, marketplaces and B2B buyers land in one system, move through our fulfilment centres on
            camera, and leave through our courier partners.
          </p>
        </div>
        <div
          data-reveal
          className="relative overflow-hidden rounded-[24px] bg-ds-deep p-3 shadow-[0_30px_80px_-40px_rgba(11,24,48,0.8)] md:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:20px_20px]"
          />
          <div className="relative">
            <DesktopFlow animate={animate} />
            <MobileFlow animate={animate} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpsFlow;
