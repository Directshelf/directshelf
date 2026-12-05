import { useEffect, useRef, useState } from "react";
import {
  Award,
  Boxes,
  Briefcase,
  ChevronDown,
  CircleHelp,
  Mail,
  MapPinned,
  Menu,
  MonitorPlay,
  Newspaper,
  Phone,
  Store,
  Users,
  Warehouse,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppButton";

/*
 * Header (2026-12-05): every link sits under a category, right-aligned next to the CTA, the way Delhivery's
 * header works (Services / Company / Support, each a compact icon + label dropdown). Hand-rolled, no Radix,
 * to keep about 120 KB of JS off the page.
 */
type Item = { href: string; label: string; icon: LucideIcon | typeof WhatsAppIcon; badge?: string; external?: boolean };
type Group = { key: string; label: string; items: Item[] };

const groups: Group[] = [
  {
    key: "services",
    label: "Services",
    items: [
      { href: "/#services", label: "3PL fulfilment", icon: Boxes },
      { href: "/#channels", label: "Omni-channel", icon: Store },
      { href: "/#monitored-operations", label: "Monitored operations", icon: MonitorPlay },
      { href: "/#warehousing-models", label: "Warehousing models", icon: Warehouse },
      { href: "/#how-it-works", label: "How it works", icon: Workflow },
    ],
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

const ItemIcon = ({ icon: Icon, className }: { icon: Item["icon"]; className: string }) =>
  Icon === WhatsAppIcon ? <WhatsAppIcon className={className} /> : <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;

const Badge = ({ text }: { text: string }) => (
  <span className="ml-auto rounded-tag bg-ds-grey px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ds-slate ring-1 ring-border">
    {text}
  </span>
);

/** Desktop: one category dropdown. Opens on hover (mouse) or click; Escape and outside click close it. */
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
    <div ref={wrap} className="relative" onPointerEnter={enter} onPointerLeave={leave}>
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
          <ul
            id={id}
            className="ds-pop w-64 rounded-xl border border-border bg-white p-1.5 shadow-xl"
            style={{ transformOrigin: "top right" }}
          >
            {group.items.map((it) => (
              <li key={it.label}>
                <a
                  href={it.href}
                  onClick={() => setOpen(null)}
                  {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-ds-ink outline-none transition-colors hover:bg-ds-grey hover:text-ds-navy focus-visible:bg-ds-grey focus-visible:ring-2 focus-visible:ring-ds-navy"
                >
                  <ItemIcon
                    icon={it.icon}
                    className="h-[18px] w-[18px] shrink-0 text-ds-slate transition-colors group-hover:text-ds-navy"
                  />
                  {it.label}
                  {it.badge && <Badge text={it.badge} />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

/** Phones and tablets: slide-in panel with the same categories. */
const MobilePanel = () => {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const triggerEl = trigger.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      triggerEl?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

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
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="ds-fade absolute inset-0 bg-ds-deep/50 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <div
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
                <div key={g.key} className={cn(gi > 0 && "mt-3 border-t border-border pt-3")}>
                  <p className="ds-label px-2 pb-1.5 text-ds-slate">{g.label}</p>
                  {g.items.map((it) => (
                    <a
                      key={it.label}
                      href={it.href}
                      onClick={close}
                      {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-base font-medium text-ds-ink hover:bg-ds-grey"
                    >
                      <ItemIcon icon={it.icon} className="h-[18px] w-[18px] shrink-0 text-ds-slate" />
                      {it.label}
                      {it.badge && <Badge text={it.badge} />}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
            <div className="grid gap-2 border-t border-border p-5">
              <a href="/#contact" onClick={close} className="rounded-lg bg-ds-navy px-4 py-3 text-center font-semibold text-white">
                Talk to our ops team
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
        </div>
      )}
    </>
  );
};

const Header = () => {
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

        {/* Everything else sits on the right, like Delhivery: categories, phone, CTA */}
        <div className="ml-auto flex items-center gap-2 lg:gap-3">
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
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
            href="/#contact"
            className="hidden h-11 items-center rounded-lg bg-ds-navy px-4 text-sm font-semibold text-white shadow-[0_6px_16px_-8px_rgba(20,40,75,0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-ds-deep sm:inline-flex"
          >
            Talk to our ops team
          </a>
          <MobilePanel />
        </div>
      </div>
    </header>
  );
};

export default Header;
