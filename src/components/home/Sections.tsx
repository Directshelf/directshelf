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
import { Card, Section } from "./Section";

export const Clients = () => (
  <section aria-labelledby="clients-title" className="border-b border-border bg-white py-12">
    <div className="container">
      <h2 id="clients-title" className="ds-label text-center text-ds-slate">
        Brands we fulfil for
      </h2>
      <ul className="mt-8 grid grid-cols-3 items-center gap-4 sm:grid-cols-5 lg:grid-cols-7">
        {clients.map((c) => (
          <li key={c.name} className="flex h-20 items-center justify-center rounded-lg bg-ds-grey p-3">
            <img
              src={c.logo}
              alt={c.name}
              title={c.name}
              loading="lazy"
              width={120}
              height={56}
              className="max-h-14 w-auto max-w-full object-contain mix-blend-multiply"
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const Channels = () => (
  <Section id="channels" label={channels.label} title={channels.title} tone="light">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {channels.items.map((i) => (
        <Card key={i.title} title={i.title} body={i.body} />
      ))}
    </div>
  </Section>
);

export const Services = () => (
  <Section id="services" label={services.label} title={services.title} tone="white">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.items.map((i) => (
        <Card key={i.title} title={i.title} body={i.body} className="bg-ds-grey" />
      ))}
    </div>
  </Section>
);

export const Monitored = () => (
  <Section id="monitored-operations" label={monitored.label} title={monitored.title} tone="dark">
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {monitored.items.map((m) => (
        <li key={m} className="flex gap-3 rounded-card border border-white/10 bg-ds-deep p-4 md:p-6">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
          <span className="text-base leading-[26px] text-white/90">{m}</span>
        </li>
      ))}
    </ul>
    <p className="mt-10 text-xl font-bold leading-7 text-white">{monitored.closing}</p>
  </Section>
);

export const HowItWorks = () => (
  <Section id="how-it-works" label={steps.label} title={steps.title} tone="light">
    <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {steps.items.map((s) => (
        <li key={s.n} className="rounded-card border border-border bg-white p-4 md:p-6">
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
    <div className="grid gap-4 md:grid-cols-3">
      {models.items.map((i) => (
        <Card key={i.title} title={i.title} body={i.body} className="bg-ds-grey" />
      ))}
    </div>
  </Section>
);

export const Reach = () => (
  <Section id="cities" label="Our reach and expertise" title="Pan-India operations. Deep category expertise." tone="light">
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-card border border-border bg-white p-4 md:p-6">
        <div className="flex gap-10">
          <p>
            <span className="block font-mono text-4xl font-medium text-ds-navy">7</span>
            <span className="text-sm text-ds-slate">Cities live</span>
          </p>
          <p>
            <span className="block font-mono text-4xl font-medium text-ds-navy">5L+</span>
            <span className="text-sm text-ds-slate">sq ft space</span>
          </p>
        </div>
        <h3 className="ds-label mt-6 text-ds-slate">Cities</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {cities.map((c) => (
            <li key={c} className="rounded-tag bg-ds-grey px-3 py-1.5 text-sm font-medium text-ds-ink">
              {c}
            </li>
          ))}
        </ul>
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
  </Section>
);

export const Team = () => (
  <Section id="team" label="Our team expertise" title="100+ years of combined operations experience." tone="white">
    <p className="text-base text-ds-slate">Our operations team has worked with</p>
    <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
      {teamWorkedWith.map((t) => (
        <li key={t} className="text-2xl font-bold text-ds-navy">
          {t}
        </li>
      ))}
    </ul>
    <h3 className="ds-label mt-12 text-ds-slate">How we work</h3>
    <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {values.map((v) => (
        <Card key={v.title} title={v.title} body={v.body} className="bg-ds-grey" />
      ))}
    </div>
  </Section>
);

export const Testimonials = () => (
  <Section id="clients" label="Client success" title="Proven results for the brands we serve." tone="light">
    <div className="grid gap-4 md:grid-cols-3">
      {testimonials.map((t) => (
        <figure key={t.brand} className="flex flex-col rounded-card border border-border bg-white p-4 md:p-6">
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
  <Section id="faq" label="FAQ" title="Questions brands ask before they switch." tone="white">
    <div className="max-w-3xl divide-y divide-border border-y border-border">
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
