import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/content/site";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";

/*
 * Where an enquiry goes (2026-12-05):
 * 1. LEAD_RELAY: our Apps Script web app ("Direct Shelf outreach", support@). It creates the lead in Superfone
 *    (source "Website") and copies it to the Google Form below. The Superfone webhook URL never reaches the browser.
 *    It replies with JSON, so the visitor only sees "sent" when the lead really landed.
 * 2. If the relay cannot be reached at all (network error), the browser posts straight to the Google Form as a
 *    last resort. If the relay answered but the reply is unreadable, the lead most likely landed, so no second
 *    copy is sent (no duplicates). Bot submissions (honeypot filled) never take the fallback.
 * Source: repo/d2c-radar/apps-script/website-lead.gs
 */
const LEAD_RELAY =
  "https://script.google.com/macros/s/AKfycby-6820sNpqNDzwz0OM-7DUx-jGD0P6I8pWTGo3oKNY_UClUr_cKoSkncelqWbT5NiV/exec?form=website";
// The Google Form requires Message; a blank one would be rejected, so send this instead.
const NO_MESSAGE = "No message added (website form)";
const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf9afhu1l1Z91Nil-3TEDQFDQhG63Rh_vUIv1H-rsrD1WpEpw/formResponse";
const ENTRY = {
  name: "entry.1083461693",
  company: "entry.1920260266",
  email: "entry.1346518617",
  mobile: "entry.1515156476",
  message: "entry.109417011",
} as const;

type Field = keyof typeof ENTRY;
const empty: Record<Field, string> = { name: "", company: "", email: "", mobile: "", message: "" };

/** Last resort when the relay is unreachable: post to the Google Form directly (no-cors, result unknown). */
const postToGoogleForm = async (v: Record<Field, string>) => {
  const body = new URLSearchParams();
  (Object.keys(ENTRY) as Field[]).forEach((k) => body.append(ENTRY[k], v[k].trim() || (k === "message" ? NO_MESSAGE : "")));
  await fetch(FORM_URL, { method: "POST", mode: "no-cors", body });
};

const validate = (v: Record<Field, string>) => {
  const e: Partial<Record<Field, string>> = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.company.trim()) e.company = "Enter your company name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!/^\+?[0-9]{10,15}$/.test(v.mobile.replace(/[\s-]/g, ""))) e.mobile = "Enter a 10-digit mobile number.";
  return e;
};

const inputClass =
  "w-full rounded-lg border border-input bg-white px-3.5 py-3 text-base text-ds-ink placeholder:text-ds-slate/70 focus:border-ds-navy focus:outline-none focus:ring-2 focus:ring-ds-navy/20";

/** The enquiry form. Used in the contact section and in the popup (idPrefix keeps field ids unique). */
export const LeadForm = ({ idPrefix = "f", onSent }: { idPrefix?: string; onSent?: () => void }) => {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [hp, setHp] = useState(""); // honeypot: hidden from people, bots fill it

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    const body = new URLSearchParams();
    (Object.keys(empty) as Field[]).forEach((k) => body.append(k, values[k].trim()));
    body.append("hp", hp);
    let ok = false;
    let res: Response | null = null;
    try {
      // A form-encoded POST is a "simple" request: no preflight, and Apps Script's JSON reply is readable.
      res = await fetch(LEAD_RELAY, { method: "POST", body });
    } catch {
      res = null; // relay unreachable (network, blocked script.google.com)
    }
    if (res) {
      try {
        const data = await res.json();
        ok = data.ok === true;
      } catch {
        ok = res.ok; // the relay answered but the reply was unreadable: do not send a second copy
      }
    } else if (hp) {
      ok = true; // bot: show "sent", send nothing
    } else {
      // Last resort: the Google Form. Its reply is opaque (no-cors), so this cannot confirm delivery.
      try {
        await postToGoogleForm(values);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setValues(empty);
      setStatus("sent");
      onSent?.();
    } else {
      setStatus("error");
    }
  };

  const field = (name: Field, label: string, type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`${idPrefix}-${name}`} className="mb-1.5 block text-sm font-medium text-ds-ink">
        {label}
      </label>
      <input
        id={`${idPrefix}-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={onChange}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${idPrefix}-e-${name}` : undefined}
        className={inputClass}
      />
      {errors[name] && (
        <p id={`${idPrefix}-e-${name}`} className="mt-1 text-sm text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  // method="post": if the script has not loaded, the browser must never put the visitor's details in the URL
  return (
    <form method="post" onSubmit={onSubmit} noValidate className="relative space-y-5 rounded-card bg-white p-5 text-ds-ink md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", "text", "name")}
        {field("company", "Company", "text", "organization")}
        {field("email", "Work email", "email", "email")}
        {field("mobile", "Mobile", "tel", "tel")}
      </div>
      <div>
        <label htmlFor={`${idPrefix}-message`} className="mb-1.5 block text-sm font-medium">
          Channels, SKUs and monthly orders <span className="font-normal text-ds-slate">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          value={values.message}
          onChange={onChange}
          className={inputClass}
        />
      </div>
      {/* Honeypot: off-screen and skipped by keyboard and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${idPrefix}-hp`}>Leave this empty</label>
        <input id={`${idPrefix}-hp`} name="hp" type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-ds-navy px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-ds-deep disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send to the sales team"}
      </button>
      <p role="status" aria-live="polite" className="text-sm">
        {status === "sent" && "Thanks. Our sales team will call you on the number you shared."}
        {status === "error" && (
          <span className="text-destructive">
            That did not go through. Call or WhatsApp us on {company.phone}, or email {company.email}.
          </span>
        )}
      </p>
    </form>
  );
};

// Service pages pass their own heading and line; the homepage uses the defaults
const Contact = ({
  title = "Talk to our sales team about your SKUs.",
  body = "Tell us your channels, SKU count and monthly order volume. We will come back with the warehousing model and city that fit.",
}: {
  title?: string;
  body?: string;
}) => (
  <section id="contact" className="bg-ds-navy py-16 text-white md:py-24">
    <div data-reveal="stagger" className="container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <div>
        <p className="ds-label text-white/70">Contact</p>
        <h2 className="mt-3 text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
          {title}
        </h2>
        <p className="mt-4 text-base leading-[26px] text-white/80">{body}</p>
        <ul className="mt-8 space-y-4 text-base">
          <li className="flex gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <a href={company.phoneHref} className="font-mono hover:underline">
              {company.phone}
            </a>
          </li>
          <li className="flex gap-3">
            <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:underline">
              WhatsApp us on <span className="font-mono">{company.phone}</span>
            </a>
          </li>
          <li className="flex gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <a href={`mailto:${company.email}`} className="hover:underline">
              {company.email}
            </a>
          </li>
          <li className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {company.address.street}, {company.address.city} {company.address.postalCode}
            </span>
          </li>
        </ul>
      </div>

      <LeadForm />
    </div>
  </section>
);

export default Contact;
