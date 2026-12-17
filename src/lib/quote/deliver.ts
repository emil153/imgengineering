import { OFFER_OPTIONS, PROPERTY_OPTIONS_B2B, PROPERTY_OPTIONS_B2C, SERVICE_OPTIONS, labelOf, type QuoteData } from "./schema";
import { formName } from "./forms";
import nodemailer, { type Transporter } from "nodemailer";
import { company } from "@/content/site";

/**
 * Lead delivery. Two independent channels, both configured only through environment variables:
 *   1. Email to IMG via Brevo transactional API (BREVO_API_KEY, QUOTE_SENDER_EMAIL, QUOTE_NOTIFY_TO)
 *   2. JSON webhook, e.g. Make.com, for CRM or automation (QUOTE_WEBHOOK_URL)
 * A submission counts as delivered if at least one channel succeeds.
 * If no channel is configured, the API refuses honestly (503) instead of pretending.
 */

export type Lead = QuoteData & { id: string; receivedAt: string; source: { form: string | null; page: string | null; userAgent: string | null } };

type ChannelResult = { channel: "email" | "webhook" | "confirmation"; ok: boolean; status?: number; error?: string };

const env = (k: string) => process.env[k]?.trim() || undefined;

/** Email goes out through IMG's own mailbox (SMTP) when configured, otherwise through Brevo. */
const smtpConfigured = () => Boolean(env("SMTP_HOST") && env("SMTP_USER") && env("SMTP_PASS"));
const brevoConfigured = () => Boolean(env("BREVO_API_KEY") && env("QUOTE_SENDER_EMAIL"));
const emailConfigured = () => smtpConfigured() || brevoConfigured();
/** Sender address: QUOTE_SENDER_EMAIL, or the SMTP mailbox itself. */
const senderEmail = () => env("QUOTE_SENDER_EMAIL") ?? env("SMTP_USER")!;
/** Comma-separated list in QUOTE_NOTIFY_TO; every address gets each enquiry. */
const notifyTo = () =>
  (env("QUOTE_NOTIFY_TO") ?? "office@imgengi.com")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

