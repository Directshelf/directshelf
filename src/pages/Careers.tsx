import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { careersEmail, openRoles } from "@/content/careers";
import { values } from "@/content/site";
import { Card } from "@/components/home/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const typeLabel = { FULL_TIME: "Full-time", PART_TIME: "Part-time", CONTRACTOR: "Contract", INTERN: "Internship" };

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
              We run warehousing and fulfilment for omni-channel brands across 7 cities. Join the team that keeps their
              orders moving.
            </p>
          </div>
        </section>

        <section id="open-roles" className="bg-white py-16 md:py-24">
          <div className="container">
            <div data-reveal className="mb-10 max-w-3xl">
              <p className="ds-label mb-3 text-ds-slate">Open roles</p>
              <h2 className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
                {openRoles.length ? `${openRoles.length} open ${openRoles.length === 1 ? "role" : "roles"}` : "No open roles right now"}
              </h2>
            </div>
            {openRoles.length ? (
              <ul data-reveal="stagger" className="grid gap-4">
                {openRoles.map((r) => (
                  <li key={r.slug}>
                    <a
                      href={`/careers/${r.slug}`}
                      className="ds-lift group flex flex-col gap-4 rounded-card border border-border bg-ds-grey p-5 md:flex-row md:items-center md:justify-between md:p-6"
                    >
                      <span>
                        <span className="block text-xl font-bold leading-7 text-ds-ink">{r.title}</span>
                        <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ds-slate">
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            {r.team} · {typeLabel[r.employmentType]}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            {r.location}
                          </span>
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-2 font-semibold text-ds-navy">
                        View role
                        <ArrowRight
                          className="h-5 w-5 transition-transform group-hover:translate-x-1"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p data-reveal className="max-w-2xl text-base leading-[26px] text-ds-slate">
                We are not hiring for a listed role at the moment. If you want to work in warehousing, fulfilment or
                sales with us, send your resume to{" "}
                <a href={`mailto:${careersEmail}`} className="font-semibold text-ds-navy underline">
                  {careersEmail}
                </a>
                .
              </p>
            )}
          </div>
        </section>

        <section className="bg-ds-grey py-16 md:py-24">
          <div className="container">
            <div data-reveal className="mb-10 max-w-3xl">
              <p className="ds-label mb-3 text-ds-slate">How we work</p>
              <h2 className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
                What working at DirectShelf looks like.
              </h2>
            </div>
            <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <Card key={v.title} title={v.title} body={v.body} />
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
