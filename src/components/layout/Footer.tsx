import { company, cities } from "@/content/site";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ds-deep text-white/80">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2">
          <img
            src="/brand/directshelf-logo-reversed.svg"
            alt="DirectShelf"
            width={245}
            height={45}
            className="h-[45px] w-auto"
            loading="lazy"
          />
          <p className="max-w-sm text-sm leading-6">{company.tagline}</p>
          <p className="ds-label text-white/60">Live in {cities.join(" · ")}</p>
        </div>

        <div className="space-y-3 text-sm">
          <h2 className="ds-label text-white">Contact</h2>
          <address className="space-y-2 not-italic leading-6">
            <p>
              {company.address.street}
              <br />
              {company.address.city}, {company.address.region}
            </p>
            <p>
              <a href={company.phoneHref} className="font-mono hover:text-white">
                {company.phone}
              </a>
            </p>
            <p>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </p>
            <p>
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </p>
          </address>
        </div>

        <div className="space-y-3 text-sm">
          <h2 className="ds-label text-white">More from DirectShelf</h2>
          <ul className="space-y-2">
            <li>
              <a href="/office-setup" className="hover:text-white">
                Office setup and workspace infrastructure
              </a>
            </li>
            <li>
              <a href={company.zippstorUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                ZippStor: retail as a service
              </a>
            </li>
            <li>
              <a href={company.trackOrderUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Track an order
              </a>
            </li>
            <li>
              <a href={company.insightsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Insights
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container py-5 text-xs text-white/60">© {year} DirectShelf. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
