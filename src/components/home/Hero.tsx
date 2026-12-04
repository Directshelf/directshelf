import { Phone } from "lucide-react";
import { cities, company, monitored, proof } from "@/content/site";

const Hero = () => (
  <section className="bg-ds-deep text-white">
    <div className="container grid gap-12 py-16 md:py-24 lg:grid-cols-[1.25fr_1fr] lg:items-center">
      <div>
        <p className="ds-label text-white/70">3PL warehousing and fulfilment for omni-channel brands</p>
        <h1 className="mt-4 text-[40px] font-extrabold leading-[46px] md:text-[56px] md:leading-[60px]">
          {company.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">{company.summary}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {/* The one Safety Orange highlight on this screen. Navy Deep text keeps 5:1 contrast. */}
          <a
            href="#contact"
            className="rounded-lg bg-ds-orange px-6 py-3.5 text-center text-base font-bold text-ds-deep transition-colors hover:bg-[#F07A3A]"
          >
            Talk to our ops team about your SKUs
          </a>
          <a
            href="#how-it-works"
            className="rounded-lg border border-white/30 px-6 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            See how it works
          </a>
        </div>
        <a href={company.phoneHref} className="mt-6 inline-flex items-center gap-2 text-white/80 hover:text-white">
          <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          Or call <span className="font-mono">{company.phone}</span>
        </a>
      </div>

      <div className="rounded-card border border-white/10 bg-ds-navy p-6 md:p-8">
        <dl className="grid grid-cols-3 gap-4 border-b border-white/10 pb-6">
          {proof.map((p) => (
            <div key={p.label}>
              <dt className="sr-only">{p.label}</dt>
              <dd className="font-mono text-3xl font-medium text-white md:text-4xl">{p.value}</dd>
              <dd className="mt-1 text-sm leading-5 text-white/70">{p.label}</dd>
            </div>
          ))}
        </dl>
        <p className="ds-label mt-6 text-white/60">Cities live</p>
        <p className="mt-2 text-base text-white">{cities.join(" · ")}</p>
        <p className="ds-label mt-6 text-white/60">On every order</p>
        <ul className="mt-2 space-y-2 text-base text-white/90">
          {monitored.items.slice(0, 3).map((m) => (
            <li key={m} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
              {m}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;
