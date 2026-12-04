import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { company } from "@/content/site";

const navItems = [
  { href: "/#services", label: "Services" },
  { href: "/#monitored-operations", label: "Monitored operations" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#cities", label: "Cities" },
  { href: "/#faq", label: "FAQ" },
  { href: "/office-setup", label: "Office setup" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow ${scrolled ? "shadow-sm" : ""}`}
    >
      <div className="container flex h-[72px] items-center gap-6">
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

        <nav aria-label="Main" className="ml-4 hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ds-ink/80 transition-colors hover:text-ds-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a
            href={company.trackOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-medium text-ds-slate hover:text-ds-navy md:inline"
          >
            Track order
          </a>
          <a
            href={company.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-ds-navy lg:inline-flex"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono">{company.phone}</span>
          </a>
          <a
            href="/#contact"
            className="hidden rounded-lg bg-ds-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ds-deep sm:inline-block"
          >
            Talk to our ops team
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ds-navy xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.75} /> : <Menu className="h-6 w-6" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border bg-white xl:hidden">
          <div className="container flex flex-col py-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-ds-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href={company.trackOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 text-base font-medium text-ds-ink"
            >
              Track order
            </a>
            <a href={company.phoneHref} className="py-3 font-mono text-base font-medium text-ds-navy">
              {company.phone}
            </a>
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="my-3 rounded-lg bg-ds-navy px-4 py-3 text-center font-semibold text-white"
            >
              Talk to our ops team
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
