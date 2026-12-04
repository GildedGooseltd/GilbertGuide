#!/usr/bin/env node
/**
 * Pre-publish gate for Gilbert Guide KPI surface.
 * Run from project-picker: npm run verify:guide
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const picker = path.resolve(root, "..");
const kpiPath = path.join(picker, "kpi-report.js");
const indexPath = path.join(picker, "index.html");
const metricsPath = path.join(picker, "metrics.html");

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function fail(msg) {
  console.error(`verify:guide FAIL: ${msg}`);
  process.exit(1);
}

try {
  execSync(`node --check ${JSON.stringify(kpiPath)}`, { stdio: "pipe" });
} catch {
  fail("kpi-report.js does not parse. Run node --check locally.");
}

const kpi = read(kpiPath);
const verMatch = kpi.match(/const RENDER_VER = "([^"]+)"/);
if (!verMatch) fail("RENDER_VER not found in kpi-report.js");
const ver = verMatch[1];

for (const [label, file] of [
  ["index.html", indexPath],
  ["metrics.html", metricsPath]
]) {
  const html = read(file);
  const scriptMatch = html.match(/kpi-report\.js\?v=([^"]+)"/);
  if (!scriptMatch) fail(`${label}: missing kpi-report.js?v= script tag`);
  if (scriptMatch[1] !== ver) {
    fail(`${label} cache-bust "${scriptMatch[1]}" does not match RENDER_VER "${ver}"`);
  }
}

console.log(`verify:guide OK · RENDER_VER ${ver} · syntax clean`);