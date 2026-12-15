import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const NotFound = () => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="flex flex-1 items-center pt-[72px]">
      <div className="container py-24">
        <p className="ds-label text-ds-slate">404</p>
        <h1 className="mt-3 text-[40px] font-bold leading-[46px]">This page does not exist.</h1>
        <p className="mt-4 max-w-xl text-base leading-[26px] text-ds-slate">
          The link may be old or mistyped. Everything about our warehousing and fulfilment is on the homepage.
        </p>
        <a
          href="/"
          className="mt-8 inline-block rounded-lg bg-ds-navy px-6 py-3.5 font-semibold text-white hover:bg-ds-deep"
        >
          Go to the homepage
        </a>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;
