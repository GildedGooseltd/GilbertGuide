# Site traffic — Data tab draft

Status: draft only — not wired into Guide / `kpi-report.js` until Kate approves.

Property: prefer pav.law. Pav Law - GA4 is usable after scrubbing — remove India / Türkiye hack spike, Cross-network / Referral spam, and fake key events. Do not discard the whole property.

---

## Chart shape

One stacked bar chart on Data.

- Title: Site traffic
- Subtitle: Sessions by channel · 2026 · oldest → newest
- X-axis: Jan → Dec 2026. Partial months use `*` on the label.
- Y-axis: Sessions. Use `chartAxisMax` headroom when built.
- Stack series bottom → top:
  1. Direct — `#64748b`
  2. Organic Search — `#b23a78`
  3. Paid Search — `#c45c26`
  4. Referral — `#3a1a6e`
  5. Other — `#1e3a8a` — Unassigned + Cross-network + Organic Social + Organic Shopping + AI Assistant
- Legend with swatches under the plot.
- Detail table under the chart: Month · Direct · Organic · Paid · Referral · Other · Total
- Totals row for complete months only when all channel cells are filled.

Out of scope for this card:

- Active user-days / site-activity MoM chart
- YoY readiness block
- Forecast callouts on this card

---

## Charts

### A · Target layout — monthly stacked sessions 2026

Empty months until calendar pulls land. One sample column uses YTD mix proportions so the stack order is visible. Label that column `YTD*` — not a real calendar month.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#64748b, #b23a78, #c45c26, #3a1a6e, #1e3a8a"
---
xychart-beta
  title "Site traffic · sessions by channel · 2026 draft"
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec, YTD*]
  y-axis "Sessions" 0 --> 7000
  bar [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3633]
  bar [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2371]
  bar [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1561]
  bar [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 703]
  bar [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 82]
```

Legend for the target chart:

| Swatch | Series | Hex |
|--------|--------|-----|
| ■ | Direct | `#64748b` |
| ■ | Organic Search | `#b23a78` |
| ■ | Paid Search | `#c45c26` |
| ■ | Referral | `#3a1a6e` |
| ■ | Other | `#1e3a8a` |

Stack order bottom → top matches the table above. Mermaid `xychart-beta` draws grouped bars, not true stacks — SVG below is the true stack preview.

### B · True stack preview — YTD* only

Horizontal stacked bar = filed YTD sessions 2026-01-01 → 2026-08-13. Widths proportional to 8,350 total. Prior Jul 17 pull was 6,838.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 120" role="img" aria-label="YTD sessions stacked by channel">
  <text x="12" y="22" font-family="system-ui,sans-serif" font-size="14" fill="#1a1033">Sessions by channel · YTD* through Aug 13 · 8,350 total</text>
  <rect x="20" y="40" width="340" height="36" fill="#64748b"/>
  <rect x="360" y="40" width="222" height="36" fill="#b23a78"/>
  <rect x="582" y="40" width="146" height="36" fill="#c45c26"/>
  <rect x="728" y="40" width="66" height="36" fill="#3a1a6e"/>
  <rect x="794" y="40" width="8" height="36" fill="#1e3a8a"/>
  <text x="20" y="98" font-family="system-ui,sans-serif" font-size="11" fill="#64748b">Direct 3,633</text>
  <text x="200" y="98" font-family="system-ui,sans-serif" font-size="11" fill="#b23a78">Organic 2,371</text>
  <text x="360" y="98" font-family="system-ui,sans-serif" font-size="11" fill="#c45c26">Paid 1,561</text>
  <text x="500" y="98" font-family="system-ui,sans-serif" font-size="11" fill="#3a1a6e">Referral 703</text>
  <text x="620" y="98" font-family="system-ui,sans-serif" font-size="11" fill="#1e3a8a">Other 82</text>
</svg>

### C · YTD channel mix — share

```mermaid
pie showData
  title YTD sessions through 2026-08-13
  "Direct" : 3633
  "Organic Search" : 2371
  "Paid Search" : 1561
  "Referral" : 703
  "Other" : 82
```

### D · Target monthly columns — skeleton

