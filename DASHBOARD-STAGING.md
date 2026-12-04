# Dashboard staging

Single file for all Guide dashboard staging. Merged 09/10/2026 from the separate `DASHBOARD-STAGING-*.md` files.

Rule: aggregates only. Never paste client names, phones, or matter IDs.

Edit target when wiring: [`kpi-report.js`](kpi-report.js). Design canvas: `dashboard-staging-designs.canvas.tsx`.

## Contents

- [Visuals index](#visuals-index)
- [Avg Case Value](#avg-case-value)
- [Yelp leads matched to MyCase](#yelp-leads-matched-to-mycase)
- [Cost per Case #30](#cost-per-case-30)
- [Missed Opportunity #19](#missed-opportunity-19)
- [$100k cash calculator](#100k-cash-calculator)
- [Pace · cash forecast · ROAS](#pace--cash-forecast--roas)
- [New vs current Trust](#new-vs-current-trust)
- [Case forecast 2026](#case-forecast-2026)
- [New cases MoM / YoY](#new-cases-mom--yoy)
- [Time to close](#time-to-close)

## Visuals index

Status: design review hub for charts and tile mocks before Guide wire.

Visual surface: Cursor canvas
`file:///Users/gildedgoose/.cursor/projects/Users-gildedgoose-Documents-1-Cursor-Helper/canvases/dashboard-staging-designs.canvas.tsx`

Open that canvas beside chat for final layout and color review. Numbers stay owned by the sections below. Edit this file first; refresh the canvas if counts change.

Brand locks for Guide ship: gold only for rare critical CTA · cases blue · cash green · spend purple · time oldest → newest left to right · chart header title only. Teal allowed when it fits · Kate 11/09/2026.

---

### Sections on the design canvas

| # | Visual | Staging source |
| - | ------ | -------------- |
| 1 | New cases MoM bars + tile mock | [New cases MoM / YoY](#new-cases-mom--yoy) |
| 2 | YoY counts + YoY % bars · live on Data tab | [New cases MoM / YoY](#new-cases-mom--yoy) |
| 3 | Case forecast actual vs forecast | [Case forecast](#case-forecast-2026) |
| 4 | New vs current Trust tiles only | [New vs current Trust](#new-vs-current-trust) |
| 5–6 | Pace · MoM cash forecast · ROAS | [Pace · cash forecast · ROAS](#pace--cash-forecast--roas) |
| 7 | Time to close tile mock · blocked until FA + closed export | [Time to close](#time-to-close) |
| 8 | Cost per Case #30 · staged off Data tab 09/10/2026 | [Cost per Case #30](#cost-per-case-30) |
| 9 | Missed Opportunity #19 · staged off Data tab 09/10/2026 | [Missed Opportunity #19](#missed-opportunity-19) |
| 10 | Avg Case Value · staged off Data tab 09/10/2026 | [Avg Case Value](#avg-case-value) |
| 11 | $100k cash calculator · draft | [$100k cash calculator](#100k-cash-calculator) |
| 12 | Yelp leads matched to MyCase · fee table · staged 10/02/2026 | [Yelp leads matched to MyCase](#yelp-leads-matched-to-mycase) |

---

### Approve → wire

1. Review the canvas section
2. Confirm numbers in the matching section below
3. Wire into `kpi-report.js` / Guide Data or Key metrics
4. Do not paste into [PAID-MEDIA-OPS-DRAFT.md](PAID-MEDIA-OPS-DRAFT.md) body until asked

---

## Avg Case Value

Status: staged off Guide Data tab on 09/10/2026. Was the last Financial Breakdown tile. Model still runs in [`kpi-report.js`](kpi-report.js) via `avgCaseValueModel` / `DATA.avgCaseValue`. Restore live by putting `avgCaseValueCardHtml()` back in `financialBreakdownTilesHtml()`.

Rule: aggregates only. Cash collected ÷ new cases on complete months. Not by client.

Help / source: `KPI_HELP["avg-case-value"]` · `KPI_SOURCES["avg-case-value"]`

---

### Live snapshot when staged · May–Aug 2026

| Field | Value |
| ----- | ----- |
| Period | May–Aug 2026 · complete months only · Sep* out |
| Avg case value | $3,615 |
| Formula | $408,520 collected ÷ 113 new cases |
| Contracted mean fee | $5,662 |
| Net of $779 marketing cost per case | $2,836 stays with the firm |

Note when staged: Collections mix older-case payments with new deposits. Contracted fee at signing is the cleaner case-value basis when available. Tile showed red period mark while dash month was September because May–Aug stack does not include Sep*.

---

### Wire notes when approved

- Data tab Financial Breakdown tile via `avgCaseValueCardHtml`
- Same complete-month stack as staged Cost per Case #30
- Related: [Cost per Case #30](#cost-per-case-30)

---

## Yelp leads matched to MyCase

Status: live on Guide as of 10/08/2026. Aggregates only. No client names.

Surfaces: Yelp Reviews tile rows · Leadsource: Yelp cards · Lead Cost Per Channel Yelp $/lead and Yelp signed $/signed · channel rollup Cost / unit.

Sources: Yelp lead inbox screenshots 10/02/2026 · Contact_10-08 Lead Source=Yelp · Case_balance_summary_10-08 contracted Total · Trust_account_summary_10-08 · Aug–Sep Yelp Ad spend $505.25.

---

### Yelp leads matched to MyCase · Case_balance Total + Trust_10-08

| Month | Signed cases | Contracted fees | Trust Credits |
| ----- | ------------ | --------------- | ------------- |
| Jul | 2 | $8,500 | $3,145 |
| Aug | 1 | $15,000 | $6,000 |
| Sep | 0 · 1 Potential Case only | $0 | $0 |
| Total | 3 with fee | $23,500 | $9,145 |

Mean signed fee: $7,833. Cost / signed: $168 = $505.25 Aug–Sep Ad spend ÷ 3 signed.

Match rollup: 5 Contact hits · 3 signed with Case_balance Total · 1 Potential Case $0 · billing-contact trust rolls into the Aug homicide matter.

---

### Open work

- Confirm whether contracted fee stays Case_balance Total or moves to Contact fee fields when filled
- Pull newer Yelp Ads Leads by type when Sep/Oct inbox screenshots land
- Do not publish client names on Guide

---

## Cost per Case #30

Status: staged off Guide Data tab on 09/10/2026. Was Financial Breakdown tile. Model still runs in [`kpi-report.js`](kpi-report.js). Restore live by removing `archived: true` on `#30` and putting the tile back in `financialBreakdownTilesHtml()`. Avg Case Value was staged separately on 09/10/2026 · [Avg Case Value](#avg-case-value).

Rule: aggregates only. Firm-wide marketing cost ÷ new cases. Not by channel.

Help / source: `KPI_HELP["#30"]` · `KPI_SOURCES["#30"]`

---

### Live snapshot when staged · May–Aug 2026

| Field | Value |
| ----- | ----- |
| Period | May–Aug 2026 · complete months only · Sep* out |
| Cost per case | $779 |
| Formula | $67,017 media + $12,000 management + $3,000 HubSpot + $6,000 Referral Sites ÷ 113 cases |
| Note | Known stack only. Prior payments and subscriptions still on monthly installments are not fully visible. At least $20k this year is not paid off. Final amount unknown. |

#### Month inputs

| Month | Media | Management | HubSpot | Referral Sites | Cases |
| ----- | ----- | ---------- | ------- | -------------- | ----- |
| May | $17,011 | $3,000 | $0 | $1,500 | 22 |
| Jun | $21,502 | $3,000 | $1,000 | $1,500 | 36 |
| Jul | $21,818 | $3,000 | $1,000 | $1,500 | 35 |
| Aug | $6,686 | $3,000 | $1,000 | $1,500 | 20 |
| Total | $67,017 | $12,000 | $3,000 | $6,000 | 113 |

Stack rules: Search + LSA media from `casesLeadsSpend` · $3,000/mo digital management · $1,000/mo HubSpot from Jun onward · $1,500/mo Referral Sites. Partial months with `*` stay out of the average.

---

### Wire notes when approved

- Data tab Financial Breakdown tile via `kpiCostPerCaseCardHtml` / `hydrateMarketingCostPerCaseKpi`
- Keep Avg Case Value on the same complete-month basis
- Refresh after each Contact + ledger + media pull
- Related: [$100k cash calculator](#100k-cash-calculator) · Referral Sites $1,500/mo knob

---

## Missed Opportunity #19

Status: staged off Guide Data tab on 09/10/2026. Was Financial Breakdown tile. Model and `phoneByMonth` stay in [`kpi-report.js`](kpi-report.js). Restore live by removing `archived: true` on `#19` and putting `missedOpportunityTextCardHtml()` back in `financialBreakdownTilesHtml()`.

Rule: aggregates only. Never paste Call details caller numbers or LSA Customer names.

Help / source: `KPI_HELP["#19"]` · `KPI_SOURCES["#19"]`

---

### Live snapshot when staged · September 2026

| Field | Value |
| ----- | ----- |
| Period | September 2026 |
| Est. lost / mo | $6,200 |
| Est. lost · quarter | $35,133 |
| Est. lost · year | $56,212 |
| Missed call rate target | 10% or less |
| Weekday | 58% · 15 of 26 |
| Weekend | No calls |
| Search Call details | Sep 1–10 · 26 calls · 11 Received · 15 Missed · answered 42% |
| Uncharged LSA | 11 of 15 inbox leads |

Method note on the tile:

Uncharged LSA calls this month: 11 of 15. To value them, pull the LSA inbox, filter Charge status to not charged, then check each one against the phone log for an outbound callback to the same number within 48 hours. Count only the never-reached calls as lost, and apply the same lead-to-case rate.

#### Formula

Missed Search calls × 7.3% lead→case × avg case value $5,662.

Month / quarter / year sum missed calls in that window from `phoneByMonth`. Uncharged LSA calls are not in the dollar total until the 48-hour callback check is done.

#### phoneByMonth · Sep*

| Metric | Value |
| ------ | ----- |
| Calls | 26 |
| Received | 11 |
| Missed | 15 |
| Answered % | 42% |
| Weekday calls / missed | 26 / 15 |
| Weekend calls / missed | 0 / 0 |

---

### Wire notes when approved

- Data tab Financial Breakdown via `missedOpportunityTextCardHtml`
- Green check only when `phoneByMonth` has the current tile month
- Related: HsVoip · LsaCall · #21 Answered Calls · #33 lead→case placeholder 7.3%

---

## $100k cash calculator

Status: draft only. Moved out of [PAID-MEDIA-OPS-DRAFT.md](PAID-MEDIA-OPS-DRAFT.md) on 09/08/2026 per Kate note. Wire into Guide as a live calculator on Financials / Predictions. Edit target: [`kpi-report.js`](kpi-report.js).

Same $100k goal as KPI cash tiles.

Rule: aggregates only.

---

### Locked defaults · as-of 09/08/2026

Updated from Jan–Aug Trust Credits + May–Aug Search / LSA where complete. Sep calendar media still open.

| Knob | Default | Source |
| ---- | ------- | ------ |
| Cash goal | $100,000 / mo | Guide cash tile |
| Cash per new case | $4,123 | Jan–Aug 2026 Trust Credits $700,921 ÷ 170 cases · cash-credits-by-month |
| Signed cases needed | 25 | floor($100k ÷ $4,123) + 1 |
| Signed % | 54.1% | 2026 dated leads with Conversion date · MyCase has no Agreement Signed status |
| Weekday answer % | 65% | Search Call details May 1–Aug 6 · 202 / 311 · hold until Sep Call details |
| Weekend answer % | 50% | Same file · 10 / 20 · thin sample |
| Mix answer % | 64% | 212 / 331 all days |
| Target answer % | 90% | Intake target · not measured |
| Search $ / originating call | $66 | May–Aug Search $21,963 ÷ 331 Call details rows |
| LSA $ / inbox | $130 | May–Aug LSA $45,054 ÷ 348 inbox phones |
| Digital ads management | $3,000 / mo | Retainer · does not scale with call count |
| Referral Sites | $1,500 / mo | Guide #30 |

Prior Aug 12 lock used Jan–Jul cash/case $3,949 · 26 signed · Search $70 · LSA $135. Replaced above when Jan–Aug Trust and May–Aug media were available.

---

### Sliders the owner can move

Cash goal · cash / case · signed % · weekday answer % · weekend answer % · mix % weekend of Search calls · Search $ / call · LSA $ / inbox · management · HubSpot · Referral Sites.

Toggle: CRM funnel vs measured phones. CRM funnel treats every answered Search call as one dated MyCase lead. Measured phones uses May–Jul 93 new cases ÷ 595 Search + LSA phones = 15.6% phone → case.

---

### Recalc

CRM path:

1. Signed needed = floor(cash goal ÷ cash per case) + 1
2. CRM leads = ceil(signed needed ÷ signed %)
3. Search calls = ceil(CRM leads ÷ answer %)
4. Search media = calls × Search $ / call
5. Search media + management = Search media + $3,000
6. All-in = that + HubSpot + Referral Sites

Measured-phone path:

1. Paid phones = ceil(signed needed ÷ 15.6%)
2. Split phones by May–Jul mix · Search 308 / 595 · LSA 287 / 595
3. Search media + LSA media + $3,000 + $1,000 + $1,500

---

### Snapshot at locked defaults · measured-phone path

At 25 signed cases: paid phones ≈ ceil(25 ÷ 0.156) = 161 · about 83 Search + 78 LSA · Search media ≈ $5,478 · LSA media ≈ $10,140 · all-in with management + Referral Sites ≈ $20,118 before HubSpot.

54.1% is CRM lead → signed. It is not phone → signed. Do not ship a CRM-only call path as a forecast until answered Search is joined to MyCase.

---

### Wire notes when approved

- Live calculator on Financials / Predictions
- Refresh cash/case after each Contact + ledger pull
- Refresh Search $ / call and LSA $ / inbox after Sep calendar exports

---

## Pace · cash forecast · ROAS

Status: draft for Guide wire. Canvas: `dashboard-staging-designs.canvas.tsx` sections 5–6.

As-of: 09/01/2026 · Contact_09-01 + ledger Credits. Aggregates only.

Cash forecast uses the MoM payment curve across open cohorts. Pace averages are case-volume context only. Do not feed Sep* 0 or pace dollars into `currentCash`.

Single source for pace · MoM cash forecast · ROAS. Tile split New vs Current: [New vs current Trust](#new-vs-current-trust). Cases: [New cases MoM / YoY](#new-cases-mom--yoy).

---

### 1 · Case pace

Jan–Aug Client Created. Pace = 21 / mo. Mix fee is context only. No collectible % calculator until fees-earned / fees-collected is locked.

| Measure | Value |
| ------- | ----- |
| Monthly cases | 12 · 14 · 17 · 15 · 22 · 36 · 35 · 19 |
| Average | 21.25 |
| Pace | 21 / mo |
| Mix fee | $5,432 · Theft / Property out · n=111 |

```mermaid
xychart-beta
  title 2026 new cases vs pace 21
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug]
  y-axis "Cases" 0 --> 40
  bar [12, 14, 17, 15, 22, 36, 35, 19]
  line [21, 21, 21, 21, 21, 21, 21, 21]
```

---

### 2 · Current cash forecast · MoM payment curve

#### Why not first-month only

Clients keep paying after the Created month. Trust Credits land on installment and work schedules MoM. Scaling later months off lag-0 alone treats the deposit as the whole plan. That mis-shapes months +1…+7 when plan % and work billing differ from the first payment.

#### Correct model

```
currentCash(payMonth) =
  PRE2026_RUN_RATE
  + Σ over earlier sign cohorts:
      cashAtLag(sign, months since Created)
```

| cashAtLag source | When |
| ---------------- | ---- |
| Observed Trust $ for that sign × lag | Lag month is complete on the ledger |
| estCohortTotal × SHARE_OF_TOTAL[lag] | Lag not complete yet |
| Matter payment-plan $ by month | When plan shape is in HubSpot / MyCase |

estCohortTotal = sum of known lag $ ÷ sum of those shares. If only lag-0 is known: lag-0 ÷ 0.53.

Same-month new Trust for the pay month stays separate: total Trust ≈ currentCash + lag-0[payMonth].

#### Firm MoM share of cohort total

From matured Jan–Apr Trust after Created. About 90% by month 4.

| Months after Created | Share of cohort total |
| -------------------- | --------------------- |
| Same month | 53.0% |
| +1 | 15.3% |
| +2 | 9.9% |
| +3 | 11.2% |
| +4 | 4.4% |
| +5 | 3.4% |
| +6 | 2.0% |
| +7 | 0.8% |

```mermaid
xychart-beta
  title MoM share of cohort Trust total
  x-axis [Same, +1, +2, +3, +4, +5, +6, +7]
  y-axis "Share" 0 --> 0.6
  bar [0.53, 0.153, 0.099, 0.112, 0.044, 0.034, 0.02, 0.008]
```

PRE2026_RUN_RATE = $11,475 · Jul–Aug avg matched Credits from Created before 2026.

#### Lag-0 Trust and observed MoM rows

Lag-0 = matched same-month Credits. Not total monthly Trust.

| Sign | Lag-0 | Cases | Observed later lags | Est. cohort total |
| ---- | ----- | ----- | ------------------- | ----------------- |
| Jan | $11,250 | 12 | — | $21,226 |
| Feb | $29,300 | 14 | — | $55,283 |
| Mar | $30,500 | 17 | — | $57,547 |
| Apr | $28,000 | 15 | — | $52,830 |
| May | $25,000 | 22 | — | $47,170 |
| Jun | $32,000 | 36 | +1 $14,350 · +2 $11,350 | $73,785 |
| Jul | $53,000 | 35 | +1 $28,100 | $118,741 |
| Aug | $33,000 | 19 | +1 pending Sep* | $62,264 |
| Sep* | $0 | 0 | — | — |

```mermaid
xychart-beta
  title Lag-0 Trust by Created month
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug]
  y-axis "$" 0 --> 60000
  bar [11250, 29300, 30500, 28000, 25000, 32000, 53000, 33000]
```

```mermaid
xychart-beta
  title Jun cohort observed MoM Trust
  x-axis [Same, +1, +2]
  y-axis "$" 0 --> 35000
  bar [32000, 14350, 11350]
```

#### Forecast · Sep–Dec 2026

MoM curve · as-of 09/01. Aug +1 uses share estimate until Sep is complete.

| Pay month | Current forecast | From 2026 cohorts | Pre-2026 |
| --------- | ---------------- | ----------------- | -------- |
| Sep | $46,484 | $35,009 | $11,475 |
| Oct | $37,306 | $25,831 | $11,475 |
| Nov | $27,549 | $16,074 | $11,475 |
| Dec | $20,105 | $8,630 | $11,475 |

```mermaid
xychart-beta
  title Current cash forecast Sep-Dec MoM curve
  x-axis [Sep, Oct, Nov, Dec]
  y-axis "$" 0 --> 50000
  bar [35009, 25831, 16074, 8630]
  bar [11475, 11475, 11475, 11475]
```

Example · Aug signs MoM schedule from lag-0 $33,000:

| Pay month | Cash |
| --------- | ---- |
| Aug | $33,000 |
| Sep | $9,526 |
| Oct | $6,164 |
| Nov | $6,974 |
| Dec | $2,740 |
| Jan '27 | $2,117 |
| Feb '27 | $1,245 |
| Mar '27 | $498 |

```mermaid
xychart-beta
  title Aug signs MoM payout by calendar month
  x-axis [Aug, Sep, Oct, Nov, Dec, Jan, Feb, Mar]
  y-axis "$" 0 --> 35000
  bar [33000, 9526, 6164, 6974, 2740, 2117, 1245, 498]
```

Use calendar pay months and name which sign cohorts feed them.

#### Guide tiles if wired

| Tile | Primary | Secondary |
| ---- | ------- | -------- |
| Case pace | 21 / mo | Jan–Aug avg · not Sep* |
| Current cash | currentCash MoM curve | Pre-2026 + open cohorts |

---

### 3 · ROAS · 2026

Formula: est. collectible ÷ Search + LSA. Collectible basis paused until fees-earned / fees-collected. Table below is a prior lock for ranking months only · not a live calculator.

Live on Guide Data tab · help id `roas-monthly`.

#### Paid-stack band · use for target

| Month | Cases | Collectible | Search | LSA | Media | ROAS |
| ----- | ----- | ----------- | ------ | --- | ----- | ---- |
| May | 22 | $95,612 | $6,005 | $11,006 | $17,011 | 5.6× |
| Jun | 36 | $156,456 | $8,296 | $13,206 | $21,502 | 7.3× |
| Jul | 35 | $152,110 | $7,262 | $14,556 | $21,818 | 7.0× |
| Aug | 19 | $82,574 | $400 | $6,286 | $6,686 | 12.4× |

```mermaid
xychart-beta
  title ROAS paid-stack May-Aug
  x-axis [May, Jun, Jul, Aug]
  y-axis "ROAS" 0 --> 14
  bar [5.6, 7.3, 7.0, 12.4]
  line [5, 5, 5, 5]
```

| Band | ROAS | Basis |
| ---- | ---- | ----- |
| Industry mature | ~3.5×–7× | Agency ROI 250–600% ≈ ROAS ROI+1 |
| Firm proof | 5.6×–7.3× | May–Jul Search + LSA |
| Guide target | 5× | Paid-stack months |
| Watch | below 4× | Soft vs proof |

Aug 12.4× is high partly because Search was paused unpaid.

#### Outliers · do not use for target

Search near $0. Irrelevant for the 5× Guide target.

| Month | ROAS | Why out |
| ----- | ---- | ------- |
| Feb | 19.0× | Search $0 |
| Mar | 80.2× | Search $0 · LSA $921 |
| Apr | 18.9× | Search $0 |
| Jan | — | No media |
| Sep* | — | Pending calendar media |

```mermaid
xychart-beta
  title ROAS outliers Feb-Apr · not for target
  x-axis [Feb, Mar, Apr]
  y-axis "ROAS" 0 --> 90
  bar [19.0, 80.2, 18.9]
```

---

### Still need

| Item | Note |
| ---- | ---- |
| Payment plan $ / shape on matters | Replaces share estimates with real MoM schedules · T071 |
| Full May–Jun+ Trust ledger for early cohort lags | T070 |
| Contact + ledger after 09/01 | Lock Sep lag-0 and complete Aug +1 · T072 |
| Sep paid-media calendar | Finish Sep* ROAS row |
| Fees-earned / fees-collected | Needed before any collectible or ROAS calculator returns |
| Case forecast refresh | Contact_09-01 vs older Jul-25 H1 blend |

---

### Wire when approved

- Current cash from MoM payment curve · optional on Predictions / Key metrics
- Pace tiles optional · never replace currentCash
- ROAS monthly already live on Data tab · target 5× · flag Feb–Apr outliers

---

## New vs current Trust

Status: tile definitions only. Cash forecast / MoM payment curve lives in [Pace · cash forecast · ROAS](#pace--cash-forecast--roas). Do not duplicate forecast formulas here.

As-of: 09/01/2026. Aggregates only.

Canvas: `dashboard-staging-designs.canvas.tsx` section 4 · also `new-vs-current-cash-steadiness.canvas.tsx` for older tile mocks.

---

### Tile definitions

| Tile | Primary | Secondary |
| ---- | ------- | -------- |
| New client Trust | Trust Credits from Clients Created in the same calendar month as the payment | New payers count |
| Current client Trust | Trust Credits from Clients Created in an earlier month | Current payers · optional predicted current $ from projected-pace doc |

No steadiness % · no Uneven/Mixed/Smoother · no weekly CV% on the Current tile.

```mermaid
xychart-beta
  title Trust Credits new vs current
  x-axis [Jul, Aug, Sep*]
  y-axis "$" 0 --> 70000
  bar [51500, 33000, 0]
  bar [42675, 58875, 5500]
```

---

### Numbers · as-of 09/01/2026

Sources: ledger Credits × Contact_09-01 Case Link match · 86% of Jul–Sep events matched. Unmatched $ not in New or Current primary.

| Month | New client Trust $ | Current client Trust $ | Unmatched $ | New payers | Current payers |
| ----- | ------------------ | ---------------------- | ----------- | ---------- | -------------- |
| Sep* | $0 | $5,500 | $0 | 0 | 3 |
| Aug | $33,000 | $58,875 | $12,670 | 15 | 50 |
| Jul | $51,500 | $42,675 | $14,175 | 29 | 47 |

---

### Wire when approved

- Two tiles only on Key metrics / Financials
- Predicted current $ → [Pace · cash forecast · ROAS](#pace--cash-forecast--roas)
- Same-calendar-month Created = New · not a 30-day window on the same tile

---

## Case forecast 2026

Status: draft only. Review here before wiring into Guide / `kpi-report.js`.

Separate from [PAID-MEDIA-OPS-DRAFT.md](PAID-MEDIA-OPS-DRAFT.md).

Source canvas: `pav-client-value.canvas.tsx` · section **2026 case forecast · current month first**.

Rule: aggregates only. Never paste client names into the repo.

Definition: New cases = MyCase Contact group = Client by Created date. Counts are all Clients, not fee-only.

Data lock on canvas: `Contact_07-25-2026.csv` · as of 07/25/2026 · max Created about 07/23/2026. H1 = Jan–Jun complete. Jul–Dec on this chart are still forecast bars even though a newer Contact export exists. Reforecast from `Contact_09-01-2026.csv` before Guide wire.

Design visuals: [Visuals index](#visuals-index) · canvas section 3.

---

### Design mock · charts to approve

```mermaid
xychart-beta
  title 2026 cases actual H1 then forecast H2
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec]
  y-axis "Cases" 0 --> 40
  bar [12, 14, 17, 15, 22, 34, 0, 0, 0, 0, 0, 0]
  bar [0, 0, 0, 0, 0, 0, 14, 15, 14, 15, 12, 14]
```

Guide design: actual bars full opacity · forecast bars lighter. Prefer one Contact as-of before ship so Jul–Aug move to actual.

Tile mock: full-year 198 primary · H1 114 / H2 84 secondary · or Data-tab chart only under MoM.

---

### 2026 case forecast · current month first

Method: equal blend of

1. Seasonal-naive H2: 2025 Jul–Dec × 2026/2025 H1 volume factor → 54 cases
2. 2026 H1 run rate: 19 cases/month × 6 → 114 cases

Primary Jul–Dec = average of those two → 84. Full year = 114 + 84 = 198.

Directional only: one complete prior year.

#### Headline stats

| Measure | Cases |
| ------- | ----- |
| Jan–Jun actual | 114 |
| Jul–Dec blended forecast | 84 |
| Seasonal H2 input | 54 |
| Run-rate H2 input | 114 |
| 2026 full-year estimate | 198 |

#### Completed months · newest → oldest

Chart axis on canvas runs current month first.

| Month | Cases |
| ----- | ----- |
| Jun 2026 | 34 |
| May 2026 | 22 |
| Apr 2026 | 15 |
| Mar 2026 | 17 |
| Feb 2026 | 14 |
| Jan 2026 | 12 |

#### Jul–Dec forecast bars

| Month | Forecast cases |
| ----- | -------------- |
| Jul 2026 | 14 |
| Aug 2026 | 15 |
| Sep 2026 | 14 |
| Oct 2026 | 15 |
| Nov 2026 | 12 |
| Dec 2026 | 14 |

#### Tile mock · if kept on Guide

| Tile | Primary | Secondary |
| ---- | ------- | -------- |
| Case forecast | Full-year estimate 198 | H1 actual 114 · H2 blended 84 · range 54–114 |

Or keep forecast as a Data-tab chart under New cases MoM, not a Key metrics tile.

---

### Review notes

- Canvas still treats Jul–Aug as forecast. Contact as of 09/01/2026 already has Jul 35 and Aug 19. Staging must refresh before ship.
- Jun 34 on this canvas vs Jun 36 on the newer Contact_09-01 new-cases staging: same definition, different export cutoffs. Prefer one Contact as-of when wiring.
- Do not present 198 as a commitment. Label seasonal vs run-rate range.
- Quoted $ on the parent canvas multiplies these counts by firm mean fee $5,587 and 80% collectible. That value summary is separate; this staging file is case counts only unless Kate asks to add $.

---

### Wire notes when approved

- Refresh CASE_FORECAST from newest Contact Client Created export.
- Align month actuals with [New cases MoM / YoY](#new-cases-mom--yoy).
- If Jul–Aug are complete, move them out of forecast bars into actuals and shorten the forecast window.
- Edit target when ready: `kpi-report.js` Data / Predictions, not the reviewed ops draft body.

---

## New cases MoM / YoY

Status: YoY wired to Guide Data tab 09/08/2026 · MoM still on #02 / Cases created. Review remaining MoM tile copy before more Key metrics changes.

Separate from [PAID-MEDIA-OPS-DRAFT.md](PAID-MEDIA-OPS-DRAFT.md).

Source canvas: `new-cases-yoy.canvas.tsx` · MoM primary · YoY secondary.

Live Guide: Data → Cases created · YoY % change · comparable months + 2025 vs 2026 counts. File `kpi-report.js` · help id `cases-yoy`.

Rule: aggregates only. Never paste client names into the repo.

Definition: New cases = MyCase Contact group = Client by Created date. As-of 09/01/2026 · `Contact_09-01-2026.csv`. Sep* = 0 through that export. Not matter open date and not FA signed.

Design visuals: [Visuals index](#visuals-index) · canvas `dashboard-staging-designs.canvas.tsx` sections 1–2.

---


### Design mock · charts to approve

```mermaid
xychart-beta
  title New cases 2026 MoM
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep*]
  y-axis "Cases" 0 --> 40
  bar [12, 14, 17, 15, 22, 36, 35, 19, 0]
```


```mermaid
xychart-beta
  title YoY percent change comparable months
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug]
  y-axis "YoY %" -60 --> 260
  bar [-47.8, -12.5, 41.7, -51.6, -8.3, 140, 250, 72.7]
```


Tile mock for Guide Key metrics:


| Element        | Spec                                               |
| -------------- | -------------------------------------------------- |
| Primary        | Latest complete month case count                   |
| Secondary      | MoM Δ and MoM % · American date month label        |
| Optional chart | MoM bars on Data tab · YoY as secondary chart only |
| Color          | Cases series = royal / blue · not gold             |


---


### YoY % change · comparable months only

Chart to review: YoY % = (2026 − 2025) ÷ 2025 for the same calendar month. Jan–Aug complete only.

Applied 09/08/2026: detail table sits under the YoY % chart on Data → Cases created. Counts chart has no table.


| Month | 2025 | 2026 | Δ cases | YoY %  |
| ----- | ---- | ---- | ------- | ------ |
| Jan   | 23   | 12   | −11     | −47.8% |
| Feb   | 16   | 14   | −2      | −12.5% |
| Mar   | 12   | 17   | +5      | +41.7% |
| Apr   | 31   | 15   | −16     | −51.6% |
| May   | 24   | 22   | −2      | −8.3%  |
| Jun   | 15   | 36   | +21     | +140%  |
| Jul   | 10   | 35   | +25     | +250%  |
| Aug   | 11   | 19   | +8      | +72.7% |


Notes for review:

- Jun and Jul YoY % are very large because 2025 Jun–Jul were soft 15 and 10, not because 2026 is a forever run-rate.
- Aug still +72.7% YoY while MoM Aug vs Jul is −46%. Both can be true.
- Do not average YoY % across months as a single KPI without a note on base-month size.


#### Tile mock · if kept on Guide


| Tile          | Primary                     | Secondary                         |
| ------------- | --------------------------- | --------------------------------- |
| New cases YoY | Latest complete month YoY % | 2025 count · 2026 count · Δ cases |


Or skip a dedicated YoY tile and keep YoY as a Data-tab chart under MoM.

Wired: Data tab under Cases created. Not a Key metrics tile.

---


### MoM · 2026 primary view on canvas


| Month | 2026 cases | Δ vs prior | MoM %  |
| ----- | ---------- | ---------- | ------ |
| Jan   | 12         | —          | —      |
| Feb   | 14         | +2         | +16.7% |
| Mar   | 17         | +3         | +21.4% |
| Apr   | 15         | −2         | −11.8% |
| May   | 22         | +7         | +46.7% |
| Jun   | 36         | +14        | +63.6% |
| Jul   | 35         | −1         | −2.8%  |
| Aug   | 19         | −16        | −45.7% |
| Sep*  | 0          | −19        | −100%  |


Sep* incomplete on 09/01 export. Prefer Aug as latest complete MoM.

Headline from canvas: Jan–Aug total 170 · peak Jun 36 · Aug vs Jul −16 / −45.7%.

---


### Wire notes when approved

- Guide #02 New Cases already tracks month counts. MoM % can sit on that tile secondary.
- YoY chart is optional context. If shipped, label base-year month sizes.
- Refresh from newest Contact Client Created export.
- Canvas filename still `new-cases-yoy.canvas.tsx` even though MoM is primary.

---

## Time to close

Status: draft only. Review here before wiring into Guide / `kpi-report.js`.

Separate from [PAID-MEDIA-OPS-DRAFT.md](PAID-MEDIA-OPS-DRAFT.md) and [New vs current Trust](#new-vs-current-trust).

Rule: aggregates only. Never paste case names, client names, or matter IDs into the repo.

Related: kpi-list pipeline note · avg closed time · #04 Closed cases

Design visuals: [Visuals index](#visuals-index) · canvas section 7 tile mock · blocked until data.

---

### Design mock · do not chart yet

Tile mock for Guide when data exists: median days primary · mean + n secondary · practice breakdown chart on Data tab.

Until then: show — with status label Incomplete / blocked. Do not publish an 8-day average chart from n=2.

Kate note applied: an 8-day average to close does not make sense. Cases take months, not days. Hold any day-count tile until FA signed + full closed export.

---


### Metric

Time to closed case = days from Fee Agreement signed to case status changed to closed.


| Piece | Field          | Where it lives today                                                                                                                                                                                      |
| ----- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Start | FA signed date | Ideal: dedicated MyCase custom date on the matter or Client. Not on Contact_09-01. Leads export uses Conversion date as signed proxy. Case list has Open Date which is matter open, not always FA signed. |
| End   | Closed         | Case list Closed Date when Case Stage is a closed status                                                                                                                                                  |


Formula: `days = Closed Date − FA signed date`. Report median and mean by close month and practice area. Exclude negatives.

---


### What we can calculate now

From `case_list_report (2).csv` in Downloads:


| Measure                                  | Result                                                |
| ---------------------------------------- | ----------------------------------------------------- |
| Rows with both Open Date and Closed Date | 2 only                                                |
| Open Date → Closed Date                  | median 8 days · mean 8 · range 6–10                   |
| Case Stage text like `(23 days)`         | Not the same as Open→Closed. Do not use for this KPI. |


That 8-day median is rejected for the Guide. Criminal matters close in months. n=2 Open→Closed is not enough for a tile.

Conversion date → Closed Date join against that same thin case list matched 1 matter. Not enough for a tile.

Conclusion: definition is clear; current case-list pulls are filtered or incomplete. Need a full closed-matter export before the Guide tile is honest.

#### Before HubSpot transfer · data todo

Update MyCase closed-matter data before transferring close timing into HubSpot:

1. Full closed case list with Open Date · Closed Date · Case Stage · Practice Area
2. FA signed date on every closed matter, or labeled Conversion date proxy
3. Recalculate median / mean days FA → Closed on that full set
4. Only then map aggregates or custom properties into HubSpot

Do not push the n=2 · 8-day sample into HubSpot as a close-time property.

HubSpot properties for later automation: `pl_issue_category` · `pl_fa_signed_date` · `pl_matter_closed_date` · `pl_days_fa_to_close` · `pl_contracted_fee` · `pl_fee_schedule`. Checklist: [HS-LEAD-TRACK.md](../HS-LEAD-TRACK.md) §1B · [HS-PROPS.csv](HS-PROPS.csv).

---


### Pull required · MyCase

1. Cases report or case list filtered to closed in period · include Open Date · Closed Date · Case Stage · Practice Area · Case Number
2. FA signed date on every closed matter. Prefer a real custom field named Fee Agreement signed or FA signed date.
3. Until that field exists: export Leads with Conversion date + enough keys to join to Case Number or Client without saving PII in the repo. Join off-repo; store aggregates only.
4. Optional: status-change history if Closed Date is missing but stage moved to Closed.

Do not use Contact Created alone as FA signed without labeling it as a proxy.

---


### Tile mock · visual on design canvas

Design mock: [dashboard-staging-designs.canvas.tsx](file:///Users/gildedgoose/.cursor/projects/Users-gildedgoose-Documents-1-Cursor-Helper/canvases/dashboard-staging-designs.canvas.tsx) section 7.


| Tile          | Primary                             | Secondary                                   |
| ------------- | ----------------------------------- | ------------------------------------------- |
| Time to close | Median days FA signed → Closed Date | Mean days · n closed in month · by practice |


Alert when median rises MoM or when n is too small to trust. Live look stays Incomplete until data exists.

---


### Wire notes when approved

- Add beside #04 Closed cases / case pipeline
- Source footnote must name FA field used: custom FA signed vs Conversion date proxy vs Open Date proxy
- Refresh from newest full closed case list + FA dates
- Keep person-level joins out of git

---


### Link from paid-media staging index

Also listed under Filing on [PAID-MEDIA-OPS-DRAFT.md](PAID-MEDIA-OPS-DRAFT.md) when that index is updated.

---
