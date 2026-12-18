import {
  BadgeCheck,
  Boxes,
  Briefcase,
  Building2,
  ClipboardCheck,
  FileText,
  Gift,
  Handshake,
  Layers,
  type LucideIcon,
  Maximize2,
  Monitor,
  Package,
  PackageCheck,
  RefreshCw,
  ScanLine,
  ShoppingBag,
  Store,
  Tag,
  Truck,
  Undo2,
  Users,
  Video,
  Warehouse,
} from "lucide-react";
import type { Diagram as DiagramData, DiagramIcon } from "@/content/pages";
import { cn } from "@/lib/utils";

/*
 * Page infographic (2026-12-18): replaces the shared warehouse photos in service-page heroes.
 * Built in code, so it is sharp at any size, costs nothing and every label is a fact from that page.
 * flow = connected steps (a dashed line joins the nodes); list = separate items, no line.
 */

const icons: Record<DiagramIcon, LucideIcon> = {
  badge: BadgeCheck,
  boxes: Boxes,
  briefcase: Briefcase,
  building: Building2,
  check: ClipboardCheck,
  report: FileText,
  gift: Gift,
  handshake: Handshake,
  layers: Layers,
  expand: Maximize2,
  monitor: Monitor,
  package: Package,
  packed: PackageCheck,
  refresh: RefreshCw,
  scan: ScanLine,
  bag: ShoppingBag,
  store: Store,
  tag: Tag,
  truck: Truck,
  undo: Undo2,
  users: Users,
  video: Video,
  warehouse: Warehouse,
};

const Diagram = ({ data }: { data: DiagramData }) => {
  const flow = data.layout === "flow";
  return (
    <div className="p-5 sm:p-7">
      <p className="ds-label text-white/70">{data.title}</p>
      <ol className="relative mt-5">
        {data.nodes.map((n, i) => {
          const Icon = icons[n.icon];
          const last = i === data.nodes.length - 1;
          return (
            <li key={n.title} className={cn("relative flex gap-4", !last && "pb-5")}>
              {/* Dashed connector from this node down to the next */}
              {flow && !last && (
                <span
                  aria-hidden="true"
                  className="absolute left-[22px] top-12 bottom-1 border-l-2 border-dashed border-white/20"
                />
              )}
              <span
                className={cn(
                  "relative z-[1] flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                  n.highlight ? "bg-ds-orange text-white ring-4 ring-ds-orange/25" : "bg-white text-ds-navy",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0 pt-0.5">
                <p className={cn("ds-label text-[11px]", n.highlight ? "text-ds-orange" : "text-white/60")}>{n.kicker}</p>
                <p className="mt-0.5 text-base font-semibold leading-6 text-white">{n.title}</p>
                {n.chips && (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {n.chips.map((c) => (
                      <li key={c} className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-xs text-white/85">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default Diagram;