Jan–Dec empty. Rightmost `YTD*` shows the filed stack so month slots stay readable next to real mix.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 320" role="img" aria-label="2026 monthly stacked sessions draft skeleton">
  <rect x="50" y="36" width="780" height="220" fill="#f7f3e8"/>
  <g stroke="#d4cbb8" stroke-width="1">
    <line x1="50" y1="36" x2="830" y2="36"/>
    <line x1="50" y1="91" x2="830" y2="91"/>
    <line x1="50" y1="146" x2="830" y2="146"/>
    <line x1="50" y1="201" x2="830" y2="201"/>
    <line x1="50" y1="256" x2="830" y2="256"/>
  </g>
  <text x="42" y="40" text-anchor="end" font-family="system-ui,sans-serif" font-size="10" fill="#64748b">7k</text>
  <text x="42" y="148" text-anchor="end" font-family="system-ui,sans-serif" font-size="10" fill="#64748b">3.5k</text>
  <text x="42" y="260" text-anchor="end" font-family="system-ui,sans-serif" font-size="10" fill="#64748b">0</text>
  <text x="430" y="22" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#1a1033">Site traffic · 2026 monthly stack · draft</text>
  <g fill="#e8e0d0">
    <rect x="62" y="248" width="42" height="8" rx="2"/>
    <rect x="118" y="248" width="42" height="8" rx="2"/>
    <rect x="174" y="248" width="42" height="8" rx="2"/>
    <rect x="230" y="248" width="42" height="8" rx="2"/>
    <rect x="286" y="248" width="42" height="8" rx="2"/>
    <rect x="342" y="248" width="42" height="8" rx="2"/>
    <rect x="398" y="248" width="42" height="8" rx="2"/>
    <rect x="454" y="248" width="42" height="8" rx="2"/>
    <rect x="510" y="248" width="42" height="8" rx="2"/>
    <rect x="566" y="248" width="42" height="8" rx="2"/>
    <rect x="622" y="248" width="42" height="8" rx="2"/>
    <rect x="678" y="248" width="42" height="8" rx="2"/>
  </g>
  <rect x="742" y="165" width="48" height="91" fill="#64748b"/>
  <rect x="742" y="105" width="48" height="60" fill="#b23a78"/>
  <rect x="742" y="60" width="48" height="45" fill="#c45c26"/>
  <rect x="742" y="38" width="48" height="22" fill="#3a1a6e"/>
  <rect x="742" y="36" width="48" height="2" fill="#1e3a8a"/>
  <text x="766" y="28" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#1a1033">8,350</text>
  <g font-family="system-ui,sans-serif" font-size="10" fill="#1a1033" text-anchor="middle">
    <text x="83" y="278">Jan</text>
    <text x="139" y="278">Feb</text>
    <text x="195" y="278">Mar</text>
    <text x="251" y="278">Apr</text>
    <text x="307" y="278">May</text>
    <text x="363" y="278">Jun</text>
    <text x="419" y="278">Jul</text>
    <text x="475" y="278">Aug</text>
    <text x="531" y="278">Sep</text>
    <text x="587" y="278">Oct</text>
    <text x="643" y="278">Nov</text>
    <text x="699" y="278">Dec</text>
    <text x="766" y="278">YTD*</text>
  </g>
  <text x="50" y="308" font-family="system-ui,sans-serif" font-size="11" fill="#64748b">Jan–Dec empty until monthly GA4 pulls · YTD* = filed mix only</text>
</svg>

---

## DATA shape when approved

```js
siteTraffic: {
  property: "pav.law",
  asOf: "YYYY-MM-DD",
  year: 2026,
  series: [
    { name: "Direct", color: "#64748b" },
    { name: "Organic Search", color: "#b23a78" },
    { name: "Paid Search", color: "#c45c26" },
    { name: "Referral", color: "#3a1a6e" },
    { name: "Other", color: "#1e3a8a" }
  ],
  months: [
    // oldest → newest · sessions per channel · null = not pulled yet
    { month: "Jan", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Feb", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Mar", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Apr", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "May", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Jun", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Jul*", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Aug*", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Sep", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Oct", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Nov", direct: null, organic: null, paid: null, referral: null, other: null },
    { month: "Dec", direct: null, organic: null, paid: null, referral: null, other: null }
  ]
}
```

Stack total for a month = sum of non-null channel sessions. Do not invent zeros for unpulled months — leave null and skip the bar or show an empty slot with no fill until data lands.

---

## What is filed today

YTD channel mix only — not monthly.

Source: [`Ad Reports/exports/2026-reference/ga4/pav-dot-law/range-2026-01-01_to_2026-08-13/traffic-acquisition.csv`](../../../Ad Reports/exports/2026-reference/ga4/pav-dot-law/range-2026-01-01_to_2026-08-13/traffic-acquisition.csv)

