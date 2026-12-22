# Quince Lane Press

Site for quincelanepress.com, on Netlify.

- `public/` is the site. `public/free/<pen>/` are the free-book signup pages.
- `netlify/lib/pens.mjs` holds every pen name's page and welcome-email copy. Edit it, then run `node build-pages.mjs` to rebuild the landing pages.
- `netlify/functions/subscribe.mjs` adds the reader to Resend (contact property `pen_name`) and sends the welcome email from `<pen>@quincelanepress.com`.
- `netlify/functions/unsubscribe.mjs` handles the unsubscribe link and Gmail/Yahoo one-click unsubscribe.
- Secrets live in Netlify environment variables: `RESEND_API_KEY`, `UNSUB_SECRET`.
- To switch a waitlist pen to live, set its `status` to `"live"`, add `file`, put the EPUB in `public/books/<folder>/`, and rebuild.
