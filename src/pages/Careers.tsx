import { Briefcase, ChevronDown, Clock, Mail, MapPin } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { applyHref, careersEmail, roles, type Role } from "@/content/careers";
import { values } from "@/content/site";
import { Card } from "@/components/home/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/** One open role. Facts only appear when the JD states them; the full JD folds open inside the card. */
const RoleCard = ({ role }: { role: Role }) => {
  const facts = [
    { icon: Briefcase, text: role.team },
    role.location && { icon: MapPin, text: role.location },
    role.experience && { icon: Clock, text: role.experience },
  ].filter(Boolean) as { icon: typeof Briefcase; text: string }[];

  return (
    <article className="ds-lift flex h-full flex-col rounded-card border border-border bg-white p-5 md:p-6">
      <span className="inline-flex w-fit rounded-tag bg-ds-grey px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ds-navy">
        Hiring now
      </span>
      <h3 className="mt-4 text-2xl font-bold leading-8 text-ds-ink">{role.title}</h3>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ds-slate">
        {facts.map(({ icon: Icon, text }) => (
          <li key={text} className="inline-flex items-center gap-1.5">
            <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
      {role.summary && <p className="mt-4 text-base leading-[26px] text-ds-slate">{role.summary}</p>}

      {role.sections.length > 0 ? (
        <details className="group mt-4 rounded-lg border border-border bg-ds-grey/60">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-ds-navy">
            View full job description
            <ChevronDown
              className="h-4 w-4 transition-transform group-open:rotate-180"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>
          {/* Capped height with its own scroll, so opening one JD does not stretch the other cards */}
          <div className="max-h-80 overflow-y-auto px-4 pb-4">
            {role.sections.map((s) => (
              <section key={s.heading} className="mt-3">
                <h4 className="text-sm font-bold uppercase tracking-wide text-ds-ink">{s.heading}</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ds-slate marker:text-ds-navy">
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </details>
      ) : (
        <p className="mt-4 text-sm leading-6 text-ds-slate">
          Email us for the full job description, or send your CV and we will share it.
        </p>
      )}

      <div className="mt-auto pt-6">
        <a
          href={applyHref(role.title)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ds-navy px-5 py-3 font-semibold text-white transition-colors hover:bg-ds-deep sm:w-auto"
        >
          <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          Email your CV
        </a>
      </div>
    </article>
  );
};

const Careers = () => {
  useScrollReveal();
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[72px]">
        <section className="bg-ds-deep text-white">
          <div className="container py-14 md:py-20">
            <p className="ds-label text-white/70">Careers</p>
            <h1 className="mt-3 max-w-3xl text-[40px] font-extrabold leading-[46px] md:text-[56px] md:leading-[60px]">
              Build the supply chains behind India's omni-channel brands.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              We run warehousing and fulfilment for omni-channel brands across 7 cities. We are hiring for{" "}
              {roles.length} roles.
            </p>
            <a
              href="#open-roles"
              className="mt-8 inline-flex rounded-lg bg-ds-orange px-6 py-3.5 font-bold text-ds-deep transition-colors hover:bg-[#F07A3A]"
            >
              See open roles
            </a>
          </div>
        </section>

        <section id="open-roles" className="bg-ds-grey py-16 md:py-24">
          <div className="container">
            <div data-reveal className="mb-10 max-w-3xl">
              <p className="ds-label mb-3 text-ds-slate">Open roles</p>
              <h2 className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
                {roles.length} open {roles.length === 1 ? "role" : "roles"}
              </h2>
              <p className="mt-4 text-base leading-[26px] text-ds-slate">
                To apply, email your CV to{" "}
                <a href={`mailto:${careersEmail}`} className="font-semibold text-ds-navy underline">
                  {careersEmail}
                </a>{" "}
                with the role in the subject line. The button on each card does this for you.
              </p>
            </div>
            <div data-reveal="stagger" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {roles.map((r) => (
                <RoleCard key={r.slug} role={r} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="container">
            <div data-reveal className="mb-10 max-w-3xl">
              <p className="ds-label mb-3 text-ds-slate">How we work</p>
              <h2 className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
                What working at DirectShelf looks like.
              </h2>
            </div>
            <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <Card key={v.title} title={v.title} body={v.body} className="bg-ds-grey" />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;
