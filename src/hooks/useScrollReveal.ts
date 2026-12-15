import { useEffect } from "react";

/*
 * Scroll reveal without a library.
 * - Prerendered HTML is fully visible; nothing is hidden for crawlers or no-JS visitors.
 * - On mount, items already on screen are marked visible first, then the `ds-motion` class
 *   switches on, so only below-the-fold items fade up as they enter. No flash.
 * - `data-reveal` reveals one element; `data-reveal="stagger"` reveals its children in turn.
 * - Skipped entirely when the visitor prefers reduced motion.
 */
export const useScrollReveal = () => {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.dataset.reveal === "stagger") {
        Array.from(el.children).forEach((child, i) => {
          const c = child as HTMLElement;
          c.style.setProperty("--ds-i", String(Math.min(i, 8)));
          c.classList.add("ds-reveal");
          targets.push(c);
        });
      } else {
        el.classList.add("ds-reveal");
        targets.push(el);
      }
    });

    const vh = window.innerHeight;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.95) el.classList.add("is-in");
    });
    root.classList.add("ds-motion");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    targets.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      root.classList.remove("ds-motion");
    };
  }, []);
};
