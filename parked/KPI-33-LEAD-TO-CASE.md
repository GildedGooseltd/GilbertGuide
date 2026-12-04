# Staging — #33 Lead → case %

**Status:** Staged on dash · `archived: true` in `DATA.kpis` · not shown on live KPIs grid  
**Restore live:** remove `archived: true` on `#33` in `kpi-report.js` after formula is locked  
**Help / source:** `KPI_HELP["#33"]` · `KPI_SOURCES["#33"]`

## What it is

Firm-wide share of leads that become signed cases.

Placeholder value on the staged tile: **7.3%**

## Where 7.3% comes from today

| Piece | Location |
|-------|----------|
| `9 / 124` | `PAV_HISTORICAL.leadToCaseRate` in `app.js` |
| `0.073` | `DATA.phoneIntake.leadToCaseRate` in `kpi-report.js` |
| Used by | #19 Missed Opportunity dollar model |

This is a **historical estimate**, not a measured month-by-month join. Guide brand guide already treats #19 dollars as directional for that reason.

## Work later

1. Lock window rules: same-month vs lagged cases from prior-month leads.
2. Numerator: MyCase new cases Created in window.
3. Denominator: #01 lead stack for the same window.
4. Hydrate the tile MoM from exports. Mark `verified: true` only when that join is real.
5. Keep channel-level signed ÷ leads on **#32**. Do not overload #33 with channel splits.
6. After measured rate lands, decide whether #19 keeps using the old estimate or switches to #33.

## Related

- #01 Leads · #02 New Cases · #19 Missed Opportunity · #28 Avg case fee · #32 Channel ROI  
- Project: MyCaseClr Lead Source tagging feeds channel close; firm-wide #33 can ship before channel #32
