/**
 * Editable DUI signed goal — loaded by index.html before kpi-report.js.
 * Edit via dui-goal.html (or change values here and hard-refresh).
 */
window.DUI_GOAL_DATA = {
  year: 2026,
  current: 58,
  jun: 5,
  jul: 2,
  aug: 0,
  sep: 1,
  target: 50,
  title: "# Auto Cases",
  label: "DUI",
  definition:
    "Client contacts with Created date in 2026 in the Auto stack: DUI practice-area rule, or literal (Traffic) tag with no DUI/DWAI matter. Chart = two buckets. DUI/DWAI = practice DUI rule. Traffic = (Traffic) tag only. Source export as of 12/03/2026.",
  sourceFile:
    "Downloads/Contact_12-05-2026.csv",
  exportStrictCount: 23,
  exportNote:
    "Recheck 12/03/2026 from Contact_12-03-2026.csv = DUI/DWAI 23, Traffic 35, Auto total 58 / 50, pace 116%. Since 11/19/2026: +1 DUI/DWAI and +2 Traffic through 12/03/2026.",
  updatedAt: "2026-12-03",
  notes: "Verified from Cases (practice area) on Contact_12-03-2026.csv. DUI = DUI/DWAI/DWI in tags or text. Traffic = (Traffic) tag without DUI bucket. Total = sum. Recheck 12/03/2026.",
  /* Auto chart #03 · DUI/DWAI only on the tile. Traffic kept in fee/trust fields for other use. */
  autoColumns: [
    { label: "DUI/DWAI", current: 23, vsTarget: true },
    { label: "Traffic", current: 35, vsTarget: true }
  ],
  /* Trust balance on the chart cohort. Contact_12-03-2026.csv. Creates through 12/03/2026. */
  trustDui: 64870,
  trustTraffic: 53300,
  trustAsOf: "2026-12-03",
  /* Quoted / contracted fee on the same cohort · not trust. Est. collected on Guide = fee × firm collection rate. */
  feeDui: 126000,
  feeTraffic: 60300,
  feeAsOf: "2026-12-03",
  feeNote:
    "Case_balance_summary Total on billing name match, else Contact fee fields, else median DUI $5,500 and Traffic $1,500. Aggregates only · Contact_12-03-2026.csv.",
  /* Est. revenue · case-num cross-ref Contact_09-23 auto stack × Case_balance/list/revenue · 09/24/2026
     19/42 matched · fill unknowns with kind median DUI $5,500 · Traffic $1,500. Aggregates only. */
  estRevenue: {
    ytd: 150300,
    goal: 170200,
    duiYtd: 110500,
    trafficYtd: 39800,
    matchedN: 19,
    totalN: 42,
    duiMedian: 5500,
    trafficMedian: 1500,
    asOf: "2026-09-24",
    note: "19/42 case-number fee matches + median fill · not Contact fee fields"
  }
};
