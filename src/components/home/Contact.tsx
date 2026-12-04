import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/content/site";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";
import SocialLinks from "@/components/layout/SocialLinks";

// Leads still go to the existing Google Form (same entry IDs as before).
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

const Contact = () => {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    const body = new URLSearchParams();
    (Object.keys(ENTRY) as Field[]).forEach((k) => body.append(ENTRY[k], values[k].trim()));
    try {
      // Google Forms has no CORS; no-cors posts the entry but hides the response.
      await fetch(FORM_URL, { method: "POST", mode: "no-cors", body });
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const field = (name: Field, label: string, type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-medium text-ds-ink">
        {label}
      </label>
      <input
        id={`f-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={onChange}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `e-${name}` : undefined}
        className={inputClass}
      />
      {errors[name] && (
        <p id={`e-${name}`} className="mt-1 text-sm text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section id="contact" className="bg-ds-navy py-16 text-white md:py-24">
      <div data-reveal="stagger" className="container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div>
          <p className="ds-label text-white/70">Contact</p>
          <h2 className="mt-3 text-[28px] font-bold leading-[34px] md:text-[40px] md:leading-[46px]">
            Talk to our ops team about your SKUs.
          </h2>
          <p className="mt-4 text-base leading-[26px] text-white/80">
            Tell us your channels, SKU count and monthly order volume. We will come back with the warehousing model and
            city that fit.
          </p>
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
                {company.address.street}, {company.address.city}
              </span>
            </li>
          </ul>
          <SocialLinks className="mt-8" />
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-card bg-white p-5 text-ds-ink md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("name", "Name", "text", "name")}
            {field("company", "Company", "text", "organization")}
            {field("email", "Work email", "email", "email")}
            {field("mobile", "Mobile", "tel", "tel")}
          </div>
          <div>
            <label htmlFor="f-message" className="mb-1.5 block text-sm font-medium">
              Channels, SKUs and monthly orders <span className="font-normal text-ds-slate">(optional)</span>
            </label>
            <textarea
              id="f-message"
              name="message"
              rows={4}
              value={values.message}
              onChange={onChange}
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-lg bg-ds-navy px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-ds-deep disabled:opacity-60 sm:w-auto"
          >
            {status === "sending" ? "Sending..." : "Send to the ops team"}
          </button>
          <p role="status" aria-live="polite" className="text-sm">
            {status === "sent" && "Thanks. Our ops team will call you on the number you shared."}
            {status === "error" && (
              <span className="text-destructive">
                That did not go through. Call us on {company.phone} or email {company.email}.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
