import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Briefcase, Clock, MapPin } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NotFound from "./NotFound";
import { careersEmail, openRoles } from "@/content/careers";

const typeLabel = { FULL_TIME: "Full-time", PART_TIME: "Part-time", CONTRACTOR: "Contract", INTERN: "Internship" };

/** One job description. Apply opens the role's Google Form in a new tab. Draft or unknown slugs show the 404. */
const RolePage = () => {
  const { slug } = useParams();
  const role = openRoles.find((r) => r.slug === slug);
  if (!role) return <NotFound />;

  const facts = [
    { icon: Briefcase, text: role.team },
    { icon: MapPin, text: role.location },
    { icon: Clock, text: `${typeLabel[role.employmentType]}${role.experience ? ` · ${role.experience}` : ""}` },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[72px]">
        <section className="bg-ds-deep text-white">
          <div className="container py-12 md:py-16">
            <a href="/careers" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              All roles
            </a>
            <h1 className="mt-5 text-[36px] font-extrabold leading-[42px] md:text-[48px] md:leading-[54px]">{role.title}</h1>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-white/80">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
            <a
              href={role.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-ds-orange px-6 py-3.5 font-bold text-ds-deep transition-colors hover:bg-[#F07A3A]"
            >
              Apply for this role
              <ArrowUpRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </section>

        <article className="container py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="text-lg leading-8 text-ds-ink">{role.summary}</p>
            {role.sections.map((s) => (
              <section key={s.heading} className="mt-10">
                <h2 className="text-xl font-bold leading-7 text-ds-ink md:text-2xl md:leading-8">{s.heading}</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-7 text-ds-slate marker:text-ds-navy">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>
            ))}
            <div className="mt-12 rounded-card border border-border bg-ds-grey p-5 md:p-6">
              <h2 className="text-lg font-bold text-ds-ink">Ready to apply?</h2>
              <p className="mt-2 text-base leading-[26px] text-ds-slate">
                The application takes a few minutes. Questions about the role? Write to{" "}
                <a href={`mailto:${careersEmail}`} className="font-semibold text-ds-navy underline">
                  {careersEmail}
                </a>
                .
              </p>
              <a
                href={role.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-ds-navy px-6 py-3 font-semibold text-white hover:bg-ds-deep"
              >
                Apply for this role
                <ArrowUpRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default RolePage;
