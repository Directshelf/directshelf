import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { company } from "@/content/site";
import { LeadForm } from "./Contact";

const SEEN = "ds-lead-popup"; // sessionStorage: shown once per visit

const seen = () => {
  try {
    return sessionStorage.getItem(SEEN) === "1";
  } catch {
    return false;
  }
};
const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN, "1");
  } catch {
    /* private mode: the popup may show again next visit, which is fine */
  }
};

/**
 * The enquiry form as a popup, once per visit, when the visitor scrolls past the hero (Venky, 2026-12-11).
 * Skipped if the contact section is already on screen. Native <dialog>: Esc, focus trap and backdrop for free.
 */
const LeadPopup = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (seen()) return;
    // Arrived on a link to a section (e.g. /#contact): the visitor knows where they are going, so no popup.
    if (window.location.hash) return;
    // A click on an in-page link pauses the trigger for that jump, so the popup never cuts it off.
    let jumpingUntil = 0;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']");
      if (a) jumpingUntil = Date.now() + 2000;
    };
    document.addEventListener("click", onClick, true);
    const hero = document.getElementById("hero");
    const contact = document.getElementById("contact");
    if (!hero) return () => document.removeEventListener("click", onClick, true);
    const io = new IntersectionObserver(([e]) => {
      const pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      if (!pastHero || seen() || Date.now() < jumpingUntil) return;
      const r = contact?.getBoundingClientRect();
      if (r && r.top < window.innerHeight && r.bottom > 0) return; // already looking at the form
      markSeen();
      io.disconnect();
      setOpen(true);
    }, { rootMargin: "-80px 0px 0px 0px" }); // the sticky header (72px) hides the hero's last strip
    io.observe(hero);
    return () => {
      io.disconnect();
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  const close = () => {
    dialog.current?.close();
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="lead-popup-title"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dialog.current && close()} // click on the backdrop
      className="ds-pop w-[min(600px,calc(100%-32px))] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-card bg-ds-grey p-0 text-ds-ink shadow-[0_40px_90px_-30px_rgba(11,24,48,0.8)] backdrop:bg-ds-deep/70"
    >
      {open && (
        <div className="relative p-5 md:p-7">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-ds-slate transition-colors hover:bg-white hover:text-ds-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-navy"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <p className="ds-label text-ds-slate">Talk to our sales team</p>
          <h2 id="lead-popup-title" className="mt-2 pr-10 text-2xl font-bold leading-8 md:text-[28px] md:leading-[34px]">
            Tell us about your SKUs.
          </h2>
          <p className="mt-2 text-base leading-[26px] text-ds-slate">
            Share your channels and monthly orders. We will call you back with the warehousing model and city that fit.
            Or call <a href={company.phoneHref} className="font-mono font-medium text-ds-navy hover:underline">{company.phone}</a>.
          </p>
          <div className="mt-5">
            <LeadForm idPrefix="p" />
          </div>
        </div>
      )}
    </dialog>
  );
};

export default LeadPopup;
