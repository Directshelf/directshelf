import {
  ArrowUpDown,
  Building2,
  IndianRupee,
  MapPinned,
  Network,
  Rocket,
  Store,
  TrendingUp,
  Workflow,
  Check,
  ClipboardList,
  Cpu,
  Droplet,
  Footprints,
  HeartPulse,
  KeyRound,
  PackageCheck,
  PackageOpen,
  Plus,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sofa,
  Sparkles,
  Tags,
  Users,
  Warehouse,
} from "lucide-react";
import {
  challenges,
  channels,
  growthPartner,
  scaleStats,
  cities,
  clients,
  certifications,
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
import StepsJourney from "./StepsJourney";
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

/** Old site's problem statement (Santosh, 2026-12-11) */
const challengeIcons = [Building2, Workflow, Store];

export const Challenges = () => (
  <Section id="challenges" label={challenges.label} title={challenges.title} tone="white">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
      {challenges.items.map((c, n) => {
        const Icon = challengeIcons[n];
        return (
          <div key={c.title} className="ds-lift h-full rounded-card border border-border bg-ds-grey p-4 md:p-6">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-ds-orange/10 text-ds-orange-deep ring-1 ring-ds-orange/25">
              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="text-xl font-bold leading-7 text-ds-ink">{c.title}</h3>
            <p className="mt-2 text-base leading-[26px] text-ds-slate">{c.body}</p>
          </div>
        );
      })}
    </div>
  </Section>
);

/** D2C and marketplaces lead (Santosh, 2026-12-11); B2B and the shared views follow */
export const Channels = () => {
  const featured = channels.items.filter((i) => channels.featured.includes(i.title));
  const rest = channels.items.filter((i) => !channels.featured.includes(i.title));
  return (
    <Section id="channels" label={channels.label} title={channels.title} intro={channels.intro} tone="white">
      <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2">
        {featured.map((i) => (
          <div
            key={i.title}
            className="ds-lift h-full rounded-card border border-ds-navy bg-ds-navy p-5 text-white md:p-7"
          >
            <p className="ds-label text-ds-orange">{i.title === "Marketplaces" ? "Marketplace orders" : "Direct to consumer"}</p>
            <h3 className="mt-2 text-2xl font-bold leading-8">{i.title}</h3>
            <p className="mt-2 text-base leading-[26px] text-white/80">{i.body}</p>
          </div>
        ))}
      </div>
      <div data-reveal="stagger" className="mt-4 grid gap-4 md:grid-cols-3">
        {rest.map((i) => (
          <Card key={i.title} title={i.title} body={i.body} className="bg-ds-grey" />
        ))}
      </div>
    </Section>
  );
};

/* Icons keyed by card title (content stays in site.ts) */
const serviceIcons = {
  "Warehousing models": Warehouse,
  "Pick, pack and ship": PackageCheck,
  "Inventory management": ClipboardList,
  "Value-added services": Tags,
  "Returns processing": PackageOpen,
  Technology: Cpu,
} as const;

const industryIcons = {
  Cosmetics: Sparkles,
  Fashion: Shirt,
  Footwear: Footprints,
  FMCG: ShoppingBasket,
  "Home & Living": Sofa,
  "Beauty & Care": Droplet,
  Electronics: Smartphone,
  "Health & Wellness": HeartPulse,
} as const;

const modelIcons = {
  "Shared warehousing": Users,
  "Dedicated space": KeyRound,
  "Managed & on-demand": ArrowUpDown,
} as const;

const growthIcons = [MapPinned, Network];

/** Old site's "Your Multi-City Growth Partner" (Santosh, 2026-12-11) */
export const GrowthPartner = () => (
  <Section id="growth-partner" label={growthPartner.label} title={growthPartner.title} intro={growthPartner.intro} tone="light">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2">
      {growthPartner.items.map((g, n) => (
        <Card key={g.title} title={g.title} body={g.body} icon={growthIcons[n]} />
      ))}
    </div>
  </Section>
);

/** "One partner from inbound to dispatch": straight under the hero, above the client logos (Venky, 2026-12-11) */
export const Services = () => (
  <Section id="services" title={services.title} tone="white">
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
          <Card
            key={i.title}
            title={i.title}
            body={i.body}
            icon={serviceIcons[i.title as keyof typeof serviceIcons]}
            className="bg-ds-grey"
          />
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

/** Old site's "Scale Faster, Grow Stronger" (Santosh, 2026-12-11) */
const statIcons = [TrendingUp, IndianRupee, Rocket];

export const ScaleStats = () => (
  <Section id="results" label={scaleStats.label} title={scaleStats.title} tone="white">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
      {scaleStats.items.map((st, n) => {
        const Icon = statIcons[n];
        return (
          <div key={st.label} className="ds-lift rounded-card border border-border bg-ds-grey p-5 md:p-7">
            <Icon className="h-6 w-6 text-ds-navy" strokeWidth={1.75} aria-hidden="true" />
            <p className="mt-4 font-mono text-5xl font-medium text-ds-navy">{st.value}</p>
            <h3 className="mt-2 text-xl font-bold leading-7 text-ds-ink">{st.label}</h3>
            <p className="mt-1 text-sm leading-5 text-ds-slate">{st.detail}</p>
          </div>
        );
      })}
    </div>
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
    <StepsJourney />
  </Section>
);

export const Models = () => (
  <Section id="warehousing-models" label={models.label} title={models.title} tone="white">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
      {models.items.map((i) => (
        <Card
          key={i.title}
          title={i.title}
          body={i.body}
          icon={modelIcons[i.title as keyof typeof modelIcons]}
          className="bg-ds-grey"
        />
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
          {industries.map((i) => {
            const Icon = industryIcons[i as keyof typeof industryIcons];
            return (
              <li
                key={i}
                className="group flex items-center gap-2.5 rounded-tag bg-ds-grey px-2.5 py-2 text-sm font-medium text-ds-ink transition-colors hover:bg-ds-navy/5"
              >
                {Icon && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-ds-navy ring-1 ring-border transition-colors group-hover:bg-ds-navy group-hover:text-white group-hover:ring-ds-navy">
                    <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                )}
                {i}
              </li>
            );
          })}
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

/** Old site's client testimonials, all six, word for word (Venky, 2026-12-11) */
export const Testimonials = () => (
  <Section id="clients" label="Client testimonials" title="Trusted by leading D2C brands across India." tone="light">
    <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t) => (
        <figure key={t.brand} className="ds-lift flex flex-col rounded-card border border-border bg-white p-4 md:p-6">
          <p className="font-mono text-sm font-medium uppercase text-ds-navy">{t.metric}</p>
          <blockquote className="mt-4 flex-1 text-base leading-[26px] text-ds-ink">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
            <img
              src={t.logo}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-lg object-contain mix-blend-multiply"
            />
            <span>
              <span className="block font-bold text-ds-ink">{t.person}</span>
              <span className="block text-sm leading-5 text-ds-slate">
                {t.role}, {t.brand}
              </span>
              <span className="block text-xs leading-4 text-ds-slate/80">{t.category}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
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

/*
 * Certification row (Venky, 2026-12-18), placed like Prozo's "Data Security & Compliance": after the FAQ,
 * before the contact form. Seals are drawn in code in our colours, so they match each other.
 * Renders nothing until site.ts lists a certificate we hold.
 */
const Seal = ({ name, kind }: { name: string; kind: string }) => {
  const [first, ...rest] = name.split(" ");
  const second = rest.join(" ");
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="mx-auto h-32 w-32">
      {/* Scalloped edge */}
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <circle key={i} cx={60 + Math.cos(a) * 52} cy={60 + Math.sin(a) * 52} r="7" fill="#14284B" />;
      })}
      <circle cx="60" cy="60" r="52" fill="#14284B" />
      <circle cx="60" cy="60" r="44" fill="#fff" />
      <circle cx="60" cy="60" r="40" fill="none" stroke="#14284B" strokeWidth="1" strokeDasharray="2 3" />
      {second && (
        <text x="60" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4A5670">
          {first}
        </text>
      )}
      <text x="60" y={second ? 68 : 62} textAnchor="middle" fontSize={(second || first).length > 5 ? 15 : 20} fontWeight="800" fill="#14284B">
        {second || first}
      </text>
      <rect x="24" y="77" width="72" height="15" rx="3" fill="#E8621A" />
      <text x="60" y="87.5" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="0.1em" fill="#0B1830" fontFamily="'IBM Plex Mono', monospace">
        {kind.toUpperCase()}
      </text>
    </svg>
  );
};

export const Certifications = () =>
  certifications.length === 0 ? null : (
    <Section id="compliance" label="Compliance" title="Data security and compliance" tone="light">
      <ul data-reveal="stagger" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
        {certifications.map((c) => (
          <li key={c.name} className="text-center">
            <Seal name={c.name} kind={c.kind} />
            <h3 className="mt-4 text-lg font-bold leading-7 text-ds-navy">{c.name}</h3>
            <p className="mx-auto mt-1 max-w-[220px] text-sm leading-6 text-ds-slate">{c.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
