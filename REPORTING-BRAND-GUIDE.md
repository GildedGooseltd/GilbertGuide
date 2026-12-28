# Pav Law Reporting — Brand & Color Guide

Companion to [BRANDING-LAYOUT.md](BRANDING-LAYOUT.md) (canonical token hub). This doc focuses on the **KPI reporting** surface only: color coding with examples, the expanded GGL shade ramp for multi‑series charts, and a catalog of **every reporting table**.

**Built from the live page** — do not guess:
- Guide tokens: `index.html` `:root` + `BRANDING-LAYOUT.md` §3/§6
- Charts & tables: `kpi-report.js` (`chartBlock()`, `kpiDetailTable()`)
- Value icons: `index.html` `:root` `--vi-*`

**Rule:** GGL brand is the source of truth for Pav reporting. When the live Guide palette changes, edit `index.html` tokens + [BRANDING-LAYOUT.md](BRANDING-LAYOUT.md) + `.cursor/rules/pav-law-kpi-charts.mdc` in the same PR, then reflect here. Teal is allowed when it fits · Kate 11/09/2026.

---

## 1. Color coding by meaning

The locked meaning for each color. Same series keeps the same color in every chart, legend, table accent, and KPI tile.

| Meaning | Hex | Token |
|---|---|---|
| Cases / new matters / primary series | `#3a1a6e` | `--gg-royal` / `--gg-series-1` |
| Intake / LSA / pace lines | `#1e3a8a` | `--gg-royal-blue` |
| Digital ads / Search media / cost lines | `#c45c26` | `--gg-burnt` (line, not bar) |
| Website / HubSpot forms / tertiary series | `#b23a78` | rose / pink |
| Critical highlight only (CTA / milestone) | `#e3c58d` | `--gg-gold-bright` — do **not** use for scores, ranks, or table chrome |
| Spend / cost (money key) | `#6a5acd` | spend swatch |
| Cash in / target hit | `#1f8a65` | `--gg-positive` |
| Negative value / gap / below target | `#cf2d56` | `--gg-negative` |
| Caution / watch / pending review | `#eab308` | `--gg-caution` (new reporting semantic) |
| Neutral / unavailable | `#5c4f45` | `--gg-brown-muted` |

**Semantics:** use red / yellow / green only for negative / caution / positive states — never for arbitrary chart series, table columns, fees, priorities, totals, decorative progress bars, or KPI tile chrome. Gap cells that need input may use red with a written mark: Mean fee LOE blanks are `—` with `.kpi-td-missing` / `.kpi-cell-missing`. Never communicate by color alone; always keep the written status, icon, or legend.

**Percentage-change labels:** use black, regular-weight text in the consistent `↑ +N%` / `↓ −N%` format. Do not color or bold percentage-change labels.

**Trust Return ROI column (Lead Source):** show the signed percent, then a small directional tab arrow only. Do not spell Gain or Loss after the percent. Positive return: percent plus green `↑` in `.kpi-ls-return-trend-up` / `--gg-positive`. Negative return: percent in `--gg-negative` on the cell plus red `↓` in `.kpi-ls-return-trend-down`. Zero: percent only, no arrow. Renderer: `lsReturnRoiTrendCell()` in `kpi-report.js`. Keep `aria-label` on the trend span for screen readers.

### Locked Channel Color Map

Every marketing channel keeps the exact same hex across every chart, funnel, donut, bar, line, legend, and table swatch. Single source of truth in `kpi-report.js` is `CHANNEL_COLORS`, mirrored as `--gg-channel-*` tokens in `index.html` and `metrics.css`. Locked 11/28/2026.

| Channel | Color Name | Hex | Token |
|---|---|---|---|
| Search / Paid Search / PPC / Google Ads | Burnt Orange | `#c45c26` | `--gg-channel-search` |
| LSA | Royal Blue | `#1e3a8a` | `--gg-channel-lsa` |
| Websites / HubSpot Forms | Rose | `#b23a78` | `--gg-channel-websites` |
| Yelp | Violet | `#7c3aed` | `--gg-channel-yelp` |
| Justia | Peacock Blue | `#0284c7` | `--gg-channel-justia` |
| FindLaw | Burgundy | `#7f234f` | `--gg-channel-findlaw` |
| Referral | Light blue | `#48cae4` | `--gg-channel-referral` |
| Other | Slate | `#64748b` | `--gg-channel-other` |

