# Dashboard Staging · Paid media ops

Status: draft only. Edit here before wiring LSA / Search efficiency into Guide / `kpi-report.js`.

Source canvas: Cursor canvases `lsa-media-spend-calls.canvas.tsx`.

Rule: aggregates only. Never paste Contact, Call details caller rows, or LSA inbox Customer names.

Month order: newest first. Aug* = partial month where noted. Sep* = Contact / ledger through 09/01/2026 · paid-media calendar still open.

Files list: [PAID-MEDIA-STILL-NEED.md](PAID-MEDIA-STILL-NEED.md)

Notes applied 09/08/2026: September rows where data exists · deleted empty / flagged columns · locked defaults moved and refreshed in [$100k calculator](DASHBOARD-STAGING.md#100k-cash-calculator).

---

## LSA efficiency

| Month | LSA $ | $ / Google lead | Inbox | Charged | $ / call | $ / charged |
| ----- | ----- | --------------- | ----- | ------- | -------- | ----------- |
| Sep* | — | — | — | — | — | — |
| Aug* | $6,286 | $314 | 61 | 19 | $103 | $331 |
| Jul | $14,556 | $275 | 132 | 52 | $110 | $280 |
| Jun | $13,206 | $322 | 83 | 39 | $159 | $339 |
| May | $11,006 | $268 | 72 | 27 | $153 | $408 |

Sep* LSA calendar: need account_activities_202609 + leads-inbox. Do not use All-time Campaign spend for this row.

---

## Search efficiency

| Month | Search $ | Received | Missed | Answer % | $ / call | $ / answered |
| ----- | -------- | -------- | ------ | -------- | -------- | ------------ |
| Sep* | — | — | — | — | — | — |
| Aug* | $400 | 13 | 10 | 57% | $17 | $31 |
| Jul | $7,262 | 73 | 58 | 56% | $55 | $99 |
| Jun | $8,296 | 100 | 38 | 72% | $60 | $83 |
| May | $6,005 | 26 | 13 | 67% | $154 | $231 |

Total calls = Received + Missed. Separate total column removed 09/08/2026.

Sep* Search calendar: need Call details with September date range. Campaign (32) on 09/08 is All time and must not fill Sep tiles.

### Search answer · weekday vs weekend by month

Newest first. May had zero weekend Search calls.

| Month | Weekday calls | Weekday answered | Weekend calls | Weekend answered |
| ----- | ------------- | ---------------- | ------------- | ---------------- |
| Sep* | — | — | — | — |
| Aug* | 18 | 61% | 5 | 40% |
| Jul | 125 | 55% | 6 | 67% |
| Jun | 129 | 74% | 9 | 44% |
| May | 39 | 67% | 0 | — |

---

## $100k cash calculator

Moved to [DASHBOARD-STAGING.md · $100k cash calculator](DASHBOARD-STAGING.md#100k-cash-calculator). Locked defaults refreshed there with Jan–Aug cash/case and May–Aug unit costs.

---

## Next sections from canvas

Search answer July weekday crash hour bands · spend vs cases · Search impressions vs cases.

---

## Filing / wire when ready

- [PAID-MEDIA-STILL-NEED.md](PAID-MEDIA-STILL-NEED.md)
- [DASHBOARD-STAGING.md](DASHBOARD-STAGING.md) · all Guide dashboard staging in one file
- [STAGING-SEX-CRIMES-DEFENSE.md](STAGING-SEX-CRIMES-DEFENSE.md) · Sex Crimes Defense expansion · new geo + strategy
- [SERVICE-AREA-EXPANSION.md](SERVICE-AREA-EXPANSION.md) · only expansion research file · CM & college towns · Weapons
- [STAGING-PRACTICE-RECOMMENDATIONS.md](STAGING-PRACTICE-RECOMMENDATIONS.md) · Recommendation by practice · clear list
- [lsa-media-outcome-monthly.csv](../../../Ad Reports/exports/2026-reference/derived/lsa-media-outcome-monthly.csv)
- [owner-channel-efficiency-may-aug.csv](../../../Ad Reports/exports/2026-reference/derived/owner-channel-efficiency-may-aug.csv)
- Edit target: [`kpi-report.js`](kpi-report.js)
