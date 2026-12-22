import { buyUrl, reviewUrl } from "../lib/books.mjs";

// /buy/<slug> and /review/<slug> redirect to Amazon. See netlify/lib/books.mjs.
export default async (req) => {
  const parts = new URL(req.url).pathname.split("/").filter(Boolean);
  const kind = parts[0];
  const slug = (parts[1] || "").toLowerCase();
  const to = kind === "review" ? reviewUrl(slug) : buyUrl(slug);
  return new Response(null, { status: 302, headers: { Location: to, "Cache-Control": "no-store" } });
};

export const config = { path: ["/buy/*", "/review/*"] };