Never assign a different hex to a channel inside an individual chart or donut. Cases stay royal `#3a1a6e` and marketing spend stays plum `#6a5acd`.

### Surface contrast

Paper must read as a card placed **on** the cream panel, not as the same color.

| Layer | Hex | Use |
|---|---|---|
| Page cream | `#f8f5ef` | Overall page background |
| Cream panel | `#ece6dc` | Section wells, nested panels, chart headers |
| Paper | `#fffcf7` | Cards, tiles, tables, inputs |
| Nested panel | `#e6dfd4` | Deeper inset only; use sparingly |
| Primary text | `#3d3028` | Headlines and body |
| Secondary text | `#5c4f45` | Labels, captions, source notes |

---

## 2. Expanded shade ramp (more colors, same families)

For charts with **more than 4 series**, extend each brand family into tints/darks instead of inventing unrelated hues. This keeps "more colors and shades" on brand.

![Pav Law reporting color palette — names and hex values](reporting-color-palette.svg)

| Family | Dark | Base | Tint | Use order for stacks |
|---|---|---|---|---|
| Royal (cases/primary) | `#2d1454` | `#3a1a6e` | `#4c1d95` | 1st, 4th, 7th series |
| Blue (intake) | `#152a63` | `#1e3a8a` | `#3b82c4` | intake / secondary volume |
| Burnt (Digital/Search ads) | `#8f3f18` | `#c45c26` | `#e0844f` | 2nd, 5th series |
| Positive state (not categorical) | `#166a4c` | `#1f8a65` | `#4fb58f` | Target hit / cash in only |
| Gold (critical highlight only) | `#b8860b` | `#c9a86c` | `#e3c58d` | CTA, milestone, or premium accent — never default chrome |
| Plum (spend) | `#4b3ca8` | `#6a5acd` | `#9b8fe0` | spend / cost only |
| Rose (practice/referral) | `#7f234f` | `#b23a78` | `#d86aa3` | practice area / referral |
| Slate (neutral category) | `#334155` | `#64748b` | `#94a3b8` | comparison / unavailable |

Rules for the ramp:
- Keep adjacent stack segments from two **different** families (no two near‑identical purples touching).
- Darkest shade = oldest / lowest; tint = newest / on top — consistent per chart.
- Semantic red/yellow/green never enter the categorical ramp.
- Categorical charts and tables use royal, blue, burnt orange, rose, plum, and slate only. **Gold is not a category.**

### Metallic accent palette

Metallics are decorative accents, not semantic or categorical data colors.

| Metallic | Base hex | Use |
|---|---|---|
| Antique Gold | `#b8860b` | Critical milestones / premium CTA only |
| Aged Brass | `#a67c2e` | Borders, hardware details, small icons |
| Champagne | `#e8d9b5` | Soft metallic wash behind a badge or label |
| Copper | `#b66a3c` | Warm callout detail |
| Bronze | `#7a512b` | Dark warm divider or icon |
| Antique Brass Dark | `#8b6f47` | Muted metallic text/icon |
| Silver | `#a7a9ac` | Neutral metallic accent |
| Pewter | `#73777b` | Muted neutral hardware |
| Gunmetal | `#3f474d` | Dark premium border or icon |

- Metallic gradients are allowed only on rare critical CTAs, completion seals, and milestone accents.
- Charts and table swatches use the **flat base hex**, never a metallic gradient.
- Do not use metallics for red/yellow/green status meaning.

---

### Practice-area color example

Practice areas keep one fixed color in every chart and matching table swatch:

| Practice area | Color | Hex |
|---|---|---|
| Sex Assault / Sex Offense | Plum | `#6a5acd` |
| Theft / Property | Slate Dark | `#334155` |
| Assault / Menacing | Burnt Orange | `#c45c26` |
| Domestic Violence / DV | Rose | `#b23a78` |
| Other Criminal | Royal Mid | `#4c1d95` |
| Criminal Defense (other) | Royal | `#3a1a6e` |
| Probation Revocation | Slate | `#64748b` |
| DUI / DWAI | Royal Blue | `#1e3a8a` |
| Traffic | Cyan | `#0891b2` |

