/* certprep-pulse: anonymous daily totals for Cert Prep, and the owner's daily email.

   POST /e         one count from pulse.js on the site (text/plain JSON: {e, t, p, v}); answers 204 either way.
   GET  /preview   the report as HTML, for ?day=YYYY-MM-DD or yesterday. Needs "Authorization: Bearer <REPORT_KEY>".
   POST /send      sends that report now (a test or a resend; the morning email still goes). Same key.
   cron            02:30 UTC (08:00 India): sends yesterday's report once, then drops totals older than 400 days.
   DrillCounts     RPC entrypoint for the certprep-drills Worker, reachable only through its service binding (no
                   URL): count(ev, track, score) adds one drill page view, purchase, attempt start or finished
                   attempt to the same daily totals. No account, email or purchase number is passed or kept.

   Settings: REPORT_TO and REPORT_FROM in wrangler.toml; RESEND_API_KEY and REPORT_KEY are secrets. Nothing about the
   request (address, user agent, headers) is read or kept apart from the Origin check. */

import { WorkerEntrypoint } from "cloudflare:workers";
import { parseCount, parseDrill, countStatements, utcDay } from "./counts.mjs";
import { makeReport, sendReport } from "./send.mjs";

const SITE = "https://certprep.cardzo.co.in";
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export class DrillCounts extends WorkerEntrypoint {
  async count(ev, track, score) {
    const c = parseDrill(ev, track, score);
    if (!c) return false;
    await this.env.DB.batch(countStatements(this.env.DB, c, utcDay(new Date())));
    return true;
  }
}

async function keyOk(request, env) {
  const want = env.REPORT_KEY || "";
  const got = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  if (want.length < 24 || got.length !== want.length) return false;
  const enc = new TextEncoder();
  return crypto.subtle.timingSafeEqual(enc.encode(got), enc.encode(want));
}

const cors = { "Access-Control-Allow-Origin": SITE, "Access-Control-Allow-Methods": "POST", "Access-Control-Max-Age": "86400" };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/e") {
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
      if (request.method !== "POST") return new Response(null, { status: 405, headers: cors });
      const c = parseCount(await request.text(), request.headers.get("Origin"));
      if (c) await env.DB.batch(countStatements(env.DB, c, utcDay(new Date())));
      return new Response(null, { status: 204, headers: cors });
    }
    if (url.pathname === "/preview" || url.pathname === "/send") {
      if (!(await keyOk(request, env))) return new Response("Not found", { status: 404 });
      const day = DAY.test(url.searchParams.get("day") || "") ? url.searchParams.get("day") : utcDay(new Date(), -1);
      if (url.pathname === "/preview" && request.method === "GET") {
        const { html } = await makeReport(env, day);
        return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (url.pathname === "/send" && request.method === "POST") {
        try { return Response.json({ day, result: await sendReport(env, day) }); }
        catch (e) { return Response.json({ day, error: String(e.message || e) }, { status: 502 }); }
      }
      return new Response(null, { status: 405 });
    }
    return new Response("Not found", { status: 404 });
  },

  async scheduled(event, env, ctx) {
    const day = utcDay(new Date(event.scheduledTime), -1);
    const done = await env.DB.prepare("SELECT day FROM sent WHERE day = ?1").bind(day).first();
    if (!done) {
      const result = await sendReport(env, day);
      if (result === "sent") {
        await env.DB.prepare("INSERT INTO sent (day, at) VALUES (?1, ?2) ON CONFLICT (day) DO NOTHING")
          .bind(day, new Date().toISOString()).run();
      }
      console.log(`report ${day}: ${result}`);
    }
    await env.DB.prepare("DELETE FROM counts WHERE day < ?1").bind(utcDay(new Date(event.scheduledTime), -400)).run();
  },
};
