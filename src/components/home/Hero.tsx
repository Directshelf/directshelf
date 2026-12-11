import type { CSSProperties } from "react";
import { ArrowRight, Check, Phone } from "lucide-react";
import { company, heroOld, proof } from "@/content/site";

const step = (i: number) => ({ "--ds-i": i }) as CSSProperties;

// Santosh, 2026-12-11: "Unified on one platform..." starts the second line
const cut = company.summary.indexOf("Unified");
const summaryLines = cut > 0 ? [company.summary.slice(0, cut).trim(), company.summary.slice(cut)] : [company.summary];

const Hero = () => (
  <section className="relative isolate overflow-hidden bg-ds-deep text-white">
    {/* Decorative backdrop: soft Dock Navy glow and a faint dot grid */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-ds-navy opacity-80 blur-3xl" />
      <div className="absolute -bottom-48 right-[-10%] h-[480px] w-[480px] rounded-full bg-[#1D3A66] opacity-60 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </div>

    <div className="container grid gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
      <div>
        {/* Old site's line above the headline (Santosh, 2026-12-11) */}
        <p className="ds-label mb-4 text-white/70">{heroOld.eyebrow}</p>
        {/* Headline and summary are not animated: on phones the H1 is the LCP element */}
        <h1 className="text-[40px] font-extrabold leading-[46px] md:text-[56px] md:leading-[60px]">
          {company.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
          {summaryLines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <div className="ds-rise mt-8 flex flex-col gap-3 sm:flex-row" style={step(1)}>
          {/* The one Safety Orange highlight on this screen. Navy Deep text keeps 5:1 contrast. */}
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-ds-orange px-6 py-3.5 text-center text-base font-bold text-ds-deep shadow-[0_10px_30px_-12px_rgba(232,98,26,0.9)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#F07A3A]"
          >
            Talk to our sales team about your SKUs
            <ArrowRight
              className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
          <a
            href="#how-it-works"
            className="rounded-lg border border-white/30 px-6 py-3.5 text-center text-base font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
          >
            See how it works
          </a>
        </div>
        <a
          href={company.phoneHref}
          className="ds-rise mt-6 inline-flex items-center gap-2 text-white/80 hover:text-white"
          style={step(2)}
        >
          <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          Or call <span className="font-mono">{company.phone}</span>
        </a>
      </div>

      {/* Image from the company deck (slide 1). Text over a photo sits on a solid Navy Deep band (Guidelines p10). */}
      <figure className="relative overflow-hidden rounded-card ring-1 ring-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
        <img
          src="/images/warehouse-aisle.webp"
          alt="Racked warehouse aisle with palletised cartons on both sides"
          width={936}
          height={955}
          fetchPriority="high"
          className="ds-settle aspect-[4/3] w-full object-cover lg:aspect-[1/1]"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-ds-deep px-5 py-4 md:px-6">
          <dl className="grid grid-cols-3 gap-4">
            {proof.map((p) => (
              <div key={p.label}>
                <dt className="sr-only">{p.label}</dt>
                <dd className="font-mono text-2xl font-medium text-white md:text-3xl">{p.value}</dd>
                <dd className="mt-0.5 text-xs leading-4 text-white/70 md:text-sm md:leading-5">{p.label}</dd>
              </div>
            ))}
          </dl>
        </figcaption>
      </figure>

      {/* Old site's hero copy and benefit cards (Santosh, 2026-12-11) */}
      <div className="ds-rise grid gap-6 border-t border-white/10 pt-10 lg:col-span-2 lg:grid-cols-[1fr_1.6fr] lg:items-center" style={step(3)}>
        <div>
          <p className="inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-semibold text-white">
            {heroOld.badge}
          </p>
          <p className="mt-4 max-w-md text-lg leading-8 text-white/85">{heroOld.line}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {heroOld.cards.map((c) => (
            <div key={c.title} className="rounded-card border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-lg font-bold leading-7 text-white">{c.title}</h2>
              <ul className="mt-3 grid gap-2.5">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-base leading-6 text-white/80">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-white" strokeWidth={2} aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
