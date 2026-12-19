import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCount, parseDrill, countStatements, utcDay } from "../src/counts.mjs";
import { buildReport, renderReport } from "../src/report.mjs";
import { sendReport } from "../src/send.mjs";

const O = "https://certprep.cardzo.co.in";

test("parseCount accepts known counts from the site only", () => {
  assert.deepEqual(parseCount('{"e":"visit"}', O), { ev: "visit", track: "", page: "", n: 1 });
  assert.deepEqual(parseCount('{"e":"view","t":"ccdv-f","p":"learn"}', O), { ev: "view", track: "ccdv-f", page: "learn", n: 1 });
  assert.deepEqual(parseCount('{"e":"mock_done","t":"ccar-f","p":"mock","v":80}', O),
    { ev: "mock_done", track: "ccar-f", page: "mock", n: 1, score: 80 });
  assert.equal(parseCount('{"e":"visit"}', "https://evil.example"), null);
  assert.equal(parseCount('{"e":"visit"}', null), null);
  assert.equal(parseCount('{"e":"drop table"}', O), null);
  assert.equal(parseCount('{"e":"view","t":"<script>"}', O), null);
  assert.equal(parseCount('{"e":"view","p":"/secret"}', O), null);
  assert.equal(parseCount('{"e":"mock_done","v":101}', O), null);
  assert.equal(parseCount('{"e":"mock_done","v":5.5}', O), null);
  assert.equal(parseCount('{"e":"mock_done"}', O), null);
  assert.equal(parseCount("not json", O), null);
  assert.equal(parseCount("x".repeat(201), O), null);
});

test("ccdv-p counts from the site are kept", () => {
  assert.deepEqual(parseCount('{"e":"learn","t":"ccdv-p","p":"learn"}', O), { ev: "learn", track: "ccdv-p", page: "learn", n: 1 });
});

test("parseDrill accepts the four drill counts for the four drills only", () => {
  assert.deepEqual(parseDrill("drill_buy", "ccar-f"), { ev: "drill_buy", track: "ccar-f", page: "", n: 1 });
  assert.deepEqual(parseDrill("drill_view", "ccdv-p"), { ev: "drill_view", track: "ccdv-p", page: "", n: 1 });
  assert.deepEqual(parseDrill("drill_done", "ccdv-f", 64), { ev: "drill_done", track: "ccdv-f", page: "", n: 1, score: 64 });
  assert.equal(parseDrill("drill_done", "ccdv-f"), null);
  assert.equal(parseDrill("drill_done", "ccdv-f", 101), null);
  assert.equal(parseDrill("drill_buy", "ccao-f"), null);
  assert.equal(parseDrill("visit", "ccar-f"), null);
  assert.equal(parseDrill("drill_buy", "alice@example.com"), null);
});

test("a finished drill adds its score under drill_score, not the mock average", () => {
  const binds = [];
  const db = { prepare: () => ({ bind: (...a) => { binds.push(a); return a; } }) };
  countStatements(db, parseDrill("drill_done", "ccar-f", 70), "2026-12-09");
  assert.deepEqual(binds.map((b) => b[1]), ["drill_done", "drill_score"]);
  assert.equal(binds[1][4], 70);
});

test("the DrillCounts entrypoint stores valid counts and refuses junk", async () => {
  const { DrillCounts } = await import("../src/index.mjs");
  const batches = [];
  const env = { DB: { prepare: () => ({ bind: (...a) => a }), batch: async (st) => { batches.push(st); } } };
  const rpc = new DrillCounts({}, env);
  assert.equal(await rpc.count("drill_buy", "ccdv-f"), true);
  assert.equal(await rpc.count("drill_buy", "nope"), false);
  assert.equal(batches.length, 1);
  assert.equal(batches[0][0][1], "drill_buy");
});

test("utcDay steps across month ends", () => {
  assert.equal(utcDay(new Date("2026-12-01T01:00:00Z"), -1), "2026-11-30");
  assert.equal(utcDay(new Date("2026-12-07T23:59:59Z")), "2026-12-07");
});

