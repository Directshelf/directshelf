import { useEffect, useRef, useState } from "react";
import {
  Boxes,
  Building2,
  ChevronDown,
  Menu,
  MonitorPlay,
  Phone,
  Store,
  Warehouse,
  X,
} from "lucide-react";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppButton";

/*
 * Header pattern taken from competitor 3PL sites (WareIQ, Prozo, ShipBob): one grouped
 * "Solutions" menu with a line of context per item, a few direct links, phone and one CTA.
 * Menu and mobile panel are hand-rolled (no Radix) to keep about 120 KB of JS off the page.
 */
const solutions = [
  { href: "/#services", label: "3PL fulfilment", desc: "Storage, pick, pack, returns and B2B", icon: Boxes },
  { href: "/#channels", label: "Omni-channel", desc: "Webstore, marketplaces and quick commerce", icon: Store },
  { href: "/#monitored-operations", label: "Monitored operations", desc: "VMS packing video and a live control centre", icon: MonitorPlay },
  { href: "/#warehousing-models", label: "Warehousing models", desc: "Shared, dedicated or hybrid space", icon: Warehouse },
  { href: "/office-setup", label: "Office setup", desc: "Workspace design and fit-out", icon: Building2 },
];

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#cities", label: "Cities" },
  { href: "/#clients", label: "Clients" },
  { href: "/#faq", label: "FAQ" },
];

const linkClass =
  "rounded-lg px-3 py-2 text-[15px] font-medium text-ds-ink/80 transition-colors hover:bg-ds-grey hover:text-ds-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-navy";

const SolutionsMenu = () => {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number>();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Hover opens on mouse devices, with a short grace period so the pointer can travel to the panel
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    setOpen(true);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hoverTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  return (
    <div ref={wrap} className="relative" onPointerEnter={enter} onPointerLeave={leave}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="solutions-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(linkClass, "inline-flex items-center gap-1", open && "bg-ds-grey text-ds-navy")}
      >
        Solutions
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-3">
          <ul
            id="solutions-menu"
            className="ds-pop w-[360px] rounded-xl border border-border bg-white p-2 shadow-xl"
          >
            {solutions.map(({ href, label, desc, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="group flex items-start gap-3 rounded-lg p-3 outline-none transition-colors hover:bg-ds-grey focus-visible:bg-ds-grey focus-visible:ring-2 focus-visible:ring-ds-navy"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ds-grey text-ds-navy transition-colors group-hover:bg-ds-navy group-hover:text-white group-focus-visible:bg-ds-navy group-focus-visible:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold leading-5 text-ds-ink">{label}</span>
                    <span className="mt-0.5 block text-sm leading-5 text-ds-slate">{desc}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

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
            <nav aria-label="Mobile" className="flex-1 px-3 py-4">
              <p className="ds-label px-2 pb-2 text-ds-slate">Solutions</p>
              {solutions.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  onClick={close}
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-base font-medium text-ds-ink hover:bg-ds-grey"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ds-grey text-ds-navy">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  {label}
                </a>
              ))}
              <div className="my-3 border-t border-border" />
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="block rounded-lg px-2 py-2.5 text-base font-medium text-ds-ink hover:bg-ds-grey"
                >
                  {l.label}
                </a>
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
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 font-semibold text-ds-navy"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp us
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

        <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
          <SolutionsMenu />
          {links.map((l) => (
            <a key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a
            href={company.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-ds-navy xl:inline-flex"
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
