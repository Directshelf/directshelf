import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building,
  Building2,
  CalendarClock,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  DoorOpen,
  FileCheck2,
  KeyRound,
  Layers,
  LayoutDashboard,
  Mail,
  MapPinned,
  Menu,
  Newspaper,
  Package,
  PackageCheck,
  Phone,
  PlayCircle,
  Plug,
  RotateCcw,
  ScanBarcode,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  Users,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { company } from "@/content/site";
import { servicePages } from "@/content/pages";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppButton";

/*
 * Header (2026-12-05).
 * Structure follows Prozo's menu (Solutions and Platform as multi-column mega menus, then Company), trimmed to what
 * DirectShelf actually offers (Venky): no logistics, no 4PL aggregation, no order management system, no quick
 * commerce. Placement follows Delhivery: logo left, everything else right-aligned next to the CTA.
 * Solutions and Platform items open their own pages or page sections (2026-12-12). Company and Support link to the homepage. Hand-rolled, no Radix, to keep JS small.
 */
type Icon = LucideIcon | typeof WhatsAppIcon;
type Item = { href: string; label: string; icon: Icon; badge?: string; external?: boolean };
type Column = { heading: string; href: string; items: Item[] };
type Promo = { eyebrow: string; title: string; body: string; href: string; cta: string };
type Group = { key: string; label: string; items?: Item[]; columns?: Column[]; promo?: Promo };

const groups: Group[] = [
  {
    key: "solutions",
    label: "Solutions",
    columns: [
      {
        heading: "Multi-city warehousing",
        href: "/warehousing",
        items: [
          { href: "/warehousing/shared", label: "Shared warehousing", icon: Building },
          { href: "/warehousing/dedicated", label: "Dedicated space", icon: KeyRound },
          { href: "/warehousing/managed", label: "Managed warehousing", icon: Building2 },
          { href: "/warehousing/on-demand", label: "On-demand space", icon: CalendarClock },
        ],
      },
      {
        heading: "Complete fulfilment",
        href: "/fulfilment",
        items: [
          { href: "/fulfilment/webstores", label: "Shopify and webstores", icon: ShoppingBag },
          { href: "/fulfilment/marketplaces", label: "Marketplaces", icon: Store },
          { href: "/fulfilment/b2b", label: "B2B orders", icon: Layers },
          { href: "/fulfilment/how-it-works", label: "How fulfilment works", icon: PlayCircle },
        ],
      },
      {
        heading: "Value-added services",
        href: "/value-added",
        items: [
          { href: "/value-added/pick-pack-ship", label: "Pick, pack and ship", icon: PackageCheck },
          { href: "/value-added#custom-packaging", label: "Custom packaging", icon: Package },
          { href: "/value-added#kitting", label: "Kitting and labelling on request", icon: Tag },
          { href: "/value-added/returns", label: "Returns processing", icon: RotateCcw },
        ],
      },
      {
        // Brought back from the old site (Venky, 2026-12-18)
        heading: "Office spaces",
        href: "/office-spaces",
        items: [
          { href: "/office-spaces#managed-offices", label: "Managed offices and coworking", icon: Building },
          { href: "/office-spaces#enterprise-setup", label: "Enterprise and GCC setup", icon: Briefcase },
          { href: "/office-spaces#lease-negotiation", label: "Lease negotiation", icon: FileCheck2 },
          { href: "/office-spaces#relocation", label: "Employee relocation", icon: Users },
        ],
      },
    ],
  },
  {
    key: "platform",
    label: "Platform",
    columns: [
      {
        heading: "DirectShelf WMS",
        href: "/platform/wms",
        items: [
          { href: "/platform/wms#inventory", label: "Inventory and batch control", icon: ClipboardList },
          { href: "/platform/wms#picking", label: "Barcode-scanned picking", icon: ScanBarcode },
          { href: "/platform/wms#one-view", label: "One inventory view", icon: LayoutDashboard },
          { href: "/platform/wms#your-wms", label: "Works with your WMS", icon: Plug },
        ],
      },
      {
        heading: "Control centre",
        href: "/platform/control-centre",
        items: [
          { href: "/platform/control-centre#packing-video", label: "Every packing on video", icon: Video },
          { href: "/platform/control-centre#live-monitoring", label: "Live monitoring", icon: LayoutDashboard },
          { href: "/platform/control-centre#gate-pass", label: "Gate pass and vehicle tracking", icon: DoorOpen },
          { href: "/platform/control-centre#movement-records", label: "Every move on record", icon: FileCheck2 },
          { href: "/platform/control-centre#footage", label: "Footage kept 45+ days", icon: ShieldCheck },
        ],
      },
    ],
    promo: {
      eyebrow: "1-minute explainer",
      title: "See one order go from your stock to your customer.",
      body: "Watch how DirectShelf receives, picks, packs and dispatches.",
      href: "/fulfilment/how-it-works",
      cta: "Watch now",
    },
  },
  {
    key: "company",
    label: "Company",
    items: [
      { href: "/#cities", label: "Our reach", icon: MapPinned },
      { href: "/#clients", label: "Clients", icon: Award },
      { href: "/#team", label: "Our team", icon: Users },
      { href: "/careers", label: "Careers", icon: Briefcase },
      { href: "/blog", label: "Blog", icon: Newspaper, badge: "Soon" },
    ],
  },
  {
    key: "support",
    label: "Support",
    items: [
      { href: "/#faq", label: "FAQs", icon: CircleHelp },
      { href: "/#contact", label: "Contact us", icon: Mail },
      { href: company.whatsappHref, label: "WhatsApp us", icon: WhatsAppIcon, external: true },
    ],
  },
];

