/**
 * Apply Guide Overview chips from content/status-chips.csv at build time.
 * CSV columns: project,bullet,status,pct
 */
import fs from "fs";
import path from "path";

function emojiForStatus(status, prevEmoji) {
  const s = String(status || "")
    .trim()
    .toLowerCase();
  if (s === "none" || s === "remove" || s === "waiting") return "";
  if (s === "wip") return "🚧";
  if (s === "active") return "📌";
  if (s === "launched") return "🚀";
  if (s === "done") return "🏁";
  if (s === "leadgen") return "💰";
  if (prevEmoji === "%") return "%";
  if (prevEmoji) return prevEmoji;
  return "📌";
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQ && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else inQ = !inQ;
      continue;
    }
    if (c === "," && !inQ) {
      out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += c;
  }
  out.push(cur.trim());
  return out;
}

export function loadStatusChipsCsv(contentDir) {
  const fp = path.join(contentDir, "status-chips.csv");
  if (!fs.existsSync(fp)) return null;
  const byProject = new Map();
  for (const line of fs.readFileSync(fp, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    if (/^project,/i.test(t)) continue;
    const cells = parseCsvLine(t);
    if (cells.length < 4) continue;
    const [project, bullet, status, pctRaw] = cells;
    const id = String(project || "").trim();
    if (!id || !bullet) continue;
    const pct = Math.round(Number(String(pctRaw || "").replace(/%/g, "")));
    if (!byProject.has(id)) byProject.set(id, []);
    byProject.get(id).push({
      bullet: bullet.trim(),
      status: (status || "").trim(),
      pct: Number.isFinite(pct) ? Math.max(0, Math.min(100, pct)) : null,
    });
  }
  return byProject.size ? byProject : null;
}

export function applyStatusChipsFromCsv(projects, byProject) {
  if (!byProject?.size) return;
  for (const p of projects) {
    if (!p?.id) continue;
    const rows = byProject.get(p.id);
    if (!rows?.length) continue;
    const prevMap = new Map(
      (Array.isArray(p.overviewBulletStatus) ? p.overviewBulletStatus : []).map(r => [
        String(r.bullet || "")
          .toLowerCase()
          .trim(),
        String(r.emoji || "").trim(),
      ])
    );
    p.overviewBulletStatus = rows.map(row => {
      const key = row.bullet.toLowerCase();
      const pct = row.pct;
      let emoji = emojiForStatus(row.status, prevMap.get(key));
      if (pct === 100) emoji = "🏁";
      return {
        bullet: row.bullet,
        emoji,
        status: row.status,
        pct,
      };
    });
    const withPct = p.overviewBulletStatus.filter(
      row => row.pct != null && Number.isFinite(Number(row.pct))
    );
    if (withPct.length) {
      const avg = Math.round(
        withPct.reduce((sum, row) => sum + Number(row.pct), 0) / withPct.length
      );
      p.progressPct = Math.max(0, Math.min(100, avg));
    }
  }
}