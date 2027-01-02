/**
 * Editable DUI signed goal — loaded by index.html before kpi-report.js.
 * Edit via dui-goal.html (or change values here and hard-refresh).
 */
window.DUI_GOAL_DATA = {
  year: 2026,
  current: 73,
  jun: 5,
  jul: 2,
  aug: 0,
  sep: 1,
  target: 50,
  title: "# DUI/ DWAI Cases",
  label: "DUI",
  definition:
    "Client contacts with Created date in 2026 in the Auto stack: DUI practice-area rule, or literal (Traffic) tag with no DUI/DWAI matter. Chart = two buckets. DUI/DWAI = practice DUI rule. Traffic = (Traffic) tag only.",
  sourceFile: "Downloads/Contact_12-28-2026.csv",
  exportStrictCount: 26,
  exportNote:
    "Recheck 12/28/2026 from Contact_12-28-2026.csv. DUI/DWAI 26, Traffic 47, Auto total 73 unchanged from 12/27 recount. Thermostat and Team Goal pace use DUI/DWAI 26 only vs goal 50. Emergency auto since 12/15 = 8.",
  updatedAt: "2026-12-31",
  notes: "Verified from Cases (practice area) on Contact_12-28-2026.csv. Emergency row counts Client creates on or after 12/15/2026 in the auto stack.",
  autoColumns: [
    { label: "DUI/DWAI", current: 26, vsTarget: true },
    { label: "Traffic", current: 47, vsTarget: false }
  ],
  emergencyAutoCount: 8,
  emergencyCampaignStart: "2026-12-15",
  trustDui: 64870,
  trustTraffic: 53300,
  trustAsOf: "2026-12-03",
  feeDui: 126000,
  feeTraffic: 60300,
  feeAsOf: "2026-12-03",
  feeNote:
    "Case_balance_summary Total on billing name match, else Contact fee fields, else median DUI $5,500 and Traffic $1,500. Aggregates only · Contact_12-03-2026.csv.",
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