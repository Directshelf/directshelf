import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { legal, type LegalDoc } from "@/content/legal";

/** Long-form legal page: readable measure, numbered sections, last-updated date. */
const LegalPage = ({ doc }: { doc: LegalDoc }) => (
  <div className="min-h-screen">
    <Header />
    <main className="pt-[72px]">
      <section className="bg-ds-deep text-white">
        <div className="container py-14 md:py-20">
          <p className="ds-label text-white/70">Legal</p>
          <h1 className="mt-3 text-[40px] font-extrabold leading-[46px] md:text-[48px] md:leading-[54px]">{doc.title}</h1>
          <p className="mt-4 font-mono text-sm text-white/70">Last updated: {legal.lastUpdated}</p>
        </div>
      </section>
      <article className="container py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-lg leading-8 text-ds-ink">{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-xl font-bold leading-7 text-ds-ink md:text-2xl md:leading-8">{s.heading}</h2>
              {s.body.map((b, i) =>
                typeof b === "string" ? (
                  <p key={i} className="mt-3 text-base leading-7 text-ds-slate">
                    {b}
                  </p>
                ) : (
                  <ul key={i} className="mt-3 list-disc space-y-2 pl-6 text-base leading-7 text-ds-slate marker:text-ds-navy">
                    {b.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </div>
      </article>
    </main>
    <Footer />
  </div>
);

export default LegalPage;