export function deliveryConfigured() {
  return Boolean(emailConfigured() || env("QUOTE_WEBHOOK_URL"));
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(lead: Lead): [string, string][] {
  const props = lead.audience === "b2b" ? PROPERTY_OPTIONS_B2B : PROPERTY_OPTIONS_B2C;
  const r: [string, string | null][] = [
    ["Форма", formName(lead.source.form)],
    ["Безплатен оглед / изчисление", lead.freeVisit ? "Да, клиентът желае" : null],
    ["Оферта", lead.offer ? labelOf(OFFER_OPTIONS, lead.offer) : null],
    ["Тип запитване", lead.audience === "b2b" ? "Бизнес обект" : "Дом"],
    ["Име", lead.name],
    ["Компания", lead.company],
    ["Телефон", lead.phone],
    ["Имейл", lead.email],
    ["Услуга", labelOf(SERVICE_OPTIONS, lead.service)],
    ["Тип обект", lead.propertyType ? labelOf(props, lead.propertyType) : null],
    ["Площ / мащаб", lead.area],
    ["Местоположение", lead.location],
    ["Съобщение", lead.message],
    ["Съгласие за маркетинг", lead.marketingConsent ? "Да" : "Не"],
    ["Дошъл от страница", lead.source.page && lead.source.page !== lead.source.form ? lead.source.page : null],
    ["Номер на запитването", lead.id],
  ];
  return r.filter((x): x is [string, string] => Boolean(x[1]));
}

function notificationHtml(lead: Lead) {
  const body = rows(lead)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eaeaea;color:#54595f;font:13px Arial,sans-serif;white-space:nowrap;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:8px 12px;border-bottom:1px solid #eaeaea;color:#000;font:14px Arial,sans-serif;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="bg"><body style="margin:0;padding:24px;background:#fff">
<p style="font:600 18px Arial,sans-serif;margin:0 0 4px">Ново запитване от сайта</p>
<p style="font:13px Arial,sans-serif;color:#54595f;margin:0 0 16px">${esc(new Date(lead.receivedAt).toLocaleString("bg-BG", { timeZone: "Europe/Sofia" }))}</p>
<table cellspacing="0" cellpadding="0" style="border-collapse:collapse;border-top:1px solid #eaeaea;max-width:640px">${body}</table>
</body></html>`;
}

function notificationText(lead: Lead) {
  return rows(lead)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

function subject(lead: Lead) {
  const who = lead.audience === "b2b" ? `Бизнес: ${lead.company}` : "Дом";
  const offer = lead.offer ? `[${labelOf(OFFER_OPTIONS, lead.offer)}] ` : "";
  const visit = lead.freeVisit ? "[Безплатен оглед] " : "";
  // Offer pages already carry the offer tag; other forms get their name.
  const form = lead.offer ? "" : `[${formName(lead.source.form)}] `;
  return `${visit}${offer}${form}Ново запитване (${who}) · ${labelOf(SERVICE_OPTIONS, lead.service)} · ${lead.location}`;
}

async function brevoSend(payload: object): Promise<{ ok: boolean; status: number; error?: string }> {
  const url = env("BREVO_API_URL") ?? "https://api.brevo.com/v3/smtp/email";
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "api-key": env("BREVO_API_KEY")!, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    return { ok: res.ok, status: res.status, error: res.ok ? undefined : (await res.text()).slice(0, 300) };
  } catch (e) {
    return { ok: false, status: 0, error: e instanceof Error ? e.message : String(e) };
  }
}

type Mail = {
  fromName: string;
  to: { email: string; name?: string }[];
  replyTo?: { email: string; name?: string };
  subject: string;
  html: string;
  text?: string;
  tags: string[];
};

let transporter: Transporter | null = null;

/** SMTP through a mailbox at the hosting provider (e.g. office@imgengi.com at Superhosting). Free, no third party. */
async function smtpSend(m: Mail): Promise<{ ok: boolean; status: number; error?: string }> {
  try {
    if (!transporter) {
      const port = Number(env("SMTP_PORT") ?? 465);
      transporter = nodemailer.createTransport({
        host: env("SMTP_HOST"),
        port,
        secure: env("SMTP_SECURE") ? env("SMTP_SECURE") === "true" : port === 465,
        auth: { user: env("SMTP_USER"), pass: env("SMTP_PASS") },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      });
    }
    await transporter.sendMail({
      from: { name: m.fromName, address: senderEmail() },
      to: m.to.map((t) => (t.name ? { name: t.name, address: t.email } : t.email)),
      ...(m.replyTo ? { replyTo: m.replyTo.name ? { name: m.replyTo.name, address: m.replyTo.email } : m.replyTo.email } : {}),
      subject: m.subject,
      html: m.html,
      ...(m.text ? { text: m.text } : {}),
    });
    return { ok: true, status: 250 };
  } catch (e) {
    transporter = null; // reconnect next time
    return { ok: false, status: 0, error: e instanceof Error ? e.message : String(e) };
  }
}

function sendMail(m: Mail) {
  if (smtpConfigured()) return smtpSend(m);
  return brevoSend({
    sender: { email: senderEmail(), name: m.fromName },
    to: m.to,
    ...(m.replyTo ? { replyTo: m.replyTo } : {}),
    subject: m.subject,
    htmlContent: m.html,
    ...(m.text ? { textContent: m.text } : {}),
    tags: m.tags,
  });
}

async function sendNotification(lead: Lead): Promise<ChannelResult | null> {
  if (!emailConfigured()) return null;
  const r = await sendMail({
    fromName: env("QUOTE_SENDER_NAME") ?? "Сайт IMG Engineering",
    to: notifyTo().map((email) => ({ email })),
    ...(lead.email ? { replyTo: { email: lead.email, name: lead.name } } : {}),
    subject: subject(lead),
    html: notificationHtml(lead),
    text: notificationText(lead),
    tags: ["quote-request", lead.audience],
  });
  return { channel: "email", ...r };
}

/** Optional confirmation to the visitor (QUOTE_SEND_CONFIRMATION=true). Never blocks success. */
async function sendConfirmation(lead: Lead): Promise<ChannelResult | null> {
  if (env("QUOTE_SEND_CONFIRMATION") !== "true" || !lead.email || !emailConfigured()) return null;
  const html = `<!doctype html><html lang="bg"><body style="margin:0;padding:24px;font:15px/1.6 Arial,sans-serif;color:#000">
<p>Здравейте, ${esc(lead.name)},</p>
<p>Благодарим ви за запитването. Получихме го и наш специалист ще се свърже с вас, за да уточни детайлите.</p>
<p>Ако искате да добавите информация, отговорете на този имейл или се обадете на ${esc(company.phone.display)} (понеделник – петък, 8:30 – 17:30).</p>
<p>Поздрави,<br>IMG Engineering</p>
<p style="font-size:12px;color:#54595f">Номер на запитването: ${esc(lead.id)}</p></body></html>`;
  const r = await sendMail({
    fromName: "IMG Engineering",
    to: [{ email: lead.email, name: lead.name }],
    replyTo: { email: notifyTo()[0] },
    subject: "Получихме вашето запитване · IMG Engineering",
    html,
    tags: ["quote-confirmation"],
  });
  return { channel: "confirmation", ...r };
}

async function sendWebhook(lead: Lead): Promise<ChannelResult | null> {
  const url = env("QUOTE_WEBHOOK_URL");
  if (!url) return null;
  try {
    const props = lead.audience === "b2b" ? PROPERTY_OPTIONS_B2B : PROPERTY_OPTIONS_B2C;
    // Readable Bulgarian labels next to the codes, so a Google Sheet or CRM needs no mapping.
    const labels = {
      audience: lead.audience === "b2b" ? "Бизнес обект" : "Дом",
      service: labelOf(SERVICE_OPTIONS, lead.service),
      propertyType: lead.propertyType ? labelOf(props, lead.propertyType) : null,
      offer: lead.offer ? labelOf(OFFER_OPTIONS, lead.offer) : null,
      form: formName(lead.source.form),
    };
    const headers: Record<string, string> = { "content-type": "application/json" };
    // Optional shared secret: the Make.com scenario can filter out requests that do not carry it.
    const secret = env("QUOTE_WEBHOOK_SECRET");
    if (secret) headers["x-img-webhook-secret"] = secret;
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ type: "quote_request", ...lead, labels, receivedAtSofia: new Date(lead.receivedAt).toLocaleString("bg-BG", { timeZone: "Europe/Sofia" }) }),
      signal: AbortSignal.timeout(10_000),
    });
    return { channel: "webhook", ok: res.ok, status: res.status, error: res.ok ? undefined : `HTTP ${res.status}` };
  } catch (e) {
    return { channel: "webhook", ok: false, status: 0, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function deliverLead(lead: Lead) {
  const [email, webhook] = await Promise.all([sendNotification(lead), sendWebhook(lead)]);
  const results = [email, webhook].filter((r): r is ChannelResult => r !== null);
  const delivered = results.some((r) => r.ok);
  const confirmation = delivered ? await sendConfirmation(lead) : null;
  return { delivered, results: confirmation ? [...results, confirmation] : results };
}