const rows = [
  { day: "2026-12-06", ev: "visit", track: "", page: "", n: 120 },
  { day: "2026-12-06", ev: "view", track: "", page: "home", n: 150 },
  { day: "2026-12-06", ev: "view", track: "ccdv-f", page: "learn", n: 90 },
  { day: "2026-12-06", ev: "learn", track: "ccdv-f", page: "learn", n: 40 },
  { day: "2026-12-06", ev: "learn", track: "ccar-f", page: "read", n: 12 },
  { day: "2026-12-06", ev: "mock_start", track: "ccdv-f", page: "mock", n: 10 },
  { day: "2026-12-06", ev: "mock_done", track: "ccdv-f", page: "mock", n: 4 },
  { day: "2026-12-06", ev: "score", track: "ccdv-f", page: "mock", n: 290 },
  { day: "2026-12-06", ev: "video", track: "ccar-f", page: "videos", n: 7 },
  { day: "2026-12-05", ev: "visit", track: "", page: "", n: 100 },
  { day: "2026-12-05", ev: "mock_done", track: "ccdv-f", page: "mock", n: 2 },
  { day: "2026-12-05", ev: "score", track: "ccdv-f", page: "mock", n: 140 },
  { day: "2026-11-23", ev: "visit", track: "", page: "", n: 30 },
];
const drillRows = [
  ...rows,
  { day: "2026-12-06", ev: "drill_view", track: "ccar-f", page: "", n: 9 },
  { day: "2026-12-06", ev: "drill_buy", track: "ccar-f", page: "", n: 2 },
  { day: "2026-12-06", ev: "drill_start", track: "ccar-f", page: "", n: 3 },
  { day: "2026-12-06", ev: "drill_done", track: "ccar-f", page: "", n: 2 },
  { day: "2026-12-06", ev: "drill_score", track: "ccar-f", page: "", n: 150 },
  { day: "2026-12-06", ev: "drill_view", track: "ccdv-p", page: "", n: 1 },
  { day: "2026-12-01", ev: "drill_buy", track: "ccdv-f", page: "", n: 1 },
];

test("drills: bought and taken show in the tiles, their own table, the subject and the 14-day total", () => {
  const r = buildReport(drillRows, "2026-12-06");
  assert.equal(r.today.drill_buy, 2);
  assert.equal(r.today.drillAvg, 75);
  assert.deepEqual(r.drills.map((x) => x.track), ["ccdv-p", "ccar-f"]);
  assert.deepEqual(r.tracks.map((t) => t.track), ["ccar-f", "ccdv-f"]); // drill counts stay out of the study table
  assert.equal(r.bought14, 3);
  assert.equal(r.today.avg, 73); // the mock average is unchanged
  const { subject, html, text } = renderReport(r);
  assert.equal(subject, "Cert Prep, Sun 6 Dec: 120 visitors, 4 mock exams finished, 2 drills bought");
  assert.match(html, /Timed exam drills \(paid\)/);
  assert.match(html, /Drills bought[\s\S]*US\$19\.98 at list price/);
  assert.match(html, /CCDV-P Developer Pro/);
  assert.match(html, /Last 14 days: 3 drills bought, about US\$29\.97/);
  assert.match(text, /CCAR-F Architect: 9 buy page views, 2 bought, 3 started, 2 finished, avg 75%/);
});

test("buildReport totals the day, its tracks, pages and 14-day trend", () => {
  const r = buildReport(rows, "2026-12-06");
  assert.equal(r.today.visit, 120);
  assert.equal(r.today.view, 240);
  assert.equal(r.today.learn, 52);
  assert.equal(r.today.avg, 73); // 290 / 4 = 72.5
  assert.equal(r.before.avg, 70);
  assert.deepEqual(r.tracks.map((t) => t.track), ["ccar-f", "ccdv-f"]);
  assert.deepEqual(r.pages, [{ page: "home", n: 150 }, { page: "learn", n: 90 }]);
  assert.equal(r.trend.length, 14);
  assert.equal(r.trend[0].day, "2026-11-23");
  assert.equal(r.trend[0].visitors, 30);
  assert.equal(r.trend[13].visitors, 120);
});

test("renderReport makes a subject, safe HTML with the logo, and a text copy", () => {
  const { subject, html, text } = renderReport(buildReport(rows, "2026-12-06"));
  assert.equal(subject, "Cert Prep, Sun 6 Dec: 120 visitors, 4 mock exams finished");
  assert.match(html, /https:\/\/certprep\.cardzo\.co\.in\/icons\/icon-192\.png/);
  assert.match(html, /\+20 vs Sat/);
  assert.match(html, /\+3 pts vs Sat/);
  assert.match(html, /CCDV-F Developer/);
  assert.doesNotMatch(html, /<script/i);
  assert.match(text, /Visitors: 120 \(\+20 vs Sat\)/);
});