Range: 2026-01-01 to 2026-08-13 · pav.law only

| Channel | Sessions | Engaged | Engagement % |
|---------|----------|---------|--------------|
| Direct | 3,633 | 821 | 22.6 |
| Organic Search | 2,371 | 1,293 | 54.5 |
| Paid Search | 1,561 | 545 | 34.9 |
| Referral | 703 | 225 | 32.0 |
| Other | 82 | 28 | — |
| Total | 8,350 | 2,912 | — |

Other = Unassigned 28 + Cross-network 26 + Organic Social 20 + Organic Shopping 6 + AI Assistant 1 + Organic Video 1. Jul 17 YTD was 6,838.

Longer pull `range-2025-01-01_to_2026-07-13` also has channel totals for a wider span — still not calendar-month stacks.

Daily active users exist for May–Jul* 2026 in acquisition-overview. Those are user-days, not sessions-by-channel. Do not use them for this stacked chart.

---

## Monthly stack table — fill when pulls land

| Month | Direct | Organic | Paid | Referral | Other | Total |
|-------|--------|---------|------|----------|-------|-------|
| Jan | | | | | | |
| Feb | | | | | | |
| Mar | | | | | | |
| Apr | | | | | | |
| May | | | | | | |
| Jun | | | | | | |
| Jul* | | | | | | |
| Aug* | | | | | | |
| Sep | | | | | | |
| Oct | | | | | | |
| Nov | | | | | | |
| Dec | | | | | | |

---

## Data gaps

Checked against filed exports 2026-08-12. Property rule: pav.law only.

### Blocks the stacked chart

1. Monthly sessions by channel for every 2026 calendar month — Jan through Dec all empty in the draft table. Only a YTD channel total exists: `range-2026-01-01_to_2026-07-17/traffic-acquisition.csv`.
2. No per-month traffic-acquisition folders under `ga4/pav-dot-law/` for `2026-01` … `2026-08`.
3. Jul and Aug are incomplete for a full-month stack — need Jul 1–31 and Aug MTD or full month when closed.
4. Jan–Apr 2026 may have little or no real pav.law traffic — daily actives in the long pull are mostly zeros before May. Confirm in GA4 before spending pull time.

### Contaminates or blocks ads companions

5. June Campaign export filed as All time — not usable for June calendar Impr. / Clicks. Need Jun 1–30 Search Campaign with Phone calls.
6. May Campaign is May 3–30 only — missing May 1–2 if a full May column is required.
7. Jul Campaign on file is Jun 11–Jul 10 window — not Jul 1–31 calendar.
8. No August Search Campaign calendar export on file.

### Do not use

9. Pav Law - GA4 raw twins — scrub India / Türkiye hack, Cross-network / Referral spam, and fake key events before Guide math. Prefer pav.law when both exist. Do not discard the whole property.
10. Active user-days from acquisition-overview — not a substitute for sessions-by-channel stacks.

### Have now — not a gap for YTD mix only

- YTD channel sessions through 2026-07-17 on pav.law
- Longer-range traffic / events / pages / landing under `range-2025-01-01_to_2026-07-13/`
- Search impr locks: May 3–30 Search · Jun 11–Jul 10 Search

---

## Pull needed before build

For each closed 2026 month, from property pav.law:

1. GA4 → Reports → Acquisition → Traffic acquisition
2. Dimension: Session primary channel group
3. Date: calendar month start → end
4. Export CSV → file under `Ad Reports/exports/ga4/pav-dot-law/range-YYYY-MM-01_to_YYYY-MM-DD/traffic-acquisition.csv`

Priority months: May, Jun, Jul, Aug* MTD — continuous tracking window. Then backfill Jan–Apr if the UI shows real sessions.

Also pull full Jul 1–31 and Aug calendar when months close so `*` drops.

Optional companion later — not this card: Search Campaign calendar-month Impr. + Clicks for an impressions series.

---

## Build checklist when Kate says ship

1. Fill the monthly table above from filed CSVs — read disk, do not invent.
2. Add `DATA.siteTraffic` + stacked chart helper matching Lead Channel Stack patterns.
3. Mount one full-width Data card only — no user-days chart, no YoY block.
4. Bump `RENDER_VER` / `index.html?v=`.
5. Keep this draft as the source note until the first live month stack is verified.