Guide practice-bucket tables use the eight bucket names above. `#29` fee-by-practice may still group DUI / DWAI / Traffic on one row; that row keeps Royal Blue `#1e3a8a`.

### Auto charge buckets (Team Goal, Auto Cases tile only)

Signed-case split on the **Auto Cases** goal tile only. Bars use the same DUI / DWAI and Traffic practice-area hex as the table above so charge types read as siblings under the Auto grouping. Canonical map: `AUTO_CHARGE_COLORS` in `kpi-report.js` points at `PRACTICE_AREA_COLORS`.

| Charge bucket | Color | Hex |
|---|---|---|
| DUI/DWAI | Royal Blue | `#1e3a8a` |
| Traffic | Cyan | `#0891b2` |

---

## 3. Semantic states — red / yellow / green

| State | Hex | Border / fill example | Use |
|---|---|---|---|
| Negative / action required | `#cf2d56` | red value, label, icon, or non-tile callout | Below target, error, negative delta, missed opportunity |
| Caution / watch | `#eab308` | written badge/icon or non-tile callout | Pending, near threshold, review needed, WIP |
| Positive / verified | `#1f8a65` | green value, check, or non-tile callout | On track, verified, target reached, cash in |

- Pair every state color with a written label: **Below target**, **Watch**, or **On track**.
- Use dark brown text on yellow; white or paper text on full red/green fills.
- Do not use semantic colors as practice-area or channel categories.
- KPI tiles never change border, left rule, background, or wash by status. Their component chrome stays uniform; use status text, value color, and one corner mark instead.

---

## 4. Money semantics

Two money meanings must stay visually distinct when shown. Do not add a standalone key above the Project Outlines table:

| Swatch | Meaning | Hex |
|---|---|---|
| Spend waste | cash already paid out | `#6a5acd` |
| Missed opportunity | potential revenue not earned | `#cf2d56` |

---

## 5. Value icon palette (reference)

