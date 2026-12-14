# Pav Law Cockpit — branding & formatting guide

**Canonical hub** for how the tool *looks*. Change colors, type, and layout tokens here first — then edit the files this doc points to.

**Copy / project text** lives elsewhere: [CONTENT-INDEX.md](CONTENT-INDEX.md) · [CONTENT-EDIT.md](CONTENT-EDIT.md) · [CONTENT-WRITING-GUIDE.md](CONTENT-WRITING-GUIDE.md) for Yelp, SEO, and external client-facing copy

---

## TOC

1. [Change formatting all at once](#1-change-formatting-all-at-once)
2. [File map (where CSS lives)](#2-file-map-where-css-lives)
3. [Brand tokens](#3-brand-tokens)
4. [Typography](#4-typography)
5. [Layout patterns](#5-layout-patterns)
6. [KPI chart colors](#6-kpi-chart-colors)
7. [Value icon color map](#7-value-icon-color-map)
8. [Do / don’t](#8-do--dont)
9. [Images & assets](#9-images--assets)
10. [Scanability checklist](#10-scanability-checklist)
11. [Build, preview, deploy](#11-build-preview-deploy)
12. [Related rules & docs](#12-related-rules--docs)

---



## Brand tokens

Defined in `index.html` ****`:root`. `metrics.css` repeats the core GG set for the metrics page.

### Cockpit colors


| Token               | Default               | Use                                           |
| ------------------- | --------------------- | --------------------------------------------- |
| `--gg-gold`         | `#c9a86c`             | Rare critical CTA / milestone only            |
| `--gg-gold-bright`  | `#e3c58d`             | Rare critical highlight only                  |
| `--gg-gold-dark`    | `#b8860b`             | Critical metallic accent only                 |
| `--gg-cream`        | `#f8f5ef`             | Page background (`--bg`)                      |
| `--gg-cream-panel`  | `#f3ede4`             | Nested panels                                 |
| `--gg-chart-plot`   | `color-mix(#3a1a6e 15%, #fffcf7)` | **LOCKED** · chart plots + every KPI tile panel · shield purple @ 15% · Kate 10/18/2026 · do not change |
| `--gg-paper`        | `#fffcf7`             | Cards, inputs (`--surface`)                   |
| `--gg-brown`        | `#3d3028`             | Body text (`--text`)                          |
| `--gg-brown-muted`  | `#5c4f45`             | Secondary (`--secondary`)                     |
| `--gg-royal-deep`   | `#2d1454`             | Legacy deep purple · ranks / picker accents   |
| `--gg-royal`        | `#3a1a6e`             | Chart primary · ranks · project scores        |
| `--gg-royal-blue`   | `#1e3a8a`             | Intake / Pav blue · equals `--pav-shield-blue` |
| `--gg-royal-mid`    | `#4c1d95`             | Focus rings                                   |
| `--pav-shield-navy` | `#0c1a48`             | Cockpit title · active chrome accents         |
| `--pav-shield-blue` | `#1e3a8a`             | Section heads · active tabs · month pills · Kate 10/18/2026 |
| `--pav-shield-green` | `#005f3e`            | Shield feather emerald · reserved · Kate 10/18/2026     |
| `--pav-shield-gold` | `#d8a850`             | Section left rule · title underline · zone accents |
| `--pav-shield-gold-dark` | `#b07828`        | `--gg-head-accent` · shield rim dark          |
| `--gg-burnt`        | `#c45c26`             | Secondary chart series only                   |
| `--gg-forest`       | `#2d5a3d`             | Legacy forest family; not a positive alias    |
| `--gg-rose`         | `#b23a78`             | Website / HubSpot / referral series           |
| `--gg-plum`         | `#6a5acd`             | Spend / cost series                           |
| `--gg-slate`        | `#64748b`             | Neutral / unavailable category                |
| `--gg-caution`      | `#eab308`             | Watch / pending semantic state                |
| `--gg-royal-dim`    | `rgba(45,20,84,0.12)` | Selected wash                                 |
| `--gg-royal-border` | `rgba(45,20,84,0.38)` | Borders                                       |
| `--gg-negative`     | `#cf2d56`             | **Negative numbers only** (− values / gaps)   |
| `--gg-positive`     | `#1f8a65`             | Cash in / target hit only                     |
| `--gg-poo-fill`     | `#db2777`             | Locked poo inside · Referrals Border · 11/01/2026 |
| `--gg-poo-outline`  | `#8d2154`             | Locked poo contour only                       |
| `--gg-poo-face`     | `#6c1e43`             | Locked poo pupils and mouth                   |

Percentage-change labels use black, regular-weight `↑ +N%` / `↓ −N%` text. Do not color or bold them.


### Dark panels and chart series


| Token                              | Default                                      | Use                                      |
| ---------------------------------- | -------------------------------------------- | ---------------------------------------- |
| `--gg-series-1` … `4`              | royal · burnt · rose · slate                  | KPI chart series                         |
| `--gg-head-accent`                 | Pav shield gold-dark                         | Title underline, zone bars, section accents |
| `--pav-ink` / `--pav-ink-panel`    | near-black                                   | Chat and thank-you dark shells           |
| `--pav-text`                       | `#e8e8ec`                                    | Text on **dark** panels only             |
| `--pav-border`                     | royal rgba                                   | Dark panel borders                       |
| `--pav-gradient-panel` / `-accent` | royal / burnt → ink                          | Dark shells only                         |
| `--pav-teal` / `--peacock-teal`    | `#0f766e`                                    | Peacock teal accent when needed · Kate 11/09/2026 |
| Cockpit title                      | `--pav-shield-navy` + gold rule · no shield mark | `.cockpit-title`              |


Semantic aliases (`--bg`, `--surface`, `--text`, `--border`, `--gradient-brand`, `--radius`, `--space-*`) map to GG tokens — prefer editing the `--gg-*` / `--pav-shield-*` sources.

**Gold lock:** shield gold is allowed on section left rules, cockpit title underline, and zone accents. CTA gold stays for Review Plan / continue, thank-you milestones, and Solutions callouts. Never use gold as a chart category. Semantic red/yellow/green stays in written status, values, corner marks, and non-tile callouts. Monthly KPIs tiles use Pav shield navy wash + border. Teal is allowed when it fits the peacock brand.

### Layout scale


| Token                                                     | Default            | Use                           |
| --------------------------------------------------------- | ------------------ | ----------------------------- |
| `--radius`                                                | `12px`             | Cards, panels                 |
| `--space-sm` / `--space-md` / `--space-lg` / `--space-xl` | `0.75` → `2.75rem` | Gaps                          |
| `--gg-section-body-pad-top`                               | `1.25rem` (20px)   | **LOCKED Kate 10/23/2026.** Gap under every section head before tiles/charts. Same on KPIs · Data · Lead Source · Recommendations · Status Updates · metrics.html. Token also drives side/bottom via `--gg-section-body-pad-x` / `--gg-section-body-pad-bottom` (`1rem`). Exception: `.kpi-section-leads-split > .kpi-section-body` stays `padding: 0` so split panels own their chrome. |
| `--font-min-rem`                                          | `0.875rem` (14px)  | Labels, hints — UI copy floor |




### Contrast (ADA)

On cream/paper (`--bg`, `--gg-paper`, `--surface-plan`): use `--text`, `--gg-brown`, or `--gg-royal` only.

**Never** put `#f0f4fc`, `--pav-text`, or white rgba washes on light panels.

**Chart number labels** on plots and goal tiles: `--gg-brown` (`#3d3028`) or `#111`. Never `#fff`, `#ffffff`, or white. Place the count outside the bar fill, above or beside the bar, so ink sits on the plot field. Short bars must not hide the number inside the fill.

Links on light: `--gg-royal` + underline. Focus: `outline: 2px solid var(--gg-royal-mid)`.

---



## 4. Typography


| Element               | Selector / location    | Pattern                                                                     |
| --------------------- | ---------------------- | --------------------------------------------------------------------------- |
| Body (cockpit)        | `body` in `index.html` | Georgia / Times, serif · `1.14rem` · line-height `1.65` — “legal memo” feel |
| Body (metrics page)   | `metrics.css` `body`   | system-ui sans — metrics-only exception                                     |
| Cockpit title         | `.cockpit-title`       | `clamp(1.05rem, 2.2vw, 1.65rem)`, weight 800, nowrap one line, `--pav-shield-navy` + gold underline · no shield mark · copy Pav Law Performance Metrics & Goals Dashboard |
| Section / zone labels | `.picker-zone-label`   | Uppercase navy label + gold rule                                      |
| KPI section titles    | `.kpi-section-title`   | Bold white; summary = solid `--pav-shield-blue` fill · no left gold bar                  |
| Card titles           | `.card-title`          | ~`1.28rem`, weight 800, royal                                               |
| Card summary bullets  | `.card-summary-bullets li` | `1.11rem` — 2pt above the `0.94rem` detail bullet in `.card-objectives li` |
| KPI report title      | `.kpi-report-title`    | `1.35rem`, weight 800, royal                                                |
| Table headers         | `.toc-table thead`     | Uppercase, muted brown                                                      |


**Section title pattern:** solid Pav shield blue header → short uppercase white label → mist hint. No left gold rule. No pale wash.

To switch cockpit body to sans: change only `body { font-family }` in `index.html`; re-check card density.

---



## 5. Layout patterns

```
┌─ cockpit-header ───────────── title + subtitle
├─ cockpit-tabs ─────────────── KPIs | Data | Lead Source | Status Updates
│
├─ [KPIs] ───────────────────── kpi-report.js → #kpi-report-kpis
│     collapsible .kpi-section (<details>)
│     .kpi-stat-card / .kpi-goal-card tiles
│     .kpi-split-grid → .kpi-split-panel (side-by-side; stack ≤900px)
├─ [Impact] ─────────────────── #completed-list + #revenue-calculator
└─ [Status Updates]
   ├─ .picker-zone-priorities ── Quote Calculator hidden while no open bids
   ├─ WIP on project tiles + overview popup · status % on overview bullets
   ├─ .picker-zone-outlines ──── value filters + priority table
   └─ .picker-zone-cards ─────── project cards → overviews

Overlays: chat · confirm · thank-you
```


| Pattern           | Classes                                | Behavior                                        |
| ----------------- | -------------------------------------- | ----------------------------------------------- |
| Cockpit tabs      | `.cockpit-tabs`, `.view-tab`           | One active view; royal active fill              |
| KPI sections      | `.kpi-section`, `.kpi-section-summary` / `-static` | Solid shield-blue head. Body uses `--gg-section-body-pad-top` so the gap under the head matches Monthly KPIs on every tab and on metrics.html. Lead Source `.ls-card-body` and `.kpi-split-panel-body` use the same top pad. |
| Stat / goal cards | `.kpi-goal-card` on Monthly KPIs · `.kpi-stat-card` only outside that grid | **Revenue chrome on every Monthly KPI tile:** royal wash gradient, 2px royal border, 12px radius. No plain paper tiles in `.kpi-goals-grid`. No yellow/red/green/blue status border/wash. **Same-row equal height** via `.kpi-tile-with-projects` subgrid. Inner `.kpi-goal-visual` plot panel is fixed height `12rem` on every tile, same shield-purple @ 15% wash as chart plots (`--gg-chart-plot`). Kate 10/18/2026. **Title** `.kpi-stat-id` sits at the top of that panel · uppercase · letter-spacing · royal serif · plot/gauge fills the space below |
| Tile + Solutions  | `.kpi-tile-with-projects`             | Card band + Solutions band; cards in a row match height on all pages |
| KPI tile grid     | `.kpi-tiles-4`                         | Goal cards and metric tiles in one flow, 4 per row; narrow-pane trim ≤1000px, 2-col ≤560px, 1-col ≤380px |
| Split grids       | `.kpi-split-grid`, `.kpi-split-panel`  | Shared box chrome; 2-col → 1-col ≤900px         |
| Project cards     | `.card`, `.card.selected`              | Box border/shadow; selected = royal wash        |
| Zone labels       | `.picker-zone` + `.picker-zone-label`  | Royal/burnt accent heads; scan breaks between areas |
| Charts            | `chartBlock()` + `.data-chart-table-grid` | **Locked:** 2 columns side by side on every tab · each card = required `.kpi-chart-head` title · plot · **detail table with series swatches** · never a color key under the plot · never a lone full-width chart · never hide the breakdown behind “Show table” |


Confirm flow: payment options → submit → fixed SOW emailed by private link → Andrew checkbox signature → Kate private countersign link → final PDF email + Drive archive. Andrew can continue to the QuickBooks deposit after his signature. Action items appear on thank-you / email — not on the picker browse zones.

---



## 6. KPI chart colors

**Structure:** every graph card uses `chartBlock({ title, chart, table, … })` — **required** header title in `.kpi-chart-head` only. Do not add a chart subtitle or period/source subhead under the title. Then plot + detail table. **No color key under the plot** — series identity lives in table swatches only (`chartBlock` does not inject `.kpi-stack-legend` into `.kpi-chart-plot`). **KPIs / Recommendations:** wrap pairs in `chartPairGridHtml()` / `.data-chart-table-grid` — two columns side by side; detail table under each plot. **Data tab / Key Channel stack:** stack full-width cards in `.data-chart-table-stack` with a royal top border between cards; inside each card `.kpi-chart-split` puts plot left and descriptive table right. Odd leftovers on paired tabs sit in the left cell of the next row. Section heads alone do not satisfy the chart-title rule. Rotated Y-axis titles must clear tick labels (left pad ≥ 84 for multi-word axis titles — see REPORTING-BRAND-GUIDE §7). Stacked lead charts use the same pad as Lead Cost bars. **Y-scale headroom:** top tick ≥ one integer above the highest data point (same guide §7). Financial Breakdown is locked to 300 contacts and $40k spend while current data remains below those tops. No horizontal scroll on reporting tables, locked 11/28/2026: tables across KPIs, Goals, Data, and Lead Source fit their container width without a lateral scrollbar. Stack multi-word or multi-part column headers onto 2 lines, allow `white-space: normal` on sortable and wide table headers with tight cell padding, and split wide Lead Source month detail into paired condensed tables under the directory chart. Justia and FindLaw cards share `.ls-card-pair`. See REPORTING-BRAND-GUIDE §9.

**Plot field · LOCKED Kate 10/18/2026:** `--gg-chart-plot` = shield purple at 15% on paper behind every chart and every KPI `.kpi-goal-visual` panel. Do not change opacity or invent a second wash. Stacked bars use a single **royal-deep** stroke — never white/paper outlines between segments.

**Value labels:** `.kpi-target-bar-val` and other plotted counts use `--gg-brown` (`#3d3028`). Gauge scale ticks stay `#111`. Never white text on bars, goal tiles, or light plots. Counts sit above or beside the fill, not inside it. Combo charts: counts and spend labels sit above the series — never on the line. **Monthly Revenue:** bar totals ≥ $100k are green (`#1f8a65`) via `cashBarLabelFill()` — not red for missing the $150k goal.

**Plot density (locked · 10/08/2026):** Bar and combo charts must fill the plot field. Single-series bars use about **75–80%** of each category slot. Paired practice-area bars use about **85–90%** of the slot for the pair. Do not ship thin bars with large empty yellow gutters between groups. Data / stacked-plot value labels target **15–16px**, category labels **15px**, axis ticks **13px**. Opportunity callout labels **12px**. Prefer taller plot boxes (~340–380 viewBox height) over sparse short charts. Do not override value labels with inline `font-size:9px`.

**Locked triad** (unique, high-contrast — no two similar purples adjacent):


| Role                                           | Hex       | Token / note     |
| ---------------------------------------------- | --------- | ---------------- |
| Primary / cases / Military                     | `#3a1a6e` | `--gg-series-1` / `--gg-royal` |
| Digital / Search / Core DV                     | `#c45c26` | `--gg-series-2` / `--gg-burnt` |
| Website / HubSpot / NTGUILT                    | `#b23a78` | `--gg-series-3` / `--gg-rose` |
| Neutral / unavailable                          | `#64748b` | `--gg-series-4` / `--gg-slate` |
| LSA / intake                                   | `#1e3a8a` | `--gg-royal-blue` |
| Spend / cost                                   | `#6a5acd` | `--gg-plum` |

Locked Channel Color Map, 11/28/2026. Every chart, funnel, donut, legend, and table swatch pulls from `CHANNEL_COLORS` in `kpi-report.js` and `--gg-channel-*` in `index.html` and `metrics.css`:

| Channel | Color Name | Hex | Token |
| --- | --- | --- | --- |
| Search / Paid Search / PPC / Google Ads | Burnt Orange | `#c45c26` | `--gg-channel-search` |
| LSA | Royal Blue | `#1e3a8a` | `--gg-channel-lsa` |
| Websites / HubSpot Forms | Rose | `#b23a78` | `--gg-channel-websites` |
| Yelp | Violet | `#7c3aed` | `--gg-channel-yelp` |
| Justia | Peacock Blue | `#0284c7` | `--gg-channel-justia` |
| FindLaw | Burgundy | `#7f234f` | `--gg-channel-findlaw` |
| Referral | Peacock Teal | `#0f766e` | `--gg-channel-referral` |
| Other | Slate | `#64748b` | `--gg-channel-other` |


**Cases MoM stack:** Closed `#64748b` · New `#1e3a8a` · Red accounts `#b23a78` (red accounts are rose as a named category, not alert red).

**Forbidden:** `--gg-negative` only for negative deltas. Half-moon gauges in progress use the red → caution → positive rim gradient — never a solid green fill while behind target. Solid `--gg-positive` is only for celebrate / target hit. Target achievement is green, not gold.

**Half-moon gauge format:** numeric value only at the inside base of the arc; no descriptive or target text inside/beneath the gauge. Keep both endpoint scale labels black (`#111`) in every state. Goal ticks are unlabeled; nearby title/stat copy carries the context. Revenue dial matches Lead Calls: progress rim while collected is under goal; solid positive only when collected hits the monthly goal.

Agent rule: `[.cursor/rules/pav-law-kpi-charts.mdc](../../../../.cursor/rules/pav-law-kpi-charts.mdc)`

---



## 7. Value icon color map

**One map only.** Filter tiles and Project Outlines ICONS column share `.value-icon.icon-{id}` → `--vi-`* tokens in `index.html` `:root`.


| Icon id        | Label        | Badge bg / fg / border            |
| -------------- | ------------ | --------------------------------- |
| `foundation`   | Foundation   | `#d4ddd0` / `#3d3028` / `#5c4f45` (sage/brown) |
| `retainer`     | Retainer     | `#818cf8` / `#312e81` / `#4f46e5` |
| `leads`        | Leads        | `#fb923c` / `#7c2d12` / `#ea580c` |
| `crm`          | CRM          | `#a78bfa` / `#4c1d95` / `#7c3aed` |
| `hubspot`      | HubSpot      | `#ff7a59` bg · white sprocket (official company mark) · `#e85d3d` border |
| `seo`          | SEO          | `#60a5fa` / `#1e3a8a` / `#2563eb` (blue) |
| `referrals`    | Referrals    | `#f472b6` / `#831843` / `#db2777` |
| `efficiency`   | Analytics    | `#94a3b8` / `#1e293b` / `#64748b` (slate) |
| `finance`      | Finance      | `#6b9b76` / `#1e3a2f` / `#3d6b4f` (forest) |
| `intake`       | Intake       | `#c4b5fd` / `#2d1454` / `#4c1d95` (royal) |
| `creative`     | Creative     | `#e879f9` / `#701a75` / `#c026d3` |
| `general`      | Growth       | `#94a3b8` / `#0f172a` / `#64748b` |


Chip soft tints: `--vi-*-chip` / `--vi-*-chip-border` (do not replace badge fills).

Palette comment in `:root`: `value-icon-palette v=20260724-finance`.

**Forbidden:** filter-only purple overrides · duplicate hex under `.toc-value` · second palette in `app.js` / `projects-data.js` / markdown.

Agent rule: `[.cursor/rules/pav-law-value-icons.mdc](../../../../.cursor/rules/pav-law-value-icons.mdc)`

---



## 8. Do / don’t



### Do

- Edit `:root` tokens first; let components inherit.
- Keep cream + brown + **deep royal** as the light-UI voice; reserve gold for rare critical highlights.
- Keep Georgia body on the cockpit for memo/brief tone.
- Keep chart series distinguishable (royal / blue / burnt / rose / plum / slate).
- Keep chart text clear of bars and other labels. Reference captions live in the top pad. Bar totals use `barLabelY()`.
- Shared box chrome: `--gg-box-border`, `--gg-box-shadow`, `--gg-head-accent` on section heads.
- Use red only for negatives and unverified **✕** badges. Verified tiles and panels use **one** green check corner mark — never stack a second check on a nested chart card inside an already-verified panel or Data `.kpi-section`. One `?` help control per owner: section help or chart help, not both on the same single-chart section.
- Keep every KPI tile on its standard component surface. Status may change the written label, value color, or corner mark, never the tile border, left rule, background, or wash.
- One job per section; collapsible KPI topics stay focused.



### Don’t

- Overlapping chart text: bar totals on top of Avg/target captions, category labels crushed together, or white numbers inside bar fills. Use `barLabelY()` / `chartTopAnnoY()` and top-pad annotations.
- Generic AI look: purple-on-white marketing gradients, Inter/Roboto stacks as “brand,” glow blobs, pill spam, card walls with heavy shadows.
- Gradient text on `.cockpit-title`; use solid `--gg-royal-deep` with the standard burnt rule.
- Gold on ranks, scores, table chrome, ordinary badges, category series, target-hit gauges, or selected rows.
- Light-on-light or `--pav-text` on cream panels.
- White or `#fff` number labels on chart bars, goal tiles, or light plots.
- Swap chart series to two near-identical purples.
- `#3a1a6e` on Pav client print. Letters, glovebox inserts, and mailers use Pav blue `#1e3a8a`. Guide dashboard ranks stay `--gg-royal`.
- Recolor value icons on one surface only.
- Put branding hex in project markdown or `projects-data.js`.

Voice: practical law-firm cockpit for Andrew/team — polished, scannable, not startup-landing or dashboard-wallpaper.

---



## 9. Images & assets


| Asset                | Path                              | Referenced from        |
| -------------------- | --------------------------------- | ---------------------- |
| Poo count icons      | `assets/poo/poo-1.png` through `poo-5.png` | Locked poo icon |


Locked 11/01/2026. Inside is Referrals Border `#db2777`, token `--gg-poo-fill`. Outline is `#8d2154`, token `--gg-poo-outline`, contour only. Face is `#6c1e43`, token `--gg-poo-face`. Pupils and mouth are the same color. No ring around the pupils. No dark blue. Background is transparent. Each file is one horizontal line of small icons, from one poo through five.

Replace files or update paths in `content/settings.md`, then `npm run build` if settings affect generated output.

---



## 10. Scanability checklist

- [ ] Picker zones have `.picker-zone` + visible `.picker-zone-label`
- [ ] Sticky continue/submit bar readable on long lists
- [ ] Table zebra; selected row royal wash
- [ ] Cards spaced with `var(--space-lg)`
- [ ] Summary / value bullets: left royal border (`.card-tldr`)
- [ ] KPI sections collapsible — one topic per `<details>`
- [ ] No light-on-light on Priorities / plan / outlines tables
- [ ] Links underlined or clearly distinct
- [ ] Tab/button `:focus-visible` ring
- [ ] Red **✕** = unverified; one green check = export-backed — never two checks on one panel
- [ ] KPI tiles use standard chrome — no yellow, red, or green status border/wash

---



## 11. Build, preview, deploy

```bash
cd gilded-goose/clients/pav-law/project-picker
python3 -m http.server 8765
# open http://localhost:8765/index.html
```

Hard-refresh after CSS edits. Bump `?v=` on scripts if cached.

1. Edit `index.html` and/or `kpi-report.js` / `metrics.css`
2. Preview locally
3. Push — [GITHUB-PUSH.md](GITHUB-PUSH.md)

No `npm run build` for pure CSS/HTML/JS layout. Run build only if `content/**/*.md` or settings changed.

---



## 12. Related rules & docs


| Doc / rule                                | Role                                   |
| ----------------------------------------- | -------------------------------------- |
| **This file**                             | Branding + formatting (single hub)     |
| [REPORTING-BRAND-GUIDE.md](REPORTING-BRAND-GUIDE.md) | Reporting color coding + shade ramp + table catalog |
| [CONTENT-INDEX.md](CONTENT-INDEX.md)      | Every string by page                   |
| [CONTENT-EDIT.md](CONTENT-EDIT.md)        | Project markdown workflow              |
| [CONTENT-WRITING-GUIDE.md](CONTENT-WRITING-GUIDE.md) | Yelp Ads · keywords · SEO/AI external copy |
| [content/INDEX.md](content/INDEX.md)      | Project list (Kate-owned)              |
| [README.md](README.md)                    | Entry + deploy pointers                |
| `.cursor/rules/pav-law-kpi-charts.mdc`    | Chart structure + locked series colors |
| `.cursor/rules/pav-law-value-icons.mdc`   | One value-icon palette                 |
| `.cursor/rules/gilbert-guide-content.mdc` | Don’t clobber `content/INDEX.md`       |


When palette or chart conventions change, update **this file** and the matching `.mdc` rule in the same PR.