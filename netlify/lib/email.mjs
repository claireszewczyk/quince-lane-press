import { createHmac } from "node:crypto";
import { BOOKS_DIR } from "./pens.mjs";

// Mailing address for the footer of every email (required by CAN-SPAM).
export const ADDRESS = "2040 Palm Bay Rd NE, Unit 6 #237, Palm Bay, FL 32905";
export const DOMAIN = "quincelanepress.com";
export const SITE = "https://quincelanepress.com";

export function token(email, pen, secret) {
  return createHmac("sha256", secret).update(`${email.toLowerCase()}|${pen}`).digest("base64url").slice(0, 32);
}

export function unsubscribeUrl(email, pen, secret) {
  const q = new URLSearchParams({ e: email, p: pen, t: token(email, pen, secret) });
  return `${SITE}/api/unsubscribe?${q}`;
}

const strip = (html) =>
  html.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");

export function welcomeEmail(p, unsub) {
  const download = p.file ? `${SITE}${BOOKS_DIR}/${p.file}` : null;
  const btn = (href, label) =>
    `<p style="margin:28px 0"><a href="${href}" style="background:${p.color};color:#ffffff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:6px;display:inline-block">${label}</a></p>`;

  const kindle = download
    ? `<p style="margin:0 0 16px">On a phone or tablet, tap the button and open the file in the Kindle app or Apple Books. To read it on a Kindle, download the file, then upload it at <a href="https://www.amazon.com/sendtokindle" style="color:${p.color}">amazon.com/sendtokindle</a> and it shows up in your library.</p>`
    : "";

  const html = `<!doctype html><html><body style="margin:0;background:#f4f2ee">
<div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.6;color:#1f2420">
<p style="margin:0 0 16px">${p.intro}</p>
${download ? btn(download, `Download ${p.title}`) : ""}
${kindle}
<p style="margin:0 0 16px">${p.next}</p>
${p.nextLink ? `<p style="margin:0 0 24px"><a href="${p.nextLink.href}" style="color:${p.color};font-weight:700">${p.nextLink.label}</a></p>` : ""}
<p style="margin:24px 0 0">${p.signoff}</p>
<hr style="border:0;border-top:1px solid #d9d4cb;margin:36px 0 16px">
<p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#6b6f6a">You’re getting this because you asked for a book from ${p.name} at ${DOMAIN}. <a href="${unsub}" style="color:#6b6f6a">Unsubscribe</a>.<br>${p.name} is published by Quince Lane Press<br>${ADDRESS}</p>
</div></body></html>`;

  const text = [
    strip(p.intro),
    download ? `Download ${p.title}: ${download}` : "",
    download ? "On a phone or tablet, open the file in the Kindle app or Apple Books. For a Kindle, download the file and upload it at amazon.com/sendtokindle." : "",
    strip(p.next),
    p.nextLink ? `${p.nextLink.label}: ${p.nextLink.href}` : "",
    strip(p.signoff),
    "",
    `You're getting this because you asked for a book from ${p.name} at ${DOMAIN}.`,
    `Unsubscribe: ${unsub}`,
    `${p.name} is published by Quince Lane Press\n${ADDRESS}`
  ].filter((l) => l !== null).join("\n\n").replace(/\n{3,}/g, "\n\n");

  return { subject: p.subject, html, text };
}

// Shared layout for every letter after the welcome email (sequences and release days).
// `who` is { name, series, color, reason }. `unsub` is the unsubscribe link or a
// Resend placeholder such as {{{UNSUB_URL}}} or {{{RESEND_UNSUBSCRIBE_URL}}}.
export function renderLetter(letter, who, unsub) {
  const esc = (s) => s.replace(/&(?![a-z#0-9]+;)/gi, "&amp;");
  const P = (s) => `<tr><td style="padding-bottom:16px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:27px;color:#1f2420;">${s}</td></tr>`;
  const button = letter.button
    ? `<tr><td style="padding-top:8px;padding-bottom:24px;"><table cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${who.color}" style="background-color:${who.color};border-radius:6px;"><a href="${letter.button.href}" style="display:inline-block;padding-top:14px;padding-bottom:14px;padding-left:24px;padding-right:24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:20px;font-weight:bold;color:#ffffff;text-decoration:none;">${letter.button.label}</a></td></tr></table></td></tr>`
    : "";
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta http-equiv="X-UA-Compatible" content="IE=edge"><title>${letter.subject}</title></head>
<body style="margin:0;padding:0;background-color:#f4f2ee;"><div style="display:none;max-height:0;overflow:hidden;">${letter.preview || ""}</div>
<table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f4f2ee" style="background-color:#f4f2ee;"><tr><td align="center" style="padding-top:24px;padding-bottom:24px;">
<table width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:600px;width:100%;background-color:#ffffff;">
<tr><td bgcolor="${who.color}" style="background-color:${who.color};padding-top:16px;padding-bottom:16px;padding-left:32px;padding-right:32px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;letter-spacing:2px;color:#ffffff;font-weight:bold;">${esc(who.name.toUpperCase())} &#183; ${esc(who.series.toUpperCase())}</td></tr>
<tr><td style="padding-top:30px;padding-left:32px;padding-right:32px;"><table width="100%" cellpadding="0" cellspacing="0" border="0">
${letter.paras.map(P).join("\n")}
${button}
${letter.after ? P(letter.after) : ""}
${P(letter.signoff)}
</table></td></tr>
<tr><td style="padding-top:8px;padding-bottom:28px;padding-left:32px;padding-right:32px;border-top:1px solid #e3ded4;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#6b6f6a;"><br>You're getting this because ${who.reason}. <a href="${unsub}" style="color:#6b6f6a;">Unsubscribe</a>.<br>${esc(who.name)} is published by Quince Lane Press<br>${ADDRESS}</td></tr>
</table></td></tr></table></body></html>`;

  const text = [
    ...letter.paras.map(strip),
    letter.button ? `${letter.button.label}: ${letter.button.href}` : "",
    letter.after ? strip(letter.after.replace(/<a href="([^"]+)">([^<]+)<\/a>/g, "$2 ($1)")) : "",
    strip(letter.signoff),
    "",
    `You're getting this because ${who.reason}.`,
    `Unsubscribe: ${unsub}`,
    `${who.name} is published by Quince Lane Press\n${ADDRESS}`
  ].filter(Boolean).join("\n\n").replace(/&#183;/g, "·").replace(/&amp;/g, "&");

  return { html, text };
}
