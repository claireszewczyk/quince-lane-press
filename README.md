# Quince Lane Press

Site for quincelanepress.com, on Netlify.

- `public/` is the site. `public/free/<pen>/` are the free-book signup pages.
- `netlify/lib/pens.mjs` holds every pen name's page and welcome-email copy. Edit it, then run `node build-pages.mjs` to rebuild the landing pages.
- `netlify/functions/subscribe.mjs` adds the reader to Resend (contact property `pen_name`) and sends the welcome email from `<pen>@quincelanepress.com`.
- `netlify/functions/unsubscribe.mjs` handles the unsubscribe link and Gmail/Yahoo one-click unsubscribe.
- Secrets live in Netlify environment variables: `RESEND_API_KEY`, `UNSUB_SECRET`.
- To switch a waitlist pen to live, set its `status` to `"live"`, add `file`, put the EPUB in `public/books/<folder>/`, and rebuild.

## How readers are organized in Resend

Free plan limits segments to 3, so every reader goes into one segment, **All readers**, and each pen name gets its own **topic** (Poppy Parks letters, C.W. Langdon letters, Hollis Teague letters, Rosa Dellinger letters, Abigail Rowe letters).

- A signup adds the reader to All readers and opts them in to that pen's topic only.
- To email one pen's readers, send a broadcast to All readers and pick that pen's topic. Only readers opted in to it get it.
- The unsubscribe link in each email opts the reader out of that one pen's topic. They stay on the others they joined.
- The older "Sallowmere early copies" topic defaults to opted in, so the signup function opts new readers out of it explicitly (`DEFAULT_IN_TOPICS` in `netlify/lib/pens.mjs`).

## Emails after the welcome email

All the copy lives in `netlify/lib/letters.mjs`.

- **Follow-ups (Resend automations).** Each signup fires `qlp.signup.<pen>` with the reader's unsubscribe link. That pen's automation in Resend ("<Pen> follow-ups") sends a letter on day 2 and day 6, and a Book 1 letter on day 10 if Book 1 was already on Amazon at signup. An unsubscribe fires `qlp.unsubscribed` and the automation stops. The letters are Resend templates (aliases like `langdon-2`). To change one, edit `letters.mjs`, run `node scripts/render-templates.mjs`, update the template's HTML in Resend and publish it.
- **Release days (`netlify/functions/release-mail.mjs`).** Runs every morning at 8:30 Eastern. Each letter in `RELEASES` goes out as a broadcast on its date to that pen's readers (All readers + the pen's topic; D.W. Harlan goes to Range Hold readers from dwharlan.com). It only sends once the book is ready, meaning its ASIN is filled in `netlify/lib/books.mjs`, and only within 3 days of its date. Each broadcast is named `qlp:<id>` and is never sent twice.
- **Buy links** go through `/buy/<slug>` and `/review/<slug>` (`netlify/functions/buy.mjs`). Until a book has an ASIN they land on an Amazon search for it. Filling in the ASIN in `books.mjs` switches every link at once.

**On release day:** once the book shows on Amazon, put its ASIN in `books.mjs` and push. The release email goes out the next morning at 8:30 (or the same morning if pushed before then).
