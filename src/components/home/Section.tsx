import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  label?: string;
  title: string;
  intro?: string;
  tone?: "light" | "white" | "dark";
  align?: "left" | "center";
  className?: string;
  children: React.ReactNode;
};

const tones = {
  light: "bg-ds-grey text-ds-ink",
  white: "bg-white text-ds-ink",
  dark: "bg-ds-navy text-white",
};

/** Section shell: Plex Mono label, H2 (Bold 28/34 mobile, 40/46 desktop), optional intro. */
export const Section = ({ id, label, title, intro, tone = "light", align = "left", className, children }: SectionProps) => (
  <section id={id} className={cn("py-16 md:py-24", tones[tone], className)}>
    <div className="container">
      <div data-reveal className={cn("mb-10 max-w-3xl md:mb-14", align === "center" && "mx-auto text-center")}>
        {label && (
          <p className={cn("ds-label mb-3", tone === "dark" ? "text-white/70" : "text-ds-slate")}>{label}</p>
        )}
        <h2 className="text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">{title}</h2>
        {intro && (
          <p className={cn("mt-4 text-base leading-[26px]", tone === "dark" ? "text-white/80" : "text-ds-slate")}>
            {intro}
          </p>
        )}
      </div>
      {children}
    </div>
  </section>
);

type IconType = LucideIcon;

export const Card = ({
  title,
  body,
  className,
  icon: Icon,
}: {
  title: string;
  body: string;
  className?: string;
  icon?: IconType;
}) => (
  <div className={cn("ds-lift group h-full rounded-card border border-border bg-white p-4 md:p-6", className)}>
    {Icon && (
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-ds-navy ring-1 ring-border transition-colors duration-200 group-hover:bg-ds-navy group-hover:text-white group-hover:ring-ds-navy">
        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
      </span>
    )}
    <h3 className="text-xl font-bold leading-7 text-ds-ink">{title}</h3>
    <p className="mt-2 text-base leading-[26px] text-ds-slate">{body}</p>
  </div>
);
