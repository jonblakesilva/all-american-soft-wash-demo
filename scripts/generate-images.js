#!/usr/bin/env node
/**
 * generate-images.js
 * AI images for empty image slots, through fal.ai. Saves PNG masters; convert them
 * to WebP afterwards with `npm run images -- client/images/masters`.
 *
 * Needs FAL_KEY (fal.ai > Dashboard > Keys) in your shell or in a .env file (git-ignored).
 *
 * One image:
 *   npm run gen-images -- "<prompt>" client/images/masters/home-hero.png [--ratio 16:9] [--model flux]
 * A batch (one slot per line, "slot-name|ratio|scene"):
 *   npm run gen-images -- --batch client/images/slots.txt --style "<style block>"
 *
 * Models: nano-banana-pro (default, Google Gemini 3 Pro Image, about $0.15 per image)
 *         nano-banana-2 (faster) and flux (FLUX.2 [pro], about $0.03 per image).
 * Any other fal model id also works with --model.
 * Ratios: 16:9, 3:2, 4:3, 1:1, 3:4, 9:16. Default 4:3.
 *
 * Adapted from fal-image.mjs in NicoSKOOL/99-website (MIT).
 */

import fs from "fs";
import path from "path";

const MODELS = {
  "nano-banana-pro": "fal-ai/nano-banana-pro",
  "nano-banana-2": "fal-ai/nano-banana-2",
  flux: "fal-ai/flux-2-pro",
};
const FLUX_SIZES = {
  "16:9": "landscape_16_9",
  "3:2": "landscape_4_3",
  "4:3": "landscape_4_3",
  "1:1": "square_hd",
  "3:4": "portrait_4_3",
  "9:16": "portrait_16_9",
};

function loadKey() {
  if (process.env.FAL_KEY) return process.env.FAL_KEY;
  for (let dir = process.cwd(); ; dir = path.dirname(dir)) {
    const f = path.join(dir, ".env");
    const m = fs.existsSync(f) && fs.readFileSync(f, "utf8").match(/^FAL_KEY=["']?([^"'\n]+)/m);
    if (m) return m[1].trim();
    if (path.dirname(dir) === dir) break;
  }
  throw new Error("FAL_KEY not set. Get a key at fal.ai, then add FAL_KEY=... to a .env file in this folder.");
}

export function buildInput(model, prompt, ratio) {
  const id = MODELS[model] || model;
  if (/nano-banana|gemini/.test(id)) {
    return { id, input: { prompt, num_images: 1, aspect_ratio: ratio, resolution: "2K", output_format: "png" } };
  }
  return { id, input: { prompt, num_images: 1, image_size: FLUX_SIZES[ratio] || "landscape_4_3", output_format: "png" } };
}

export async function generateImage({ prompt, out, ratio = "4:3", model = "nano-banana-pro", key = loadKey(), fetchImpl = fetch, pollMs = 2500 }) {
  const { id, input } = buildInput(model, prompt, ratio);
  const headers = { Authorization: `Key ${key}`, "Content-Type": "application/json" };
  const sub = await fetchImpl(`https://queue.fal.run/${id}`, { method: "POST", headers, body: JSON.stringify(input) });
  if (!sub.ok) throw new Error(`submit ${sub.status}: ${await sub.text()}`);
  const { status_url, response_url, request_id } = await sub.json();
  for (const t0 = Date.now(); ;) {
    if (pollMs) await new Promise((r) => setTimeout(r, pollMs));
    const st = await (await fetchImpl(status_url, { headers })).json();
    if (st.status === "COMPLETED") break;
    if (st.status === "FAILED" || st.error) throw new Error(`generation failed: ${JSON.stringify(st).slice(0, 200)}`);
    if (Date.now() - t0 > 600000) throw new Error("generation timed out after 10 minutes");
  }
  const res = await fetchImpl(response_url, { headers });
  if (!res.ok) throw new Error(`result ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const img = data.images?.[0];
  if (!img?.url) throw new Error(`no image in response: ${JSON.stringify(data).slice(0, 200)}`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(await (await fetchImpl(img.url)).arrayBuffer()));
  return { file: out, model: id, request_id, prompt, ratio };
}

// Batch: 4 at a time. The manifest (prompt, model, file per slot) is written once at the end
// so you can redo one slot later with the same prompt.
export async function runBatch({ slotsText, style = "", outDir, manifest, model, concurrency = 4, ...opts }) {
  const slots = slotsText.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => l.split("|").map((s) => s.trim()));
  const rows = [];
  let failed = 0;
  const queue = [...slots];
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (queue.length) {
        const [slot, ratio, scene] = queue.shift();
        const prompt = style ? `${scene}. ${style}` : scene;
        try {
          const r = await generateImage({ ...opts, model, prompt, ratio: ratio || "4:3", out: path.join(outDir, `${slot}.png`) });
          rows.push({ slot, ...r, date: new Date().toISOString() });
          console.log(`ok   ${slot}`);
        } catch (e) {
          failed++;
          console.log(`FAIL ${slot}: ${e.message.slice(0, 160)}`);
        }
      }
    }),
  );
  const old = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, "utf8")) : [];
  const done = new Set(rows.map((r) => r.slot));
  fs.mkdirSync(path.dirname(manifest), { recursive: true });
  fs.writeFileSync(manifest, JSON.stringify([...old.filter((r) => !done.has(r.slot)), ...rows], null, 2));
  return { ok: rows.length, failed };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const a = process.argv.slice(2);
  const opt = (n, d) => (a.includes(n) ? a[a.indexOf(n) + 1] : d);
  const model = opt("--model", "nano-banana-pro");
  try {
    if (a.includes("--batch")) {
      const r = await runBatch({
        slotsText: fs.readFileSync(opt("--batch"), "utf8"),
        style: opt("--style", ""),
        outDir: opt("--out", "client/images/masters"),
        manifest: opt("--manifest", "client/images/manifest.json"),
        model,
      });
      console.log(`\n${r.ok} generated, ${r.failed} failed. Next: npm run images -- client/images/masters`);
      process.exit(r.failed ? 1 : 0);
    }
    const [prompt, out] = a.filter((x, i) => !x.startsWith("--") && !a[i - 1]?.startsWith("--"));
    if (!prompt || !out) {
      console.error('Usage: npm run gen-images -- "<prompt>" client/images/masters/name.png [--ratio 4:3] [--model flux]\n   or: npm run gen-images -- --batch client/images/slots.txt --style "<style block>"');
      process.exit(1);
    }
    const r = await generateImage({ prompt, out, ratio: opt("--ratio", "4:3"), model });
    console.log(`saved ${r.file} (${r.model})`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
