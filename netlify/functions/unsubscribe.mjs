import { timingSafeEqual } from "node:crypto";
import { PENS } from "../lib/pens.mjs";
import { token } from "../lib/email.mjs";

const page = (title, body, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/fonts.css"></head>
<body><main class="wrap" style="max-width:34rem;padding:5rem 0"><h1 style="font-family:var(--display);font-weight:400;font-size:2.4rem;margin:0 0 1rem;color:var(--orchard)">${title}</h1>${body}<p style="margin-top:2.5rem"><a href="/">Quince Lane Press</a></p></main></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8" } }
  );

const valid = (email, pen, t, secret) => {
  if (!email || !PENS[pen] || !t) return false;
  const a = Buffer.from(token(email, pen, secret));
  const b = Buffer.from(String(t));
  return a.length === b.length && timingSafeEqual(a, b);
};

export default async (req) => {
  const url = new URL(req.url);
  const email = (url.searchParams.get("e") || "").toLowerCase();
  const pen = url.searchParams.get("p") || "";
  const t = url.searchParams.get("t") || "";
  const secret = Netlify.env.get("UNSUB_SECRET");
  const key = Netlify.env.get("RESEND_API_KEY");

  if (!secret || !valid(email, pen, t, secret))
    return page("That link didn’t work", "<p>This unsubscribe link is incomplete or out of date. Use the link at the bottom of the latest email you got from us.</p>", 400);

  const name = PENS[pen].name;

  if (req.method === "GET") {
    const action = `/api/unsubscribe?${url.searchParams}`;
    return page(
      `Stop emails from ${name}?`,
      `<p>We’ll stop sending email to <strong>${email.replace(/</g, "&lt;")}</strong>.</p><form method="post" action="${action}"><button type="submit" style="font:inherit;font-weight:700;padding:.8rem 1.3rem;border:0;border-radius:6px;background:var(--orchard);color:#fff;cursor:pointer">Unsubscribe</button></form>`
    );
  }

  // Opt out of this author's topic only, so their other authors keep writing.
  const r = await fetch(`https://api.resend.com/contacts/${encodeURIComponent(email)}/topics`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify([{ id: PENS[pen].topic, subscription: "opt_out" }])
  });
  if (!r.ok && r.status !== 404) {
    console.error("unsubscribe", r.status, await r.text());
    return page("We couldn’t finish that", "<p>Something went wrong on our end. Try the link again in a few minutes.</p>", 502);
  }
  // Tell this author's follow-up automation to stop, so no later letter in the sequence goes out.
  try {
    const ev = await fetch("https://api.resend.com/events/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ event: "qlp.unsubscribed", email, payload: { pen } })
    });
    if (!ev.ok) console.warn("unsubscribe event", ev.status, await ev.text());
  } catch (e) {
    console.warn("unsubscribe event error", e);
  }
  return page("You’re unsubscribed", `<p>You won’t get any more email from ${name}.</p>`);
};

export const config = { path: "/api/unsubscribe", method: ["GET", "POST"] };
