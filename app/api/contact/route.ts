import { SITE } from "@/lib/site";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const name = oneLine(str(body.name, 100));
  const phone = oneLine(str(body.phone, 40));
  const source = oneLine(str(body.source, 200));
  const service = oneLine(str(body.service, 120));
  const area = oneLine(str(body.area, 120));
  const details = str(body.details, 2000);

  if (!name) return Response.json({ error: "Please enter your name." }, { status: 400 });
  // Phone must include a country code, e.g. "+971 52 440 9422".
  const digits = phone.replace(/\D/g, "");
  if (!/^\+/.test(phone) || digits.length < 8 || digits.length > 15) {
    return Response.json({ error: "Please enter a valid phone number with country code." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Resend env vars missing (RESEND_API_KEY / RESEND_FROM_EMAIL)");
    return Response.json({ error: "Email is not configured." }, { status: 500 });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone / WhatsApp", phone],
    ["Service", service || "—"],
    ["Area", area || "—"],
    ["Problem details", details || "—"],
    ["Sent from page", source || "—"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#0b4d43;margin:0 0 4px">New enquiry from ${esc(SITE.name)}</h2>
<p style="color:#555;margin:0 0 16px">Submitted through the website contact form.</p>
<table style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="padding:8px;border:1px solid #e5e5e5;background:#f6f6f2;width:160px"><b>${k}</b></td><td style="padding:8px;border:1px solid #e5e5e5;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="margin-top:16px"><a href="tel:${esc(phone.replace(/[^+\d]/g, ""))}">Call the customer</a></p>
<p style="color:#888;font-size:12px">This email is from ${esc(SITE.name)} (operated by ${esc(SITE.operator)}).</p></div>`;
  const text = `New enquiry from ${SITE.name}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [SITE.notifyEmail],
      subject: `Rapid Plumbers Dubai: new enquiry from ${name}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return Response.json({ error: "We couldn’t send your request. Please call or WhatsApp us." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
