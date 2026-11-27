#!/usr/bin/env node
/**
 * speed-compare.js
 * Turns two speed runs into one before/after report: scores, load timings and the phone
 * screenshot for every page, side by side. The report is a single
 * HTML file with the pictures built in, so it can be emailed, shared or used for a case study.
 *
 *   npm run speed -- --label before          (before the changes)
 *   npm run speed -- --label after           (after the changes)
 *   npm run speed:compare -- client/speed/before client/speed/after
 *   npm run speed:compare -- client/speed/before client/speed/after --title "Glass City Tree Service"
 *
 * Writes client/speed/compare-<before>-vs-<after>.html (or --out <file>).
 */

import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const [beforeDir, afterDir] = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")));
if (!beforeDir || !afterDir) {
  console.error("Usage: npm run speed:compare -- client/speed/before client/speed/after [--title \"Business name\"] [--out report.html]");
  process.exit(1);
}
const load = (dir) => {
  const f = path.join(dir, "summary.json");
  if (!fs.existsSync(f)) {
    console.error(`No summary.json in ${dir}. Run npm run speed -- --label <name> first.`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(f, "utf8"));
};
const A = load(beforeDir);
const B = load(afterDir);
const title = opt("--title", "Website speed");
const out = path.resolve(opt("--out", path.join("client/speed", `compare-${path.basename(beforeDir)}-vs-${path.basename(afterDir)}.html`)));

const CATS = [["performance", "Speed"], ["accessibility", "Accessibility"], ["best-practices", "Best practices"], ["seo", "SEO"]];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const img = (dir, file) => {
  if (!file || !fs.existsSync(path.join(dir, file))) return "";
  const ext = path.extname(file).slice(1).replace("jpg", "jpeg");
  return `data:image/${ext};base64,${fs.readFileSync(path.join(dir, file)).toString("base64")}`;
};
const color = (n) => (n >= 90 ? "#0a7f3f" : n >= 50 ? "#b45309" : "#b91c1c");
const secs = (ms) => (ms == null ? "-" : `${(ms / 1000).toFixed(1)} s`);
const fmt = (k, m) => (!m || m.value == null ? "-" : k === "cumulative-layout-shift" ? m.value.toFixed(3) : k === "total-blocking-time" ? `${Math.round(m.value)} ms` : secs(m.value));

const afterByUrl = Object.fromEntries(B.pages.map((p) => [p.url, p]));
const pairs = A.pages.filter((p) => afterByUrl[p.url]).map((a) => ({ a, b: afterByUrl[a.url] }));
if (!pairs.length) {
  console.error("The two runs have no pages in common. Use the same --pages (or none) for both runs.");
  process.exit(1);
}
const avg = (side, c) => Math.round(pairs.reduce((s, p) => s + p[side].median[c], 0) / pairs.length);
const lcpA = pairs.reduce((s, p) => s + (p.a.metrics?.["largest-contentful-paint"]?.value ?? 0), 0) / pairs.length;
const lcpB = pairs.reduce((s, p) => s + (p.b.metrics?.["largest-contentful-paint"]?.value ?? 0), 0) / pairs.length;

const scoreCell = (n, prev) => {
  const d = prev == null ? "" : n - prev;
  return `<span class="score" style="color:${color(n)}">${n}</span>${d ? `<span class="delta ${d > 0 ? "up" : "down"}">${d > 0 ? "+" : ""}${d}</span>` : ""}`;
};

const pageBlocks = pairs.map(({ a, b }) => `
  <section class="page">
    <h2>${esc(a.url === "/" ? "Home page" : a.url)}</h2>
    <table>
      <thead><tr><th></th>${CATS.map(([, l]) => `<th>${l}</th>`).join("")}</tr></thead>
      <tbody>
        <tr><td>Before</td>${CATS.map(([c]) => `<td>${scoreCell(a.median[c])}</td>`).join("")}</tr>
        <tr><td>After</td>${CATS.map(([c]) => `<td>${scoreCell(b.median[c], a.median[c])}</td>`).join("")}</tr>
      </tbody>
    </table>
    <table class="metrics">
      <thead><tr><th>Timing (phone, slow 4G)</th><th>Before</th><th>After</th></tr></thead>
      <tbody>${Object.keys(a.metrics ?? {}).map((k) => `<tr><td>${esc(a.metrics[k].label)}</td><td>${fmt(k, a.metrics[k])}</td><td><b>${fmt(k, b.metrics?.[k])}</b></td></tr>`).join("")}</tbody>
    </table>
    <div class="shots">
      <figure><figcaption>Before</figcaption>${img(beforeDir, a.screenshot) ? `<img src="${img(beforeDir, a.screenshot)}" alt="Phone screenshot before">` : "<p>No screenshot</p>"}</figure>
      <figure><figcaption>After</figcaption>${img(afterDir, b.screenshot) ? `<img src="${img(afterDir, b.screenshot)}" alt="Phone screenshot after">` : "<p>No screenshot</p>"}</figure>
    </div>
  </section>`).join("\n");

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}: before and after</title>
<style>
  :root { --ink:#0f172a; --muted:#64748b; --line:#e2e8f0; --bg:#f8fafc; }
  * { box-sizing: border-box; }
  body { margin:0; font:16px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; color:var(--ink); background:var(--bg); }
  main { max-width: 980px; margin: 0 auto; padding: 32px 20px 64px; }
  h1 { font-size: 30px; margin: 0 0 4px; } h2 { font-size: 21px; margin: 0 0 14px; } h3 { font-size: 15px; color: var(--muted); margin: 20px 0 8px; font-weight: 600; }
  .sub { color: var(--muted); margin: 0 0 24px; }
  .hero { display:grid; grid-template-columns: repeat(auto-fit, minmax(200px,1fr)); gap: 14px; margin-bottom: 28px; }
  .card { background:#fff; border:1px solid var(--line); border-radius: 14px; padding: 18px; }
  .card .k { color: var(--muted); font-size: 13px; } .card .v { font-size: 30px; font-weight: 750; }
  .page { background:#fff; border:1px solid var(--line); border-radius: 16px; padding: 22px; margin: 0 0 22px; }
  table { width:100%; border-collapse: collapse; margin: 0 0 14px; font-size: 15px; }
  th, td { text-align:left; padding: 8px 10px; border-bottom: 1px solid var(--line); } th { color: var(--muted); font-weight: 600; font-size: 13px; }
  .score { font-weight: 750; font-size: 18px; } .delta { font-size: 13px; margin-left: 6px; font-weight: 650; } .up { color:#0a7f3f; } .down { color:#b91c1c; }
  .shots { display:grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  figure { margin:0; } figcaption { font-weight: 650; margin-bottom: 6px; }
  .shots img { width:100%; max-width: 300px; border: 1px solid var(--line); border-radius: 12px; display:block; }
  footer { color: var(--muted); font-size: 13px; }
</style></head>
<body><main>
  <h1>${esc(title)}: before and after</h1>
  <p class="sub">Google Lighthouse, mobile phone on a slow 4G connection, median of ${A.runs ?? 3} runs per page. Before: ${esc(A.date?.slice(0, 10) ?? "")}${A.commit ? ` (${esc(A.commit)})` : ""}. After: ${esc(B.date?.slice(0, 10) ?? "")}${B.commit ? ` (${esc(B.commit)})` : ""}.</p>
  <div class="hero">
    <div class="card"><div class="k">Average speed score</div><div class="v">${avg("a", "performance")} → <span style="color:${color(avg("b", "performance"))}">${avg("b", "performance")}</span></div></div>
    <div class="card"><div class="k">Main content shown (average)</div><div class="v">${secs(lcpA)} → ${secs(lcpB)}</div></div>
    <div class="card"><div class="k">Pages tested</div><div class="v">${pairs.length}</div></div>
  </div>
  ${pageBlocks}
  <footer>${A.blocked?.length || B.blocked?.length ? `Third-party widgets left out of the test: ${esc([...new Set([...(A.blocked ?? []), ...(B.blocked ?? [])])].join(", "))}. ` : ""}Scores are lab measurements and vary a few points between runs.</footer>
</main></body></html>`;

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`Report: ${path.relative(process.cwd(), out)}`);
for (const { a, b } of pairs) console.log(`  ${a.url.padEnd(40)} speed ${a.median.performance} -> ${b.median.performance}`);
