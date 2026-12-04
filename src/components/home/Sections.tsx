import { Check, Plus } from "lucide-react";
import {
  channels,
  cities,
  clients,
  faqs,
  industries,
  models,
  monitored,
  services,
  steps,
  teamWorkedWith,
  testimonials,
  values,
} from "@/content/site";
import IndiaMap from "./IndiaMap";
import { Card, Section } from "./Section";

const ClientTile = ({ name, logo }: { name: string; logo: string }) => (
  <li className="flex w-36 shrink-0 flex-col items-center gap-3 md:w-44">
    <span className="flex h-24 w-full items-center justify-center rounded-card border border-border bg-white p-3 md:h-28">
      <img
        src={logo}
        alt=""
        loading="lazy"
        width={140}
        height={80}
        className="max-h-full w-auto max-w-full object-contain"
      />
    </span>
    <span className="text-center text-sm font-semibold leading-5 text-ds-ink">{name}</span>
  </li>
);

/** Logo strip that scrolls sideways on a loop. Pauses on hover; static and swipeable with reduced motion. */
export const Clients = () => (
  <section aria-labelledby="clients-title" className="border-b border-border bg-ds-grey py-12 md:py-16">
    <div className="container">
      <h2 id="clients-title" data-reveal className="ds-label text-center text-ds-slate">
        Brands we fulfil for
      </h2>
    </div>
    <div className="ds-marquee mt-8" role="region" aria-label="Client brands" tabIndex={0}>
      <div className="ds-marquee-track">
        <ul className="flex gap-6 pr-6 md:gap-8 md:pr-8">
          {clients.map((c) => (
            <ClientTile key={c.name} {...c} />
          ))}
        </ul>
        <ul className="flex gap-6 pr-6 md:gap-8 md:pr-8" aria-hidden="true">
          {clients.map((c) => (
            <ClientTile key={c.name} {...c} />
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export const Channels = () => (
  <Section id="channels" label={channels.label} title={channels.title} tone="light">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {channels.items.map((i) => (
        <Card key={i.title} title={i.title} body={i.body} />
      ))}
    </div>
  </Section>
);

export const Services = () => (
  <Section id="services" label={services.label} title={services.title} tone="white">
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      {/* Image from the company deck (slide 4) */}
      <img
        data-reveal
        src="/images/packing-station.webp"
        alt="Packing station with cartons, bubble wrap, tape and barcode labels"
        width={519}
        height={681}
        loading="lazy"
        className="hidden h-full w-full rounded-card object-cover lg:block"
      />
      <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2">
        {services.items.map((i) => (
          <Card key={i.title} title={i.title} body={i.body} className="bg-ds-grey" />
        ))}
      </div>
    </div>
  </Section>
);

export const Monitored = () => (
  <Section id="monitored-operations" label={monitored.label} title={monitored.title} tone="dark">
    <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      {/* Image from the company deck (slide 6) */}
      <img
        data-reveal
        src="/images/control-centre.webp"
        alt="Control centre: operators watching live warehouse camera feeds and dashboards"
        width={731}
        height={470}
        loading="lazy"
        className="w-full rounded-card object-cover"
      />
      <ul data-reveal="stagger" className="grid gap-3">
        {monitored.items.map((m) => (
          <li key={m} className="flex gap-3 rounded-lg border border-white/10 bg-ds-deep px-4 py-3">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
            <span className="text-base leading-[26px] text-white/90">{m}</span>
          </li>
        ))}
      </ul>
    </div>
    <p data-reveal className="mt-10 text-xl font-bold leading-7 text-white">{monitored.closing}</p>
  </Section>
);

export const HowItWorks = () => (
  <Section id="how-it-works" label={steps.label} title={steps.title} tone="light">
    {/* Explainer video. Not autoplayed (it has a voice-over) and not preloaded: only the poster loads with the page. */}
    <figure data-reveal className="mx-auto mb-10 max-w-4xl md:mb-14">
      <video
        controls
        playsInline
        preload="none"
        poster={steps.video.poster}
        width={1440}
        height={1080}
        aria-label={steps.video.label}
        className="aspect-[4/3] h-auto w-full rounded-card border border-border bg-ds-grey"
      >
        <source src={steps.video.src} type="video/mp4" />
      </video>
      <figcaption className="mt-3 text-center text-sm leading-5 text-ds-slate">{steps.video.caption}</figcaption>
    </figure>
    <ol data-reveal="stagger" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {steps.items.map((s) => (
        <li key={s.n} className="ds-lift rounded-card border border-border bg-white p-4 md:p-6">
          <span className="font-mono text-sm font-medium text-ds-slate">{s.n}</span>
          <h3 className="mt-3 text-xl font-bold leading-7">{s.title}</h3>
          <p className="mt-2 text-base leading-[26px] text-ds-slate">{s.body}</p>
        </li>
      ))}
    </ol>
  </Section>
);

export const Models = () => (
  <Section id="warehousing-models" label={models.label} title={models.title} tone="white">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
      {models.items.map((i) => (
        <Card key={i.title} title={i.title} body={i.body} className="bg-ds-grey" />
      ))}
    </div>
  </Section>
);

export const Reach = () => (
  <Section id="cities" label="Our reach and expertise" title="Pan-India operations. Deep category expertise." tone="light">
    <div data-reveal="stagger" className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
      <IndiaMap />
      <div className="grid gap-6">
      <div className="rounded-card border border-border bg-white p-4 md:p-6">
        <div className="flex gap-10">
          <p>
            <span className="block font-mono text-4xl font-medium text-ds-navy">{cities.length}</span>
            <span className="text-sm text-ds-slate">Cities live</span>
          </p>
          <p>
            <span className="block font-mono text-4xl font-medium text-ds-navy">5L+</span>
            <span className="text-sm text-ds-slate">sq ft space</span>
          </p>
        </div>
      </div>
      <div className="rounded-card border border-border bg-white p-4 md:p-6">
        <h3 className="ds-label text-ds-slate">Industry focus</h3>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {industries.map((i) => (
            <li key={i} className="rounded-tag bg-ds-grey px-3 py-2 text-sm font-medium text-ds-ink">
              {i}
            </li>
          ))}
        </ul>
      </div>
      </div>
    </div>
  </Section>
);

export const Team = () => (
  <Section id="team" label="Our team expertise" title="100+ years of combined operations experience." tone="white">
    <p className="text-base text-ds-slate">Our operations team has worked with</p>
    <ul data-reveal="stagger" className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
      {teamWorkedWith.map((t) => (
        <li key={t} className="text-2xl font-bold text-ds-navy">
          {t}
        </li>
      ))}
    </ul>
    <h3 className="ds-label mt-12 text-ds-slate">How we work</h3>
    <div data-reveal="stagger" className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {values.map((v) => (
        <Card key={v.title} title={v.title} body={v.body} className="bg-ds-grey" />
      ))}
    </div>
  </Section>
);

export const Testimonials = () => (
  <Section id="clients" label="Client success" title="Proven results for the brands we serve." tone="light">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
      {testimonials.map((t) => (
        <figure key={t.brand} className="ds-lift flex flex-col rounded-card border border-border bg-white p-4 md:p-6">
          <p className="font-mono text-sm font-medium uppercase text-ds-navy">{t.metric}</p>
          <blockquote className="mt-4 flex-1 text-lg leading-7 text-ds-ink">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <img
              src={t.logo}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 rounded-lg object-contain mix-blend-multiply"
            />
            <span>
              <span className="block font-bold text-ds-ink">{t.brand}</span>
              <span className="block text-sm text-ds-slate">{t.category}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
    <p className="mt-8 text-base text-ds-slate">
      Trusted across cosmetics, personal care, fashion and sustainable goods.
    </p>
  </Section>
);

export const Faq = () => (
  <Section id="faq" label="FAQ" title="Questions brands ask before they switch." tone="white" align="center">
    <div data-reveal className="mx-auto max-w-3xl divide-y divide-border border-y border-border">
      {faqs.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold leading-7 text-ds-ink">
            <h3>{f.q}</h3>
            <Plus
              className="mt-1 h-5 w-5 shrink-0 transition-transform group-open:rotate-45"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 text-base leading-[26px] text-ds-slate">{f.a}</p>
        </details>
      ))}
    </div>
  </Section>
);
