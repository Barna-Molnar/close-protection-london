// Shared "Request a call back" handler.
//
// Used by both hosts so the logic lives in one place:
//   - Vercel:              api/contact.ts
//   - Cloudflare Workers:  worker/index.ts
//   - Cloudflare Pages:    functions/api/contact.ts
//
// It validates the enquiry and emails it to the office through Resend (https://resend.com),
// which is a plain HTTPS API, so the same code runs on Vercel (Node) and Cloudflare (Workers).
//
// Environment variables (set them in the Vercel / Cloudflare dashboard, never in the repo):
//   RESEND_API_KEY   required  Resend API key with "sending access"
//   CONTACT_TO       optional  where enquiries go          (default info@abvip.co.uk)
//   CONTACT_FROM     optional  sender, on a domain verified in Resend
//                              (default "AB VIP Website <website@abvip.co.uk>")
//   ALLOWED_ORIGINS  optional  comma-separated origins allowed to post, e.g.
//                              "https://www.abvip.co.uk,https://abvip.co.uk"
//                              (default: only the site the request was sent to)

export interface ContactEnv {
    RESEND_API_KEY?: string;
    CONTACT_TO?: string;
    CONTACT_FROM?: string;
    ALLOWED_ORIGINS?: string;
}

const SERVICES = [
    "Close protection",
    "Secure transportation",
    "Travel security",
    "Residential security",
    "Event security",
    "Asset protection",
    "Not sure yet",
];

const MAX_BODY_BYTES = 10_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isPhone = (v: string) => /^[+()\d\s.-]+$/.test(v) && v.replace(/\D/g, "").length >= 7;

const json = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    });

const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Strip line breaks from anything that ends up in an email header (subject).
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

function originAllowed(request: Request, env: ContactEnv): boolean {
    const origin = request.headers.get("Origin");
    if (!origin) return false;
    const allowed = (env.ALLOWED_ORIGINS || "")
        .split(",")
        .map((o) => o.trim().replace(/\/+$/, ""))
        .filter(Boolean);
    if (allowed.length) return allowed.includes(origin);
    // Default: same origin as the deployment that received the request (covers preview URLs).
    return origin === new URL(request.url).origin;
}

type Enquiry = { name: string; contact: string; service: string; when: string; message: string };

function parse(raw: unknown): { ok: true; data: Enquiry } | { ok: false; error: string } | { ok: "spam" } {
    if (!raw || typeof raw !== "object") return { ok: false, error: "Invalid request." };
    const r = raw as Record<string, unknown>;
    const str = (k: string) => (typeof r[k] === "string" ? (r[k] as string).trim() : "");

    // Honeypot: real visitors never see or fill this field.
    if (str("company")) return { ok: "spam" };

    const data: Enquiry = {
        name: str("name"),
        contact: str("contact"),
        service: str("service") || "Not sure yet",
        when: str("when"),
        message: str("message"),
    };

    if (!data.name || data.name.length > 100) return { ok: false, error: "Please enter your name." };
    if (!data.contact || data.contact.length > 200 || (!EMAIL_RE.test(data.contact) && !isPhone(data.contact)))
        return { ok: false, error: "Please give a valid phone number or email address." };
    if (!SERVICES.includes(data.service)) data.service = "Not sure yet";
    if (data.when.length > 200) return { ok: false, error: "The 'When' field is too long." };
    if (data.message.length > 3000) return { ok: false, error: "Your message is too long." };
    return { ok: true, data };
}

function buildEmail(e: Enquiry) {
    const rows: [string, string][] = [
        ["Name", e.name],
        ["Phone or email", e.contact],
        ["Service", e.service],
        ["When", e.when || "Not given"],
        ["Message", e.message || "None"],
    ];
    const text =
        rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
        "\n\nSent from the call-back form on abvip.co.uk.";
    const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#18211D;font-size:15px;line-height:1.5">
<h2 style="font-family:Georgia,serif;font-weight:400;color:#13271F;margin:0 0 16px">New call-back request</h2>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:560px">
${rows
    .map(
        ([k, v]) =>
            `<tr><td style="padding:10px 16px 10px 0;border-top:1px solid #D7D6CF;color:#6E7A74;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:10px 0;border-top:1px solid #D7D6CF;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("\n")}
</table>
<p style="color:#6E7A74;font-size:13px;margin-top:24px">Sent from the call-back form on abvip.co.uk.</p>
</body></html>`;
    return { text, html };
}

export async function handleContact(request: Request, env: ContactEnv): Promise<Response> {
    if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
    }
    if (!originAllowed(request, env)) return json(403, { ok: false, error: "Forbidden." });

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Request too large." });

    let body: unknown;
    try {
        body = JSON.parse(raw);
    } catch {
        return json(400, { ok: false, error: "Invalid request." });
    }

    const parsed = parse(body);
    if (parsed.ok === "spam") return json(200, { ok: true }); // look successful to bots
    if (parsed.ok === false) return json(422, { ok: false, error: parsed.error });

    if (!env.RESEND_API_KEY) {
        console.error("contact: RESEND_API_KEY is not set");
        return json(500, { ok: false, error: "The form is not configured yet." });
    }

    const e = parsed.data;
    const { text, html } = buildEmail(e);
    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
            from: env.CONTACT_FROM || "AB VIP Website <website@abvip.co.uk>",
            to: (env.CONTACT_TO || "info@abvip.co.uk").split(",").map((s) => s.trim()),
            // Replying to the notification email goes straight to the enquirer when they gave an email.
            ...(EMAIL_RE.test(e.contact) ? { reply_to: e.contact } : {}),
            subject: oneLine(`Call back request: ${e.service}, ${e.name}`).slice(0, 150),
            text,
            html,
        }),
    });

    if (!res.ok) {
        console.error("contact: Resend error", res.status, await res.text().catch(() => ""));
        return json(502, { ok: false, error: "Could not send your request." });
    }
    return json(200, { ok: true });
}
