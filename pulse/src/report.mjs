/* The owner's daily email: yesterday's totals (UTC day) as tiles, a table per certification, the paid exam drills
   (buy page, purchases, attempts), a 14-day visitor trend and the pages viewed. Email clients run no scripts and drop most CSS, so everything is tables with inline
   styles, and the logo is the site's own PNG icon. */

import { utcDay, DRILL_TRACKS } from "./counts.mjs";

const SITE = "https://certprep.cardzo.co.in";
const INK = "#2A3446", MUTED = "#5D6078", ORANGE = "#EE9D44", CREAM = "#FFF1DC", PAPER = "#FFFFFB", LINE = "#EADFCF";
const FONT = "Arial,Helvetica,sans-serif";
const DRILL_PRICE = 9.99, DRILL_PRICE_INR = 499;
const TRACK_NAMES = {
  "ccao-f": "CCAO-F Associate", "ccdv-f": "CCDV-F Developer", "ccdv-p": "CCDV-P Developer Pro", "ccar-f": "CCAR-F Architect",
  "ccar-p": "CCAR-P Architect Pro", "": "None picked",
};
const PAGE_NAMES = {
  home: "Home", journey: "Journey", learn: "Learn", videos: "Videos", flashcards: "Flashcards", read: "Study guides",
  mock: "Mock exam", "404": "Not found", other: "Other", "": "Other",
};

export function esc(v) {
  return String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

const num = (n) => Number(n || 0).toLocaleString("en-GB");
const usd = (n) => "US$" + (Math.round(n * 100) / 100).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** List-price income for `buy` drills, `inr` of them paid in rupees: "US$19.98 + ₹499". */
const income = (buy, inr) => [buy > inr ? usd((buy - inr) * DRILL_PRICE) : "", inr ? "₹" + num(inr * DRILL_PRICE_INR) : ""].filter(Boolean).join(" + ");
const plural = (n, one, many) => `${num(n)} ${n === 1 ? one : many}`;
const dayName = (day, opts) => new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });

/** Sums the rows of one day, optionally for one track. */
function totals(rows, day, track) {
  const t = { visit: 0, view: 0, learn: 0, tick: 0, flash: 0, video: 0, mock_start: 0, mock_done: 0, score: 0,
    drill_view: 0, drill_buy: 0, drill_buy_inr: 0, drill_start: 0, drill_done: 0, drill_score: 0 };
  for (const r of rows) {
    if (r.day !== day || (track !== undefined && r.track !== track)) continue;
    if (r.ev in t) t[r.ev] += r.n;
  }
  t.avg = t.mock_done ? Math.round(t.score / t.mock_done) : null;
  t.drillAvg = t.drill_done ? Math.round(t.drill_score / t.drill_done) : null;
  return t;
}

/** Builds the report for `day` from the count rows of that day and the 13 days before it. */
export function buildReport(rows, day) {
  const prev = utcDay(new Date(day + "T00:00:00Z"), -1);
  const today = totals(rows, day), before = totals(rows, prev);
  const tracks = [...new Set(rows.filter((r) => r.day === day && r.ev !== "visit" && r.ev !== "view" && !r.ev.startsWith("drill_")).map((r) => r.track))]
    .sort((a, b) => (a === "") - (b === "") || a.localeCompare(b))
    .map((t) => ({ track: t, ...totals(rows, day, t) }));
  const pages = {};
  for (const r of rows) if (r.day === day && r.ev === "view") pages[r.page] = (pages[r.page] || 0) + r.n;
  const trend = [];
  for (let i = 13; i >= 0; i--) {
    const d = utcDay(new Date(day + "T00:00:00Z"), -i);
    const t = totals(rows, d);
    trend.push({ day: d, visitors: t.visit, mocks: t.mock_done, bought: t.drill_buy, boughtInr: t.drill_buy_inr });
  }
  const drills = DRILL_TRACKS.map((t) => ({ track: t, ...totals(rows, day, t) }))
    .filter((x) => x.drill_view || x.drill_buy || x.drill_start || x.drill_done);
  const bought14 = trend.reduce((a, x) => a + x.bought, 0), inr14 = trend.reduce((a, x) => a + x.boughtInr, 0);
  return {
    day, prev, today, before, tracks, trend, drills, bought14, inr14,
    pages: Object.entries(pages).map(([page, n]) => ({ page, n })).sort((a, b) => b.n - a.n),
  };
}

