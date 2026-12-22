// Builds public/free/<pen>/index.html from netlify/lib/pens.mjs.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { PENS } from "./netlify/lib/pens.mjs";

const icon = readFileSync(new URL("./icon.txt", import.meta.url), "utf8");
const fontsFor = (theme) => {
  const fams = ["Gloock", "Hanken+Grotesk:wght@400;600;700"];
  if (theme === "t-langdon" || theme === "t-abigail") fams.push("Cormorant:wght@500;600");
  if (theme === "t-teague" || theme === "t-rosa") fams.push("Oswald:wght@500");
  return `https://fonts.googleapis.com/css2?${fams.map((f) => "family=" + f).join("&")}&display=swap`;
};
const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;");

for (const [id, p] of Object.entries(PENS)) {
  const cover = p.cover
    ? `<img src="/assets/covers/${p.cover}-720.webp" srcset="/assets/covers/${p.cover}-360.webp 360w, /assets/covers/${p.cover}-720.webp 720w" sizes="(max-width: 52rem) 17rem, 25rem" alt="Cover of ${plain(p.title)} by ${p.name}" width="720" height="1152">`
    : `<div class="typecover" role="img" aria-label="${plain(p.title)} by ${p.name}"><span class="tc-series">${p.kicker}</span><span class="tc-title">${p.title}</span><span class="tc-author">${p.name.toUpperCase()}</span></div>`;

  const done =
    p.status === "live"
      ? `<h2>Check your inbox</h2><p>${p.first === p.name ? p.name : p.first} just sent <em>${plain(p.title)}</em> to your email. If it isn’t there in a few minutes, look in your spam or promotions folder.</p>`
      : `<h2>You’re on the list</h2><p>We’ll email <em>${plain(p.title)}</em> to you the day it’s out. A welcome note is on its way now.</p>`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${plain(p.title)} by ${p.name}, free | Quince Lane Press</title>
<meta name="description" content="${plain(p.blurb)}">
<link rel="icon" href="/assets/quince.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/fonts.css">
<link rel="stylesheet" href="/assets/site.css">
<meta property="og:title" content="${plain(p.title)} by ${p.name}">
<meta property="og:description" content="${plain(p.blurb)}">
${p.cover ? `<meta property="og:image" content="https://quincelanepress.com/assets/covers/${p.cover}-720.webp">` : ""}
</head>
<body class="landing ${p.theme}">
<header class="site-head"><div class="wrap"><a class="wordmark" href="/">${icon}Quince Lane Press</a></div></header>
<main class="wrap offer">
  <div class="cover">${cover}</div>
  <div>
    <p class="kicker">${p.kicker}</p>
    <h1>${p.title}</h1>
    <p class="blurb">${p.blurb}</p>
    <p class="meta">${p.meta}</p>
    <form class="signup" method="post" action="/api/subscribe" novalidate data-done="${done.replace(/"/g, "&quot;")}">
      <label for="email">Your email</label>
      <div class="row">
        <input id="email" name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com">
        <button type="submit">${p.button}</button>
      </div>
      <input type="hidden" name="pen" value="${id}">
      <div class="hp" aria-hidden="true"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <p class="error" role="alert"></p>
      <p class="fine">You’ll also get an email when ${p.name} has a new book out. Unsubscribe from any email in one click.</p>
    </form>
  </div>
</main>
<footer class="site-foot"><div class="wrap"><span>${p.name} is published by <a href="/">Quince Lane Press</a>.</span></div></footer>
<script src="/assets/signup.js" defer></script>
</body>
</html>
`;
  mkdirSync(`public/free/${id}`, { recursive: true });
  writeFileSync(`public/free/${id}/index.html`, html);
  console.log("built", id);
}
