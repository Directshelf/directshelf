import { Instagram, Linkedin } from "lucide-react";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";

const networks = [
  { key: "linkedin", label: "LinkedIn", Icon: Linkedin },
  { key: "instagram", label: "Instagram", Icon: Instagram },
] as const;

/** Icon links to DirectShelf's social pages. Renders only the networks with a URL in site.ts. */
const SocialLinks = ({ className }: { className?: string }) => {
  const items = networks.filter((n) => company.social[n.key]);
  if (items.length === 0) return null;
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {items.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={company.social[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`DirectShelf on ${label}`}
            title={label}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
