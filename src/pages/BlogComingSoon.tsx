import { ArrowRight, Newspaper } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

/*
 * Blog placeholder (Venky, 2026-12-05: "pause the blog section, mention it as coming soon").
 * noindex in routeMeta and left out of the sitemap until real posts exist.
 * The Sheet + Google Docs pipeline is drafted in repo/d2c-radar/apps-script/blog-feed.gs (not deployed).
 */
const BlogComingSoon = () => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="flex flex-1 items-center bg-ds-deep pt-[72px] text-white">
      <div className="container py-24 md:py-32">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15">
          <Newspaper className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <p className="ds-label mt-6 text-white/70">Blog</p>
        <h1 className="mt-3 max-w-2xl text-[40px] font-extrabold leading-[46px] md:text-[56px] md:leading-[60px]">
          Coming soon.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
          Practical notes on warehousing, fulfilment and running omni-channel operations, from the team that does it
          every day.
        </p>
        <a
          href="/#contact"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-ds-orange px-6 py-3.5 font-bold text-ds-deep transition-colors hover:bg-[#F07A3A]"
        >
          Talk to our sales team meanwhile
          <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </main>
    <Footer />
  </div>
);

export default BlogComingSoon;
