// Renders the follow-up letters in netlify/lib/letters.mjs into Resend template files.
// Run: node scripts/render-templates.mjs  → writes build/templates/<key>.json
// Each template takes one variable, UNSUB_URL, mapped from the signup event in the automation.
import { mkdirSync, writeFileSync } from "node:fs";
import { SEQUENCES } from "../netlify/lib/letters.mjs";
import { PENS } from "../netlify/lib/pens.mjs";
import { renderLetter, DOMAIN } from "../netlify/lib/email.mjs";

mkdirSync("build/templates", { recursive: true });
for (const [penId, letters] of Object.entries(SEQUENCES)) {
  const p = PENS[penId];
  const who = { name: p.name, series: p.series, color: p.color, reason: `you asked for a book from ${p.name} at ${DOMAIN}` };
  for (const l of letters) {
    const { html, text } = renderLetter(l, who, "{{{UNSUB_URL}}}");
    writeFileSync(`build/templates/${l.key}.json`, JSON.stringify({
      name: `${p.name} ${l.day === 10 ? "Book 1" : "day " + l.day} (${l.key})`.slice(0, 50),
      alias: l.key, from: `${p.name} <${p.from}@${DOMAIN}>`, subject: l.subject, html, text
    }, null, 1));
  }
}
console.log("ok");
