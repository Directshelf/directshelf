import { useEffect } from "react";
import { ArrowRight, Check, ChevronRight, Phone, Plus } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/home/Contact";
import OpsFlow from "@/components/home/OpsFlow";
import { Card, Section } from "@/components/home/Section";
import { company, proof, steps as deckSteps, testimonials } from "@/content/site";
import { included, pageByPath, type LinkCard, type ServicePage as Page } from "@/content/pages";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/*
 * One template for every service page (2026-12-12). Order follows Prozo's service pages, the content is ours:
 * hero, what it is (+ who it suits), why, linked cards, anchored sections, included-in-every-model,
 * how it works, FAQs, related pages, contact form. Content lives in src/content/pages.ts.
 */

const LinkCards = ({ items }: { items: LinkCard[] }) => (
  <div data-reveal="stagger" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((c) => (
      <a
        key={c.href}
        href={c.href}
        className="ds-lift group flex h-full flex-col rounded-card border border-border bg-white p-5 md:p-6"
      >
        <h3 className="text-xl font-bold leading-7 text-ds-ink">{c.title}</h3>
        <p className="mt-2 text-base leading-[26px] text-ds-slate">{c.body}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-ds-navy">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
        </span>
      </a>
    ))}
  </div>
);

const Hero = ({ page }: { page: Page }) => (
  <section className="relative isolate overflow-hidden bg-ds-deep text-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-ds-navy opacity-80 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </div>
    <div className="container grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
      <div>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            <li>
              <a href="/" className="hover:text-white hover:underline">
                Home
              </a>
            </li>
            {page.parent && (
              <li className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <a href={page.parent.href} className="hover:text-white hover:underline">
                  {page.parent.name}
                </a>
              </li>
            )}
            <li className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="text-white">
                {page.name}
              </span>
            </li>
          </ol>
        </nav>
        <p className="ds-label mb-4 mt-8 text-white/70">{page.eyebrow}</p>
        <h1 className="text-[36px] font-extrabold leading-[42px] md:text-[48px] md:leading-[54px]">{page.h1}</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">{page.lede}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-ds-orange px-6 py-3.5 text-base font-bold text-ds-deep transition-colors hover:bg-[#F07A3A]"
          >
            Talk to our sales team
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
          </a>
          <a
            href={company.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono">{company.phone}</span>
          </a>
        </div>
      </div>
      <figure className="overflow-hidden rounded-card border border-white/10 bg-ds-navy/40">
        {page.visual === "opsflow" ? (
          <OpsFlow className="aspect-[3/4] sm:aspect-[16/10] lg:aspect-[1/1]" />
        ) : page.visual === "video" ? (
          // Not autoplayed (it has a voice-over) and not preloaded: only the poster loads with the page
          <video
            controls
            playsInline
            preload="none"
            poster={deckSteps.video.poster}
            width={1440}
            height={1080}
            aria-label={deckSteps.video.label}
            className="aspect-[4/3] h-auto w-full bg-ds-navy"
          >
            <source src={deckSteps.video.src} type="video/mp4" />
          </video>
        ) : (
          <img
            src={page.visual.src}
            width={page.visual.width}
            height={page.visual.height}
            alt=""
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover lg:aspect-[1/1]"
          />
        )}
        <figcaption className="grid grid-cols-3 gap-4 border-t border-white/10 p-5">
          {proof.map((p) => (
            <div key={p.label}>
              <p className="font-mono text-2xl font-medium">{p.value}</p>
              <p className="mt-1 text-xs leading-4 text-white/70">{p.label}</p>
            </div>
          ))}
        </figcaption>
      </figure>
    </div>
  </section>
);

const ServicePage = ({ path }: { path: string }) => {
  useScrollReveal();
  // Menu items link to sections (/platform/wms#picking). The browser's own jump can land before images and the
  // animation take their height, so scroll to the section once more after the page has rendered.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" }), 150);
    return () => window.clearTimeout(t);
  }, [path]);
  const page = pageByPath(path);
  if (!page) return null;
  const related = page.related.map(pageByPath).filter(Boolean) as Page[];
  const quote = page.quote ? testimonials.find((t) => t.brand === page.quote) : undefined;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[72px]">
        <Hero page={page} />

        <Section title={page.whatTitle} tone="white">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div data-reveal className="space-y-4 text-lg leading-8 text-ds-slate">
              {page.what.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {page.fit && (
              <div data-reveal className="rounded-card border border-border bg-ds-grey p-6">
                <h3 className="text-lg font-bold text-ds-ink">Suits brands that</h3>
                <ul className="mt-4 space-y-3">
                  {page.fit.map((f) => (
                    <li key={f} className="flex gap-3 text-base leading-[26px] text-ds-slate">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-ds-orange" strokeWidth={2.5} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>

        <Section title={page.pointsTitle}>
          <div data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
            {page.points.map((p) => (
              <Card key={p.title} title={p.title} body={p.body} />
            ))}
          </div>
        </Section>

        {page.cards && (
          <Section title={page.cards.title} tone="white">
            <LinkCards items={page.cards.items} />
          </Section>
        )}

        {page.sections && (
          <Section title={page.sections.title} tone="white">
            <div className="divide-y divide-border border-y border-border">
              {page.sections.items.map((s, i) => (
                <div key={s.id} id={s.id} data-reveal className="grid scroll-mt-24 gap-2 py-6 md:grid-cols-[80px_1fr_1.4fr] md:gap-8">
                  <span className="font-mono text-sm text-ds-orange">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-xl font-bold leading-7 text-ds-ink">{s.title}</h3>
                  <p className="text-base leading-[26px] text-ds-slate">{s.body}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {page.included && (
          <Section title={page.included}>
            <LinkCards items={included.items} />
          </Section>
        )}

        {page.steps && page.stepsTitle && (
          <Section title={page.stepsTitle} tone={page.included ? "white" : "light"}>
            <ol data-reveal="stagger" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((s, i) => (
                <li key={s.title} className="rounded-card border border-border bg-white p-5 md:p-6">
                  <span className="font-mono text-sm text-ds-orange">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-xl font-bold leading-7 text-ds-ink">{s.title}</h3>
                  <p className="mt-2 text-base leading-[26px] text-ds-slate">{s.body}</p>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {quote && (
          <section className="bg-ds-navy py-16 text-white md:py-20">
            <figure data-reveal className="container max-w-4xl">
              <p className="ds-label text-white/70">
                {quote.brand} · {quote.metric}
              </p>
              <blockquote className="mt-4 text-xl leading-9 md:text-2xl md:leading-10">"{quote.quote}"</blockquote>
              <figcaption className="mt-6 text-sm text-white/80">
                <span className="font-semibold text-white">{quote.person}</span>, {quote.role}, {quote.brand}
              </figcaption>
            </figure>
          </section>
        )}

        <Section title="Questions brands ask" tone="light" align="center">
          <div data-reveal className="mx-auto max-w-3xl divide-y divide-border border-y border-border">
            {page.faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold leading-7 text-ds-ink">
                  <h3>{f.q}</h3>
                  <Plus className="mt-1 h-5 w-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} aria-hidden="true" />
                </summary>
                <p className="mt-3 text-base leading-[26px] text-ds-slate">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section title="Related" tone="white">
          <div data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <a key={r.path} href={r.path} className="ds-lift group flex h-full flex-col rounded-card border border-border bg-ds-grey p-5 md:p-6">
                <p className="ds-label text-ds-slate">{r.eyebrow}</p>
                <h3 className="mt-2 text-xl font-bold leading-7 text-ds-ink">{r.h1}</h3>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-ds-navy">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </Section>

        <Contact title={page.cta.title} body={page.cta.body} />
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