function change(now, then, prevLabel) {
  if (now === null || then === null) return "";
  const d = now - then;
  if (d === 0) return `same as ${prevLabel}`;
  return `${d > 0 ? "+" : "−"}${num(Math.abs(d))} vs ${prevLabel}`;
}

function tile(label, value, note) {
  return `<td width="33%" style="padding:4px;vertical-align:top">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};border:1px solid ${LINE};border-radius:10px">` +
    `<tr><td style="padding:10px 12px">` +
    `<div style="font-family:${FONT};font-size:12px;color:${MUTED}">${esc(label)}</div>` +
    `<div style="font-family:${FONT};font-size:28px;line-height:34px;font-weight:bold;color:${INK}">${esc(value)}</div>` +
    `<div style="font-family:${FONT};font-size:12px;color:${MUTED}">${esc(note) || "&nbsp;"}</div>` +
    `</td></tr></table></td>`;
}

function heading(text) {
  return `<div style="font-family:${FONT};font-size:16px;font-weight:bold;color:${INK};margin:22px 0 8px">${esc(text)}</div>`;
}

function bar(value, max) {
  const pct = max ? Math.max(value ? 1 : 0, Math.round((value / max) * 100)) : 0;
  if (!pct) return `<td style="height:10px;font-size:0;line-height:0">&nbsp;</td>`;
  return `<td style="height:10px;font-size:0;line-height:0"><table role="presentation" width="${pct}%" cellpadding="0" cellspacing="0">` +
    `<tr><td style="height:10px;background:${ORANGE};border-radius:0 3px 3px 0;font-size:0;line-height:0">&nbsp;</td></tr></table></td>`;
}

