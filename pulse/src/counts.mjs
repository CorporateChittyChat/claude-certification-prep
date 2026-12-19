/* Checks one count sent by pulse.js. Only known event names, track ids and page names get through, so the table
   holds nothing but small totals: no IP address, no user agent, no identifier of any kind is read or stored. */

export const EVENTS = ["view", "visit", "learn", "tick", "flash", "video", "mock_start", "mock_done"];
export const TRACKS = ["", "ccao-f", "ccdv-f", "ccdv-p", "ccar-f", "ccar-p"];
/* Counted by the certprep-drills Worker: its buy page shown, a purchase linked to an account (once per purchase),
   an attempt started, an attempt finished (with its percentage score). A purchase paid in rupees through Razorpay is
   counted under drill_buy and again under drill_buy_inr, so the report can price it at Rs 499. */
export const DRILL_EVENTS = ["drill_view", "drill_buy", "drill_buy_inr", "drill_start", "drill_done"];
export const DRILL_TRACKS = ["ccdv-f", "ccdv-p", "ccar-f", "ccar-p"];
export const PAGES = ["", "home", "journey", "learn", "videos", "flashcards", "read", "mock", "404", "other"];

const ORIGIN = /^https:\/\/certprep\.cardzo\.co\.in$/;

/** Returns {ev, track, page, n} for a valid count, or null. `n` is 1, or the score (0-100) for a finished mock. */
export function parseCount(body, origin) {
  if (!ORIGIN.test(origin || "")) return null;
  if (typeof body !== "string" || body.length > 200) return null;
  let m;
  try { m = JSON.parse(body); } catch { return null; }
  if (!m || typeof m !== "object") return null;
  const ev = m.e, track = m.t ?? "", page = m.p ?? "";
  if (!EVENTS.includes(ev) || !TRACKS.includes(track) || !PAGES.includes(page)) return null;
  const out = { ev, track, page, n: 1 };
  if (ev === "mock_done") {
    const v = Number(m.v);
    if (!Number.isInteger(v) || v < 0 || v > 100) return null;
    out.score = v;
  }
  return out;
}

/** Returns {ev, track, page, n} (and score for a finished attempt) for a valid drill count, or null. */
export function parseDrill(ev, track, score) {
  if (!DRILL_EVENTS.includes(ev) || !DRILL_TRACKS.includes(track)) return null;
  const out = { ev, track, page: "", n: 1 };
  if (ev === "drill_done") {
    const v = Number(score);
    if (!Number.isInteger(v) || v < 0 || v > 100) return null;
    out.score = v;
  }
  return out;
}

/** The UTC day, as YYYY-MM-DD, `offset` days from `date`. */
export function utcDay(date, offset = 0) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + offset));
  return d.toISOString().slice(0, 10);
}

/** Statements that add one count (and a finished mock's or drill's score) to today's totals. */
export function countStatements(db, c, day) {
  const sql = "INSERT INTO counts (day, ev, track, page, n) VALUES (?1, ?2, ?3, ?4, ?5) " +
    "ON CONFLICT (day, ev, track, page) DO UPDATE SET n = n + excluded.n";
  const out = [db.prepare(sql).bind(day, c.ev, c.track, c.page, 1)];
  const scoreEv = c.ev === "drill_done" ? "drill_score" : "score";
  if (c.score !== undefined) out.push(db.prepare(sql).bind(day, scoreEv, c.track, c.page, c.score));
  return out;
}
