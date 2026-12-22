import { createHash } from "node:crypto";
import { PENS, READERS_SEGMENT, DEFAULT_IN_TOPICS } from "../lib/pens.mjs";
import { DOMAIN, welcomeEmail, unsubscribeUrl } from "../lib/email.mjs";
import { BOOKS } from "../lib/books.mjs";
import { SEQUENCES } from "../lib/letters.mjs";

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;

export default async (req) => {
  let data = {};
  try {
    const type = req.headers.get("content-type") || "";
    data = type.includes("application/json")
      ? await req.json()
      : Object.fromEntries(await req.formData());
  } catch {
    return json(400, { ok: false, error: "That didn't come through. Try again." });
  }

  // Bots fill the hidden field. Tell them it worked and do nothing.
  if (data.website) return json(200, { ok: true });

  const email = String(data.email || "").trim().toLowerCase();
  const penId = String(data.pen || "");
  const pen = PENS[penId];
  if (!pen) return json(400, { ok: false, error: "This page is missing its book. Reload and try again." });
  if (!EMAIL_RE.test(email) || email.length > 254)
    return json(400, { ok: false, error: "That email address looks incomplete. Check it and try again." });

  const key = Netlify.env.get("RESEND_API_KEY");
  const secret = Netlify.env.get("UNSUB_SECRET");
  if (!key || !secret) {
    console.error("Missing RESEND_API_KEY or UNSUB_SECRET");
    return json(500, { ok: false, error: "Signups are paused for a moment. Try again later today." });
  }
  const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

  // Save the reader: one shared segment, subscribed to this author's topic only.
  // Someone already on file (signed up for another author) gets this topic added.
  // A failure here doesn't stop the book from going out.
  const api = "https://api.resend.com";
  // Older topics that default to opted in (from before this site). New readers stay out of them.
  const topicsFor = (p) => [
    { id: p.topic, subscription: "opt_in" },
    ...DEFAULT_IN_TOPICS.map((id) => ({ id, subscription: "opt_out" }))
  ];
  const who = encodeURIComponent(email);
  try {
    const r = await fetch(`${api}/contacts`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email,
        unsubscribed: false,
        properties: { pen_name: penId },
        segments: [{ id: READERS_SEGMENT }],
        topics: topicsFor(pen)
      })
    });
    if (!r.ok) {
      const body = await r.text();
      console.warn("contact create", r.status, body);
      const t = await fetch(`${api}/contacts/${who}/topics`, {
        method: "PATCH",
        headers,
        body: JSON.stringify([{ id: pen.topic, subscription: "opt_in" }])
      });
      if (!t.ok) console.warn("contact topic", t.status, await t.text());
      const s = await fetch(`${api}/contacts/${who}/segments/${READERS_SEGMENT}`, { method: "POST", headers });
      if (!s.ok && s.status !== 409) console.warn("contact segment", s.status, await s.text());
    }
  } catch (e) {
    console.warn("contact error", e);
  }

  const unsub = unsubscribeUrl(email, penId, secret);
  const msg = welcomeEmail(pen, unsub);
  const day = new Date().toISOString().slice(0, 10);
  const idem = createHash("sha256").update(`${penId}|${email}|${day}`).digest("hex").slice(0, 40);

  const send = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { ...headers, "Idempotency-Key": `welcome-${idem}` },
    body: JSON.stringify({
      from: `${pen.name} <${pen.from}@${DOMAIN}>`,
      to: [email],
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
      headers: {
        "List-Unsubscribe": `<${unsub}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
      },
      tags: [{ name: "pen", value: penId }, { name: "kind", value: "welcome" }]
    })
  });

  if (!send.ok) {
    console.error("send", send.status, await send.text());
    return json(502, { ok: false, error: "We couldn't send the email just now. Try again in a few minutes." });
  }
  // Start this author's follow-up letters (a Resend automation listening for this event).
  // The day-10 letter about Book 1 only goes out if Book 1 is already on Amazon.
  const book1 = (SEQUENCES[penId] || []).find((l) => l.book1)?.book1;
  try {
    const ev = await fetch("https://api.resend.com/events/send", {
      method: "POST",
      headers: { ...headers, "Idempotency-Key": `signup-${idem}` },
      body: JSON.stringify({
        event: `qlp.signup.${penId.replace(/-/g, "_")}`,
        email,
        payload: { pen: penId, unsub_url: unsub, book1_out: Boolean(book1 && BOOKS[book1]?.asin) }
      })
    });
    if (!ev.ok) console.warn("signup event", ev.status, await ev.text());
  } catch (e) {
    console.warn("signup event error", e);
  }

  return json(200, { ok: true, mode: pen.status });
};

export const config = { path: "/api/subscribe", method: ["POST"] };
