import { Phone } from "lucide-react";
import { company, proof } from "@/content/site";

const Hero = () => (
  <section className="bg-ds-deep text-white">
    <div className="container grid gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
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

      {/* Image from the company deck (slide 1). Text over a photo sits on a solid Navy Deep band (Guidelines p10). */}
      <figure className="relative overflow-hidden rounded-card">
        <img
          src="/images/warehouse-aisle.webp"
          alt="Racked warehouse aisle with palletised cartons on both sides"
          width={936}
          height={955}
          fetchPriority="high"
          className="aspect-[4/3] w-full object-cover lg:aspect-[1/1]"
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
    </div>
  </section>
);

export default Hero;
