"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SITE } from "@/lib/site";
import { trackLead } from "@/lib/track";

type Status = "idle" | "sending" | "sent" | "error";

const CODES: [string, string][] = [
  ["+971", "UAE"], ["+966", "Saudi Arabia"], ["+968", "Oman"], ["+974", "Qatar"], ["+965", "Kuwait"], ["+973", "Bahrain"],
  ["+91", "India"], ["+92", "Pakistan"], ["+880", "Bangladesh"], ["+94", "Sri Lanka"], ["+977", "Nepal"], ["+63", "Philippines"],
  ["+20", "Egypt"], ["+962", "Jordan"], ["+961", "Lebanon"], ["+44", "UK"], ["+1", "USA / Canada"],
];

// Service and area names come from the server wrapper (ContactForm.tsx), so the full
// service catalogue in lib/data.ts is not shipped to the browser.
export function ContactFormClient({
  service,
  heading = "Request a plumber",
  services,
  areas,
}: {
  service?: string;
  heading?: string;
  services: string[];
  areas: string[];
}) {
  const path = usePathname();
  const [f, setF] = useState({ name: "", code: "+971", number: "", service: service ?? services[0], area: areas[0], details: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const field = "mt-1 w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm";
  const phone = `${f.code} ${f.number.replace(/[^\d\s-]/g, "").trim()}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.name, phone, service: f.service, area: f.area, details: f.details, website: f.website, source: `${SITE.url}${path}` }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      // Record a lead (GA4 + Google Ads) once the enquiry has been sent.
      trackLead("generate_lead", { form_name: "contact_form", service_name: f.service, page_path: path });
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-black/5 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-accent" size={44} />
        <h2 className="mt-3 text-xl font-bold text-ink">Request received</h2>
        <p className="mt-2 text-sm text-ink/70">Thank you, {f.name}. Our team will contact you shortly on {phone}. For an emergency, please call us now.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href={SITE.phoneHref} className="rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Call {SITE.phone}</a>
          <a href={SITE.whatsapp} className="inline-flex items-center gap-2 rounded-md border border-black/10 px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand"><WhatsAppIcon size={16} /> WhatsApp</a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      {...({ toolname: "request_plumber", tooldescription: "Request a plumber in Dubai. Fill in the details; the visitor reviews and presses Send Request to submit." } as Record<string, string>)}
      className="space-y-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-ink">{heading}</h2>
      <label className="block text-sm font-medium text-ink/80">Your name<input required maxLength={100} className={field} value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <div>
        <label htmlFor="cf-number" className="block text-sm font-medium text-ink/80">Phone / WhatsApp number</label>
        <div className="mt-1 flex gap-2">
          <select aria-label="Country code" className="w-[7.5rem] shrink-0 rounded-md border border-black/10 bg-white px-2 py-2.5 text-sm" value={f.code} onChange={set("code")}>
            {CODES.map(([c, n]) => <option key={n} value={c}>{c} {n}</option>)}
          </select>
          <input id="cf-number" required type="tel" inputMode="tel" minLength={6} maxLength={15} pattern="[0-9 \-]{6,15}" title="Enter your number without the country code" className="w-full min-w-0 rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm" value={f.number} onChange={set("number")} autoComplete="tel-national" placeholder="52 827 7836" />
        </div>
      </div>
      <label className="block text-sm font-medium text-ink/80">Service<select className={field} value={f.service} onChange={set("service")}>{services.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label className="block text-sm font-medium text-ink/80">Area<select className={field} value={f.area} onChange={set("area")}>{areas.map((a) => <option key={a}>{a}</option>)}</select></label>
      <label className="block text-sm font-medium text-ink/80">What’s the problem?<textarea rows={4} maxLength={2000} className={field} value={f.details} onChange={set("details")} /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} className="hidden" />
      {status === "error" && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button disabled={status === "sending"} className="flex w-full items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-70">
        {status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <><Send size={16} /> Send Request</>}
      </button>
    </form>
  );
}