One map only — filter tiles + Project Outlines ICONS share `.value-icon.icon-{id}` (`--vi-*` in `index.html`). Full table in [BRANDING-LAYOUT.md §7](BRANDING-LAYOUT.md#7-value-icon-color-map). Do not fork a second palette.

---

## 6. Borders, callouts, and formatting

### Border styles

| Component | Border | Surface | Formatting |
|---|---|---|---|
| Default tile/card | `1px rgba(61,48,40,.22)` | Paper `#fffcf7` | 8px radius |
| Section/split panel | `1.5px rgba(45,20,84,.38)` | Paper | 10–12px radius; restrained shadow |
| Active/selected | `1.5px #3a1a6e` + 2px royal wash ring | Paper/royal wash | Preserve current tile size |
| Recommended project | 4px left `#4c1d95` | `#f3eefa` | Royal-mid label |
| Information/context | 4px left `#3a1a6e` | Paper | Definition or methodology |
| Attention/pending callout | 4px left `#eab308` | `#fff8d6` | Non-tile callout only; must say **Watch** or **Pending** |
| Verified/success callout | 4px left or outline `#1f8a65` | `#e2f3ec` | Non-tile callout only; data-backed |
| Negative/action callout | 4px left `#cf2d56` | `#f8d5de` | Non-tile callout only; must name the gap/error |
| Ornate callout | Aged-brass **double** outer line + thin royal inner line · **no diamond / corner ornaments** | Semantic wash or paper | Solutions (`.kpi-related-projects`) and rare critical recommendation only |

### Formatting rules

- Keep the existing **KPIs / Data / Guide** tabs and current tile grid.
- Active tab = royal fill; inactive tabs remain paper with dark text.
- KPI tile hierarchy: ID/label → large value → target/context → status.
- Section heads: solid Pav shield blue background, white title, mist hint. No left gold rule. Do not use pale washes for KPI section headers. Gap under the head before tiles or charts is `--gg-section-body-pad-top` (`1.25rem` / 20px) on every Guide tab and on metrics.html. Do not ship a goals-only override or a zero top pad on `.kpi-section-summary-static` bodies.
- Rank / project-score columns and sort controls: royal purple (`--gg-royal`), not gold or forest green.
- Callouts use a semantic left rule, light wash, aged-brass double outer line, and thin royal inner line; no diamond corner ornaments; no full-layout recolor.
- Default shadow: `0 1px 4px rgba(45,20,84,.08)`. No heavy floating-card shadows.
- Headline text: royal-deep or brown, weight 700–800. Body and captions remain visibly smaller.
- Corners: 8px for tiles/callouts; 10–12px for section panels.

### Approved gold placements

Gold is intentionally rare. In the live Guide it is limited to:

- The primary **Review Plan / continue** CTA.
- Completion or celebration milestones (completed badge, thank-you state, success confetti).
- The critical **Solutions** recommendation callout.

Everything else — default cards, chart categories, ranks, scores, selected rows, form focus, table totals, headings, and ordinary badges — uses royal purple or the applicable semantic color.

### KPI tile format — approved

Approved 2026-07-18. Keep the tile proportions and information hierarchy shown in `reporting-components-examples.svg`:

1. KPI ID + uppercase label
2. Large primary value
3. Target/context line
4. Written semantic status badge
5. Standard component border and surface, unchanged by status

Team Goals tiles use compact tracking rows. Each row is `1.65rem` high with vertically centered cells so multi-channel breakouts stay tight.

**Equal-height tiles in a row (all pages):** In `.kpi-goals-grid` and `.kpi-stat-grid`, every tile in the same row shares one card-band height. Wrappers use CSS subgrid (`grid-row: span 2`) so the KPI card band aligns across the row and Solutions sit in a second shared band below — never let Solutions make one card taller than its neighbors. Apply the same rule on Guide (`index.html`) and Metrics (`metrics.css`). Direct grid children that are not wrapped must use `.kpi-tile-with-projects` so they participate in the card band.

**Standardized tile chrome:** Monthly KPIs tiles all use **Revenue tile chrome** via `.kpi-goal-card`: royal-dim → paper gradient, 2px `var(--gg-royal-border)`, 12px radius, shared padding, track table under the gauge. Do not emit plain paper `.kpi-stat-card` inside `.kpi-goals-grid`. CSS also forces any leftover `.kpi-stat-card` in that grid onto the same chrome. Classes such as `.kpi-stat-attention` may remain as data hooks, but must not add yellow, red, green, or blue borders, left rules, backgrounds, or washes. Use written status, value color, and the single corner check or ✕.

Section shape: each section opens with a tile row, then charts. KPIs holds Auto Cases, Cashflow, Lead Calls, New Cases, Yelp Reviews, Ad Spend, then Channel activity charts. Lead Calls track table breaks out Search · LSA · HubSpot · Yelp · Pav.Law website for the tile month. Data tab Financial Breakdown tiles are staged off Guide · see [DASHBOARD-STAGING.md](DASHBOARD-STAGING.md). Cost per Case #30, Missed Opportunity #19, and Avg Case Value live there until restored. Tiles run 4 per row. **KPIs / Recommendations:** charts run 2 per row in `.data-chart-table-grid` via `chartPairGridHtml()`, each with its detail table under the plot. **Data tab:** each chart card is full width in `.data-chart-table-stack`; inside the card, plot is left and the descriptive detail table is right via `.kpi-chart-split`. Charts never join the tile row. Do not restore Data-tab **Leads by channel**, **Cases by month**, **Cases created · YTD**, or **Cases · 2025 vs 2026 same months** unless Kate asks.

KPIs section tile grid: goal cards and metric tiles share one grid, `.kpi-tiles-4`, at 4 tiles per row. Tiles keep source order — Auto Cases, Cashflow, then the metric tiles — and wrap into a second row of 4. Below 1000px the same 4-up grid trims side gutters, keeps goal-track rows as label | value on one line at `1.35rem`, and steps titles down to 0.95rem so narrow columns stay readable. It falls back to 2 columns under 560px and 1 under 380px.

Do not redesign the tile layout; future changes are color, typography, border, or spacing refinements only.

---

## 7. Sample graph and chart layouts

![Pav Law reporting tabs, tiles, callouts, charts, and table examples](reporting-components-examples.svg)

### Layout rules

- **Bar chart:** direct value labels; baseline visible; periods run oldest → newest, left to right. Bars fill the plot: ~75–80% of each month/category slot for single series; paired practice bars ~85–90% of the slot. Avoid thin bars with large empty gutters.
- **Plot typography density:** on Data and KPIs stacked plot|table cards, value labels ~15–16px, category labels ~15px, axis ticks ~13px, opportunity tags ~12px. Do not shrink value labels with inline 9px overrides. Prefer viewBox height ~340–380 so bars and labels read large in the split column.
- **Line chart:** use for spend/cash trends; cash = green, spend = plum; label both lines.
- **Combo chart:** bars for volumes, line for money; separate left/right units.
- **Donut:** maximum 4–5 segments; series identity in the detail table swatches; exact share in the detail table.
- **Practice-area bars:** one fixed color per practice area; never recolor by rank.
- **Every chart card:** **required header title** in `.kpi-chart-head` via `chartBlock({ title })` — one clear title, no subtitle or period/source subhead. Section/panel titles are not a substitute. Then plot + detail table. **Never put a color key under the plot** — series swatches live in the detail table only. Opacity-only forecast states belong in the table or ? help.
- **2-column lock · KPIs / Recommendations:** graph rows use `.data-chart-table-grid` / `chartPairGridHtml()` — two chart cards side by side, each with its breakdown table under the graph. Do not leave orphan full-width charts when a pair belongs in the section.
- **Data tab split:** full-width cards in `.data-chart-table-stack`. Inside each card, `.kpi-chart-split` places the graph on the left and the descriptive detail table on the right. Graph SVGs must stay inside the plot column (`max-width: 100%`; long cash charts do not use the 70rem override here). Table column has its own paper background and left rule so nothing paints over it. Stacks to one column under 480px.
- **Plot area · LOCKED Kate 12/03/2026:** `--gg-chart-plot` = `color-mix(#3a1a6e 10%, #fffcf7)` behind every graph and every KPI `.kpi-goal-visual` panel. Do not change opacity. Stacked segments use one royal-deep outline — never white/paper hairlines. Keep the surrounding chart card paper `#fffcf7`.
- **Chart border:** thin royal inner line plus aged-brass accent details; ornament must not compete with labels or data.
- **Time axis direction:** every chart month or period axis reads **oldest → newest, left to right**, so the most recent period is the rightmost bar or point. Caption the direction as `oldest → newest`. Detail-table month rows use current month first. Chart order and table row order are intentionally different.
- **Forecast periods:** extend to the right of the last actual period, separated by a dashed divider, drawn at reduced opacity, with the actual and forecast spans captioned above the plot.
- **Axis labels:** include metric and unit; never rely on color alone.
- **Y-scale headroom:** the top of the numeric scale must always be **at least one integer above** the highest plotted data point. Bars and lines must not touch or clip the top tick. Use `axisMaxAboveData()` / `niceAxisMax()` in `kpi-report.js`. Financial Breakdown is the explicit exception: 300 contacts and $40k spend while every plotted value remains below those tops.
- **Y-axis title clearance:** leave clear space between the rotated axis title and the numeric tick labels. Use left plot pad ≥ **84** when the title is a multi-word phrase (e.g. “Cost per response ($)”). Title sits near the outer edge (~18px); tick labels sit just left of the plot (~pad.l − 10). Do not let the title overlap `$` ticks.
- **No overlapping text or marks:** value labels, category labels, reference-line captions, target ticks, and legend text must never sit on top of each other or on bar fills. Put dashed-line / target captions in the top pad via `chartTopAnnoY()`. Never place that caption on the line next to a bar top. Clamp bar totals with `barLabelY()`. If a bar already equals a reference line such as Avg $/client, show the amount once in the top annotation and skip the duplicate on that bar.
- **Channel lock:** Every channel uses `CHANNEL_COLORS` across all charts, donuts, funnels, and tables: Search `#c45c26`, LSA `#1e3a8a`, Websites `#b23a78`, Yelp `#7c3aed`, Justia `#0284c7`, FindLaw `#7f234f`, Referral `#48cae4`, Other `#64748b`. Spend stays plum `#6a5acd`.
- **Unavailable data:** slate/gray with a written “No data” label — never red.
- **Target lines:** every plotted number below its applicable target or minimum line is red (`--gg-negative`); values on or above the line use ink `--gg-brown` (`#3d3028`) unless a series color is already required for a line. Keep the number visible so color is not the only signal.
- **Monthly Revenue cash labels (locked · 10/09/2026):** bar totals use `cashBarLabelFill()`. Any collected amount **≥ $100k** is green (`--gg-positive` / `#1f8a65`), even when still under the $150k goal line. Below $100k and under the month target stays red. On or above the month target and under $100k uses brown ink. Do not paint $100k+ months red solely because they miss $150k.
- **Revenue week rows (locked · 12/03/2026):** on the Revenue tile, a W1–W4 amount is green only when that running total is at or above the $130,000 month goal from `cashGoalMonthly`. Under that goal the amount is red. A forecast is not a reason to paint the row green.
- **Chart number labels:** ink `--gg-brown` (`#3d3028`) or `#111` by default. Never white, `#fff`, or `#ffffff`. Monthly Revenue cash totals may use green or red per the cash-label rule above. Place counts outside the bar fill, above or beside the bar, on the plot field. Short goal-tile bars must not put the count inside the fill. Combo charts: sit count and spend labels above the series — never on the line.
- **Chart category labels (locked · 12/04/2026):** DUI / Traffic and other target-bar category text uses ink only: `--gg-brown`, `#111`, or `--gg-royal-deep` on light plot fields. White is allowed only when the label sits on a dark plot fill. Never paint category labels with bar color, channel color, or inline `style="fill:…"` tied to the series. Bars keep `CHANNEL_COLORS` / practice colors; labels do not.
- **Goal-tile chart box:** every target-bar chart inside a `.kpi-goal-card` uses the same drawing box so tiles in one row read at the same scale — viewBox `320 × 210`, pad `l 36 · r 10 · t 18 · b 28`, bar width up to `88`. Auto Cases is the reference and any new goal tile matches it. Pass `width` / `height` / `pad` / `barWidth` to `barWithTargetChart()` rather than letting the compact defaults shrink one tile.
- **Goal-tile plot typography (locked · 12/04/2026):** on `.kpi-goal-card.kpi-stat-target-bar` and Team Bonus goal tiles, SVG value labels use **24px** user units, category labels **22px**, goal tick **19px**, all ink on the plot field. Pace and MoM text under the chart use `--font-min-rem` (14px UI minimum). Team Auto Cases must not cap the chart below **7.25rem** rendered height or scaled SVG text drops under the readable floor.
- **Unverified method notes:** when a formula is directional only, say so in the tile note. Do not force a red freshness mark solely for method caveats if the export numbers are on file.
- **Period freshness on Monthly KPIs and Data Financial Breakdown:** green check = period source on file and value filled (`0` counts). Red check = value is `—` or source missing. Do not use UPDATED / OUTDATED text badges. Never mark green when the value is `—`. Avg Case Value turns green only when the current tile month is inside its complete-month stack. A May–Aug average during September stays red. Cost per Case #30 and Missed Opportunity #19 are staged off the Data tab.
- **One green check only:** each tile, panel, or Data section gets at most one `.kpi-verified-mark`. Never put a check on both a parent `.kpi-split-panel` / `.kpi-section` and a nested `.kpi-chart-card`. Nested chart-card checks inside a verified section or split panel are hidden in CSS. Do not restore a second check for “emphasis.”
- **One help ? only per owner:** if the `.kpi-section` already has `kpiHelpBtn`, nested `chartBlock` must pass `help: false` and omit `helpId`. Multi-chart sections with no section-level help may give each chart card its own `helpId`. Never stack section help plus card help for the same single-chart section.
- **Text tiles:** Financial Breakdown tiles carry no mini chart. Avg Case Value / Cost per Case / Missed Opportunity copy lives in [DASHBOARD-STAGING.md](DASHBOARD-STAGING.md) until restored.
- **Half-moon gauges:** show only the numeric value at the inside base of the arc. Do not place descriptive text or target captions inside or beneath the gauge; put that context in the adjacent title/stat block. In-progress arcs use the shared red → caution → positive gradient (`PROGRESS_GAUGE`). Do not use solid `--gg-positive` on Cashflow or any other half-moon until celebrate / target hit. Revenue matches Lead Calls dial rules: fill from collected ÷ scale, dark center value while in progress, no projection shadow arc, celebrate only when collected ≥ monthly goal. Pace and projected stay in the track rows under the dial.
- **Gauge scales:** both endpoint labels use the same black text (`#111`) regardless of progress or target state. A success state may recolor the arc and center value, never the scale.
- **Gauge goal marks:** use an unlabeled tick. Explain the goal in the adjacent stats rather than on the gauge.

---

## 8. Reporting table catalog

Every table rendered by `kpiDetailTable()` / section in `kpi-report.js`, with its column headers. All tables: zebra rows, right‑aligned numeric columns, and month rows ordered current → oldest. Charts remain oldest → newest.

### Pipeline & cases

| Section | Headers |
|---|---|
| Cases MoM | Month · Closed · New cases · Red accounts · Total · MoM notes |
| Key Channel Activity | Period · New cases · Direct contacts · Marketing spend · Channel · Responses · Cost / response. Cost per response includes LSA · LSA all answered · Digital · Website forms · Yelp. Spend column is not on the Cost per response table. |
| Cases forecast | Month · Cases · Status |
| Practice Area Average Fee (#29) | Practice area · n · Mean fee · LOE · blank LOE cells use red gap highlight (`—` · LOE not set) |
| Avg deposit | Measure · Amount |

### Lead channels & source

| Section | Headers |
|---|---|
| Leads by channel (stacked) | Lead type · [months…] · % vs Jun · Jun spend |
| Stacked series detail (generic) | [series] · May · Jun · Δ · Change · Spend |
| Source mix | Source · Leads · Share · Est. potential revenue |
| Source mix — month comparison | Source · Prior · Current · Δ leads · Change |
| Search calls by campaign | Campaign · Calls · Share |
| Lead Source · Channel rollup | Channel · Window · Contacts · Matches · Spend · Cost/Contact · Trust $ · Return % |
| Lead Source · Month detail LSA | Month · LSA leads · Matches · Clients · Trust $ · LSA spend · Return % |
| Lead Source · Month detail PPC + directories | Month · PPC calls · PPC spend · Yelp · Justia · FindLaw |
| Lead Source · Yelp | Month · Matched MyCase · Signed · Contracted fee · Trust credits |
| Lead Source · Justia | Month · Calls · Emails · Contacts · Matched MyCase · Spend |
| Lead Source · FindLaw | Month · Leads · Matched MyCase · Spend · Cost / lead |

### Spend efficiency

| Section | Headers |
|---|---|
| LSA vs Digital advantage | Metric · Digital (observed) · At LSA rate · Advantage |
| LSA charge rate | Period · LSA leads · Charged · Charge rate · LSA media · LSA media / charged lead |
| Divert from LSA | Divert from LSA · → Consulting · → Digital ads · Consulting % · Media % · All‑in $/call · Decision |
| Channel compare | Channel · June media · Consulting · Calls · All‑in $/call |
| Missed revenue | Measure · Value · Notes |

### Financials & trust

| Section | Headers |
|---|---|
| Cash collected MoM | Month · Cash collected · New cases · Cash / new case |
| Cases Created (Data tab) | Year · Span · Total · Avg / month · Avg MoM · Trend. Chart has monthly bars plus a trend line per year. Table does not repeat monthly counts or YoY. |
| Expense pace (working md) | See `content/forecasting-planning.md` — not on Financials |
| Cash arrives (projection) | Cash arrives · Projected cash‑in · From prior cohorts · From new intake · Notes |
| Cohorts | Signing month · New cases · Billed · Collectible (80%) |
| Run‑rate | Steady‑state intake · Monthly cash‑in |
| Mid‑year checkpoints | Checkpoint · Target / expense · Actual or forecast · Gap · Status |
| Trust applications | Window · Trust applications · Ledger rows |
| Trust snapshot | Client trust snapshot · Value |

### Recommendations

| Section | Headers |
|---|---|
| Projects for a KPI | Project · Priority / status · Fee · Role in recommendation · Success gate |

---

## 9. Table styling rules

- **Structure:** every chart card uses `chartBlock()` — plot + detail table always visible (not hidden behind "Show table"). No legend under the plot.
- **Zebra:** `.kpi-chart-table tbody tr:nth-child(even)` soft royal wash `rgba(45,20,84,0.035)`.
- **Biggest opportunity row:** `.kpi-row-opportunity` stronger royal wash + 3px royal inset rule + written `Biggest opportunity` mark. Mark only after LOE is set · score = mean fee ÷ LOE · never fee pool alone. Never gold; never color alone.
- **Headers:** `.kpi-table th` royal (`--gg-royal`), left‑aligned; numeric columns right‑aligned.
- **Verification:** red **✕** = unverified; one green check = export‑backed. Never two checks on the same panel.
- **Time order:** charts run oldest → newest. Table month rows run current → oldest. Totals rows stay pinned at the bottom.
- **Categorical cells:** royal, blue, burnt orange, rose, plum, or slate only. Gold is reserved for critical highlights, never an ordinary category.
- **Fees and totals:** plum or royal; do not use green unless the value explicitly means cash received or a positive result.
- **Missing/unavailable:** slate/gray; red is reserved for an actual error, gap, loss, or below-target state.
- No horizontal scroll on reporting tables, locked 11/28/2026, reinforced 12/04/2026: reporting tables across KPIs, Goals, Data, and Lead Source must fit their container width with no lateral scrollbar. Never hide clipped copy behind `overflow-x: auto` on a detail table wrapper. Stack multi-word or slash-separated headers onto 2 lines using stacked header markup and `white-space: normal`, tighten cell horizontal padding, keep numeric cells tabular and right-aligned, and let the first text column wrap cleanly when narrow. Keep sort indicators pinned beside stacked labels via `.kpi-sort-label` and `.kpi-sort-ind`. On Lead Source, also split wide month detail into paired tables instead of one 10+ column row. Do not rely on `overflow-x: auto` to hide wide unwrapped headers.
- Sales Funnel stage table, locked 12/04/2026: `.kpi-chart-card-sales-funnel .kpi-chart-table-stacked` uses `table-layout: fixed`, `width: 100%`, `min-width: 0`, and a 34% / 66% column split. No `min-width` floors on stage or ranking columns. Stage transition copy stacks on two lines via `funnelStageTransitionCellHtml()`. Detail wrappers use `overflow-x: visible`. Channel rank grid columns stay tight so Rank and Channel never overlap.
- Trust Return By Channel, locked 11/28/2026: `.ls-return-table-wrap` uses `overflow-x: visible` and full width. `.ls-return-list.ls-return-table` stays `table-layout: fixed` with `min-width: 0`, no `min-width: 42rem`. Stack Date Range and Trust Balance headers on two lines. Date Range cells may wrap. Channel column uses `overflow-wrap: break-word`. Horizontal padding on return rows is `0.32rem`, not `0.55rem`. Return column uses `lsReturnRoiTrendCell()`: signed ROI percent plus colored tab arrow, never the words Gain or Loss.

---

## 10. Example

KPI recommended projects screen. Headline hierarchy and the locked palette:

![KPI project mockup](gilbert-guide-kpi-project-mockup-headlines.png)

---

## 11. Do / don't (reporting)

**Do**
- Extend brand families into shades for extra series.
- Keep one color = one meaning across chart, legend, table, tile.
- Reserve red/yellow/green for negative/caution/positive only.
- Keep gold for **critical** highlights only (primary CTA, rare milestone). Default ranks, scores, and table accents use royal purple.

**Don't**
- Put two near‑identical purples on adjacent stack segments.
- Use semantic red/yellow/green as arbitrary chart categories.
- Fork a second palette in `app.js`, `projects-data.js`, or markdown.

---

## 12. Tableau alignment

Layout, spacing, color discipline, and analysis habits from Tableau Help are summarized for agents in [TABLEAU-DASHBOARD-PRACTICES.md](TABLEAU-DASHBOARD-PRACTICES.md). Pav tokens and locks in this guide and in [BRANDING-LAYOUT.md](BRANDING-LAYOUT.md) override generic Tableau defaults when they differ.