const triggerClass =
  "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-medium text-ds-ink/80 transition-colors hover:bg-ds-grey hover:text-ds-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-navy";

const ItemIcon = ({ icon: I, className }: { icon: Icon; className: string }) =>
  I === WhatsAppIcon ? <WhatsAppIcon className={className} /> : <I className={className} strokeWidth={1.75} aria-hidden="true" />;

const Badge = ({ text }: { text: string }) => (
  <span className="ml-auto rounded-tag bg-ds-grey px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ds-slate ring-1 ring-border">
    {text}
  </span>
);

const ext = (it: Item) => (it.external ? { target: "_blank", rel: "noopener noreferrer" } : {});

const linkRow =
  "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px] font-medium text-ds-ink outline-none transition-colors hover:bg-ds-grey hover:text-ds-navy focus-visible:bg-ds-grey focus-visible:ring-2 focus-visible:ring-ds-navy";
const linkIcon = "h-4 w-4 shrink-0 text-ds-slate transition-colors group-hover:text-ds-navy";

/** Panel content: a simple list, or columns (mega menu) with an optional promo card. */
const Panel = ({ group, close }: { group: Group; close: () => void }) => {
  if (!group.columns) {
    return (
      <ul className="w-60 p-1.5">
        {group.items!.map((it) => (
          <li key={it.label}>
            <a href={it.href} onClick={close} {...ext(it)} className={cn(linkRow, "py-2.5 text-[15px]")}>
              <ItemIcon icon={it.icon} className={linkIcon} />
              {it.label}
              {it.badge && <Badge text={it.badge} />}
            </a>
          </li>
        ))}
      </ul>
    );
  }
  // Four columns in one row are wider than the space left of the nav's right edge on common laptop
  // widths (1024-1440px), so they sit two by two (2026-12-18)
  const wide = group.columns.length > 3;
  return (
    <div className={cn("p-4", wide ? "grid grid-cols-2 gap-x-2 gap-y-4" : "flex gap-2")}>
      {group.columns.map((col) => (
        <div key={col.heading} className="w-56">
          <a
            href={col.href}
            onClick={close}
            className="group/h mb-2 flex items-center gap-1.5 border-b-2 border-ds-navy px-2.5 pb-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ds-navy"
          >
            {col.heading}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/h:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
          </a>
          <ul>
            {col.items.map((it) => (
              <li key={it.label}>
                <a href={it.href} onClick={close} className={linkRow}>
                  <ItemIcon icon={it.icon} className={linkIcon} />
                  {it.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {group.promo && (
        <a
          href={group.promo.href}
          onClick={close}
          className="group/p ml-2 flex w-60 flex-col rounded-xl bg-ds-deep p-5 text-white transition-colors hover:bg-ds-navy"
        >
          <PlayCircle className="h-7 w-7 text-ds-orange" strokeWidth={1.75} aria-hidden="true" />
          <span className="ds-label mt-4 text-white/60">{group.promo.eyebrow}</span>
          <span className="mt-2 text-lg font-bold leading-6">{group.promo.title}</span>
          <span className="mt-2 text-sm leading-5 text-white/70">{group.promo.body}</span>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-ds-orange">
            {group.promo.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover/p:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
          </span>
        </a>
      )}
    </div>
  );
};

/** Desktop: one category. Opens on hover (mouse) or click; Escape and outside click close it. */
const NavGroup = ({
  group,
  open,
  setOpen,
}: {
  group: Group;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>();
  const mega = !!group.columns;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    setOpen(group.key);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    // Close only if this menu is still the open one (the pointer may have moved to another category)
    timer.current = window.setTimeout(() => setOpen((k) => (k === group.key ? null : k)), 160);
  };
  const id = `nav-${group.key}`;

  return (
    // Mega menus position against the whole nav (so they never run off the left edge); lists against their trigger
    <div ref={wrap} className={mega ? "" : "relative"} onPointerEnter={enter} onPointerLeave={leave}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(open ? null : group.key)}
        className={cn(triggerClass, open && "bg-ds-grey text-ds-navy")}
      >
        {group.label}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="absolute right-0 top-full pt-3">
          <div
            id={id}
            className="ds-pop rounded-xl border border-border bg-white shadow-xl"
            style={{ transformOrigin: "top right" }}
          >
            <Panel group={group} close={() => setOpen(null)} />
          </div>
        </div>
      )}
    </div>
  );
};

/** "Talk to our sales team" stays on the page when it has its own form (homepage and service pages). */
const useContactHref = () => {
  const { pathname } = useLocation();
  return pathname === "/" || servicePages.some((p) => p.path === pathname) ? "#contact" : "/#contact";
};

/** Phones and tablets: slide-in panel with the same categories and columns. */
const MobilePanel = () => {
  const contactHref = useContactHref();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Widening past the desktop breakpoint (rotation, resize) closes the panel and releases the scroll lock
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const triggerEl = trigger.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      // Keep keyboard focus inside the panel while it is open (it is a modal dialog)
      const f = panel.current.querySelectorAll<HTMLElement>("a[href], button, summary");
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!panel.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      triggerEl?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);
  const row = "flex items-center gap-3 rounded-lg px-2 py-2.5 text-base font-medium text-ds-ink hover:bg-ds-grey";

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-panel"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ds-navy transition-colors hover:bg-ds-grey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-navy lg:hidden"
      >
        <Menu className="h-6 w-6" strokeWidth={1.75} />
      </button>
      {/* Portalled to <body>: the scrolled header's backdrop-filter would otherwise clip this fixed overlay.
          open is false during prerender, so createPortal never runs on the server. */}
      {open &&
        createPortal(
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="ds-fade absolute inset-0 bg-ds-deep/50 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <div
            ref={panel}
            id="mobile-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="ds-slide-in absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl"
          >
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-border pl-5 pr-3">
              <span className="ds-label text-ds-slate">Menu</span>
              <button
                ref={closeBtn}
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ds-navy hover:bg-ds-grey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-navy"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 px-3 py-3">
              {groups.map((g, gi) => (
                <details key={g.key} open={gi === 0} className={cn("group", gi > 0 && "border-t border-border")}>
                  <summary className="flex cursor-pointer list-none items-center justify-between px-2 py-3.5 text-base font-semibold text-ds-ink">
                    {g.label}
                    <ChevronDown className="h-5 w-5 text-ds-slate transition-transform group-open:rotate-180" strokeWidth={1.75} aria-hidden="true" />
                  </summary>
                  <div className="pb-3">
                    {g.columns
                      ? g.columns.map((col) => (
                          <div key={col.heading} className="mt-1">
                            {col.href ? (
                              <a href={col.href} onClick={close} className="ds-label block px-2 pb-1 pt-2 text-ds-navy underline-offset-4 hover:underline">
                                {col.heading} <span aria-hidden="true">&rarr;</span>
                              </a>
                            ) : (
                              <p className="ds-label px-2 pb-1 pt-2 text-ds-slate">{col.heading}</p>
                            )}
                            {col.items.map((it) => (
                              <a key={it.label} href={it.href} onClick={close} className={row}>
                                <ItemIcon icon={it.icon} className="h-[18px] w-[18px] shrink-0 text-ds-slate" />
                                {it.label}
                              </a>
                            ))}
                          </div>
                        ))
                      : g.items!.map((it) => (
                          <a key={it.label} href={it.href} onClick={close} {...ext(it)} className={row}>
                            <ItemIcon icon={it.icon} className="h-[18px] w-[18px] shrink-0 text-ds-slate" />
                            {it.label}
                            {it.badge && <Badge text={it.badge} />}
                          </a>
                        ))}
                  </div>
                </details>
              ))}
            </nav>
            <div className="grid gap-2 border-t border-border p-5">
              <a href={contactHref} onClick={close} className="rounded-lg bg-ds-navy px-4 py-3 text-center font-semibold text-white">
                Talk to our sales team
              </a>
              <a
                href={company.phoneHref}
                className="flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 font-semibold text-ds-navy"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono">{company.phone}</span>
              </a>
            </div>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
};

const Header = () => {
  const contactHref = useContactHref();
  const [scrolled, setScrolled] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[60] border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border bg-white/85 shadow-[0_8px_24px_-16px_rgba(11,24,48,0.35)] backdrop-blur-md"
          : "border-transparent bg-white",
      )}
    >
      <div className="container flex h-[72px] items-center gap-4">
        <a href="/" className="shrink-0" aria-label="DirectShelf home">
          {/* 120 to 240px wide: small logo variant (Guidelines p4) */}
          <img
            src="/brand/directshelf-logo-small.svg"
            alt="DirectShelf"
            width={164}
            height={30}
            className="h-[30px] w-auto"
          />
        </a>

        {/* Everything else sits on the right: categories, phone, CTA */}
        <div className="ml-auto flex items-center gap-2 lg:gap-3">
          <nav aria-label="Main" className="relative hidden items-center gap-1 lg:flex">
            {groups.map((g) => (
              <NavGroup key={g.key} group={g} open={openKey === g.key} setOpen={setOpenKey} />
            ))}
          </nav>
          <a
            href={company.phoneHref}
            className="ml-2 hidden items-center gap-2 text-sm font-semibold text-ds-navy xl:inline-flex"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono">{company.phone}</span>
          </a>
          <a
            href={contactHref}
            className="hidden h-11 items-center rounded-lg bg-ds-navy px-4 text-sm font-semibold text-white shadow-[0_6px_16px_-8px_rgba(20,40,75,0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-ds-deep sm:inline-flex"
          >
            Talk to our sales team
          </a>
          <MobilePanel />
        </div>
      </div>
    </header>
  );
};

export default Header;