/** Returns {subject, html, text} for a report made by buildReport. */
export function renderReport(r) {
  const t = r.today, b = r.before;
  const prevLabel = dayName(r.prev, { weekday: "short" });
  const longDay = dayName(r.day, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const shortDay = dayName(r.day, { weekday: "short", day: "numeric", month: "short" });
  const subject = `Cert Prep, ${shortDay}: ${num(t.visit)} visitor${t.visit === 1 ? "" : "s"}, ` +
    `${num(t.mock_done)} mock exam${t.mock_done === 1 ? "" : "s"} finished` +
    (t.drill_buy ? `, ${plural(t.drill_buy, "drill", "drills")} bought` : "");

  const tiles = [
    ["Visitors", num(t.visit), change(t.visit, b.visit, prevLabel)],
    ["Page views", num(t.view), change(t.view, b.view, prevLabel)],
    ["Learners", num(t.learn), change(t.learn, b.learn, prevLabel)],
    ["Mock exams started", num(t.mock_start), change(t.mock_start, b.mock_start, prevLabel)],
    ["Mock exams finished", num(t.mock_done), change(t.mock_done, b.mock_done, prevLabel)],
    ["Average mock score", t.avg === null ? "none" : t.avg + "%", t.avg === null || b.avg === null ? "" : change(t.avg, b.avg, prevLabel).replace(/(\d)( vs)/, "$1 pts$2")],
    ["Videos opened", num(t.video), change(t.video, b.video, prevLabel)],
    ["Flashcard users", num(t.flash), change(t.flash, b.flash, prevLabel)],
    ["Lessons ticked", num(t.tick), change(t.tick, b.tick, prevLabel)],
    ["Drills bought", num(t.drill_buy), t.drill_buy ? income(t.drill_buy, t.drill_buy_inr) + " at list price" : change(t.drill_buy, b.drill_buy, prevLabel)],
    ["Drill attempts started", num(t.drill_start), change(t.drill_start, b.drill_start, prevLabel)],
    ["Drill attempts finished", num(t.drill_done), t.drillAvg === null ? change(t.drill_done, b.drill_done, prevLabel) : "average " + t.drillAvg + "%"],
  ];
  let tileRows = "";
  for (let i = 0; i < tiles.length; i += 3) tileRows += `<tr>${tiles.slice(i, i + 3).map((x) => tile(...x)).join("")}</tr>`;

  const th = (s, left) => `<th style="font-family:${FONT};font-size:12px;font-weight:bold;color:${MUTED};text-align:${left ? "left" : "right"};padding:8px 4px;border-bottom:1px solid ${LINE}">${esc(s)}</th>`;
  const td = (s, left) => `<td style="font-family:${FONT};font-size:14px;color:${INK};text-align:${left ? "left" : "right"};padding:8px 4px;border-bottom:1px solid ${LINE}">${esc(s)}</td>`;
  const trackTable = r.tracks.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};border:1px solid ${LINE};border-radius:10px">` +
      `<tr>${th("Certification", true)}${th("Learners")}${th("Lessons")}${th("Videos")}${th("Mocks")}${th("Avg")}</tr>` +
      r.tracks.map((x) => `<tr>${td(TRACK_NAMES[x.track] || x.track, true)}${td(num(x.learn))}${td(num(x.tick))}${td(num(x.video))}${td(num(x.mock_done))}${td(x.avg === null ? "none" : x.avg + "%")}</tr>`).join("") +
      `</table>`
    : `<p style="font-family:${FONT};font-size:14px;color:${MUTED};margin:0">No study activity on this day.</p>`;

  const drillNote = `Last 14 days: ${plural(r.bought14, "drill", "drills")} bought` +
    (r.bought14 ? `, about ${income(r.bought14, r.inr14)} at list price before payment fees.` : ".");
  const drillTable = (r.drills.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};border:1px solid ${LINE};border-radius:10px">` +
      `<tr>${th("Drill", true)}${th("Buy page")}${th("Bought")}${th("Started")}${th("Finished")}${th("Avg")}</tr>` +
      r.drills.map((x) => `<tr>${td(TRACK_NAMES[x.track] || x.track, true)}${td(num(x.drill_view))}${td(num(x.drill_buy))}${td(num(x.drill_start))}${td(num(x.drill_done))}${td(x.drillAvg === null ? "none" : x.drillAvg + "%")}</tr>`).join("") +
      `</table>`
    : `<p style="font-family:${FONT};font-size:14px;color:${MUTED};margin:0">No drill pages opened, bought or taken on this day.</p>`) +
    `<p style="font-family:${FONT};font-size:13px;color:${MUTED};margin:8px 0 0">${esc(drillNote)}</p>`;

  const maxV = Math.max(...r.trend.map((x) => x.visitors));
  const trendTable = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};border:1px solid ${LINE};border-radius:10px;padding:6px 0">` +
    r.trend.map((x) => `<tr>` +
      `<td width="92" style="font-family:${FONT};font-size:12px;color:${x.day === r.day ? INK : MUTED};font-weight:${x.day === r.day ? "bold" : "normal"};padding:3px 8px 3px 14px;white-space:nowrap">${esc(dayName(x.day, { weekday: "short", day: "numeric", month: "short" }))}</td>` +
      `<td style="padding:3px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM}"><tr>${bar(x.visitors, maxV)}</tr></table></td>` +
      `<td width="44" style="font-family:${FONT};font-size:12px;color:${INK};text-align:right;padding:3px 8px">${num(x.visitors)}</td>` +
      `<td width="78" style="font-family:${FONT};font-size:12px;color:${MUTED};text-align:right;padding:3px 14px 3px 0;white-space:nowrap">${num(x.mocks)} mock${x.mocks === 1 ? "" : "s"}</td>` +
      `</tr>`).join("") + `</table>`;

  const pageTable = r.pages.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};border:1px solid ${LINE};border-radius:10px">` +
      `<tr>${th("Page", true)}${th("Views")}</tr>` +
      r.pages.map((p) => `<tr>${td(PAGE_NAMES[p.page] || p.page, true)}${td(num(p.n))}</tr>`).join("") + `</table>`
    : `<p style="font-family:${FONT};font-size:14px;color:${MUTED};margin:0">No pages viewed on this day.</p>`;

  const html = `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>` +
    `<body style="margin:0;padding:0;background:${CREAM}">` +
    `<div style="background:${CREAM};padding:16px 4px;font-family:${FONT};color:${INK}">` +
    `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:640px;margin:0 auto;background:#FFF8EC;border:1px solid ${LINE};border-radius:12px">` +
    `<tr><td style="background:#1D242F;border-radius:12px 12px 0 0;border-bottom:4px solid ${ORANGE};padding:14px 20px">` +
    `<table role="presentation" cellpadding="0" cellspacing="0"><tr>` +
    `<td style="vertical-align:middle"><img src="${SITE}/icons/icon-192.png" width="40" height="40" alt="" style="display:block;border:0;border-radius:8px"></td>` +
    `<td style="vertical-align:middle;padding-left:12px;font-family:${FONT};font-size:22px;font-weight:bold;color:#FFFFFF">Cert <span style="color:${ORANGE}">Prep</span></td>` +
    `<td style="vertical-align:middle;padding-left:14px;font-family:${FONT};font-size:13px;color:#DFE3EE">Daily dashboard</td>` +
    `</tr></table></td></tr>` +
    `<tr><td style="padding:20px 14px 6px">` +
    `<div style="font-family:${FONT};font-size:20px;font-weight:bold;color:${INK};padding:0 6px">${esc(longDay)}</div>` +
    `<div style="font-family:${FONT};font-size:13px;color:${MUTED};padding:2px 6px 10px">What happened on certprep.cardzo.co.in yesterday (UTC), compared with ${esc(dayName(r.prev, { weekday: "long" }))}.</div>` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tileRows}</table>` +
    `<div style="padding:0 6px">` +
    heading("By certification") + trackTable +
    heading("Timed exam drills (paid)") + drillTable +
    heading("Visitors, last 14 days") + trendTable +
    heading("Pages viewed") + pageTable +
    `</div></td></tr>` +
    `<tr><td style="padding:18px 20px 20px;font-family:${FONT};font-size:12px;line-height:18px;color:${MUTED}">` +
    `How this is counted: a visitor is one browser on one day; a learner opened the study notes or a study guide; ` +
    `videos opened counts each play or YouTube link pressed; drill figures come from drills.cardzo.co.in (a purchase is ` +
    `counted once, when it is linked to an account). The site keeps no cookies and sends no identifier, only ` +
    `anonymous totals, and browsers that ask not to be tracked are not counted. ` +
    `<a href="${SITE}/" style="color:${INK}">certprep.cardzo.co.in</a></td></tr>` +
    `</table></div></body></html>`;

  const text = [
    `Cert Prep daily dashboard: ${longDay} (UTC)`, "",
    ...tiles.map(([l, v, n]) => `${l}: ${v}${n ? ` (${n})` : ""}`), "",
    "By certification:",
    ...(r.tracks.length ? r.tracks.map((x) => `  ${TRACK_NAMES[x.track] || x.track}: ${x.learn} learners, ${x.tick} lessons ticked, ${x.video} videos, ${x.mock_done} mocks finished${x.avg === null ? "" : `, avg ${x.avg}%`}`) : ["  No study activity."]),
    "", "Timed exam drills (paid):",
    ...(r.drills.length ? r.drills.map((x) => `  ${TRACK_NAMES[x.track] || x.track}: ${x.drill_view} buy page views, ${x.drill_buy} bought, ${x.drill_start} started, ${x.drill_done} finished${x.drillAvg === null ? "" : `, avg ${x.drillAvg}%`}`) : ["  None on this day."]),
    "  " + drillNote,
    "", "Visitors, last 14 days:",
    ...r.trend.map((x) => `  ${dayName(x.day, { weekday: "short", day: "numeric", month: "short" })}: ${x.visitors} visitors, ${x.mocks} mocks`),
    "", "Pages viewed:",
    ...(r.pages.length ? r.pages.map((p) => `  ${PAGE_NAMES[p.page] || p.page}: ${p.n}`) : ["  None."]),
    "", "Anonymous totals only: no cookies, no identifiers. " + SITE + "/",
  ].join("\n");

  return { subject, html, text };
}
