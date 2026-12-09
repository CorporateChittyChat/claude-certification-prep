/* Builds the daily report from D1 and sends it through Resend. Kept apart from index.mjs so the tests can load it
   under plain Node (index.mjs imports cloudflare:workers for the drill entrypoint). */

import { utcDay } from "./counts.mjs";
import { buildReport, renderReport } from "./report.mjs";

async function loadRows(env, day) {
  const from = utcDay(new Date(day + "T00:00:00Z"), -13);
  const { results } = await env.DB.prepare("SELECT day, ev, track, page, n FROM counts WHERE day BETWEEN ?1 AND ?2")
    .bind(from, day).all();
  return results;
}

export async function makeReport(env, day) {
  return renderReport(buildReport(await loadRows(env, day), day));
}

export async function sendReport(env, day, fetchImpl = fetch) {
  if (!env.RESEND_API_KEY || !env.REPORT_TO || !env.REPORT_FROM) return "off";
  const { subject, html, text } = await makeReport(env, day);
  const res = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.REPORT_FROM, to: [env.REPORT_TO], subject, html, text }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Resend said ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return "sent";
}