test("renderReport copes with an empty day", () => {
  const { subject, html } = renderReport(buildReport([], "2026-12-06"));
  assert.equal(subject, "Cert Prep, Sun 6 Dec: 0 visitors, 0 mock exams finished");
  assert.match(html, /No study activity on this day/);
  assert.match(html, /Average mock score[\s\S]*none/);
  assert.match(html, /No drill pages opened, bought or taken on this day/);
});

function fakeDb(data) {
  const sent = [];
  return {
    sent,
    prepare(sql) {
      return {
        bind(...args) {
          return {
            all: async () => ({ results: data.filter((r) => r.day >= args[0] && r.day <= args[1]) }),
            run: async () => { if (/INSERT INTO sent/.test(sql)) sent.push(args[0]); },
          };
        },
      };
    },
  };
}

test("sendReport posts to Resend without marking the day sent", async () => {
  const db = fakeDb(rows);
  const calls = [];
  const env = { DB: db, RESEND_API_KEY: "re_test", REPORT_TO: "hello@cardzo.co.in", REPORT_FROM: "Cert Prep <reports@hirevelle.cardzo.co.in>" };
  const result = await sendReport(env, "2026-12-06", async (url, init) => { calls.push({ url, init }); return new Response("{}", { status: 200 }); });
  assert.equal(result, "sent");
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  const body = JSON.parse(calls[0].init.body);
  assert.deepEqual(body.to, ["hello@cardzo.co.in"]);
  assert.match(body.subject, /120 visitors/);
  assert.deepEqual(db.sent, []);
});

test("sendReport is off without a key, and throws when Resend refuses", async () => {
  assert.equal(await sendReport({ DB: fakeDb([]), REPORT_TO: "a@b.c", REPORT_FROM: "x@y.z" }, "2026-12-06"), "off");
  const env = { DB: fakeDb([]), RESEND_API_KEY: "re_x", REPORT_TO: "a@b.c", REPORT_FROM: "x@y.z" };
  await assert.rejects(sendReport(env, "2026-12-06", async () => new Response("bad", { status: 403 })), /Resend said 403/);
});

test("the morning run sends yesterday once and marks it sent", async () => {
  const { default: worker } = await import("../src/index.mjs");
  const sentDays = new Set(), calls = [];
  const db = {
    prepare(sql) {
      return { bind: (...a) => ({
        first: async () => (sentDays.has(a[0]) ? { day: a[0] } : null),
        all: async () => ({ results: [] }),
        run: async () => { if (/INSERT INTO sent/.test(sql)) sentDays.add(a[0]); },
      }) };
    },
  };
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => { calls.push(url); return new Response("{}", { status: 200 }); };
  try {
    const env = { DB: db, RESEND_API_KEY: "re_x", REPORT_TO: "a@b.c", REPORT_FROM: "x@y.z" };
    const ev = { scheduledTime: Date.parse("2026-12-08T02:30:00Z") };
    await worker.scheduled(ev, env, {});
    await worker.scheduled(ev, env, {});
    assert.equal(calls.length, 1);
    assert.deepEqual([...sentDays], ["2026-12-07"]);
  } finally { globalThis.fetch = realFetch; }
});

test("drills paid in rupees through Razorpay are priced at Rs 499, the rest at the dollar price", () => {
  assert.deepEqual(parseDrill("drill_buy_inr", "ccar-f"), { ev: "drill_buy_inr", track: "ccar-f", page: "", n: 1 });
  const r = buildReport([...drillRows, { day: "2026-12-06", ev: "drill_buy_inr", track: "ccar-f", page: "", n: 1 },
    { day: "2026-12-01", ev: "drill_buy_inr", track: "ccdv-f", page: "", n: 1 }], "2026-12-06");
  assert.equal(r.today.drill_buy, 2); // a rupee sale is still one drill bought, not two
  const { subject, html } = renderReport(r);
  assert.match(subject, /2 drills bought$/);
  assert.match(html, /Drills bought[\s\S]*US\$9\.99 \+ ₹499 at list price/);
  assert.match(html, /Last 14 days: 3 drills bought, about US\$9\.99 \+ ₹998 at list price before payment fees\./);
});
