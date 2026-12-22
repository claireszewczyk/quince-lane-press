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
