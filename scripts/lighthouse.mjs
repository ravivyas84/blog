#!/usr/bin/env node
// Runs mobile Lighthouse several times per URL and reports the median of each metric.
//
// Usage:
//   node scripts/lighthouse.mjs [--base https://ravivyas.com] [--runs 3] [--label baseline] [path ...]
//
// --base   Origin to test (production, a Vercel preview, or http://localhost:4321 from `npm run preview`).
// --runs   Runs per URL (default 3). The median is reported so one noisy run doesn't skew the result.
// --label  Name for the saved results file in perf/ (default: "run").
// path     Paths to test. Defaults to the homepage, the sample article and an image-heavy older post.
//
// Lighthouse is run through `npx` so it is not a dependency of the site build.
// Set CHROME_PATH to use a specific Chrome/Chromium binary.

import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const LIGHTHOUSE_VERSION = '13.7.0';
const DEFAULT_PATHS = [
  '/',
  '/2026/02/22/something-big-is-happening-notes-from-my-world/',
  '/2026/05/03/ide-as-thinking-harness/',
];

const args = process.argv.slice(2);
const opts = { base: 'https://ravivyas.com', runs: 3, label: 'run', paths: [] };
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--base') opts.base = args[++i];
  else if (arg === '--runs') opts.runs = Number(args[++i]);
  else if (arg === '--label') opts.label = args[++i];
  else opts.paths.push(arg);
}
if (opts.paths.length === 0) opts.paths = DEFAULT_PATHS;

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

function summarize(lhr) {
  const audit = (id) => lhr.audits[id]?.numericValue ?? NaN;
  const requests = lhr.audits['network-requests']?.details?.items ?? [];
  const bytesOf = (filter) =>
    requests.filter(filter).reduce((sum, item) => sum + (item.transferSize ?? 0), 0);

  return {
    score: Math.round((lhr.categories.performance.score ?? 0) * 100),
    fcpMs: audit('first-contentful-paint'),
    lcpMs: audit('largest-contentful-paint'),
    tbtMs: audit('total-blocking-time'),
    cls: audit('cumulative-layout-shift'),
    totalKiB: bytesOf(() => true) / 1024,
    fontKiB: bytesOf((item) => item.resourceType === 'Font') / 1024,
    requests: requests.length,
  };
}

function runOnce(url, outDir, index) {
  const outPath = join(outDir, `run-${index}.json`);
  const chromeFlags = '--headless=new --no-sandbox --disable-dev-shm-usage';
  execFileSync(
    'npx',
    [
      '--yes',
      `lighthouse@${LIGHTHOUSE_VERSION}`,
      url,
      '--only-categories=performance',
      '--output=json',
      `--output-path=${outPath}`,
      `--chrome-flags=${chromeFlags}`,
      '--quiet',
    ],
    { stdio: ['ignore', 'ignore', 'inherit'] },
  );
  return JSON.parse(readFileSync(outPath, 'utf8'));
}

const results = {};
const scratch = mkdtempSync(join(tmpdir(), 'lighthouse-'));

try {
  for (const path of opts.paths) {
    const url = new URL(path, opts.base).toString();
    const runs = [];
    for (let i = 0; i < opts.runs; i += 1) {
      process.stderr.write(`${url} run ${i + 1}/${opts.runs}\n`);
      runs.push(summarize(runOnce(url, scratch, i)));
    }
    const keys = Object.keys(runs[0]);
    results[path] = Object.fromEntries(keys.map((key) => [key, median(runs.map((run) => run[key]))]));
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

const fmt = (value, digits = 0) => (Number.isFinite(value) ? value.toFixed(digits) : 'n/a');
const header = '| Page | Score | FCP (s) | LCP (s) | TBT (ms) | CLS | Total (KiB) | Fonts (KiB) | Requests |';
const lines = [header, '|---|---|---|---|---|---|---|---|---|'];
for (const [path, r] of Object.entries(results)) {
  lines.push(
    `| ${path} | ${r.score} | ${fmt(r.fcpMs / 1000, 2)} | ${fmt(r.lcpMs / 1000, 2)} | ${fmt(r.tbtMs)} | ${fmt(r.cls, 3)} | ${fmt(r.totalKiB)} | ${fmt(r.fontKiB)} | ${r.requests} |`,
  );
}
const table = lines.join('\n');
console.log(`\nMobile Lighthouse ${LIGHTHOUSE_VERSION}, median of ${opts.runs} runs, ${opts.base}\n`);
console.log(table);

mkdirSync('perf', { recursive: true });
const outFile = join('perf', `${opts.label}.json`);
writeFileSync(
  outFile,
  `${JSON.stringify({ label: opts.label, base: opts.base, runs: opts.runs, date: new Date().toISOString(), results }, null, 2)}\n`,
);
console.log(`\nSaved ${outFile}`);
