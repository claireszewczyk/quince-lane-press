import { RELEASES } from "../lib/letters.mjs";
import { BOOKS } from "../lib/books.mjs";
import { PENS, OTHER_AUTHORS, READERS_SEGMENT } from "../lib/pens.mjs";
import { renderLetter, DOMAIN } from "../lib/email.mjs";

// Runs every morning. Sends each release letter in netlify/lib/letters.mjs on its date
// (or up to 3 days after, if its book became ready late) once the book is ready.
// Each letter is sent once: the broadcast name "qlp:<id>" is checked before sending.

const API = "https://api.resend.com";
const WINDOW_DAYS = 3;

const todayET = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());

const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

function isReady(letter) {
  if (letter.ready?.book) return Boolean(BOOKS[letter.ready.book]?.asin);
  if (letter.ready?.penLive) return PENS[letter.ready.penLive]?.status === "live";
  return false;
}

function authorFor(id) {
  const p = PENS[id];
  if (p) {
    return {
      name: p.name, series: p.series, color: p.color,
      sender: `${p.name} <${p.from}@${DOMAIN}>`,
      segment: READERS_SEGMENT, topic: p.topic,
      reason: `you asked for a book from ${p.name} at ${DOMAIN}`
    };
  }
  return OTHER_AUTHORS[id];
}

async function existingNames(headers) {
  const names = new Set();
  let after = "";
  for (let i = 0; i < 20; i++) {
    const r = await fetch(`${API}/broadcasts?limit=100${after ? `&after=${after}` : ""}`, { headers });
    if (!r.ok) throw new Error(`list broadcasts ${r.status} ${await r.text()}`);
    const body = await r.json();
    for (const b of body.data || []) names.add(b.name);
    if (!body.has_more || !body.data?.length) break;
    after = body.data[body.data.length - 1].id;
  }
  return names;
}

export async function runReleaseMail({ today = todayET(), dryRun = false } = {}) {
  const key = process.env.RESEND_API_KEY;
  const due = RELEASES.filter((l) => {
    const d = daysBetween(l.date, today);
    return d >= 0 && d <= WINDOW_DAYS && isReady(l);
  });
  const log = { today, due: due.map((l) => l.id), sent: [], skipped: [] };
  if (!due.length || !key) return log;

  const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const sent = await existingNames(headers);

  for (const l of due) {
    const name = `qlp:${l.id}`;
    if (sent.has(name)) { log.skipped.push(l.id); continue; }
    const who = authorFor(l.pen);
    if (!who) { console.warn("no author for", l.pen); continue; }
    const { html, text } = renderLetter(l, who, "{{{RESEND_UNSUBSCRIBE_URL}}}");
    const body = {
      name, from: who.sender, subject: l.subject, html, text,
      segment_id: who.segment, send: true
    };
    if (who.topic) body.topic_id = who.topic;
    if (l.preview) body.preview_text = l.preview;
    if (dryRun) { log.sent.push(`${l.id} (dry run)`); continue; }
    const r = await fetch(`${API}/broadcasts`, {
      method: "POST",
      headers: { ...headers, "Idempotency-Key": `qlp-broadcast/${l.id}` },
      body: JSON.stringify(body)
    });
    if (r.ok) log.sent.push(l.id);
    else console.error("broadcast", l.id, r.status, await r.text());
  }
  console.log(JSON.stringify(log));
  return log;
}

export default async () => {
  await runReleaseMail();
};

// 13:30 UTC is 8:30 a.m. Eastern in winter (9:30 in summer).
export const config = { schedule: "30 13 * * *" };
