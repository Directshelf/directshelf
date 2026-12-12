import { BadgeCheck } from "lucide-react";
import { company, cities, credentials } from "@/content/site";
import { servicePages } from "@/content/pages";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ds-deep text-white/80">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <img
            src="/brand/directshelf-logo-reversed.svg"
            alt="DirectShelf"
            width={245}
            height={45}
            className="h-[45px] w-auto"
            loading="lazy"
          />
          <p className="max-w-sm text-sm leading-6">{company.tagline}</p>
          <p className="ds-label text-white/60">Live in {cities.join(" · ")}</p>
          <SocialLinks className="pt-2" />
        </div>

        <div className="space-y-3 text-sm">
          <h2 className="ds-label text-white">Services</h2>
          <ul className="space-y-2">
            {servicePages
              .filter((p) => !p.parent)
              .map((p) => (
              <li key={p.path}>
                <a href={p.path} className="hover:text-white">
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h2 className="ds-label text-white">Contact</h2>
          <address className="space-y-2 not-italic leading-6">
            <p>
              {company.address.street}
              <br />
              {company.address.city}, {company.address.region} {company.address.postalCode}
            </p>
            <p>
              <a href={company.phoneHref} className="font-mono hover:text-white">
                {company.phone}
              </a>
            </p>
            <p>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </p>
            <p>
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </p>
          </address>
        </div>

        <div className="space-y-3 text-sm">
          <h2 className="ds-label text-white">Company</h2>
          <ul className="space-y-2">
            <li>
              <a href="/careers" className="hover:text-white">
                Careers
              </a>
            </li>
            <li>
              <a href="/blog" className="inline-flex items-center gap-2 hover:text-white">
                Blog
                <span className="rounded-tag bg-white/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/70">
                  Soon
                </span>
              </a>
            </li>
            <li>
              <a href={company.zippstorUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                ZippStor: retail as a service
              </a>
            </li>
          </ul>
        </div>
      </div>
      {/* Licences and registrations we hold (see credentials in site.ts) */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-6">
          <h2 className="ds-label shrink-0 text-white/60">Licences and registrations</h2>
          <ul className="flex flex-wrap gap-2.5">
            {credentials.map((c) => (
              <li
                key={c.label}
                className="inline-flex items-center gap-2 rounded-tag border border-white/15 bg-white/[0.04] px-3 py-2 text-xs leading-4"
              >
                <BadgeCheck className="h-4 w-4 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-white">{c.label}</span>
                  <span className="block font-mono text-white/70">{c.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        {/* Bottom padding (phones) and right padding (desktop) keep the links clear of the floating WhatsApp button */}
        <div className="container flex flex-col gap-3 pb-24 pt-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pb-5 md:pr-60">
          <p>© {year} {company.legalName}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-5">
            <a href="/privacy" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white">
              Terms of Use
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
