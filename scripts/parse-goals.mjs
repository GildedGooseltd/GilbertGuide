/**
 * Parse content/goals.md into plain data for goals-data.js.
 * Kate edits content/goals.md; npm run build only reads it and never writes it back.
 */
function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseBullet(raw) {
  const clean = String(raw || "").trim();
  const colonIdx = clean.indexOf(":");
  if (colonIdx > 0 && colonIdx <= 35 && !/^https?:/i.test(clean)) {
    const who = clean.slice(0, colonIdx).trim();
    const rest = clean.slice(colonIdx + 1).trim();
    if (who && rest) {
      return {
        who,
        kind: /^team$/i.test(who) ? "team" : "individual",
        text: rest
      };
    }
  }
  return {
    who: "",
    kind: "individual",
    text: clean
  };
}

export function parseGoalsMarkdown(text) {
  const lines = String(text || "").replace(/\r\n/g, "\n").split("\n");
  const sections = [];
  let current = null;

  function flush() {
    if (!current) return;
    const note = current.noteLines.join(" ").trim();
    const isInsights = /^business\s+insights$/i.test(current.title);
    const out = {
      title: current.title,
      slug: slugify(current.title),
      style: isInsights ? "insights" : "goals",
      note
    };
    if (isInsights) {
      out.insights = current.rawBullets.slice();
      out.goals = [];
    } else {
      out.insights = [];
      out.goals = current.rawBullets.map(parseBullet);
    }
    sections.push(out);
    current = null;
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line === "---") continue;
    if (/^#\s+/.test(line)) continue;

    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      flush();
      current = {
        title: h2[1].trim(),
        noteLines: [],
        rawBullets: []
      };
      continue;
    }

    if (!current) continue;

    const bullet = line.match(/^[-*]\s+(.+)$/);
    if (bullet) {
      current.rawBullets.push(bullet[1].trim());
    } else {
      current.noteLines.push(line);
    }
  }

  flush();
  return { sections };
}
