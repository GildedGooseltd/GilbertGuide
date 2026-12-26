/**
 * Inline Pav Law KPI report — no iframe. Renders into #kpi-report-kpis
 * (former Dashboards charts live at the bottom of the KPIs tab).
 */
(function () {
  const RENDER_VER = "20261225-dl-refresh";
  const SALES_FUNNEL_SLICE_COUNT_FS = 20;
  const SALES_FUNNEL_SLICE_COUNT_FS_IMPR = 15;
  const SALES_FUNNEL_STAGE_LABEL_FS = 13;
  const VIDEOGRAPHY_MONTHLY = 4500;
  const REWARD_ANSWER_ENTRY_MIN = 60;
  const REWARD_ANSWER_STRETCH_BONUS = 90;
  /** Canonical channel colors — single source of truth across all KPI, Data, Lead Source, and Recommendation charts. Locked 11/28/2026. */
  /** Guide practice buckets — REPORTING-BRAND-GUIDE §2. Charge bars under Auto Cases use the DUI / DWAI and Traffic hex from this map. */
  const PRACTICE_AREA_COLORS = {
    "Sex Assault / Sex Offense": "#6a5acd",
    "Theft / Property": "#334155",
    "Assault / Menacing": "#c45c26",
    "Domestic Violence / DV": "#b23a78",
    "Other Criminal": "#4c1d95",
    "Criminal Defense (other)": "#3a1a6e",
    "Probation Revocation": "#64748b",
    "DUI / DWAI": "#1e3a8a",
    Traffic: "#0891b2",
    "DUI / DWAI / Traffic": "#1e3a8a"
  };
  /** Auto Cases Team Goal tile (#03) · YTD signed charge split · same family as practice buckets above. */
  const AUTO_CHARGE_COLORS = {
    "DUI/DWAI": PRACTICE_AREA_COLORS["DUI / DWAI"],
    DUI: PRACTICE_AREA_COLORS["DUI / DWAI"],
    Traffic: PRACTICE_AREA_COLORS.Traffic
  };
  const CHANNEL_COLORS = {
    Search: "#0d9488",
    LSA: "#1e3a8a",
    Websites: "#b23a78",
    Yelp: "#7c3aed",
    Justia: "#1a1a1a",
    FindLaw: "#1a1a1a",
    Referral: "#48cae4",
    Other: "#64748b"
  };
  /** Net Lead Share pie wedge order clockwise from 12 o'clock · matches funnel stack order. */
  const NET_LEAD_SHARE_PIE_ORDER = ["LSA", "Search", "Websites", "Yelp", "FindLaw", "Justia"];
  /** Corner check · as-of older than this many calendar days → red. Kate 10/27/2026. */
  const TILE_ASOF_STALE_DAYS = 10;
  /** Tile-month pills — current month first. May/Jun/Jul = proof months; Oct* MTD. */
  /* Newest first — every month with a tile stack. */
  const ROLLUP_PERIOD_LABEL = "2026 Rollup";
  const PERIOD_OPTIONS = [
    "December 2026",
    "November 2026",
    "October 2026",
    "September 2026",
    "August 2026",
    "July 2026",
    "June 2026",
    "May 2026",
    ROLLUP_PERIOD_LABEL
  ];
  /** Clickable tile month with no channel stack yet · blank shell until exports land. */
  const BLANK_TILE_PERIODS = [];

  function isRollupPeriod(period) {
    const p = period != null ? period : DATA.period;
    return String(p || "").trim() === ROLLUP_PERIOD_LABEL;
  }
  /** Cash collected chart year: 2026 default · 2025 via toggle. */
  let cashCollectedViewYear = 2026;
  /** Cases created chart year: 2026 default · 2025 via toggle. */
  let casesCreatedViewYear = 2026;
  /** Flat fee by lead attorney active quarter: newest quarter default. */
  let flatFeeAttorneyQuarter = "2026-Q4";
  /** Collections recovery tier table active year filter: All, 2026, 2025, 2024. */
  let collectionTierYear = "All";
  /** Export-backed source footnotes — file path + fields for quick re-pull. */
  const KPI_SOURCES = {
    "#01": {
      file: "Call details (47) through 12/20/2026, leads-inbox (43) through 12/20/2026, account_activities_202612 (2) Dec MTD, hubspot-custom-report-yelp-call-log-2026-12-14.zip, FindLaw INSIGHT 11/19/2026, Yelp Ad Analytics Nov 15–Dec 14",
      fields: "Jun 228, Jul 289, Aug 111, Sep 101, Oct* 109, Nov 160, Dec* MTD 96 = Search paid 45 + LSA 41 + Yelp 10. Search paid 45 = 22 Call details (51) phones + 23 HubSpot forms. leads-inbox (45) Dec 41 received, 20 charged after M: missed prefix."
    },
    "yelp": {
      file: "Yelp public scrape 12/16/2026, Google Maps live scrape 12/16/2026, DATA.reviews profiles",
      fields: "Hero Nov new 4, Dec new 5, total 19 (12 recommended + 7 not currently recommended), rating 4.8. Net new 2026 Jun 3, Jul 1, Aug 2, Sep 1, Oct 0, Nov 4, Dec 5. Google total 150 on Google Maps 12/16/2026. Monthly goal 5"
    },
    "yelp-leads": {
      file: "Yelp dashboard screenshots 12/22/2026 · Yelp Ad Analytics through 12/20 and spend panel 12/1–12/22 · CH-YELP hubspot-crm-exports-yelp-calls-2026-12-20.csv · Contact_12-22-2026",
      fields: "Dec* contacts 10 from Yelp Ads platform Dec leads: 5 messages, 4 website visits, 1 call. CH-YELP 13 inbound through 12/20 with 0 answered on duration in HS export. Dec* spend $1,047 through 12/22 · ~$16.11 CPC · ~$105 cost per lead on 10 platform leads. Last 30 days on Yelp 9.3k impr, 10 ad leads. Twelve-month platform 86 leads, calls 35% answered, 7s avg. Signed with fee historic 3 on MyCase Lead Source Yelp."
    },
    "#02": {
      file: "Downloads/Contact_12-20-2026.csv, export 12/20/2026, Dec Created 18 through 12/20, Nov Created 22 through 11/30",
      fields: "Contact group=Client, Created date, practice mix fuzzy: Jun 36, Jul 35, Aug 20, Sep 16, Oct 22 (DV 4, Traffic/DUI 6, PPO 1, Other 11), Nov 22 through 11/30 Created"
    },
    "#03": {
      file: "Downloads/Contact_12-20-2026.csv, dui-goal-data.js, recheck 12/22/2026",
      fields: "Thermostat = DUI/DWAI 26 / goal 50. Bar chart = DUI/DWAI 26 and Traffic 46 from autoColumns. Auto stack total 72. Traffic Case Count row = Traffic column from autoColumns. Contact_12-22-2026."
    },
    "#04": {
      file: "Downloads/Contact_12-20-2026.csv, Contact group Client by Created date, casesMom newCases, recheck 12/20/2026",
      fields: "New cases MoM: Apr 15, May 22, Jun 36, Jul 35, Aug 20, Sep 16, Oct 22, Nov 22, Sep vs Aug −20%. Closed and red accounts not on file."
    },
    "#07": {
      file: "account_activities_202609 (1).csv · Home Services Ads activity · Sep 1–30 · mtime 2026-09-23 · recheck 2026-09-24",
      fields: "LSA MoM + Search spend from account_activities · Jul LSA $14,555.67 · Aug* LSA $6,285.70 · Sep LSA $4,882.56"
    },
    "#08": {
      file: "Campaign report (32) All time 2026-09-08 · HS live Lifetime: Military $3,412 / 35 calls · DV $1,303 / 7 · NTGUILT $196 / 0 · shared $350 portfolio",
      fields: "All-time HS unit cost only · not Sep calendar · Call details still required for MoM $/call"
    },
    "#10": {
      file: "Derived from #01 channel stack (Call details + LSA inbox)",
      fields: "Search share · LSA share · HubSpot · Yelp · Justia %"
    },
    "#12": {
      file: "Call details Search · HubSpot forms · Yelp channelMonths contacts · Justia Profile Stats · account_activities Search $ · Referral Sites fee",
      fields: "Tile-month Search media + HubSpot forms fee + Yelp spend + Justia fee ÷ Search calls + forms + Yelp + Justia contacts. Nov+ Yelp contacts follow channelMonths CH-YELP inbound when platform leads are blank. LSA ceiling from May–Aug Home Services $ ÷ inbox leads."
    },
    "#13": {
      file: "leads-inbox (19).csv · account_activities_202609 (1).csv · Sep LSA $4,371.54 · recheck 2026-09-24",
      fields: "May 72/27 · Jun 83/39 locked · Jul 132/52 · Aug* 61/19 · Sep 44/15 · Jul LSA $14,555.67 · Aug* LSA $6,285.70 · Sep LSA $4,882.56"
    },
    "#16": {
      file: "Yelp public scrape 12/16/2026, Google Maps live scrape 12/16/2026, 102 S Tejon St",
      fields: "GBP 4.9, 150 reviews as of 12/16/2026, Yelp 4.8, 19 reviews as of 12/16/2026, FindLaw 0"
    },
    "#19": {
      file: "Staging. DASHBOARD-STAGING.md · Missed Opportunity · Call details (9) Sep 1–23 in phoneByMonth",
      fields: "Sep* snapshot · Search missed from Call details · LSA uncharged 11/15 · × 7.3% × $5,661"
    },
    "#21": {
      file: "Call details (13) All-time weekday · LSA leads-inbox / lsaEfficiency · Yelp platform call log through Sep · HubSpot CH-YELP inbound hubspot-crm-exports-all-calls-2026-12-08.csv Nov+",
      fields: "Search answer from Call details received ÷ calls · LSA % charged · Yelp Jun–Oct answeredCalls÷platform calls · Nov+ HubSpot CH-YELP inbound with duration rule"
    },
    "answer-rate": {
      file: "Call details (47) Dec MTD through 12/20, leads-inbox (43) Dec, hubspot-crm-exports-yelp-calls-2026-12-20.csv, Yelp dashboard twelve-month call stats screenshot 12/22/2026",
      fields: "Search answered ÷ all Call details phones in the calendar month. LSA charged ÷ inbox leads. Yelp Dec* uses platform call dial when on file with answeredCalls. Twelve-month Yelp calls 35% answered, 7s avg on dashboard 12/22. Monthly hero = unweighted mean of three channel %. Team goal ≥ 80%."
    },
    "#28": {
      file: "Downloads/Contact_11-19-2026(1).csv, Client + fee locked order Pre-Trial Flat Fee, pre-File flat, trial_fee, retainer, payment_amount, recheck 11/19/2026",
      fields: "Client + fee mean $5,661, n = 139 on Contact_11-19-2026(1).csv aggregates, not cash collected."
    },
    "#30": {
      file: "Staging. DASHBOARD-STAGING.md · Cost per Case · model still hydrates for Avg Case Value notes",
      fields: "May–Aug complete · $67,017 media + $12,000 management + $3,000 HubSpot + $6,000 Referral Sites ÷ 113 cases = $779/case · known stack only · prior installments ≥$20k YTD not fully visible"
    },
    "#33": {
      file: "Staging. PAV_HISTORICAL 9/124 in app.js · phoneIntake.leadToCaseRate in kpi-report.js · not a measured MoM join yet",
      fields: "Placeholder 7.3% · replace with signed cases ÷ #01 leads on a defined window · channel split is #32"
    },
    "avg-case-value": {
      file: "ledger_account_activity_report (1).csv credits · MyCase new cases by Created month",
      fields: "Same complete months as #30 · ledger credits ÷ new cases created in those months · contracted mean fee from KPI #28 shown for comparison"
    },
    "#29": {
      file: "Downloads/Contact_10-02-2026.csv · Client + fee · quoted fee fields + Trust balance · recheck 2026-10-08",
      fields: "Quoted = Pre-Trial Flat Fee → pre-File flat → trial_fee → retainer → payment_amount · Trust = Contact Trust balance mean on same Client+fee rows · n≥5 · LOE 1–5 · biggest opportunity = quoted mean ÷ LOE when n≥15"
    },
    "attorney-flat-fee": {
      file: "Downloads/case_list_report (15).csv and ledger_account_activity_report (29).csv through 11/23/2026",
      fields: "Quarter open caseload and priced flat-fee totals by Lead Attorney from case_list_report (15). Net trust by case from ledger (29) through each quarter as-of date feeds % Of Fee Paid on priced open cases in that quarter snapshot."
    },
    "practice-bucket-fees": {
      file: "Downloads/case_list_report (15).csv, Downloads/ledger_account_activity_report (29).csv through 11/23/2026, and Downloads/Accounts_receivable_11-19-2026.csv",
      fields: "All-Time 672 matters grouped into 8 practice buckets. Default table order is Priority # from a collection score: 60% fee realization capped at 100%, 32% low % Overdue on priced cases, 8% faster Avg Close Days. Overdue counts distinct accounts with Invoice Status = Overdue matched to the 672 cases, 54 total across 56 overdue invoices; 6 older overdue AR invoices outside the 672-case export sit outside bucket counts. Excludes $59,730 in multi-case blank-link deposits and $92,765 in unmatched legacy or third-party contacts from case totals."
    },
    "practice-area-pay-timing": {
      file: "Downloads/case_list_report (18).csv and ledger_account_activity_report (32).csv through 12/05/2026",
      fields: "Guide practice buckets on Lead Source. Median days and avg collected from case-linked trust credits. Other Criminal is a table subsection with Case Type charge rows. Traffic is one summary row. Blank Case Link ledger credits excluded. Not operating AR aging."
    },
    "cash-pace": {
      file: "ledger_account_activity_report (36).csv Dec 2026 incoming Credits on Date in Dec through 12/18/2026 excluding Refunded and Rejected rows",
      fields: "Follows tile month. Incoming = Credit on Date in calendar month minus Payment Method (Refunded) and (Rejected). Dec* $115,655 MTD pace day 21. Pace and dual gauge use revenueGaugeGoal $100k Jan–Nov and $130k December only. W1–W4 incremental on cashCreditsByWeek with same exclude."
    },
    "cases-leads-spend": {
      file: "Contact_12-03, account_activities_202611 (2), Call details (38), leads-inbox (35), HubSpot form submits 11/19, Yelp Ad Analytics Nov 3–Dec 2, ledger (31), recheck 12/03/2026",
      fields: "May 126, Jun 228, Jul 289, Aug 111, Sep cases 16, leads 101, Search+LSA spend $19,083.93, Oct* cases 22, leads 109, HubSpot Forms 18, Search+LSA $13,874.46, Yelp 7, Yelp spend Oct 1–31 $1,500, Nov cases 20, leads 160, Search+LSA $19,623.95, Yelp spend Nov 3–30 $4,723.98, Yelp 7 implied"
    },
    "net-lead-share": {
      file: "channelMonths May–Nov* plus Dec* partial, referralSourceContacts and leadSourceConfirmed trust sums, Contact_12-22 recompute 12/22/2026",
      fields: "Donut lead share from channel contact totals. Table Total Contracted Fee, Est Collected = contracted × Rolling 6 Mo rate with no trust floor, Avg Contracted Fee on priced matches, and Avg Collected from trust credited on matched clients when on file."
    },
    "sales-cost-funnel": {
      file: "Campaign reports through (84) Dec 1–25, account_activities_202612 (3), Call details (51) through 12/25, leads-inbox (45), Yelp through 12/20, Engagement_overview GA4, Contact_12-22, channelMonths, recheck 12/25/2026 DL",
      fields: "Cumulative May through Dec* on channelMonths on file, not filtered to the month pill. Yelp funnel impr and clicks sum yelpBaseline.adImpressionsByMonth and adClicksByMonth including Nov 15,077 impr and 183 clicks. Yelp contacts sum channelMonths.yelp, 50 through Dec* with 10 Dec platform leads. Signed Yelp 4 cumulative Jul Aug Dec*. Kate lock 12/22/2026."
    },
    "dg-ctr": {
      file: "Campaign report (84) Dec 1–25/2026, Engagement_overview (6) GA4 through 12/03/2026, Yelp Ad Analytics through 12/20, recheck 12/25/2026",
      fields: "Dec* Search Impr/clicks: Campaign report (84) Dec 1–25 calendar. 996 clicks ÷ 21,712 impr ≈ 4.6%. Phones 22 Dec 1–25 Call details (51). Goal ≥ 4% Paid Search only."
    },
    "dg-click-call": {
      file: "Campaign report (84) Dec clicks, Call details (51) Dec phones, account_activities_202612 (3), leads-inbox (45), recheck 12/25/2026",
      fields: "Dec* calendar Dec 1–25: 22 phones ÷ 996 clicks ≈ 2.2%. Campaign (84). Spend leg account_activities_202612 (3) HS $8,074.57. Goal ≥ 15%."
    },
    "click-call-monitor": {
      file: "account_activities_202611 (2) Nov live HS clicks and spend, Call details (38) Nov calendar phones, baseline 15%, recheck 12/03/2026",
      fields: "Nov* 823 clicks, 22 tracked phones, 2.7%, est phones at 15% baseline, possible hidden phones, live HS phones across NTGUILT, Military, Protection Order, and DV Defense"
    },
    "dg-phone-cost": {
      file: "account_activities_202612 (2) live HS Search $ + Call details (47), rule pav-search-cost-per-phone-tile, recheck 12/20/2026",
      fields: "Search $/phone = $7,195.78 ÷ 13 = ~$554, calls = leads, goal ≤ $175, phones Call details (47) Dec calendar, spend account_activities_202612 (2) live HS excluding Invalid activity credit"
    },
    "dg-case-cost": {
      file: "casesLeadsSpend Dec* through 12/20 + channelMonths Yelp Ad Analytics + Contact_12-20 Client creates, recheck 12/21/2026",
      fields: "Dec* through 12/22: Search $7,195.78 + LSA $4,861.89 + Yelp $1,047 = $13,105 media ÷ 18 cases = ~$728. Goal ≤ $650. Oct and Nov proof on file in KPI_SOURCES history."
    },
    "dg-contact-case": {
      file: "Same May–Nov window as sales-cost-funnel: channelMonths direct contacts and casesLeadsSpend Client creates, recheck 12/03/2026",
      fields: "All channels signed ÷ direct contacts. May–Nov totals match Sales Funnel. Rolling 6 Mo uses the newest six channelMonths before Dec* divided by casesLeadsSpend cases. Team goal 20% from 12/08/2026."
    },
    "spend-goal-nov": {
      file: "account_activities_202612 (2), Yelp Ad Analytics Dec 1–20 12/21/2026 DL, channelMonths Dec*, recheck 12/21/2026",
      fields: "Dec* through 12/22: Search $7,195.78 + LSA $4,861.89 + Yelp $1,047 = $13,105 toward ≤ $20k Search + LSA + Yelp variable media cap"
    },
    "cash-collected": {
      file: "ledger_account_activity_report (38).csv through 12/20/2026, incoming Credits excluding Refunded and Rejected",
      fields: "Incoming: Aug $103,545, Jul $110,850, Sep $109,485, Oct $120,470 with $15,000 cashier's check and $500 cash, Nov $92,343, Dec* $115,655"
    },
    "financial": {
      file: "ledger_account_activity_report (38).csv, Trust_account_summary_12-20-2026",
      fields: "Incoming Trust Credits by month, $130k goal, 2026 YTD $1,117,616 with Oct cashier and cash add-on, same Refunded/Rejected exclude"
    },
    "cases-created": {
      file: "Contact_12-03-2026 aggregates, export 12/03/2026",
      fields: "Cases created by month: 2026 Jun 36, Jul 35, Aug 20 full, Sep 16 through 09/30, Oct 22, Nov 22 through 11/30 Created"
    },
    "cases-yoy": {
      file: "Contact_12-03-2026, cashCollected 2025 newCases + cashCollected2026Ytd, Jan–Nov",
      fields: "YoY % = (2026 − 2025) ÷ 2025 for same calendar month, Sep complete, Oct 22, Nov 20 through Contact_12-03"
    },
    "roas-monthly": {
      file: "cashCollected2026Ytd Trust Credits, Search + LSA from casesLeadsSpend, target 10×",
      fields: "ROAS = ledger Credits ÷ Search + LSA, paid-stack target 10×, watch below 4×"
    },
    "lsa-matched-cases": {
      file: "39 leads-inbox files through 11/27/2026 joined to Contact_11-19-2026 and Case_balance_summary_11-27-2026, LSA billing Mar to Nov* 2026",
      fields: "100 unique MyCase matches, 53 Trust clients ($173,050), 27 with contracted fee ($141,000, avg $5,222), LSA media $70,786, cost per match $708, 244% Trust return"
    },
    "client-referrals-review": {
      file: "da.gd stats pages, Google Maps live scrape 11/23/2026, Yelp listing 11/23/2026, CASE-CLOSE-REVIEW-QR-TRACKING.md",
      fields: "QR scans start at 0 until cards go out; client review targets are 2 / month, 6 / quarter, 24 / year per attorney and 6 / month, 18 / quarter, 72 / year for Team"
    },
    "collections-goals": {
      file: "Downloads/case_list_report (18).csv and ledger_account_activity_report (34).csv through 12/14/2026, flatFeeByAttorney Q3+Q4 for rolling six months",
      fields: "Team tile track: 6mo rolling avg netTrustPaid ÷ listed on open priced 2026-Q3+Q4. Closed cases row = % Of Fee Paid on priced matters with Closed Date in calendar 2026: Case Link trust credits minus refunds ÷ listed, capped per matter. 201 closed priced in 2026, 60.1% DL 12/14. YTD opens when net lands on flatFeeByAttorney.ytd2026Opens."
    },
    "lead-response-goals": {
      file: "Call details (38).csv, leads-inbox (35).csv, HubSpot Forms 11/19/2026, Contact_12-03-2026.csv, recheck 12/03/2026",
      fields: "Nov 160 tracked leads versus Oct 109 and Sep 101, LSA 93 with 38 charged at 41%, HubSpot Forms 32, Search 22 calls with 10 answered at 45%, Yelp 7 implied, FindLaw 6, 22 new cases at 13.8% lead-to-case."
    },
    "lead-source-trust-return": {
      file: "Contact_12-22-2026, Leads_referral_12-13-2026, Call details (35–47), HubSpot forms 12/21, Case_balance_summary_12-20-2026, lsaMatchedCases 12/22, leadSourceConfirmed 12/22",
      fields: "Trust Return one row per marketing channel only. Search* and Website Organic* roll soft Advertisement cohort trust from remainder relabel file 0012 into the channel total. Website Organic Spend is blank."
    },
  };

  const KPI_HELP = {
    "#01": {
      title: "#01 Lead Calls",
      desc: "Uses the selected tile month. June and July are proof months for the paid stack. August MTD is low because Search ads were paused unpaid. Stack = Search paid engagements + LSA inbox + Yelp contacts + Justia + FindLaw. Search = Call details phones plus HubSpot form submits with Conversion Date, not a separate forms row. Nov+ Yelp contacts use channelMonths CH-YELP inbound when Yelp platform leads are blank. Jun–Oct Yelp may still use Messages + round(Calls × 46%) when that is on file. Justia contacts = calls + emails allocated across Mar–Aug. Track table lists only channels with lead activity this month.",
      formula: "Nov 160 = LSA 93 + Search 54 + FindLaw 6 + Yelp 7. Search 54 = 22 phones + 32 forms. Dec* 96 = Search paid 45 + LSA 41 + Yelp 10. Search paid 45 = 22 phones + 23 forms. Target = round of the last 3 complete months on file."
    },
    "#02": {
      title: "#02 New Cases",
      desc: "MyCase Contact group = Client counted by Created date for the selected month. Track lists that month's practice sections. Other is left out. Case target exists so monthly revenue clears the locked monthly cash goal.",
      formula: "Count of Client contacts with Created date in month. Practice rows = same contacts for that month, bucketed from Cases practice area. Target = floor(cashGoalMonthly ÷ revenue/case) + 1."
    },
    "#07": {
      title: "#07 Spend Waste",
      desc: "Modeled excess LSA media cost versus producing the same response volume at digital Search’s observed cost per response. Jun full month + Jul* (leads through Jul 24; LSA Home Services spend still from Jul 17 activities. Jul 24 activities file was incomplete).",
      formula: "LSA spend − (LSA responses × digital cost per response). Jun: $13,206 − (83 × $60.12) = $8,216 waste. Jul*: $7,163 − (96 × $64.19) = $1,001. Total = −$9,217. Modeled responses missed at the digital rate: 152."
    },
    "#12": {
      title: "#12 Average Cost per Direct Contact",
      desc: "Blended cost of digital Search phone calls, HubSpot form submits, Yelp leads, and Justia contacts for the tile month. Gauge ceiling / target = average LSA call cost from account_activities Home Services $ ÷ LSA inbox leads. Stay under that LSA average.",
      formula: "Direct contact spend = Search media + HubSpot forms fee + Yelp ad spend + Justia Referral Sites fee when wired. Contacts = Search calls + form submits + Yelp contacts + Justia contacts. Yelp contacts = Messages + round(Calls × 46% Yelp answer rate). Justia contacts = calls + emails."
    },
    "#13": {
      title: "#13 LSA % Charged · Leads · Avg Charge Cost",
      desc: "Local Services inbox Charge status + Home Services media from account_activities. May 72/27 and Jun 83/39 stay locked. Jul 132/52 full month from inbox(3). Aug* 61/19 through Aug 21. Jul Home Services $14,555.67 · Aug* $6,285.70 from account_activities_202608(3).",
      formula: "% charged = Charged ÷ LSA leads. Avg charge cost = LSA Home Services activity $ ÷ Charged when spend is known."
    },
    "#19": {
      title: "#19 Missed Opportunity",
      desc: "Staged off the Data tab. Estimated potential revenue not earned from unanswered Search calls. Shows estimated money lost for the tile month, the calendar quarter, and YTD, then the missed-call rate for the full calendar month against the ≤10% target. June locked from Call details.csv Jul 11. July from Call details (1)/(4). August* from Call details (4) through Aug 14. September* from Call details (7) Sep 1–18. Snapshot and restore notes: DASHBOARD-STAGING.md · Missed Opportunity.",
      formula: "Missed Search calls × 7.3% lead→case × avg case value ($5,661). Month / quarter / year sum missed calls in that window from phoneByMonth. Uncharged LSA calls are not in this number: filter the LSA inbox to not charged, check each against the phone log for a callback within 48 hours, and count only never-reached calls as lost."
    },
    "#21": {
      title: "Answer Rate",
      desc: "Monthly hero and Data tab use on-file dial and answer fields. Yelp Nov+ CH-YELP uses hubspot-custom-report-yelp-call-log inbound to 719-530-7464. Answered = HubSpot call duration greater than 0. Rolling 6 Mo may use Yelp platform answerRate fallback on older months only. Search uses all Call details phones in the calendar month. Team goal ≥ 80% from 12/08/2026.",
      formula: "Monthly combined = mean of channel rates on file. Yelp CH-YELP = answered ÷ inbound dials from HubSpot Yelp call log. Rolling 6 Mo = newest six monthly combined values with platform fallback on history months. Search: received ÷ calls from Call details. LSA: Charged ÷ Leads."
    },
    "answer-rate": {
      title: "Answer Rate",
      desc: "Team Goals hero = combined mean for the tile month from dial and answer data on file. Yelp listing uses HubSpot Yelp call log when platform calls are zero. Rolling 6 Mo foot may use Yelp platform answerRate on history months only. Outdated when dials exist without an answered count. Search uses all Call details phones in the calendar month.",
      formula: "Tile combined = mean of Search %, LSA %, Yelp % on file. Search = received ÷ calls. LSA charged ÷ inbox leads; Customer prefixed M: on leads-inbox = missed and never counts as charged even when Google shows Charged. Yelp answered ÷ dials from platform log or HubSpot CH-YELP report. Rolling 6 Mo allows platform answerRate fallback on history months only. Team goal ≥ 80% from 12/08/2026."
    },
    "#03": {
      title: "#03 DUI/ DWAI Cases",
      desc: "YTD DUI and DWAI Client creates from Contact export in dui-goal-data.js. Team Goal thermostat and pace use the DUI/DWAI bucket only. Traffic Case Count row shows the Traffic-only auto stack column from autoColumns.",
      formula:
        "Thermostat count = DUI/DWAI column from autoColumns. Goal 50 annual. Traffic Case Count = Traffic column. Schedule compares DUI/DWAI YTD to straight-line pace."
    },
    "#04": {
      title: "#04 Cases MoM",
      desc: "New Client creates by month from Contact_12-14-2026. Apr 15, May 22, Jun 36, Jul 35, Aug 20, Sep 16, Oct 22, Nov 22. Sep vs Aug new cases −20%. Closed cases and red accounts are not on this export. Last updated 12/14/2026.",
      formula: "New cases = Contact group Client, Created date in month. MoM % = current ÷ prior − 1."
    },
    "#08": {
      title: "#08 Leads by Campaign",
      desc: "MoM chart still uses prior Campaign day-range pulls. Sep 8 Campaign report (32) is All time only: live HS Lifetime Military $3,412 / 35 calls · DV $1,303 / 7 · NTGUILT $196 / 0 · shared $350 Maximize Conversions portfolio. Not a Sep calendar fill. Guide projects: Retainer, NtguiltAd, AdEnhance, SocialAds.",
      formula: "Campaign report phone calls by campaign. Prefer calendar-month Campaign + Call details for tile month."
    },
    "#10": {
      title: "#10 Source Mix",
      desc: "Share of leads by channel from the same stack as #01: Search, LSA, Yelp, Justia, and FindLaw. Search includes phones and form submits. Est. potential client revenue = leads × lead→case rate × avg case (#28).",
      formula: "Channel count ÷ #01 lead total. Justia contacts = calls + emails. Yelp contacts = Messages + round(Calls × 46%). Partial months are labeled in the source export."
    },
    "#16": {
      title: "#16 Reviews by channel",
      desc: "Public review ratings and counts by directory. Yelp listing 4.8, 19 total reviews as of 12/16/2026 scrape. November new 4, December new 5. Ads and lead funnel baseline lives on the Yelp card on Data and Project Guide DigProf.",
      formula: null
    },
    "#17": {
      title: "#17 Referral Network",
      desc: "Referral channel counts. Yelp calendar-month contacts use yelpBaseline.byMonth. Listing phone 719-530-7464 forwards to HubSpot CH-YELP; Nov+ call volume also on yelpBaseline.phoneTracking.inboundToListingDid. Justia Mar–Aug 2026: 27 contacts = 19 calls + 8 emails. Past-client, friend, attorney, and Nextdoor still wait on Referral Client Referral Program tracking.",
      formula: "Yelp contacts = Messages + round(platform Calls × 46%) through Oct; November uses Ads + Organic inbox when higher; Dec* adds HubSpot CH-YELP inbound when Yelp platform leads are zero. Justia last-6 = 27 contacts at $1,500/mo Referral Sites fee."
    },
    "yelp": {
      title: "Reviews",
      desc: "Hero is total new reviews this month across platforms that posted at least one new review in the tile month. Track lists only those channels (Yelp, Google, Apple when wired) with actual / 2. Goal is 2 new reviews per month per channel row, not the old 2026 blended average. Google month new uses DATA.reviews newByMonth from the Google Maps scrape.",
      formula: "Goal = 2 per channel row. Hero = sum of month new on channels with new greater than 0. Track row appears only when that platform month new is greater than 0."
    },
    "yelp-leads": {
      title: "Yelp Leads",
      desc: "Yelp Ads calendar-month contact volume for the selected tile month. Hero and the month row use yelpBaseline.byMonth.contacts. After 12/08/2026 the Yelp listing forwards to HubSpot 719-530-7464 CH-YELP; Dec* and later months count HubSpot inbound to that DID when Yelp platform leads are blank. Signed fees use yelpBaseline.caseValue. Not the listing review count.",
      formula: "Hero = tile month contacts from yelpBaseline.byMonth. Dec* 10 = Yelp Ads platform leads in calendar Dec. Spend = Yelp Ad Analytics through 12/20 plus spend panel through 12/22 on channelMonths.yelpSpend. Cost / signed = spend for signed window ÷ signed-with-fee cases."
    },
    "#28": {
      title: "#28 Avg Case Fee",
      desc: "Mean contracted / quoted Client fee from Contact_09-28-2026 aggregates · last updated 2026-10-02. $5,661 · n=139. Not cash collected.",
      formula: "First nonzero among Pre-Trial Flat Fee → pre-File flat → trial → retainer → payment_amount. Contact group = Client."
    },
    "#30": {
      title: "#30 Cost per Case",
      desc: "Staged off the Data tab. Firm-wide marketing cost to sign one new case. Not split by channel. Only complete months with a full lead stack. September is included. October stays partial. Cases = MyCase Created. Known stack = Search + LSA media + $3,000/mo digital management + $1,000/mo HubSpot forms fee from Jun onward + $1,500/mo Referral Sites. Total cost is higher: prior payments and subscriptions still in monthly installments are not fully visible. At least $20k this year is not paid off. Final amount unknown. Snapshot and restore notes: DASHBOARD-STAGING.md · Cost per Case.",
      formula: "Cost per case = media + management + HubSpot + Referral Sites ÷ new cases. Known stack only. Does not include prior installment subscriptions."
    },
    "#33": {
      title: "#33 Lead → case %",
      desc: "Staging. Share of leads that become signed cases. Live tile is archived until the measured formula is locked. Current 7.3% is the historical estimate used by #19 Missed Opportunity from PAV_HISTORICAL 9÷124. Not a verified monthly join. Do not treat as channel ROI; that is #32.",
      formula: "Target method: new cases in window ÷ #01 leads in the same defined window. Placeholder until then: 9 ÷ 124 ≈ 7.3%."
    },
    "avg-case-value": {
      title: "Avg Case Value · Cash per New Case",
      desc: "Method not verified. Carries a red X. Collections are probably the wrong denominator for case value: cash in a month mixes payments on older cases with deposits on cases signed inside the window, so this divides one cohort of money by a different cohort of cases. Still choosing between contracted fee at signing or cash traced to the case it belongs to. Contracted mean fee is the separate #28 figure. Until that is settled, read the number as directional only.",
      formula: "Ledger credits ÷ new cases for the same months as #30. Aug* excluded because the month is partial."
    },
    "#29": {
      title: "#29 Practice Area Average Fee",
      desc: "Quoted mean fee vs mean Trust balance by practice area. Same Client + fee cohort · n ≥ 5 · Contact_10-02-2026. Quoted uses contracted fee field order. Trust is money on the Contact Trust balance, not QuickBooks collections. LOE 1–5 from Kate rough LOE chart 09/23/2026. Biggest opportunity = highest quoted mean ÷ LOE among practices with n ≥ 15.",
      formula: "Quoted mean and Trust mean on the same Client+fee rows. Biggest opportunity = quoted mean ÷ LOE · only when n ≥ 15."
    },
    "attorney-flat-fee": {
      title: "Flat Fee By Lead Attorney: Quarterly",
      desc: "Staged off the live Goals tab 12/05/2026. Preview on guide-staging-dashboard.html and notes in DASHBOARD-STAGING.md. Quarterly MyCase open caseload grouped by Lead Attorney from case_list_report (15).csv. Open Cases counts assigned matters opened on or before the quarter end with no Closed Date on or before that date. Q4 2026* is partial through 11/19/2026. % Of Fee Paid is net trust on priced open cases through the quarter as-of from ledger_account_activity_report (29).csv.",
      formula: "Average Flat Fee = Total Contracted divided by Priced Cases among Open Cases for each Lead Attorney. % Of Fee Paid = net trust paid on those priced open cases through the quarter as-of date divided by Total Contracted. Est. Collected = Total Contracted × Rolling 6 Mo collection rate. Avg Contributed / Mo = net trust paid divided by calendar months in the quarter window (3 full, 2 partial Q4 2026*)."
    },
    "practice-bucket-fees": {
      title: "Practice Area x Collections",
      desc: "Compares MyCase Listed Flat Fee and overdue AR dollars across all 672 matters through 11/23/2026. Default sort is Priority # from a collection score: fee realization capped at 100%, low % Overdue on priced cases, and light weight on Avg Close Days. Overdue account counts are distinct accounts with Invoice Status = Overdue in Accounts_receivable_11-19-2026.csv matched to the 672-case list. Total Overdue is overdue AR balance on those matched export rows by practice bucket. Trust Paid Net equals Case-Link plus single-case blank-link trust credits minus client refunds and rejected eChecks.",
      formula: "Paying / Overdue = cases with Trust Paid Net > $0 and distinct accounts with Invoice Status = Overdue. Avg Close Days = mean Open Date to Closed Date on priced flat-fee closed cases in the bucket from case_list (15). Avg Fee = Listed Fee divided by Priced cases. Avg Fee Collected = Trust Paid Net divided by Priced cases. Total Overdue = sum of overdue AR on matched Accounts_receivable rows in the bucket. % Of Fee = Trust Paid Net divided by Listed Fee. Est. Collected = Listed Fee × current firm collection rate (Rolling 6 Mo). Priority collection score on each rollup bucket and Other Criminal charge row = 60% fee realization capped at 100%, 32% (1 − Overdue ÷ Priced), 8% relative close speed. When trust paid net exceeds listed fee on a row, priority realization uses Listed Fee ÷ Trust Paid Net. Heat on % Of Fee Paid and Total Overdue is background only."
    },
    "practice-area-pay-timing": {
      title: "Practice Area Pay Timing",
      desc: "Lead Source table for how long payers take to finish on Guide practice buckets. Uses case_list_report (18) and ledger_account_activity_report (32) case-linked trust credits. Other Criminal uses charge-type subrows under its summary. Traffic is one rolled-up row. Blank Case Link credits are excluded.",
      formula: "Avg Collected = mean trust credits per paying matter. Of Payers % Paid In Full w/in 90d = of matters that paid their full listed flat fee, the share that finished within 90 days of open. Denominator is full-fee completions only, not the Payers or Cases count. Pay window = median days from first to last trust payment when the matter has 2+ payments. Not % Of Fee Paid or firm collection rate."
    },
    "cases-leads-spend": {
      title: "#05 Key Channel Activity",
      desc: "Channel activity on Lead Source: Sales Funnel through the tile month. Net Lead Share donut and fee table are staged on guide-staging-dashboard.html until fee packs recompute from the newest Contact export. Leads by Channel per Month, Lead Cost per Channel YTD, and Cost per Client Acquisition per Month also live on Lead Source.",
      formula: "Sales Funnel stages use channelMonths direct contacts and casesLeadsSpend signed cases through the tile window. Channel mix tables use casesLeadsSpend and channelMonths."
    },
    "net-lead-share": {
      title: "Net Lead Share",
      desc: "Lead volume mix through the tile month beside the Sales Funnel. May through Nov* plus Dec* partial when Dec* is on channelMonths. The donut shows each channel share of direct contacts. The table shows Total Contracted Fee, Est. Collectible, Avg Contracted Fee, and Avg Collected for the same window. Total Contracted Fee carries a red flag until matched-case fee packs are recomputed from the newest Contact export: the column sums priced matches while Leads is all contacts, so rows like LSA 556 leads beside $141,000 look inflated until the join window and pack as-of align. Corner freshness on Channel Activity follows #01 Lead Calls as-of. Each money column still follows its own DATA pack date until that pack is refreshed from the newest export on disk. The lower-right Last updated stamp and updateLabel KPI refresh line stay on every Guide tab refresh. Do not hide as-of badges on cards.",
      formula: "Lead share % = channel leads ÷ all channel leads, largest-remainder rounding to 100%. Total Contracted Fee = quoted or listed flat fee on matched clients when on file, else trust on file as display proxy only. Est. Collectible on this table = quoted or listed fee on file × Rolling 6 Mo firm collection rate from flat-fee quarters. Never raises the estimate to trust balance on file and never exceeds quoted fee. Trust Return By Channel on staging uses Est. Collected with a different rule: staging may bump the estimate up to trust balance when trust already exceeds quoted fee × rate, so the two columns are not meant to match row for row. Avg Contracted Fee = Total Contracted Fee ÷ priced matched clients when on file. Avg Collected = trust credited ÷ matched trust clients for that channel when on file, refreshed from the newest Contact and channel monthly pack on disk."
    },
    "client-acquisition-cost-ribbon": {
      title: "Client Acquisition Cost",
      desc: "Headline ribbon on Lead Source. Client acquisition cost across paid Search, LSA, and Yelp media in the quarter divided by new MyCase client creates in the same quarter through the tile month. FindLaw and Justia directory fees are not in this ribbon.",
      formula: "Quarter CAC = sum of Search, LSA, and Yelp spend from channelMonths when on file, else casesLeadsSpend Search plus LSA spend, for months in the active calendar quarter through the tile month ÷ sum of Client creates in those months. Rolling 6 Mo uses the newest six months on casesLeadsSpend with the same three-channel media definition. Denominator is new MyCase Client creates, not LSA inbox matches."
    },
    "lead-source-trust-return": {
      title: "Trust Return By Channel",
      desc: "Staging table on guide-staging-dashboard.html. One row per marketing channel with quoted fee, Est. Collected, spend, and return percent. Search* and Website Organic* may include soft Advertisement trust from remainder relabel file 0012 until HubSpot tags match. Website Organic Spend stays at zero unless Kate locks a real spend basis.",
      formula: "Return % = Est. Collected ÷ spend when spend is on file. Est. Collected rule on this table: start at quoted fee × Rolling 6 Mo firm collection rate. When trust balance on file for that channel row already exceeds that product, raise Est. Collected to trust balance so the estimate does not understate cash already on trust. Net Lead Share Est. Collectible uses quoted fee × rate only, never bumps to trust balance, and never exceeds quoted fee. The two columns answer different questions and are not meant to match row for row."
    },
    "cost-per-client-acquisition": {
      title: "Cost per Client Acquisition per Month",
      desc: "LSA media ÷ matched clients by month, with Trust $ on the same matched window.",
      formula: "Month $/Client = that month’s LSA spend ÷ matches. Window $/Client = window LSA media ÷ matched count when matches > 0."
    },
    "leads-by-channel-month": {
      title: "Leads by Channel per Month",
      desc: "Stacked lead volume by channel across months on file. Search calls, LSA, Websites, Yelp, Justia, and FindLaw when each channel has volume.",
      formula: "Month columns from channelMonths / DATA.channels. Search calls = leads. Websites = HubSpot forms + site when locked that way."
    },
    "website-analysis": {
      title: "Website",
      desc: "Data Analysis tab. GA4 upper-funnel views and 30-day active users by calendar month for pav.law and ntguilt.com combined, plus HubSpot form submits by Conversion Date on the same month row. Form rate = forms ÷ GA4 users when both are on file for that month. Property-level GA4 here is not US-scrubbed. US-scrubbed YTD sessions and form_submit estimates sit in the YTD scrubbed panel from websiteTrafficBaseline.",
      formula: "Views and users from DATA.gaWebsiteFunnel.byMonth, Engagement_overview (6). Forms from hubspotFormSubmitsForPpcMonth, same source as Search paid stack on #01. YTD scrubbed sessions and events from DATA.websiteTrafficBaseline, aligned to website-data.html."
    },
    "lead-cost-ytd": {
      title: "Lead Cost per Channel YTD",
      desc: "Running year-to-date unit cost through the selected tile month for LSA, Digital Search, Yelp, Justia, FindLaw, and Websites. Websites = HubSpot forms + pav.law + ntguilt site. Review and credited leads are not in that count. CPC column tracks Search Campaign clicks and Yelp Ad Analytics clicks only. LSA and directory rows show em dash for CPC because those products bill per lead or flat fee, not per click.",
      formula: "Sum of channel media Jan through tile month ÷ sum of engagements in the same window. Engagements = phones plus HubSpot form submits for LSA and Search. Includes partial MTD months. LSA Home Services $ ÷ LSA inbox leads. Search media plus HubSpot forms fee when forms > 0 ÷ Search phones plus form submits. Search phones = Call details leads. Yelp Ad $ ÷ Yelp contacts. Not $/signed and not media ÷ Clients. Yelp plots when YTD Ad spend > 0. FindLaw uses Order Q-10772187 monthly fees summed. YTD CPC Search = sum Search media ÷ sum funnelAds clicks when clicks are on file. YTD CPC Yelp = sum Yelp Ad $ ÷ sum yelpBaseline.adClicksByMonth through the tile month."
    },
    "ad-spend-by-channel": {
      title: "Ad Spend",
      desc: "On Channel activity. Tile-month paid media table only: Search and LSA as separate rows, Yelp Ads, and Justia and FindLaw locked fees when on file. HubSpot forms fee and digital management retainer are not included. Row total across channels is Search + LSA + Yelp + Justia + FindLaw. CPC column is tile-month media ÷ paid clicks for Search and Yelp when clicks are on file.",
      formula: "Table rows = Search + LSA + Yelp + Justia + FindLaw. Search and LSA stay on their own rows with their own spend. Oct* Search $9,555.44 + LSA $4,319.02 + Yelp $1,500 Oct 1–31 + Justia $1,500 + FindLaw $924.38. Nov* Search $10,242.72 + LSA $9,381.23 + Yelp $4,723.98 (Nov 3–30). Person Crimes $127.22 is left out of Search. Justia $1,500/mo Referral Sites fee through contract end Dec 2026. Kate 10/10/2026. Tile CPC Search = channelMonths Search $ ÷ funnelAds clicks for the tile month. Tile CPC Yelp = yelpSpend ÷ Ad Analytics clicks for the tile month."
    },
    "spend-goal-nov": {
      title: "Spend / Goal",
      desc: "Follows the KPI tile month. Variable media toward the monthly cap: Search + LSA + Yelp. Justia and FindLaw fees stay off this tile. Goal stays ≤ $20k until Kate locks a month-specific cap. Hero is MTD spend on file. Projected is MTD pace across the calendar month when the month is still open.",
      formula: "Spend = Search + LSA + Yelp from channelMonths for the tile month. Goal = $20,000. Left = Goal minus Spend. Projected = Spend ÷ days on file × days in month. Dec* through 12/25 DL: Search $8,074.57 + LSA $5,011.89 + Yelp $1,047 = $14,134."
    },
    "cash-pace": {
      title: "Revenue",
      desc: "Follows the KPI tile month. Monthly incoming trust revenue from MyCase Trust account activity on Date in the calendar month. Sum Credit column except Payment Method (Refunded) and (Rejected), because reversed inflows are not firm revenue. Not operating cash flow or P and L. The dial shows a $100k monthly goal tick and a $120k stretch at the scale end. Charts and commission math still use cashGoalMonthly $130k. August $103,545, July $110,850, September $109,485 on ledger (36). October* is $120,470: ledger incoming $104,970 plus a $15,000 cashier's check and $500 cash. W1–W4 under the dial are a running Trust Credit total by calendar week. Completed weeks are gray and show the cumulative collected through that week from the ledger. The live week shows only the end-of-week projected running total if the current daily Credit pace continues through that week’s last day. Later weeks project the running total if pace continues through the end of that week. W1 days 1–7 · W2 days 8–14 · W3 days 15–21 · W4 days 22–end. $85k is the operating-expense assumption on Predictions. June sample baseline, not this revenue goal.",
      formula: "Incoming = ledger Credit on Date in month minus (Refunded) and (Rejected) rows. Team Revenue Goal Pace uses the $100k dial goal, not the $130k cashGoalMonthly chart line. Pace % = projected incoming Trust Credits ÷ $100k × 100. Projected month = (MTD incoming ÷ pace elapsed days) × pace days in month. Pace elapsed drops firm-off days once the calendar passes them: Nov 23–27 light staff, Dec 24–26 holidays. Week rows use the same incoming total and daily rate."
    },
    "sales-cost-funnel": {
      title: "Sales Funnel",
      desc: "Cumulative funnel May through Dec* partial: every channelMonths row on file, not the selected month pill alone. Stages show Impressions, Clicks, Direct Contacts, and Signed Cases across all channels with data on file. No Lead Source Data on Signed Cases means the client was not placed on Search, LSA, Websites, Yelp, Justia / FindLaw, or Referral after the marketing join. MyCase Lead Source is mostly blank on Contact exports; joins drive the slice. See salesFunnelCaseEconomics.dataPulls in kpi-report.js for the file list.",
      formula: "Impressions and Clicks sum all months on file in funnelAds, GA4, Yelp, and FindLaw packs. Direct Contacts use searchPaidLeadCount per month rolled into salesCostFunnelAllWindowContacts. Signed Cases sum casesLeadsSpend across the same channelMonths window. Channel rankings match the same channel label across stages. Conv % is lower-stage count divided by upper-stage count."
    },
    "dg-ctr": {
      title: "Search CTR",
      desc: "Health Metrics tile. Hero pair is Paid Search CTR versus the 4% goal. Track rows list Search, Website, and Yelp Ads as percents only when on file. Website shows — when GA4 views are missing for the tile month. When funnelAds marks a non-calendar Impr/clicks window, the card footnote names the Campaign report dates. Dec* uses Campaign (79) 11/20–12/20, not Dec 1–31.",
      formula: "Paid Search CTR = Search clicks ÷ Search impressions × 100 from funnelAds for the tile month. Impr and clicks may follow the newest Campaign report window, not the calendar month. Phones and HS spend use their own windows in Sources. Website CTR = GA4 active users ÷ views when on file. Yelp Ads CTR = Yelp ad clicks ÷ ad impressions when on file. Goal 4% applies to Paid Search only."
    },
    "dg-click-call": {
      title: "Digital Goal: Click → Call",
      desc: "Search only. Share of Search clicks that become tracked Calls from ads. Track shows the construction: clicks, calls, and rate versus the 15% goal. Clicks follow funnelAds Impr/clicks window. Phones follow Call details for the tile month. Dec* pairs Campaign (79) 11/20–12/20 clicks with Dec 1–20 phones. Yelp CTR stays on the CTR tile. LSA has no click path, so it stays off this tile. Data tab Click to Call Monitor estimates possible hidden Search phones from the baseline rate.",
      formula: "Rate = Search Call details phones ÷ Search clicks × 100. Clicks use funnelAds; phones use Call details. Goal ≥ 15%."
    },
    "click-call-monitor": {
      title: "Click → Call Monitor",
      desc: "Month and live-HS tracking for clicks, tracked phones, Click → call %, and possible hidden phones. Hidden estimate assumes healthy tracked share equals the digital goal baseline. When tracked Click → call is at or above baseline, hidden shows 0. Use clicks as the second signal when Call details is thin.",
      formula: "Ratio = tracked phones ÷ clicks. Est phones = clicks × baseline. Possible hidden = max(0, est − tracked). Baseline = digitalGoals.clickToCall. Campaign rows use Call details phones and Campaign clicks when both windows are on file."
    },
    "dg-phone-cost": {
      title: "Digital Goal: Search $/Phone",
      desc: "Early kill switch for Search bleed. Search calls are the Search leads. Numerator = account_activities Search HS spend for the same calendar window as Call details. Not LSA. Not Campaign All-time. Not Lead Calls mix. MTD figure is the month burn even if Search is paused later in the month, not a live this-week rate. LSA off is not Search off. Proof months ~$55–$66. Acceptable band ~$173. Goal ≤ $175. If this breaks while CTR and click→call look fine, cut bleeders. Do not wait for month-end cases.",
      formula: "Search HS media $ ÷ Search Call details calls in the same date window. Calls = leads. Goal ≤ $175."
    },
    "dg-case-cost": {
      title: "Digital Goal: Avg Cost per New Case",
      desc: "Month outcome check. Average media cost to sign one new Client. Search plus LSA plus Yelp media divided by MyCase Client creates that month. Nov is about $1,100 from $24,348 media on file and 22 creates through Contact_12-13-2026. Oct is about $699 from $15,374 media and 22 creates in Contact_12-13. Proof Jun through Aug was about $518 to $623. September was about $1,220. Goal is at most $650.",
      formula: "Search + LSA + Yelp media $ ÷ new Client creates. Goal ≤ $650."
    },
    "dg-contact-case": {
      title: "Contact → Case",
      desc: "Health Metrics team metric to improve. May through November all-channel conversion from Direct Contacts to Signed Cases. Same numerator and denominator as the Sales Funnel stage table. Rolling 6 Mo on the tile is the newest six months on channelMonths before Dec* against casesLeadsSpend Client creates. MyCase 2023 benchmark cites about 24% lead-to-paying-client across firms logging leads in MyCase, and about 18% for website intake-form leads. Pav direct contacts are colder than a warm referral call, so the team goal stays below the 24% pool average. Intake and follow-up move this rate without more ad spend.",
      formula: "Signed Cases ÷ Direct Contacts × 100 for the May–Nov on-file window. Rolling 6 Mo = sum of cases ÷ sum of direct contacts for Jun–Nov 2026 on file. Goal ≥ 20% from 12/08/2026. Prior goal was 18%. Counts match Sales Funnel All channels on the Direct Contacts → Signed Cases row."
    },
    "financial": {
      title: "#09 Financials",
      desc: "Monthly incoming trust revenue from ledger_account_activity_report (39). Credit on Date in month excluding (Refunded) and (Rejected). Oct $120,470 includes $104,970 ledger incoming plus $15,000 cashier's check and $500 cash. 2026 YTD $1,117,616 through Dec* 12/21. Not operating cash flow. Chart goal line = $130k.",
      formula: "Revenue = incoming Credit on Date in calendar month, excluding (Refunded) and (Rejected). Monthly goal = $130,000. Chart goal line matches cashGoalMonthly."
    },
    "cases-created": {
      title: "Cases Created",
      desc: "MyCase Client contacts by Created month. 2026 from Contact_12-13-2026. Jun 36, Jul 35, Aug 20 full, Sep 16 through 09/30, Oct 22, Nov 22 through 11/30 Created. Chart shows monthly bars plus a trend line per year. Table is year totals, average MoM change, and trend slope. Those are not the same monthly counts.",
      formula: "Count of Client contacts with Created date in month. Trend = OLS on complete months. Avg MoM = mean of month-to-month percent change. September through November are complete on this pull."
    },
    "cases-yoy": {
      title: "YoY Cases",
      desc: "Same calendar month 2025 vs 2026 new cases on the Data tab under Cases created. Jun–Jul YoY % spikes from soft 2025 bases. Read the count columns beside %. Chart scale ends at −100% on the downside. Do not average YoY % into one Key metrics tile without base-month labels.",
      formula: "YoY % = (2026 cases − 2025 cases) ÷ 2025 cases × 100. Jan through Oct are complete. Nov* stays partial. Negative axis floor = −100%."
    },
    "roas-monthly": {
      title: "Return on Marketing Spend",
      desc: "Trust Credits from the MyCase ledger ÷ Search + LSA media for the same calendar month. Credits are cashCollected2026Ytd, not cases × fee. Industry criminal-defense mature ROAS often ~3.5×–7×. Guide target 10× when both Search and LSA run. Watch below 4×. Months with $0 Search spend are omitted from the chart. LSA-only media inflates ROAS.",
      formula: "ROAS = Trust Credits ÷ (Search media + LSA media). Target line = 10×. Null when Search ads spend is $0."
    },
    "cash-collected": {
      title: "Monthly Revenue",
      desc: "MyCase Trust incoming by month on ledger (39), Refunded and Rejected credit rows excluded. Default chart 2026 YTD. Oct $120,470 with cashier's check and cash add-on. 2026 YTD $1,117,616 through Dec* 12/21. Royal dashed line = $130k monthly goal.",
      formula: "Incoming Credit on Date in month from Trust account activity CSV, excluding (Refunded) and (Rejected). Chart goal line matches cashGoalMonthly ($130,000)."
    },
    "client-referrals-review": {
      title: "Client Review",
      desc: "Case-close review QR tracking and client review targets by month, quarter, and year. QR counts start at 0 because cards have not been handed out yet. Pre-launch test scans are excluded from the live count. Team Month, Quarter, and Year review counts pull from live Google Business Profile and Yelp totals.",
      formula: "QR count = post-launch da.gd scans per link, starting at 0. Attorney targets = 2 / month, 6 / quarter, 24 / year. Team targets = 6 / month, 18 / quarter, 72 / year."
    },
    "collections-goals": {
      title: "Collections Rate",
      desc: "Team Goals tile track: six-month rolling avg, Closed Cases % Of Fee Paid, and YTD avg collection rate. Rolling avg = Σ netTrustPaid ÷ Σ listed on open priced 2026-Q3+Q4 from flatFeeByAttorney. Closed Cases = priced matters with Closed Date in calendar 2026 from case_list (18) and Case Link ledger (34) credits minus refunds, per-matter capped at listed. YTD = same % Of Fee Paid logic on priced matters with Open Date in calendar 2026. Gauge uses six-month rolling avg. Goal = 80%.",
      formula: "Six-month rolling avg = firm Σ netTrustPaid ÷ Σ listed on 2026-Q3 and Q4 flat-fee quarter rows. Closed cases % = Σ net trust paid ÷ Σ listed flat fee on priced matters closed in calendar 2026. YTD % = Σ netTrustPaid ÷ Σ listed on 2026 priced opens when on file from case_list DL."
    },
    "lead-response-goals": {
      title: "Lead Response And December Conversion",
      desc: "November tracked lead volume compared against call answer rate, LSA charged rate, and signed case conversion, paired with December goals to test what happens when pushed leads are answered and worked the same day.",
      formula: "Nov* Leads = Search calls plus LSA inbox leads plus HubSpot Forms plus Yelp contacts. Search Answer = received divided by total Search calls. LSA Charged = charged divided by total LSA leads. Lead To Case = new cases divided by tracked leads."
    }
  };

  function kpiHelpBtn(_kpiId) {
    return "";
  }

  /** Card header label only — green check lives in statusCorner upper-right. */
  function kpiCardTitle(label) {
    return `<span class="kpi-stat-id">${escapeHtml(String(label || "").replace(/^#\S+\s+/, ""))}</span>`;
  }

  /** Team Goal band · title sits above the plot panel, not inside it. */
  function kpiTeamGoalCardTitle(label) {
    return `<span class="kpi-stat-id kpi-team-goal-card-head">${escapeHtml(String(label || "").replace(/^#\S+\s+/, ""))}</span>`;
  }

  /** Team Goal tile footer · tile # · source footnote · as-of freshness mark. Shell replaces KPI_TEAM_FOOT_NUM. */
  function kpiTeamGoalTileFoot(markHtml, helpHtml) {
    return `<div class="kpi-team-goal-tile-foot"><span class="kpi-tile-foot-start"><!--KPI_TEAM_FOOT_NUM-->${helpHtml || ""}</span>${markHtml || ""}</div>`;
  }

  function kpiGoalTileFoot(markHtml, helpHtml, tileNum) {
    const num = Number(tileNum);
    const numHtml = Number.isFinite(num) && num >= 1 ? tileNumHtml(num) : "";
    return `<div class="kpi-goal-tile-foot"><span class="kpi-tile-foot-start">${numHtml}${helpHtml || ""}</span>${markHtml || ""}</div>`;
  }

  /** Goals / Health Metrics tiles: #, footnote, and freshness mark live in the footer, not the top edge. */
  function kpiRelocateGoalTileChromeToFoot(html, tileNum) {
    if (!html || /kpi-team-goal-tile/.test(html)) return html || "";
    const closeIdx = html.lastIndexOf("</button>");
    const openMatch = html.match(/^(<button\b[^>]*>)/);
    if (!openMatch || closeIdx < 0) return html;
    let body = html.slice(openMatch[1].length, closeIdx);
    let helpHtml = "";
    const helpMatch = body.match(/^\s*(<span class="kpi-help"[\s\S]*?<\/span>)\s*/);
    if (helpMatch) {
      helpHtml = helpMatch[1];
      body = body.slice(helpMatch[0].length);
    }
    let markHtml = "";
    const markMatch = body.match(/^\s*(<span class="kpi-(?:aug-updated|outdated)-mark(?: kpi-wip-corner)?"[\s\S]*?<\/span>)\s*/);
    if (markMatch) {
      markHtml = markMatch[1];
      body = body.slice(markMatch[0].length);
    }
    body = body.replace(/^\s*<span class="kpi-tile-num"[^>]*>\d+<\/span>\s*/, "");
    return `${openMatch[1]}${body}${kpiGoalTileFoot(markHtml, helpHtml, tileNum)}</button>`;
  }

  function finalizeTeamGoalTileFoot(html, tileNum) {
    const n = Number(tileNum);
    if (!html || !Number.isFinite(n) || n < 1) return html || "";
    let out = String(html).replace("<!--KPI_TEAM_FOOT_NUM-->", tileNumHtml(n));
    if (/\bdata-kpi-focus=/.test(out) && !/\bdata-tile-num=/.test(out)) {
      out = out.replace(/\bdata-kpi-focus=/, `data-tile-num="${n}" data-kpi-focus=`);
    }
    return out;
  }

  /** Value-icon marks for Key Metrics row — same badge system as Project Guide. */
  const KPI_TILE_ICONS = {
    financial: { id: "finance", label: "Finance" },
    "#12": { id: "intake", label: "Direct contact" }
  };

  const KPI_TILE_ICON_SVGS = {
    foundation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="17" width="7" height="4.5" rx="0.5"/><rect x="9.5" y="17" width="7" height="4.5" rx="0.5"/><rect x="17" y="17" width="6" height="4.5" rx="0.5"/><rect x="5" y="11.5" width="7" height="4.5" rx="0.5"/><rect x="13.5" y="11.5" width="7" height="4.5" rx="0.5"/><rect x="1" y="6" width="7" height="4.5" rx="0.5"/><rect x="9.5" y="6" width="7" height="4.5" rx="0.5"/></svg>`,
    leads: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3.5"/><path d="M2 20v-1.5a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V20"/><circle cx="17.5" cy="8.5" r="2.5"/><path d="M21 20v-1a3.5 3.5 0 0 0-2.5-3.35"/></svg>`,
    finance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10"/><path d="M15 9.5c-.6-.9-1.5-1.4-3-1.4-1.8 0-3 1-3 2.3 0 1.2.9 1.9 2.7 2.3l.8.2c1.8.4 2.7 1.1 2.7 2.4 0 1.4-1.3 2.4-3.2 2.4-1.5 0-2.6-.5-3.2-1.3"/></svg>`,
    intake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
  };

  function kpiMetricIconHtml(kpiId) {
    const meta = KPI_TILE_ICONS[kpiId];
    if (!meta) return "";
    const svg = KPI_TILE_ICON_SVGS[meta.id];
    if (!svg) return "";
    return `<span class="value-icon icon-${escapeHtml(meta.id)} kpi-metric-icon" title="${escapeHtml(meta.label)}" aria-label="${escapeHtml(meta.label)}">${svg}</span>`;
  }

  /** Display numeric KPI ids without # or a leading zero. */
  function kpiDisplayNumber(kpiId) {
    const raw = String(kpiId || "").trim().replace(/^#/, "");
    return /^\d+$/.test(raw) ? String(Number(raw)) : raw;
  }

  /** KPI number eggs removed — ids live in KPI_HELP title strings. */
  function kpiRefMark() {
    return "";
  }

  /** Guide deep-links stay on the Guide tab only. */
  function projectEggLink() {
    return "";
  }

  /** Current month first, then count down. Math and lookups only — not for display order. */
  function newestFirst(rows) {
    return [...(rows || [])].reverse();
  }

  /** Display order for every time axis and period table: oldest → newest, left to right. */
  function chronological(rows) {
    return [...(rows || [])];
  }

  /** Trailing n periods, still oldest → newest. */
  function lastPeriods(rows, n) {
    return chronological(rows).slice(-Math.max(1, n || 3));
  }

  const KPI_RELATED_PROJECTS = {
    "#19": ["HsVoip", "LsaCall"],
    "#07": ["REC:savings", "RETAINER"],
    "#03": ["NtguiltAd", "InsMailer"], // Add HolidayAds back in August; add SummerAds back next summer.
    "#01": ["HsVoip", "DigProf", "InsMailer"],
    "#12": ["HsVoip", "RETAINER"],
    yelp: ["DigProf", "HsSetup"],
    "cash-pace": ["REC:savings", "RETAINER"],
    financial: ["REC:savings", "RETAINER"]
  };

  const KPI_RELATED_LINKS = {
    "REC:budget": {
      title: "Shift LSA budget → digital",
      href: "#recommendation-primary",
      view: "recommendations",
      scrollTo: "recommendation-primary"
    },
    "REC:savings": {
      title: "Use known savings now",
      href: "#recommendation-financial-audit",
      view: "recommendations",
      scrollTo: "recommendation-financial-audit"
    }
  };

  function relatedProjectById(id) {
    const data = window.PROJECT_DATA || {};
    if (id === "RETAINER" && data.retainer) return { ...data.retainer, id };
    return (data.projects || []).find(project => project.id === id) || null;
  }

  /** Related project bands stay off report tabs. Guide owns project cards. */
  function relatedProjectsHtml() {
    return "";
  }

  /** One shared Related Projects header per row — never one per tile. */
  function relatedProjectsBandHtml(kpiIds, gridClass) {
    const ids = kpiIds || [];
    let any = false;
    const cells = ids.map(id => {
      const html = relatedProjectsHtml(id);
      if (!html) return `<div class="kpi-tile-with-projects kpi-related-projects-spacer" aria-hidden="true"></div>`;
      any = true;
      return `<div class="kpi-tile-with-projects">${html}</div>`;
    }).join("");
    if (!any) return "";
    return `<div class="kpi-goals-related-band">
      <strong class="kpi-related-projects-title kpi-goals-related-head">Related Projects</strong>
      <div class="${gridClass} kpi-goals-related-grid">${cells}</div>
    </div>`;
  }

  function getKpiHelp(kpiId) {
    const id = String(kpiId || "");
    const h = KPI_HELP[id];
    const src = KPI_SOURCES[id];
    let source = "";
    if (src) {
      source = `${src.file} · Fields: ${src.fields}`;
    } else if (id === "#03") {
      const d = window.DUI_GOAL_DATA || {};
      if (d.sourceFile) {
        source = `${d.sourceFile}${d.definition ? ` · ${d.definition}` : ""}`;
      }
    }
    if (!h) {
      return { title: id || "Help", desc: "No description yet.", formula: "", source };
    }
    let formula = h.formula || "";
    if (id === "#02" && DATA.newCasesCashGoal) {
      const g = DATA.newCasesCashGoal;
      formula = `${formula} Observed cash/case $${g.cashPerCase.toLocaleString("en-US")} (${g.basis} · $${g.sampleCash.toLocaleString("en-US")} ÷ ${g.sampleCases}). Need ≥ ${g.needed} creates/mo for >$${Math.round(g.goalCash / 1000)}k cash.`;
    }
    if (id === "#01" && DATA.leadsCashGoal) {
      const g = DATA.leadsCashGoal;
      const months = (g.sampleMonths || []).map(m => `${m.month} ${m.leads}`).join(" · ") || "—";
      formula = `${formula} Last 3 complete months: ${months}. Average ≥ ${g.needed}. ${g.note || ""}`;
    }
    if (id === "#12" && DATA.directContactCost) {
      const d = DATA.directContactCost;
      const yelpSpendLine = d.yelpSpend ? ` + $${d.yelpSpend.toLocaleString("en-US")} Yelp` : "";
      const justiaSpendLine = d.justiaSpend ? ` + $${d.justiaSpend.toLocaleString("en-US")} Justia` : "";
      const yelpPart = d.yelp ? ` + ${d.yelp} Yelp` : "";
      const justiaPart = d.justia ? ` + ${d.justia} Justia` : "";
      formula = `${formula} ${d.month} tile: $${d.digitalSpend.toLocaleString("en-US")} Search + $${d.formFee.toLocaleString("en-US")} forms${yelpSpendLine}${justiaSpendLine} ÷ ${d.digitalCalls} calls + ${d.forms} forms${yelpPart}${justiaPart} = $${d.cost.toLocaleString("en-US")}.`;
    }
    if (id === "#12" && DATA.lsaAvgCallCost) {
      const g = DATA.lsaAvgCallCost;
      formula = `${formula} LSA avg ceiling = $${g.avg.toLocaleString("en-US")} ($${g.spend.toLocaleString("en-US")} ÷ ${g.calls} leads · ${g.basis}). Stay under that.`;
    }
    if (id === "#30") {
      const m = DATA.marketingCostPerCase || marketingCostPerClosedCaseModel();
      const monthBreak = (m.monthLines || []).join(" · ");
      formula = `${m.formulaAllIn}. Inputs by month: ${monthBreak || "—"}. Known stack only. Prior payments and subscriptions still in monthly installments are not fully visible. At least $20k this year is not paid off. Final amount unknown.`;
    }
    return {
      title: h.title,
      desc: h.desc,
      formula,
      source
    };
  }

  const DATA = {
    period: "December 2026",
    asOf: "2026-12-25",
    lastUpdated: "2026-12-25",
    updateLabel: "December 2026",
    updateScope: "Dec* leads refreshed 12/25: Call details (51) 22 Search phones through 12/25, leads-inbox (45), HubSpot forms 23, account_activities_202612 (3) Search $8,074.57 and LSA $5,011.89, Campaign report (84) Dec 1–25 impr/clicks. Ledger and Contact still 12/20–12/22 exports.",
    source: "Call details (51), leads-inbox (45), account_activities_202612 (3), Campaign report (84), Contact_12-22-2026, ledger_account_activity_report (39), hubspot call-back-list 12/21, Yelp Ad Analytics through 12/20.",
    /* Per Monthly KPI tile · source export date · corner refreshed stamp */
    tileAsOf: {
      "#01": "2026-12-25",
      "#02": "2026-12-20",
      "#03": "2026-12-22",
      "#04": "2026-12-21",
      "cash-pace": "2026-12-21",
      "yelp": "2026-12-22",
      "yelp-leads": "2026-12-22",
      "justia": "2026-09-18",
      "answer-rate": "2026-12-22",
      "ad-spend-by-channel": "2026-12-22",
      "spend-goal-nov": "2026-12-22",
      "dg-ctr": "2026-12-21",
      "dg-click-call": "2026-12-21",
      "dg-phone-cost": "2026-12-20",
      "dg-case-cost": "2026-12-22",
      "dg-contact-case": "2026-12-13",
      "click-call-monitor": "2026-12-20",
      "client-referrals-review": "2026-11-23",
      "collections-goals": "2026-12-14",
      "lead-response-goals": "2026-12-03",
      "#19": "2026-10-02",
      "#21": "2026-10-02",
      "#28": "2026-11-19"
    },
    /**
     * Monthly KPI corner audit · Kate 10/18/2026.
     * fresh = green · verified this pull. stale = red · value on file but source not updated.
     * wip = yellow WIP · missing / incomplete source for the tile month.
     */
    tileAudit: {
      "#01": "fresh",
      "#02": "fresh",
      "#03": "fresh",
      "#04": "fresh",
      "cash-pace": "fresh",
      "yelp": "fresh",
      "yelp-leads": "fresh",
      "answer-rate": "fresh",
      "ad-spend-by-channel": "fresh",
      "spend-goal-nov": "fresh",
      "dg-ctr": "fresh",
      "dg-click-call": "fresh",
      "dg-phone-cost": "fresh",
      "dg-case-cost": "fresh",
      "dg-contact-case": "fresh",
      "#28": "fresh",
      "click-call-monitor": "fresh",
      "client-referrals-review": "fresh",
      "collections-goals": "fresh",
      "lead-response-goals": "fresh",
      "justia": "stale",
      "#19": "wip",
      "#21": "wip"
    },
    /**
     * Four digital quality goals for the tile month.
     * Early: CTR · click→call · Search $/phone. Late: media $/new Client.
     */
    digitalGoals: {
      ctr: 4,
      clickToCall: 15,
      costPerPhone: 175,
      costPerClient: 650,
      contactToCase: 20,
      /* Baseline tracked share for hidden-phone estimate. Kate 10/19/2026 · 15% across the account. */
      clickToCallBaseline: 15
    },
    /**
     * Client Referrals case-close review QRs + client review targets (month, quarter, year).
     * Kate 11/23/2026: QR counts start from 0 because cards have not been handed out yet.
     * Pre-launch da.gd test hits saved as preLaunchYelpHits / preLaunchGoogleHits so future pulls subtract them.
     * Review targets: 2 / month, 6 / quarter, 24 / year per attorney; Team 6 / month, 18 / quarter, 72 / year.
     */
    clientReferralsReview: {
      asOf: "2026-11-23",
      monthlyReviewsPerAttorney: 2,
      quarterlyReviewsPerAttorney: 6,
      yearlyReviewsPerAttorney: 24,
      attorneys: [
        {
          who: "Andrew",
          yelpHits: 0,
          googleHits: 0,
          preLaunchYelpHits: 3,
          preLaunchGoogleHits: 2,
          reviewsMonth: 0,
          reviewsQuarter: 0,
          reviewsYear: 0,
          yelpSlug: "pygHqh",
          googleSlug: "IjVa3",
          cardsPrinted: 12,
          cardsHanded: 0
        },
        {
          who: "Casey",
          yelpHits: 0,
          googleHits: 0,
          preLaunchYelpHits: 2,
          preLaunchGoogleHits: 2,
          reviewsMonth: 0,
          reviewsQuarter: 0,
          reviewsYear: 0,
          yelpSlug: "wKhd",
          googleSlug: "ulVA3",
          cardsPrinted: 12,
          cardsHanded: 0
        },
        {
          who: "Jack",
          yelpHits: 0,
          googleHits: 0,
          preLaunchYelpHits: 2,
          preLaunchGoogleHits: 2,
          reviewsMonth: 0,
          reviewsQuarter: 0,
          reviewsYear: 0,
          yelpSlug: "PrfYO",
          googleSlug: "ybQ8q",
          cardsPrinted: 12,
          cardsHanded: 0
        }
      ]
    },
    /**
     * Tile-month variable media spend vs monthly cap.
     * Cap = Search + LSA + Yelp only · same ≤ $20k band until Kate locks a month number.
     * daysOnFile = last day in partial-month note window for pace projection.
     */
    spendGoalNov: {
      goal: 20000,
      daysOnFile: 20,
      asOf: "2026-12-20"
    },
    /**
     * Live HS click → call rows for hidden-phone monitoring.
     * Phones from Call details. Clicks/spend from calendar Campaign when on file.
     */
    clickCallByCampaign: [
      {
        month: "Oct*",
        name: "HS: Military",
        clicks: 100,
        phones: 11,
        spend: 4575.67,
        color: "#3a1a6e",
        windowNote: "Campaign (63) Oct 1–31 cost and clicks · Call details (28) phones"
      },
      {
        month: "Oct*",
        name: "HS: DUI pav.law",
        clicks: 434,
        phones: 2,
        spend: 1693.46,
        color: "#1e3a8a",
        windowNote: "Statement 10/31 clicks and spend · Call details (28) phones · not in Campaign (63) filter"
      },
      {
        month: "Oct*",
        name: "HS: NTGUILT",
        clicks: 202,
        phones: 6,
        spend: 3406.40,
        color: "#b23a78",
        windowNote: "Campaign (63) Oct 1–31 cost and clicks · Call details (28) phones · Auto = NTGUILT"
      },
      {
        month: "Nov*",
        name: "HS: Military",
        clicks: 252,
        phones: 10,
        spend: 3972.42,
        color: "#3a1a6e",
        windowNote: "account_activities_202611 (2) Military 252 clicks, Call details (38) Nov calendar phones 10"
      },
      {
        month: "Nov*",
        name: "HS: NTGUILT",
        clicks: 495,
        phones: 11,
        spend: 4746.07,
        color: "#b23a78",
        windowNote: "account_activities_202611 (2) NTGUILT 495 clicks, Call details (38) Nov calendar phones 11, Auto = NTGUILT"
      },
      {
        month: "Nov*",
        name: "HS: Protection Order",
        clicks: 50,
        phones: 1,
        spend: 804.81,
        color: "#1e3a8a",
        windowNote: "account_activities_202611 (2) Protection Order 50 clicks, Call details (38) Nov calendar phones 1"
      },
      {
        month: "Nov*",
        name: "HS: DV Defense",
        clicks: 26,
        phones: 0,
        spend: 719.42,
        color: "#c45c26",
        windowNote: "account_activities_202611 (2) DV Defense 26 clicks, Call details (38) Nov calendar phones 0"
      },
      {
        month: "Dec*",
        name: "HS: Military",
        clicks: 120,
        phones: 7,
        spend: 2668.79,
        color: "#3a1a6e",
        windowNote: "account_activities_202612 (2) Military 120 clicks, Call details (47) Dec calendar phones 7"
      },
      {
        month: "Dec*",
        name: "HS: NTGUILT",
        clicks: 281,
        phones: 3,
        spend: 2383.31,
        color: "#b23a78",
        windowNote: "account_activities_202612 (2) NTGUILT 281 clicks, Call details (47) Dec calendar phones 3"
      },
      {
        month: "Dec*",
        name: "HS: Protection Order",
        clicks: 39,
        phones: 0,
        spend: 611.10,
        color: "#1e3a8a",
        windowNote: "account_activities_202612 (2) Protection Order 39 clicks, Call details (47) Dec phones 0"
      },
      {
        month: "Dec*",
        name: "HS: DV Defense",
        clicks: 181,
        phones: 3,
        spend: 1210.68,
        color: "#c45c26",
        windowNote: "account_activities_202612 (2) DV Defense 181 clicks, Call details (47) Dec calendar phones 3"
      },
      {
        month: "Dec*",
        name: "HS: Felony & Assault",
        clicks: 105,
        phones: 0,
        spend: 321.90,
        color: "#4c1d95",
        windowNote: "account_activities_202612 (2) Felony and Assault 105 clicks, Call details (47) Dec phones 0"
      }
    ],
    kpis: [
      /* #01/#02 hydrated by applyTileMonth from channelMonths + casesLeadsSpend */
      { id: "#01", label: "Lead Calls", value: "83", target: "≥ 160", mom: null, count: 83, verified: true, hit: false, alert: true, gauge: true, augUpdated: true, updatedAsOf: "2026-12-20" },
      { id: "#02", label: "New Cases", value: "18", target: "≥ 23", mom: null, count: 18, verified: true, hit: false, alert: true, gauge: true, augUpdated: true, updatedAsOf: "2026-12-20" },
      /* staging — restore by removing archived: true · work doc DASHBOARD-STAGING.md · Missed Opportunity */
      { id: "#19", label: "Missed Opportunity", value: "—", target: "$0", mom: null, verified: false, alert: false, lostTracker: true, augUpdated: false, archived: true },
      { id: "#21", label: "Answered Calls", value: "—", target: "≥ 90%", mom: null, verified: false, alert: false, gauge: true, goal: true, archived: true },
      /* archived for future iteration — restore by removing archived: true */
      { id: "#22", label: "Speed to lead", value: "8 min", target: "< 5 min", mom: null, verified: false, archived: true },
      { id: "#28", label: "Avg case fee", value: "$5,661", target: "MyCase mean", mom: null, verified: true },
      /* staging — restore by removing archived: true · work doc DASHBOARD-STAGING.md · Cost per Case */
      { id: "#30", label: "Cost per Case", value: "—", target: "", mom: null, verified: true, archived: true },
      /* staging — restore by removing archived: true · work doc parked/KPI-33-LEAD-TO-CASE.md */
      { id: "#33", label: "Lead → case %", value: "7.3%", target: "Measure signed ÷ leads", mom: null, verified: false, archived: true },
      { id: "#BHI", label: "Business health index", value: "71", target: "100", mom: "−3%", verified: false, alert: true, letterGrade: true, archived: true }
    ],
    channels: [
      { name: "Search calls", count: null, prior: 41, mom: "—", spend: "—", color: CHANNEL_COLORS.Search, verified: false },
      { name: "LSA calls", count: null, prior: 44, mom: "—", spend: "—", color: CHANNEL_COLORS.LSA, verified: false },
      { name: "HubSpot Forms", count: null, prior: 4, mom: "—", spend: "—", color: CHANNEL_COLORS.Websites, verified: false },
      { name: "Yelp", count: null, prior: 8, mom: "—", spend: "—", color: CHANNEL_COLORS.Yelp, verified: false },
      { name: "Justia", count: null, prior: 0, mom: "—", spend: "—", color: CHANNEL_COLORS.Justia, verified: false },
      { name: "FindLaw", count: null, prior: 0, mom: "—", spend: "—", color: CHANNEL_COLORS.FindLaw, verified: false }
    ],
    /* Lead Channel Stack — Jun Search locked from Call details.csv Jul 11; Jul/Aug* from Call details (1) */
    channelMonths: [
      {
        month: "May",
        search: 39,
        lsa: 72,
        hubspot: 7,
        hubspotForms: 7,
        justia: 7,
        justiaSpend: 1500,
        findlaw: 1,
        findlawSpend: 924.38,
        searchSpend: 6005,
        lsaSpend: 11006,
        note: "HubSpot form submits report 10/02/2026: 7. Justia 09/18/2026: 5 calls + 2 emails = 7 contacts. FindLaw INSIGHT 11/19/2026: 1 call."
      },
      {
        month: "Jun",
        search: 112,
        lsa: 83,
        hubspot: 8,
        hubspotForms: 8,
        yelp: 3,
        yelpSpend: 0,
        justia: 6,
        justiaSpend: 1500,
        findlaw: 2,
        findlawSpend: 924.38,
        searchSpend: 8296,
        lsaSpend: 13206,
        note: "Search Call details (38): 112 calls. HubSpot forms: 8. Yelp: 2 Messages, 2 Calls, 3 contacts, $0 ad spend. Justia: 6 contacts. FindLaw INSIGHT 11/19/2026: 2 calls."
      },
      {
        month: "Jul",
        search: 75,
        lsa: 132,
        hubspot: 6,
        hubspotForms: 6,
        yelp: 5,
        yelpSpend: 29,
        justia: 6,
        justiaSpend: 1500,
        findlaw: 9,
        findlawSpend: 924.38,
        searchSpend: 7262,
        lsaSpend: 14556,
        note: "Search Call details (38): 75 calls. LSA inbox: 132 leads. HubSpot forms: 6. Yelp: 5 contacts, $29 ad spend from Yelp Ad Analytics Jan-Nov 18. Justia: 6 contacts. FindLaw INSIGHT 11/19/2026: 9 calls."
      },
      {
        month: "Aug",
        search: 19,
        lsa: 61,
        hubspot: 0,
        hubspotForms: 0,
        yelp: 10,
        yelpSpend: 124.97,
        justia: 0,
        justiaSpend: 1500,
        findlaw: 10,
        findlawSpend: 924.38,
        searchSpend: 1775.40,
        lsaSpend: 8516.70,
        note: "Search Call details (38): 19 calls. LSA inbox: 61 leads. Billing: Search $1,775.40, LSA $8,516.70. HubSpot forms: 0. Yelp: 10 contacts, $124.97 full-month ad spend from Yelp Ad Analytics 11/19. FindLaw INSIGHT 11/19/2026: 9 calls, 1 email."
      },
      {
        month: "Sep",
        search: 41,
        lsa: 44,
        hubspot: 4,
        hubspotForms: 4,
        yelp: 8,
        yelpSpend: 572.23,
        justia: 0,
        justiaSpend: 1500,
        findlaw: 4,
        findlawSpend: 924.38,
        searchSpend: 13651.22,
        lsaSpend: 5432.71,
        note: "Search Call details: 41 calls. LSA inbox: 44 leads. Billing: Search $13,651.22, LSA $5,432.71. Yelp: 8 contacts, $572.23 full-month ad spend from Yelp Ad Analytics 11/19. HubSpot forms: 4. FindLaw INSIGHT 11/19/2026: 3 calls, 1 email."
      },
      {
        month: "Oct*",
        search: 19,
        lsa: 64,
        hubspot: 18,
        hubspotForms: 18,
        yelp: 7,
        yelpSpend: 1500,
        justia: 0,
        justiaSpend: 1500,
        findlaw: 1,
        findlawSpend: 924.38,
        searchSpend: 9555.44,
        lsaSpend: 4319.02,
        note: "Oct* cash $120,470. Search Call details (28)/(35): 19 calls. LSA leads-inbox (30): 64 received, 19 charged. LSA spend $4,319.02, Search spend $9,555.44. HubSpot Forms 18. Yelp: 7 contacts, $1,500 ad spend. FindLaw INSIGHT 11/19/2026: 1 call. Cases 22 Contact_11-19."
      },
      {
        month: "Nov",
        search: 22,
        lsa: 93,
        hubspot: 32,
        hubspotForms: 32,
        yelp: 7,
        yelpSpend: 4851.83,
        justia: 0,
        justiaSpend: 1500,
        findlaw: 6,
        findlawSpend: 924.38,
        searchSpend: 10242.72,
        lsaSpend: 9381.23,
        note: "November complete. Yelp contacts 7 implied inbox plus 18 HubSpot CH-YELP inbound on 719-530-7464. Yelp Ad Analytics Nov 2026 full month $4,851.83 · 15,077 impr · 183 clicks from Jan 1–Dec 20 export 12/21/2026. leads-inbox (35) Nov 93, 38 charged. Call details (38) Search phones 22. HubSpot Forms 32, FindLaw 6, Contact_12-13-2026 Nov Client creates 22, Lead Calls 160."
      },
      {
        month: "Dec*",
        search: 22,
        lsa: 41,
        hubspot: 23,
        hubspotForms: 23,
        yelp: 10,
        yelpSpend: 1047.41,
        justia: 0,
        justiaSpend: 0,
        findlaw: 0,
        findlawSpend: 0,
        searchSpend: 8074.57,
        lsaSpend: 5011.89,
        note: "Dec* MTD through 12/25/2026. Call details (51) Search 22 phones, 14 Received, 8 Missed. leads-inbox (45) Dec 41 received, 20 charged after M: missed prefix. HubSpot Forms 23 call-back-list through 12/21. account_activities_202612 (3) HS $8,074.57, LSA $5,011.89 through 12/23 billing export. Yelp spend $1,047 panel 12/1–12/22. Yelp contacts 10 platform ad leads."
      }
    ],
    /** Search Campaign Impr/Clicks/Phone calls by tile month. */
    funnelAds: {
      May: {
        impressions: null,
        clicks: null,
        phoneCalls: null,
        searchSpendLock: null,
        windowNote: "May Search calls from channelMonths · Impr/clicks not on file"
      },
      Jun: {
        impressions: null,
        clicks: null,
        phoneCalls: null,
        searchSpendLock: null,
        windowNote: "No June 1–30 Campaign with Impr. + Clicks on file"
      },
      Jul: {
        impressions: 15871,
        clicks: 640,
        phoneCalls: null,
        searchSpendLock: 6277.36,
        imprClicksWindow: "6/11–7/10",
        imprClicksReport: "Campaign export",
        imprClicksNotCalendar: true,
        windowNote: "Campaign Jun 11–Jul 10 · not July calendar · Search calls from Call details"
      },
      Aug: {
        impressions: null,
        clicks: null,
        phoneCalls: 30,
        searchSpendLock: 1775.40,
        windowNote: "Billing activity (1) Aug Search $1,775.40 · Call details (13) 30 phones"
      },
      Sep: {
        impressions: 3224,
        clicks: 157,
        phoneCalls: 41,
        searchSpendLock: 13651.22,
        windowNote: "Billing activity (1) Sep Search $13,651.22 · Campaign (41) Impr 3,224 · Call details (13) 41 phones · answer 19/41"
      },
      Oct: {
        impressions: 10203,
        clicks: 737,
        phoneCalls: 19,
        searchSpendLock: 9555.44,
        windowNote: "Phones Call details (28) Oct 1–31, 19 Search calls, last phone day 10/30. Spend is the 10/31 statement live HS $9,555.44. Person Crimes $127.22 left out. Campaign (63) Oct 1–31 Account Impr 10,203 · clicks 737 · CTR 7.22%. $/phone ~$503."
      },
      Nov: {
        impressions: 12759,
        clicks: 823,
        phoneCalls: 22,
        searchSpendLock: 10242.72,
        imprClicksWindow: "10/31–11/27",
        imprClicksReport: "Campaign report (67)",
        imprClicksNotCalendar: true,
        windowNote: "Phones Call details (38) Nov calendar: 22 Search calls, 10 Received, 12 Missed. Spend account_activities_202611 (2) live HS $10,242.72 across 823 clicks. Impr 12,759 held from Campaign report (67) Oct 31–Nov 27 window. $/phone ~$466. Click → call 22 ÷ 823 ≈ 2.7%."
      },
      Dec: {
        impressions: 21712,
        clicks: 996,
        phoneCalls: 22,
        searchSpendLock: 8074.57,
        imprClicksWindow: "12/1–12/25",
        imprClicksReport: "Campaign report (84)",
        imprClicksNotCalendar: false,
        phonesWindow: "12/1–12/25 Call details (51)",
        windowNote: "Dec* through 12/25/2026. Phones Call details (51): 22 Search, 14 Received, 8 Missed. Spend account_activities_202612 (3) HS $8,074.57. Impr 21,712 and clicks 996 from Campaign report (84) Dec 1–25 Total Search. $/phone ~$367. Click to call 22 ÷ 996 ≈ 2.2%."
      }
    },
    searchClickConversion: {
      asOf: "2026-12-03",
      windowLabel: "May through Nov*",
      ppcFormSubmits: 44,
      ppcFormSubmitsNote:
        "HubSpot Primary Intake and NTGUILT Auto Inquiry exports through 11/19/2026. Conversion Page carries gclid or PPC UTMs. Oct and Nov only in those pulls until May through Sep PPC form exports land."
    },
    sourceMix: [
      { name: "Paid Search", pct: 18, color: CHANNEL_COLORS.Search, count: 19, prior: 41, mom: "−54%" },
      { name: "LSA", pct: 60, color: CHANNEL_COLORS.LSA, count: 64, prior: 44, mom: "+45%" },
      { name: "HubSpot Forms", pct: 17, color: CHANNEL_COLORS.Websites, count: 18, prior: 4, mom: "+350%" },
      { name: "Yelp", pct: 8, color: CHANNEL_COLORS.Yelp, count: 7, prior: 8, mom: "−13%" },
      { name: "Justia", pct: 0, color: CHANNEL_COLORS.Justia, count: 0, prior: 0, mom: "—" }
    ],
    /* Campaign brand: Military royal · Core DV burnt orange · NTGUILT rose (gold not a category) */
    searchCallsByCampaign: [
      { name: "Military", count: 103, color: "#3a1a6e" },
      { name: "Core DV", count: 12, color: "#c45c26" },
      { name: "NTGUILT", count: 11, color: "#b23a78" }
    ],
    leadsByCampaign: [
      { name: "Military", count: 99, prior: 36, mom: "+175%", spend: "$3,983", color: "#3a1a6e" },
      { name: "Core DV", count: 3, prior: 3, mom: "0%", spend: "$179", color: "#c45c26" },
      { name: "NTGUILT", count: 15, prior: 0, mom: "—", spend: "$1,924", color: "#b23a78" }
    ],
    /** Search phone by calendar month — Jun from Call details.csv Jul 11; Jul/Aug* from Call details (1). */
    /* Optional weekday/weekend fields stay on disk for audit; tiles use calls, received, missed for the full month. */
    phoneByMonth: {
      May: {
        calls: 39, received: 26, missed: 13, answeredPct: 67,
        weekdayCalls: 39, weekdayMissed: 13, weekendCalls: 0, weekendMissed: 0
      },
      Jun: {
        calls: 112, received: 79, missed: 33, answeredPct: 71,
        weekdayCalls: 104, weekdayMissed: 29, weekendCalls: 8, weekendMissed: 4
      },
      Jul: {
        calls: 75, received: 43, missed: 32, answeredPct: 57,
        weekdayCalls: 73, weekdayMissed: 31, weekendCalls: 2, weekendMissed: 1
      },
      Aug: {
        calls: 19, received: 9, missed: 10, answeredPct: 47,
        weekdayCalls: 14, weekdayMissed: 6, weekendCalls: 5, weekendMissed: 4
      },
      Sep: {
        calls: 41, received: 19, missed: 22, answeredPct: 46,
        weekdayCalls: 41, weekdayMissed: 22, weekendCalls: 0, weekendMissed: 0
      },
      Oct: {
        calls: 19, received: 12, missed: 7, answeredPct: 63,
        weekdayCalls: 19, weekdayMissed: 7, weekendCalls: 0, weekendMissed: 0
      },
      Nov: {
        calls: 22, received: 10, missed: 12, answeredPct: 45,
        weekdayCalls: 19, weekdayMissed: 9, weekendCalls: 3, weekendMissed: 3
      },
      Dec: {
        calls: 13, received: 6, missed: 7, answeredPct: 46,
        weekdayCalls: 11, weekdayMissed: 5, weekendCalls: 2, weekendMissed: 2
      }
    },
    phoneIntake: {
      targetPct: 80,
      missedTargetPct: 10,
      answeredPct: 52,
      priorAnsweredPct: 56,
      missedPct: 48,
      priorMissedPct: 44,
      missedMomPp: 4,
      monthlyCalls: 25,
      missedSearchCalls: 12,
      priorMissedSearchCalls: 58,
      missedLsaCalls: 12,
      priorMissedLsaCalls: 58,
      closeRateEst: 0.073,
      avgCaseFee: 5661,
      leadToCaseRate: 0.073,
      cumulativeYtd: 45087 /* 109 missed May–Jul × 7.3% × $5,661 */
    },
    /* #30 fee + collection inputs for the cost-per-case ceiling. Collection rate updates when fees-collected lands. */
    estValuePerLead: {
      collectionRate: null,
      avgCaseFee: 5661
    },
    collectionGoals: {
      targetPct: 80,
      asOf: "2026-12-14",
      rolling6Pct: null,
      currentQuarterId: "2026-Q4",
      ytdOpensPct: 57.9,
      ytdOpensListedSource: "case_list_report (18).csv Open Date in calendar 2026 priced opens + ledger (34) Case Link credits",
      closedCasesPct: 60.1
    },
    /* Priced flat-fee matters with Closed Date in calendar 2026 · % Of Fee Paid · case_list (18) + ledger (34) · aggregates only */
    closedPricedCases: {
      asOf: "2026-12-14",
      window: "Closed Date in calendar 2026",
      pricedCases: 201,
      matchedWithTrustCredits: 158,
      listedFee: 994750,
      netTrustPaid: 598305,
      feeRealizationPct: 60.1,
      source: "case_list_report (18).csv Flat Fee > 0 and Closed Date in 2026; ledger_account_activity_report (34).csv Case Link credits minus refund or rejection rows; per matter paid capped at listed flat fee"
    },
    /* Team Goals Key Drivers · open unpaid from 12/07 calling-group blend */
    teamGoalDrivers: {
      asOf: "2026-12-22",
      openUnpaidAccounts: 73,
      openUnpaidOutstanding: 228080,
      openUnpaidSource: "COLLECTIONS-GROUP-4-OPEN-ON-TRACK-12-07-2026.csv",
      collectionsCallingCampaign: {
        listAsOf: "2026-12-19",
        listSource: "2026 Collections Calling List - Round 1.csv",
        decPayers: 5,
        decTrustCredits: 3100
      },
      placeholderFocusKeys: ["#03", "answer-rate"],
      campaignByFocus: {
        "cash-pace": ["Early payment & Affirm offers"],
        "collections-goals": ["Collections Calling Campaign"],
        "#03": ["Insurance Postcard Mailers", "Winter Emergency Campaign (EOM)"],
        "answer-rate": ["Assigned Call Schedules", "Coaching Workshop / 1:1s"]
      }
    },
    /* Aggregates only from PAV-COLLECTIBLE-ACCOUNTS-12-03-2026.csv, blacklist excluded */
    collectionTiers: {
      asOf: "2026-12-03",
      avgRate: 0.7313,
      rates: [
        { key: "p50", label: "50%", rate: 0.5 },
        { key: "p60", label: "60%", rate: 0.6 },
        { key: "p70", label: "70%", rate: 0.7 },
        { key: "p80", label: "80% Goal", rate: 0.8 }
      ],
      years: [
        {
          id: "All",
          label: "All",
          note: "148 accounts across tiers 1 through 4 for all open years. Blacklist excluded. As of 12/03/2026.",
          rows: [
            { tier: "Tier 1: Billed AR Overdue", accounts: 57, outstanding: 263374, active: true },
            { tier: "Tier 2: Billed AR Partial Or Sent", accounts: 10, outstanding: 37450, active: true },
            { tier: "Tier 3: Waiting For Payment, No AR", accounts: 30, outstanding: 103330, active: true },
            { tier: "Tier 4: Open Unpaid Or Uncovered WIP", accounts: 51, outstanding: 288442.5, active: true }
          ]
        },
        {
          id: "2026",
          label: "2026",
          note: "102 accounts in tiers 1 through 4 opened or due in 2026. Tier 4 open unpaid 73 as of 12/07/2026, COLLECTIONS-GROUP-4 blend after Payment Installments Tracker. Re-audited 12/22/2026 against Ro Status Worked wo $ tab partial sheet only; dash count unchanged until new GROUP-4 export. Tiers 1 through 3 from 12/03/2026 collectible export. Blacklist excluded.",
          rows: [
            { tier: "Tier 1: Billed AR Overdue", accounts: 4, outstanding: 13900, active: true },
            { tier: "Tier 2: Billed AR Partial Or Sent", accounts: 3, outstanding: 14750, active: true },
            { tier: "Tier 3: Waiting For Payment, No AR", accounts: 22, outstanding: 59830, active: true },
            { tier: "Tier 4: Open Unpaid Or Uncovered WIP", accounts: 73, outstanding: 228080, active: true }
          ]
        },
        {
          id: "2025",
          label: "2025",
          note: "48 accounts in tiers 1 through 4 opened or due in 2025. Blacklist excluded. As of 12/03/2026.",
          rows: [
            { tier: "Tier 1: Billed AR Overdue", accounts: 35, outstanding: 156424, active: true },
            { tier: "Tier 2: Billed AR Partial Or Sent", accounts: 5, outstanding: 17200, active: true },
            { tier: "Tier 3: Waiting For Payment, No AR", accounts: 6, outstanding: 38500, active: true },
            { tier: "Tier 4: Open Unpaid Or Uncovered WIP", accounts: 2, outstanding: 37000, active: true }
          ]
        },
        {
          id: "2024",
          label: "2024",
          note: "22 accounts in tiers 1 through 4 opened or due in 2024. Blacklist excluded. As of 12/03/2026.",
          rows: [
            { tier: "Tier 1: Billed AR Overdue", accounts: 18, outstanding: 93050, active: true },
            { tier: "Tier 2: Billed AR Partial Or Sent", accounts: 2, outstanding: 5500, active: true },
            { tier: "Tier 3: Waiting For Payment, No AR", accounts: 2, outstanding: 5000, active: true },
            { tier: "Tier 4: Open Unpaid Or Uncovered WIP", accounts: 0, outstanding: 0, active: true }
          ]
        }
      ]
    },
    /* KPI #29 — Client + fee quoted means vs Contact Trust balance · n≥5 · Contact_10-02-2026
       Quoted = fee field order · Trust = Trust balance mean on same rows · zeros included
       loe = level of effort 1–5 from Kate rough LOE chart 2026-09-23
       biggest opportunity = quoted mean ÷ LOE among rows with n ≥ 15 */
    feeByPractice: [
      { name: "Sex Assault / Sex Offense", n: 9, mean: 7778, trustMean: 3111, trustN: 7, paidPct: 40, loe: 5 },
      { name: "Theft / Property", n: 11, mean: 7591, trustMean: 3141, trustN: 4, paidPct: 41, loe: 4 },
      { name: "Assault / Menacing", n: 18, mean: 7486, trustMean: 2700, trustN: 8, paidPct: 36, loe: 5 },
      { name: "Domestic Violence / DV", n: 47, mean: 5463, trustMean: 2193, trustN: 18, paidPct: 40, loe: 5 },
      { name: "Criminal Defense (other)", n: 16, mean: 4212, trustMean: 1119, trustN: 5, paidPct: 27, loe: 3 },
      { name: "Probation Revocation", n: 8, mean: 4125, trustMean: 525, trustN: 2, paidPct: 13, loe: 1 },
      { name: "DUI / DWAI / Traffic", n: 19, mean: 3684, trustMean: 2368, trustN: 9, paidPct: 64, loe: 2 }
    ],
    /* Extra LOE weights from same chart · not on n≥5 fee table */
    feeLoeExtra: [
      { name: "SO Dereg", loe: 1 },
      { name: "SA Prefile", loe: 1 },
      { name: "PO Revo", loe: 1, mapsTo: "Probation Revocation" }
    ],
    /* MyCase case_list_report (15).csv exported 11/23/2026, open dates 04/30/2018 through 11/19/2026, aggregates only */
    flatFeeByAttorney: {
      asOf: "2026-11-23",
      label: "All-Time, 672 Cases",
      window: "04/30/2018 through 11/19/2026",
      openedCases: 672,
      nonPricedSummary: "61 flat-fee at $0, 23 hourly, 23 blank fee structure, 9 pro bono, 4 contingency, and 1 mixed at $0",
      ytd2026Summary: "2026 YTD through 11/19/2026 covers 291 opened cases and 251 priced cases totaling $1,180,950: Andrew Brown 136 cases / 113 priced / $645,600, Cassandra Dinaro 100 cases / 91 priced / $334,750, Jack Strong 51 cases / 44 priced / $187,600, and Unassigned 4 cases / 3 priced / $13,000.",
      ytd2026Opens: {
        asOf: "2026-12-14",
        window: "Open Date in calendar 2026",
        pricedCases: 259,
        matchedWithTrustCredits: 224,
        listedFee: 1204950,
        netTrustPaid: 698125,
        feeRealizationPct: 57.9,
        source: "case_list_report (18).csv Flat Fee greater than 0 and Open Date in 2026; ledger_account_activity_report (34).csv Case Link credits minus refund or rejection rows; per matter paid capped at listed flat fee"
      },
      rows: [
        { attorney: "Andrew Brown", totalCases: 462, cases: 370, total: 2035660, avg: 5501.78 },
        { attorney: "Cassandra Dinaro", totalCases: 117, cases: 103, total: 434750, avg: 4220.87 },
        { attorney: "Jack Strong", totalCases: 56, cases: 48, total: 218100, avg: 4543.75 },
        { attorney: "Admin Operations", totalCases: 20, cases: 15, total: 104000, avg: 6933.33 },
        { attorney: "Ginger Vidrine", totalCases: 10, cases: 10, total: 45500, avg: 4550 },
        { attorney: "Unassigned", totalCases: 6, cases: 4, total: 17500, avg: 4375 },
        { attorney: "Gabriel Orendain", totalCases: 1, cases: 1, total: 5000, avg: 5000 }
      ],
      quarters: [
        {
          id: "2026-Q4",
          label: "Q4 2026*",
          asOf: "11/19/2026",
          window: "10/01/2026 through 11/19/2026",
          openCases: 143,
          newCases: 44,
          partial: true,
          nonPricedSummary: "9 hourly, 8 flat-fee at $0, 4 blank fee structure, 1 contingency",
          rows: [
            { attorney: "Andrew Brown", openCases: 53, newCases: 14, closedCases: 18, cases: 46, total: 322900, avg: 7019.57, netTrustPaid: 235920 },
            { attorney: "Cassandra Dinaro", openCases: 43, newCases: 6, closedCases: 18, cases: 36, total: 192000, avg: 5333.33, netTrustPaid: 133789 },
            { attorney: "Jack Strong", openCases: 46, newCases: 23, closedCases: 10, cases: 38, total: 175600, avg: 4621.05, netTrustPaid: 113450 },
            { attorney: "Unassigned", openCases: 1, newCases: 1, closedCases: 0, cases: 1, total: 9000, avg: 9000, netTrustPaid: 2000 }
          ]
        },
        {
          id: "2026-Q3",
          label: "Q3 2026",
          asOf: "09/30/2026",
          window: "07/01/2026 through 09/30/2026",
          openCases: 145,
          newCases: 96,
          partial: false,
          nonPricedSummary: "7 flat-fee at $0, 6 hourly, 3 blank fee structure, 1 contingency",
          rows: [
            { attorney: "Andrew Brown", openCases: 57, newCases: 39, closedCases: 36, cases: 51, total: 317000, avg: 6215.69, netTrustPaid: 250920 },
            { attorney: "Cassandra Dinaro", openCases: 55, newCases: 35, closedCases: 30, cases: 49, total: 254000, avg: 5183.67, netTrustPaid: 164714 },
            { attorney: "Jack Strong", openCases: 33, newCases: 21, closedCases: 0, cases: 28, total: 150300, avg: 5367.86, netTrustPaid: 81500 },
            { attorney: "Unassigned", openCases: 0, newCases: 1, closedCases: 2, cases: 0, total: 0, avg: 0 }
          ]
        }
      ]
    },
    /* MyCase case_list_report (15).csv through 11/23/2026, active open matters (Closed Date blank and stage not Closed), aggregates only */
    currentCaseloadBySeat: {
      asOf: "2026-11-23",
      seats: {
        Romina: null,
        Andrew: { cases: 53, priced: 46, value: 322900 },
        Jack: { cases: 46, priced: 38, value: 175600 },
        Casey: { cases: 40, priced: 33, value: 183000 }
      }
    },
    /* MyCase case_list_report (15).csv + ledger_account_activity_report (29).csv through 11/23/2026 + Accounts_receivable_11-19-2026.csv overdue accounts, aggregates only */
    practiceBucketBreakdown: {
      asOf: "2026-12-07",
      window: "01/01/26 - 12/07/26",
      label: "opens, paying or expected",
      scopeNote:
        "Other Criminal charge-type rows match Practice Area Pay Timing segment names. Cases and Paying on those rows follow pay timing matters and payers. Listed fees, trust paid net, overdue counts, and overdue AR on charge rows sum pay-timing Other Criminal matters matched to case_list_report (15) and ledger (29) on the 672-case rebuild.",
      otherCriminalSegments: [
        { segment: "Drug charges", priced: 7, paying: 6, overdue: 0, overdueAr: 0, listedFee: 37000, netTrustPaid: 31500, trustBalance: 31500 },
        { segment: "Child abuse", priced: 7, paying: 7, overdue: 1, overdueAr: 2000, listedFee: 50500, netTrustPaid: 25800, trustBalance: 25300 },
        { segment: "Weapons", priced: 6, paying: 6, overdue: 1, overdueAr: 2150, listedFee: 31500, netTrustPaid: 20550, trustBalance: 13250 },
        { segment: "Divorce", priced: 1, paying: 5, overdue: 0, overdueAr: 0, listedFee: 200, netTrustPaid: 23067, trustBalance: 23067 },
        { segment: "Other criminal charge", priced: 120, paying: 114, overdue: 4, overdueAr: 14000, listedFee: 532300, netTrustPaid: 417674, trustBalance: 394674 }
      ],
      closeDaysSource:
        "Priced flat-fee closed cases only. Average days from Open Date to Closed Date on case_list_report (15).csv through 11/23/2026. Bucket names follow the same eight Guide practice buckets.",
      rows: [
        { area: "Assault / Menacing", cases: 83, priced: 70, paying: 69, overdue: 7, overdueAr: 27500, listedFee: 520360, netTrustPaid: 445795, trustBalance: 352435, avgCloseDays: 191, closeDaysN: 45 },
        { area: "Other Criminal", cases: 222, priced: 168, paying: 148, overdue: 14, overdueAr: 28374, listedFee: 730600, netTrustPaid: 571645, trustBalance: 507495, avgCloseDays: 103, closeDaysN: 132 },
        { area: "Theft / Property", cases: 54, priced: 45, paying: 35, overdue: 4, overdueAr: 33500, listedFee: 302750, netTrustPaid: 234420, trustBalance: 203170, avgCloseDays: 139, closeDaysN: 20 },
        { area: "Traffic", cases: 72, priced: 64, paying: 57, overdue: 2, overdueAr: 1000, listedFee: 123350, netTrustPaid: 90200, trustBalance: 87700, avgCloseDays: 84, closeDaysN: 37 },
        { area: "DUI / DWAI", cases: 67, priced: 50, paying: 43, overdue: 5, overdueAr: 15200, listedFee: 253500, netTrustPaid: 171870, trustBalance: 134170, avgCloseDays: 188, closeDaysN: 36 },
        { area: "Domestic Violence / DV", cases: 126, priced: 114, paying: 99, overdue: 16, overdueAr: 98150, listedFee: 644700, netTrustPaid: 427175, trustBalance: 326625, avgCloseDays: 111, closeDaysN: 122 },
        { area: "Sex Assault / Sex Offense", cases: 30, priced: 24, paying: 20, overdue: 3, overdueAr: 45500, listedFee: 216250, netTrustPaid: 116825, trustBalance: 105575, avgCloseDays: 208, closeDaysN: 20 },
        { area: "Probation Revocation", cases: 18, priced: 16, paying: 7, overdue: 3, overdueAr: 10500, listedFee: 69000, netTrustPaid: 19700, trustBalance: 19700, avgCloseDays: 101, closeDaysN: 18 }
      ]
    },
    /* Practice pay timing: case_list_report (18) + ledger_account_activity_report (32) through 12/05/2026. Avg Collected = mean case-linked trust credits per paying matter. Plan Span in days. full90Pct = share of full-fee completions that finished within 90 days of open. Other Criminal is a subsection with Case Type charge rows. Traffic is one row. openToLast kept in source rows only, not shown on table. Aggregates only. */
    practiceAreaPayTiming: {
      asOf: "2026-12-08",
      rows: [
        { area: "Assault / Menacing", matters: 66, payers: 53, avgCollected: 6500, openToLast: 99, planSpan: 128, full90Pct: 64 },
        { area: "Theft / Property", matters: 52, payers: 35, avgCollected: 7000, openToLast: 79, planSpan: 113, full90Pct: 79 },
        { area: "DUI / DWAI", matters: 65, payers: 43, avgCollected: 4200, openToLast: 68, planSpan: 116, full90Pct: 70 },
        { area: "Domestic Violence / DV", matters: 191, payers: 138, avgCollected: 4200, openToLast: 33, planSpan: 63, full90Pct: 85 },
        { area: "Sex Assault / Sex Offense", matters: 34, payers: 23, avgCollected: 7700, openToLast: 21, planSpan: 100, full90Pct: 75 },
        { area: "Probation Revocation", matters: 31, payers: 14, avgCollected: 3200, openToLast: 0, planSpan: 43, full90Pct: 83 },
        { area: "Traffic", matters: 90, payers: 72, avgCollected: 1900, openToLast: 0, planSpan: 58, full90Pct: 94 }
      ],
      otherCriminalSection: {
        summary: {
          area: "Other Criminal",
          matters: 174,
          payers: 104,
          avgCollected: 3700,
          openToLast: 6,
          planSpan: 75,
          full90Pct: 97
        },
        rows: [
          { segment: "Drug charges", matters: 8, payers: 6, avgCollected: 5300, openToLast: 0, planSpan: 438, full90Pct: 100 },
          { segment: "Child abuse", matters: 8, payers: 7, avgCollected: 3800, openToLast: 6, planSpan: 168, full90Pct: 100 },
          { segment: "Weapons", matters: 7, payers: 6, avgCollected: 3500, openToLast: 15, planSpan: 46, full90Pct: 100 },
          { segment: "Divorce", matters: 6, payers: 5, avgCollected: 4500, openToLast: 91, planSpan: 94, full90Pct: 100 },
          { segment: "Other criminal charge", matters: 145, payers: 80, avgCollected: 3600, openToLast: 4, planSpan: 51, full90Pct: 97 }
        ]
      }
    },
    costPerCall: [
      { channel: "Direct contact (blended)", cost: "$65" },
      { channel: "Military", cost: "$40" },
      { channel: "Core DV", cost: "$60" },
      { channel: "NTGUILT", cost: "$128" }
    ],
    referrals: [
      { platform: "Past-client program", count: null, delta: null, status: "building", verified: false },
      { platform: "Friend / family", count: null, delta: null, status: "not wired", verified: false },
      { platform: "Attorney cross-referral", count: null, delta: null, status: "not wired", verified: false },
      { platform: "Yelp", count: 19, delta: "+6", status: "active", verified: true },
      { platform: "Justia", count: 27, delta: null, status: "active", verified: true },
      { platform: "Nextdoor", count: null, delta: null, status: "not on", verified: false }
    ],
    reviews: [
      {
        platform: "Google Business Profile",
        rating: "4.9",
        count: 150,
        asOf: "2026-12-16",
        newByMonth: { Jan: 1, Feb: 6, Mar: 3, Apr: 10, May: 4, Jun: 4, Jul: 6, Aug: 1, Sep: 4, Oct: 2, Nov: 0, Dec: 5 },
        status: "revised",
        verified: true,
        url: "https://www.google.com/maps/search/?api=1&query=Pav+Law+102+S+Tejon+St+Suite+1100+Colorado+Springs+CO",
        source: "Google Maps live scrape 12/16/2026, total 150, rating 4.9, 2026 new by timestamp: Jan 1, Feb 6, Mar 3, Apr 10, May 4, Jun 4, Jul 6, Aug 1, Sep 4, Oct 2, Nov 0, Dec 5. Jan through Nov unchanged from 11/23/2026 full scroll"
      },
      {
        platform: "Yelp",
        rating: "4.8",
        count: 19,
        asOf: "2026-12-16",
        newByMonth: { Jun: 3, Jul: 1, Aug: 2, Sep: 1, Oct: 0, Nov: 4, Dec: 5 },
        status: "revised",
        verified: true,
        url: "https://biz.yelp.com/home/A1V6e8n5rG3QQ3HMiK_q2g",
        source: "Yelp public scrape 12/16/2026: 12 recommended at 4.8 plus 7 not currently recommended, total 19. Nov and Dec new merged from recommended and not-recommended pages"
      },
      { platform: "Nextdoor Business", rating: "—", count: null, newByMonth: {}, status: "not on", verified: false },
      {
        platform: "Avvo",
        rating: "—",
        count: null,
        newByMonth: {},
        status: "outdated",
        verified: false,
        url: "https://www.avvo.com/attorneys/80903-co-andrew-brown-4870028.html"
      },
      {
        platform: "Justia",
        rating: "1838",
        count: 27,
        status: "revised",
        verified: true,
        url: "https://www.justia.lawyer/1676451/co-colorado-springs-dui.html"
      },
      {
        platform: "FindLaw",
        rating: "—",
        count: 0,
        status: "revised",
        verified: true,
        url: "https://lawyers.findlaw.com/colorado/colorado-springs/pav-law-NTM4NzA2MF8x/"
      },
      {
        platform: "US Attorneys",
        rating: "—",
        count: null,
        status: "not wired",
        verified: false,
        url: "https://usattorneys.com/find/pav%20law/"
      },
      {
        platform: "Martindale",
        rating: "—",
        count: null,
        status: "not on",
        verified: false,
        url: "https://www.martindale.com/search/attorneys-law-firms-articles/?term=pav%20law"
      },
      { platform: "Facebook", rating: "—", count: null, status: "outdated", verified: false },
      { platform: "LinkedIn (firm)", rating: "—", count: null, status: "outdated", verified: false },
      { platform: "BBB", rating: "—", count: null, status: "not on", verified: false },
      { platform: "Apple Maps", rating: "—", count: null, status: "not wired", verified: false }
    ],
    verticals: [
      { name: "DUI/DWAI", jun: 5, ytd: 20 },
      { name: "Military", jun: 2, ytd: 8 },
      { name: "Traffic", jun: 2, ytd: 23 },
      { name: "DV", jun: 1, ytd: 3 }
    ],
    /* Client Created practice mix · Jun–Aug locked Contact_09-10 · Sep Contact_10-02 · fuzzy Cases practice area · aggregates only */
    newCasesByPractice: {
      Jun: [
        { name: "DV", n: 2 },
        { name: "Assault", n: 5 },
        { name: "Theft", n: 2 },
        { name: "Traffic / DUI", n: 12 },
        { name: "Other", n: 15 }
      ],
      Jul: [
        { name: "DV", n: 11 },
        { name: "Assault", n: 4 },
        { name: "Sex offense", n: 1 },
        { name: "Traffic / DUI", n: 7 },
        { name: "Other", n: 12 }
      ],
      Aug: [
        { name: "DV", n: 9 },
        { name: "Assault", n: 3 },
        { name: "Sex offense", n: 2 },
        { name: "Theft", n: 3 },
        { name: "Traffic / DUI", n: 2 },
        { name: "Other", n: 1 }
      ],
      Sep: [
        { name: "DV", n: 3 },
        { name: "Traffic / DUI", n: 3 },
        { name: "PPO", n: 3 },
        { name: "Sealing", n: 2 },
        { name: "Weapons", n: 1 },
        { name: "Other", n: 4 }
      ],
      Oct: [
        { name: "DV", n: 4 },
        { name: "Traffic / DUI", n: 6 },
        { name: "PPO", n: 1 },
        { name: "Other", n: 11 }
      ],
      Nov: [
        { name: "DV", n: 1 },
        { name: "Traffic / DUI", n: 11 },
        { name: "Weapons", n: 1 },
        { name: "Other", n: 4 }
      ]
    },
    bhi: { value: 71, target: 100, mom: "−3%" },
    avgDeposit: { current: 400, target: 700 },
    duiGoal: (function () {
      const d = window.DUI_GOAL_DATA || {};
      const autoColumns = Array.isArray(d.autoColumns) && d.autoColumns.length
        ? d.autoColumns.map(col => ({
            label: col.label || "Auto",
            current: col.current != null ? Number(col.current) : 0,
            vsTarget: col.vsTarget === true
          }))
        : null;
      return {
        current: d.current != null ? Number(d.current) : 15,
        jun: d.jun != null ? Number(d.jun) : 3,
        target: d.target != null ? Number(d.target) : 50,
        year: d.year != null ? Number(d.year) : 2026,
        title: d.title || "# Auto Cases",
        label: d.label || "DUI",
        exportNote: d.exportNote || "",
        autoColumns,
        estRevenue: d.estRevenue || null,
        trustDui: d.trustDui != null ? Number(d.trustDui) : null,
        trustTraffic: d.trustTraffic != null ? Number(d.trustTraffic) : null,
        trustAsOf: d.trustAsOf || null,
        feeDui: d.feeDui != null ? Number(d.feeDui) : null,
        feeTraffic: d.feeTraffic != null ? Number(d.feeTraffic) : null,
        feeAsOf: d.feeAsOf || null,
        feeNote: d.feeNote || "",
        updatedAt: d.updatedAt || null,
        emergencyAutoCount:
          d.emergencyAutoCount != null ? Number(d.emergencyAutoCount) : null,
        emergencyCampaignStart: d.emergencyCampaignStart || null
      };
    })(),
    casesMomSeries: [
      { name: "Closed cases", color: "#64748b", verified: false },
      { name: "New cases", color: "#3a1a6e", verified: true },
      { name: "Red accounts", color: "#b23a78", verified: false }
    ],
    /* #04 Cases MoM · newCases from Contact Client Created · Closed/red not on Contact export · last updated 2026-10-02 */
    casesMom: [
      { month: "Apr", closed: 6, newCases: 15, redAccounts: 3 },
      { month: "May", closed: 8, newCases: 22, redAccounts: 2 },
      { month: "Jun", closed: 11, newCases: 36, redAccounts: 4 },
      { month: "Jul", closed: null, newCases: 35, redAccounts: null },
      { month: "Aug", closed: null, newCases: 20, redAccounts: null },
      { month: "Sep", closed: null, newCases: 16, redAccounts: null },
      { month: "Oct", closed: null, newCases: 22, redAccounts: null },
      { month: "Nov*", closed: null, newCases: 22, redAccounts: null },
      { month: "Dec*", closed: null, newCases: 18, redAccounts: null }
    ],
    pipeline: [
      { month: "Jun", closed: 11, mom: "+38%" },
      { month: "Jun", rate: "51%", retained: 14 }
    ],
    /* Dual-axis: left = cases + incoming · right = $ spend. */
    casesLeadsSpend: [
      { month: "Jan", cases: 12, leads: null, spend: 0, lsaSpend: 0, adsSpend: 0, adsLeads: null, websiteLeads: null },
      { month: "Feb", cases: 14, leads: null, spend: 3197, lsaSpend: 3197, adsSpend: 0, adsLeads: null, websiteLeads: null },
      { month: "Mar", cases: 17, leads: null, spend: 921, lsaSpend: 921, adsSpend: 0, adsLeads: null, websiteLeads: null },
      { month: "Apr", cases: 15, leads: null, spend: 3449, lsaSpend: 3449, adsSpend: 0, adsLeads: null, websiteLeads: null },
      { month: "May", cases: 22, leads: 126, spend: 17011, lsaSpend: 11006, adsSpend: 6005, adsLeads: 39, websiteLeads: 7 },
      { month: "Jun", cases: 36, leads: 214, spend: 21502, lsaSpend: 13206, adsSpend: 8296, adsLeads: 112, websiteLeads: 8 },
      { month: "Jul", cases: 35, leads: 233, spend: 21818, lsaSpend: 14556, adsSpend: 7262, adsLeads: 75, websiteLeads: 6 },
      { month: "Aug", cases: 20, leads: 100, spend: 10292.10, lsaSpend: 8516.70, adsSpend: 1775.40, adsLeads: 19, websiteLeads: 0 },
      { month: "Sep", cases: 16, leads: 101, spend: 19083.93, lsaSpend: 5432.71, adsSpend: 13651.22, adsLeads: 41, websiteLeads: 4 },
      { month: "Oct*", cases: 22, leads: 109, spend: 13874.46, lsaSpend: 4319.02, adsSpend: 9555.44, adsLeads: 19, websiteLeads: 18 },
      { month: "Nov", cases: 22, leads: 160, spend: 19623.95, lsaSpend: 9381.23, adsSpend: 10242.72, adsLeads: 22, websiteLeads: 32 },
      { month: "Dec*", cases: 18, leads: 96, spend: 14133.87, lsaSpend: 5011.89, adsSpend: 8074.57, adsLeads: 22, websiteLeads: 23 }
    ],
    /**
     * Justia Profile Stats · Kate 09/18/2026.
     * Lead-stack contacts = calls + emails. Website clicks are engagement only, not contacts.
     * Eight emails over Mar–Aug are allocated by call share.
     * Spend uses Referral Sites $1,500/mo until a Justia-only invoice splits it.
     * Kate 10/10/2026: keep Justia fee on Ad Spend / Lead Cost through contract end · Dec 2026.
     */
    justiaBaseline: {
      asOf: "2026-09-18",
      window: "Justia Profile Stats · Mar–Aug 2026 · emails last 6 months · pulled 09/18/2026",
      contactFormula: "calls + emails allocated by call share",
      emailsLast6: 8,
      spendMonthly: 1500,
      contractThrough: "2026-12",
      spendSource: "referralSitesMonthly · $1,500/mo Referral Sites fee attributed to Justia through contract end Dec 2026",
      byMonth: {
        Mar: { calls: 5, websiteClicks: 1, emails: 2, contacts: 7, matchedClients: 0 },
        Apr: { calls: 1, websiteClicks: 5, emails: 0, contacts: 1, matchedClients: 0 },
        May: { calls: 5, websiteClicks: 2, emails: 2, contacts: 7, matchedClients: 0 },
        Jun: { calls: 4, websiteClicks: 3, emails: 2, contacts: 6, matchedClients: 0 },
        Jul: { calls: 4, websiteClicks: 4, emails: 2, contacts: 6, matchedClients: 0 },
        Aug: { calls: 0, websiteClicks: 2, emails: 0, contacts: 0, matchedClients: 0 }
      },
      last6: {
        calls: 19,
        websiteClicks: 17,
        emails: 8,
        contacts: 27,
        matchedClients: 0,
        spend: 9000,
        costPerContact: 333,
        costPerCall: 474,
        costPerWebsiteClick: 529
      },
      /* Contact_10-08 · no Lead Source=Justia tags · no Justia Lead-Source join file yet */
      matchedClients: 0,
      confirmedClients: 0
    },
    /**
     * Yelp Ads · Desktop screenshots 10/18/2026 6:19–6:21 PM · Ad Analytics Oct 1–17 CSV.
     * channelMonths.yelp contacts = Messages + round(Calls × 0.46); November uses Ads + Organic inbox when higher. Website/Directions stay in raw totals only.
     * Listing Reviews PDF 10/01/2026: 4.5 · 8 reviews. Last-30 ad clicks/impr from Ads performance panel.
     */
    yelpBaseline: {
      asOf: "2026-12-22",
      reviewsAsOf: "2026-12-16",
      ownerReviewsUiAsOf: "2026-12-22",
      messagesAsOf: "2026-12-22",
      spendAsOf: "2026-12-22",
      phoneTrackingAsOf: "2026-12-20",
      screenshotAsOf: "2026-12-22",
      adBudgetDaily: 100,
      adBudgetMonthlyMax: 3000,
      adBudgetAsOf: "2026-12-22",
      adCtaButton: "message",
      adCtaAsOf: "2026-12-22",
      window: "Yelp dashboard screenshots 12/22/2026: last 30 days 9.3k impr, 10 ad leads, 5 messages, 4 website, 1 call. Spend panel Dec 1–12/22 ~$1,047 · $16.11 CPC · $104.74 cost per lead. Ad Analytics CSV twin Dec 1–20 $965.88 · 60 clicks. Twelve-month platform 86 leads, calls 35% answered, 7s avg. CH-YELP hubspot-crm-exports-yelp-calls-2026-12-20: 13 Dec inbound, 0 with duration greater than 0. Live ad daily $100 from 12/22/2026.",
      phoneTracking: {
        listingDid: "719-530-7464",
        hubspotLabel: "CH-YELP",
        firmPublicLine: "719-888-7888",
        source: "hubspot-custom-report-yelp-call-log-2026-12-14.zip · inbound to listing DID · answered = call duration greater than 0 on To or From listing DID",
        inboundToListingDid: { May: 4, Jun: 1, Jul: 2, Oct: 6, Nov: 14, Dec: 13 },
        mycasePhoneMatchCalls: 7,
        hubspotCallsWithContact: 3,
        leadSourceImport: "Documents/Pav Law/HubSpot Data Upload/HubSpot-Lead-Source-Update-YELP-CH-YELP-12-08-2026.csv · 3 emails · CH-YELP phone match · test rows excluded"
      },
      answerRate: 0.46,
      answerRateNote: "Jun–Oct platform answeredCalls ÷ calls. Nov+ CH-YELP: dials = inbound to 719-530-7464. Answered = rows in hubspot-custom-report-yelp-call-log with listing DID on To or From and Call duration greater than 0.",
      hubspotYelpCallLogAsOf: "2026-12-20",
      contactFormula: "Through Oct: Messages + round(Calls × answerRate). November uses Ads + Organic inbox when higher. Dec* uses Yelp Ads platform leads when on file.",
      byMonth: {
        Jun: { messages: 2, calls: 2, website: 0, directions: 0, cta: 0, total: 4, answeredCalls: 1, contacts: 3 },
        Jul: { messages: 5, calls: 1, website: 2, directions: 1, cta: 0, total: 9, answeredCalls: 1, contacts: 5, hubspotInboundCalls: 2 },
        Aug: { messages: 8, calls: 4, website: 4, directions: 0, cta: 0, total: 16, answeredCalls: 2, contacts: 10 },
        Sep: { messages: 6, calls: 5, website: 6, directions: 0, cta: 0, total: 17, answeredCalls: 2, contacts: 8 },
        Oct: { messages: 5, calls: 4, website: 8, directions: 2, cta: 0, total: 19, answeredCalls: 2, contacts: 7, adsLeads: null, organicLeads: null, hubspotInboundCalls: 6 },
        Nov: { messages: 2, calls: 14, website: 3, directions: 1, cta: 0, total: 7, answeredCalls: 2, contacts: 7, contactsStrict: 2, contactsImplied: true, adsLeads: 5, organicLeads: 2, hubspotInboundCalls: 14, answerSource: "hubspot-custom-report-yelp-call-log-2026-12-14", contactsNote: "Nov CH-YELP 14 inbound · 2 with duration greater than 0 on listing From rows in HS zip" },
        Dec: { messages: 5, website: 4, calls: 1, contacts: 10, contactsFromPlatform: true, answeredCalls: 0, hubspotInboundCalls: 13, answerSource: "hubspot-crm-exports-yelp-calls-2026-12-20.csv", contactsNote: "Dec tile-month contacts 10 from Yelp Ads platform Dec leads screenshot 12/22. CH-YELP 13 inbound through 12/20 with 0 answered on HS duration export." }
      },
      impressions: 15400,
      impressionsFromAds: 15000,
      pageVisits: 228,
      pageVisitsFromAds: 163,
      last30: {
        impressions: 9300,
        impressionsFromAds: 8900,
        adClicks: null,
        pageVisits: 151,
        pageVisitsFromAds: 87,
        leads: 10,
        leadsFromAds: 10,
        leadsOrganic: 0,
        messages: 5,
        website: 4,
        calls: 1,
        directions: null,
        other: 0,
        source: "Yelp dashboard screenshots 12/22/2026 last 30 days panel"
      },
      platform12mo: {
        leadsTotal: 86,
        leadsFromAds: null,
        leadsOrganic: null,
        messages: null,
        calls: 17,
        callsAnsweredPct: 35,
        avgCallDurationSec: 7,
        websiteVisits: null,
        directions: null,
        source: "Yelp twelve-month leads breakdown screenshot 12/22/2026"
      },
      billingSpend: 1500,
      billingSpendWindow: "2026-10-01 to 2026-10-31",
      avgCpc: 13.04,
      avgCpl: null,
      novBillingSpend: 4851.83,
      novBillingSpendWindow: "2026-11-01 to 2026-11-30",
      novAvgCpc: 26.51,
      decBillingSpend: 1047.41,
      decBillingSpendWindow: "2026-12-01 to 2026-12-22",
      decAvgCpc: 16.11,
      decAvgCpl: 104.74,
      decAdAnalyticsTwin: {
        window: "2026-12-01 to 2026-12-20",
        spend: 965.88,
        clicks: 60,
        avgCpc: 16.10,
        note: "Yelp Ad Analytics for Nov 21, 2026 - Dec 20, 2026.csv downloaded 12/22/2026"
      },
      octAdAnalytics: {
        window: "2026-10-01 to 2026-10-31",
        impressions: 14444,
        clicks: 115,
        avgCpc: 13.04,
        spend: 1500,
        note: "Yelp Ad Analytics Oct 1–31 downloaded 11/19/2026"
      },
      novAdAnalytics: {
        window: "2026-11-01 to 2026-11-30",
        impressions: 15077,
        clicks: 183,
        avgCpc: 26.51,
        spend: 4851.83,
        note: "Yelp Ad Analytics Nov 2026 full calendar month from Yelp Ad Analytics for Jan 1, 2026 - Dec 20, 2026 (1).csv downloaded 12/21/2026"
      },
      decAdAnalytics: {
        window: "2026-12-01 to 2026-12-20",
        impressions: 5350,
        clicks: 60,
        avgCpc: 16.10,
        spend: 965.88,
        avgCpl: null,
        note: "Yelp Ad Analytics for Jan 1, 2026 - Dec 20, 2026.csv downloaded 12/21/2026"
      },
      sepAdAnalytics: {
        window: "2026-09-01 to 2026-09-30",
        impressions: 8765,
        clicks: 75,
        avgCpc: 7.63,
        spend: 572.23
      },
      /* Calendar-month Ad Analytics for Click to call and CTR tracks, not the Search gauge. */
      adClicksByMonth: {
        Jul: 8,
        Aug: 38,
        Sep: 75,
        Oct: 115,
        Nov: 183,
        Dec: 65
      },
      adImpressionsByMonth: {
        Jul: 1001,
        Aug: 2359,
        Sep: 8765,
        Oct: 14444,
        Nov: 15077,
        Dec: 5350
      },
      sepBillingSpend: 572.23,
      sepBillingSpendWindow: "2026-09-01 to 2026-09-30",
      augBillingSpend: 124.97,
      julBillingSpend: 29,
      messages: 5,
      messageCategories: [],
      messageRecencyDays: [],
      visiblyReplied: null,
      responseStatusNotVisible: null,
      calls: 4,
      websiteVisits: 8,
      directions: 2,
      leads: 10,
      leadsFromAds: 10,
      leadsOrganic: 0,
      juneLeads: 3,
      julyLeads: 5,
      augustLeads: 10,
      septemberLeads: 8,
      octoberLeads: 7,
      novemberLeads: 7,
      todayLeads: null,
      /**
       * Yelp lead → MyCase matches · contracted fee = Case_balance Total · trust in = Trust summary Credit.
       * Aggregates only. 5 Contact matches · 3 signed clients across 4 open cases · 1 Potential Case $0 · billing contact rolls into homicide/assault matters.
       */
      caseValue: {
        asOf: "2026-12-22",
        source: "Historic Jul–Sep Yelp Lead Source match cohort through Contact_12-03 practice table. Contact_12-22-2026: five Lead Source Yelp rows, three signed clients with fee. ledger_account_activity_report (39) Trust Credits on Carlos D Brown Jr, William Omar Alfaro, and Shiryl Temple billing rows still $14,720 through 12/21. No new Yelp-tagged Dec signing. See dec2026ChannelCross.",
        dec2026ChannelCross: {
          asOf: "2026-12-15",
          decClientCreates: 10,
          decClientTrustPositive: 9,
          decLeadSourceBlank: 10,
          decYelpLeadSourceCreates: 0,
          decYelpNewSignedWithFee: 0,
          lsaInboxDecPhoneMatchClients: 3,
          lsaInboxDecPhoneMatchTrustPositive: 2,
          searchPhoneMatchDec: null,
          note: "Contact_12-14-2026 Client creates in Dec. Lead Source column blank on all ten. Trust balance above zero treated as client signal. LSA match on leads-inbox (42) Customer phone last ten digits. No Caller numbers in Call details for Search join."
        },
        matchedContacts: 7,
        confirmedClients: 5,
        trustClients: 3,
        signedWithFee: 3,
        potentialNoFee: 4,
        contractedTotal: 43500,
        contractedMean: 14500,
        trustCreditTotal: 14720,
        spendForSigned: 726.20,
        costPerSigned: 242,
        byMonth: {
          Jul: { signed: 2, contractedTotal: 8500, trustCredits: 3645 },
          Aug: { signed: 1, contractedTotal: 35000, trustCredits: 11075 },
          Sep: { signed: 0, contractedTotal: 0, trustCredits: 0, potential: 1 },
          Oct: { signed: 0, contractedTotal: 0, trustCredits: 0 },
          Nov: { signed: 0, contractedTotal: 0, trustCredits: 0 }
        },
        /**
         * Yelp Lead Source=Yelp matches on Contact_12-03-2026 · Guide practice buckets · Case Type mix · aggregates only.
         */
        byPracticeArea: [
          {
            area: "Other Criminal",
            clients: 2,
            contracted: 35000,
            trust: 11075,
            caseTypes: [{ type: "Homicide", n: 2 }]
          },
          {
            area: "Assault / Menacing",
            clients: 1,
            contracted: 8500,
            trust: 3145,
            caseTypes: [{ type: "Menacing", n: 1 }]
          },
          {
            area: "Traffic",
            clients: 1,
            contracted: 0,
            trust: 500,
            caseTypes: [{ type: "Violation of DL Restriction", n: 1 }]
          },
          {
            area: "Potential Case",
            clients: 1,
            contracted: 0,
            trust: 0,
            caseTypes: [{ type: "Unspecified", n: 1 }]
          }
        ],
        byPracticeAreaAsOf: "2026-12-20"
      },
      reviews: 19,
      reviewsTotal: 19,
      reviewsRecommended: 12,
      reviewsHidden: 7,
      reviewsJune: 3,
      reviewsJuly: 1,
      reviewsAugust: 2,
      reviewsSeptember: 1,
      reviewsOctober: 0,
      reviewsNovember: 4,
      reviewsDecember: 5,
      reviewsPrior: 3,
      rating: "4.8",
      /**
       * Insurance glovebox postcard soft matches to new Yelp reviews · aggregates only.
       * Match log Documents/Pav Law/HubSpot Data Upload/HubSpot-Insurance-Postcard-Success-MATCH-LOG-12-03-2026-1621.csv
       * Campaign UTM insurance-glovebox-2026. Nov 2026 only on file.
       */
      insuranceMailerReviewMatches: {
        asOf: "2026-12-03",
        campaign: "insurance-glovebox-2026",
        matchMethod: "soft-mailer-geo",
        byMonth: {
          Jun: 0,
          Jul: 0,
          Aug: 0,
          Sep: 0,
          Oct: 0,
          Nov: 3
        },
        novReviewLabels: [
          "11/05/2026 Southwest Denver dismissal",
          "11/18/2026 Westminster Spanish",
          "11/21/2026 Colorado Springs parent"
        ]
      }
    },
    /** HubSpot forms fee — $1,095/mo starting Jun 2026 (not charged Jan–May). Kate 10/23/2026. */
    websiteHubspotMonthlyFromJun: 1095,
    /** Trust Return Website Organic spend — blank on Trust Return table. Kate 12/05/2026 removed $27,000 website build fee from Spend. */
    websiteOrganicSpendTrustReturn: 0,
    /** GA4 website traffic for ntguilt.com from latest on-file Engagement overview export. */
    ga4Ntguilt: {
      views: 733,
      asOf: "2026-10-01",
      window: "01/01/2026 through 10/01/2026",
      source: "Downloads/Engagement_overview (5).csv, Pav Law - GA4, Page title NTGUILT Views 733"
    },
    /**
     * GA4 upper-funnel website traffic for pav.law and ntguilt.com combined on Pav Law - GA4.
     * Post-hack clean monthly views (pro-rated from GA4 weekly Views W18-W39) and month-end 30-day active users.
     * Source: Downloads/Engagement_overview (6).csv through 12/03/2026. Views = weekly Views summed by month of week midpoint, Nth week 0013 hack spike excluded. Users = 30-day active users on the last calendar day of the month.
     * US-scrubbed YTD baseline: website-data.html + WEBSITE-DATA-BASELINE.md (12/03/2026 Engagement (6) stack). Replace this block when monthly US channel pulls land.
     */
    gaWebsiteFunnel: {
      asOf: "2026-12-03",
      source: "Downloads/Engagement_overview (6).csv, Pav Law - GA4, 01/01/2026 through 12/03/2026. Unscrubbed property total vs website-data US baseline.",
      byMonth: {
        May: { views: 5133, users: 2854, pavLawViews: null, ntguiltViews: null, pavLawUsers: null, ntguiltUsers: null },
        Jun: { views: 4116, users: 2397, pavLawViews: null, ntguiltViews: null, pavLawUsers: null, ntguiltUsers: null },
        Jul: { views: 2873, users: 1957, pavLawViews: null, ntguiltViews: null, pavLawUsers: null, ntguiltUsers: null },
        Aug: { views: 1860, users: 1014, pavLawViews: null, ntguiltViews: null, pavLawUsers: null, ntguiltUsers: null },
        Sep: { views: 2419, users: 1689, pavLawViews: null, ntguiltViews: null, pavLawUsers: null, ntguiltUsers: null },
        Oct: { views: 2608, users: 2071, pavLawViews: null, ntguiltViews: null, pavLawUsers: null, ntguiltUsers: null },
        Nov: { views: 4285, users: 2522, pavLawViews: null, ntguiltViews: null, pavLawUsers: null, ntguiltUsers: null }
      }
    },
    /** US-scrubbed GA4 YTD through 12/03/2026 · mirrors website-traffic-data.js for Data Analysis Website section. */
    websiteTrafficBaseline: {
      asOf: "2026-12-03",
      property: "Pav Law - GA4",
      window: "01/01/2026 through 12/03/2026",
      usActiveUsers: 25144,
      sessionsUsEstimated: 9111,
      viewsUsEstimated: 23041,
      formSubmitUsEstimated: 30,
      formStartUsEstimated: 38,
      phoneClickUsEstimated: 79,
      channelsUsEstimated: {
        Direct: 4616,
        "Organic Search": 2269,
        "Paid Search": 2117,
        Other: 109
      },
      usShareCountryIdentified: 0.4327,
      channelsScrubbedGlobal: {
        Direct: 10668,
        "Organic Search": 5244,
        "Paid Search": 4892,
        "Organic Social": 130,
        Unassigned: 80,
        "Paid Other": 24,
        "Organic Video": 8,
        "Organic Shopping": 7,
        "AI Assistant": 3
      },
      source: "website-traffic-data.js scrub stack 12/03/2026 · WEBSITE-DATA-BASELINE.md"
    },
    /** Guide Digital Ads Maintenance Retainer — contractor management for Search/LSA/Microsoft. */
    digitalMgmtMonthly: 3000,
    /** Referral Sites listings — $1,500/mo. */
    referralSitesMonthly: 1500,
    /**
     * FindLaw + LawInfo paid package · Order Q-10772187 signed 01/30/2026.
     * Monthly $924.38 · Premium Profile El Paso + TopSpots + LawInfo mirrors.
     * Lead-Source real leads exclude Kate Apr Estate Planning test row.
     */
    findlawPackage: {
      asOf: "2026-12-03",
      orderId: "Q-10772187",
      monthly: 924.38,
      source: "Order Q-10772187, FindLaw INSIGHT Contacts 11/19/2026 (Nov 2025 through Nov 19, 2026), Contact_12-03-2026 Trust join",
      leadsReal: 36,
      uniqueContacts: 27,
      callsTotal: 29,
      emailsTotal: 7,
      matchedContacts: 2,
      confirmedClients: 1,
      trustClients: 1,
      trustSum: 4700,
      leadsByMonth: { Feb: 2, Mar: 0, Apr: 1, May: 1, Jun: 2, Jul: 9, Aug: 10, Sep: 4, Oct: 1, Nov: 6 },
      callsByMonth: { Feb: 1, Mar: 0, Apr: 0, May: 1, Jun: 2, Jul: 9, Aug: 9, Sep: 3, Oct: 1, Nov: 3 },
      emailsByMonth: { Feb: 1, Mar: 0, Apr: 1, May: 0, Jun: 0, Jul: 0, Aug: 1, Sep: 1, Oct: 0, Nov: 3 },
      matchedByCreatedMonth: { May: 1, Jul: 1 },
      trustByMonth: { Jul: 1 },
      matchedOutsideWindow: 0,
      impressions: 6543,
      engagements: 183,
      impressionsWindow: "11/01/2025 through 10/31/2026",
      impressionsSource: "Downloads/dashboard_insight_performance_analytics.pdf 11/19/2026",
      clicks: 26,
      clicksWindow: "10/01/2025 through 09/30/2026",
      clicksSource: "Downloads/DirectoryProfiles_2025Oct01_2026Sep30.xlsx 21 + DirectoryAds_2025Oct01_2026Sep30.xlsx 5"
    },
    /**
     * Contact Lead Source field tags from Contact_11-10-2026 joined to Contact_11-19-2026(1) Trust balance.
     * Ignore Contact group.
     */
    contactLeadSource: {
      asOf: "2026-12-22",
      source:
        "Contact_12-22-2026.csv Lead Source column on Client rows. Blacklist excluded. Field still sparse: 4 tagged of 584 Clients.",
      yelp: { matched: 3, trustClients: 2, byCreatedMonth: {} },
      findlaw: { matched: 1, trustClients: 0, byCreatedMonth: {}, matchedOutsideWindow: 0 },
      justia: { matched: 0, trustClients: 0, byCreatedMonth: {} },
      lsa: {
        matched: 0,
        byCreatedMonth: {},
        note: "No Contact Lead Source = LSA tags. Use Leads_referral_12-13 phone join or lsaMatchedCases for LSA volume."
      },
      ppc: { matched: 0, byCreatedMonth: {} },
      clientReferral: { matched: 0, byCreatedMonth: {} },
      professionalReferral: { matched: 0, byCreatedMonth: {} }
    },
    /**
     * Confirmed clients from channel joins. Trust balance above 0 is the confirmed client signal.
     */
    leadSourceConfirmed: {
      asOf: "2026-12-22",
      definition: "Same contact as the lead source. Trust balance above 0 is a confirmed client. Ignore Contact group.",
      lsa: {
        confirmed: 53,
        matched: 100,
        withMoney: 27,
        trustSum: 173050,
        source:
          "LSA volume on channelMonths. Matched trust: lsaMatchedCases as of 12/22/2026 with Dec* inbox (43) phone join. Re-run node scripts/compute-lsa-matched-cases.mjs on newer inbox + Contact."
      },
      ppc: {
        confirmed: 16,
        withMoney: 5,
        trustSum: 36568,
        source:
          "Paid capture YTD 2026 from compute-google-ads-breakdown.mjs on Contact_12-22-2026, Leads_referral_12-13-2026, Call details (35–47), Case_balance_summary_12-20-2026."
      },
      yelp: {
        confirmed: 3,
        trustClients: 2,
        withMoney: 2,
        trustSum: 3645,
        source: "Contact_12-22-2026 Lead Source=Yelp, 2 Trust clients totaling $3,645 on file."
      },
      justia: { confirmed: 0, trustClients: 0, withMoney: 0, source: "Contact_11-10 Lead Source=Justia: 0 tags" },
      findlaw: { confirmed: 2, trustClients: 1, withMoney: 1, trustSum: 4700, source: "FindLaw INSIGHT 11/19/2026 joined to Contact_12-05: 2 MyCase matches, 1 Trust client ($4,700)" },
      website: {
        confirmed: 7,
        trustClients: 7,
        withMoney: 0,
        trustSum: 12000,
        primaryIntakeTrustClients: 1,
        primaryIntakeTrustSum: 5000,
        ntguiltFormTrustClients: 6,
        ntguiltFormTrustSum: 7000,
        source:
          "HubSpot form submits 11/19/2026 joined to Contact_11-19-2026(1): Primary Intake 1 Trust client ($5,000), NTGUILT Auto Inquiry 6 Trust clients ($7,000), blacklist excluded"
      }
    },
    /**
     * HubSpot Lead Source on Guide uses paid capture and remainder relabel indicators, not raw CRM Google Ads tag totals.
     * Confirmed = Trust balance > 0 on Contact match. Blacklist excluded. Aggregates only.
     */
    referralSourceContacts: {
      asOf: "2026-12-22",
      window: "2026",
      hubspotContacts: 1377,
      source:
        "Trust join Contact_12-22-2026 and Case_balance_summary_12-20-2026. Capture signals Leads_referral_12-13-2026 plus Call details (35–47). Recompute 12/22/2026: scripts/compute-google-ads-breakdown.mjs. HubSpot CRM export 12/22/2026: 528 of 1,377 contacts have Lead Source. Match pack HubSpot-Lead-Source-MATCH-NOTES-12-22-2026-0255.md in HubSpot Data Upload. MyCase Lead Source on Contact export: 4 tagged Clients.",
      googleAds: {
        contacts: 327,
        withMoney: 5,
        trustClients: 16,
        trustSum: 36568,
        feeSum: 12010,
        leadVolume: 282,
        leadsVolumeNote:
          "May through Dec* MTD: Call details Search phones plus HubSpot form submits on channelMonths / casesLeadsSpend.websiteLeads. Not CRM contact pool.",
        displayName: "Search"
      },
      searchPpc: {
        asOf: "2026-12-22",
        displayName: "Search",
        source:
          "Contact_12-22-2026, Leads_referral_12-13-2026, Call details (35–47), HubSpot forms through 11/19, PPC-Lead-Source-all-phones-10-08-2026, Case_balance_summary_12-20-2026. Recompute: scripts/compute-google-ads-breakdown.mjs.",
        definition:
          "Paid capture only: Search calls, paid or NTGUILT forms, Leads Google PPC, PPC phone pack. Not Advertisement referral phone match.",
        trustClients: 20,
        trustSum: 68568,
        feeSum: 12010,
        withFeeN: 5,
        ytd2026TrustClients: 16,
        ytd2026TrustSum: 36568,
        ytd2026FeeSum: 12010,
        ytd2026WithFeeN: 5,
        mayNov2026TrustClients: 14,
        mayNov2026TrustSum: 33818,
        mayNov2026FeeSum: 12010,
        mayNov2026WithFeeN: 5
      },
      searchPpcPaidCaptureOnly: {
        asOf: "2026-12-22",
        definition: "Search calls, paid or NTGUILT forms, Leads Google PPC, PPC phone pack. No Advertisement phone join.",
        trustClients: 20,
        trustSum: 68568,
        feeSum: 12010,
        withFeeN: 5,
        ytd2026TrustClients: 16,
        ytd2026TrustSum: 36568,
        ytd2026FeeSum: 12010,
        ytd2026WithFeeN: 5,
        mayNov2026TrustClients: 14,
        mayNov2026TrustSum: 33818,
        mayNov2026FeeSum: 12010,
        mayNov2026WithFeeN: 5
      },
      leadsAdvertisementNotInBucket: {
        asOf: "2026-12-05",
        note:
          "Audit cohort frozen from Leads_referral_12-05 compute. Leads_referral_12-13-2026 export has zero Advertisement rows; live script returns 0. Not lead source. Remainder relabel CSVs in HubSpot Data Upload.",
        trustClients: 125,
        trustSum: 558620,
        feeSum: 264095,
        withFeeN: 46,
        ytd2026TrustClients: 65,
        ytd2026TrustSum: 215315,
        ytd2026FeeSum: 136550,
        ytd2026WithFeeN: 23,
        mayNov2026TrustClients: 51,
        mayNov2026TrustSum: 167295,
        mayNov2026FeeSum: 108550,
        mayNov2026WithFeeN: 19,
        leadsExport: {
          advertisementRows: 348,
          advertisementWithConversion: 175,
          advertisementPhones: 330,
          liveExportNote: "Leads_referral_12-13-2026 has no Advertisement bucket on file."
        }
      },
      organicMyCase: {
        asOf: "2026-12-22",
        contacts: 16,
        trustClients: 5,
        trustSum: 12000,
        source:
          "Leads_referral_12-13-2026.csv Referral source = Organic, phone join to Contact_12-22-2026 Trust balance. Aggregates only."
      },
      lsa: { contacts: 112, withMoney: 47, trustClients: 47, trustSum: 179375 },
      clientReferral: { contacts: 17, withMoney: 6, trustClients: 6, trustSum: 22880 },
      professionalReferral: { contacts: 7, withMoney: 1, trustClients: 1, trustSum: 2000 },
      websiteForm: { contacts: 4, withMoney: 0, trustClients: 0, trustSum: 0 },
      findlaw: { contacts: 11, withMoney: 1, trustClients: 1, trustSum: 4700 },
      yelp: { contacts: 3, withMoney: 2, trustClients: 2, trustSum: 3645 },
      advertisementCohortRelabel: {
        asOf: "2026-12-04",
        source:
          "Leads-Advertisement-Only-Signed-12-03-2026-2145.csv plus HubSpot-Lead-Source-UPDATE-REMAINDER-ORGANIC-LSA-PPC-12-04-2026-0012.csv soft indicators",
        note: "Remainder relabel file 0012 on disk. Organic cap 32 aligned to GA4 organic session share. Yelp 11 where Yelp beat Search on tile months. Mix 77 Google Ads, 32 Organic, 11 Yelp on file pending CRM import.",
        organic: { trustClients: 32, trustSum: 177180 },
        googleAdsPending: {
          trustClients: 77,
          trustSum: 334395,
          feeSum: 116445,
          withFeeN: 18,
          feeAsOf: "2026-12-05",
          feeNote:
            "Remainder 0012 Google Ads emails × Contact_12-05 Trust + Case_balance_summary_12-05 Billing Contact Total, else Pre-Trial Flat Fee. Aggregates only."
        },
        yelpPending: { trustClients: 11, trustSum: 32700 }
      },
      /* Trust > 0, Created 2026, email or phone match to HubSpot; coverage % until relabel wave posts to CRM */
      active2026Clients: {
        withLeadSource: 130,
        inHubSpot: 185,
        pct: 70.3,
        myCaseTrust2026: 242,
        myCaseTrust2026Sum: 892291,
        definition:
          "Active client = Trust balance > 0, Created 2026, blacklist excluded · Contact_12-22-2026. HubSpot match email on hubspot-crm-exports-all-contacts-2026-12-22.csv Lead Source column."
      }
    },
    referralTags2026: {
      asOf: "2026-12-22",
      window: "2026",
      source: "Leads_referral_12-13-2026 phone join to Contact_12-22-2026 Client creates in 2026 with Trust. Aggregates only.",
      lsa: { contacts: 112, withMoney: 47, trustClients: 37, trustSum: 133875 },
      clientReferral: { contacts: 17, withMoney: 6, trustClients: 6, trustSum: 22880 },
      professionalReferral: { contacts: 7, withMoney: 1, trustClients: 1, trustSum: 2000 },
      organic: { contacts: 16, withMoney: 5, trustClients: 5, trustSum: 12000 },
      googlePpc: { contacts: 11, withMoney: 3, trustClients: 3, trustSum: 22000 }
    },
    /** Consulting allocation estimates for channel CPL (not full retainer). */
    consultingLsaMonthly: 1000,
    consultingAdsMonthly: 2000,
    /* NEW-A primary chart = full calendar year 2025 incoming Trust Credits on Date in month, ledger (35). */
    cashCollected: [
      { month: "Jan", credit: 60530, newCases: 23 },
      { month: "Feb", credit: 52150, newCases: 16 },
      { month: "Mar", credit: 60550, newCases: 12 },
      { month: "Apr", credit: 85700, newCases: 31 },
      { month: "May", credit: 100780, newCases: 24 },
      { month: "Jun", credit: 102400, newCases: 15 },
      { month: "Jul", credit: 107712, newCases: 10 },
      { month: "Aug", credit: 66689, newCases: 11 },
      { month: "Sep", credit: 65315, newCases: 9 },
      { month: "Oct", credit: 95435, newCases: 13 },
      { month: "Nov", credit: 36775, newCases: 5 },
      { month: "Dec", credit: 61300, newCases: 9 }
    ],
    /* 2026 YTD incoming — ledger (39) Credit on Date in month excluding (Refunded) and (Rejected). Oct* adds cashier's check and cash. */
    cashCollected2026Ytd: [
      { month: "Jan", credit: 55925, newCases: 12, creditNewClients: 16250, creditCollections: 39675 },
      { month: "Feb", credit: 71950, newCases: 14, creditNewClients: 38800, creditCollections: 33150 },
      { month: "Mar", credit: 80000, newCases: 17, creditNewClients: 47000, creditCollections: 33000 },
      { month: "Apr", credit: 65525, newCases: 15, creditNewClients: 28700, creditCollections: 36825 },
      { month: "May", credit: 89883, newCases: 22, creditNewClients: 49007, creditCollections: 40876 },
      { month: "Jun", credit: 101985, newCases: 36, creditNewClients: 46800, creditCollections: 55185 },
      { month: "Jul", credit: 110850, newCases: 35, creditNewClients: 61250, creditCollections: 49600 },
      { month: "Aug", credit: 103545, newCases: 20, creditNewClients: 49000, creditCollections: 54545 },
      { month: "Sep", credit: 109485, newCases: 16, creditNewClients: 37000, creditCollections: 72485 },
      {
        month: "Oct",
        credit: 120470,
        ledgerCredit: 104970,
        cashiersCheck: 15000,
        cash: 500,
        newCases: 22,
        creditNewClients: 39356,
        creditCollections: 81114,
        revenueSplitNote: "New vs collections from ledger (39) Case Link open-date join on merged case_list_report exports. Oct split scaled to $120,470 tile credit so cashier's check and cash sit in collections."
      },
      { month: "Nov", credit: 92343, newCases: 22, creditNewClients: 40500, creditCollections: 51843 },
      {
        month: "Dec*",
        credit: 115655,
        monthCollected: 115655,
        monthCollectedAsOf: "2026-12-21",
        monthCollectedSource: "ledger_account_activity_report (39).csv Dec 1–21/2026 incoming Trust Credits: Credit on Date in Dec excluding Payment Method (Refunded) and (Rejected), last incoming 12/21/2026",
        newCases: 18,
        daysElapsed: 21,
        creditNewClients: 53880,
        creditCollections: 61775,
        revenueSplitAsOf: "2026-12-21",
        revenueSplitNote: "ledger (39) Dec incoming $115,655 on Date in Dec through 12/21, excludes (Refunded)/(Rejected). New vs collections from Case Link open date on merged case_list_report Downloads exports. W1 $32,525 · W2 $51,780 · W3 $31,350 incremental. Pace day 21 of 31. Contact_12-22-2026 eighteen Dec Client creates. Aggregates only.",
        creditByPracticeAsOf: "2026-12-03",
        creditByPracticeNote:
          "ledger (31) Dec 1–3 Trust Credits joined to case_list_report (16) and Contact_12-03 Case Type / practice tags. Guide practice buckets. Aggregates only.",
        creditByPractice: [
          { area: "Other Criminal", credit: 4500 },
          { area: "Domestic Violence / DV", credit: 2425 },
          { area: "Assault / Menacing", credit: 2000 },
          { area: "DUI / DWAI", credit: 1500 },
          { area: "Theft / Property", credit: 250 }
        ]
      }
    ],
    cashCollectedTotals: {
      total2025: 895336,
      total2026ToDate: 1117616,
      allCredits: 1993652,
      contractedMean: 5661,
      yearLabel: "2025",
      partialMonthKey: "Dec",
      partialDaysElapsed: 21,
      partialDaysInMonth: 31,
      paceHolidayDaysOff: 3,
      paceHolidayDays: [24, 25, 26],
      cashGoalMonthly: 130000,
      revenueGaugeGoal: 100000,
      revenueGaugeStretch: 120000,
      revenueGaugeGoalDecember: 130000,
      revenueGaugeStretchDecember: 156000,
      rangeNote: "All month revenue = incoming Trust Credits on Date in calendar month from ledger (39), excluding Payment Method (Refunded) and (Rejected). Nov $92,343 through 11/30. Dec* $115,655 through 12/21. Oct* $120,470 includes $15,000 cashier's check and $500 cash on ledger net $104,970. 2026 YTD incoming $1,117,616. Dec Contact_12-20-2026 eighteen Client creates. Trust open balance $1,992,202 from Trust_account_summary_12-20-2026",
      asOf: "2026-12-21"
    },
    /**
     * Sales Funnel money stages after Signed cases · Kate 10/10/2026.
     * Cohort = Contact group Client by Created month. Aggregates only.
     * trustOpen = Contact Trust balance > 0 · Contact_11-19.
     * Contracted = Case_balance Total > 0 on Billing Contact join · 11/19.
     */
    salesFunnelCaseEconomics: {
      asOf: "2026-12-22",
      source:
        "May–Nov signed slices: marketing join pack from Contact_12-03 through 12/03/2026. Dec* signedByChannel draft from Contact_12-22-2026 + Leads_referral_12-13-2026 phone join via compute-sales-funnel-case-economics.mjs. Full May–Nov re-run pending same script against complete join pack. Aggregates only.",
      dataPulls: [
        "Contact_12-22-2026.csv · Client Created May–Dec*",
        "Leads_referral_12-13-2026.csv · phone Referral source",
        "leads-inbox (43).csv · LSA inbox",
        "Call details (47).csv · Search phones",
        "hubspot-custom-report-call-back-list-2026-12-21.zip · Search paid forms",
        "FindLaw INSIGHT · directory",
        "Case_balance_summary_12-20-2026.csv · contracted stages on next fee join pass",
        "compute-sales-funnel-case-economics.mjs · draft Dec* channel buckets"
      ],
      mycaseLeadSourceBlankNote:
        "On Contact_12-22-2026, Lead Source on Client rows is still sparse. May–Nov economics use the 12/3 marketing join. Dec* uses Leads_referral phone join until full re-run lands.",
      byMonth: {
        May: {
          contracted: 20,
          trustOpen: 20,
          paidClosed: null,
          signedByChannel: { Search: 6, LSA: 7, Referral: 1, Other: 8 },
          contractedByChannel: { Search: 6, LSA: 6, Referral: 1, Other: 7 },
          trustOpenByChannel: { Search: 6, LSA: 7, Referral: 1, Other: 6 }
        },
        Jun: {
          contracted: 33,
          trustOpen: 27,
          paidClosed: null,
          signedByChannel: { Search: 11, LSA: 15, Referral: 1, Other: 9 },
          contractedByChannel: { Search: 11, LSA: 15, Referral: 1, Other: 6 },
          trustOpenByChannel: { Search: 9, LSA: 13, Referral: 1, Other: 4 }
        },
        Jul: {
          contracted: 33,
          trustOpen: 29,
          paidClosed: null,
          signedByChannel: { Search: 11, LSA: 9, Websites: 2, Yelp: 2, Other: 11 },
          contractedByChannel: { Search: 10, LSA: 9, Websites: 2, Yelp: 1, Other: 11 },
          trustOpenByChannel: { Search: 10, LSA: 8, Websites: 2, Yelp: 2, Other: 7 }
        },
        Aug: {
          contracted: 18,
          trustOpen: 17,
          paidClosed: null,
          signedByChannel: { Search: 6, LSA: 5, Yelp: 1, Referral: 1, Other: 7 },
          contractedByChannel: { Search: 4, LSA: 5, Yelp: 1, Referral: 1, Other: 7 },
          trustOpenByChannel: { Search: 5, LSA: 5, Referral: 1, Other: 6 }
        },
        Sep: {
          contracted: 14,
          trustOpen: 16,
          paidClosed: null,
          signedByChannel: { Search: 7, LSA: 4, Referral: 1, Other: 4 },
          contractedByChannel: { Search: 5, LSA: 4, Referral: 1, Other: 4 },
          trustOpenByChannel: { Search: 7, LSA: 4, Referral: 1, Other: 4 }
        },
        Oct: {
          contracted: 20,
          trustOpen: 15,
          paidClosed: null,
          signedByChannel: { Search: 2, LSA: 6, Websites: 1, Other: 13 },
          contractedByChannel: { Search: 2, LSA: 6, Websites: 1, Other: 11 },
          trustOpenByChannel: { Search: 2, LSA: 6, Websites: 1, Other: 6 }
        },
        Nov: {
          contracted: 13,
          trustOpen: 15,
          paidClosed: null,
          signedByChannel: { LSA: 5, Websites: 5, Other: 10 },
          contractedByChannel: { LSA: 4, Websites: 5, Other: 4 },
          trustOpenByChannel: { LSA: 4, Websites: 5, Other: 6 }
        },
        Dec: {
          contracted: null,
          trustOpen: 15,
          paidClosed: null,
          signedByChannel: { Other: 14, Referral: 1, Websites: 2, Yelp: 1, LSA: 2 },
          contractedByChannel: null,
          trustOpenByChannel: null
        }
      }
    },
    /* Incoming Trust Credits by calendar week incremental, ledger (39), same Refunded/Rejected exclude. Oct W4 includes off-ledger cashier and cash. */
    cashCreditsByWeek: {
      Jun: { W1: 27400, W2: 19650, W3: 30375, W4: 24560 },
      Jul: { W1: 17850, W2: 21600, W3: 34425, W4: 36975 },
      Aug: { W1: 15070, W2: 31825, W3: 8800, W4: 47850 },
      Sep: { W1: 28565, W2: 26400, W3: 27000, W4: 27520 },
      Oct: { W1: 24200, W2: 17000, W3: 31600, W4: 47670 },
      Nov: { W1: 14775, W2: 36368, W3: 28700, W4: 12500 },
      Dec: { W1: 32525, W2: 51780, W3: 31350 }
    },
    /* NEW-C / NEW-D — LSA efficiency · inbox lead volume · billed leads + spend from Billing activity (1) Aug–Oct */
    lsaEfficiency: [
      { month: "May", leads: 72, charged: 27, notCharged: 45, lsaSpend: 11006 },
      { month: "Jun", leads: 83, charged: 39, notCharged: 44, lsaSpend: 13206 },
      { month: "Jul", leads: 132, charged: 52, notCharged: 79, lsaSpend: 14556 },
      { month: "Aug", leads: 61, charged: 27, notCharged: 34, lsaSpend: 8516.70 },
      { month: "Sep", leads: 44, charged: 20, notCharged: 24, lsaSpend: 5432.71 },
      { month: "Oct*", leads: 64, charged: 19, notCharged: 45, lsaSpend: 4319.02 },
      { month: "Nov*", leads: 93, charged: 38, notCharged: 54, lsaSpend: 9381.23 },
      { month: "Dec*", leads: 41, charged: 20, notCharged: 21, lsaSpend: 4861.89, missedPrefix: 3 }
    ],
    lsaChargeRateOverall: { charged: 217, leads: 542, pct: 40.0 },
    /* LSA inbox phones and names matched to Contact_11-19-2026 and Case_balance_summary_11-27-2026. Kate 10/08: Trust = client signal. No person fields. */
    lsaMatchedCases: {
      asOf: "2026-12-22",
      matched: 107,
      clients: 60,
      trustClients: 58,
      trustSum: 183050,
      withFee: 27,
      withoutFee: 73,
      feeSum: 141000,
      avgFee: 5222,
      months: [
        { month: "Mar", leads: 30, matches: 5, clients: 1, trustN: 1, trustSum: 2500, withFee: 0, feeSum: 0, spend: 920.90 },
        { month: "Apr", leads: 63, matches: 7, clients: 5, trustN: 5, trustSum: 17600, withFee: 0, feeSum: 0, spend: 3448.51 },
        { month: "May", leads: 72, matches: 8, clients: 4, trustN: 4, trustSum: 11000, withFee: 2, feeSum: 6000, spend: 11005.75 },
        { month: "Jun", leads: 83, matches: 18, clients: 9, trustN: 9, trustSum: 32950, withFee: 10, feeSum: 61500, spend: 13206.13 },
        { month: "Jul", leads: 132, matches: 20, clients: 12, trustN: 12, trustSum: 36500, withFee: 2, feeSum: 11500, spend: 14555.67 },
        { month: "Aug", leads: 61, matches: 11, clients: 8, trustN: 8, trustSum: 29500, withFee: 2, feeSum: 10500, spend: 8516.70 },
        { month: "Sep", leads: 44, matches: 10, clients: 5, trustN: 5, trustSum: 18000, withFee: 5, feeSum: 24500, spend: 5432.71 },
        { month: "Oct", leads: 64, matches: 12, clients: 4, trustN: 4, trustSum: 6500, withFee: 1, feeSum: 3000, spend: 4319.02 },
        { month: "Nov*", leads: 93, matches: 11, clients: 6, trustN: 6, trustSum: 20000, withFee: 5, feeSum: 24000, spend: 9381.23 },
        { month: "Dec*", leads: 40, matches: 7, clients: 7, trustN: 5, trustSum: 10000, withFee: 0, feeSum: 0, spend: 4861.89 }
      ],
      fees: [
        { month: "May", fee: 1500 },
        { month: "May", fee: 4500 },
        { month: "Jun", fee: 1500 },
        { month: "Jun", fee: 4500 },
        { month: "Jun", fee: 4500 },
        { month: "Jun", fee: 6000 },
        { month: "Jun", fee: 6000 },
        { month: "Jun", fee: 6000 },
        { month: "Jun", fee: 7000 },
        { month: "Jun", fee: 8000 },
        { month: "Jun", fee: 9000 },
        { month: "Jun", fee: 9000 },
        { month: "Jul", fee: 5500 },
        { month: "Jul", fee: 6000 },
        { month: "Aug", fee: 5000 },
        { month: "Aug", fee: 5500 },
        { month: "Sep", fee: 3500 },
        { month: "Sep", fee: 4500 },
        { month: "Sep", fee: 5000 },
        { month: "Sep", fee: 5500 },
        { month: "Sep", fee: 6000 },
        { month: "Oct", fee: 3000 },
        { month: "Nov*", fee: 1000 },
        { month: "Nov*", fee: 1500 },
        { month: "Nov*", fee: 5500 },
        { month: "Nov*", fee: 8000 },
        { month: "Nov*", fee: 8000 }
      ]
    },
    /* Monthly leads, MyCase matches, Trust clients, Trust balance, and spend per non-LSA paid channel. Aggregates only, no PII. */
    channelMonthlyTrust: {
      asOf: "2026-11-27",
      googleAds: {
        title: "Google Ads Leads And Trust Balance",
        leadsLabel: "Search Calls",
        leadsColHead: "Search Calls",
        spendLabel: "Search Spend",
        periodLabel: "May to Nov*",
        color: CHANNEL_COLORS.Search,
        asOf: "11/27/2026",
        note: "Left axis: counts. Right axis: Trust $. Search Calls come from Call details through 11/27/2026. Matches and Trust $ join HubSpot Google Ads contacts to Contact_11-19-2026 by MyCase Created month, blacklist excluded. Return % equals Trust $ divided by Search spend.",
        months: [
          { month: "May", leads: 39, matches: 10, trustN: 7, trustSum: 22500, spend: 6005 },
          { month: "Jun", leads: 126, matches: 28, trustN: 13, trustSum: 47850, spend: 8296 },
          { month: "Jul", leads: 131, matches: 25, trustN: 13, trustSum: 44750, spend: 7262 },
          { month: "Aug", leads: 30, matches: 11, trustN: 6, trustSum: 21900, spend: 1775.40 },
          { month: "Sep", leads: 41, matches: 10, trustN: 8, trustSum: 18400, spend: 13651.22 },
          { month: "Oct*", leads: 19, matches: 7, trustN: 3, trustSum: 5500, spend: 9555.44 },
          { month: "Nov*", leads: 20, matches: 8, trustN: 5, trustSum: 6000, spend: 10242.72 }
        ]
      },
      website: {
        title: "Website Leads And Trust Balance",
        leadsLabel: "Website Forms",
        leadsColHead: "Website Forms",
        spendLabel: "HubSpot Fee",
        periodLabel: "Oct* to Nov*",
        splitLayout: true,
        color: CHANNEL_COLORS.Websites,
        asOf: "11/19/2026",
        note: "Left axis: counts. Right axis: Trust $. Website Forms count HubSpot form submissions from Oct through 11/19/2026. Matches and Trust $ join 11/19/2026 Primary Intake and NTGUILT Auto Inquiry submissions to Contact_11-19-2026, blacklist excluded. Monthly Cost uses the $1,095 HubSpot fee. Return % equals Trust $ divided by HubSpot fee.",
        months: [
          { month: "Oct*", leads: 18, matches: 7, trustN: 1, trustSum: 1000, spend: 1095 },
          { month: "Nov*", leads: 32, matches: 9, trustN: 6, trustSum: 11000, spend: 1095 }
        ]
      },
      yelp: {
        title: "Yelp Leads And Trust Balance",
        leadsLabel: "Yelp Contacts",
        leadsColHead: "Yelp Contacts",
        spendLabel: "Yelp Spend",
        periodLabel: "Jun to Dec*",
        color: CHANNEL_COLORS.Yelp,
        asOf: "12/22/2026",
        note: "Left axis: counts. Right axis: Trust $. Yelp Contacts use yelpBaseline.byMonth.contacts; Dec* uses 10 platform ad leads on Yelp dashboard 12/22. Spend uses channelMonths Dec Yelp $1,047 through 12/22 with Ad Analytics twin through 12/20. Matches and Trust $ join Lead Source = Yelp tags to Contact_12-22-2026 by MyCase Created month, blacklist excluded. Return % equals contracted fees divided by Yelp spend.",
        months: [
          { month: "Jun", leads: 3, matches: 0, trustN: 0, trustSum: 0, spend: 0 },
          { month: "Jul", leads: 5, matches: 2, trustN: 2, trustSum: 3645, spend: 29 },
          { month: "Aug", leads: 10, matches: 2, trustN: 1, trustSum: 11075, spend: 124.97 },
          { month: "Sep", leads: 8, matches: 1, trustN: 0, trustSum: 0, spend: 572.23 },
          { month: "Oct*", leads: 7, matches: 0, trustN: 0, trustSum: 0, spend: 1500 },
          { month: "Nov*", leads: 7, matches: 0, trustN: 0, trustSum: 0, spend: 4851.83 }
        ]
      },
      findlaw: {
        title: "FindLaw Leads And Trust Balance",
        leadsLabel: "FindLaw Leads",
        leadsColHead: "FindLaw Leads",
        spendLabel: "FindLaw Spend",
        periodLabel: "May to Nov*",
        color: CHANNEL_COLORS.FindLaw,
        asOf: "12/05/2026",
        note: "Left axis: counts. Right axis: Trust $. FindLaw Leads count INSIGHT calls and emails through 11/19/2026, Kate test excluded. Matches and Trust $ join INSIGHT contacts to Contact_12-05-2026, blacklist excluded. July trust client $4,700 on file. Monthly Cost is $924.38 on Order Q-10772187. Return % equals Trust $ divided by FindLaw spend.",
        months: [
          { month: "May", leads: 1, matches: 1, trustN: 0, trustSum: 0, spend: 924.38 },
          { month: "Jun", leads: 2, matches: 0, trustN: 0, trustSum: 0, spend: 924.38 },
          { month: "Jul", leads: 9, matches: 1, trustN: 1, trustSum: 4700, spend: 924.38 },
          { month: "Aug", leads: 10, matches: 0, trustN: 0, trustSum: 0, spend: 924.38 },
          { month: "Sep", leads: 4, matches: 0, trustN: 0, trustSum: 0, spend: 924.38 },
          { month: "Oct*", leads: 1, matches: 0, trustN: 0, trustSum: 0, spend: 924.38 },
          { month: "Nov*", leads: 6, matches: 0, trustN: 0, trustSum: 0, spend: 924.38 }
        ]
      },
      justia: {
        title: "Justia Leads And Trust Balance",
        leadsLabel: "Justia Contacts",
        leadsColHead: "Leads",
        spendLabel: "Justia Spend",
        periodLabel: "Mar to Aug",
        color: CHANNEL_COLORS.Justia,
        asOf: "09/18/2026",
        note: "Left axis: counts. Right axis: Trust $. Justia Contacts use Profile Stats calls plus allocated emails for Mar through Aug 2026. No MyCase Lead Source = Justia matches or Trust clients are on file. Monthly Cost is $1,500. Return % equals Trust $ divided by Justia spend.",
        months: [
          { month: "Mar", leads: 7, matches: 0, trustN: 0, trustSum: 0, spend: 1500 },
          { month: "Apr", leads: 1, matches: 0, trustN: 0, trustSum: 0, spend: 1500 },
          { month: "May", leads: 7, matches: 0, trustN: 0, trustSum: 0, spend: 1500 },
          { month: "Jun", leads: 6, matches: 0, trustN: 0, trustSum: 0, spend: 1500 },
          { month: "Jul", leads: 6, matches: 0, trustN: 0, trustSum: 0, spend: 1500 },
          { month: "Aug", leads: 0, matches: 0, trustN: 0, trustSum: 0, spend: 1500 }
        ]
      }
    },
    /* NEW-E — Payment Method = Trust applications (ledger) + Client trust balance snapshot */
    trustTransfers: {
      rangeStart: "2025-05-01",
      rangeEnd: "2026-08-24",
      method: "Payment Method = Trust",
      /* Debits = trust applied to invoices. Credits on Trust method are rare refunds (excluded from MoM bars). */
      monthly: [
        { month: "Jan 2025", applications: 0, rows: 0 },
        { month: "Feb 2025", applications: 0, rows: 0 },
        { month: "Mar 2025", applications: 0, rows: 0 },
        { month: "Apr 2025", applications: 0, rows: 0 },
        { month: "May 2025", applications: 0, rows: 0 },
        { month: "Jun 2025", applications: 75833, rows: 24 },
        { month: "Jul 2025", applications: 271427, rows: 65 },
        { month: "Aug 2025", applications: 0, rows: 0 },
        { month: "Sep 2025", applications: 0, rows: 0 },
        { month: "Oct 2025", applications: 0, rows: 0 },
        { month: "Nov 2025", applications: 0, rows: 0 },
        { month: "Dec 2025", applications: 0, rows: 0 },
        { month: "Jan 2026", applications: 0, rows: 0 },
        { month: "Feb 2026", applications: 0, rows: 0 },
        { month: "Mar 2026", applications: 0, rows: 0 },
        { month: "Apr 2026", applications: 0, rows: 0 },
        { month: "May 2026", applications: 1500, rows: 1 },
        { month: "Jun 2026", applications: 0, rows: 0 },
        { month: "Jul 2026", applications: 0, rows: 0 },
        { month: "Aug* 2026", applications: 0, rows: 0 }
      ],
      snapshot: {
        asOf: "2026-12-11",
        sourceFile: "Downloads/Trust_account_summary_12-11-2026.csv",
        clientsWithBalance: 418,
        totalBalance: 1947152,
        meanBalance: 4658
      },
      refundCredits2025Feb: 7000
    }
  };

  function applyLsaAverageCallCostTarget() {
    const rows = (DATA.lsaEfficiency || []).filter(r => r && Number(r.lsaSpend) > 0 && Number(r.leads) > 0);
    const totals = rows.reduce((sum, row) => ({
      calls: sum.calls + (Number(row.leads) || 0),
      spend: sum.spend + (Number(row.lsaSpend) || 0)
    }), { calls: 0, spend: 0 });
    if (!totals.calls || !totals.spend) return;
    const avg = totals.spend / totals.calls;
    const target = Math.round(avg); /* nearest $ — average LSA call cost */
    const basis = rows.map(r => r.month).join(" · ");
    const kpi = (DATA.kpis || []).find(item => item.id === "#12");
    if (kpi) {
      kpi.target = `< $${target.toLocaleString("en-US")}`;
      kpi.cashGoalNote = "LSA avg";
      kpi.lsaAvgCallCost = target;
    }
    DATA.lsaAvgCallCost = {
      avg: target,
      exact: Math.round(avg * 100) / 100,
      spend: Math.round(totals.spend),
      calls: totals.calls,
      basis
    };
  }

  /** Tile month key from DATA.period — e.g. "June 2026" → "Jun". */
  function periodToChannelMonth(period) {
    if (isRollupPeriod(period)) return "";
    const name = String(period || "").trim().split(/\s+/)[0];
    const map = {
      January: "Jan", February: "Feb", March: "Mar", April: "Apr", May: "May",
      June: "Jun", July: "Jul", August: "Aug", September: "Sep", October: "Oct",
      November: "Nov", December: "Dec"
    };
    return map[name] || name.slice(0, 3);
  }

  /**
   * #12 = blended direct contact cost for tile month.
   * Spend: Search media + HubSpot forms fee (+ Yelp ad spend when wired).
   * Contacts: Search calls + form submits + Yelp leads.
   * Cost engagements lock: phones and form submits always count in cost denominators · Kate 12/21/2026.
   */
  function findChannelMonthRow(abbrev) {
    const key = String(abbrev || "").replace(/\*$/, "");
    const rows = DATA.channelMonths || [];
    return rows.find(r => String(r.month) === key)
      || rows.find(r => String(r.month).replace(/\*$/, "") === key)
      || null;
  }

  function findCasesLeadsSpendRow(abbrev) {
    const key = String(abbrev || "").replace(/\*$/, "");
    const rows = DATA.casesLeadsSpend || [];
    return rows.find(r => String(r.month) === key)
      || rows.find(r => String(r.month).replace(/\*$/, "") === key)
      || null;
  }

  function daysInCalendarMonth(key) {
    const map = {
      Jan: 31, Feb: 28, Mar: 31, Apr: 30, May: 31, Jun: 30,
      Jul: 31, Aug: 31, Sep: 30, Oct: 31, Nov: 30, Dec: 31
    };
    return map[String(key || "").replace(/\*$/, "")] || 31;
  }

  /** Revenue pace only · firm days out of the straight-line month. */
  function monthRevenuePaceHolidayConfig(monthKey) {
    const k = String(monthKey || "").replace(/\*$/, "");
    const totals = DATA.cashCollectedTotals || {};
    if (k === "Nov") {
      return { off: 5, holidayDays: [23, 24, 25, 26, 27] };
    }
    if (k !== "Dec") return { off: 0, holidayDays: [] };
    const listed = Array.isArray(totals.paceHolidayDays)
      ? totals.paceHolidayDays.map(d => Number(d)).filter(d => d >= 1 && d <= 31)
      : [];
    const off = Number(totals.paceHolidayDaysOff);
    const count = Number.isFinite(off) && off > 0 ? off : listed.length;
    if (!count) return { off: 0, holidayDays: [] };
    return { off: count, holidayDays: listed };
  }

  function monthRevenuePaceDaysInMonth(calendarDays, monthKey) {
    const cfg = monthRevenuePaceHolidayConfig(monthKey);
    return Math.max(1, (Number(calendarDays) || 31) - cfg.off);
  }

  function monthRevenuePaceElapsed(calendarElapsed, monthKey) {
    const elapsed = Math.max(1, Number(calendarElapsed) || 1);
    const cfg = monthRevenuePaceHolidayConfig(monthKey);
    if (!cfg.off) return elapsed;
    if (cfg.holidayDays.length) {
      let paceElapsed = elapsed;
      cfg.holidayDays.forEach(d => {
        if (d <= elapsed) paceElapsed -= 1;
      });
      return Math.max(1, paceElapsed);
    }
    return Math.max(1, Math.min(elapsed, monthRevenuePaceDaysInMonth(elapsed, monthKey)));
  }

  function monthRevenuePaceProjected(credit, calendarElapsed, calendarDays, monthKey) {
    const paceElapsed = monthRevenuePaceElapsed(calendarElapsed, monthKey);
    const paceMonth = monthRevenuePaceDaysInMonth(calendarDays, monthKey);
    return Math.round((Number(credit) || 0) / paceElapsed * paceMonth);
  }

  function monthRevenuePaceHolidayNote(monthKey) {
    const cfg = monthRevenuePaceHolidayConfig(monthKey);
    if (!cfg.off) return "";
    if (cfg.holidayDays.length) {
      return ` Pace uses ${cfg.off} firm holiday day${cfg.off === 1 ? "" : "s"} off (${cfg.holidayDays.join(", ")}) · ${monthRevenuePaceDaysInMonth(daysInCalendarMonth(monthKey), monthKey)} collection days in the month.`;
    }
    return ` Pace uses ${cfg.off} firm holiday day${cfg.off === 1 ? "" : "s"} off this month · ${monthRevenuePaceDaysInMonth(daysInCalendarMonth(monthKey), monthKey)} collection days in the month.`;
  }

  function tileMonthMeta() {
    const key = periodToChannelMonth(DATA.period);
    const ch = findChannelMonthRow(key);
    const cls = findCasesLeadsSpendRow(key);
    const partial = !!(ch && /\*/.test(String(ch.month || "")))
      || !!(cls && /\*/.test(String(cls.month || "")));
    const names = {
      May: "May",
      Jun: "June",
      Jul: "July",
      Aug: "August",
      Sep: "September",
      Oct: "October",
      Nov: "November",
      Dec: "December"
    };
    const short = names[key] || key || "";
    const label = `${short}${partial ? "*" : ""}`;
    return { key, ch, cls, partial, short, label, full: `${label} 2026` };
  }

  /** HubSpot Forms count for Lead Calls · form submits only · Kate 10/18/2026. */
  function channelHubspotFormsCount(ch) {
    if (!ch) return { count: 0, known: false };
    const raw = ch.hubspotForms != null ? ch.hubspotForms : ch.hubspot;
    if (raw == null || raw === "") return { count: 0, known: false };
    return { count: Number(raw) || 0, known: true };
  }

  function channelLeadTotal(ch, monthKey) {
    if (!ch) return null;
    const mk = monthKey || String(ch.month || "").replace(/\*$/, "");
    const searchPaid = searchPaidLeadCount(ch, mk);
    const lsa = ch.lsa != null && ch.lsa !== "" ? Number(ch.lsa) || 0 : null;
    const hasSearch = searchPaid.known;
    const hasLsa = lsa != null;
    const hasYelp = ch.yelp != null;
    const hasJustia = ch.justia != null;
    const hasFindlaw = ch.findlaw != null;
    if (!hasSearch && !hasLsa && !hasYelp && !hasJustia && !hasFindlaw) return null;
    const searchN = hasSearch ? Number(searchPaid.count) || 0 : 0;
    const lsaN = hasLsa ? lsa : 0;
    const yelp = Number(ch.yelp) || 0;
    const justia = Number(ch.justia) || 0;
    const findlaw = Number(ch.findlaw) || 0;
    return searchN + lsaN + yelp + justia + findlaw;
  }

  /** Search paid leads · Call details phones plus HubSpot form submits · not a separate PPC row · Kate 12/21/2026. */
  function searchPaidLeadCount(ch, monthKey) {
    const forms = hubspotFormSubmitsForPpcMonth(monthKey);
    const phones = ch && ch.search != null ? Number(ch.search) || 0 : null;
    if (phones == null && !forms.known) return { count: null, known: false };
    return {
      count: (phones != null ? phones : 0) + (forms.known ? forms.count : 0),
      known: phones != null || forms.known
    };
  }

  /** Sum Search phones + form submits across channelMonths · Kate lock 12/22/2026. */
  function sumSearchPaidEngagementsAcrossMonths(monthRows, opts) {
    const o = opts || {};
    const fromKey = o.fromMonth ? String(o.fromMonth).replace(/\*$/, "") : null;
    const order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const fromIdx = fromKey ? order.indexOf(fromKey) : 0;
    let total = 0;
    let known = false;
    (monthRows || []).forEach(m => {
      const mk = String(m.month || "").replace(/\*$/, "");
      if (fromIdx >= 0 && order.indexOf(mk) < fromIdx) return;
      const paid = searchPaidLeadCount(m, mk);
      if (paid.known) {
        total += Number(paid.count) || 0;
        known = true;
      }
    });
    return { count: total, known };
  }

  function channelSiteOnlyLeads(ch) {
    if (!ch) return 0;
    const site = ch.pavLawWebsite != null ? Number(ch.pavLawWebsite) || 0 : 0;
    const nt = ch.ntguiltWebsite != null ? Number(ch.ntguiltWebsite) || 0 : 0;
    return site + nt;
  }

  /**
   * Websites lead volume · pav.law + ntguilt site contacts only.
   * HubSpot form submits count under Search via searchPaidLeadCount · Kate 12/22/2026.
   * .forms kept for HubSpot monthly fee attribution in channel comparison spend math.
   */
  function channelWebsiteLeads(ch) {
    if (!ch) return { count: 0, known: false, forms: 0, site: 0, ntguilt: 0 };
    const formsRaw = ch.hubspotForms != null ? ch.hubspotForms : ch.hubspot;
    const formsKnown = formsRaw != null;
    const forms = formsKnown ? Number(formsRaw) || 0 : 0;
    const siteKnown = ch.pavLawWebsite != null;
    const site = siteKnown ? Number(ch.pavLawWebsite) || 0 : 0;
    const ntKnown = ch.ntguiltWebsite != null;
    const ntguilt = ntKnown ? Number(ch.ntguiltWebsite) || 0 : 0;
    return {
      count: site + ntguilt,
      known: formsKnown || siteKnown || ntKnown,
      forms,
      site,
      ntguilt
    };
  }

  function priorMonthAbbrev(abbrev) {
    const order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const key = String(abbrev || "").replace(/\*$/, "");
    const i = order.indexOf(key);
    return i > 0 ? order[i - 1] : null;
  }

  function momPct(curr, prior) {
    if (curr == null || prior == null || !Number(prior)) return null;
    const pct = Math.round(((Number(curr) - Number(prior)) / Number(prior)) * 100);
    return `${pct > 0 ? "+" : ""}${pct}%`;
  }

  function applyDirectContactCostKpi() {
    const monthKey = periodToChannelMonth(DATA.period);
    const ch = findChannelMonthRow(monthKey);
    if (!ch) return;

    const searchPaid = searchPaidLeadCount(ch, monthKey);
    const digitalCalls = searchPaid.known ? Number(searchPaid.count) || 0 : 0;
    const digitalSpend = Number(ch.searchSpend) || 0;
    const yelp = Number(ch.yelp) || 0;
    const justia = Number(ch.justia) || 0;
    const ppcForms = hubspotFormSubmitsForPpcMonth(monthKey);
    const forms = ppcForms.known
      ? Number(ppcForms.count) || 0
      : (ch.hubspotForms != null
        ? Number(ch.hubspotForms) || 0
        : Math.max(0, (Number(ch.hubspot) || 0) - yelp));
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const formFee = forms > 0 ? hubFee : 0;
    const yelpSpend = Number(ch.yelpSpend) || 0;
    const justiaSpend = justia > 0
      ? (ch.justiaSpend != null ? Number(ch.justiaSpend) || 0 : Number(DATA.referralSitesMonthly) || 0)
      : 0;

    const totalSpend = digitalSpend + formFee + yelpSpend + justiaSpend;
    const totalContacts = digitalCalls + yelp + justia;
    if (!totalContacts || !totalSpend) return;

    const exact = totalSpend / totalContacts;
    const cost = Math.round(exact);
    const lsaCeiling = DATA.lsaAvgCallCost && DATA.lsaAvgCallCost.avg;

    const kpi = (DATA.kpis || []).find(item => item.id === "#12");
    if (kpi) {
      kpi.label = "Average Cost per Direct Contact";
      kpi.value = `$${cost.toLocaleString("en-US")}`;
      if (Number.isFinite(lsaCeiling)) kpi.hit = cost <= lsaCeiling;
    }

    DATA.directContactCost = {
      cost,
      exact: Math.round(exact * 100) / 100,
      month: monthKey,
      digitalCalls,
      digitalSpend: Math.round(digitalSpend),
      forms,
      formFee,
      yelp,
      yelpSpend: Math.round(yelpSpend),
      justia,
      justiaSpend: Math.round(justiaSpend),
      totalSpend: Math.round(totalSpend),
      totalContacts
    };

    const avgRow = (DATA.costPerCall || []).find(c => /direct contact|all campaigns/i.test(String(c.channel)));
    if (avgRow) avgRow.cost = `$${cost.toLocaleString("en-US")}`;
  }

  /**
   * #02 target = new cases needed so monthly cash clears the locked cash goal.
   * cash/case = 2026 full months (ledger credits ÷ newCases); fallback mean fee × Rolling 6 Mo collection rate.
   * Kate 12/03/2026: monthly cash goal $130k from DATA.cashCollectedTotals.cashGoalMonthly.
   */
  function applyNewCasesCashGoalTarget() {
    const GOAL_CASH = typeof cashGoalMonthly === "function" ? cashGoalMonthly() : 130000;
    const rows = (DATA.cashCollected2026Ytd || []).filter(r => r && !/\*/.test(String(r.month || "")));
    let cash = 0;
    let cases = 0;
    rows.forEach(r => {
      cash += Number(r.credit) || 0;
      cases += Number(r.newCases) || 0;
    });
    const fee = Number(DATA.cashCollectedTotals && DATA.cashCollectedTotals.contractedMean)
      || Number(DATA.phoneIntake && DATA.phoneIntake.avgCaseFee)
      || 5661;
    const rollPct = firmFeeRealizationRolling6Pct();
    const coll = firmCollectionRateDecimal();
    const feeCollectible = fee * coll;
    let cashPerCase = cases > 0 ? cash / cases : 0;
    const rollLabel = rollPct != null ? `${rollPct}%` : "Rolling 6 Mo";
    let basis = cases > 0
      ? `2026 Jan–${rows[rows.length - 1].month} ledger credits ÷ new cases`
      : `mean fee × ${rollLabel} Rolling 6 Mo collectible`;
    if (!cashPerCase || cashPerCase < 1000) {
      cashPerCase = feeCollectible;
      basis = `mean fee × ${rollLabel} Rolling 6 Mo collectible`;
    }
    const needed = Math.floor(GOAL_CASH / cashPerCase) + 1;
    const kpi = (DATA.kpis || []).find(item => item.id === "#02");
    if (kpi) {
      const current = Number(kpi.count != null ? kpi.count : parseFloat(String(kpi.value).replace(/[^0-9.]/g, ""))) || 0;
      kpi.target = `≥ ${needed}`;
      kpi.hit = current >= needed;
      kpi.cashGoalNote = `>$${Math.round(GOAL_CASH / 1000)}k cash/mo`;
    }
    DATA.newCasesCashGoal = {
      goalCash: GOAL_CASH,
      cashPerCase: Math.round(cashPerCase),
      needed,
      basis,
      sampleCash: Math.round(cash),
      sampleCases: cases
    };
  }

  /**
   * #01 target = average incoming leads over the last 3 complete months.
   * Same stack as the Lead Calls tile · Search paid phones + forms + LSA + Yelp + Justia + FindLaw.
   * Not reverse-engineered from $100k Trust Credits · cash is not only new leads.
   */
  function applyLeadsCashGoalTarget() {
    const complete = (DATA.channelMonths || [])
      .filter(m => m && !/\*/.test(String(m.month || "")))
      .map(m => {
        const month = String(m.month).replace(/\*$/, "");
        const leads = channelLeadTotal(m, month);
        return leads == null ? null : { month, leads: Number(leads) };
      })
      .filter(Boolean);
    const last3 = complete.slice(-3);
    const kpi = (DATA.kpis || []).find(item => item.id === "#01");
    if (!last3.length) {
      if (kpi) {
        kpi.target = "—";
        kpi.hit = false;
        kpi.cashGoalNote = "need 3 complete months";
      }
      DATA.leadsCashGoal = {
        goalCash: null,
        cashPerLead: 0,
        needed: null,
        basis: "last 3 complete months · no rows yet",
        sampleCash: 0,
        sampleLeads: 0,
        sampleMonths: [],
        note: ""
      };
      return;
    }
    const sampleLeads = last3.reduce((s, m) => s + m.leads, 0);
    const needed = Math.round(sampleLeads / last3.length);
    const basis = `last ${last3.length} complete months · Lead Calls stack`;
    if (kpi) {
      const current = Number(kpi.count != null ? kpi.count : parseFloat(String(kpi.value).replace(/[^0-9.]/g, ""))) || 0;
      kpi.target = `≥ ${needed}`;
      kpi.hit = current >= needed;
      kpi.cashGoalNote = "3-mo avg leads";
    }
    DATA.leadsCashGoal = {
      goalCash: null,
      cashPerLead: 0,
      needed,
      basis,
      sampleCash: 0,
      sampleLeads,
      sampleMonths: last3.map(m => ({ month: m.month, leads: m.leads, cash: 0 })),
      note: ""
    };
  }

  /**
   * #30 firm-wide marketing cost per closed case — not by channel.
   * Media spend ÷ new cases for complete months with a full lead stack.
   * All-in adds digital management + HubSpot from Jun onward + Referral Sites.
   */
  function marketingCostPerClosedCaseModel() {
    const cfg = DATA.estValuePerLead || {};
    const fee = Number(cfg.avgCaseFee) || Number(DATA.phoneIntake && DATA.phoneIntake.avgCaseFee) || 5661;
    const cfgRate = Number(cfg.collectionRate);
    const coll = Number.isFinite(cfgRate) && cfgRate > 0 ? (cfgRate <= 1 ? cfgRate : cfgRate / 100) : firmCollectionRateDecimal();
    const mgmt = Number(DATA.digitalMgmtMonthly) || 0;
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const referralFee = Number(DATA.referralSitesMonthly) || 0;
    const months = (DATA.channelMonths || []).filter(m => m && !/\*/.test(String(m.month || "")));
    let media = 0;
    let mgmtTotal = 0;
    let hubTotal = 0;
    let referralTotal = 0;
    let cases = 0;
    const basisMonths = [];
    const monthLines = [];
    months.forEach(m => {
      const row = (DATA.casesLeadsSpend || []).find(r => r.month === m.month);
      const monthCases = row ? Number(row.cases) || 0 : 0;
      const monthSpend = row ? Number(row.spend) || 0 : 0;
      if (monthCases > 0 && monthSpend > 0) {
        const monthHub = /^(Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/.test(String(m.month)) ? hubFee : 0;
        media += monthSpend;
        mgmtTotal += mgmt;
        hubTotal += monthHub;
        referralTotal += referralFee;
        cases += monthCases;
        basisMonths.push(m.month);
        const hubPart = monthHub ? ` + $${monthHub.toLocaleString("en-US")} HubSpot` : "";
        const refPart = referralFee ? ` + $${referralFee.toLocaleString("en-US")} Referral Sites` : "";
        monthLines.push(
          `${m.month}: $${monthSpend.toLocaleString("en-US")} media + $${mgmt.toLocaleString("en-US")} management${hubPart}${refPart} · ${monthCases} cases`
        );
      }
    });
    const overhead = mgmtTotal + hubTotal + referralTotal;
    const allIn = media + overhead;
    const allInPerCase = cases ? Math.round(allIn / cases) : 0;
    const collectiblePerCase = Math.round(fee * coll);
    const money = n => "$" + Number(n).toLocaleString("en-US");
    const formulaAllIn = cases
      ? `${money(media)} media + ${money(mgmtTotal)} management + ${money(hubTotal)} HubSpot + ${money(referralTotal)} Referral Sites, all ÷ ${cases} cases = ${money(allInPerCase)}/case`
      : "—";
    const formulaTile = cases
      ? `${money(media)} media + ${money(mgmtTotal)} management + ${money(hubTotal)} HubSpot + ${money(referralTotal)} Referral Sites ÷ ${cases} cases`
      : "—";
    return {
      fee,
      collectionRate: coll,
      media,
      mgmtTotal,
      hubTotal,
      referralTotal,
      overhead,
      cases,
      allInPerCase,
      collectiblePerCase,
      basisMonths,
      monthLines,
      formulaAllIn,
      formulaTile
    };
  }

  function hydrateMarketingCostPerCaseKpi() {
    const m = marketingCostPerClosedCaseModel();
    const kpi = (DATA.kpis || []).find(item => item.id === "#30");
    if (!kpi || !m.cases || !m.media) return;
    const months = m.basisMonths || [];
    const tileKey = periodToChannelMonth(DATA.period);
    const periodInBasis = months.indexOf(tileKey) !== -1;
    kpi.label = "Cost per Case";
    kpi.value = `$${m.allInPerCase.toLocaleString("en-US")}`;
    kpi.target = "";
    kpi.periodRange = months.length >= 2
      ? `${months[0]}–${months[months.length - 1]} 2026`
      : months[0] ? `${months[0]} 2026` : "";
    kpi.formulaLine = m.formulaTile || "";
    kpi.noteLine = "Known stack only. Prior payments and subscriptions still on monthly installments are not fully visible. At least $20k this year is not paid off. Final amount unknown.";
    kpi.cashGoalNote = "";
    /* Green only when the live tile month is inside the complete-month stack. */
    kpi.verified = periodInBasis;
    kpi.augUpdated = periodInBasis;
    DATA.marketingCostPerCase = m;
  }

  /**
   * Avg case value — cash collected ÷ new cases created.
   * Scoped to the same complete months as #30 so cost and value sit on one basis.
   */
  function avgCaseValueModel() {
    const complete = (DATA.cashCollected2026Ytd || []).filter(r => r && !/\*/.test(String(r.month || "")));
    if (!complete.length) return null;
    const basis = (DATA.marketingCostPerCase && DATA.marketingCostPerCase.basisMonths) || [];
    const scoped = basis.length ? complete.filter(r => basis.indexOf(String(r.month)) !== -1) : [];
    const use = scoped.length ? scoped : complete;
    let cash = 0;
    let cases = 0;
    use.forEach(r => {
      cash += Number(r.credit) || 0;
      cases += Number(r.newCases) || 0;
    });
    if (!cases || !cash) return null;
    return {
      cash: Math.round(cash),
      cases,
      perCase: Math.round(cash / cases),
      months: use.map(r => String(r.month)),
      sameBasisAsCost: scoped.length > 0
    };
  }

  /** True when the KPI tile month is one of the complete months in this multi-month average. */
  function completeMonthsIncludeTilePeriod(months) {
    const tileKey = periodToChannelMonth(DATA.period);
    return (months || []).map(m => String(m).replace(/\*$/, "")).indexOf(tileKey) !== -1;
  }

  function hydrateAvgCaseValue() {
    DATA.avgCaseValue = avgCaseValueModel();
  }

  applyLsaAverageCallCostTarget();
  applyDirectContactCostKpi();
  applyNewCasesCashGoalTarget();
  applyLeadsCashGoalTarget();
  hydrateMarketingCostPerCaseKpi();
  hydrateAvgCaseValue();
  applyTileMonth(DATA.period);

  /**
   * #02 pace vs this month’s goal. Partial months use elapsed calendar days vs asOf.
   * Full months compare count to the monthly target. Not MoM.
   */
  function monthGoalPace(current, target, periodLabel) {
    const t = Number(String(target || "").replace(/[^0-9.]/g, ""));
    const c = Number(current);
    if (!Number.isFinite(t) || t <= 0 || !Number.isFinite(c)) {
      return { onTrack: false, label: "", expected: null };
    }
    if (c >= t) return { onTrack: true, label: "On track", expected: t };
    const key = periodToChannelMonth(periodLabel);
    const monthIdx = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 }[key];
    const year = 2026;
    if (monthIdx == null) {
      return { onTrack: false, label: "Behind pace", expected: t };
    }
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
    const asOf = String(DATA.asOf || "");
    const m = asOf.match(/^(\d{4})-(\d{2})-(\d{2})/);
    let day = daysInMonth;
    if (m && Number(m[1]) === year && Number(m[2]) === monthIdx + 1) {
      day = Math.min(daysInMonth, Math.max(1, Number(m[3])));
    }
    const expected = t * (day / daysInMonth);
    const onTrack = c + 1e-9 >= expected;
    return {
      onTrack,
      label: onTrack ? "On track" : "Behind pace",
      expected: Math.ceil(expected - 1e-9)
    };
  }

  /**
   * Hydrate #01 / #02 / phone strip for the selected tile month.
   * Jun/Jul = proof months. Aug MTD with Search ads paused unpaid — not a positive quiet read.
   */
  function applyTileMonth(period) {
    const label = PERIOD_OPTIONS.includes(period) ? period : "October 2026";
    if (isRollupPeriod(label)) {
      DATA.period = label;
      DATA.updateLabel = label;
      return;
    }
    DATA.period = label;
    DATA.updateLabel = label;
    const key = periodToChannelMonth(label);
    const ch = findChannelMonthRow(key);
    const prior = findChannelMonthRow(priorMonthAbbrev(key));
    const cls = findCasesLeadsSpendRow(key);
    const priorCls = findCasesLeadsSpendRow(priorMonthAbbrev(key));
    const leadsTotal = channelLeadTotal(ch, key);
    const priorLeads = channelLeadTotal(prior, priorMonthAbbrev(key));
    const casesVal = cls && cls.cases != null ? Number(cls.cases) : null;
    const priorCases = priorCls && priorCls.cases != null ? Number(priorCls.cases) : null;
    const isTileMonth = key === periodToChannelMonth(DATA.period);
    const isPartial = !!(ch && /\*/.test(String(ch.month || ""))) || !!(cls && /\*/.test(String(cls.month || "")));

    const phone = (DATA.phoneByMonth && DATA.phoneByMonth[key]) || null;
    const priorPhone = (DATA.phoneByMonth && DATA.phoneByMonth[priorMonthAbbrev(key)]) || null;
    if (phone && DATA.phoneIntake) {
      const pi = DATA.phoneIntake;
      const searchAnsweredPct = searchWeekdayAnswerPct(phone);
      const priorSearchAnsweredPct = priorPhone ? searchWeekdayAnswerPct(priorPhone) : null;
      const monthCalls = Number(phone.calls) || 0;
      const monthMissed = Number(phone.missed) || 0;
      pi.monthlyCalls = monthCalls;
      pi.missedSearchCalls = monthMissed;
      pi.missedLsaCalls = monthMissed;
      pi.answeredPct = searchAnsweredPct;
      pi.missedPct = monthCalls ? Math.round((monthMissed / monthCalls) * 100) : null;
      if (priorPhone) {
        const priorCalls = Number(priorPhone.calls) || 0;
        const priorMissed = Number(priorPhone.missed) || 0;
        pi.priorMissedSearchCalls = priorMissed;
        pi.priorMissedLsaCalls = priorMissed;
        pi.priorAnsweredPct = priorSearchAnsweredPct;
        pi.priorMissedPct = priorCalls ? Math.round((priorMissed / priorCalls) * 100) : null;
        pi.missedMomPp = (pi.missedPct != null && pi.priorMissedPct != null)
          ? pi.missedPct - pi.priorMissedPct
          : null;
      }
      const monthlyLost = Math.round(phone.missed * (pi.leadToCaseRate || 0.073) * (pi.avgCaseFee || 5661));
      const k19 = (DATA.kpis || []).find(item => item.id === "#19");
      if (k19) {
        k19.value = `$${monthlyLost.toLocaleString("en-US")}/mo`;
        k19.verified = true;
        k19.augUpdated = isTileMonth;
        k19.alert = phone.missed > 0;
      }
      const k21 = (DATA.kpis || []).find(item => item.id === "#21");
      if (k21) {
        k21.value = searchAnsweredPct != null ? `${searchAnsweredPct}%` : "—";
        k21.mom = priorSearchAnsweredPct != null && searchAnsweredPct != null
          ? momPct(searchAnsweredPct, priorSearchAnsweredPct)
          : null;
        k21.verified = searchAnsweredPct != null;
        k21.augUpdated = isTileMonth && searchAnsweredPct != null;
        k21.hit = searchAnsweredPct != null && searchAnsweredPct >= (pi.targetPct || 80);
        k21.alert = !k21.hit;
      }
    } else {
      const k19 = (DATA.kpis || []).find(item => item.id === "#19");
      if (k19) {
        k19.value = "—";
        k19.verified = false;
        k19.alert = false;
        k19.augUpdated = false;
      }
      const k21 = (DATA.kpis || []).find(item => item.id === "#21");
      if (k21) {
        k21.value = "—";
        k21.mom = null;
        k21.verified = false;
        k21.augUpdated = false;
        k21.hit = false;
        k21.alert = false;
      }
    }

    const leads = (DATA.kpis || []).find(item => item.id === "#01");
    if (leads) {
      if (leadsTotal == null) {
        leads.value = "—";
        leads.count = null;
        leads.mom = null;
        leads.verified = false;
        leads.hit = false;
        leads.alert = true;
        leads.cashGoalNote = BLANK_TILE_PERIODS.includes(label)
          ? `${key} blank shell`
          : key === "Oct"
          ? "Oct* · stack pending"
          : "stack missing";
        /* Missing value → red freshness only. Never mark Updated when value is —. */
        leads.augUpdated = false;
      } else {
        leads.value = String(leadsTotal);
        leads.count = leadsTotal;
        leads.mom = priorLeads != null ? momPct(leadsTotal, priorLeads) : null;
        const leadTarget = Number(String(leads.target || "").replace(/[^0-9.]/g, ""));
        leads.hit = Number.isFinite(leadTarget) ? leadsTotal >= leadTarget : false;
        leads.alert = !leads.hit;
        leads.gauge = true;
        /* Kate 10/02/2026: filled lead stack = green on every month tab. */
        leads.augUpdated = isTileMonth;
        leads.verified = true;
        leads.updatedAsOf = resolveTileAsOf("#01") || leads.updatedAsOf;
        if (key === "Oct") {
          leads.cashGoalNote = "Oct* · HubSpot Forms 18";
        } else if (key === "Sep") {
          leads.cashGoalNote = "Sep complete";
        } else if (key === "Aug") {
          leads.cashGoalNote = "Aug full month";
        } else if (key === "Jul") {
          leads.cashGoalNote = "Jul complete stack · HubSpot forms report 10/02";
        } else if (key === "Dec") {
          leads.cashGoalNote = "Dec* MTD through 12/25 · Search paid 45 · LSA 41 · Yelp 10 · Lead Calls 96";
        } else {
          leads.cashGoalNote = `${key} complete stack`;
        }
      }
    }

    const cases = (DATA.kpis || []).find(item => item.id === "#02");
    if (cases) {
      if (casesVal == null || !Number.isFinite(casesVal)) {
        cases.value = "—";
        cases.count = null;
        cases.mom = null;
        cases.trackLabel = "";
        cases.trackOn = false;
        cases.verified = false;
        cases.hit = false;
        cases.alert = isPartial ? false : true;
        cases.gauge = false;
        cases.augUpdated = false;
        cases.cashGoalNote = BLANK_TILE_PERIODS.includes(label)
          ? `${key} blank shell`
          : key === "Oct"
          ? "Oct Created · pull Contact"
          : key === "Sep"
          ? "Sep Created through export"
          : "cases missing";
      } else {
        cases.value = String(casesVal);
        cases.count = casesVal;
        cases.mom = priorCases != null ? momPct(casesVal, priorCases) : null;
        const caseTarget = Number(String(cases.target || "").replace(/[^0-9.]/g, ""));
        const cash = cashMonthPaceModel(revenueDialPaceGoal(key));
        const cashBehind = !!(cash && !cash.onPace);
        const fullMonthShort = !isPartial && Number.isFinite(caseTarget) && casesVal < caseTarget;
        cases.hit = Number.isFinite(caseTarget) ? casesVal >= caseTarget : false;
        cases.trackLabel = "";
        cases.trackOn = false;
        /* Kate 10/02/2026: filled case count = green on every month tab. */
        cases.verified = true;
        cases.alert = !!(cashBehind || fullMonthShort);
        cases.gauge = true;
        cases.augUpdated = isTileMonth;
        cases.updatedAsOf = resolveTileAsOf("#02") || cases.updatedAsOf;
        cases.cashGoalNote = isPartial ? `${cls.month} Created through export` : `${key} Created`;
      }
    }

    if (ch && Array.isArray(DATA.channels)) {
      const searchCh = DATA.channels.find(c => /search/i.test(c.name));
      const lsaCh = DATA.channels.find(c => /lsa/i.test(c.name));
      const hubCh = DATA.channels.find(c => /websites|hubspot/i.test(c.name));
      const yelpCh = DATA.channels.find(c => /^yelp$/i.test(c.name));
      const justiaCh = DATA.channels.find(c => /justia/i.test(c.name));
      const findlawCh = DATA.channels.find(c => /findlaw/i.test(c.name));
      const priorLsa = prior && prior.lsa != null ? Number(prior.lsa) : null;
      const searchPaid = searchPaidLeadCount(ch, key);
      const priorKey = priorMonthAbbrev(key);
      const priorSearchPaid = prior && priorKey ? searchPaidLeadCount(prior, priorKey) : { count: null, known: false };
      const priorYelp = prior && prior.yelp != null ? Number(prior.yelp) : null;
      const priorJustia = prior && prior.justia != null ? Number(prior.justia) : null;
      const priorFindlaw = prior && prior.findlaw != null ? Number(prior.findlaw) : null;
      if (searchCh) {
        searchCh.name = "Search";
        searchCh.count = searchPaid.known ? searchPaid.count : null;
        searchCh.prior = priorSearchPaid.known ? priorSearchPaid.count : null;
        searchCh.mom = !searchPaid.known ? "—" : momPct(searchPaid.count, priorSearchPaid.count) || "—";
        searchCh.spend = ch.searchSpend != null ? `$${Math.round(Number(ch.searchSpend)).toLocaleString("en-US")}` : "—";
        searchCh.verified = searchPaid.known;
      }
      if (lsaCh) {
        lsaCh.count = ch.lsa == null ? null : Number(ch.lsa);
        lsaCh.prior = priorLsa;
        lsaCh.mom = ch.lsa == null ? "—" : momPct(ch.lsa, priorLsa) || "—";
        lsaCh.spend = ch.lsaSpend != null ? `$${Math.round(Number(ch.lsaSpend)).toLocaleString("en-US")}` : "—";
        lsaCh.verified = ch.lsa != null;
      }
      if (hubCh) {
        hubCh.count = null;
        hubCh.prior = null;
        hubCh.mom = "—";
        hubCh.verified = false;
      }
      if (yelpCh) {
        yelpCh.count = ch.yelp == null ? null : Number(ch.yelp);
        yelpCh.prior = priorYelp;
        yelpCh.mom = ch.yelp == null ? "—" : momPct(ch.yelp, priorYelp) || "—";
        yelpCh.spend = ch.yelpSpend != null ? `$${Math.round(Number(ch.yelpSpend)).toLocaleString("en-US")}` : "—";
        yelpCh.verified = ch.yelp != null;
      }
      if (justiaCh) {
        justiaCh.count = ch.justia == null ? null : Number(ch.justia);
        justiaCh.prior = priorJustia;
        justiaCh.mom = ch.justia == null ? "—" : momPct(ch.justia, priorJustia) || "—";
        justiaCh.spend = ch.justiaSpend != null
          ? `$${Math.round(Number(ch.justiaSpend)).toLocaleString("en-US")}`
          : "—";
        justiaCh.verified = ch.justia != null;
      }
      if (findlawCh) {
        findlawCh.count = ch.findlaw == null ? null : Number(ch.findlaw);
        findlawCh.prior = priorFindlaw;
        findlawCh.mom = ch.findlaw == null ? "—" : momPct(ch.findlaw, priorFindlaw) || "—";
        findlawCh.spend = ch.findlawSpend != null
          ? `$${Math.round(Number(ch.findlawSpend)).toLocaleString("en-US")}`
          : (DATA.findlawPackage && DATA.findlawPackage.monthly != null
            ? `$${Math.round(Number(DATA.findlawPackage.monthly)).toLocaleString("en-US")}`
            : "—");
        findlawCh.verified = ch.findlaw != null;
      }
    } else if (Array.isArray(DATA.channels) && BLANK_TILE_PERIODS.includes(label)) {
      DATA.channels.forEach(c => {
        c.count = null;
        c.prior = null;
        c.mom = "—";
        c.spend = "—";
        c.verified = false;
      });
      DATA.sourceMix = [];
    }

    if (ch && leadsTotal != null && leadsTotal > 0) {
      const searchMix = searchPaidLeadCount(ch, key);
      const searchN = searchMix.known ? searchMix.count : 0;
      const lsaN = Number(ch.lsa) || 0;
      const yelpN = Number(ch.yelp) || 0;
      const justiaN = Number(ch.justia) || 0;
      const findlawN = Number(ch.findlaw) || 0;
      const priorMixKey = priorMonthAbbrev(key);
      const priorSearchMix = prior && priorMixKey ? searchPaidLeadCount(prior, priorMixKey) : { known: false, count: null };
      const priorSearchN = priorSearchMix.known ? priorSearchMix.count : null;
      const priorLsaN = prior ? Number(prior.lsa) || 0 : null;
      const priorYelpN = prior && prior.yelp != null ? Number(prior.yelp) : null;
      const priorJustiaN = prior && prior.justia != null ? Number(prior.justia) : null;
      const priorFindlawN = prior && prior.findlaw != null ? Number(prior.findlaw) : null;
      const mixRow = (name, count, priorCount, color, known) => ({
        name,
        pct: Math.round((count / leadsTotal) * 100),
        color,
        count: known ? count : null,
        prior: priorCount,
        mom: !known || priorCount == null ? "—" : momPct(count, priorCount) || "—"
      });
      DATA.sourceMix = [
        mixRow("Search", searchN, priorSearchN, CHANNEL_COLORS.Search, searchMix.known),
        mixRow("LSA", lsaN, priorLsaN, CHANNEL_COLORS.LSA, ch.lsa != null),
        mixRow("Yelp", yelpN, priorYelpN, CHANNEL_COLORS.Yelp, ch.yelp != null),
        mixRow("Justia", justiaN, priorJustiaN, CHANNEL_COLORS.Justia, ch.justia != null),
        mixRow("FindLaw", findlawN, priorFindlawN, CHANNEL_COLORS.FindLaw, ch.findlaw != null)
      ].filter(s => s.count != null);
    }

    applyDirectContactCostKpi();
  }

  /** True when this period has lead-stack + cases rows to drive tile numbers. */
  function periodTileReady(periodLabel) {
    const key = periodToChannelMonth(periodLabel);
    const ch = findChannelMonthRow(key);
    const cls = findCasesLeadsSpendRow(key);
    if (!ch || !cls) return false;
    const leads = channelLeadTotal(ch, key);
    return leads != null || cls.cases != null;
  }

  function periodPillClickable(periodLabel) {
    return (
      periodTileReady(periodLabel)
      || BLANK_TILE_PERIODS.includes(periodLabel)
      || isRollupPeriod(periodLabel)
    );
  }

  function keyMetricsPeriodHint() {
    if (isRollupPeriod(DATA.period)) {
      return "Incoming Trust Credits $1,117,616 YTD through Dec* 12/21, 251 new cases, 1,103 paid Lead Calls May-Dec*";
    }
    const key = periodToChannelMonth(DATA.period);
    if (key === "May") return "May 2026 · Search + LSA + Justia 7 + FindLaw 1 · verified";
    if (key === "Jun") return "June 2026 complete stack · Justia 6 · verified";
    if (key === "Jul") return "July 2026 · Search + LSA + HubSpot 6 + Justia 6 + FindLaw 1 · verified";
    if (key === "Aug") return "August 2026 full month · incoming revenue $103,545 ledger (35) · 20 cases · Justia 0 · ads paused";
    if (key === "Sep") return "September 2026 · Search 41 · LSA 44 · Billing Search $13,651 · LSA $5,433 · incoming revenue $109,485 · cases Contact_10-02 · 16 cases · Search answer 46%";
    if (key === "Nov") return "November 2026 through 11/30 ledger, revenue $92,343, LSA 93 / 38 charged through leads-inbox (35), Search phones 22 through Call details (38), Search spend $10,243, LSA $9,381 through account_activities_202611 (2), HubSpot Forms 32, FindLaw 6, Yelp contacts 7 implied, Yelp spend $4,724 (Nov 3–30), Lead Calls 160, Search $/phone ~$466, cases 22 from Contact_12-13-2026, Trust balance $1,947,152 through 12/11.";
    if (key === "Dec") return "Dec* partial month on disk through 12/22 unless noted. Search Impr and clicks on Campaign (83) Dec 1–22 calendar when wired. Phones and lead stack through leads-inbox (45). Collected $115,655 ledger (39) through 12/21 on Date in Dec. Lead Calls 84. Search $/phone ~$554. Variable media $13,023.55 through 12/20.";
    return "October 2026: Search 19, LSA 64 inbox / 19 charged, HubSpot Forms 18, Yelp 7, Lead Calls 109, Search $9,555, LSA $4,319, Yelp $1,500 Oct 1–31, revenue $120,470 including $15,000 cashier's check and $500 cash, cases 22, CTR 7.22%, Search $/phone ~$503. November Lead Calls 160, cases 22, revenue $92,343 through 11/30.";
  }

  /** Pill face only — "December 2026" → "Dec 2026". data-kpi-period keeps full label. */
  function periodPillDisplayLabel(label) {
    if (isRollupPeriod(label)) return label;
    const parts = String(label || "").trim().split(/\s+/);
    if (parts.length < 2) return label;
    const year = parts[parts.length - 1];
    const abbrev = periodToChannelMonth(label);
    return `${abbrev} ${year}`;
  }

  function reportPeriodPillsHtml() {
    const active = DATA.period || "October 2026";
    const buttons = PERIOD_OPTIONS.map(label => {
      const on = label === active;
      const clickable = periodPillClickable(label);
      const blank = BLANK_TILE_PERIODS.includes(label) && !periodTileReady(label);
      const rollup = isRollupPeriod(label);
      const classes = [
        "kpi-report-pill",
        on ? "is-active" : "",
        blank ? "is-blank-month" : "",
        rollup ? "is-rollup-pill" : "",
        clickable ? "" : "is-unavailable"
      ].filter(Boolean).join(" ");
      const disabled = clickable ? "" : " disabled aria-disabled=\"true\"";
      const title = rollup
        ? "2026 wins, growth, and positive metrics"
        : blank
        ? `${label} blank shell · fill when exports land`
        : clickable
        ? `Show ${label} tile numbers`
        : `${label} not updated yet. no tile stack`;
      const face = periodPillDisplayLabel(label);
      return `<button type="button" class="${classes}" data-kpi-period="${escapeHtml(label)}" aria-pressed="${on ? "true" : "false"}"${disabled} title="${escapeHtml(title)}">${escapeHtml(face)}</button>`;
    }).join("");
    return `<div class="kpi-report-pills" role="group" aria-label="Tile month and 2026 rollup">${buttons}</div>`;
  }

  function setTilePeriod(period) {
    if (!PERIOD_OPTIONS.includes(period)) return;
    if (!periodPillClickable(period)) return;
    applyTileMonth(period);
    const kpisEl = document.getElementById("kpi-report-kpis");
    if (kpisEl) {
      delete kpisEl.dataset.rendered;
      renderKpis(kpisEl, { force: true });
    }
    const dataPanel = document.getElementById("cockpit-panel-data");
    const dataEl = document.getElementById("kpi-report-data");
    if (dataEl && dataPanel && !dataPanel.hidden) {
      delete dataEl.dataset.rendered;
      renderData(dataEl, { force: true });
    }
  }

  function star() {
    return "";
  }

  /**
   * Corner marks · Kate 10/18/2026 · Monthly KPIs.
   * green = data on file from the required export · red = stale source · yellow WIP = missing or incomplete.
   * Kate 10/27/2026: as-of more than TILE_ASOF_STALE_DAYS calendar days old → red automatically.
   * Kate 11/06/2026: no data cannot be green. Value `—` or incomplete source → WIP, never green.
   * Optional MM/DD/YYYY as-of sits left of the mark · never a section Pulled stamp.
   * Never show UPDATED / OUTDATED text badges on tiles.
   */
  function tileValuePresent(value) {
    const s = String(value == null ? "" : value).trim();
    return s !== "" && s !== "—";
  }

  function tilePeriodFresh(updated, verified, value) {
    return tileValuePresent(value);
  }

  /** Parse YYYY-MM-DD as local calendar day. */
  function parseTileAsOfDate(asOfIso) {
    const m = String(asOfIso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return Number.isNaN(d.getTime()) ? null : d;
  }

  /** Calendar days from as-of to today · null when as-of missing. */
  function tileAsOfAgeDays(asOfIso) {
    const asOf = parseTileAsOfDate(asOfIso);
    if (!asOf) return null;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.floor((today.getTime() - asOf.getTime()) / 86400000);
  }

  /** True when source as-of is more than TILE_ASOF_STALE_DAYS old. */
  function tileAsOfIsAgedOut(asOfIso) {
    const age = tileAsOfAgeDays(asOfIso);
    return age != null && age > TILE_ASOF_STALE_DAYS;
  }

  /** True when this tile's source as-of matches the KPI pack lastUpdated stamp. */
  function tileSourceIsCurrent(tileId, asOfOverride) {
    const asOf = String(asOfOverride || resolveTileAsOf(tileId) || "");
    const pulled = String(DATA.lastUpdated || DATA.asOf || "");
    return !!(asOf && pulled && asOf >= pulled);
  }

  /**
   * fresh | stale | wip from DATA.tileAudit, then value present, then as-of age, then lastUpdated.
   * Age > 10 days forces stale even when audit says fresh or the value is filled.
   */
  function tileCornerState(tileId, value, asOfOverride) {
    const id = String(tileId || "");
    const audit = (DATA.tileAudit || {})[id];
    const present = tileValuePresent(value);
    if (audit === "wip") return "wip";
    if (!present) return "wip";
    const asOf = resolveTileAsOf(id, asOfOverride);
    if (tileAsOfIsAgedOut(asOf)) return "stale";
    if (audit === "stale") return "stale";
    if (audit === "fresh") return "fresh";
    if (asOf && !tileSourceIsCurrent(id, asOf)) return "stale";
    return "fresh";
  }

  /** Resolve ISO as-of for a tile id. Prefer DATA.tileAsOf from the latest refresh, then kpi.updatedAsOf. */
  function resolveTileAsOf(tileId, override) {
    const id = String(tileId || "");
    const map = DATA.tileAsOf || {};
    if (map[id]) return String(map[id]);
    if (override) return String(override);
    const kpi = (DATA.kpis || []).find(item => item.id === id);
    if (kpi && kpi.updatedAsOf) return String(kpi.updatedAsOf);
    return "";
  }

  function tileAsOfHtml(asOfIso) {
    const date = formatPulledMd(asOfIso);
    if (!date) return "";
    return `<span class="kpi-tile-asof" title="Source updated ${escapeHtml(date)}">${escapeHtml(date)}</span>`;
  }

  /** Corner stamp: source as-of date only. Stale and WIP use text color, not a check mark. */
  function tileRefreshedStampHtml(asOfIso, state) {
    const date = formatPulledMd(asOfIso);
    if (!date) return "";
    let extraClass = "";
    let title = `Source updated ${date}`;
    if (state === "stale") {
      extraClass = " kpi-tile-asof-stale";
      title = tileAsOfIsAgedOut(asOfIso)
        ? `Source older than ${TILE_ASOF_STALE_DAYS} days`
        : "Not updated for this period";
    } else if (state === "wip") {
      extraClass = " kpi-tile-asof-wip";
      title = "WIP · incomplete or missing source";
    }
    let html = `<span class="kpi-tile-asof${extraClass}" title="${escapeHtml(title)}">${escapeHtml(date)}</span>`;
    if (state === "wip") {
      html += `<span class="kpi-tile-wip-label" title="${escapeHtml(title)}">WIP</span>`;
    }
    return html;
  }

  function statusCorner(ok, asOf) {
    if (!ok) return "";
    return freshMark(asOf);
  }

  /** Yellow/black under-construction mark for WIP charts. */
  function wipMark() {
    return `<span class="kpi-wip-mark" title="Work in progress" aria-label="Work in progress"></span>`;
  }

  /** WIP corner with as-of · missing or incomplete source. Tile # sits upper left via stampTileNum. */
  function wipCornerMark(asOf) {
    return `<span class="kpi-outdated-mark kpi-wip-corner">${tileRefreshedStampHtml(asOf, "wip")}</span>`;
  }

  /** Reference number · upper left of the card · chat can say “tile 4”. */
  function tileNumHtml(tileNum) {
    const n = Number(tileNum);
    if (!Number.isFinite(n) || n < 1) return "";
    return `<span class="kpi-tile-num" title="Tile ${n}" aria-label="Tile ${n}">${n}</span>`;
  }

  function freshMark(asOf) {
    const inner = tileRefreshedStampHtml(asOf, "fresh");
    if (!inner) return "";
    return `<span class="kpi-aug-updated-mark">${inner}</span>`;
  }

  function staleMark(asOf) {
    const inner = tileRefreshedStampHtml(asOf, "stale");
    if (!inner) return "";
    return `<span class="kpi-outdated-mark">${inner}</span>`;
  }

  /** Stamp visual order # upper left + data-tile-num on the card button. */
  function stampTileNum(html, tileNum) {
    const n = Number(tileNum);
    if (!html || !Number.isFinite(n) || n < 1) return html || "";
    const num = tileNumHtml(n);
    let out = String(html);
    /* Strip any legacy # still nested in the right-side freshness mark. */
    out = out.replace(/(<(?:span) class="kpi-(?:aug-updated|outdated)-mark(?: kpi-wip-corner)?">)\s*<span class="kpi-tile-num"[^>]*>\d+<\/span>/g, "$1");
    if (!out.includes('class="kpi-tile-num"')) {
      out = out.replace(/^(<(?:button|article|div)\b[^>]*>)/, `$1${num}`);
    }
    if (/\bdata-kpi-focus=/.test(out) && !/\bdata-tile-num=/.test(out)) {
      out = out.replace(/\bdata-kpi-focus=/, `data-tile-num="${n}" data-kpi-focus=`);
    }
    return out;
  }

  function augUpdatedMark(asOf) {
    return freshMark(asOf);
  }

  function unverifiedMark(asOf) {
    return staleMark(asOf);
  }

  function outdatedMark(asOf) {
    return staleMark(asOf);
  }

  function periodFreshClass(updated, verified, value, tileId, asOf) {
    const state = tileCornerState(tileId, value, asOf);
    if (state === "fresh") return " kpi-verified kpi-aug-updated";
    if (state === "wip") return " kpi-wip";
    return " kpi-outdated";
  }

  function periodFreshMark(updated, verified, value, asOf, tileNum, tileId) {
    const state = tileCornerState(tileId, value, asOf);
    if (state === "wip") return wipCornerMark(asOf);
    if (state === "stale") return staleMark(asOf);
    return freshMark(asOf);
  }

  function verifiedClass(verified) {
    return verified ? " kpi-verified" : "";
  }

  function sourceFootnote(kpiId) {
    const id = String(kpiId || "");
    const s = KPI_SOURCES[id];
    if (!s) return "";
    return `<div class="kpi-source-footnote"><span class="kpi-source-label">Source</span> ${escapeHtml(s.file)} · <span class="kpi-source-fields">Fields: ${escapeHtml(s.fields)}</span></div>`;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtMoney(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  /** Ribbon and stat tiles: $ and digits share one em size (Georgia $ no longer shrinks). */
  function fmtMoneyHtml(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return "—";
    const amt = Math.round(num).toLocaleString("en-US");
    return `<span class="kpi-money"><span class="kpi-money-sym" aria-hidden="true">$</span><span class="kpi-money-amt">${escapeHtml(amt)}</span></span>`;
  }

  function leadSourceMoneyValueHtml(value) {
    const s = String(value == null ? "" : value).trim();
    const m = s.match(/^\$([\d,]+)$/);
    if (m) return fmtMoneyHtml(Number(m[1].replace(/,/g, "")));
    return escapeHtml(s);
  }

  function fmtMoneyThousandsK(n) {
    const amt = Number(n);
    if (!Number.isFinite(amt)) return "—";
    if (Math.abs(amt) >= 1000) {
      return "$" + Math.round(amt / 1000).toLocaleString("en-US") + "k";
    }
    return fmtMoney(amt);
  }

  /** Lead Source chart axes and money columns: ceil to nearest $100, then $Nk with one decimal when needed. */
  function fmtMoneyChartAbbrev(n) {
    const amt = Number(n);
    if (!Number.isFinite(amt)) return "—";
    const rounded = Math.ceil(amt / 100) * 100;
    if (Math.abs(rounded) >= 1000) {
      const k = rounded / 1000;
      const isWholeK = Math.abs(k - Math.round(k)) < 1e-9;
      const kStr = isWholeK
        ? Math.round(k).toLocaleString("en-US")
        : (Math.round(k * 10) / 10).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      return "$" + kStr + "k";
    }
    return fmtMoney(rounded);
  }

  function lsChartMoneyTitleAttr(n) {
    const amt = Number(n);
    if (!Number.isFinite(amt) || !(amt > 0)) return "";
    const short = fmtMoneyChartAbbrev(amt);
    const full = fmtMoney(amt);
    if (short === full) return "";
    return ` title="${escapeHtml(full)}"`;
  }

  /**
   * Cash collected monthly tiers (NEW-A):
   * ≥$100k → green · >$80k → green · $60–70k → burnt umber · else neutral.
   * Gaps (<$60k, $70–80k inclusive of $80k) stay default.
   */
  function cashTierClass(n) {
    const amt = Number(n);
    if (!Number.isFinite(amt)) return "";
    if (amt >= 100000) return "kpi-cash-tier kpi-cash-tier-green";
    if (amt > 80000) return "kpi-cash-tier kpi-cash-tier-green";
    if (amt >= 60000 && amt <= 70000) return "kpi-cash-tier kpi-cash-tier-umber";
    return "kpi-cash-tier kpi-cash-tier-neutral";
  }

  function cashTierFill(n) {
    const amt = Number(n);
    if (!Number.isFinite(amt)) return null;
    if (amt >= 100000) return "#1f8a65";
    if (amt > 80000) return "#1f8a65";
    if (amt >= 60000 && amt <= 70000) return "#9a3f14";
    return null;
  }

  /** Monthly Revenue bar labels: ≥$100k green · under month target red · else brown. */
  function cashBarLabelFill(collected, applicableTarget) {
    const amt = Number(collected) || 0;
    if (amt >= 100000) return "#1f8a65";
    if (amt < Number(applicableTarget)) return "#cf2d56";
    return "#3d3028";
  }

  function fmtCashTier(n) {
    const cls = cashTierClass(n);
    return cls
      ? `<span class="${cls}">${fmtMoney(n)}</span>`
      : fmtMoney(n);
  }

  /** Collapsed-by-default source and definition notes under Data tables. */
  function kpiCollapsibleTableNotesHtml(summary, paragraphTexts) {
    const paras = (paragraphTexts || []).map(t => String(t || "").trim()).filter(Boolean);
    if (!paras.length) return "";
    const body = paras
      .map(t => `<p class="kpi-table-note">${escapeHtml(t)}</p>`)
      .join("");
    return `<details class="kpi-table-note-acc">
      <summary class="kpi-table-note-acc-summary"><span>${escapeHtml(summary)}</span><span class="kpi-table-note-acc-chevron" aria-hidden="true">▾</span></summary>
      <div class="kpi-table-note-acc-body">${body}</div>
    </details>`;
  }

  function kpiDetailAccordion(title, hint, headers, rows, startOpen, footerRow) {
    const hintHtml = hint
      ? `<span class="kpi-table-acc-hint">${escapeHtml(hint)}</span>`
      : "";
    const openAttr = startOpen ? " open" : "";
    const footerHtml = footerRow
      ? `<tr class="kpi-table-total">${footerRow.map(cell => `<td>${cell}</td>`).join("")}</tr>`
      : "";
    return `<details class="kpi-table-acc"${openAttr}>
      <summary class="kpi-table-acc-summary">${escapeHtml(title)}${hintHtml}</summary>
      <div class="kpi-chart-detail kpi-chart-detail-acc">
        <table class="kpi-table kpi-chart-table kpi-table-dense">
          <thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
          <tbody>${rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}${footerHtml}</tbody>
        </table>
      </div>
    </details>`;
  }

  function channelBarChart(channels) {
    const max = chartAxisMax(channels.map(c => c.count));
    const w = 420;
    const h = 200;
    const pad = { l: 44, r: 16, t: 28, b: 40 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / channels.length;
    const barW = Math.min(64, slot * 0.55);
    const ticks = axisTicks(max, 3).map(val => {
      const y = pad.t + plotH * (1 - val / max);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${val}</text>
      </g>`;
    }).join("");
    const bars = channels.map((c, i) => {
      const bh = Math.max(6, (plotH * c.count) / max);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const short = c.name.replace(/\s.*/, "");
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="5" fill="${c.color}"/>
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total">${c.count}</text>
        <text x="${x + barW / 2}" y="${h - 14}" text-anchor="middle" class="kpi-chart-label">${short}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Leads by Channel per Month bar chart">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
    </svg>`;
  }

  function leadsByMonthFromChannels(channels, opts) {
    const useMonths = opts && opts.useChannelMonths && DATA.channelMonths && DATA.channelMonths.length;
    if (useMonths) {
      const colors = {
        search: CHANNEL_COLORS.Search,
        lsa: CHANNEL_COLORS.LSA,
        websites: CHANNEL_COLORS.Websites,
        yelp: CHANNEL_COLORS.Yelp,
        justia: CHANNEL_COLORS.Justia,
        findlaw: CHANNEL_COLORS.FindLaw
      };
      const labels = {
        search: "Search",
        lsa: "LSA calls",
        websites: "Websites",
        yelp: "Yelp",
        justia: "Justia",
        findlaw: "FindLaw"
      };
      return chronological(DATA.channelMonths).map(m => {
        const mk = String(m.month || "").replace(/\*$/, "");
        const paidSearch = searchPaidLeadCount(m, mk);
        const siteOnly = channelSiteOnlyLeads(m);
        return {
          month: m.month,
          segments: [
            { name: labels.search, count: paidSearch.known ? paidSearch.count : Number(m.search) || 0, color: colors.search },
            { name: labels.lsa, count: m.lsa || 0, color: colors.lsa },
            { name: labels.websites, count: siteOnly, color: colors.websites },
            { name: labels.yelp, count: m.yelp || 0, color: colors.yelp },
            { name: labels.justia, count: m.justia || 0, color: colors.justia },
            { name: labels.findlaw, count: m.findlaw || 0, color: colors.findlaw }
          ]
        };
      });
    }
    /* Fallback. prior = May, count = Jun only */
    return chronological([
      {
        month: "May",
        segments: channels.map(c => ({ name: c.name, count: c.prior, color: c.color }))
      },
      {
        month: "Jun",
        segments: channels.map(c => ({ name: c.name, count: c.count, color: c.color }))
      }
    ]);
  }

  function chartSegmentCountClass(fill) {
    const hex = String(fill || "").trim();
    const h = hex.startsWith("#") ? hex.slice(1) : hex;
    if (h.length !== 6) return "kpi-chart-segment-count";
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    if (![r, g, b].every(Number.isFinite)) return "kpi-chart-segment-count";
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.58 ? "kpi-chart-segment-count-dark" : "kpi-chart-segment-count";
  }

  function stackedLeadsByMonthChart(months, opts) {
    const totals = months.map(m => m.segments.reduce((s, x) => s + (Number(x.count) || 0), 0));
    const rawMax = Math.max(...totals, 1);
    /* Round count axis to a clean step (50/100). avoid odd ticks like 57 / 113 / 170.
       Top tick must stay ≥ one integer above highest data point (brand §7). */
    const step = (opts && Number(opts.step) > 0)
      ? Number(opts.step)
      : (rawMax <= 100 ? 25 : rawMax <= 250 ? 50 : 100);
    const fixedMax = opts && Number(opts.axisMax) > 0 ? Number(opts.axisMax) : null;
    const axisMax = fixedMax != null && rawMax < fixedMax
      ? fixedMax
      : axisMaxAboveData(rawMax * 1.06, step);
    const tickVals = [];
    for (let t = 0; t <= axisMax; t += step) tickVals.push(t);
    const w = 600;
    const h = 296;
    const pad = { l: 72, r: 12, t: 44, b: 42 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / months.length;
    const barW = Math.min(96, slot * 0.52);
    const ticks = tickVals.map(t => {
      const y = pad.t + plotH * (1 - t / axisMax);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 10}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${t}</text>
      </g>`;
    }).join("");
    const bars = months.map((m, i) => {
      const total = totals[i] || 0;
      const x = pad.l + i * slot + (slot - barW) / 2;
      let y = pad.t + plotH;
      const segs = m.segments.map(seg => {
        const count = Number(seg.count) || 0;
        const hh = (plotH * count) / axisMax;
        y -= hh;
        if (!count) return "";
        let label = "";
        if (hh >= 15) {
          const cls = chartSegmentCountClass(seg.color);
          label = `<text x="${x + barW / 2}" y="${y + hh / 2 + 4}" text-anchor="middle" class="${cls}">${count}</text>`;
        } else if (hh >= 6) {
          label = `<text x="${x + barW / 2}" y="${Math.max(pad.t + 10, y - 3)}" text-anchor="middle" class="kpi-chart-segment-count-outside">${count}</text>`;
        }
        return `<g>
          <rect x="${x}" y="${y}" width="${barW}" height="${Math.max(hh, 0)}" fill="${seg.color}">
            <title>${escapeHtml(seg.name)}: ${count}</title>
          </rect>
          ${label}
        </g>`;
      }).join("");
      const totalLabel = total > 0
        ? `<text x="${x + barW / 2}" y="${chartTopAnnoY(pad.t)}" text-anchor="middle" class="kpi-chart-total">${total}</text>`
        : "";
      return `<g>
        ${segs}
        ${totalLabel}
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(m.month)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-stacked kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Stacked leads by month: Search, LSA, Websites, Yelp, Justia">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
      <line x1="${pad.l}" y1="${pad.t + plotH}" x2="${w - pad.r}" y2="${pad.t + plotH}" class="kpi-chart-baseline"/>
      <text x="18" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 18 ${pad.t + plotH / 2})" class="kpi-chart-axis">Leads</text>
    </svg>`;
  }

  /** Monthly phones and form submits by channel from channelMonths · Kate 12/25/2026 */
  function channelCallsFormsLineSeries() {
    const months = chronological(DATA.channelMonths || []);
    return months.map(m => ({
      month: String(m.month || ""),
      searchPhones: m.search != null ? Number(m.search) || 0 : 0,
      hubspotForms: m.hubspotForms != null
        ? Number(m.hubspotForms) || 0
        : (m.hubspot != null ? Number(m.hubspot) || 0 : 0),
      lsa: m.lsa != null ? Number(m.lsa) || 0 : 0,
      yelp: m.yelp != null ? Number(m.yelp) || 0 : 0,
      justia: m.justia != null ? Number(m.justia) || 0 : 0,
      findlaw: m.findlaw != null ? Number(m.findlaw) || 0 : 0
    }));
  }

  function channelCallsFormsLineChart(rows) {
    if (!rows || !rows.length) return "";
    const series = [
      { key: "searchPhones", label: "Search phones", color: CHANNEL_COLORS.Search, dash: false },
      { key: "hubspotForms", label: "HubSpot forms", color: CHANNEL_COLORS.Websites, dash: true },
      { key: "lsa", label: "LSA inbox", color: CHANNEL_COLORS.LSA, dash: false },
      { key: "yelp", label: "Yelp", color: CHANNEL_COLORS.Yelp, dash: false },
      { key: "justia", label: "Justia", color: CHANNEL_COLORS.Justia, dash: true },
      { key: "findlaw", label: "FindLaw", color: "#4b5563", dash: false }
    ];
    const active = series.filter(s =>
      rows.some(r => Number(r[s.key]) > 0)
    );
    if (!active.length) return "";
    const allVals = rows.flatMap(r => active.map(s => Number(r[s.key]) || 0));
    const axisMax = axisMaxAboveData(Math.max(...allVals, 1) * 1.08, 25);
    const w = 1040;
    const h = 360;
    const pad = { l: 58, r: 24, t: 40, b: 52 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const n = rows.length;
    const xAt = i => pad.l + (n <= 1 ? plotW / 2 : (i * plotW) / (n - 1));
    const yAt = v => pad.t + plotH * (1 - v / axisMax);
    const step = axisMax <= 100 ? 25 : axisMax <= 200 ? 50 : 100;
    const tickVals = [];
    for (let t = 0; t <= axisMax; t += step) tickVals.push(t);
    const ticks = tickVals.map(t => {
      const y = yAt(t);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${t}</text>
      </g>`;
    }).join("");
    const lines = active.map(s => {
      const pts = rows.map((r, i) => `${xAt(i).toFixed(1)},${yAt(Number(r[s.key]) || 0).toFixed(1)}`);
      const dash = s.dash ? ' stroke-dasharray="7 5"' : "";
      const dots = rows.map((r, i) => {
        const v = Number(r[s.key]) || 0;
        const cx = xAt(i);
        const cy = yAt(v);
        return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" fill="${s.color}" stroke="#fff" stroke-width="1.5">
          <title>${escapeHtml(s.label)} · ${escapeHtml(rows[i].month)}: ${v}</title>
        </circle>`;
      }).join("");
      return `<g class="kpi-channel-line-${escapeHtml(s.key)}">
        <polyline points="${pts.join(" ")}" fill="none" stroke="${s.color}" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"${dash}/>
        ${dots}
      </g>`;
    }).join("");
    const xLabels = rows.map((r, i) =>
      `<text x="${xAt(i).toFixed(1)}" y="${h - 14}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>`
    ).join("");
    const legend = `<div class="kpi-chart-legend kpi-channel-calls-forms-legend">${active.map(s =>
      `<span class="kpi-legend-item"><span class="kpi-stack-swatch" style="background:${s.color}" aria-hidden="true"></span> ${escapeHtml(s.label)}</span>`
    ).join("")}<span class="kpi-legend-item kpi-legend-dash-note">Dashed lines = form submits</span></div>`;
    const aria = active.map(s => s.label).join(", ");
    return `<svg class="kpi-chart-svg kpi-chart-svg-wide kpi-chart-svg-plot kpi-channel-calls-forms-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly calls and forms by channel: ${escapeHtml(aria)}">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${lines}${xLabels}
      <text x="16" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${pad.t + plotH / 2})" class="kpi-chart-axis">Contacts</text>
    </svg>${legend}`;
  }

  function channelCallsFormsLineTable(rows) {
    if (!rows.length) return "";
    return kpiDetailTable(
      ["Month", "Search phones", "HubSpot forms", "LSA inbox", "Yelp", "Justia", "FindLaw"],
      rows.map(r => [
        escapeHtml(r.month),
        String(r.searchPhones),
        String(r.hubspotForms),
        String(r.lsa),
        String(r.yelp),
        String(r.justia),
        String(r.findlaw)
      ])
    );
  }

  function casesMomByMonth(rows, series) {
    const colorByName = Object.fromEntries(series.map(s => [s.name, s.color]));
    return chronological(rows).map(r => ({
      month: r.month,
      segments: [
        { name: "Closed cases", count: r.closed, color: colorByName["Closed cases"] },
        { name: "New cases", count: r.newCases, color: colorByName["New cases"] },
        { name: "Red accounts", count: r.redAccounts, color: colorByName["Red accounts"] }
      ]
    }));
  }

  function stackedCasesMomChart(months) {
    const totals = months.map(m => m.segments.reduce((s, x) => s + (Number(x.count) || 0), 0));
    const max = chartAxisMax(totals);
    const w = 560;
    const h = 280;
    const pad = { l: 48, r: 36, t: 48, b: 46 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / months.length;
    const barW = Math.min(84, slot * 0.46);
    const ticks = axisTicks(max, 5).map(val => {
      const y = pad.t + plotH * (1 - val / max);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 10}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${val}</text>
      </g>`;
    }).join("");
    const bars = months.map((m, i) => {
      const total = totals[i];
      const x = pad.l + i * slot + (slot - barW) / 2;
      let y = pad.t + plotH;
      const segs = m.segments.map(seg => {
        const count = Number(seg.count) || 0;
        const hh = total ? (plotH * count) / max : 0;
        y -= hh;
        const label = hh >= 14
          ? `<text x="${x + barW / 2}" y="${y + hh / 2 + 4}" text-anchor="middle" class="kpi-seg-count">${count}</text>`
          : "";
        return `<g>
          <rect x="${x}" y="${y}" width="${barW}" height="${Math.max(hh, 0)}" fill="${seg.color}">
            <title>${escapeHtml(seg.name)}: ${count}</title>
          </rect>
          ${label}
        </g>`;
      }).join("");
      return `<g>
        ${segs}
        <text x="${x + barW / 2}" y="${pad.t - 14}" text-anchor="middle" class="kpi-chart-total">${total}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${m.month}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-stacked kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Closed, new, and red accounts stacked by month">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
      <line x1="${pad.l}" y1="${pad.t + plotH}" x2="${w - pad.r}" y2="${pad.t + plotH}" class="kpi-chart-baseline"/>
    </svg>`;
  }

  function casesMomSeriesMom(rows, key) {
    if (!rows || rows.length < 2) return null;
    const ordered = newestFirst(rows.slice());
    const curr = Number(ordered[0][key]);
    const prior = Number(ordered[1][key]);
    if (!Number.isFinite(curr) || !Number.isFinite(prior) || prior === 0) return null;
    const pct = Math.round(((curr - prior) / prior) * 100);
    return pct > 0 ? `+${pct}%` : `${pct}%`;
  }

  function casesMomLegend(series, rows) {
    const keyByName = {
      "Closed cases": "closed",
      "New cases": "newCases",
      "Red accounts": "redAccounts"
    };
    return `<ul class="kpi-stack-legend" aria-label="Series colors">${series.map(c => {
      const mom = casesMomSeriesMom(rows, keyByName[c.name]);
      const delta = mom ? momChangeHtml(mom) : "";
      return `<li><span class="kpi-stack-swatch" style="background:${c.color}" aria-hidden="true"></span><span>${escapeHtml(c.name)}</span>${delta}</li>`;
    }).join("")}</ul>`;
  }

  function casesMomDetailTable(rows) {
    const ordered = chronological(rows);
    const momPct = (curr, prior) => {
      if (prior == null || prior === 0) return "—";
      const pct = Math.round(((curr - prior) / prior) * 100);
      const label = pct > 0 ? `+${pct}%` : `${pct}%`;
      return momChangeHtml(label) || "—";
    };
    /* Source order is already oldest → newest; pair each month with its prior for MoM math. */
    const chrono = rows.slice();
    const byMonth = Object.fromEntries(chrono.map((r, i) => [r.month, { r, prior: i > 0 ? chrono[i - 1] : null }]));
    const tableRows = ordered.map(r => {
      const prior = (byMonth[r.month] && byMonth[r.month].prior) || null;
      const total = r.closed + r.newCases + r.redAccounts;
      const notes = prior
        ? `Closed ${momPct(r.closed, prior.closed)} · New ${momPct(r.newCases, prior.newCases)} · Red ${momPct(r.redAccounts, prior.redAccounts)}`
        : "—";
      return [
        escapeHtml(r.month),
        String(r.closed),
        String(r.newCases),
        String(r.redAccounts),
        String(total),
        notes
      ];
    });
    const totClosed = rows.reduce((s, r) => s + r.closed, 0);
    const totNew = rows.reduce((s, r) => s + r.newCases, 0);
    const totRed = rows.reduce((s, r) => s + r.redAccounts, 0);
    tableRows.push([
      '<span class="kpi-table-total">Total</span>',
      `<span class="kpi-table-total">${totClosed}</span>`,
      `<span class="kpi-table-total">${totNew}</span>`,
      `<span class="kpi-table-total">${totRed}</span>`,
      `<span class="kpi-table-total">${totClosed + totNew + totRed}</span>`,
      "—"
    ]);
    return kpiDetailTable(
      ["Month", "Closed", "New cases", "Red accounts", "Total", "MoM notes"],
      tableRows
    );
  }

  function channelLegend(channels) {
    /* Series use color swatches only. verified state lives on the panel corner, not per legend row. */
    return `<ul class="kpi-stack-legend" aria-label="Series colors">${channels.map(c =>
      `<li><span class="kpi-stack-swatch" style="background:${c.color}" aria-hidden="true"></span><span>${escapeHtml(c.name)}</span></li>`
    ).join("")}</ul>`;
  }

  function roiReturnPctValue(trust, spend) {
    const sp = Number(spend) || 0;
    const tr = Number(trust) || 0;
    if (!sp) return tr > 0 ? 100 : null;
    return Math.round(((tr - sp) / sp) * 100);
  }

  function formatRoiPct(trust, spend) {
    const roi = roiReturnPctValue(trust, spend);
    if (roi == null || !Number.isFinite(roi)) return "—";
    return (roi > 0 ? "+" : "") + roi.toLocaleString("en-US") + "%";
  }

  /** Net Lead Share table ROI column · right-aligned pct styling and red when negative. */
  function netLeadShareRoiCellHtml(revenue, spend) {
    const text = formatRoiPct(revenue, spend);
    if (text === "—") return "—";
    const roi = roiReturnPctValue(revenue, spend);
    if (roi != null && roi < 0) {
      return `<span class="kpi-negative-value">${escapeHtml(text)}</span>`;
    }
    return `<span class="kpi-track-actual">${escapeHtml(text)}</span>`;
  }

  /** Trust Return ROI % · percent plus green ↑ gain or red ↓ loss tab arrow, not Gain/Loss words. */
  function lsReturnRoiTrendCell(pctVal) {
    const n = Number(pctVal);
    if (!Number.isFinite(n)) {
      return `<td class="ls-return-pct kpi-col-pct ls-return-muted">—</td>`;
    }
    const sign = n > 0 ? "+" : "";
    const pctText = `${sign}${n.toLocaleString("en-US")}%`;
    if (n < 0) {
      return `<td class="ls-return-pct kpi-col-pct kpi-negative-value"><span class="kpi-ls-return-trend kpi-ls-return-trend-down" role="img" aria-label="${escapeHtml(pctText)} loss"><span class="kpi-ls-return-trend-pct">${pctText}</span><span class="kpi-ls-return-arrow" aria-hidden="true">↓</span></span></td>`;
    }
    if (n > 0) {
      return `<td class="ls-return-pct kpi-col-pct"><span class="kpi-ls-return-trend kpi-ls-return-trend-up" role="img" aria-label="${escapeHtml(pctText)} gain"><span class="kpi-ls-return-trend-pct">${pctText}</span><span class="kpi-ls-return-arrow" aria-hidden="true">↑</span></span></td>`;
    }
    return `<td class="ls-return-pct kpi-col-pct">${pctText}</td>`;
  }

  function kpiDetailTable(headers, rows, opts) {
    const options = opts || {};
    const stackedHeads = !!options.stackedHeads;
    const plainHeader = h => String(h || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    const monthRank = {
      Dec: 12, Nov: 11, Oct: 10, Sep: 9, Aug: 8, Jul: 7,
      Jun: 6, May: 5, Apr: 4, Mar: 3, Feb: 2, Jan: 1
    };
    const monthRowRank = row => {
      const label = plainHeader(row && row[0] != null ? row[0] : "");
      const match = label.match(
        /^(?:20\d{2}\s+)?(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\*?(?:\s+20\d{2})?$/i
      );
      if (!match) return null;
      const key = match[1][0].toUpperCase() + match[1].slice(1, 3).toLowerCase();
      const yearMatch = label.match(/\b(20\d{2})\b/);
      return (yearMatch ? Number(yearMatch[1]) * 100 : 0) + monthRank[key];
    };
    const monthRows = [];
    const otherRows = [];
    (rows || []).forEach((row, index) => {
      const rank = monthRowRank(row);
      if (rank == null) otherRows.push({ row, index });
      else monthRows.push({ row, index, rank });
    });
    const displayRows = monthRows.length >= 2
      ? monthRows
          .sort((a, b) => b.rank - a.rank || b.index - a.index)
          .map(item => item.row)
          .concat(otherRows.map(item => item.row))
      : (rows || []);
    const colClass = h => {
      const label = plainHeader(h).toLowerCase();
      if (label === "month") return "kpi-col-month";
      if (/%/.test(plainHeader(h))) return "kpi-col-pct";
      if (/roi/.test(label) && /spend/.test(label)) return "kpi-col-pct";
      if (label === "trust $" || label === "trust credits") return "kpi-col-trust";
      if (
        label === "contracted fee"
        || label === "total contracted fee"
        || label === "avg contracted fee"
      ) {
        return "kpi-col-fee";
      }
      if (
        label === "est. collected"
        || label === "est collected"
        || label === "est. collectible"
        || label === "est collectible"
        || label === "avg collected"
      ) {
        return label.indexOf("est") === 0 ? "kpi-col-est-collected" : "kpi-col-trust";
      }
      if (
        label === "lsa spend"
        || label === "lsa media"
        || label === "ppc spend"
        || label === "search spend"
        || label === "ad spend"
        || label === "spend"
        || label === "ytd spend"
        || label === "monthly cost"
        || label === "avg. monthly cost"
      ) {
        return "kpi-col-spend";
      }
      return "";
    };
    const isTotalRow = row => {
      const first = plainHeader(row && row[0] != null ? row[0] : "");
      return /^(total\b|mar\*? to |feb\*? to |jun\*? to |may\*? to |jan\*? to |oct\*? to |all\b|mar–|feb–|jun–)/i.test(first);
    };
    const formatSpendCell = cell => {
      const raw = String(cell == null ? "" : cell).trim();
      if (!raw || raw === "—") return raw || "—";
      const plain = raw.replace(/<[^>]*>/g, "").trim();
      if (!plain || plain === "—") return "—";
      /* Show spend as a plain dollar amount. Do not wrap in parentheses. */
      return plain.replace(/^\((.*)\)$/, "$1");
    };
    const flaggedCols = options.flaggedCols || [];
    const flagForHeader = h => {
      const label = plainHeader(h).toLowerCase();
      return flaggedCols.find(f => {
        const m = String(f.match || "").toLowerCase().trim();
        return m && label === m;
      });
    };
    const headCells = (headers || []).map(h => {
      const cls = [colClass(h), stackedHeads ? "kpi-th-stacked" : ""].filter(Boolean).join(" ");
      const flag = flagForHeader(h);
      const flaggedCls = flag ? " kpi-th-flagged" : "";
      const flagMark = flag
        ? `<span class="kpi-flag-mark" title="${escapeHtml(flag.note)}" aria-label="${escapeHtml(flag.note)}"></span>`
        : "";
      const inner = flagMark
        ? `<span class="kpi-th-flag-wrap">${flagMark}${h}</span>`
        : h;
      return `<th scope="col"${cls ? ` class="${cls}${flaggedCls}"` : flaggedCls ? ` class="${flaggedCls.trim()}"` : ""}>${inner}</th>`;
    }).join("");
    const bodyRows = displayRows.map(r => {
      const cells = (r || []).map((cell, i) => {
        const hdr = plainHeader((headers || [])[i]).toLowerCase();
        const baseCls = colClass((headers || [])[i]);
        const value = baseCls === "kpi-col-spend" ? formatSpendCell(cell) : cell;
        const plainVal = String(value == null ? "" : value).replace(/<[^>]*>/g, "").trim();
        const isNegReturn = ((hdr === "return %" || hdr === "return")
          && /^-\d[\d,]*%$/.test(plainVal))
          || (hdr.includes("roi") && hdr.includes("ad spend") && /^-\d/.test(plainVal));
        const cls = [baseCls, isNegReturn ? "kpi-negative-value" : ""].filter(Boolean).join(" ");
        return `<td${cls ? ` class="${cls}"` : ""}>${value}</td>`;
      }).join("");
      const rowCls = isTotalRow(r) ? ' class="kpi-row-total"' : "";
      return `<tr${rowCls}>${cells}</tr>`;
    }).join("");
    const tableClass = stackedHeads
      ? "kpi-table kpi-chart-table kpi-chart-table-stacked"
      : "kpi-table kpi-chart-table";
    return `<div class="kpi-chart-detail${stackedHeads ? " kpi-chart-detail-stacked" : ""}">
      <table class="${tableClass}">
        <thead><tr>${headCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    </div>`;
  }

  /**
   * Locked chart layout for every Guide tab:
   * chartPairGridHtml = 2 chart cards per row where paired.
   * Each card = title · plot · optional legend · detail table.
   * Data tab CSS places plot left and detail table right inside `.kpi-chart-split`.
   * Pass chartBlock() HTML only. Odd leftovers stay in the left cell of the next row.
   */
  function chartPairGridHtml(...blocks) {
    const cells = blocks.filter(Boolean);
    if (!cells.length) return "";
    return `<div class="data-chart-table-grid">${cells.join("")}</div>`;
  }

  /**
   * Required chart card title. one line, no subhead.
   * Brand: REPORTING-BRAND-GUIDE §7 + BRANDING-LAYOUT chart pattern.
   * Required: title · plot · detail table. Never a plot without a breakdown table.
   */
  function chartHeadHtml(title) {
    return chartShieldSubheadHtml(title);
  }

  function chartShieldSubheadHtml(title) {
    return `<div class="kpi-chart-shield-subhead kpi-chart-shield-title-case"><span class="kpi-section-title">${escapeHtml(title)}</span></div>`;
  }

  function chartBlock(opts) {
    const headInner = opts.head || (opts.title ? chartHeadHtml(opts.title) : "");
    const head = headInner ? `<div class="kpi-chart-head">${headInner}</div>` : "";
    const table = opts.omitTable
      ? ""
      : (opts.table
        || `<div class="kpi-chart-detail"><p class="data-inline-note">Breakdown table pending.</p></div>`);
    const focus = opts.focus ? ` data-kpi-focus="${opts.focus}"` : "";
    /* help: false skips source footnote. Otherwise helpId, then focus id. */
    const helpKey = opts.help === false ? "" : (opts.helpId || opts.focus || "");
    const help = helpKey ? kpiHelpBtn(helpKey) : "";
    const footnote = helpKey ? sourceFootnote(helpKey) : "";
    const badge = opts.corner === "wip"
      ? wipMark()
      : (opts.verified === true ? statusCorner(true) : "");
    const wipClass = opts.wip ? " kpi-chart-wip" : "";
    const extraClass = opts.cardClass ? ` ${opts.cardClass}` : "";
    /* Series key sits in the desc column above the detail table. not under the plot. */
    const legend = opts.legend
      ? `<div class="kpi-chart-series-key">${opts.legend}</div>`
      : "";
    const hasChart = opts.chart != null && String(opts.chart).trim() !== "";
    const plot = hasChart ? `<div class="kpi-chart-plot">${opts.chart}</div>` : "";
    let body;
    if (hasChart && table) {
      const splitStack = opts.splitStack ? " kpi-chart-split--stack" : "";
      const tableLeft = opts.tableLeft ? " kpi-chart-split-table-left" : "";
      const desc = `<div class="kpi-chart-desc">${legend}${table}${footnote}</div>`;
      body = opts.tableLeft
        ? `<div class="kpi-chart-split${splitStack}${tableLeft}">${desc}${plot}</div>`
        : `<div class="kpi-chart-split${splitStack}">${plot}${desc}</div>`;
    } else if (hasChart) {
      body = `${plot}${legend}${footnote}`;
    } else {
      body = `${legend}${table}${footnote}`;
    }
    const card = `<div class="kpi-chart-card${wipClass}${extraClass}"${focus}>
      ${badge}
      ${help}
      ${head}
      ${opts.afterHead || ""}
      ${body}
    </div>`;
    if (!opts.wip) return card;
    const note = opts.wipNote
      ? `<p class="kpi-chart-wip-note">${escapeHtml(opts.wipNote)}</p>`
      : `<p class="kpi-chart-wip-note">Needs better data before this chart is live.</p>`;
    return `<div class="kpi-chart-wip-shell" aria-disabled="true">
      <span class="kpi-chart-wip-banner">On hold</span>
      ${note}
      ${card}
    </div>`;
  }

  /**
   * Y-scale top must sit at least one integer above the highest data point
   * (REPORTING-BRAND-GUIDE §7. bars/lines never kiss or clip the top tick).
   */
  function axisMaxAboveData(rawMax, step) {
    const dataMax = Math.max(Number(rawMax) || 0, 0);
    const minTop = Math.floor(dataMax) + 1;
    if (step && step > 0) {
      let top = Math.ceil(minTop / step) * step;
      if (top <= dataMax) top += step;
      return Math.max(top, minTop);
    }
    return minTop;
  }

  function niceAxisMax(n) {
    const dataMax = Math.max(Number(n) || 0, 0);
    const minTop = Math.floor(dataMax) + 1;
    const v = Math.max(dataMax * 1.12, minTop, 1);
    const mag = Math.pow(10, Math.floor(Math.log10(v)));
    const norm = v / mag;
    const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
    return Math.max(nice * mag, minTop);
  }

  /** Count / $ axis max from plotted values. never equals data max, never hard-caps below data. */
  function chartAxisMax(values, step) {
    const dataMax = Math.max(0, ...values.map(v => Number(v) || 0), 0);
    if (step && step > 0) {
      /* Stepped axes used to land ~1 step above data · tall bars ate the value label. */
      const withRoom = Math.max(dataMax * 1.22, dataMax + step);
      return axisMaxAboveData(withRoom, step);
    }
    return niceAxisMax(dataMax);
  }

  /**
   * Value label Y above a bar.
   * Sit above the bar fill. Do not clamp downward into the bar when the column is tall.
   * Floor clears chart titles / top annotations so labels never sit on them.
   */
  function barLabelY(barTopY, padT, gap) {
    const g = gap == null ? 6 : gap;
    const top = Number(barTopY) || 0;
    const above = top - g;
    return Math.max(16, above);
  }

  /** Reference / target annotation sits in the top pad, never on the dashed line itself. */
  function chartTopAnnoY(padT) {
    return Math.max(14, (Number(padT) || 28) - 10);
  }

  function chartLabelRectsOverlap(a, b, pad) {
    const p = pad == null ? 3 : pad;
    return !(a.x1 + p < b.x0 || b.x1 + p < a.x0 || a.y1 + p < b.y0 || b.y1 + p < a.y0);
  }

  function chartEstimateTextWidth(text, fontSize) {
    const fs = Number(fontSize) || 12;
    return String(text || "").length * fs * 0.58 + 4;
  }

  /**
   * Place pie / donut slice labels inside a safe box.
   * Small slices stay legend-only when an outside callout would hit the title band or another label.
   */
  function placePieSliceLabels(sliceMeta, opts) {
    const o = opts || {};
    const cx = Number(o.cx) || 0;
    const cy = Number(o.cy) || 0;
    const r = Number(o.r) || 40;
    const innerR = Number(o.innerR) || 0;
    const bounds = o.bounds || { x0: 4, y0: 24, x1: 216, y1: 160 };
    const midR = (r + innerR) / 2;
    const placed = [];
    const out = [];
    sliceMeta.forEach(meta => {
      const pct = Number(meta.pct) || 0;
      if (!(pct > 0)) return;
      const lines = (meta.lines || []).filter(Boolean);
      if (!lines.length) return;
      const midA = Number(meta.midA) || 0;
      const forceOutside = Boolean(o.forceOutside);
      const preferInside =
        !forceOutside && pct >= (o.insideMinPct != null ? o.insideMinPct : 18);
      const lineFs = preferInside
        ? lines.map((_, i) => {
            if (i !== 0) return pct >= 40 ? 10.5 : 9.5;
            if (pct < 8) return 12;
            return pct >= 40 ? 15 : 13;
          })
        : lines.map((_, i) => (i === 0 ? 11 : 9));
      const blockH = lines.length * 14;
      const blockW = Math.max(
        ...lines.map((line, i) => chartEstimateTextWidth(line, lineFs[i] || 11))
      );
      const sliceBump = Number(meta.sliceIndex) || 0;
      const tryRadii = forceOutside
        ? [r + 14 + sliceBump * 5, r + 24 + sliceBump * 4, r + 32, r + 40, r + 10 + sliceBump * 3]
        : preferInside
          ? [midR, Math.max(midR - 6, innerR + 8), Math.min(r - 8, midR + 4)]
          : [r + 18, r + 26, r + 12, midR];
      let chosen = null;
      for (let i = 0; i < tryRadii.length; i++) {
        const labelR = tryRadii[i];
        let lx = cx + labelR * Math.cos(midA);
        let ly = cy + labelR * Math.sin(midA);
        lx = Math.min(bounds.x1 - blockW / 2, Math.max(bounds.x0 + blockW / 2, lx));
        ly = Math.min(bounds.y1 - blockH / 2, Math.max(bounds.y0 + blockH / 2, ly));
        const box = {
          x0: lx - blockW / 2,
          x1: lx + blockW / 2,
          y0: ly - blockH / 2,
          y1: ly + blockH / 2
        };
        const hitsEdge =
          box.x0 < bounds.x0 - 0.5
          || box.y0 < bounds.y0 - 0.5
          || box.x1 > bounds.x1 + 0.5
          || box.y1 > bounds.y1 + 0.5;
        const hitsLabel = placed.some(p => chartLabelRectsOverlap(box, p.box, 4));
        if (hitsEdge || hitsLabel) continue;
        const insideNow = labelR <= r - 2;
        if (!preferInside && insideNow && pct < 18) continue;
        chosen = { lx, ly, box, inside: insideNow, lineFs };
        break;
      }
      if (!chosen) {
        const canDrop = o.allowLegendOnly !== false;
        if (canDrop && !preferInside) return;
        const shortLines = [lines[0]];
        const shortFs = [preferInside ? 12 : 10];
        const shortH = 12;
        const shortW = chartEstimateTextWidth(shortLines[0], shortFs[0]);
        const labelR = forceOutside ? r + 12 : midR;
        let lx = cx + labelR * Math.cos(midA);
        let ly = cy + labelR * Math.sin(midA);
        lx = Math.min(bounds.x1 - shortW / 2, Math.max(bounds.x0 + shortW / 2, lx));
        ly = Math.min(bounds.y1 - shortH / 2, Math.max(bounds.y0 + shortH / 2, ly));
        const box = {
          x0: lx - shortW / 2,
          x1: lx + shortW / 2,
          y0: ly - shortH / 2,
          y1: ly + shortH / 2
        };
        const blocked = placed.some(p => chartLabelRectsOverlap(box, p.box, 4));
        if (blocked && canDrop) return;
        if (blocked) {
          ly = Math.min(bounds.y1 - shortH / 2, Math.max(bounds.y0 + shortH / 2, ly + 10));
          box.y0 = ly - shortH / 2;
          box.y1 = ly + shortH / 2;
        }
        chosen = {
          lx,
          ly,
          box,
          inside: !forceOutside,
          lineFs: shortFs,
          lines: shortLines
        };
      }
      const useLines = chosen.lines || lines;
      placed.push({ box: chosen.box });
      out.push({
        lx: chosen.lx,
        ly: chosen.ly,
        inside: chosen.inside,
        lineFs: chosen.lineFs,
        lines: useLines,
        channel: meta.channel || "",
        leads: meta.leads != null ? meta.leads : null,
        className: meta.className || "",
        fillStyle: chosen.inside
          ? (meta.insideStyle
            || "fill:#ffffff;font-weight:800")
          : (meta.outsideStyle
            || "fill:var(--gg-royal-deep,#2d1454);font-weight:800")
      });
    });
    return out;
  }

  function pieSliceLabelsSvg(placed) {
    return (placed || []).map(p => {
      const n = p.lines.length;
      const start = p.ly - ((n - 1) * 12) / 2;
      return p.lines.map((line, i) => {
        const fs = p.lineFs[i] != null ? p.lineFs[i] : 11;
        const cls = i === 0
          ? (p.className ? `${p.className}-pct` : "kpi-pie-label-pct")
          : (p.className ? `${p.className}-qty` : "kpi-pie-label-qty");
        const ch = p.channel ? String(p.channel) : "";
        const title =
          ch && i === 0
            ? `${ch} ${line}${p.leads != null ? `, ${p.leads} leads` : ""}`
            : line;
        const dataCh = ch ? ` data-channel="${escapeHtml(ch)}"` : "";
        const dataPct = i === 0 && /%$/.test(String(line)) ? ` data-pct="${escapeHtml(String(line).replace(/%$/, ""))}"` : "";
        return `<text x="${p.lx.toFixed(1)}" y="${(start + i * 12).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="${cls}"${dataCh}${dataPct} style="${p.fillStyle};font-size:${fs}px"><title>${escapeHtml(title)}</title>${escapeHtml(line)}</text>`;
      }).join("");
    }).join("");
  }

  function axisTicks(max, count) {
    const n = Math.max(2, count || 5);
    return Array.from({ length: n }, (_, i) => Math.round((max * i) / (n - 1)));
  }

  /**
   * Direct contacts for casesLeadsSpend rows.
   * `leads` on that series is already the channel stack total. do not add adsLeads/website again.
   */
  function incomingTotal(r) {
    if (!r) return null;
    if (r.leads != null) return Number(r.leads) || 0;
    const parts = [r.adsLeads, r.websiteLeads];
    if (parts.every(v => v == null)) return null;
    return parts.reduce((s, v) => s + (Number(v) || 0), 0);
  }

  /** Phone calls only (LSA + digital Search). Null when both unknown. */
  function phoneCallsTotal(r) {
    if (r.leads == null && r.adsLeads == null) return null;
    return (Number(r.leads) || 0) + (Number(r.adsLeads) || 0);
  }

  function lastCasesLeadsSpendMonths(rows, n) {
    return lastPeriods(rows, n);
  }

  function cashForMonth2026(monthLabel) {
    const key = String(monthLabel || "").replace(/\*$/, "");
    const row = (DATA.cashCollected2026Ytd || []).find(r => String(r.month || "").replace(/\*$/, "") === key);
    return row && row.credit != null ? Number(row.credit) : null;
  }

  /** Full-year dual-axis for rollup · dynamic axes from row maxima. */
  function dualAxisCasesSpendAnnualChart(rows) {
    const list = (rows || []).filter(r => r && r.month);
    if (!list.length) return "";
    const w = Math.max(920, list.length * 54 + 120);
    const h = 360;
    const pad = { l: 58, r: 78, t: 40, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const leftRaw = list.map(r => Math.max(Number(r.cases) || 0, Number(incomingTotal(r)) || 0));
    const rightRaw = list.map(r => Number(r.spend) || 0);
    const leftMax = Math.max(40, chartAxisMax(leftRaw, 5));
    const rightMax = Math.max(5000, chartAxisMax(rightRaw, 5000));
    const leftY = v => pad.t + plotH * (1 - Math.max(0, Number(v) || 0) / leftMax);
    const rightY = v => pad.t + plotH * (1 - Math.max(0, Number(v) || 0) / rightMax);
    const slot = plotW / Math.max(list.length, 1);
    const colors = { cases: "#3a1a6e", leads: "#1e3a8a", spend: "#6a5acd" };
    const barW = Math.min(22, slot * 0.22);
    const gap = 6;
    const leftTicks = axisTicks(leftMax, 5).map(t => {
      const y = leftY(t);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${t}</text>
      </g>`;
    }).join("");
    const rightTicks = axisTicks(rightMax, 5).map(t => {
      const y = rightY(t);
      const label = t === 0 ? "$0" : (t >= 1000 ? `$${Math.round(t / 1000)}k` : `$${t}`);
      return `<text x="${w - pad.r + 8}" y="${y + 4}" class="kpi-chart-axis" style="fill:${colors.spend}">${label}</text>`;
    }).join("");
    const bars = list.map((r, i) => {
      const cx = pad.l + slot * i + slot / 2;
      const leads = incomingTotal(r);
      const casesX = cx - barW - gap / 2;
      const leadsX = cx + gap / 2;
      const spendY = rightY(r.spend);
      const casesBar = (r.cases != null && r.cases > 0)
        ? `<rect x="${casesX}" y="${leftY(r.cases)}" width="${barW}" height="${pad.t + plotH - leftY(r.cases)}" rx="3" fill="${colors.cases}"/>`
        : "";
      const leadsBar = (leads != null && leads > 0)
        ? `<rect x="${leadsX}" y="${leftY(leads)}" width="${barW}" height="${pad.t + plotH - leftY(leads)}" rx="3" fill="${colors.leads}"/>`
        : "";
      return `<g>
        ${casesBar}
        ${leadsBar}
        <text x="${cx}" y="${h - 14}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(String(r.month || "").replace(/\*$/, ""))}</text>
      </g>`;
    }).join("");
    const spendPts = list.map((r, i) => {
      const cx = pad.l + slot * i + slot / 2;
      return `${cx},${rightY(r.spend)}`;
    }).join(" ");
    const spendDots = list.map((r, i) => {
      const cx = pad.l + slot * i + slot / 2;
      const cy = rightY(r.spend);
      return `<circle cx="${cx}" cy="${cy}" r="4" fill="${colors.spend}"/>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-chart-svg-wide" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026 new cases and contacts versus marketing spend by month">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${leftTicks}${rightTicks}${bars}
      <polyline points="${spendPts}" fill="none" stroke="${colors.spend}" stroke-width="3"/>
      ${spendDots}
      <text x="14" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 14 ${pad.t + plotH / 2})" class="kpi-chart-axis">Cases / contacts</text>
      <text x="${w - 12}" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(90 ${w - 12} ${pad.t + plotH / 2})" class="kpi-chart-axis" style="fill:${colors.spend}">Spend ($)</text>
    </svg>`;
  }

  function casesLeadsSpendAnnualDetailTable(rows) {
    const list = (rows || []).filter(r => r && r.month);
    if (!list.length) return "";
    return kpiDetailTable(
      ["Month", "Cases", "Lead calls", "Spend", "Spend / case"],
      list.map(r => {
        const cases = r.cases == null ? null : Number(r.cases);
        const spend = Number(r.spend) || 0;
        const leads = r.leads != null ? Number(r.leads) : null;
        const ratio = cases != null && cases > 0 ? fmtMoney(Math.round(spend / cases)) : "—";
        return [
          escapeHtml(String(r.month || "")),
          cases == null ? "—" : String(cases),
          leads == null ? "—" : String(leads),
          fmtMoney(spend),
          ratio
        ];
      })
    );
  }

  /** Dual-axis: cases + leads (left count, fixed 0–300) · marketing spend (right $). */
  function dualAxisCasesSpendChart(rows) {
    rows = lastCasesLeadsSpendMonths(rows, 4);
    const w = 980;
    const h = 360;
    const pad = { l: 58, r: 78, t: 40, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const leftMax = 300;
    const rightMax = 40000;
    const leftY = v => pad.t + plotH * (1 - Math.max(0, Number(v) || 0) / leftMax);
    const rightY = v => pad.t + plotH * (1 - Math.max(0, Number(v) || 0) / rightMax);
    const slot = plotW / Math.max(rows.length, 1);
    const colors = { cases: "#3a1a6e", leads: "#1e3a8a", spend: "#6a5acd" };
    const barW = Math.min(48, slot * 0.28);
    const gap = 10;
    const leftTicks = axisTicks(leftMax, 5).map(t => {
      const y = leftY(t);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${t}</text>
      </g>`;
    }).join("");
    const rightTicks = axisTicks(rightMax, 6).map(t => {
      const y = rightY(t);
      const label = t === 0 ? "$0" : (t >= 1000 ? `$${Math.round(t / 1000)}k` : `$${t}`);
      return `<text x="${w - pad.r + 8}" y="${y + 4}" class="kpi-chart-axis" style="fill:${colors.spend}">${label}</text>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const cx = pad.l + slot * i + slot / 2;
      const leads = incomingTotal(r);
      const casesX = cx - barW - gap / 2;
      const leadsX = cx + gap / 2;
      const spendY = rightY(r.spend);
      const barLabel = (x, value, topY) => {
        const y = barLabelY(Math.min(topY, spendY), pad.t, 10);
        return `<text x="${x + barW / 2}" y="${y}" text-anchor="middle" class="kpi-chart-total" style="fill:#111">${value}</text>`;
      };
      const casesBar = (r.cases != null && r.cases > 0)
        ? `<rect x="${casesX}" y="${leftY(r.cases)}" width="${barW}" height="${pad.t + plotH - leftY(r.cases)}" rx="3" fill="${colors.cases}"/>
           ${barLabel(casesX, r.cases, leftY(r.cases))}`
        : "";
      const leadsBar = (leads != null && leads > 0)
        ? `<rect x="${leadsX}" y="${leftY(leads)}" width="${barW}" height="${pad.t + plotH - leftY(leads)}" rx="3" fill="${colors.leads}"/>
           ${barLabel(leadsX, leads, leftY(leads))}`
        : "";
      return `<g>
        ${casesBar}
        ${leadsBar}
        <text x="${cx}" y="${h - 14}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    const spendPts = rows.map((r, i) => {
      const cx = pad.l + slot * i + slot / 2;
      return `${cx},${rightY(r.spend)}`;
    }).join(" ");
    /* Spend $ labels sit above the line, right of the contact bar, so they do not sit on the line or the counts. */
    const spendDots = rows.map((r, i) => {
      const cx = pad.l + slot * i + slot / 2;
      const cy = rightY(r.spend);
      const leadsX = cx + gap / 2;
      const spendLabel = r.spend >= 1000
        ? `$${Math.round(r.spend / 1000)}k`
        : `$${r.spend || 0}`;
      const labelY = Math.max(pad.t + 12, cy - 14);
      return `<g>
        <circle cx="${cx}" cy="${cy}" r="5" fill="${colors.spend}"/>
        <text x="${leadsX + barW + 8}" y="${labelY}" text-anchor="start" class="kpi-chart-total" style="fill:#111">${spendLabel}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-chart-svg-wide" viewBox="0 0 ${w} ${h}" role="img" aria-label="New cases and leads vs marketing spend. May through Aug* oldest to newest">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${leftTicks}${rightTicks}${bars}
      <polyline points="${spendPts}" fill="none" stroke="${colors.spend}" stroke-width="3"/>
      ${spendDots}
      <text x="14" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 14 ${pad.t + plotH / 2})" class="kpi-chart-axis">Cases / contacts</text>
      <text x="${w - 12}" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(90 ${w - 12} ${pad.t + plotH / 2})" class="kpi-chart-axis" style="fill:${colors.spend}">Spend ($)</text>
    </svg>`;
  }

  function casesLeadsSpendLegend() {
    const items = [
      { name: "New cases", color: "#3a1a6e" },
      { name: "Direct Contacts", color: "#1e3a8a" },
      { name: "Marketing spend", color: "#6a5acd" }
    ];
    return channelLegend(items);
  }

  function lsaResponsesForMonth(month) {
    const key = String(month || "").replace(/\*$/, "");
    const eff = (DATA.lsaEfficiency || []).find(r => String(r.month || "").replace(/\*$/, "") === key);
    if (eff && Number(eff.leads) > 0) return Number(eff.leads);
    const ch = findChannelMonthRow(key);
    if (ch && ch.lsa != null) return Number(ch.lsa);
    return null;
  }

  /**
   * HubSpot form submits for Search paid engagements.
   * Prefer casesLeadsSpend.websiteLeads from HS form-submit exports by Conversion Date.
   * Fall back to channelMonths hubspotForms when websiteLeads is not on file.
   */
  function hubspotFormSubmitsForPpcMonth(month) {
    const key = String(month || "").replace(/\*$/, "");
    const cls = findCasesLeadsSpendRow(key);
    if (cls && cls.websiteLeads != null && cls.websiteLeads !== "") {
      return { count: Number(cls.websiteLeads) || 0, known: true };
    }
    return channelHubspotFormsCount(findChannelMonthRow(key));
  }

  /** Search cost engagements · Call details phones plus HubSpot form submits · Kate 12/21/2026. */
  function ppcCostEngagementsForMonth(month) {
    const key = String(month || "").replace(/\*$/, "");
    const row = findCasesLeadsSpendRow(key) || {};
    const channelRow = findChannelMonthRow(key) || {};
    let phones = 0;
    let phonesKnown = false;
    if (row.adsLeads != null) {
      phones = Number(row.adsLeads) || 0;
      phonesKnown = true;
    } else if (channelRow.search != null) {
      phones = Number(channelRow.search) || 0;
      phonesKnown = true;
    }
    const forms = hubspotFormSubmitsForPpcMonth(month);
    const formCount = forms.known ? forms.count : 0;
    if (!phonesKnown && !forms.known) return null;
    return phones + formCount;
  }

  function ppcCostSpendForMonth(month, hubFee) {
    const key = String(month || "").replace(/\*$/, "");
    const row = findCasesLeadsSpendRow(key) || {};
    const channelRow = findChannelMonthRow(key) || {};
    const adsSpend = row.adsSpend != null
      ? Number(row.adsSpend) || 0
      : (channelRow.searchSpend != null ? Number(channelRow.searchSpend) || 0 : 0);
    const forms = hubspotFormSubmitsForPpcMonth(month);
    const fee = forms.known && forms.count > 0 ? Number(hubFee) || 0 : 0;
    return adsSpend + fee;
  }

  /** Website contacts for cost charts · site leads only; forms roll into Search engagements. */
  function channelWebsiteLeadsForCost(ch) {
    const web = channelWebsiteLeads(ch);
    const siteOnly = (Number(web.site) || 0) + (Number(web.ntguilt) || 0);
    const siteKnown = web.siteKnown || web.ntKnown;
    return {
      count: siteOnly,
      known: siteKnown && siteOnly > 0,
      site: web.site,
      ntguilt: web.ntguilt
    };
  }

  /** Lead Cost LSA denominator · all inbox leads · phones count as engagements · Kate 12/21/2026. */
  function lsaCostResponsesForMonth(month) {
    return lsaResponsesForMonth(month);
  }

  function costPerResponseChannelsForMonth(rows, month) {
    const row = findCasesLeadsSpendRow(month)
      || (rows || []).find(r => String(r.month || "").replace(/\*$/, "") === String(month || "").replace(/\*$/, ""));
    if (!row) return [];
    const key = String(month || "").replace(/\*$/, "");
    const channelRow = findChannelMonthRow(key) || {};
    const lsaCostResponses = lsaCostResponsesForMonth(month);
    const findlawMonthly = DATA.findlawPackage && DATA.findlawPackage.monthly != null
      ? Number(DATA.findlawPackage.monthly) || 0
      : 0;
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const channels = [];
    const pushChannel = (opts) => {
      const responses = Number(opts.responses) || 0;
      const spend = Number(opts.spend) || 0;
      const value = responses > 0 && spend > 0 ? spend / responses : null;
      const clicks = paidChannelClicksForMonth(key, opts.label);
      const cpc = paidChannelCpcFromSpend(spend, clicks);
      channels.push({
        label: opts.label,
        unit: opts.unit,
        spend,
        responses,
        value,
        clicks,
        cpc,
        color: opts.color
      });
    };
    if (lsaCostResponses != null && Number(row.lsaSpend) > 0) {
      pushChannel({
        label: "LSA",
        unit: "$/lead",
        spend: row.lsaSpend,
        responses: lsaCostResponses,
        color: CHANNEL_COLORS.LSA
      });
    }
    const ppcEng = ppcCostEngagementsForMonth(month);
    const ppcSpend = ppcCostSpendForMonth(month, hubFee);
    if (ppcEng != null && ppcEng > 0 && ppcSpend > 0) {
      pushChannel({
        label: "Search",
        unit: "$/engagement",
        spend: ppcSpend,
        responses: ppcEng,
        color: CHANNEL_COLORS.Search
      });
    }
    const yelpSpend = Number(channelRow.yelpSpend) || 0;
    const yelpLeads = Number(channelRow.yelp) || 0;
    /* Only plot Yelp when Ad spend is on file. $0 spend months draw a flat bar and look like $0/lead. */
    if (channelRow.yelp != null && yelpSpend > 0 && yelpLeads > 0) {
      pushChannel({
        label: "Yelp",
        unit: "$/lead",
        spend: yelpSpend,
        responses: yelpLeads,
        color: CHANNEL_COLORS.Yelp
      });
    }
    if (channelRow.justia != null || channelRow.justiaSpend != null) {
      const justiaLeads = Number(channelRow.justia) || 0;
      const justiaSpend = channelRow.justiaSpend != null
        ? Number(channelRow.justiaSpend) || 0
        : (justiaLeads > 0 ? Number(DATA.referralSitesMonthly) || 0 : 0);
      /* Keep Justia when Ad/$ fee or contacts are on file · Kate 10/10/2026 Lead Cost chart. */
      if (justiaSpend > 0 || justiaLeads > 0) {
        pushChannel({
          label: "Justia",
          unit: "$/contact",
          spend: justiaSpend,
          responses: justiaLeads,
          color: CHANNEL_COLORS.Justia
        });
      }
    }
    if (channelRow.findlaw != null || channelRow.findlawSpend != null || findlawMonthly > 0) {
      const findlawSpend = channelRow.findlawSpend != null
        ? Number(channelRow.findlawSpend) || 0
        : findlawMonthly;
      /* FindLaw package fee plots even at 0 leads · Cost / lead shows. until a lead lands. */
      if (findlawSpend > 0 || (channelRow.findlaw != null && Number(channelRow.findlaw) > 0)) {
        pushChannel({
          label: "FindLaw",
          unit: "$/lead",
          spend: findlawSpend,
          responses: channelRow.findlaw != null ? Number(channelRow.findlaw) || 0 : 0,
          color: CHANNEL_COLORS.FindLaw
        });
      }
    }
    const web = channelWebsiteLeadsForCost(channelRow);
    if (web.known) {
      pushChannel({
        label: "Websites",
        unit: "$/lead",
        spend: 0,
        responses: web.count,
        color: CHANNEL_COLORS.Websites
      });
    }
    return channels.filter(c => c.value == null || Number(c.value) >= 0);
  }

  function junCostPerResponseChannels(rows) {
    return costPerResponseChannelsForMonth(rows, "Jun");
  }

  function latestFullCostPerResponseChannels(rows) {
    /* Newest complete calendar month first. Aug before Jul so Yelp Ad spend months win. */
    for (const month of ["Aug", "Jul", "Jun", "May"]) {
      const channels = costPerResponseChannelsForMonth(rows, month);
      if (channels.some(c => c.value != null && Number(c.spend) > 0)) {
        return { month, channels };
      }
    }
    return { month: null, channels: [] };
  }

  /** Yelp signed-case unit cost · Aug–Sep Ad spend ÷ signed-with-fee matches. */
  function yelpCostPerSignedChannel() {
    const cv = (DATA.yelpBaseline && DATA.yelpBaseline.caseValue) || {};
    const signed = Number(cv.signedWithFee) || 0;
    const spend = cv.spendForSigned != null
      ? Number(cv.spendForSigned)
      : (DATA.channelMonths || []).reduce((sum, row) => {
          const m = String(row.month || "").replace(/\*/g, "");
          if (m === "Aug" || m === "Sep") return sum + (Number(row.yelpSpend) || 0);
          return sum;
        }, 0);
    const value = cv.costPerSigned != null
      ? Number(cv.costPerSigned)
      : (signed > 0 && spend > 0 ? spend / signed : null);
    if (value == null || !Number.isFinite(value) || signed <= 0) return null;
    return {
      label: "Yelp signed",
      chartLabel: "Yelp",
      unit: "$/signed",
      spend,
      responses: signed,
      value,
      color: "#64748b"
    };
  }

  /**
   * Tile-month average media cost per new Client.
   * Search + LSA + Yelp from channelMonths when present · else casesLeadsSpend.spend.
   */
  function avgCostPerClientChannel(monthKey) {
    const key = String(monthKey || "").replace(/\*/g, "");
    const ch = findChannelMonthRow(key) || {};
    const cls = findCasesLeadsSpendRow(key) || {};
    const cases = cls.cases != null ? Number(cls.cases) : null;
    let spend = null;
    if (ch.searchSpend != null || ch.lsaSpend != null || ch.yelpSpend != null) {
      spend = (Number(ch.searchSpend) || 0) + (Number(ch.lsaSpend) || 0) + (Number(ch.yelpSpend) || 0);
    } else if (cls.spend != null) {
      spend = Number(cls.spend) || 0;
    }
    if (cases == null || !Number.isFinite(cases) || cases <= 0) return null;
    if (spend == null || !Number.isFinite(spend) || spend <= 0) return null;
    return {
      label: "Avg",
      chartLabel: "Avg",
      unit: "$/client",
      spend,
      responses: cases,
      value: spend / cases,
      color: "#3a1a6e"
    };
  }

  const CALENDAR_MONTH_ABBREVS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  function inclusiveMonthCount(startAbbrev, endAbbrev, startYear, endYear) {
    const si = CALENDAR_MONTH_ABBREVS.indexOf(String(startAbbrev || "").replace(/\*$/, ""));
    const ei = CALENDAR_MONTH_ABBREVS.indexOf(String(endAbbrev || "").replace(/\*$/, ""));
    if (si < 0 || ei < 0) return null;
    const sy = startYear != null && Number.isFinite(Number(startYear)) ? Number(startYear) : 2026;
    const ey = endYear != null && Number.isFinite(Number(endYear)) ? Number(endYear) : 2026;
    if (sy === ey) {
      if (ei < si) return null;
      return ei - si + 1;
    }
    return (ey - sy) * 12 + (ei - si + 1);
  }

  /** Guide Lead Source date range: Feb to Nov*, 10 mo */
  function formatGuideMonthRange(input) {
    const raw = String(input || "").trim();
    if (!raw) return "—";
    if (/, \d+ mo$/.test(raw)) return raw;
    if (/^(All-time|2026 YTD|Paid \+ Organic|Organic)$/i.test(raw)) return raw;
    if (/Call Details|HubSpot|paid channels|\d+ channels$/i.test(raw)) return raw;

    let startPart = raw;
    let endPart = raw;
    if (raw.includes(" to ")) {
      const idx = raw.indexOf(" to ");
      startPart = raw.slice(0, idx).trim();
      endPart = raw.slice(idx + 4).trim();
    } else {
      return raw;
    }
    const endHasStar = endPart.endsWith("*");
    const endClean = endPart.replace(/\*$/, "").trim();
    const startTokens = startPart.split(/\s+/);
    let startAbbrev = startTokens[0].replace(/\*$/, "");
    let startYear = null;
    if (startTokens.length >= 2 && /^\d{4}$/.test(startTokens[startTokens.length - 1])) {
      startYear = Number(startTokens[startTokens.length - 1]);
      startAbbrev = startTokens[0].replace(/\*$/, "");
    } else if (CALENDAR_MONTH_ABBREVS.includes(startPart.replace(/\*$/, ""))) {
      startAbbrev = startPart.replace(/\*$/, "");
    }
    const endAbbrev = CALENDAR_MONTH_ABBREVS.includes(endClean)
      ? endClean
      : endClean.split(/\s+/)[0].replace(/\*$/, "");
    if (!CALENDAR_MONTH_ABBREVS.includes(startAbbrev) || !CALENDAR_MONTH_ABBREVS.includes(endAbbrev)) {
      return raw;
    }
    const star = endHasStar || endAbbrev === "Nov" ? "*" : "";
    const n = inclusiveMonthCount(startAbbrev, endAbbrev, startYear, 2026);
    const moSuffix = n != null ? (n === 1 ? ", 1 mo" : `, ${n} mo`) : "";
    const startLabel = startYear ? `${startAbbrev} ${startYear}` : startAbbrev;
    if (startAbbrev === endAbbrev) return `${endAbbrev}${star}${moSuffix}`;
    return `${startLabel} to ${endAbbrev}${star}${moSuffix}`;
  }

  function formatGuideMonthRangeFromList(list) {
    if (!list || !list.length) return "—";
    const first = String(list[0] || "").replace(/\*$/, "");
    const lastRaw = list[list.length - 1];
    const last = String(lastRaw || "").replace(/\*$/, "");
    const endStar = String(lastRaw || "").endsWith("*") || last === "Nov";
    const n = list.length;
    const moText = n === 1 ? "1 mo" : `${n} mo`;
    const lastLabel = endStar ? `${last}*` : last;
    if (first === last) return `${lastLabel}, ${moText}`;
    return `${first} to ${lastLabel}, ${moText}`;
  }

  /** Jan through endKey inclusive · calendar year order. */
  function monthsThroughYtd(endKey) {
    const end = String(endKey || "").replace(/\*$/, "");
    const endIdx = CALENDAR_MONTH_ABBREVS.indexOf(end);
    if (endIdx < 0) return [];
    return CALENDAR_MONTH_ABBREVS.slice(0, endIdx + 1);
  }

  /**
   * Lead Cost Per Channel YTD · sum spend ÷ sum leads Jan through tile month.
   * Do not mix Yelp $/signed or media $/client into this series.
   */
  function costPerResponseChannelsYtd(rows, endMonth) {
    const meta = tileMonthMeta();
    const endKey = String(endMonth || meta.key).replace(/\*$/, "");
    const months = monthsThroughYtd(endKey);
    const findlawMonthly = DATA.findlawPackage && DATA.findlawPackage.monthly != null
      ? Number(DATA.findlawPackage.monthly) || 0
      : 0;
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const referralFee = Number(DATA.referralSitesMonthly) || 0;
    const acc = {
      LSA: { label: "LSA", unit: "$/lead", spend: 0, responses: 0, clicks: 0, color: CHANNEL_COLORS.LSA, seen: false, months: [] },
      Search: { label: "Search", unit: "$/engagement", spend: 0, responses: 0, clicks: 0, color: CHANNEL_COLORS.Search, seen: false, months: [] },
      Yelp: { label: "Yelp", unit: "$/lead", spend: 0, responses: 0, clicks: 0, color: CHANNEL_COLORS.Yelp, seen: false, months: [] },
      Justia: { label: "Justia", unit: "$/contact", spend: 0, responses: 0, clicks: 0, color: CHANNEL_COLORS.Justia, seen: false, months: [] },
      FindLaw: { label: "FindLaw", unit: "$/lead", spend: 0, responses: 0, clicks: 0, color: CHANNEL_COLORS.FindLaw, seen: false, months: [] },
      Websites: { label: "Websites", unit: "$/lead", spend: 0, responses: 0, clicks: 0, color: CHANNEL_COLORS.Websites, seen: false, months: [] }
    };
    const pushMonth = (bucket, label) => {
      if (!label) return;
      const clean = String(label);
      if (!bucket.months.includes(clean)) bucket.months.push(clean);
    };
    for (const m of months) {
      const row = findCasesLeadsSpendRow(m)
        || (rows || []).find(r => String(r.month || "").replace(/\*$/, "") === m)
        || null;
      const channelRow = findChannelMonthRow(m) || {};
      const displayMonth = (channelRow && channelRow.month) || (row && row.month) || m;
      const lsaSpend = row && row.lsaSpend != null
        ? Number(row.lsaSpend) || 0
        : (channelRow.lsaSpend != null ? Number(channelRow.lsaSpend) || 0 : 0);
      const lsaResp = lsaCostResponsesForMonth(m);
      if (lsaSpend > 0 || (lsaResp != null && Number(lsaResp) > 0)) {
        acc.LSA.seen = true;
        acc.LSA.spend += lsaSpend;
        if (lsaResp != null) acc.LSA.responses += Number(lsaResp) || 0;
        pushMonth(acc.LSA, displayMonth);
      }
      if (row || findChannelMonthRow(m)) {
        const ppcEng = ppcCostEngagementsForMonth(m);
        const ppcSpend = ppcCostSpendForMonth(m, hubFee);
        if (ppcSpend > 0 || (ppcEng != null && ppcEng > 0)) {
          acc.Search.seen = true;
          acc.Search.spend += ppcSpend;
          if (ppcEng != null) acc.Search.responses += ppcEng;
          const searchClicks = paidChannelClicksForMonth(m, "Search");
          if (searchClicks != null) acc.Search.clicks += searchClicks;
          pushMonth(acc.Search, displayMonth);
        }
      }
      /* Directory + site channels only when channelMonths has that month. */
      if (findChannelMonthRow(m)) {
        if (channelRow.yelp != null || channelRow.yelpSpend != null) {
          const yelpSpend = Number(channelRow.yelpSpend) || 0;
          const yelpLeads = Number(channelRow.yelp) || 0;
          if (yelpSpend > 0 || yelpLeads > 0) {
            acc.Yelp.seen = true;
            acc.Yelp.spend += yelpSpend;
            acc.Yelp.responses += yelpLeads;
            const yelpClicks = paidChannelClicksForMonth(m, "Yelp");
            if (yelpClicks != null) acc.Yelp.clicks += yelpClicks;
            pushMonth(acc.Yelp, displayMonth);
          }
        }
        if (channelRow.justia != null || channelRow.justiaSpend != null) {
          const justiaLeads = channelRow.justia != null ? Number(channelRow.justia) || 0 : 0;
          const justiaSpend = channelRow.justiaSpend != null
            ? Number(channelRow.justiaSpend) || 0
            : referralFee;
          if (justiaSpend > 0 || justiaLeads > 0) {
            acc.Justia.seen = true;
            acc.Justia.spend += justiaSpend;
            acc.Justia.responses += justiaLeads;
            pushMonth(acc.Justia, displayMonth);
          }
        }
        if (channelRow.findlaw != null || channelRow.findlawSpend != null || findlawMonthly > 0) {
          const findlawSpend = channelRow.findlawSpend != null
            ? Number(channelRow.findlawSpend) || 0
            : findlawMonthly;
          const findlawLeads = channelRow.findlaw != null ? Number(channelRow.findlaw) || 0 : 0;
          if (findlawSpend > 0 || findlawLeads > 0) {
            acc.FindLaw.seen = true;
            acc.FindLaw.spend += findlawSpend;
            acc.FindLaw.responses += findlawLeads;
            pushMonth(acc.FindLaw, displayMonth);
          }
        }
        const web = channelWebsiteLeadsForCost(channelRow);
        if (web.known) {
          acc.Websites.seen = true;
          acc.Websites.responses += web.count;
          pushMonth(acc.Websites, displayMonth);
        }
      }
    }
    return ["LSA", "Search", "Yelp", "Justia", "FindLaw", "Websites"].map(key => {
      const c = acc[key];
      if (!c.seen) return null;
      /* Yelp needs YTD Ad spend so a zero-spend contact stack does not plot a flat bar. */
      if (key === "Yelp" && !(c.spend > 0)) return null;
      const value = c.responses > 0 && c.spend > 0 ? c.spend / c.responses : null;
      const clicks = c.clicks > 0 ? c.clicks : null;
      const cpc = paidChannelCpcFromSpend(c.spend, clicks);
      return {
        label: c.label,
        unit: c.unit,
        spend: c.spend,
        responses: c.responses,
        value,
        clicks,
        cpc,
        color: c.color,
        dateRange: formatGuideMonthRangeFromList(c.months)
      };
    }).filter(Boolean);
  }

  function ytdCostPerResponsePack(rows) {
    const meta = tileMonthMeta();
    return {
      month: meta.key,
      monthLabel: `YTD through ${meta.label} 2026`,
      channels: costPerResponseChannelsYtd(rows, meta.key),
      fromCompleteMonth: false,
      ytd: true
    };
  }

  function leadCostPerChannelSeries(rows) {
    const pack = ytdCostPerResponsePack(rows || DATA.casesLeadsSpend || []);
    const channels = (pack.channels || []).filter(c => {
      if (c.unit === "$/signed" || c.unit === "$/client") return false;
      if (c.label === "Yelp signed" || c.label === "Avg") return false;
      const spend = Number(c.spend) || 0;
      const responses = Number(c.responses) || 0;
      const valOk = c.value != null && Number.isFinite(Number(c.value));
      if (valOk && responses > 0 && spend > 0) return true;
      if (spend > 0) return true;
      return false;
    });
    return { pack, channels, signed: null, avg: null };
  }

  /** Sep* and other starred casesLeadsSpend rows are MTD. monthly Cost per response may fall back. */
  function isPartialCostPerResponseMonth(key) {
    const k = String(key || "").replace(/\*$/, "");
    const cls = findCasesLeadsSpendRow(k);
    if (cls && String(cls.month || "").includes("*")) return true;
    const partialKey = String((DATA.cashCollected2026Ytd || {}).partialMonthKey || "").replace(/\*$/, "");
    return !!k && partialKey === k;
  }

  function tileMonthCostPerResponsePack(rows) {
    const meta = tileMonthMeta();
    const current = costPerResponseChannelsForMonth(rows, meta.key);
    const hasUnitCost = current.some(c => c.value != null);
    if (isPartialCostPerResponseMonth(meta.key) && !hasUnitCost) {
      const full = latestFullCostPerResponseChannels(rows);
      if (full.channels.length) {
        const labels = { Aug: "August 2026", Jul: "July 2026", Jun: "June 2026", May: "May 2026" };
        return {
          month: full.month,
          monthLabel: labels[full.month] || full.month,
          channels: full.channels,
          fromCompleteMonth: true
        };
      }
    }
    return {
      month: meta.key,
      monthLabel: meta.label,
      channels: current,
      fromCompleteMonth: false
    };
  }

  function casesLeadsSpendDetailTable(rows) {
    const months = lastCasesLeadsSpendMonths(rows, 4);
    return kpiDetailTable(
      ["Period", "Spend / case", "Cases", "Spend"],
      months.map(r => {
        const cases = r.cases == null ? null : Number(r.cases);
        const spend = Number(r.spend) || 0;
        const ratio = cases != null && cases > 0 ? fmtMoney(Math.round(spend / cases)) : "—";
        return [
          escapeHtml(r.month),
          ratio,
          cases == null ? "—" : String(cases),
          fmtMoney(spend)
        ];
      })
    );
  }

  function sortChannelsByCostPerLead(channels) {
    return (channels || []).slice().sort((a, b) => {
      const av = a.value != null && Number.isFinite(Number(a.value)) ? Number(a.value) : Infinity;
      const bv = b.value != null && Number.isFinite(Number(b.value)) ? Number(b.value) : Infinity;
      return av - bv;
    });
  }

  function costPerResponseDetailTable(rows) {
    const series = leadCostPerChannelSeries(rows);
    if (!series.channels.length) return "";
    return costPerResponseDetailTableFromChannels(sortChannelsByCostPerLead(series.channels));
  }

  function costPerResponseDetailTableFromChannels(channels) {
    if (!channels || !channels.length) return "";
    const cols = [
      { label: "Channel", type: "text" },
      { label: "Date Range", type: "text" },
      { label: "YTD Leads", type: "num" },
      { label: "YTD Spend", labelHtml: "YTD<br>Spend", type: "num" },
      { label: "Cost / Lead", labelHtml: "Cost /<br>Lead", type: "num", initial: "ascending" },
      { label: "YTD Clicks", labelHtml: "YTD<br>Clicks", type: "num" },
      { label: "CPC", type: "num" }
    ];
    const body = channels.map(c => {
      const spend = Number(c.spend) || 0;
      const costSort = c.value != null && Number.isFinite(Number(c.value)) ? Number(c.value) : "";
      const clicksN = c.clicks != null && Number(c.clicks) > 0 ? Number(c.clicks) : "";
      const cpcSort = c.cpc != null && Number.isFinite(Number(c.cpc)) ? Number(c.cpc) : "";
      const sortAttrs = [
        `data-sort-0="${escapeHtml(c.label)}"`,
        `data-sort-1="${escapeHtml(String(c.dateRange || ""))}"`,
        `data-sort-2="${Number(c.responses) || 0}"`,
        `data-sort-3="${spend}"`,
        `data-sort-4="${costSort}"`,
        `data-sort-5="${clicksN}"`,
        `data-sort-6="${cpcSort}"`
      ].join(" ");
      return `<tr ${sortAttrs}>
        <td><span class="kpi-stack-swatch" style="background:${c.color}" aria-hidden="true"></span> ${escapeHtml(c.label)}</td>
        <td>${escapeHtml(c.dateRange || "—")}</td>
        <td>${String(c.responses)}</td>
        <td class="kpi-col-spend">${fmtMoney(spend)}</td>
        <td>${c.value == null ? "—" : fmtMoney(c.value)}</td>
        <td>${c.clicks != null && Number(c.clicks) > 0 ? String(c.clicks) : "—"}</td>
        <td>${c.cpc == null ? "—" : fmtCpc(c.cpc)}</td>
      </tr>`;
    }).join("");
    const headCells = cols.map((c, idx) => {
      const sortState = c.initial || "none";
      const ind = sortState === "descending" ? "↓" : (sortState === "ascending" ? "↑" : "↕");
      const labelMarkup = c.labelHtml || escapeHtml(c.label);
      const stacked = c.labelHtml ? " kpi-th-stacked" : "";
      return `<th scope="col" class="${stacked.trim()}" aria-sort="${sortState}"><button type="button" class="kpi-sort-btn" data-sort-col="${idx}" data-sort-type="${c.type}"><span class="kpi-sort-label">${labelMarkup}</span><span class="kpi-sort-ind" aria-hidden="true">${ind}</span></button></th>`;
    }).join("");
    return `<div class="kpi-chart-detail">
      <table class="kpi-table kpi-chart-table kpi-sortable-table">
        <thead><tr>${headCells}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>`;
  }

  /** Tile-month ad media: Search + LSA + Yelp + Justia + FindLaw. Not HubSpot forms fee or digital management. */
  function fmtAdSpend(n) {
    const x = Number(n);
    if (!Number.isFinite(x)) return "—";
    return "$" + x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtAdSpendWhole(n) {
    const x = Number(n);
    if (!Number.isFinite(x)) return "—";
    return "$" + Math.round(x).toLocaleString("en-US");
  }

  function fmtCpc(n) {
    const x = Number(n);
    if (!Number.isFinite(x) || x <= 0) return "—";
    return "$" + x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /** Paid clicks for CPC · Search Campaign impr/clicks export and Yelp Ad Analytics. */
  function paidChannelClicksForMonth(monthKey, channelLabel) {
    const k = String(monthKey || "").replace(/\*$/, "");
    const label = String(channelLabel || "");
    if (label === "Search") {
      const fa = DATA.funnelAds && DATA.funnelAds[k];
      if (fa && fa.clicks != null && Number(fa.clicks) >= 0) return Number(fa.clicks);
      return null;
    }
    if (label === "Yelp") {
      const ya = yelpAdAnalyticsForMonth(k);
      return ya && ya.clicks != null ? Number(ya.clicks) : null;
    }
    return null;
  }

  function paidChannelCpcFromSpend(spend, clicks) {
    const s = Number(spend);
    const c = Number(clicks);
    if (!(s > 0) || !(c > 0)) return null;
    return s / c;
  }

  /** Partial-month Ad Spend forecast. Search and LSA pace the days on file. Yelp uses live daily for remaining days when the month is still open. Justia and FindLaw are locked monthly fees. */
  const YELP_ADS_DAILY = 45;
  function tileMonthAdSpendForecast(label, actual, monthKey) {
    const key = monthKey || periodToChannelMonth(DATA.period) || "Dec";
    const daysOnFile = Math.max(1, Number(DATA.spendGoalNov && DATA.spendGoalNov.daysOnFile) || 1);
    const daysInMonth = daysInCalendarMonth(key);
    if (label === "Search" || label === "LSA" || label === "Search + LSA") {
      return actual * (daysInMonth / daysOnFile);
    }
    if (label === "Yelp") return actual + Math.max(0, daysInMonth - daysOnFile) * YELP_ADS_DAILY;
    if (label === "Justia" || label === "FindLaw") return actual;
    return null;
  }

  function novAdSpendForecast(label, actual) {
    return tileMonthAdSpendForecast(label, actual, "Nov");
  }

  function lockedChannelMonthlyFee(label) {
    if (label === "Justia") return 1500;
    if (label === "FindLaw") {
      const m =
        DATA.findlawPackage && DATA.findlawPackage.monthly != null
          ? Number(DATA.findlawPackage.monthly)
          : 924.38;
      return Number.isFinite(m) && m > 0 ? m : 924.38;
    }
    return null;
  }

  const AD_SPEND_DIRECTORY_LABEL = "Justia / FindLaw";

  function lockedDirectoryMonthlyFeeSum() {
    const j = lockedChannelMonthlyFee("Justia");
    const f = lockedChannelMonthlyFee("FindLaw");
    if (j == null && f == null) return null;
    return (Number(j) || 0) + (Number(f) || 0);
  }

  function lockedChannelGoalCell(actualText, channelLabel) {
    const fee = lockedChannelMonthlyFee(channelLabel);
    const actual = formatActualPart(actualText);
    const goalInner =
      fee != null
        ? `${formatGoalPart(fmtAdSpendWhole(fee))}${lockedFeeGoalHtml()}`
        : lockedFeeGoalHtml();
    return `<span class="kpi-mtd-forecast"><span class="kpi-mtd-line">${actual}</span><span class="kpi-goal-slash" aria-hidden="true"> / </span><span class="kpi-forecast-line">${goalInner}</span></span>`;
  }

  function lockedDirectoryGoalCell(spend) {
    const feeSum = lockedDirectoryMonthlyFeeSum();
    const goalInner =
      feeSum != null
        ? `${formatGoalPart(fmtAdSpendWhole(feeSum))}${lockedFeeGoalHtml()}`
        : lockedFeeGoalHtml();
    const spendN = Number(spend) || 0;
    if (spendN <= 0) {
      return `<span class="kpi-mtd-forecast"><span class="kpi-forecast-line">${goalInner}</span></span>`;
    }
    const actual = formatActualPart(fmtAdSpendWhole(spendN));
    return `<span class="kpi-mtd-forecast"><span class="kpi-mtd-line">${actual}</span><span class="kpi-goal-slash" aria-hidden="true"> / </span><span class="kpi-forecast-line">${goalInner}</span></span>`;
  }

  function adSpendGoalTrackHtml(channels) {
    const forecastOn = tileMonthMeta().partial;
    const videoMonthly = fmtAdSpendWhole(VIDEOGRAPHY_MONTHLY);
    const videographyRow = `<tr><th scope="row">Videography</th><td>${actualGoalCell(videoMonthly, videoMonthly)}</td></tr>`;
    const body = channels.map(c => {
      const actual = fmtAdSpendWhole(c.spend);
      if (c.label === AD_SPEND_DIRECTORY_LABEL) {
        return `<tr><th scope="row">${escapeHtml(c.label)}</th><td>${lockedDirectoryGoalCell(c.spend)}</td></tr>`;
      }
      if (!forecastOn) {
        return `<tr><th scope="row">${escapeHtml(c.label)}</th><td><span class="kpi-track-actual">${actual}</span></td></tr>`;
      }
      const forecast = novAdSpendForecast(c.label, Number(c.spend) || 0);
      if (forecast == null) {
        return `<tr><th scope="row">${escapeHtml(c.label)}</th><td><span class="kpi-track-actual">${actual}</span></td></tr>`;
      }
      return `<tr><th scope="row">${escapeHtml(c.label)}</th><td>${actualGoalCell(actual, fmtAdSpendWhole(forecast))}</td></tr>`;
    }).join("");
    return `<table class="kpi-goal-track kpi-spend-forecast-track"><tbody>${body}${videographyRow}</tbody></table>`;
  }

  function currentAdSpendPack() {
    const meta = tileMonthMeta();
    const ch = meta.ch || {};
    const cls = meta.cls || {};
    const search = ch.searchSpend != null
      ? Number(ch.searchSpend)
      : (cls.adsSpend != null ? Number(cls.adsSpend) : null);
    const lsa = ch.lsaSpend != null
      ? Number(ch.lsaSpend)
      : (cls.lsaSpend != null ? Number(cls.lsaSpend) : null);
    const yelp = ch.yelpSpend != null ? Number(ch.yelpSpend) : null;
    const justiaMtd =
      ch.justiaSpend != null && Number(ch.justiaSpend) > 0 ? Number(ch.justiaSpend) : 0;
    const findlawMtd =
      ch.findlawSpend != null && Number(ch.findlawSpend) > 0
        ? Number(ch.findlawSpend)
        : 0;
    const justia = justiaMtd;
    const findlaw = findlawMtd;
    const channels = [];
    if (search != null) {
      channels.push({ label: "Search", spend: Number(search) || 0, color: CHANNEL_COLORS.Search });
    }
    if (lsa != null) {
      channels.push({ label: "LSA", spend: Number(lsa) || 0, color: CHANNEL_COLORS.LSA });
    }
    if (yelp != null) {
      channels.push({ label: "Yelp", spend: yelp, color: CHANNEL_COLORS.Yelp });
    }
    channels.push({
      label: AD_SPEND_DIRECTORY_LABEL,
      spend: justiaMtd + findlawMtd,
      color: CHANNEL_COLORS.Justia
    });
    const monthKey = meta.key;
    channels.forEach(c => {
      if (c.label === AD_SPEND_DIRECTORY_LABEL || c.label === "LSA") {
        c.clicks = null;
        c.cpc = null;
        return;
      }
      const clicks = paidChannelClicksForMonth(monthKey, c.label);
      c.clicks = clicks;
      c.cpc = paidChannelCpcFromSpend(c.spend, clicks);
    });
    const total = channels.reduce((sum, c) => sum + (Number(c.spend) || 0), 0);
    return { meta, channels, total, search, lsa };
  }

  function adSpendByChannelChart(channels) {
    if (!channels || !channels.length) return "";
    const w = 540;
    const h = 280;
    const pad = { l: 72, r: 18, t: 44, b: 42 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const values = channels.map(c => Number(c.spend) || 0);
    const axisMax = chartAxisMax(values, 500);
    const ticks = axisTicks(axisMax, 5).map(value => {
      const y = pad.t + plotH * (1 - value / axisMax);
      const label = value >= 1000 ? `$${Math.round(value / 1000)}k` : `$${value}`;
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 10}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${label}</text>
      </g>`;
    }).join("");
    const slot = plotW / channels.length;
    const barW = Math.min(84, slot * 0.56);
    const bars = channels.map((c, i) => {
      const spend = Number(c.spend) || 0;
      const bh = spend > 0 ? Math.max(6, (plotH * spend) / axisMax) : 0;
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const bar = bh > 0
        ? `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="5" fill="${c.color}"/>`
        : `<line x1="${x}" y1="${pad.t + plotH}" x2="${x + barW}" y2="${pad.t + plotH}" stroke="${c.color}" stroke-width="4"/>`;
      return `<g>
        ${bar}
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total">${fmtAdSpend(spend)}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(c.label)}</text>
      </g>`;
    }).join("");
    const aria = channels.map(c => `${c.label} ${fmtAdSpend(c.spend)}`).join(", ");
    const axisTitleX = 16;
    const axisTitleY = pad.t + plotH / 2;
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Ad Spend by channel: ${aria}">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
      <text x="${axisTitleX}" y="${axisTitleY}" text-anchor="middle" transform="rotate(-90 ${axisTitleX} ${axisTitleY})" class="kpi-chart-axis">Ad Spend ($)</text>
    </svg>`;
  }

  function adSpendByChannelDetailTable(pack) {
    if (!pack.channels.length) return "";
    const rows = pack.channels.map(c => [
      `<span class="kpi-stack-swatch" style="background:${c.color}" aria-hidden="true"></span> ${escapeHtml(c.label)}`,
      fmtAdSpend(c.spend),
      c.cpc == null ? "—" : fmtCpc(c.cpc)
    ]);
    return kpiDetailTable(["Channel", "Spend", "CPC"], rows);
  }

  function adSpendByChannelLegend(channels) {
    return channelLegend(channels.map(c => ({ name: c.label, color: c.color })));
  }

  /** Channel activity · Ad Spend breakdown table only · Kate 11/19/2026. */
  function adSpendChannelTableHtml(pack) {
    const forecastOn = tileMonthMeta().partial;
    const headers = forecastOn
      ? ["Channel", "Spend", "CPC", "Forecast"]
      : ["Channel", "Spend", "CPC"];
    const channelRows = pack.channels.map(c => {
      const label = `<span class="kpi-stack-swatch" style="background:${c.color}" aria-hidden="true"></span> ${escapeHtml(c.label)}`;
      const spend = fmtAdSpendWhole(c.spend);
      const cpcCell = c.cpc == null ? "—" : fmtCpc(c.cpc);
      const lockedFee = c.label === "Justia" || c.label === "FindLaw";
      if (!forecastOn) return [label, spend, cpcCell];
      if (lockedFee) return [label, spend, cpcCell, lockedFeeGoalHtml()];
      const forecast = novAdSpendForecast(c.label, Number(c.spend) || 0);
      return [label, spend, cpcCell, forecast == null ? "—" : fmtAdSpendWhole(forecast)];
    });
    const totalSpend = fmtAdSpendWhole(pack.total);
    let totalRow;
    if (!forecastOn) {
      totalRow = ["Total", totalSpend, "—"];
    } else {
      const forecastTotal = pack.channels.reduce((sum, c) => {
        const lockedFee = c.label === "Justia" || c.label === "FindLaw";
        if (lockedFee) return sum + (Number(c.spend) || 0);
        const forecast = novAdSpendForecast(c.label, Number(c.spend) || 0);
        return sum + (forecast == null ? 0 : forecast);
      }, 0);
      totalRow = ["Total", totalSpend, "—", fmtAdSpendWhole(forecastTotal)];
    }
    return kpiDetailTable(headers, [totalRow].concat(channelRows));
  }

  function adSpendChannelActivityRowHtml() {
    const pack = currentAdSpendPack();
    if (!pack.channels.length) return "";
    const asOf = resolveTileAsOf("ad-spend-by-channel");
    const total = fmtAdSpendWhole(pack.total);
    return `<div class="data-chart-table-side data-chart-ad-spend-row">
      <div class="kpi-chart-card${periodFreshClass(true, true, total, "ad-spend-by-channel", asOf)}" data-kpi-focus="ad-spend-by-channel">
        ${periodFreshMark(true, true, total, asOf, null, "ad-spend-by-channel")}
        ${kpiHelpBtn("ad-spend-by-channel")}
        <div class="kpi-chart-head">${chartHeadHtml("Ad Spend by Channel")}</div>
        <div class="kpi-chart-detail">${adSpendChannelTableHtml(pack)}</div>
      </div>
    </div>`;
  }

  function adSpendStatCardHtml() {
    const pack = currentAdSpendPack();
    if (!pack.channels.length) return "";
    const total = fmtAdSpendWhole(pack.total);
    const asOf = resolveTileAsOf("ad-spend-by-channel");
    return `<button type="button" class="kpi-goal-card kpi-ad-spend-tile${periodFreshClass(true, true, total, "ad-spend-by-channel", asOf)}" data-kpi-focus="ad-spend-by-channel" aria-label="Ad Spend ${total} · ${pack.meta.label}">
      ${periodFreshMark(true, true, total, asOf, null, "ad-spend-by-channel")}
      ${kpiHelpBtn("ad-spend-by-channel")}
      <div class="kpi-goal-visual kpi-ad-spend-hero">
        ${kpiCardTitle("Ad Spend")}
        ${metricWithDeltaHtml(`<span class="kpi-stat-val">${total}</span>`, null)}
        <span class="kpi-stat-label">${escapeHtml(pack.meta.full)}</span>
      </div>
      ${adSpendGoalTrackHtml(pack.channels)}
    </button>`;
  }

  /** Tile-month Search + LSA + Yelp vs monthly variable media cap. */
  function spendGoalNovPack() {
    const cfg = DATA.spendGoalNov || {};
    const monthKey = periodToChannelMonth(DATA.period) || cfg.monthKey || "Dec";
    const meta = tileMonthMeta();
    const ch = findChannelMonthRow(monthKey) || {};
    const search = ch.searchSpend != null ? Number(ch.searchSpend) : null;
    const lsa = ch.lsaSpend != null ? Number(ch.lsaSpend) : null;
    const yelp = ch.yelpSpend != null ? Number(ch.yelpSpend) : null;
    const channels = [
      { label: "Search", spend: search, color: CHANNEL_COLORS.Search },
      { label: "LSA", spend: lsa, color: CHANNEL_COLORS.LSA },
      { label: "Yelp", spend: yelp, color: CHANNEL_COLORS.Yelp }
    ];
    const spend = channels.reduce((sum, c) => sum + (Number.isFinite(c.spend) ? c.spend : 0), 0);
    const goal = Number(cfg.goal) || 20000;
    const daysInMonth = daysInCalendarMonth(monthKey);
    const daysOnFile = meta.partial
      ? Math.max(1, Number(cfg.daysOnFile) || 1)
      : daysInMonth;
    const projected = spend * (daysInMonth / daysOnFile);
    const left = goal - spend;
    const over = spend > goal;
    return {
      channels,
      spend,
      goal,
      left,
      projected,
      over,
      daysOnFile,
      daysInMonth,
      monthLabel: meta.label || monthKey,
      partial: meta.partial || /\*/.test(String(ch.month || ""))
    };
  }

  function spendGoalNovTargetBar(pack) {
    return barWithTargetChart(
      [{ label: "Spend", value: pack.spend, color: pack.over ? undefined : "#c45c26" }],
      {
        target: pack.goal,
        lowerIsBetter: true,
        compact: true,
        height: 150,
        width: 220,
        fullCategoryLabels: true,
        ariaLabel: `${pack.monthLabel || "Month"} spend ${fmtAdSpend(pack.spend)} vs goal ${fmtAdSpend(pack.goal)}`
      }
    );
  }

  function spendGoalNovCardHtml() {
    const pack = spendGoalNovPack();
    if (!Number.isFinite(pack.spend) && !pack.channels.some(c => Number.isFinite(c.spend))) return "";
    const spendVal = fmtAdSpend(pack.spend);
    const asOf = resolveTileAsOf("spend-goal-nov") || (DATA.spendGoalNov && DATA.spendGoalNov.asOf);
    const alertClass = pack.over ? " kpi-stat-attention" : "";
    const leftLabel = pack.left >= 0 ? "Left" : "Over";
    const leftVal = fmtAdSpend(Math.abs(pack.left));
    const pacePct = Math.round((pack.spend / (pack.goal || 1)) * 100);
    const monthTitle = pack.monthLabel ? `Spend / Goal · ${pack.monthLabel}` : "Spend / Goal";
    const track = [
      ["Spend", actualGoalCell(spendVal, fmtAdSpend(pack.goal))],
      [leftLabel, leftVal, "actual"],
      ["Projected", `<span class="kpi-track-actual">${fmtAdSpend(pack.projected)}</span>`, "actual"],
      ["Of goal", `${pacePct}%`, "actual"],
      ...pack.channels.map(c => [
        escapeHtml(c.label),
        Number.isFinite(c.spend) ? `<span class="kpi-track-actual">${fmtAdSpend(c.spend)}</span>` : "—",
        "actual"
      ])
    ];
    return `<button type="button" class="kpi-goal-card kpi-stat-target-bar${alertClass}${periodFreshClass(true, true, spendVal, "spend-goal-nov", asOf)}" data-kpi-focus="spend-goal-nov" aria-label="Spend Goal ${spendVal} · Goal ${fmtAdSpend(pack.goal)} · projected ${fmtAdSpend(pack.projected)}">
      ${periodFreshMark(true, true, spendVal, asOf, null, "spend-goal-nov")}
      ${kpiHelpBtn("spend-goal-nov")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle(monthTitle)}
        ${metricWithDeltaHtml(spendGoalNovTargetBar(pack) || `<span class="kpi-stat-val">${spendVal}</span>`, null)}
        ${heroActualGoalLabel(spendVal, fmtAdSpend(pack.goal))}
      </div>
      ${goalTrackRows(track)}
    </button>`;
  }

  function newCasesContactsSpendChartBlockHtml() {
    const rows = DATA.casesLeadsSpend || [];
    if (!rows.length) return "";
    return chartBlock({
      helpId: "cases-leads-spend",
      title: "New Cases, Contacts & Spend",
      chart: dualAxisCasesSpendChart(rows),
      legend: casesLeadsSpendLegend(),
      table: `${casesLeadsSpendDetailTable(rows)}${sourceFootnote("cases-leads-spend")}`
    });
  }

  function netLeadShareSearchClickConversion() {
    const months = DATA.channelMonths || [];
    const funnel = DATA.funnelAds || {};
    const pack = DATA.searchClickConversion || {};
    const monthKeys = new Set(
      months.map(m => String(m.month || "").replace(/\*$/, "")).filter(Boolean)
    );
    let clicks = 0;
    let clicksKnown = false;
    monthKeys.forEach(key => {
      const row = funnel[key];
      if (!row || row.clicks == null) return;
      const n = Number(row.clicks);
      if (Number.isFinite(n) && n > 0) {
        clicks += n;
        clicksKnown = true;
      }
    });
    let calls = 0;
    let callsKnown = false;
    months.forEach(m => {
      if (m.search == null) return;
      calls += Number(m.search) || 0;
      callsKnown = true;
    });
    const formsRaw = pack.ppcFormSubmits;
    const forms = formsRaw != null && Number.isFinite(Number(formsRaw)) ? Number(formsRaw) : null;
    const stepPct = (part, whole) =>
      part != null && whole > 0 ? `${((Number(part) / whole) * 100).toFixed(1)}%` : "—";
    return {
      windowLabel: pack.windowLabel || "May through Nov*",
      clicks: clicksKnown ? clicks : null,
      calls: callsKnown ? calls : null,
      forms,
      callPct: clicksKnown && callsKnown ? stepPct(calls, clicks) : "—",
      formPct: clicksKnown && forms != null ? stepPct(forms, clicks) : "—",
      convertPct:
        clicksKnown && callsKnown && forms != null ? stepPct(calls + forms, clicks) : "—",
      formsNote: pack.ppcFormSubmitsNote || ""
    };
  }

  function netLeadShareChartCardHtml() {
    const months = DATA.channelMonths || [];
    const casesSpend = DATA.casesLeadsSpend || [];
    const funnel = DATA.funnelAds || {};
    const yelp = DATA.yelpBaseline || {};
    const ref = DATA.referralSourceContacts || {};
    const conf = DATA.leadSourceConfirmed || {};
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const sumKey = (rows, key) => rows.reduce((s, r) => s + (Number(r[key]) || 0), 0);
    const sumObjVals = obj => Object.values(obj || {}).reduce((s, v) => s + (Number(v) || 0), 0);
    const searchPaidVol = sumSearchPaidEngagementsAcrossMonths(months, { fromMonth: "May" });
    const searchImpr = Object.values(funnel).reduce((s, f) => s + (f && Number(f.impressions) ? Number(f.impressions) : 0), 0);
    const searchClicks = Object.values(funnel).reduce((s, f) => s + (f && Number(f.clicks) ? Number(f.clicks) : 0), 0);
    const yelpImpr = sumObjVals(yelp.adImpressionsByMonth);
    const yelpClicks = sumObjVals(yelp.adClicksByMonth);
    const gaWebByMonth = (DATA.gaWebsiteFunnel && DATA.gaWebsiteFunnel.byMonth) || {};
    const webViews = Object.values(gaWebByMonth).reduce((s, r) => s + (r && Number(r.views) ? Number(r.views) : 0), 0);
    const webUsers = Object.values(gaWebByMonth).reduce((s, r) => s + (r && Number(r.users) ? Number(r.users) : 0), 0);
    const hubMonths = months.filter(m => !/^May\b/i.test(String(m.month || ""))).length;
    const defs = [
      {
        name: "LSA",
        color: CHANNEL_COLORS.LSA,
        count: sumKey(months, "lsa"),
        impressions: null,
        clicks: null,
        revenue: ref.lsa && ref.lsa.trustSum != null ? Number(ref.lsa.trustSum) : null,
        clients: ref.lsa && ref.lsa.trustClients != null ? Number(ref.lsa.trustClients) : 0,
        spend: sumKey(casesSpend, "lsaSpend") || sumKey(months, "lsaSpend")
      },
      {
        name: "Search",
        color: CHANNEL_COLORS.Search,
        count: searchPaidVol.known ? searchPaidVol.count : sumKey(months, "search"),
        impressions: searchImpr > 0 ? searchImpr : null,
        clicks: searchClicks > 0 ? searchClicks : null,
        revenue:
          ref.searchPpcPaidCaptureOnly && ref.searchPpcPaidCaptureOnly.trustSum != null
            ? Number(ref.searchPpcPaidCaptureOnly.trustSum)
            : ref.googleAds && ref.googleAds.trustSum != null
              ? Number(ref.googleAds.trustSum)
              : null,
        clients:
          ref.searchPpcPaidCaptureOnly && ref.searchPpcPaidCaptureOnly.trustClients != null
            ? Number(ref.searchPpcPaidCaptureOnly.trustClients)
            : ref.googleAds && ref.googleAds.trustClients != null
              ? Number(ref.googleAds.trustClients)
              : 0,
        spend: sumKey(casesSpend, "adsSpend") || sumKey(months, "searchSpend")
      },
      {
        name: "Websites",
        color: CHANNEL_COLORS.Websites,
        count: months.reduce((s, m) => s + channelSiteOnlyLeads(m), 0),
        impressions: webViews > 0 ? webViews : (DATA.ga4Ntguilt && DATA.ga4Ntguilt.views != null ? Number(DATA.ga4Ntguilt.views) : null),
        clicks: webUsers > 0 ? webUsers : null,
        revenue: conf.website && conf.website.trustSum != null ? Number(conf.website.trustSum) : null,
        clients: conf.website && conf.website.trustClients != null ? Number(conf.website.trustClients) : 0,
        spend: hubFee * hubMonths
      },
      {
        name: "Yelp",
        color: CHANNEL_COLORS.Yelp,
        count: sumKey(months, "yelp"),
        impressions: yelpImpr > 0 ? yelpImpr : null,
        clicks: yelpClicks > 0 ? yelpClicks : null,
        revenue: conf.yelp && conf.yelp.trustSum != null ? Number(conf.yelp.trustSum) : (ref.yelp && ref.yelp.trustSum != null ? Number(ref.yelp.trustSum) : null),
        clients: conf.yelp && conf.yelp.trustClients != null ? Number(conf.yelp.trustClients) : (ref.yelp && ref.yelp.trustClients != null ? Number(ref.yelp.trustClients) : 0),
        spend: sumKey(months, "yelpSpend")
      },
      {
        name: "FindLaw",
        color: CHANNEL_COLORS.FindLaw,
        count: sumKey(months, "findlaw"),
        impressions: DATA.findlawPackage && DATA.findlawPackage.impressions != null ? Number(DATA.findlawPackage.impressions) : null,
        clicks: DATA.findlawPackage && DATA.findlawPackage.clicks != null ? Number(DATA.findlawPackage.clicks) : null,
        revenue: conf.findlaw && conf.findlaw.trustSum != null ? Number(conf.findlaw.trustSum) : (ref.findlaw && ref.findlaw.trustSum != null ? Number(ref.findlaw.trustSum) : null),
        clients: conf.findlaw && conf.findlaw.trustClients != null ? Number(conf.findlaw.trustClients) : (ref.findlaw && ref.findlaw.trustClients != null ? Number(ref.findlaw.trustClients) : 0),
        spend: sumKey(months, "findlawSpend")
      },
      {
        name: "Justia",
        color: CHANNEL_COLORS.Justia,
        count: sumKey(months, "justia"),
        impressions: null,
        clicks: null,
        revenue: 0,
        clients: conf.justia && conf.justia.trustClients != null ? Number(conf.justia.trustClients) : 0,
        spend: sumKey(months, "justiaSpend")
      }
    ];
    const raw = defs
      .filter(s => s.count > 0 || s.spend > 0)
      .sort((a, b) => b.count - a.count);
    const totalLeads = raw.reduce((sum, s) => sum + s.count, 0);
    if (!totalLeads) return "";
    const exact = raw.map(s => (s.count / totalLeads) * 100);
    const floors = exact.map(v => Math.floor(v));
    let rem = 100 - floors.reduce((sum, v) => sum + v, 0);
    const order = exact
      .map((v, i) => ({ i, frac: v - floors[i] }))
      .sort((a, b) => b.frac - a.frac);
    for (let k = 0; k < rem && k < order.length; k++) {
      floors[order[k].i] += 1;
    }
    const segments = raw.map((s, i) => ({ ...s, pct: floors[i] }));
    const segmentsForPie = NET_LEAD_SHARE_PIE_ORDER.map(name => segments.find(s => s.name === name)).filter(Boolean);
    const fmtInt = n => (n == null ? "—" : Math.round(n).toLocaleString("en-US"));
    const fmtMoneyCell = n => (n != null && Number.isFinite(n) ? fmtMoney(Math.round(n)) : "—");
    const trustPackByName = {
      Search: "googleAds",
      Websites: "website",
      Yelp: "yelp",
      FindLaw: "findlaw",
      Justia: "justia"
    };
    let totalContracted = 0;
    let totalContractedKnown = false;
    let totalEst = 0;
    let totalEstKnown = false;
    const leadShareRows = segments.map(s => {
      let avgFee = null;
      let trustSum = s.revenue != null && Number.isFinite(Number(s.revenue)) ? Number(s.revenue) : null;
      if (s.name === "LSA") {
        const lsaPack = conf.lsa || ref.lsa || {};
        const trustClients = Number(
          lsaPack.trustClients != null ? lsaPack.trustClients : lsaPack.withMoney
        );
        const lsaTrust = Number(lsaPack.trustSum);
        if (Number.isFinite(lsaTrust)) trustSum = lsaTrust;
        if (trustClients > 0 && Number.isFinite(lsaTrust)) avgFee = lsaTrust / trustClients;
      } else {
        avgFee = netLeadShareAvgCollectedFromNewest(s.name, months, conf, ref);
        const packKey = trustPackByName[s.name];
        if (packKey) {
          const packTrust = netLeadShareChannelTrustSum(packKey, months);
          if (packTrust != null) trustSum = packTrust;
        }
        if (s.name === "FindLaw" && conf.findlaw && Number(conf.findlaw.trustSum)) {
          trustSum = Number(conf.findlaw.trustSum);
        }
        if (s.name === "Yelp" && conf.yelp && Number(conf.yelp.trustSum)) {
          trustSum = Number(conf.yelp.trustSum);
        }
      }
      const rawFee = netLeadShareChannelContractedFee(s.name, months, conf, ref);
      const contracted =
        rawFee != null && rawFee > 0
          ? rawFee
          : trustSum != null && trustSum > 0
            ? trustSum
            : null;
      const avgContracted = netLeadShareChannelAvgContractedFee(s.name, months, conf, ref);
      const quotedForEst = netLeadShareQuotedFeeForEst(s.name, months, conf, ref);
      const est = quotedForEst != null ? netLeadShareEstCollected(quotedForEst) : null;
      if (contracted != null) {
        totalContracted += contracted;
        totalContractedKnown = true;
      }
      if (est != null) {
        totalEst += est;
        totalEstKnown = true;
      }
      return [
        `<span class="kpi-stack-swatch" style="background:${s.color}" aria-hidden="true"></span> ${escapeHtml(s.name)}`,
        fmtInt(s.count),
        fmtMoneyCell(contracted),
        fmtMoneyCell(est),
        fmtMoneyCell(avgContracted),
        fmtMoneyCell(avgFee)
      ];
    });
    leadShareRows.push([
      '<span class="kpi-table-total">Total</span>',
      `<span class="kpi-table-total">${fmtInt(totalLeads)}</span>`,
      `<span class="kpi-table-total">${totalContractedKnown ? fmtMoneyCell(totalContracted) : "—"}</span>`,
      `<span class="kpi-table-total">${totalEstKnown ? fmtMoneyCell(totalEst) : "—"}</span>`,
      '<span class="kpi-table-total">—</span>',
      '<span class="kpi-table-total">—</span>'
    ]);
    const netLeadShareFeeColFlag =
      "Matched-case fee totals sit beside full channel lead counts. Search Trust YTD follows paid capture on Contact_12-22-2026. LSA match charts follow lsaMatchedCases as of 12/22/2026; re-run compute-lsa-matched-cases.mjs when inbox or Contact moves.";
    const leadShareTable = kpiDetailTable(
      [
        "Channel",
        "Leads",
        "Total<br>Contracted Fee",
        "Est.<br>Collectible",
        "Avg<br>Contracted Fee",
        "Avg<br>Collected"
      ],
      leadShareRows,
      {
        stackedHeads: true,
        flaggedCols: [{ match: "total contracted fee", note: netLeadShareFeeColFlag }]
      }
    );
    return chartBlock({
      helpId: "net-lead-share",
      title: "Net Lead Share",
      chart: donutChart(segmentsForPie, { hideLegend: true, showPctLabels: true, fullPie: true }),
      table: leadShareTable,
      cardClass: "kpi-chart-card-lead-share"
    });
  }

  /** Live Channel Activity top charts · Sales Funnel only. Net Lead Share is on guide-staging-dashboard.html. */
  function channelActivityTopChartsHtml() {
    const funnel = salesCostFunnelChartBlockHtml();
    if (!funnel) return "";
    return `<div class="data-chart-channel-funnel-row">${funnel}</div>`;
  }

  function channelActivitySectionHtml() {
    const body = casesLeadsSpendSectionHtml();
    if (!body) return "";
    return `<section class="kpi-section kpi-section-static" data-feedback-id="section-cases-leads-spend" data-feedback-label="#05 Key Channel Activity">
      ${kpiSectionStaticHead("Channel Activity")}
      <div class="kpi-section-body">
        ${body}
      </div>
    </section>`;
  }

  function casesLeadsSpendSectionHtml() {
    const rows = DATA.casesLeadsSpend || [];
    if (!rows.length) return "";
    const stackReady = channelLeadTotal(findChannelMonthRow(periodToChannelMonth(DATA.period))) != null;
    const stackVal = stackReady ? "ok" : "—";
    const stackAsOf = resolveTileAsOf("#01");
    /* One freshness mark on the panel. never also on nested chart cards. */
    return `<article class="kpi-split-panel data-chart-table-panel${periodFreshClass(stackReady, stackReady, stackVal, "#01", stackAsOf)}" data-feedback-id="section-cases-leads-spend" data-feedback-label="#05 Key Channel Activity">
      ${periodFreshMark(stackReady, stackReady, stackVal, stackAsOf, null, "#01")}
      ${kpiHelpBtn("cases-leads-spend")}
      <div class="kpi-split-panel-body">
        ${channelActivityTopChartsHtml()}
      </div>
      ${kpiRefMark("#05")}
    </article>`;
  }

  function leadSourceLeadCostYtdHtml() {
    const series = leadCostPerChannelSeries(DATA.casesLeadsSpend || []);
    if (!series.channels.length) return "";
    const channels = sortChannelsByCostPerLead(series.channels);
    return lsCard(
      "Lead Cost Per Channel YTD",
      `<div class="ls-chart-split ls-chart-split-table-left">
        <div class="ls-chart-desc">${costPerResponseDetailTableFromChannels(channels)}</div>
        <div class="ls-chart-plot">${costPerResponseChart(channels)}</div>
      </div>`,
      { verified: true, asOf: "2026-12-22" }
    );
  }

  function leadSourceLeadsByChannelHtml() {
    const chart = stackedLeadsByMonthChart(
      leadsByMonthFromChannels(DATA.channels, { useChannelMonths: true }),
      { axisMax: 300, step: 100 }
    );
    if (!chart) return "";
    return lsCard(
      "Leads By Channel Per Month",
      `<div class="ls-chart-split ls-chart-split-wide-table ls-leads-by-month-split">
        <div class="ls-chart-plot">${chart}</div>
        <div class="ls-chart-desc">${channelsDetailTable(DATA.channels)}</div>
        <div class="ls-chart-split-foot">${sourceFootnote("#01")}</div>
      </div>`,
      { verified: true, asOf: "2026-12-22" }
    );
  }

  function leadSourceCallsFormsLineSectionHtml() {
    const rows = channelCallsFormsLineSeries();
    const chart = channelCallsFormsLineChart(rows);
    if (!chart) return "";
    const asOf = resolveTileAsOf("#01") || "2026-12-22";
    return `<section class="kpi-section kpi-section-static kpi-verified" data-feedback-id="section-channel-calls-forms-line" data-feedback-label="Calls and forms by channel">
      ${statusCorner(true)}
      ${kpiSectionStaticHead(
        "Calls and Forms by Channel",
        "Monthly phones and HubSpot form submits from channelMonths. Search phones are Call details Search campaigns. Form submits use the same HubSpot form count as Lead Calls and roll into Paid Search on the stack. LSA is leads-inbox received. Yelp, Justia, and FindLaw follow channelMonths contact definitions."
      )}
      <div class="kpi-section-body">
        ${lsCard(
          "Monthly Trend",
          `<div class="ls-chart-split ls-chart-split-table-left ls-calls-forms-line-split">
            <div class="ls-chart-plot">${chart}</div>
            <div class="ls-chart-desc">${channelCallsFormsLineTable(rows)}</div>
            <div class="ls-chart-split-foot"><p class="data-inline-note">${sourceFootnote("#01")}</p></div>
          </div>`,
          { verified: true, asOf }
        )}
      </div>
    </section>`;
  }

  function costPerResponseChart(channels) {
    if (!channels || !channels.length) return "";
    const ordered = sortChannelsByCostPerLead(channels);
    const w = 540;
    const h = 300;
    const pad = { l: 84, r: 18, t: 44, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const numericValues = ordered
      .map(c => Number(c.value))
      .filter(value => Number.isFinite(value) && value >= 0);
    const dataPeak = Math.max(0, ...numericValues);
    let axisMax = chartAxisMax(numericValues, 100);
    if (axisMax > 600) axisMax = 600;
    if (axisMax <= dataPeak) axisMax = chartAxisMax(numericValues, 50);
    const ticks = axisTicks(axisMax, 5).map(value => {
      const y = pad.t + plotH * (1 - value / axisMax);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 10}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">$${value}</text>
      </g>`;
    }).join("");
    const slot = plotW / ordered.length;
    const barW = Math.min(84, slot * 0.56);
    const bars = ordered.map((c, i) => {
      const numericValue = Number(c.value);
      const hasValue = c.value != null && Number.isFinite(numericValue);
      const bh = hasValue && numericValue > 0
        ? Math.max(6, (plotH * numericValue) / axisMax)
        : 0;
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const valueLabel = hasValue ? fmtMoney(numericValue) : "—";
      const bar = bh > 0
        ? `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="5" fill="${c.color}"/>`
        : `<line x1="${x}" y1="${pad.t + plotH}" x2="${x + barW}" y2="${pad.t + plotH}" stroke="${c.color}" stroke-width="4"/>`;
      return `<g>
        ${bar}
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total">${valueLabel}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(c.chartLabel || c.label)}</text>
      </g>`;
    }).join("");
    const aria = ordered.map(c => `${c.label} ${c.value == null ? "unavailable" : fmtMoney(c.value)} per lead`).join(", ");
    const axisTitleX = 18;
    const axisTitleY = pad.t + plotH / 2;
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Lead Cost per Channel, lowest to highest: ${aria}">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
      <text x="${axisTitleX}" y="${axisTitleY}" text-anchor="middle" transform="rotate(-90 ${axisTitleX} ${axisTitleY})" class="kpi-chart-axis">Cost per lead ($)</text>
    </svg>`;
  }

  function junCostPerResponseChart(rows) {
    const pack = tileMonthCostPerResponsePack(rows);
    return costPerResponseChart(pack.channels);
  }

  /**
   * Sales Funnel. tapered volume bands + unit-cost accordion.
   * Follows KPI tile month. Direct contacts = Search + LSA + Websites + Yelp + Justia + FindLaw.
   * Websites = pav.law site + ntguilt.com site only. HubSpot form submits roll into Search · Kate 12/21/2026.
   * Search leg prefers funnelAds.phoneCalls when set, else channelMonths.search, plus form submits.
   * Brand colors only.
   */
  function salesCostFunnelContactParts(meta) {
    const m = meta || tileMonthMeta();
    const ch = m.ch || {};
    const ads = (DATA.funnelAds && DATA.funnelAds[m.key]) || {};
    const searchFromAds = ads.phoneCalls != null ? Number(ads.phoneCalls) : null;
    const searchFromCh = ch.search != null ? Number(ch.search) : null;
    const phones = searchFromAds != null ? searchFromAds : (searchFromCh != null ? searchFromCh : 0);
    const phonesKnown = searchFromAds != null || searchFromCh != null;
    const ppcForms = hubspotFormSubmitsForPpcMonth(m.key);
    const forms = ppcForms.known ? ppcForms.count : 0;
    const search = phones + (ppcForms.known ? forms : 0);
    const searchKnown = phonesKnown || ppcForms.known;
    const siteOnly = channelSiteOnlyLeads(ch);
    const siteKnown = ch && (ch.pavLawWebsite != null || ch.ntguiltWebsite != null);
    const lsa = ch.lsa != null ? Number(ch.lsa) || 0 : 0;
    const lsaKnown = ch.lsa != null;
    const yelp = ch.yelp != null ? Number(ch.yelp) || 0 : 0;
    const yelpKnown = ch.yelp != null;
    const justia = ch.justia != null ? Number(ch.justia) || 0 : 0;
    const justiaKnown = ch.justia != null;
    const findlaw = ch.findlaw != null ? Number(ch.findlaw) || 0 : 0;
    const findlawKnown = ch.findlaw != null;
    const known = searchKnown || siteKnown || lsaKnown || yelpKnown || justiaKnown || findlawKnown;
    const total = search + siteOnly + lsa + yelp + justia + findlaw;
    return {
      search,
      forms: ppcForms.known ? forms : 0,
      websites: siteOnly,
      lsa,
      yelp,
      justia,
      findlaw,
      site: ch && ch.pavLawWebsite != null ? Number(ch.pavLawWebsite) || 0 : 0,
      total,
      known,
      searchKnown,
      formsKnown: ppcForms.known,
      websitesKnown: siteKnown,
      lsaKnown,
      yelpKnown,
      justiaKnown,
      findlawKnown,
      siteKnown
    };
  }

  const SALES_FUNNEL_CHANNEL_COLORS = CHANNEL_COLORS;
  /** Sales Funnel only · one black band for directory partners. */
  const SALES_FUNNEL_DIRECTORY_LABEL = "Justia / FindLaw";
  const SALES_FUNNEL_DIRECTORY_COLOR = "#1a1a1a";
  const SALES_FUNNEL_RANK_CHANNELS = ["Search", "Websites", "Yelp", "Referral"];

  function salesFunnelStageSliceMap(stage) {
    const map = new Map();
    ((stage && stage.slices) || []).forEach(s => {
      if (s && s.label) map.set(s.label, s);
    });
    return map;
  }

  function salesFunnelRankChannelColor(label) {
    if (label === SALES_FUNNEL_DIRECTORY_LABEL) return SALES_FUNNEL_DIRECTORY_COLOR;
    if (label === "Other") return CHANNEL_COLORS.Other;
    return SALES_FUNNEL_CHANNEL_COLORS[label] || CHANNEL_COLORS[label] || CHANNEL_COLORS.Other;
  }

  function salesFunnelRankChannelLabel(label) {
    if (label === "Other") return salesFunnelLegendDisplayLabel("Other");
    return label;
  }

  function salesFunnelMergeJustiaFindlawSlices(slices) {
    if (!Array.isArray(slices) || !slices.length) return [];
    let dirSum = 0;
    const out = [];
    slices.forEach(s => {
      if (!s || !s.label) return;
      if (s.label === "Justia" || s.label === "FindLaw") {
        dirSum += Number(s.value) || 0;
        return;
      }
      out.push(s);
    });
    if (dirSum > 0) {
      const yelpIdx = out.findIndex(s => s.label === "Yelp");
      const at = yelpIdx >= 0 ? yelpIdx + 1 : out.length;
      out.splice(at, 0, {
        label: SALES_FUNNEL_DIRECTORY_LABEL,
        value: dirSum,
        color: SALES_FUNNEL_DIRECTORY_COLOR
      });
    }
    return out;
  }

  function salesCostFunnelChannelSlices(byChannel) {
    if (!byChannel || typeof byChannel !== "object") return [];
    const order = ["Search", "LSA", "Websites", "Yelp", "Justia", "FindLaw", "Referral", "Other"];
    const slices = order
      .filter(k => Number(byChannel[k]) > 0)
      .map(k => ({ label: k, value: Number(byChannel[k]), color: SALES_FUNNEL_CHANNEL_COLORS[k] || CHANNEL_COLORS.Other }));
    return salesFunnelMergeJustiaFindlawSlices(slices);
  }

  function salesCostFunnelContactSlices(parts) {
    if (!parts || !parts.known) return [];
    const defs = [
      { key: "search", label: "Search", color: SALES_FUNNEL_CHANNEL_COLORS.Search, known: parts.searchKnown },
      { key: "lsa", label: "LSA", color: SALES_FUNNEL_CHANNEL_COLORS.LSA, known: parts.lsaKnown },
      { key: "websites", label: "Websites", color: SALES_FUNNEL_CHANNEL_COLORS.Websites, known: parts.websitesKnown },
      { key: "yelp", label: "Yelp", color: SALES_FUNNEL_CHANNEL_COLORS.Yelp, known: parts.yelpKnown },
      { key: "justia", label: "Justia", color: SALES_FUNNEL_CHANNEL_COLORS.Justia, known: parts.justiaKnown },
      { key: "findlaw", label: "FindLaw", color: SALES_FUNNEL_CHANNEL_COLORS.FindLaw, known: parts.findlawKnown }
    ];
    const slices = defs
      .filter(d => d.known && Number(parts[d.key]) > 0)
      .map(d => ({ label: d.label, value: Number(parts[d.key]) || 0, color: d.color }));
    return salesFunnelMergeJustiaFindlawSlices(slices);
  }

  function salesCostFunnelUpperSlices(searchVal, gaWeb, totalKey, pavKey, ntKey, yelpVal, findlawVal) {
    const slices = [];
    if (searchVal != null && searchVal > 0) {
      slices.push({ label: "Search", value: searchVal, color: SALES_FUNNEL_CHANNEL_COLORS.Search });
    }
    const gw = gaWeb || {};
    const pavVal = gw[pavKey] != null ? Number(gw[pavKey]) : null;
    const ntVal = gw[ntKey] != null ? Number(gw[ntKey]) : null;
    const combVal = gw[totalKey] != null ? Number(gw[totalKey]) : null;
    if ((pavVal != null && pavVal > 0) || (ntVal != null && ntVal > 0)) {
      if (pavVal != null && pavVal > 0) {
        slices.push({ label: "pav.law", value: pavVal, color: SALES_FUNNEL_CHANNEL_COLORS.Websites });
      }
      if (ntVal != null && ntVal > 0) {
        slices.push({ label: "ntguilt.com", value: ntVal, color: SALES_FUNNEL_CHANNEL_COLORS.Websites });
      }
    } else if (combVal != null && combVal > 0) {
      slices.push({ label: "Websites", value: combVal, color: SALES_FUNNEL_CHANNEL_COLORS.Websites });
    }
    if (yelpVal != null && yelpVal > 0) {
      slices.push({ label: "Yelp", value: yelpVal, color: SALES_FUNNEL_CHANNEL_COLORS.Yelp });
    }
    if (findlawVal != null && findlawVal > 0) {
      slices.push({ label: "FindLaw", value: findlawVal, color: SALES_FUNNEL_CHANNEL_COLORS.FindLaw });
    }
    return salesFunnelMergeJustiaFindlawSlices(slices);
  }

  function salesCostFunnelImpressionSlices(impressions, gaWeb, yelpImpr, findlawImpr) {
    return salesCostFunnelUpperSlices(impressions, gaWeb, "views", "pavLawViews", "ntguiltViews", yelpImpr, findlawImpr);
  }

  function salesCostFunnelClickSlices(clicks, gaWeb, yelpClicks, findlawClicks) {
    return salesCostFunnelUpperSlices(clicks, gaWeb, "users", "pavLawUsers", "ntguiltUsers", yelpClicks, findlawClicks);
  }

  function salesCostFunnelAllWindowContacts() {
    const months = DATA.channelMonths || [];
    const sumField = key => months.reduce((s, m) => s + (Number(m && m[key]) || 0), 0);
    let search = 0;
    let searchKnown = false;
    let forms = 0;
    let formsKnown = false;
    months.forEach(m => {
      const mk = String(m.month || "").replace(/\*$/, "");
      const paid = searchPaidLeadCount(m, mk);
      if (paid.known) {
        search += Number(paid.count) || 0;
        searchKnown = true;
      }
      const ppcForms = hubspotFormSubmitsForPpcMonth(mk);
      if (ppcForms.known) {
        forms += Number(ppcForms.count) || 0;
        formsKnown = true;
      }
    });
    const lsa = sumField("lsa");
    const websites = months.reduce((s, m) => s + channelSiteOnlyLeads(m), 0);
    const site = months.reduce((s, m) => s + channelWebsiteLeads(m).site, 0);
    const yelp = sumField("yelp");
    const justia = sumField("justia");
    const findlaw = sumField("findlaw");
    const total = search + lsa + websites + yelp + justia + findlaw;
    return {
      search,
      forms,
      websites,
      lsa,
      yelp,
      justia,
      findlaw,
      site,
      total,
      known: total > 0,
      searchKnown,
      formsKnown,
      websitesKnown: websites > 0,
      lsaKnown: lsa > 0,
      yelpKnown: yelp > 0,
      justiaKnown: justia > 0,
      findlawKnown: findlaw > 0,
      siteKnown: site > 0
    };
  }

  function salesCostFunnelAllWindowEconomy(monthKeys) {
    const byMonth = (DATA.salesFunnelCaseEconomics && DATA.salesFunnelCaseEconomics.byMonth) || {};
    const keys = monthKeys && monthKeys.length ? monthKeys : Object.keys(byMonth);
    const mergeChannelMap = prop => {
      const out = {};
      keys.forEach(k => {
        const row = byMonth[k];
        const map = row && row[prop];
        if (!map || typeof map !== "object") return;
        Object.keys(map).forEach(ch => {
          const v = Number(map[ch]) || 0;
          if (v > 0) out[ch] = (out[ch] || 0) + v;
        });
      });
      return Object.keys(out).length ? out : null;
    };
    let contracted = 0;
    let contractedKnown = false;
    let trustOpen = 0;
    let trustOpenKnown = false;
    keys.forEach(k => {
      const row = byMonth[k];
      if (!row) return;
      if (row.contracted != null) {
        contracted += Number(row.contracted) || 0;
        contractedKnown = true;
      }
      if (row.trustOpen != null) {
        trustOpen += Number(row.trustOpen) || 0;
        trustOpenKnown = true;
      }
    });
    return {
      contracted: contractedKnown ? contracted : null,
      trustOpen: trustOpenKnown ? trustOpen : null,
      signedByChannel: mergeChannelMap("signedByChannel"),
      contractedByChannel: mergeChannelMap("contractedByChannel"),
      trustOpenByChannel: mergeChannelMap("trustOpenByChannel")
    };
  }

  function netLeadShareSignedChannelKey(displayName) {
    const map = {
      LSA: "LSA",
      Search: "Search",
      Websites: "Websites",
      Yelp: "Yelp",
      FindLaw: "FindLaw",
      Justia: "Justia"
    };
    return map[displayName] || null;
  }

  /** Prefer leadSourceConfirmed or paid capture when newer than channelMonthlyTrust month slots. Kate lock 12/06/2026. */
  function netLeadShareAvgCollectedFromNewest(channelName, monthRows, conf, ref) {
    if (channelName === "FindLaw" && conf && conf.findlaw) {
      const n = Number(conf.findlaw.trustClients) || Number(conf.findlaw.confirmed);
      const sum = Number(conf.findlaw.trustSum);
      if (n > 0 && Number.isFinite(sum)) return sum / n;
    }
    if (channelName === "Yelp" && conf && conf.yelp) {
      const n = Number(conf.yelp.trustClients);
      const sum = Number(conf.yelp.trustSum);
      if (n > 0 && Number.isFinite(sum)) return sum / n;
    }
    if (channelName === "Search" && ref && ref.searchPpcPaidCaptureOnly) {
      const row = ref.searchPpcPaidCaptureOnly;
      const n = Number(row.trustClients);
      const sum = Number(row.trustSum);
      if (n > 0 && Number.isFinite(sum)) return sum / n;
    }
    const trustPackByName = {
      Search: "googleAds",
      Websites: "website",
      Yelp: "yelp",
      FindLaw: "findlaw",
      Justia: "justia"
    };
    const packKey = trustPackByName[channelName];
    if (packKey) return netLeadShareChannelTrustAvgFee(packKey, monthRows);
    return null;
  }

  function netLeadShareChannelTrustAvgFee(trustPackKey, monthRows) {
    const pack = DATA.channelMonthlyTrust && DATA.channelMonthlyTrust[trustPackKey];
    if (!pack || !Array.isArray(pack.months)) return null;
    const labels = new Set(
      (monthRows || []).map(m => String(m.month || "").replace(/\*$/, ""))
    );
    let trustSum = 0;
    let trustN = 0;
    pack.months.forEach(row => {
      const mk = String(row.month || "").replace(/\*$/, "");
      if (!labels.has(mk)) return;
      trustSum += Number(row.trustSum) || 0;
      trustN += Number(row.trustN) || 0;
    });
    return trustN > 0 ? trustSum / trustN : null;
  }

  function netLeadShareChannelTrustSum(trustPackKey, monthRows) {
    const pack = DATA.channelMonthlyTrust && DATA.channelMonthlyTrust[trustPackKey];
    if (!pack || !Array.isArray(pack.months)) return null;
    const labels = new Set(
      (monthRows || []).map(m => String(m.month || "").replace(/\*$/, ""))
    );
    let trustSum = 0;
    let hit = false;
    pack.months.forEach(row => {
      const mk = String(row.month || "").replace(/\*$/, "");
      if (!labels.has(mk)) return;
      hit = true;
      trustSum += Number(row.trustSum) || 0;
    });
    return hit ? trustSum : null;
  }

  function netLeadShareLsaFeeSum(monthRows) {
    const pack = DATA.lsaMatchedCases || {};
    const labels = new Set(
      (monthRows || []).map(m => String(m.month || "").replace(/\*$/, ""))
    );
    let feeSum = 0;
    let hit = false;
    (pack.months || []).forEach(row => {
      const mk = String(row.month || "").replace(/\*$/, "");
      if (!labels.has(mk)) return;
      hit = true;
      feeSum += Number(row.feeSum) || 0;
    });
    if (hit) return feeSum;
    const all = Number(pack.feeSum);
    return Number.isFinite(all) && all > 0 ? all : null;
  }

  function netLeadShareYelpContractedFee(monthRows) {
    const cv = (DATA.yelpBaseline && DATA.yelpBaseline.caseValue) || {};
    const byMonth = cv.byMonth || {};
    const labels = new Set(
      (monthRows || []).map(m => String(m.month || "").replace(/\*$/, ""))
    );
    let fee = 0;
    let hit = false;
    Object.keys(byMonth).forEach(mk => {
      const key = String(mk || "").replace(/\*$/, "");
      if (!labels.has(key)) return;
      hit = true;
      fee += Number(byMonth[mk] && byMonth[mk].contractedTotal) || 0;
    });
    if (hit) return fee;
    const all = Number(cv.contractedTotal);
    return Number.isFinite(all) && all > 0 ? all : null;
  }

  function netLeadShareChannelContractedFee(channelName, monthRows, conf, ref) {
    if (channelName === "LSA") return netLeadShareLsaFeeSum(monthRows);
    if (channelName === "Search") {
      const paid = (ref && ref.searchPpcPaidCaptureOnly) || (ref && ref.searchPpc) || {};
      const mayNov = Number(paid.mayNov2026FeeSum);
      if (Number.isFinite(mayNov) && mayNov > 0) return mayNov;
      const ytd = Number(paid.ytd2026FeeSum);
      if (Number.isFinite(ytd) && ytd > 0) return ytd;
      const fee = Number(paid.feeSum);
      return Number.isFinite(fee) && fee > 0 ? fee : null;
    }
    if (channelName === "Yelp") return netLeadShareYelpContractedFee(monthRows);
    if (channelName === "FindLaw") {
      const fl = DATA.findlawPackage || {};
      const fee = Number(fl.feeSum);
      return Number.isFinite(fee) && fee > 0 ? fee : null;
    }
    if (channelName === "Websites") {
      const webFee = Number(conf && conf.website && conf.website.feeSum);
      return Number.isFinite(webFee) && webFee > 0 ? webFee : null;
    }
    if (channelName === "Justia") {
      const fee = Number(conf && conf.justia && conf.justia.feeSum);
      return Number.isFinite(fee) && fee > 0 ? fee : null;
    }
    return null;
  }

  function netLeadShareChannelWithFeeN(channelName, monthRows, conf, ref) {
    if (channelName === "LSA") {
      const pack = DATA.lsaMatchedCases || {};
      const labels = new Set(
        (monthRows || []).map(m => String(m.month || "").replace(/\*$/, ""))
      );
      let withFee = 0;
      let hit = false;
      (pack.months || []).forEach(row => {
        const mk = String(row.month || "").replace(/\*$/, "");
        if (!labels.has(mk)) return;
        hit = true;
        withFee += Number(row.withFee) || 0;
      });
      if (hit) return withFee > 0 ? withFee : null;
      const all = Number(pack.withFee);
      return Number.isFinite(all) && all > 0 ? all : null;
    }
    if (channelName === "Search") {
      const paid = (ref && ref.searchPpcPaidCaptureOnly) || (ref && ref.searchPpc) || {};
      const mayNov = Number(paid.mayNov2026WithFeeN);
      if (Number.isFinite(mayNov) && mayNov > 0) return mayNov;
      const ytd = Number(paid.ytd2026WithFeeN);
      if (Number.isFinite(ytd) && ytd > 0) return ytd;
      const n = Number(paid.withFeeN);
      return Number.isFinite(n) && n > 0 ? n : null;
    }
    if (channelName === "Yelp") {
      const cv = (DATA.yelpBaseline && DATA.yelpBaseline.caseValue) || {};
      const n = Number(cv.signedWithFee);
      return Number.isFinite(n) && n > 0 ? n : null;
    }
    if (channelName === "FindLaw") {
      const fl = DATA.findlawPackage || {};
      const n = Number(fl.withFeeN != null ? fl.withFeeN : fl.confirmedClients);
      return Number.isFinite(n) && n > 0 ? n : null;
    }
    if (channelName === "Websites") {
      const n = Number(conf && conf.website && conf.website.withFeeN);
      return Number.isFinite(n) && n > 0 ? n : null;
    }
    if (channelName === "Justia") {
      const n = Number(
        conf && conf.justia && conf.justia.signedWithFee != null
          ? conf.justia.signedWithFee
          : conf && conf.justia && conf.justia.withFeeN
      );
      return Number.isFinite(n) && n > 0 ? n : null;
    }
    return null;
  }

  function netLeadShareChannelAvgContractedFee(channelName, monthRows, conf, ref) {
    if (channelName === "LSA") {
      const pack = DATA.lsaMatchedCases || {};
      const stored = Number(pack.avgFee);
      if (Number.isFinite(stored) && stored > 0) {
        const feeSum = netLeadShareLsaFeeSum(monthRows);
        const withFee = netLeadShareChannelWithFeeN(channelName, monthRows, conf, ref);
        if (feeSum != null && withFee > 0) return feeSum / withFee;
        return stored;
      }
    }
    if (channelName === "Yelp") {
      const cv = (DATA.yelpBaseline && DATA.yelpBaseline.caseValue) || {};
      const mean = Number(cv.contractedMean);
      if (Number.isFinite(mean) && mean > 0) return mean;
    }
    const fee = netLeadShareChannelContractedFee(channelName, monthRows, conf, ref);
    const n = netLeadShareChannelWithFeeN(channelName, monthRows, conf, ref);
    if (fee != null && fee > 0 && n != null && n > 0) return fee / n;
    return null;
  }

  /** Quoted or listed fee basis for Est Collectible on every channel row. Never trust proxy. */
  function netLeadShareQuotedFeeForEst(channelName, monthRows, conf, ref) {
    const quoted = netLeadShareChannelContractedFee(channelName, monthRows, conf, ref);
    if (quoted != null && quoted > 0) return quoted;
    const avg = netLeadShareChannelAvgContractedFee(channelName, monthRows, conf, ref);
    const n = netLeadShareChannelWithFeeN(channelName, monthRows, conf, ref);
    if (avg != null && avg > 0 && n != null && n > 0) {
      const implied = avg * n;
      return implied > 0 ? implied : null;
    }
    return null;
  }

  /** Est Collectible for Net Lead Share = quoted fee × Rolling 6 Mo rate only. Never floor to trust. Never above quoted fee. */
  function netLeadShareEstCollected(contractedFee) {
    const fee = Number(contractedFee);
    if (!(fee > 0)) return null;
    const est = estimateCollectibleFromListedFee(fee);
    if (est == null) return null;
    return Math.min(Math.round(fee), est);
  }

  function salesCostFunnelStages() {
    const months = DATA.channelMonths || [];
    const monthKeys = months.map(m => String(m.month || "").replace(/\*$/, "")).filter(Boolean);
    const monthKeySet = new Set(monthKeys);
    const funnel = DATA.funnelAds || {};
    const yelp = DATA.yelpBaseline || {};
    const gaWebByMonth = (DATA.gaWebsiteFunnel && DATA.gaWebsiteFunnel.byMonth) || {};
    const findlaw = DATA.findlawPackage || {};
    const sumObjVals = obj => Object.values(obj || {}).reduce((s, v) => s + (Number(v) || 0), 0);
    const searchImpr = Object.values(funnel).reduce((s, f) => s + (f && Number(f.impressions) ? Number(f.impressions) : 0), 0);
    const searchClicks = Object.values(funnel).reduce((s, f) => s + (f && Number(f.clicks) ? Number(f.clicks) : 0), 0);
    const yelpImpr = sumObjVals(yelp.adImpressionsByMonth);
    const yelpClicks = sumObjVals(yelp.adClicksByMonth);
    const webViews = Object.values(gaWebByMonth).reduce((s, r) => s + (r && Number(r.views) ? Number(r.views) : 0), 0);
    const webUsers = Object.values(gaWebByMonth).reduce((s, r) => s + (r && Number(r.users) ? Number(r.users) : 0), 0);
    const findlawImpr = findlaw.impressions != null ? Number(findlaw.impressions) : null;
    const findlawClicks = findlaw.clicks != null ? Number(findlaw.clicks) : null;
    const gaWebAll = { views: webViews > 0 ? webViews : null, users: webUsers > 0 ? webUsers : null };
    const parts = salesCostFunnelAllWindowContacts();
    const casesSpend = (DATA.casesLeadsSpend || []).filter(r => monthKeySet.has(String(r.month || "").replace(/\*$/, "")));
    const searchSpend = months.reduce((s, m) => s + (Number(m.searchSpend) || 0), 0);
    const lsaSpend = months.reduce((s, m) => s + (Number(m.lsaSpend) || 0), 0);
    const yelpSpend = months.reduce((s, m) => s + (Number(m.yelpSpend) || 0), 0);
    const justiaSpend = months.reduce((s, m) => s + (Number(m.justiaSpend) || 0), 0);
    const findlawSpend = months.reduce((s, m) => s + (Number(m.findlawSpend) || 0), 0);
    const hubMonths = months.filter(m => !/^May\b/i.test(String(m.month || ""))).length;
    const formFee = (Number(DATA.websiteHubspotMonthlyFromJun) || 0) * hubMonths;
    const direct = parts.total;
    const directKnown = parts.known;
    const directSpend = searchSpend + lsaSpend + formFee + yelpSpend + justiaSpend + findlawSpend;
    const cases = casesSpend.reduce((s, r) => s + (Number(r.cases) || 0), 0);
    const media = searchSpend + lsaSpend;
    const stepPct = (part, whole) =>
      whole ? `${((part / whole) * 100).toFixed(1)}%` : "—";
    const moneyDigits = (n, digits) =>
      "$" + Number(n).toLocaleString("en-US", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      });
    const contactSlices = salesCostFunnelContactSlices(parts);
    const impressionSlices = salesCostFunnelImpressionSlices(
      searchImpr > 0 ? searchImpr : null,
      gaWebAll,
      yelpImpr > 0 ? yelpImpr : null,
      findlawImpr
    );
    const clickSlices = salesCostFunnelClickSlices(
      searchClicks > 0 ? searchClicks : null,
      gaWebAll,
      yelpClicks > 0 ? yelpClicks : null,
      findlawClicks
    );
    const totalImpressions = impressionSlices.length
      ? impressionSlices.reduce((sum, s) => sum + (Number(s.value) || 0), 0)
      : null;
    const totalClicks = clickSlices.length
      ? clickSlices.reduce((sum, s) => sum + (Number(s.value) || 0), 0)
      : null;
    const upperPaidSpend = searchSpend + yelpSpend + findlawSpend;
    const upperPaidImpr = searchImpr + yelpImpr + (findlawImpr || 0);
    const upperPaidClicks = searchClicks + yelpClicks + (findlawClicks || 0);
    const moneyStages = salesCostFunnelAllWindowEconomy(monthKeys);
    const signedSlices = salesCostFunnelChannelSlices(moneyStages.signedByChannel);
    const moneyStage = (key, label, color, count, priorVol, byChannel) => {
      const known = count != null;
      const n = known ? Number(count) || 0 : 0;
      const channelSlices = salesCostFunnelChannelSlices(byChannel);
      return {
        key,
        label,
        volume: known ? n : 0,
        volumeText: known ? String(n) : "—",
        color,
        slices: known && n > 0 ? channelSlices : [],
        unitCost: "—",
        spend: "—",
        spendBasis: `May–Dec* cumulative ${label}`,
        conversion: stepPct(known ? n : null, priorVol)
      };
    };
    return [
      {
        key: "impr",
        label: "Impressions",
        volume: totalImpressions || 0,
        volumeText: totalImpressions != null ? totalImpressions.toLocaleString("en-US") : "—",
        color: "#3a1a6e",
        slices: impressionSlices,
        unitCost: upperPaidImpr > 0 && upperPaidSpend > 0 ? moneyDigits(upperPaidSpend / upperPaidImpr, 2) : "—",
        spend: upperPaidSpend > 0 ? moneyDigits(upperPaidSpend, 2) : "—",
        spendBasis: "May–Dec* cumulative Search, Websites, Yelp, and FindLaw",
        conversion: "—"
      },
      {
        key: "clicks",
        label: "Clicks",
        volume: totalClicks || 0,
        volumeText: totalClicks != null ? totalClicks.toLocaleString("en-US") : "—",
        color: "#3a1a6e",
        slices: clickSlices,
        unitCost: upperPaidClicks > 0 && upperPaidSpend > 0 ? moneyDigits(upperPaidSpend / upperPaidClicks, 2) : "—",
        spend: upperPaidSpend > 0 ? moneyDigits(upperPaidSpend, 2) : "—",
        spendBasis: "May–Dec* cumulative Search, Websites, Yelp, and FindLaw",
        conversion: stepPct(totalClicks, totalImpressions)
      },
      {
        key: "contacts",
        label: "Direct Contacts",
        volume: direct,
        volumeText: directKnown ? String(direct) : "—",
        color: "#1e3a8a",
        slices: contactSlices,
        unitCost: directKnown && direct && directSpend ? fmtMoney(directSpend / direct) : "—",
        spend: directKnown && directSpend ? fmtMoney(directSpend) : "—",
        spendBasis: `May–Nov 2026 Search ${parts.search} + LSA ${parts.lsa} + Websites ${parts.websites} + Yelp ${parts.yelp} + Justia ${parts.justia} + FindLaw ${parts.findlaw}`,
        conversion: "—"
      },
      {
        key: "cases",
        label: "Signed Cases",
        volume: cases || 0,
        volumeText: cases > 0 ? String(cases) : "—",
        color: "#b23a78",
        slices: cases > 0 ? signedSlices : [],
        unitCost: cases && media ? fmtMoney(media / cases) : "—",
        spend: media ? fmtMoney(media) : "—",
        spendBasis: "May–Nov 2026 Search + LSA media",
        conversion: stepPct(cases, directKnown ? direct : null)
      }
    ];
  }

  /** Sales Funnel Direct Contacts → Signed Cases · May–Nov all channels. */
  function salesFunnelContactsToSignedPack(stages) {
    const list = stages || salesCostFunnelStages();
    const contacts = list.find(s => s && s.key === "contacts");
    const cases = list.find(s => s && s.key === "cases");
    const contactVol = contacts ? Number(contacts.volume) : 0;
    const caseVol = cases ? Number(cases.volume) : 0;
    const ready = contacts && cases && contactVol > 0;
    if (!ready) {
      return { ready: false, pct: null, label: "—", contacts: contactVol, cases: caseVol };
    }
    const raw = (caseVol / contactVol) * 100;
    const label = raw <= 0
      ? "0%"
      : Math.abs(raw - 100) < 0.05
      ? "100%"
      : raw < 0.2
      ? `${raw.toFixed(2)}%`
      : `${raw.toFixed(1)}%`;
    const pct = raw < 0.2 ? Math.round(raw * 100) / 100 : Math.round(raw * 10) / 10;
    return { ready: true, pct, label, contacts: contactVol, cases: caseVol };
  }

  function contactToCaseDirectContactsForMonth(ch) {
    if (!ch) return 0;
    const mk = String(ch.month || "").replace(/\*$/, "");
    const searchPaid = searchPaidLeadCount(ch, mk);
    const web = channelWebsiteLeads(ch);
    const search = searchPaid.known ? searchPaid.count : Number(ch.search) || 0;
    return (
      search
      + (Number(ch.lsa) || 0)
      + web.count
      + (Number(ch.yelp) || 0)
      + (Number(ch.justia) || 0)
      + (Number(ch.findlaw) || 0)
    );
  }

  function contactToCaseMonthCases(monthLabel) {
    const key = String(monthLabel || "").replace(/\*$/, "");
    const row = (DATA.casesLeadsSpend || []).find(
      r => String(r.month || "").replace(/\*$/, "") === key
    );
    return row ? Number(row.cases) || 0 : 0;
  }

  /** Newest six channelMonths before Dec* · same contact definition as Sales Funnel. */
  function contactToCaseRolling6MoPack() {
    const rows = (DATA.channelMonths || []).filter(m => !/^Dec/i.test(String(m.month || "")));
    const last6 = rows.slice(-6);
    if (!last6.length) {
      return { ready: false, pct: null, label: "—", contacts: 0, cases: 0, monthsLabel: "—" };
    }
    let contacts = 0;
    let cases = 0;
    const labels = [];
    last6.forEach(m => {
      contacts += contactToCaseDirectContactsForMonth(m);
      cases += contactToCaseMonthCases(m.month);
      labels.push(String(m.month || "").replace(/\*$/, ""));
    });
    if (!(contacts > 0)) {
      return { ready: false, pct: null, label: "—", contacts: 0, cases: 0, monthsLabel: "—" };
    }
    const raw = (cases / contacts) * 100;
    const label =
      raw <= 0
        ? "0%"
        : raw < 0.2
          ? `${raw.toFixed(2)}%`
          : `${raw.toFixed(1)}%`;
    const pct = raw < 0.2 ? Math.round(raw * 100) / 100 : Math.round(raw * 10) / 10;
    const monthsLabel =
      labels.length === 1
        ? `${labels[0]} 2026`
        : `${labels[0]}–${labels[labels.length - 1]} 2026`;
    return { ready: true, pct, label, contacts, cases, monthsLabel };
  }

  function salesFunnelCaseEconomicsForMonth(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const pack = DATA.salesFunnelCaseEconomics || {};
    const row = (pack.byMonth && pack.byMonth[key]) || {};
    return {
      contracted: row.contracted != null ? Number(row.contracted) : null,
      trustOpen: row.trustOpen != null ? Number(row.trustOpen) : null,
      paidClosed: row.paidClosed != null ? Number(row.paidClosed) : null,
      signedByChannel: row.signedByChannel || null,
      contractedByChannel: row.contractedByChannel || null,
      trustOpenByChannel: row.trustOpenByChannel || null
    };
  }

  function salesCostFunnelChannelSpend(meta) {
    const m = meta || tileMonthMeta();
    const ch = m.ch || {};
    const parts = salesCostFunnelContactParts(m);
    const ads = (DATA.funnelAds && DATA.funnelAds[m.key]) || {};
    const adsSpend = ads.searchSpendLock != null ? Number(ads.searchSpendLock) : null;
    const searchSpend = ch.searchSpend != null
      ? Number(ch.searchSpend) || 0
      : (adsSpend != null ? adsSpend : 0);
    const lsaSpend = Number(ch.lsaSpend) || 0;
    const yelpSpend = Number(ch.yelpSpend) || 0;
    const formFee = parts.forms > 0 ? Number(DATA.websiteHubspotMonthlyFromJun) || 0 : 0;
    const justiaSpend = parts.justia > 0
      ? (ch.justiaSpend != null ? Number(ch.justiaSpend) || 0 : Number(DATA.referralSitesMonthly) || 0)
      : 0;
    return {
      parts,
      search: searchSpend,
      lsa: lsaSpend,
      forms: formFee,
      websites: formFee,
      yelp: yelpSpend,
      justia: justiaSpend,
      site: 0,
      total: searchSpend + lsaSpend + formFee + yelpSpend + justiaSpend
    };
  }

  function salesCostFunnelCostPerContact(spend, contacts) {
    if (!contacts || spend == null || !Number.isFinite(Number(spend)) || Number(spend) <= 0) {
      return "—";
    }
    return fmtMoney(Number(spend) / contacts);
  }

  function salesCostFunnelStageTable(stages) {
    const rows = (stages || []).map(s => [
      `<span class="kpi-stack-swatch" style="background:${s.color}" aria-hidden="true"></span> ${escapeHtml(s.label)}`,
      escapeHtml(s.volumeText)
    ]);
    return kpiDetailTable(["Stage", "Count"], rows);
  }

  /**
   * MyCase conversions for the Sales Funnel tile month · aggregates only.
   * LSA = matches on lsaMatchedCases month row. Directories = Contact Lead Source tags by Created month.
   * Search / Websites stay. until a monthly MyCase join pack exists.
   */
  function salesFunnelChannelConversions(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const cls = DATA.contactLeadSource || {};
    const tagCount = pack => {
      if (!pack || !pack.byCreatedMonth) return null;
      return Number(pack.byCreatedMonth[key]) || 0;
    };
    const lsaRow = ((DATA.lsaMatchedCases && DATA.lsaMatchedCases.months) || [])
      .find(r => String(r.month || "").replace(/\*$/, "") === key);
    const findlawBy = (cls.findlaw && cls.findlaw.byCreatedMonth)
      || (DATA.findlawPackage && DATA.findlawPackage.matchedByCreatedMonth)
      || null;
    return {
      search: null,
      lsa: lsaRow && lsaRow.matches != null ? Number(lsaRow.matches) || 0 : null,
      websites: null,
      yelp: tagCount(cls.yelp),
      justia: tagCount(cls.justia),
      findlaw: findlawBy ? (Number(findlawBy[key]) || 0) : null
    };
  }

  function salesCostFunnelChannelBreakdownTable() {
    const pack = salesCostFunnelChannelSpend();
    const parts = pack && pack.parts;
    if (!parts || !parts.known) return "";
    const row = (label, contacts, spend) => [
      label,
      String(contacts),
      salesCostFunnelCostPerContact(spend, contacts)
    ];
    const rows = [
      row("Search", parts.search, pack.search),
      row("LSA", parts.lsa, pack.lsa),
      row("Websites", parts.websites, pack.websites),
      row("Yelp", parts.yelp, pack.yelp),
      row("Justia", parts.justia, pack.justia),
      row("FindLaw", parts.findlaw, 0)
    ];
    rows.push([
      '<span class="kpi-table-total">Total</span>',
      `<span class="kpi-table-total">${parts.total}</span>`,
      `<span class="kpi-table-total">${salesCostFunnelCostPerContact(pack.total, parts.total)}</span>`
    ]);
    return kpiDetailTable(["Channel", "Contacts", "Cost per contact"], rows);
  }

  function salesCostFunnelBandHalf(volume, maxVol, maxHalf, minHalf) {
    const v = Math.max(0, Number(volume) || 0);
    const maxV = Math.max(1, Number(maxVol) || 1);
    if (v <= 0) return minHalf;
    const t = Math.sqrt(v / maxV);
    return minHalf + (maxHalf - minHalf) * Math.max(0.22, t);
  }

  /** Wash channel hex toward paper for top-of-funnel context bands. */
  function salesFunnelMutedChannelColor(hex, paperMix) {
    const raw = String(hex || "#64748b").trim();
    const h = raw.startsWith("#") ? raw.slice(1) : raw;
    if (h.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(h)) return raw.startsWith("#") ? raw : `#${h}`;
    const mix = Math.max(0, Math.min(1, Number(paperMix) || 0));
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const pr = 255;
    const pg = 252;
    const pb = 247;
    const nr = Math.round(r + (pr - r) * mix);
    const ng = Math.round(g + (pg - g) * mix);
    const nb = Math.round(b + (pb - b) * mix);
    return `#${nr.toString(16).padStart(2, "0")}${ng.toString(16).padStart(2, "0")}${nb.toString(16).padStart(2, "0")}`;
  }

  function salesCostFunnelStageSegHeight(stage) {
    return stage && stage.key === "impr" ? 52 : 78;
  }

  /** Short count when a funnel slice is too narrow for the full locale string. */
  function salesFunnelCompactCount(n) {
    const v = Number(n) || 0;
    if (v >= 1000000) {
      const m = v / 1000000;
      const t = Math.round(m * 10) / 10;
      return `${String(t).replace(/\.0$/, "")}M`;
    }
    if (v >= 10000) {
      return `${Math.round(v / 1000)}k`;
    }
    return v.toLocaleString("en-US");
  }

  /** Per-stage slice scale. Impressions uses its own row. Clicks, contacts, and cases do not share the impressions number line. */
  function salesCostFunnelStageSliceMax(stage) {
    const rowSum = (stage.slices || []).reduce((s, x) => s + (Number(x.value) || 0), 0);
    const vol = Number(stage.volume) || 0;
    return Math.max(rowSum, vol, 1);
  }

  function salesFunnelLabelRectsOverlap(a, b, pad) {
    const p = pad == null ? 3 : pad;
    return !(a.x1 + p < b.x0 || b.x1 + p < a.x0 || a.y1 + p < b.y0 || b.y1 + p < a.y0);
  }

  function salesFunnelCountTextWidth(text, fontSize) {
    const fs = Number(fontSize) || 14;
    return String(text).length * fs * 0.56 + 6;
  }

  /** Minimum half-width so every slice can fit its count at floor font size. */
  function salesFunnelStageLabelBandHalf(stage) {
    const usable = (stage.slices || []).filter(s => Number(s.value) > 0);
    if (!usable.length) return 0;
    const floorFs = stage && stage.key === "impr" ? SALES_FUNNEL_SLICE_COUNT_FS_IMPR - 2 : SALES_FUNNEL_SLICE_COUNT_FS - 8;
    const gap = 6;
    const total = usable.reduce((sum, s) => {
      const shown = Number(s.value).toLocaleString("en-US");
      return sum + salesFunnelCountTextWidth(shown, floorFs) + gap;
    }, 0);
    return total / 2;
  }

  /**
   * Slice shares along a band: each slice at least wide enough for its count label,
   * remaining width split by channel volume.
   */
  function salesFunnelSliceLayoutWeights(usable, half0, half1, opts) {
    const muted = !!(opts && opts.muted);
    const floorFs = muted ? SALES_FUNNEL_SLICE_COUNT_FS_IMPR - 2 : SALES_FUNNEL_SLICE_COUNT_FS - 8;
    const bandW = 2 * Math.min(half0, half1);
    const valueSum = usable.reduce((s, x) => s + (Number(x.value) || 0), 0) || 1;
    const minFracs = usable.map(s => {
      const shown = Number(s.value).toLocaleString("en-US");
      if (bandW <= 0) return 1 / usable.length;
      return Math.min(0.9, salesFunnelCountTextWidth(shown, floorFs) / bandW);
    });
    const minTotal = minFracs.reduce((a, b) => a + b, 0);
    const valueFracs = usable.map(s => (Number(s.value) || 0) / valueSum);
    if (minTotal >= 1) {
      const scale = 1 / minTotal;
      return minFracs.map(m => m * scale);
    }
    const slack = 1 - minTotal;
    return usable.map((s, i) => minFracs[i] + valueFracs[i] * slack);
  }

  function salesCostFunnelSlicePolys(cx, half0, half1, y0, y1, slices, fallbackColor, globalSliceMax, sliceOpts) {
    const opts = sliceOpts || {};
    const muted = !!opts.muted;
    const usable = (slices || []).filter(s => Number(s.value) > 0);
    const globalMax = Math.max(1, Number(globalSliceMax) || 1);
    const midY = (y0 + y1) / 2;
    const fillFallback = muted ? salesFunnelMutedChannelColor(fallbackColor, 0.68) : fallbackColor;
    if (!usable.length) {
      const poly = [
        `${cx - half0},${y0}`,
        `${cx + half0},${y0}`,
        `${cx + half1},${y1}`,
        `${cx - half1},${y1}`
      ].join(" ");
      return { svg: `<polygon points="${poly}" fill="${fillFallback}"/>`, overflow: [] };
    }
    const darkTextStyle = "fill:#ffffff;font-weight:800";
    const lightTextStyle = "fill:#3d3028;font-weight:700";
    const countTextStyle = muted ? lightTextStyle : darkTextStyle;
    const bandH = y1 - y0;
    const pack = { svg: "", overflow: [] };
    const maxFs = opts.maxFontSize != null ? opts.maxFontSize : SALES_FUNNEL_SLICE_COUNT_FS;
    const minFs = muted ? SALES_FUNNEL_SLICE_COUNT_FS_IMPR - 4 : SALES_FUNNEL_SLICE_COUNT_FS - 8;
    const calloutFs = muted ? Math.max(12, Math.min(15, maxFs)) : 15;
    const textWidth = salesFunnelCountTextWidth;
    const rowSum = usable.reduce((s, x) => s + (Number(x.value) || 0), 0);
    const fillSpan = Math.min(1, rowSum / globalMax);
    const layoutBandHalf = Math.min(half0, half1);
    const layoutWeights = salesFunnelSliceLayoutWeights(usable, layoutBandHalf, layoutBandHalf, opts);
    const pickTextAndSize = (value, preferFull, capFs, safeW) => {
      let fs = capFs;
      let shown = preferFull ? value.toLocaleString("en-US") : salesFunnelCompactCount(value);
      while (fs > minFs && textWidth(shown, fs) > safeW) {
        fs -= 1;
      }
      if (fs <= minFs && textWidth(shown, fs) > safeW && preferFull) {
        return pickTextAndSize(value, false, capFs, safeW);
      }
      return { shown, fs };
    };
    let cursor = 0;
    const entries = usable.map((s, idx) => {
      const share = (layoutWeights[idx] || 0) * fillSpan;
      const start = cursor;
      cursor += share;
      const end = cursor;
      const mid = (start + end) / 2;
      const x0L = cx - half0 + 2 * half0 * start;
      const x0R = cx - half0 + 2 * half0 * end;
      const x1L = cx - half1 + 2 * half1 * start;
      const x1R = cx - half1 + 2 * half1 * end;
      const labelX = cx - ((half0 + half1) / 2) + (half0 + half1) * mid;
      const poly = `${x0L},${y0} ${x0R},${y0} ${x1R},${y1} ${x1L},${y1}`;
      const countFull = Number(s.value).toLocaleString("en-US");
      const wTop = x0R - x0L;
      const wBot = x1R - x1L;
      /* Mid-band width · Kate 12/05/2026. Min of top/bot pushed small counts into callouts over dark slices. */
      const safeW = Math.max(10, ((wTop + wBot) / 2) * 0.88);
      const fit = pickTextAndSize(s.value, true, maxFs, safeW);
      const fill = muted
        ? salesFunnelMutedChannelColor(s.color || fallbackColor, 0.68)
        : (s.color || fallbackColor);
      const stroke = muted ? "rgba(58,26,110,0.12)" : "rgba(255,252,247,0.55)";
      const title = `${s.label}: ${countFull}`;
      return { labelX, poly, fit, fill, stroke, title, safeW, value: Number(s.value) || 0 };
    });
    entries.sort((a, b) => a.labelX - b.labelX);
    const occupied = [];
    const placeInsideLabel = (ent, fit) => {
      const tw = textWidth(fit.shown, fit.fs);
      const box = {
        x0: ent.labelX - tw / 2,
        x1: ent.labelX + tw / 2,
        y0: midY - fit.fs / 2 - 2,
        y1: midY + fit.fs / 2 + 2
      };
      if (occupied.some(o => salesFunnelLabelRectsOverlap(box, o, 2))) return null;
      occupied.push(box);
      return `<text x="${ent.labelX}" y="${midY}" text-anchor="middle" dominant-baseline="middle" style="${countTextStyle};font-size:${fit.fs}px;font-weight:${muted ? 700 : 800}">${fit.shown}</text>`;
    };
    const placeCallout = ent => {
      const tw = textWidth(ent.fit.shown, calloutFs);
      const pillH = calloutFs + 8;
      const step = pillH + 4;
      const trySide = below => {
        let pillY = below ? y1 + 4 : y0 - pillH - 4;
        let box = {
          x0: ent.labelX - tw / 2,
          x1: ent.labelX + tw / 2,
          y0: pillY,
          y1: pillY + pillH
        };
        let guard = 0;
        while (occupied.some(o => salesFunnelLabelRectsOverlap(box, o, 2)) && guard < 14) {
          pillY += below ? step : -step;
          box = {
            x0: ent.labelX - tw / 2,
            x1: ent.labelX + tw / 2,
            y0: pillY,
            y1: pillY + pillH
          };
          guard += 1;
        }
        return { pillY, box, below };
      };
      let placed = trySide(false);
      if (placed.pillY < y0 - 78) {
        placed = trySide(true);
      }
      occupied.push(placed.box);
      pack.overflow.push({ pillY: placed.pillY, labelX: ent.labelX, tw });
      const lineY1 = placed.below ? placed.pillY : placed.pillY + pillH;
      const lineY2 = placed.below ? y1 : y0;
      const leader = Math.abs(lineY2 - lineY1) > 2
        ? `<line x1="${ent.labelX}" y1="${lineY1}" x2="${ent.labelX}" y2="${lineY2}" stroke="rgba(58,26,110,0.32)" stroke-width="1"/>`
        : "";
      return `<g class="kpi-funnel-slice-callout">
        <title>${escapeHtml(ent.title)}</title>
        ${leader}
        <rect x="${ent.labelX - tw / 2}" y="${placed.pillY}" width="${tw}" height="${pillH}" rx="4" fill="rgba(255,252,247,0.96)" stroke="rgba(58,26,110,0.22)"/>
        <text x="${ent.labelX}" y="${placed.pillY + pillH / 2}" text-anchor="middle" dominant-baseline="middle" style="${lightTextStyle};font-size:${calloutFs}px;font-weight:800">${ent.fit.shown}</text>
      </g>`;
    };
    pack.svg = entries.map(ent => {
      let label = "";
      const canTry = (fit) =>
        fit.fs >= minFs && textWidth(fit.shown, fit.fs) <= ent.safeW && bandH >= fit.fs + 4;
      if (canTry(ent.fit)) {
        label = placeInsideLabel(ent, ent.fit) || "";
      }
      if (!label) {
        const compactFit = pickTextAndSize(ent.value, false, Math.max(minFs + 2, Math.min(maxFs, 16)), ent.safeW);
        if (canTry(compactFit)) {
          label = placeInsideLabel(ent, compactFit) || "";
        }
      }
      if (!label) {
        label = placeCallout(ent);
      }
      return `<g>
        <title>${escapeHtml(ent.title)}</title>
        <polygon points="${ent.poly}" fill="${ent.fill}" stroke="${ent.stroke}" stroke-width="1.2"/>
        ${label}
      </g>`;
    }).join("");
    return pack;
  }

  function salesCostFunnelCalloutSvg(items, startX, maxX, y0, y1) {
    if (!items || !items.length) return "";
    const availW = Math.max(80, maxX - startX);
    const fs = items.length >= 3 ? 13 : 14;
    const sw = 10;
    const itemW = it => sw + 5 + (`${it.label} ${it.countText}`).length * fs * 0.58 + 12;
    const lines = [];
    let cur = [];
    let curW = 0;
    items.forEach(it => {
      const w = itemW(it);
      if (cur.length && curW + w > availW) {
        lines.push(cur);
        cur = [it];
        curW = w;
      } else {
        cur.push(it);
        curW += w;
      }
    });
    if (cur.length) lines.push(cur);
    const lineH = fs + 7;
    const totalH = lines.length * lineH;
    const topY = (y0 + y1) / 2 - totalH / 2 + lineH / 2;
    return lines.map((line, li) => {
      const cy = topY + li * lineH;
      let x = startX;
      return line.map(it => {
        const out = `<g class="kpi-funnel-callout">
          <rect x="${x}" y="${cy - sw / 2}" width="${sw}" height="${sw}" rx="2" fill="${it.color}"/>
          <text x="${x + sw + 5}" y="${cy}" dominant-baseline="middle" style="fill:#241c17;font-size:${fs}px;font-weight:700">${escapeHtml(it.label)} ${it.countText}</text>
        </g>`;
        x += itemW(it);
        return out;
      }).join("");
    }).join("");
  }

  function salesFunnelLegendDisplayLabel(label) {
    if (label === "Other") {
      return "No Lead Source Data";
    }
    return label;
  }

  function salesFunnelLegendDetailTitle(label) {
    if (label !== "Other") return "";
    const pack = DATA.salesFunnelCaseEconomics || {};
    const pulls = Array.isArray(pack.dataPulls) ? pack.dataPulls : [];
    const pullBit = pulls.length ? ` Data pulls: ${pulls.join("; ")}.` : "";
    const blankBit = pack.mycaseLeadSourceBlankNote ? ` ${pack.mycaseLeadSourceBlankNote}` : "";
    const asOf = pack.asOf ? ` As-of ${pack.asOf}.` : "";
    return `Signed case not matched to Search, LSA, Websites, Yelp, Justia / FindLaw, or Referral after the May–Nov marketing join.${asOf}${pullBit}${blankBit}`;
  }

  function salesCostFunnelLegendHtml(stages) {
    const channelOrder = ["Search", "LSA", "Websites", "Yelp", SALES_FUNNEL_DIRECTORY_LABEL, "Referral", "Other"];
    const seen = new Map();
    (stages || []).forEach(stage => {
      (stage.slices || []).forEach(s => {
        if (!s || !s.label || seen.has(s.label)) return;
        seen.set(s.label, s.color || stage.color);
      });
    });
    if (!seen.size) return "";
    const ordered = channelOrder.filter(label => seen.has(label));
    seen.forEach((_, label) => {
      if (!ordered.includes(label)) ordered.push(label);
    });
    const mainLabels = ordered.filter(label => label !== "Other");
    const mainItems = mainLabels.map(label =>
      `<li><span class="kpi-stack-swatch" style="background:${seen.get(label)}" aria-hidden="true"></span>${escapeHtml(label)}</li>`
    ).join("");
    const otherItem = seen.has("Other")
      ? `<li class="kpi-sales-funnel-legend-other" title="${escapeHtml(salesFunnelLegendDetailTitle("Other"))}"><span class="kpi-stack-swatch" style="background:${seen.get("Other")}" aria-hidden="true"></span><span class="kpi-funnel-legend-other-text">${escapeHtml(salesFunnelLegendDisplayLabel("Other"))}</span></li>`
      : "";
    return `<ul class="kpi-stack-legend kpi-sales-funnel-legend">${mainItems}${otherItem}</ul>`;
  }

  function salesFunnelStageLabelSvg(label, anchorX, midY) {
    const fs = SALES_FUNNEL_STAGE_LABEL_FS;
    const weight = 700;
    const fill = "#241c17";
    const twoLine = {
      "Direct Contacts": ["Direct", "Contacts"],
      "Signed Cases": ["Signed", "Cases"]
    };
    const lines = twoLine[label] || [label];
    if (lines.length === 1) {
      return `<text x="${anchorX}" y="${midY}" dominant-baseline="middle" text-anchor="end" class="kpi-chart-label kpi-funnel-stage-label" style="fill:${fill};font-weight:${weight};font-size:${fs}px">${escapeHtml(lines[0])}</text>`;
    }
    const lineH = fs + 2;
    const y0 = midY - lineH / 2;
    const tspans = lines.map((line, i) =>
      `<tspan x="${anchorX}" dy="${i === 0 ? 0 : lineH}">${escapeHtml(line)}</tspan>`
    ).join("");
    return `<text x="${anchorX}" y="${y0}" text-anchor="end" class="kpi-chart-label kpi-funnel-stage-label" style="fill:${fill};font-weight:${weight};font-size:${fs}px">${tspans}</text>`;
  }

  function salesCostFunnelSvg(stages) {
    const n = stages.length;
    const gap = 8;
    const hasImpr = (stages || []).some(s => s && s.key === "impr");
    const top = hasImpr ? 22 : 8;
    const segHeights = stages.map(s => salesCostFunnelStageSegHeight(s));
    const height = top + segHeights.reduce((a, h) => a + h, 0) + (n - 1) * gap + 8;
    const barLeft = 118;
    const labelBandHalf = Math.max(0, ...(stages || []).map(s => salesFunnelStageLabelBandHalf(s)));
    let maxHalf = Math.max(387, labelBandHalf);
    const minHalf = Math.round(maxHalf * (155 / 340));
    const barRight = barLeft + 2 * maxHalf;
    const width = Math.max(900, barRight + 10);
    const cx = (barLeft + barRight) / 2;
    const stageLabelX = barLeft - 8;
    const lowerStages = stages.filter(s => s.key !== "impr");
    const maxVolLower = Math.max(1, ...lowerStages.map(s => Number(s.volume) || 0));
    /* Impressions dwarf lower stages. Use full plot width so the top row reads largest. Kate 12/05/2026. */
    const halves = stages.map(stage => {
      const labelHalf = salesFunnelStageLabelBandHalf(stage);
      let half;
      if (stage.key === "impr") half = maxHalf;
      else if (stage.volumeText === "—" && !(Number(stage.volume) > 0)) {
        half = minHalf + (maxHalf - minHalf) * 0.45;
      } else {
        half = salesCostFunnelBandHalf(stage.volume, maxVolLower, maxHalf, minHalf);
      }
      return Math.max(half, labelHalf);
    });
    let yCursor = top;
    const bands = stages.map((stage, i) => {
      const segH = segHeights[i];
      const half0 = halves[i];
      let half1 = i + 1 < n
        ? (halves[i] * 0.72 + halves[i + 1] * 0.28)
        : Math.max(minHalf * 0.85, halves[i] * 0.78);
      const labelHalf = salesFunnelStageLabelBandHalf(stage);
      if (labelHalf > 0 && half1 < labelHalf * 0.92) {
        half1 = labelHalf * 0.92;
      }
      const y0 = yCursor;
      const y1 = y0 + segH;
      yCursor = y1 + gap;
      const midY = (y0 + y1) / 2;
      const isImpr = stage.key === "impr";
      const hasSlices = (stage.slices || []).some(s => Number(s.value) > 0);
      const slicePack = salesCostFunnelSlicePolys(
        cx,
        half0,
        half1,
        y0,
        y1,
        stage.slices,
        stage.color,
        salesCostFunnelStageSliceMax(stage),
        isImpr
          ? { muted: true, maxFontSize: SALES_FUNNEL_SLICE_COUNT_FS }
          : { maxFontSize: SALES_FUNNEL_SLICE_COUNT_FS }
      );
      const stageTotal = hasSlices
        ? ""
        : `<text x="${cx}" y="${midY}" dominant-baseline="middle" text-anchor="middle" class="kpi-chart-total" style="fill:#ffffff;font-size:${SALES_FUNNEL_SLICE_COUNT_FS}px;font-weight:800">${escapeHtml(stage.volumeText)}</text>`;
      const stageClass = isImpr ? " kpi-funnel-stage-impr" : " kpi-funnel-stage-core";
      return `<g class="kpi-funnel-stage${stageClass}">
        ${slicePack.svg}
        ${salesFunnelStageLabelSvg(stage.label, stageLabelX, midY)}
        ${stageTotal}
      </g>`;
    }).join("");
    const aria = stages.map(s => {
      const sliceBit = (s.slices || []).length
        ? ` (${s.slices.map(x => `${x.label} ${x.value}`).join(", ")})`
        : "";
      return `${s.label} ${s.volumeText}${sliceBit}`;
    }).join(", ");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-sales-funnel-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Sales funnel: ${aria}">
      ${bands}
    </svg>`;
  }

  function funnelStageTransitionCellHtml(fromLbl, toLbl, avgPct) {
    return `<div class="kpi-funnel-stage-transition">` +
      `<div class="kpi-funnel-stage-transition-title">` +
      `<span class="kpi-funnel-stage-line">${escapeHtml(fromLbl)} <span class="kpi-funnel-stage-arrow" aria-hidden="true">→</span> ${escapeHtml(toLbl)}</span>` +
      `</div>` +
      `<div class="kpi-funnel-stage-transition-avg">` +
      `<span class="kpi-funnel-stage-avg-label">All channels</span>` +
      `<span class="kpi-funnel-stage-avg-val">${escapeHtml(String(avgPct))}</span>` +
      `</div>` +
      `</div>`;
  }

  function salesFunnelRankListHtml(ranked, fmtRate, fmtCount, lowerLabel, upperLabel) {
    if (!ranked.length) return "—";
    const lowerHead = lowerLabel || "Lower";
    const upperHead = upperLabel || "Upper";
    const topRanked = ranked.slice(0, 4);
    const body = topRanked.map((c, idx) => {
      const rateStr = c.prevVal > 0 ? fmtRate((c.nextVal / c.prevVal) * 100) : "—";
      const prevShown = c.prevVal > 0 ? fmtCount(c.prevVal) : "—";
      const countTip = `${lowerHead} and ${upperHead}: ${fmtCount(c.nextVal)} at ${lowerHead}, ${prevShown === "—" ? "no volume" : fmtCount(c.prevVal)} at ${upperHead} for this channel (May through Nov 2026 on file).`;
      const chLabel = salesFunnelRankChannelLabel(c.label);
      return `<tr>
        <td class="kpi-funnel-rank-td-rank">#${idx + 1}</td>
        <td class="kpi-funnel-rank-td-channel"><span class="kpi-stack-swatch" style="background:${c.color}" aria-hidden="true"></span><span class="kpi-funnel-rank-channel-name">${escapeHtml(chLabel)}</span></td>
        <td class="kpi-funnel-rank-td-rate">${rateStr}</td>
        <td class="kpi-funnel-rank-td-stage kpi-funnel-rank-td-lower" title="${escapeHtml(countTip)}">${fmtCount(c.nextVal)}</td>
        <td class="kpi-funnel-rank-td-stage kpi-funnel-rank-td-upper" title="${escapeHtml(countTip)}">${prevShown}</td>
      </tr>`;
    }).join("");
    return `<table class="kpi-table kpi-chart-table kpi-funnel-rank-table" aria-label="Top 4 channel rankings">
        <colgroup>
          <col class="kpi-funnel-rank-col-rank" />
          <col class="kpi-funnel-rank-col-channel" />
          <col class="kpi-funnel-rank-col-rate" />
          <col class="kpi-funnel-rank-col-lower" />
          <col class="kpi-funnel-rank-col-upper" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" class="kpi-funnel-rank-th-rank">Rank</th>
            <th scope="col" class="kpi-funnel-rank-th-channel">Channel</th>
            <th scope="col" class="kpi-funnel-rank-th-rate">Conv %</th>
            <th scope="col" class="kpi-funnel-rank-th-stage kpi-funnel-rank-th-lower">${escapeHtml(lowerHead)}</th>
            <th scope="col" class="kpi-funnel-rank-th-stage kpi-funnel-rank-th-upper">${escapeHtml(upperHead)}</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
      </table>`;
  }

  function salesCostFunnelStageConversionTableHtml(stages) {
    if (!stages || stages.length < 2) return "";
    const shortName = {
      impr: "Impressions",
      clicks: "Clicks",
      contacts: "Contacts",
      cases: "Signed Cases"
    };
    const transitionTitle = {
      impr: "Impressions",
      clicks: "Clicks",
      contacts: "Direct Contacts",
      cases: "Signed Cases"
    };
    const fmtRate = pct => {
      if (pct <= 0) return "0%";
      if (Math.abs(pct - 100) < 0.05) return "100%";
      return pct < 0.2 ? `${pct.toFixed(2)}%` : `${pct.toFixed(1)}%`;
    };
    const fmtCount = n => Math.round(Number(n) || 0).toLocaleString("en-US");
    const byKey = new Map(stages.map(s => [s.key, s]));
    const pairs = [
      ["impr", "clicks"],
      ["clicks", "contacts"],
      ["contacts", "cases"]
    ];
    const rows = [];
    pairs.forEach(([fromKey, toKey]) => {
      const prev = byKey.get(fromKey);
      const next = byKey.get(toKey);
      if (!prev || !next) return;
      const prevMap = salesFunnelStageSliceMap(prev);
      const nextMap = salesFunnelStageSliceMap(next);
      const labelSet = new Set();
      ((prev && prev.slices) || []).concat((next && next.slices) || []).forEach(s => {
        if (s && s.label) labelSet.add(s.label);
      });
      const labels = [];
      SALES_FUNNEL_RANK_CHANNELS.forEach(l => {
        if (labelSet.has(l)) labels.push(l);
      });
      if (labelSet.has("Other")) labels.push("Other");
      labelSet.forEach(l => {
        if (!labels.includes(l)) labels.push(l);
      });
      const candidates = [];
      labels.forEach(label => {
        const p = prevMap.get(label);
        const n = nextMap.get(label);
        const prevVal = p ? Number(p.value) || 0 : 0;
        const nextVal = n ? Number(n.value) || 0 : 0;
        if (prevVal <= 0 && nextVal <= 0) return;
        if (prevVal > 0 && nextVal > prevVal) return;
        const rateSort = prevVal > 0 ? (nextVal / prevVal) * 100 : -1;
        candidates.push({
          label,
          color: (n && n.color) || (p && p.color) || salesFunnelRankChannelColor(label),
          prevVal,
          nextVal,
          rateSort
        });
      });
      candidates.sort((a, b) =>
        b.rateSort - a.rateSort || b.nextVal - a.nextVal || b.prevVal - a.prevVal || a.label.localeCompare(b.label)
      );
      const ranked = candidates;
      const fromLbl = transitionTitle[prev.key] || prev.label;
      const toLbl = transitionTitle[next.key] || next.label;
      const prevTot = Number(prev.volume) || 0;
      const nextTot = Number(next.volume) || 0;
      const avgPct = fromKey === "contacts" && toKey === "cases"
        ? (salesFunnelContactsToSignedPack(stages).label || "—")
        : prevTot > 0
        ? fmtRate((nextTot / prevTot) * 100)
        : "—";
      const lowerCountLabel = shortName[next.key] || toLbl;
      const upperCountLabel = shortName[prev.key] || fromLbl;
      const stageCell = funnelStageTransitionCellHtml(fromLbl, toLbl, avgPct);
      const rankHtml = salesFunnelRankListHtml(ranked, fmtRate, fmtCount, lowerCountLabel, upperCountLabel);
      rows.push([stageCell, rankHtml]);
    });
    return kpiDetailTable(
      ["Stage Transition", "Channel Rankings"],
      rows,
      { stackedHeads: true }
    );
  }

  function salesCostFunnelChartBlockHtml() {
    const stages = salesCostFunnelStages();
    return chartBlock({
      helpId: "sales-cost-funnel",
      title: "Sales Funnel",
      chart: salesCostFunnelSvg(stages),
      legend: salesCostFunnelLegendHtml(stages),
      table: salesCostFunnelStageConversionTableHtml(stages),
      splitStack: true,
      cardClass: "kpi-chart-card-sales-funnel"
    });
  }

  function salesFunnelSectionHtml() {
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-sales-funnel" data-feedback-label="Sales Funnel">
      ${statusCorner(true)}
      ${kpiHelpBtn("sales-cost-funnel")}
      ${kpiSectionStaticHead("Sales Funnel", "Impressions, clicks, contacts, signed")}
      <div class="kpi-section-body">
        <div class="data-chart-table-stack">
          ${salesCostFunnelChartBlockHtml()}
        </div>
      </div>
    </section>`;
  }

  /** Months with both LSA + digital volume & spend (for cost trend). */
  function costCompareMonths(rows) {
    return chronological(
      (rows || [])
        .filter(r => r.leads > 0 && r.adsLeads > 0 && r.lsaSpend > 0 && r.adsSpend > 0)
        .map(r => {
          const lsaCpl = r.lsaSpend / r.leads;
          const digCpl = r.adsSpend / r.adsLeads;
          return {
            month: r.month,
            partial: /\*/.test(r.month || ""),
            lsaCpl,
            digCpl,
            lsaVsDigRatio: lsaCpl / digCpl
          };
        })
    );
  }

  /** Grouped bars: LSA $/call vs digital $/call by month. */
  function lsaVsDigitalCostTrendChart(rows) {
    const months = costCompareMonths(rows);
    if (!months.length) return "";
    const w = 540;
    const h = 260;
    const pad = { l: 54, r: 18, t: 34, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const max = chartAxisMax(months.map(m => Math.max(m.lsaCpl, m.digCpl)));
    const axisMax = max;
    const colors = { lsa: CHANNEL_COLORS.LSA, dig: CHANNEL_COLORS.Search };
    const ticks = axisTicks(axisMax, 5).map(t => {
      const y = pad.t + plotH * (1 - t / axisMax);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">$${t}</text>
      </g>`;
    }).join("");
    const slot = plotW / months.length;
    const barW = Math.min(28, slot * 0.28);
    const bars = months.map((m, i) => {
      const cx = pad.l + slot * i + slot / 2;
      const lsaH = Math.max(4, (plotH * m.lsaCpl) / axisMax);
      const digH = Math.max(4, (plotH * m.digCpl) / axisMax);
      const lsaY = pad.t + plotH - lsaH;
      const digY = pad.t + plotH - digH;
      const label = m.partial ? `${escapeHtml(m.month)} partial` : escapeHtml(m.month);
      return `<g>
        <rect x="${cx - barW - 3}" y="${lsaY}" width="${barW}" height="${lsaH}" rx="4" fill="${colors.lsa}"/>
        <text x="${cx - barW / 2 - 3}" y="${barLabelY(lsaY, pad.t, 7)}" text-anchor="middle" class="kpi-chart-total">${fmtMoney(m.lsaCpl)}</text>
        <rect x="${cx + 3}" y="${digY}" width="${barW}" height="${digH}" rx="4" fill="${colors.dig}"/>
        <text x="${cx + barW / 2 + 3}" y="${barLabelY(digY, pad.t, 7)}" text-anchor="middle" class="kpi-chart-total">${fmtMoney(m.digCpl)}</text>
        <text x="${cx}" y="${h - 14}" text-anchor="middle" class="kpi-chart-label">${label}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="LSA vs digital cost per call trend by month">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
      <text x="14" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 14 ${pad.t + plotH / 2})" class="kpi-chart-axis">$/call</text>
    </svg>`;
  }

  function lsaVsDigitalCostTrendLegend() {
    return channelLegend([
      { name: "LSA $/call", color: CHANNEL_COLORS.LSA },
      { name: "Digital $/call", color: CHANNEL_COLORS.Search }
    ]);
  }

  function lsaVsDigitalCostTrendNote(rows) {
    const months = costCompareMonths(rows);
    if (!months.length) return "";
    const complete = months.filter(m => !m.partial);
    const blendLsa = complete.reduce((s, m) => s + m.lsaCpl * ((rows.find(r => r.month === m.month) || {}).leads || 0), 0);
    const blendLsaCalls = complete.reduce((s, m) => s + ((rows.find(r => r.month === m.month) || {}).leads || 0), 0);
    const blendDig = complete.reduce((s, m) => s + m.digCpl * ((rows.find(r => r.month === m.month) || {}).adsLeads || 0), 0);
    const blendDigCalls = complete.reduce((s, m) => s + ((rows.find(r => r.month === m.month) || {}).adsLeads || 0), 0);
    const blendRatio = blendDigCalls && blendLsaCalls
      ? (blendLsa / blendLsaCalls) / (blendDig / blendDigCalls)
      : 0;
    const trend = months
      .map(m => `${escapeHtml(m.month)}${m.partial ? " partial" : ""} ${m.lsaVsDigRatio.toFixed(2)}×`)
      .join(" · ");
    const basis = complete.map(m => m.month).join("–") || "complete months";
    return `<p class="data-inline-note">LSA cost ${trend} digital. ${escapeHtml(basis)} blended ratio: ${blendRatio.toFixed(2)}×.</p>`;
  }

  /** Ordinary least-squares line: y ≈ slope * x + intercept. */
  function linearTrendFit(xs, ys) {
    const n = xs.length;
    if (n < 2) return null;
    let sx = 0;
    let sy = 0;
    let sxy = 0;
    let sxx = 0;
    for (let i = 0; i < n; i++) {
      sx += xs[i];
      sy += ys[i];
      sxy += xs[i] * ys[i];
      sxx += xs[i] * xs[i];
    }
    const denom = n * sxx - sx * sx;
    if (!denom) return null;
    const slope = (n * sxy - sx * sy) / denom;
    const intercept = (sy - slope * sx) / n;
    return { slope, intercept };
  }

  function monthChronoIndex(month) {
    const key = String(month || "").replace(/\*$/, "").slice(0, 3);
    const map = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : 0;
  }

  function cashGoalMonthly() {
    const n = Number((DATA.cashCollectedTotals || {}).cashGoalMonthly);
    return Number.isFinite(n) && n > 0 ? n : 130000;
  }

  function cashCollectedChart(rows) {
    rows = chronological(rows);
    if (!rows.length) return "";
    const years = [...new Set(rows.map(r => Number(r.year)).filter(Boolean))];
    const singleYear = years.length === 1 ? years[0] : null;
    const expenseEarly2025 = 35000; /* Jan–Mar */
    const expenseLate2025 = 65000; /* Apr–Dec */
    const cashGoal = cashGoalMonthly();
    const projColor = "#1e3a8a";
    const trendColor = "#c45c26";
    const expenseColor = "#9a3f14";
    function expenseFor2025Month(month) {
      const key = String(month || "").replace(/\*$/, "");
      return key === "Jan" || key === "Feb" || key === "Mar" ? expenseEarly2025 : expenseLate2025;
    }
    const totals = DATA.cashCollectedTotals || {};
    const partialKey = String(totals.partialMonthKey || "").replace(/\*$/, "");
    const current = rows.find(r => partialKey && String(r.month || "").replace(/\*$/, "") === partialKey && /\*/.test(r.month || ""))
      || [...rows].reverse().find(r => /\*/.test(r.month || ""));
    const tileKey = periodToChannelMonth(DATA.period);
    const daysElapsed = current && Number(current.daysElapsed) > 0
      ? Number(current.daysElapsed)
      : (partialKey && tileKey === partialKey
        ? Number(totals.partialDaysElapsed) || 1
        : Number(totals.augDaysElapsed) || Number(totals.partialDaysElapsed) || 12);
    const daysInMonth = partialKey && tileKey === partialKey
      ? Number(totals.partialDaysInMonth) || daysInCalendarMonth(partialKey)
      : Number(totals.augDaysInMonth) || Number(totals.partialDaysInMonth) || 31;
    const currentPace = current
      ? {
          collected: Number(current.credit) || 0,
          projected: monthRevenuePaceProjected(current.credit, daysElapsed, daysInMonth, partialKey || tileKey),
          daysElapsed,
          daysInMonth
        }
      : null;
    const max = chartAxisMax([
      ...rows.map(r => r.credit),
      singleYear === 2025 ? expenseLate2025 : cashGoal,
      currentPace ? currentPace.projected : 0
    ]);
    const w = Math.max(720, rows.length * 80 + 110);
    const h = 340;
    const pad = { l: 58, r: 18, t: 48, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / rows.length;
    const barW = Math.min(58, slot * 0.78);
    const ticks = axisTicks(max, 3).map(tick => {
      const y = pad.t + plotH * (1 - tick / max);
      const val = Math.round(tick / 1000);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">$${val}k</text>
      </g>`;
    }).join("");
    const goalY = pad.t + plotH * (1 - cashGoal / max);
    const dividerIndex = Math.max(0, rows.findIndex(r => Number(r.year) === 2026));
    const dividerX = pad.l + dividerIndex * slot;
    const expense2025Segs = [];
    rows.forEach((r, i) => {
      if (Number(r.year) !== 2025) return;
      const level = expenseFor2025Month(r.month);
      const y = pad.t + plotH * (1 - level / max);
      const x1 = pad.l + i * slot;
      const x2 = x1 + slot;
      const prev = expense2025Segs[expense2025Segs.length - 1];
      if (prev && prev.level === level) {
        prev.x2 = x2;
      } else {
        expense2025Segs.push({ level, y, x1, x2 });
      }
    });
    const expenseLineHtml = expense2025Segs.map(seg => {
      const label = seg.level === expenseEarly2025 ? "$35k Jan–Mar" : "$65k Apr–Dec";
      const labelX = seg.level === expenseEarly2025 ? seg.x2 - 4 : seg.x1 + 4;
      const labelAnchor = seg.level === expenseEarly2025 ? "end" : "start";
      return `<g>
        <line x1="${seg.x1}" y1="${seg.y}" x2="${seg.x2}" y2="${seg.y}" stroke="${expenseColor}" stroke-width="2" stroke-dasharray="7 5"/>
        <text x="${labelX}" y="${seg.y - 8}" text-anchor="${labelAnchor}" class="kpi-chart-total" style="fill:${expenseColor}">${label}</text>
      </g>`;
    }).join("");
    const trendYears = singleYear ? [singleYear] : [2025, 2026];
    const trendLineHtml = trendYears.map(year => {
      const pts = [];
      rows.forEach((r, i) => {
        if (Number(r.year) !== year) return;
        const isCurrent = Boolean(current && r === current);
        const yVal = isCurrent && currentPace ? currentPace.projected : Number(r.credit) || 0;
        pts.push({
          displayIndex: i,
          chrono: monthChronoIndex(r.month),
          yVal,
          cx: pad.l + i * slot + slot / 2
        });
      });
      if (pts.length < 2) return "";
      const fit = linearTrendFit(pts.map(p => p.chrono), pts.map(p => p.yVal));
      if (!fit) return "";
      const yForChrono = chrono => {
        const yFit = fit.slope * chrono + fit.intercept;
        return pad.t + plotH * (1 - Math.max(0, Math.min(max, yFit)) / max);
      };
      const fitted = pts
        .slice()
        .sort((a, b) => a.displayIndex - b.displayIndex)
        .map(p => `${p.cx.toFixed(1)},${yForChrono(p.chrono).toFixed(1)}`);
      const labelPt = pts.reduce((best, p) => (p.displayIndex < best.displayIndex ? p : best), pts[0]);
      /* Keep Trend in the top pad so it never sits on a bar total · Kate 10/18/2026 */
      const labelY = chartTopAnnoY(pad.t);
      return `<g class="kpi-cash-trend-${year}" aria-label="${year} cash trend line">
        <polyline points="${fitted.join(" ")}" fill="none" stroke="${trendColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="${labelPt.cx + 10}" y="${labelY}" text-anchor="start" class="kpi-chart-total" style="fill:${trendColor}">Trend</text>
      </g>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const isCurrent = Boolean(current && r === current);
      const collected = Number(r.credit) || 0;
      const bh = Math.max(6, (plotH * collected) / max);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const fill = cashTierFill(collected) || "#5c4f45";
      const applicableTarget = Number(r.year) === 2026 ? cashGoal : expenseFor2025Month(r.month);
      const cx = x + barW / 2;
      let projection = "";
      if (isCurrent && currentPace && currentPace.projected > collected) {
        const projH = Math.max(bh + 4, (plotH * currentPace.projected) / max);
        const py = pad.t + plotH - projH;
        const diamond = 6;
        projection = `<rect x="${x}" y="${py}" width="${barW}" height="${projH}" rx="4" fill="${projColor}" fill-opacity="0.28"/>
        <line x1="${x - 6}" x2="${x + barW + 6}" y1="${py}" y2="${py}" stroke="${projColor}" stroke-width="2.5"/>
        <rect x="${cx - diamond}" y="${py - diamond}" width="${diamond * 2}" height="${diamond * 2}" transform="rotate(45 ${cx} ${py})" fill="${projColor}"/>
        <text x="${cx}" y="${py - 12}" text-anchor="middle" class="kpi-chart-total" style="fill:${projColor}">$${Math.round(currentPace.projected / 1000)}k proj</text>`;
      }
      const collectedLabelY = barLabelY(y, pad.t, 8);
      const collectedFill = cashBarLabelFill(collected, applicableTarget);
      return `<g>
        ${projection}
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="${fill}"/>
        <text x="${cx}" y="${collectedLabelY}" text-anchor="middle" class="kpi-chart-total" style="fill:${collectedFill}">$${Math.round(collected / 1000)}k</text>
        <text x="${cx}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    const yearTitle = singleYear != null
      ? ""
      : `<line x1="${dividerX}" y1="10" x2="${dividerX}" y2="${h - pad.b + 10}" stroke="#7a6a58" stroke-width="2" stroke-dasharray="4 6"/>`;
    const showGoal = singleYear == null || singleYear === 2026;
    const goalLineHtml = showGoal
      ? `<line x1="${singleYear === 2026 ? pad.l : dividerX}" y1="${goalY}" x2="${w - pad.r}" y2="${goalY}" stroke="#3a1a6e" stroke-width="2.5" stroke-dasharray="7 5"/>
      <text x="${(singleYear === 2026 ? pad.l : dividerX) + 8}" y="${goalY - 8}" text-anchor="start" class="kpi-chart-total" style="fill:#3a1a6e">$${Math.round(cashGoal / 1000)}k goal</text>`
      : "";
    const ariaYear = singleYear ? String(singleYear) : "selected year";
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-cash-long-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly Revenue">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      ${yearTitle}
      ${goalLineHtml}
      ${expenseLineHtml}
      ${bars}
      ${trendLineHtml}
    </svg>`;
  }

  function casesCreatedChart(rows) {
    rows = chronological(rows);
    if (!rows.length) return "";
    const years = [...new Set(rows.map(r => Number(r.year)).filter(Boolean))];
    const singleYear = years.length === 1 ? years[0] : null;
    const values = rows.filter(r => r.newCases != null).map(r => Number(r.newCases) || 0);
    const max = chartAxisMax(values);
    const w = Math.max(720, rows.length * 80 + 110);
    const h = 340;
    const pad = { l: 58, r: 18, t: 42, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / rows.length;
    const barW = Math.min(58, slot * 0.78);
    const dividerIndex = Math.max(0, rows.findIndex(r => Number(r.year) === 2026));
    const dividerX = pad.l + dividerIndex * slot;
    const ticks = axisTicks(max, 3).map(val => {
      const y = pad.t + plotH * (1 - val / max);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${val}</text>
      </g>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const missing = r.newCases == null;
      const value = missing ? 0 : Number(r.newCases) || 0;
      const bh = missing ? Math.max(34, plotH * 0.18) : Math.max(6, (plotH * value) / max);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const fill = missing ? "#64748b" : "#3a1a6e";
      const label = missing ? "No data" : String(value);
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="${fill}"${missing ? ' opacity="0.72"' : ""}/>
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total" style="fill:${fill}">${escapeHtml(label)}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    const trendColors = { 2025: "#c45c26", 2026: "#1e3a8a" };
    const trendYears = singleYear ? [singleYear] : [2025, 2026];
    const trendHtml = trendYears.map(year => {
      const stats = casesYearStats(rows, year);
      if (!stats || !stats.fit || stats.months.length < 2) return "";
      const pts = stats.months.map(r => {
        const i = rows.findIndex(x => Number(x.year) === year && x.month === r.month);
        const cx = pad.l + i * slot + slot / 2;
        const yFit = stats.fit.slope * monthChronoIndex(r.month) + stats.fit.intercept;
        const y = pad.t + plotH * (1 - Math.max(0, Math.min(max, yFit)) / max);
        return `${cx.toFixed(1)},${y.toFixed(1)}`;
      });
      const first = stats.months[0];
      const firstI = rows.findIndex(x => Number(x.year) === year && x.month === first.month);
      const firstCx = pad.l + firstI * slot + slot / 2;
      const color = trendColors[year];
      return `<g class="kpi-cases-trend-${year}" aria-label="${year} cases trend">
        <polyline points="${pts.join(" ")}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="${firstCx + 8}" y="${chartTopAnnoY(pad.t)}" text-anchor="start" class="kpi-chart-total" style="fill:${color}">Trend</text>
      </g>`;
    }).join("");
    const yearTitle = singleYear != null
      ? ""
      : `<line x1="${dividerX}" y1="10" x2="${dividerX}" y2="${h - pad.b + 10}" stroke="var(--secondary)" stroke-width="2" stroke-dasharray="4 6"/>`;
    const ariaYear = singleYear ? String(singleYear) : "comparable months";
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-cash-long-chart kpi-cases-created-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Cases created by month">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      ${yearTitle}
      ${bars}
      ${trendHtml}
    </svg>`;
  }

  function casesYearStats(rows, year) {
    const months = chronological(rows || []).filter(r =>
      Number(r.year) === year && r.newCases != null && !/\*/.test(String(r.month || ""))
    );
    const values = months.map(r => Number(r.newCases) || 0);
    if (!values.length) return null;
    const total = values.reduce((sum, n) => sum + n, 0);
    const momRatios = [];
    for (let i = 1; i < values.length; i++) {
      if (!values[i - 1]) continue;
      momRatios.push((values[i] - values[i - 1]) / values[i - 1]);
    }
    const avgMom = momRatios.length
      ? momRatios.reduce((sum, n) => sum + n, 0) / momRatios.length
      : null;
    const xs = months.map(r => monthChronoIndex(r.month));
    return {
      year,
      months,
      span: `${String(months[0].month).replace(/\*$/, "")}–${String(months[months.length - 1].month).replace(/\*$/, "")}`,
      total,
      avg: total / values.length,
      avgMom,
      fit: linearTrendFit(xs, values)
    };
  }

  function fmtSignedPct(ratio) {
    if (ratio == null || !Number.isFinite(ratio)) return "—";
    const pct = Math.round(ratio * 100);
    return `${pct > 0 ? "+" : ""}${pct}%`;
  }

  function casesTrendSlopeLabel(fit) {
    if (!fit || !Number.isFinite(fit.slope)) return "—";
    if (Math.abs(fit.slope) < 0.05) return "Flat";
    const n = Math.round(fit.slope * 10) / 10;
    return `${n > 0 ? "+" : ""}${n} cases/mo`;
  }

  function casesCreatedTrendTable(rows) {
    const years = [2025, 2026].map(year => casesYearStats(rows, year)).filter(Boolean);
    const partial = chronological(rows || []).find(r =>
      Number(r.year) === 2026 && r.newCases != null && /\*/.test(String(r.month || ""))
    );
    const body = years.map(s => [
      String(s.year),
      escapeHtml(s.span),
      String(s.total),
      String(Math.round(s.avg)),
      fmtSignedPct(s.avgMom),
      escapeHtml(casesTrendSlopeLabel(s.fit))
    ]);
    if (partial) {
      body.push([
        `2026 ${String(partial.month || "Oct*").replace(/\*$/, "")}*`,
        "MTD through export",
        String(partial.newCases),
        "—",
        "—",
        "Not in trend"
      ]);
    }
    return kpiDetailTable(
      ["Year", "Span", "Total", "Avg / month", "Avg MoM", "Trend"],
      body
    );
  }

  function cashCollectedTable(rows, yearLabel) {
    const list = rows || [];
    const totCredit = list.reduce((s, r) => s + (Number(r.credit) || 0), 0);
    const totCases = list.reduce((s, r) => s + (Number(r.newCases) || 0), 0);
    const totCollections = list.reduce((s, r) => s + (Number(r.creditCollections) || 0), 0);
    const totPer = totCases > 0 ? fmtMoney(totCredit / totCases) : "—";
    const totalLabel = String(yearLabel || "") === "2026" ? "2026 YTD" : "Total";
    return kpiDetailAccordion(
      "Cash Table",
      `${list.length} months`,
      ["Month", "Revenue", "Current Clients", "New Cases", "Revenue / New Case"],
      newestFirst(list).map(r => {
        const per = r.newCases ? r.credit / r.newCases : null;
        const coll = Number(r.creditCollections);
        const collShow = Number.isFinite(coll) && coll > 0 ? fmtCashTier(coll) : "—";
        return [
          escapeHtml(r.month),
          fmtCashTier(r.credit),
          collShow,
          r.newCases != null ? String(r.newCases) : "—",
          per != null ? fmtMoney(per) : "—"
        ];
      }),
      true,
      [escapeHtml(totalLabel), fmtMoney(totCredit), totCollections > 0 ? fmtMoney(totCollections) : "—", String(totCases), totPer]
    );
  }

  function lsaEfficiencyTable(rows) {
    const newest = chronological(rows);
    const tot = newest.reduce((a, r) => ({
      leads: a.leads + (Number(r.leads) || 0),
      charged: a.charged + (Number(r.charged) || 0),
      lsaSpend: a.lsaSpend + (Number(r.lsaSpend) || 0)
    }), { leads: 0, charged: 0, lsaSpend: 0 });
    const overall = DATA.lsaChargeRateOverall || {};
    const moneyOrDash = n => n == null || !Number.isFinite(Number(n)) ? "—" : fmtMoney(n);
    return kpiDetailTable(
      ["Period", "LSA leads", "Charged", "Charge rate", "LSA media", "LSA media / charged lead"],
      [
        ...newest.map(r => [
          escapeHtml(r.month) + " 2026",
          String(r.leads),
          String(r.charged),
          Math.round((r.charged / r.leads) * 100) + "%",
          moneyOrDash(r.lsaSpend),
          r.charged && r.lsaSpend != null ? fmtMoney(r.lsaSpend / r.charged) : "—"
        ]),
        [
          "May–Aug* totals",
          String(tot.leads),
          String(tot.charged),
          Math.round((tot.charged / tot.leads) * 100) + "%",
          tot.lsaSpend ? fmtMoney(tot.lsaSpend) : "—",
          tot.charged && tot.lsaSpend ? fmtMoney(tot.lsaSpend / tot.charged) : "—"
        ],
        [
          "May–Aug* overall",
          String(overall.leads || tot.leads),
          String(overall.charged || tot.charged),
          (overall.pct != null ? overall.pct + "%" : "—"),
          "—",
          "—"
        ]
      ]
    );
  }

  function lsaMatchedFeeBars() {
    const months = (DATA.lsaMatchedCases && DATA.lsaMatchedCases.months) || [];
    const vals = months.map(r => Number(r.trustSum) || 0);
    const w = 720;
    const h = 280;
    const pad = { l: 64, r: 18, t: 36, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const axisMax = Math.max(40000, chartAxisMax(vals, 5000));
    const slot = plotW / Math.max(months.length, 1);
    const barW = Math.min(48, slot * 0.68);
    const ticks = axisTicks(axisMax, 4).map(value => {
      const y = pad.t + plotH * (1 - value / axisMax);
      const label = value === 0 ? "$0" : `$${Math.round(value / 1000)}k`;
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${label}</text>
      </g>`;
    }).join("");
    const bars = months.map((r, i) => {
      const val = Number(r.trustSum) || 0;
      const bh = val ? Math.max(4, (plotH * val) / axisMax) : 0;
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const roundedK = Math.round(val / 100) / 10;
      const shortVal = val >= 1000 ? `$${Number.isInteger(roundedK) ? roundedK : roundedK.toFixed(1)}k` : "$0";
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="3" fill="${CHANNEL_COLORS.LSA}"/>
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t, 6)}" text-anchor="middle" class="kpi-chart-total">${shortVal}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly Trust balance on LSA matched contacts, March to November, oldest to newest">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
    </svg>`;
  }

  function lsaMatchedCostBars() {
    const months = (DATA.lsaMatchedCases && DATA.lsaMatchedCases.months) || [];
    const costs = months.map(r => r.matches ? r.spend / r.matches : 0);
    const w = 720;
    const h = 280;
    const pad = { l: 64, r: 18, t: 36, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const maxCost = Math.max(...costs, 0);
    const axisMax = maxCost < 1500 ? 1500 : chartAxisMax(costs, 250);
    const slot = plotW / Math.max(months.length, 1);
    const barW = Math.min(48, slot * 0.65);
    const ticks = axisTicks(axisMax, 4).map(value => {
      const y = pad.t + plotH * (1 - value / axisMax);
      const label = value === 0 ? "$0" : `$${Math.round(value).toLocaleString("en-US")}`;
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${label}</text>
      </g>`;
    }).join("");
    const bars = months.map((r, i) => {
      const cost = r.matches ? r.spend / r.matches : 0;
      const bh = Math.max(4, (plotH * cost) / axisMax);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="3" fill="#6a5acd"/>
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t, 6)}" text-anchor="middle" class="kpi-chart-total">$${Math.round(cost)}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="LSA media divided by MyCase matches, March to November, oldest to newest">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
    </svg>`;
  }

  function lsaMatchedCasesSectionHtml() {
    const pack = DATA.lsaMatchedCases;
    if (!pack) return "";
    const spend = pack.months.reduce((sum, r) => sum + (Number(r.spend) || 0), 0);
    const feeRows = pack.months.slice().reverse().map(r => [
      escapeHtml(`${r.month} 2026`),
      String(r.trustN || 0),
      r.trustSum ? fmtMoney(r.trustSum) : "—"
    ]);
    feeRows.push([
      "Mar to Nov*",
      String(pack.trustClients),
      fmtMoney(pack.trustSum)
    ]);
    const costRows = pack.months.slice().reverse().map(r => {
      const perMatch = r.matches ? r.spend / r.matches : null;
      return [
        escapeHtml(`${r.month} 2026`),
        String(r.matches),
        r.trustSum ? fmtMoney(r.trustSum) : "—",
        fmtMoney(r.spend),
        perMatch != null ? fmtMoney(perMatch) : "—"
      ];
    });
    costRows.push([
      "Mar to Nov*",
      String(pack.matched),
      fmtMoney(pack.trustSum),
      fmtMoney(spend),
      fmtMoney(spend / pack.matched)
    ]);
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-lsa-matched-cases" data-feedback-label="LSA matched cases">
      ${statusCorner(true)}
      ${kpiSectionStaticHead("LSA Matched Cases", "Trust balance on MyCase matches through 11/27/2026")}
      <div class="kpi-section-body">
        ${chartPairGridHtml(
          chartBlock({
            title: "LSA Trust Balance",
            chart: lsaMatchedFeeBars(),
            table: kpiDetailTable(["Month", "Payments", "Trust $"], feeRows)
          }),
          chartBlock({
            title: "Cost Per Match",
            chart: lsaMatchedCostBars(),
            table: kpiDetailTable(
              ["Month", "Matches", "Trust $", "LSA Media", "Cost Per Match"],
              costRows
            )
          })
        )}
        ${sourceFootnote("lsa-matched-cases")}
        <p class="data-inline-note">${pack.matched} unique LSA leads match a MyCase contact through 11/27/2026, with ${pack.trustClients} Trust clients totaling ${fmtMoney(pack.trustSum)}. LSA media for March through November is ${fmtMoney(spend)}, or ${fmtMoney(spend / pack.matched)} per match.</p>
      </div>
    </section>`;
  }

  /** Lead Source tab: channel leads, MyCase matches, and Trust balance by month. Colors per pav-law-kpi-charts. */
  function leadSourceDualChart(months, opts) {
    const o = opts || {};
    const leads = months.map(r => Number(r.leads) || 0);
    const matches = months.map(r => Number(r.matches) || 0);
    const valueKey = o.valueKey === "feeSum" ? "feeSum" : "trustSum";
    const trust = months.map(r => Number(r[valueKey]) || 0);
    const leadsLabel = o.leadsLabel || "LSA leads";
    const leadsColor = o.leadsColor || CHANNEL_COLORS.LSA;
    const autoCountMax = raw => {
      const need = Math.max(4, Math.floor(raw) + 1);
      const niceSteps = [2, 3, 4, 5, 8, 10, 15, 20, 25, 30, 40, 50, 75, 100];
      for (let i = 0; i < niceSteps.length; i++) {
        if (niceSteps[i] * 4 >= need) return niceSteps[i] * 4;
      }
      return Math.ceil(need / 40) * 40;
    };
    const countMax = opts
      ? (Number(o.countMax) || autoCountMax(Math.max(...leads, ...matches, 0)))
      : 150;
    const maxTrustVal = Math.max(...trust, 0);
    const trustMax = maxTrustVal > 0 ? chartAxisMax(trust) : 4000;
    const w = Number(o.width) || 960;
    const h = Number(o.height) || 340;
    const pad = { l: 52, r: 62, t: 36, b: 52 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const n = months.length;
    const slot = plotW / n;
    const gap = o.width ? 8 : 5;
    const barW = o.width
      ? Math.max(24, Math.min(44, slot * 0.34))
      : Math.max(18, Math.min(34, slot * 0.36));
    const groupW = barW * 2 + gap;
    const colors = {
      leads: leadsColor,
      matches: "#3a1a6e",
      trust: "#1f8a65"
    };
    const fmtTrust = v => fmtMoneyChartAbbrev(v);
    const ticks = [0, 0.25, 0.5, 0.75, 1]
      .map(t => {
        const y = pad.t + plotH * (1 - t);
        return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 6}" y="${y + 3}" text-anchor="end" class="kpi-chart-axis">${Math.round(countMax * t)}</text>
        <text x="${w - pad.r + 6}" y="${y + 3}" text-anchor="start" class="kpi-chart-axis">${fmtTrust(trustMax * t)}</text>
      </g>`;
      })
      .join("");
    const series = [
      { key: "leads", data: leads, color: colors.leads },
      { key: "matches", data: matches, color: colors.matches }
    ];
    const bars = months
      .map((_, i) => {
        const groupX = pad.l + i * slot + (slot - groupW) / 2;
        return series
          .map((s, si) => {
            const v = s.data[i];
            const bh = v ? Math.max(3, (plotH * Math.min(v, countMax)) / countMax) : 0;
            const x = groupX + si * (barW + gap);
            const y = pad.t + plotH - bh;
            const label = v
              ? `<text x="${x + barW / 2}" y="${barLabelY(y, pad.t, 6)}" text-anchor="middle" class="kpi-chart-value" style="font-size:15px;font-weight:800;fill:var(--gg-brown,#3d3028)">${v}</text>`
              : "";
            return `<g>
            <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="3" fill="${s.color}"/>
            ${label}
          </g>`;
          })
          .join("");
      })
      .join("");
    const linePts = trust
      .map((v, i) => {
        const x = pad.l + i * slot + slot / 2;
        const y = pad.t + plotH - (plotH * v) / trustMax;
        return `${x},${y}`;
      })
      .join(" ");
    const dots = trust
      .map((v, i) => {
        const x = pad.l + i * slot + slot / 2;
        const y = pad.t + plotH - (plotH * v) / trustMax;
        const dotR = v > 0 ? 7 : 5;
        let valText = "";
        if (v > 0) {
          const leftH = leads[i] ? Math.max(3, (plotH * Math.min(leads[i], countMax)) / countMax) : 0;
          const rightH = matches[i] ? Math.max(3, (plotH * Math.min(matches[i], countMax)) / countMax) : 0;
          const leftLblY = leads[i] ? barLabelY(pad.t + plotH - leftH, pad.t, 6) : -999;
          const rightLblY = matches[i] ? barLabelY(pad.t + plotH - rightH, pad.t, 6) : -999;
          let ly = Math.max(pad.t - 6, y - 14);
          if (Math.abs(ly - leftLblY) < 20) ly = Math.max(pad.t - 6, Math.min(ly, leftLblY - 20));
          if (Math.abs(ly - rightLblY) < 20) ly = Math.max(pad.t - 6, Math.min(ly, rightLblY - 20));
          if (Math.abs(ly - leftLblY) < 18 || Math.abs(ly - rightLblY) < 18) ly = Math.min(pad.t + plotH - 6, y + 22);
          valText = `<text x="${x}" y="${ly}" text-anchor="middle" class="kpi-chart-value" style="font-size:14px;font-weight:800;fill:${colors.trust}">${fmtTrust(v)}</text>`;
        }
        return `<g>
        <circle cx="${x}" cy="${y}" r="${dotR}" fill="${colors.trust}" stroke="#fffcf7" stroke-width="2"/>
        ${valText}
      </g>`;
      })
      .join("");
    const xLabels = months
      .map((r, i) => {
        const x = pad.l + i * slot + slot / 2;
        return `<text x="${x}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label" style="font-size:15px;font-weight:700">${escapeHtml(r.month)}</text>`;
      })
      .join("");
    const lineLegendLabel = o.lineLegendLabel || "Trust balance";
    const lineAxisLabel = o.lineAxisLabel || "Trust $";
    const ariaLabel =
      o.ariaLabel ||
      `${leadsLabel}, MyCase matches, and ${lineLegendLabel.toLowerCase()} by month`;
    return `<svg class="kpi-chart-svg kpi-chart-svg-wide" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeHtml(ariaLabel)}">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
      <polyline points="${linePts}" fill="none" stroke="${colors.trust}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}${xLabels}
      <text x="14" y="${pad.t + plotH / 2}" text-anchor="middle" class="kpi-chart-axis" transform="rotate(-90 14 ${pad.t + plotH / 2})">Counts</text>
      <text x="${w - 12}" y="${pad.t + plotH / 2}" text-anchor="middle" class="kpi-chart-axis" transform="rotate(90 ${w - 12} ${pad.t + plotH / 2})">${escapeHtml(lineAxisLabel)}</text>
    </svg>
    <div class="kpi-chart-legend" style="display:flex;flex-wrap:wrap;gap:0.85rem;margin-top:0.5rem;align-items:center">
      <span class="kpi-legend-item"><span class="kpi-stack-swatch" style="background:${colors.leads}" aria-hidden="true"></span> ${escapeHtml(leadsLabel)}</span>
      <span class="kpi-legend-item"><span class="kpi-stack-swatch" style="background:${colors.matches}" aria-hidden="true"></span> MyCase matches</span>
      <span class="kpi-legend-item"><span class="kpi-stack-swatch" style="background:${colors.trust}" aria-hidden="true"></span> ${escapeHtml(lineLegendLabel)}</span>
    </div>`;
  }

  function leadSourceStatTile(value, label, tone, brand) {
    const toneClass = tone === "success" ? " kpi-stat-positive" : tone === "warning" ? " kpi-stat-attention" : "";
    const brandClass = brand ? ` ls-stat-tile-${escapeHtml(brand)}` : "";
    const moneyClass = /^\$/.test(String(value || "").trim()) ? " ls-stat-tile-money" : "";
    return `<div class="kpi-goal-card ls-stat-tile kpi-verified kpi-aug-updated${toneClass}${brandClass}${moneyClass}" aria-label="${escapeHtml(label)} ${escapeHtml(value)}">
      ${statusCorner(true)}
      <div class="kpi-goal-visual">
        <span class="kpi-stat-val">${leadSourceMoneyValueHtml(value)}</span>
        <span class="kpi-stat-label">${escapeHtml(label)}</span>
      </div>
    </div>`;
  }

  function leadSourceMatrixCell(value, hint, brand) {
    const brandClass = brand ? ` ls-stat-tile-${escapeHtml(brand)}` : "";
    const hintHtml = hint
      ? `<span class="ls-matrix-hint">${escapeHtml(hint)}</span>`
      : "";
    return `<div class="ls-matrix-cell kpi-goal-card ls-stat-tile kpi-verified kpi-aug-updated${brandClass}" role="cell">
      ${statusCorner(true)}
      <div class="kpi-goal-visual">
        <span class="kpi-stat-val">${leadSourceMoneyValueHtml(value)}</span>
        ${hintHtml}
      </div>
    </div>`;
  }

  function leadSourceChannelMatrixHtml(cols, metricRows) {
    const head = [
      `<div class="ls-matrix-corner" role="columnheader" aria-hidden="true"></div>`,
      ...cols.map(c =>
        `<div class="ls-matrix-colhead ls-stat-tile-${escapeHtml(c.brand)}" role="columnheader">${escapeHtml(c.label)}</div>`
      )
    ].join("");
    const body = metricRows.map(row => {
      const cells = row.cells.map((cell, i) =>
        leadSourceMatrixCell(cell.value, cell.hint || "", cols[i].brand)
      ).join("");
      return `<div class="ls-matrix-rowhead" role="rowheader">${escapeHtml(row.label)}</div>${cells}`;
    }).join("");
    return `<div class="ls-matrix" role="table" aria-label="Lead source channel matrix">
      ${head}
      ${body}
    </div>`;
  }

  /** Canvas-format chrome for Lead Source tab · mirrors directory + LSA match canvases */
  function lsPill(label, tone) {
    const t = tone === "info" ? " ls-pill-info" : " ls-pill-neutral";
    return `<span class="ls-pill${t}">${escapeHtml(label)}</span>`;
  }

  function lsCallout(title, body, tone) {
    const t = tone === "warning" ? " ls-callout-warning" : " ls-callout-info";
    return `<aside class="ls-callout${t}" role="note">
      <strong class="ls-callout-title">${escapeHtml(title)}</strong>
      <p class="ls-callout-body">${escapeHtml(body)}</p>
    </aside>`;
  }

  function lsCard(title, bodyHtml, opts) {
    const asOf = opts && opts.asOf
      ? `<span class="ls-card-asof">As of ${escapeHtml(opts.asOf)}</span>`
      : "";
    const draft = opts && opts.draftLabel
      ? `<span class="ls-card-draft">${wipMark()}<span class="ls-card-draft-label">${escapeHtml(opts.draftLabel)}</span></span>`
      : "";
    const verified = opts && opts.verified
      ? `<span class="ls-card-draft">${freshMark()}</span>`
      : "";
    const blocked = opts && opts.blocked
      ? `<span class="ls-card-draft ls-card-blocked">
          <span class="kpi-blocked-mark" title="Blocked" aria-label="Blocked"></span>
          <span class="ls-card-problem-label">${escapeHtml(opts.problemLabel || "Blocked")}</span>
        </span>`
      : "";
    const inaccurate = opts && opts.inaccurate
      ? `<span class="ls-card-draft ls-card-blocked">
          <span class="kpi-unverified-mark" title="Inaccurate" aria-label="Inaccurate"></span>
          <span class="ls-card-problem-label">Inaccurate</span>
        </span>`
      : "";
    const flagged = opts && opts.flaggedLabel
      ? `<span class="ls-card-draft">
          <span class="kpi-flag-mark" title="${escapeHtml(opts.flaggedLabel)}" aria-label="${escapeHtml(opts.flaggedLabel)}"></span>
          <span class="ls-card-problem-label">${escapeHtml(opts.flaggedLabel)}</span>
        </span>`
      : "";
    const headHtml =
      opts && opts.noHead
        ? ""
        : `<header class="ls-card-head">
        <h3 class="ls-card-title">${escapeHtml(title)}</h3>
        <div class="ls-card-meta">${asOf}${verified}${draft}${flagged}${blocked}${inaccurate}</div>
      </header>`;
    return `<article class="ls-card">
      ${headHtml}
      <div class="ls-card-body">${bodyHtml}</div>
    </article>`;
  }

  /** Directory contacts: Yelp, Justia, and FindLaw, Mar to Nov*. Colors match channel mix. */
  function directoryContactsChart(rows) {
    const lsa = rows.map(r => Number(r.lsa) || 0);
    const search = rows.map(r => Number(r.search) || 0);
    const websites = rows.map(r => Number(r.websites) || 0);
    const yelp = rows.map(r => Number(r.yelp) || 0);
    const justia = rows.map(r => Number(r.justia) || 0);
    const findlaw = rows.map(r => Number(r.findlaw) || 0);
    const countMax = chartAxisMax([...lsa, ...search, ...websites, ...yelp, ...justia, ...findlaw], 20);
    const w = 1040;
    const h = 320;
    const pad = { l: 50, r: 22, t: 36, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const n = rows.length;
    const slot = plotW / Math.max(n, 1);
    const barW = Math.max(9, Math.min(14, Math.floor((slot - 20) / 6) - 3));
    const gap = 3;
    const series = [
      { key: "lsa", data: lsa, color: CHANNEL_COLORS.LSA },
      { key: "search", data: search, color: CHANNEL_COLORS.Search },
      { key: "websites", data: websites, color: CHANNEL_COLORS.Websites },
      { key: "yelp", data: yelp, color: CHANNEL_COLORS.Yelp },
      { key: "justia", data: justia, color: CHANNEL_COLORS.Justia },
      { key: "findlaw", data: findlaw, color: CHANNEL_COLORS.FindLaw }
    ];
    const groupW = barW * series.length + gap * (series.length - 1);
    const ticks = [0, 0.25, 0.5, 0.75, 1]
      .map(t => {
        const y = pad.t + plotH * (1 - t);
        return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 6}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${Math.round(countMax * t)}</text>
      </g>`;
      })
      .join("");
    const bars = rows
      .map((_, i) => {
        const groupX = pad.l + i * slot + (slot - groupW) / 2;
        return series
          .map((s, si) => {
            const v = s.data[i];
            const prevV = si > 0 ? s.data[i] && series[si - 1].data[i] : 0;
            const bh = v ? Math.max(3, (plotH * v) / countMax) : 0;
            const x = groupX + si * (barW + gap);
            const y = pad.t + plotH - bh;
            const prevBh = prevV ? Math.max(3, (plotH * prevV) / countMax) : 0;
            const prevY = pad.t + plotH - prevBh;
            const bumpUp = v > 0 && prevV > 0 && Math.abs(y - prevY) < 12 ? 10 : 0;
            const label = v
              ? `<text x="${x + barW / 2}" y="${Math.max(11, barLabelY(y, pad.t, 4) - bumpUp)}" text-anchor="middle" class="kpi-chart-total" style="font-size:9.5px">${v}</text>`
              : "";
            return `<g>
            <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="2" fill="${s.color}"/>
            ${label}
          </g>`;
          })
          .join("");
      })
      .join("");
    const xLabels = rows
      .map((r, i) => {
        const x = pad.l + i * slot + slot / 2;
        return `<text x="${x}" y="${h - 14}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.label || r.month)}</text>`;
      })
      .join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-wide" viewBox="0 0 ${w} ${h}" role="img" aria-label="All channels contacts by month, March to November">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}${xLabels}
    </svg>`;
  }

  function leadSourceDirectorySectionHtml() {
    const y = DATA.yelpBaseline || {};
    const j = DATA.justiaBaseline || {};
    const fl = DATA.findlawPackage || {};
    const hs = DATA.referralSourceContacts || {};
    const yelpBy = y.byMonth || {};
    const justiaBy = j.byMonth || {};
    const findlawBy = fl.leadsByMonth || {};
    const lsaMonths = (DATA.lsaMatchedCases && DATA.lsaMatchedCases.months) || [];
    const channelStack = DATA.channelMonths || [];
    const lsaMap = {};
    lsaMonths.forEach(r => {
      lsaMap[String(r.month || "").replace(/\*/g, "")] = r;
    });
    const stackMap = {};
    channelStack.forEach(r => {
      stackMap[String(r.month || "").replace(/\*/g, "")] = r;
    });
    const monthKeys = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
    const rows = monthKeys.map(month => {
      const lsaRow = lsaMap[month];
      const chRow = stackMap[month];
      const webForms = chRow ? Number(channelWebsiteLeads(chRow).forms) || 0 : 0;
      return {
        month,
        label: month === "Nov" ? "Nov*" : month,
        lsa: lsaRow ? Number(lsaRow.leads) || 0 : 0,
        search: chRow && chRow.search != null ? Number(chRow.search) || 0 : 0,
        websites: webForms,
        yelp: Number((yelpBy[month] && yelpBy[month].contacts) || 0),
        justia: Number((justiaBy[month] && justiaBy[month].contacts) || 0),
        findlaw: Number(findlawBy[month] || 0)
      };
    });
    const yelpContacts = rows.reduce((s, r) => s + r.yelp, 0);
    const justiaContacts = rows.reduce((s, r) => s + r.justia, 0);
    const findlawMarNov = rows.reduce((s, r) => s + r.findlaw, 0);
    const websitesMarNov = rows.reduce((s, r) => s + r.websites, 0);
    const findlawAll2026 = Number(fl.leadsReal) || findlawMarNov;
    const lsaContacts = lsaMonths.reduce((s, r) => s + (Number(r.leads) || 0), 0);
    const lsaSpend = lsaMonths.reduce((s, r) => s + (Number(r.spend) || 0), 0);
    const casesSpend = DATA.casesLeadsSpend || [];
    const ppcMonths = channelStack.filter(r => {
      const m = String(r.month || "").replace(/\*/g, "");
      return ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].includes(m);
    });
    const ppcContacts = ppcMonths.reduce((s, r) => s + (Number(r.search) || 0), 0);
    const ppcSpend = ppcMonths.reduce((s, r) => s + (Number(r.searchSpend) || 0), 0);
    const lsaSpend2026 = casesSpend.reduce((s, r) => s + (Number(r.lsaSpend) || 0), 0);
    const yelpSpend = channelStack.reduce((s, r) => s + (Number(r.yelpSpend) || 0), 0);
    const justiaSpend = Number((j.last6 && j.last6.spend) || 0) || Number(j.spendMonthly || 0) * 6;
    const findlawMonthly = Number(fl.monthly) || 0;
    const findlawSpendPaid = channelStack.reduce((s, r) => s + (Number(r.findlawSpend) || 0), 0) || findlawMonthly * 7;
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const websitePackMonths = (DATA.channelMonthlyTrust && DATA.channelMonthlyTrust.website && DATA.channelMonthlyTrust.website.months) || [];
    const websiteFormContacts = websitePackMonths.reduce((s, r) => s + (Number(r.leads) || 0), 0);
    const websiteFormTrustN = websitePackMonths.reduce((s, r) => s + (Number(r.trustN) || 0), 0);
    const websiteFormTrustSum = websitePackMonths.reduce((s, r) => s + (Number(r.trustSum) || 0), 0);
    const websiteSpend2026 = websitePackMonths.reduce((s, r) => s + (Number(r.spend) || 0), 0) || hubFee * 2;
    const websiteFormWindow = (DATA.channelMonthlyTrust && DATA.channelMonthlyTrust.website && DATA.channelMonthlyTrust.website.periodLabel) || "Oct* to Nov*";
    const yelpPerContact = yelpContacts ? yelpSpend / yelpContacts : 0;
    const justiaPerContact = justiaContacts ? justiaSpend / justiaContacts : 0;
    const findlawPerLead = findlawAll2026 ? findlawSpendPaid / findlawAll2026 : 0;
    const cv = y.caseValue || {};
    const lsaByMonth = {};
    lsaMonths.forEach(r => {
      lsaByMonth[String(r.month || "").replace(/\*/g, "")] = r;
    });
    const ppcByMonth = {};
    channelStack.forEach(r => {
      const m = String(r.month || "").replace(/\*/g, "");
      ppcByMonth[m] = r;
    });
    const monthReturnPct = r => formatRoiPct(r && r.trustSum, r && r.spend);
    const combinedMonthRows = monthKeys
      .slice()
      .reverse()
      .map(month => {
        const lsa = lsaByMonth[month];
        const ppc = ppcByMonth[month];
        const dir = rows.find(r => r.month === month) || { yelp: 0, justia: 0, findlaw: 0 };
        const lsaLeads = lsa ? Number(lsa.leads) || 0 : null;
        const matches = lsa ? Number(lsa.matches) || 0 : null;
        const trustN = lsa && lsa.trustN != null ? Number(lsa.trustN) : null;
        const trustSum = lsa && lsa.trustSum ? Number(lsa.trustSum) : null;
        const lsaSpendMo = lsa ? Number(lsa.spend) || 0 : null;
        const ppcCalls = ppc && ppc.search != null ? Number(ppc.search) : null;
        const ppcSpendMo = ppc && ppc.searchSpend != null ? Number(ppc.searchSpend) : null;
        const isJustiaWindow = ["Mar", "Apr", "May", "Jun", "Jul", "Aug"].includes(month);
        return [
          escapeHtml(month === "Nov" ? "Nov*" : month),
          lsaLeads == null ? "—" : String(lsaLeads),
          matches == null ? "—" : String(matches),
          trustN == null ? "—" : String(trustN),
          trustSum == null ? "—" : fmtMoney(trustSum),
          lsaSpendMo == null ? "—" : fmtMoney(lsaSpendMo),
          lsa ? monthReturnPct(lsa) : "—",
          ppcCalls == null ? "—" : String(ppcCalls),
          ppcSpendMo == null ? "—" : fmtMoney(ppcSpendMo),
          String(dir.websites || 0),
          String(dir.yelp || 0),
          isJustiaWindow ? String(dir.justia || 0) : "—",
          String(dir.findlaw || 0)
        ];
      });
    const trustClientsTotal = (DATA.lsaMatchedCases && DATA.lsaMatchedCases.trustClients)
      || lsaMonths.reduce((s, r) => s + (Number(r.trustN) || 0), 0);
    const trustSumTotal = (DATA.lsaMatchedCases && DATA.lsaMatchedCases.trustSum)
      || lsaMonths.reduce((s, r) => s + (Number(r.trustSum) || 0), 0);
    const lsaMatchedTotal = (DATA.lsaMatchedCases && DATA.lsaMatchedCases.matched)
      || lsaMonths.reduce((s, r) => s + (Number(r.matches) || 0), 0);
    combinedMonthRows.push([
      formatGuideMonthRange("Mar to Nov*"),
      String(lsaContacts),
      String(lsaMatchedTotal),
      String(trustClientsTotal),
      fmtMoney(trustSumTotal),
      fmtMoney(lsaSpend),
      formatRoiPct(trustSumTotal, lsaSpend),
      String(ppcContacts),
      fmtMoney(ppcSpend),
      String(websitesMarNov),
      String(yelpContacts),
      String(justiaContacts),
      String(findlawMarNov)
    ]);
    const yelpTrust = Number(cv.trustCreditTotal) || 0;
    const yelpTrustClients = Number(cv.trustClients) || 3;
    const yelpReturnPct = formatRoiPct(yelpTrust, yelpSpend);
    const findlawTrust = Number(fl.trustSum) || 0;
    const findlawTrustClients = Number(fl.trustClients) || 1;
    const findlawReturnPct = formatRoiPct(findlawTrust, findlawSpendPaid);
    const rollupRow = (label, win, contacts, trustN, spend, trustSum) => {
      const c = Number(contacts) || 0;
      const m = Number(trustN) || 0;
      const sp = Number(spend) || 0;
      const tr = Number(trustSum) || 0;
      return [
        label,
        formatGuideMonthRange(win),
        String(c),
        String(m),
        sp > 0 ? fmtMoney(sp) : "$0",
        c > 0 ? (sp > 0 ? fmtMoney(sp / c) : "$0") : "—",
        tr > 0 ? fmtMoney(tr) : "$0",
        formatRoiPct(tr, sp)
      ];
    };
    const hsLsa = hs.lsa || {};
    const hsAds = hs.googleAds || {};
    const hsWeb = hs.websiteForm || {};
    const hsCli = hs.clientReferral || {};
    const hsPro = hs.professionalReferral || {};
    const channelRollupRows = [
      rollupRow("Search", "May to Nov*", hsAds.contacts, hsAds.trustClients, ppcSpend, hsAds.trustSum),
      rollupRow("LSA", "Feb to Nov*", hsLsa.contacts, hsLsa.trustClients, lsaSpend2026, hsLsa.trustSum),
      rollupRow("Yelp", "Jun to Nov*", yelpContacts, yelpTrustClients, yelpSpend, yelpTrust),
      rollupRow("FindLaw", "Feb to Nov*", findlawAll2026, findlawTrustClients, findlawSpendPaid, findlawTrust),
      rollupRow("Website Forms", websiteFormWindow, websiteFormContacts, websiteFormTrustN, websiteSpend2026, websiteFormTrustSum),
      rollupRow("Referral via Client", "2026 YTD", hsCli.contacts, hsCli.trustClients, 0, hsCli.trustSum),
      rollupRow("Referral via Colleague", "2026 YTD", hsPro.contacts, hsPro.trustClients, 0, hsPro.trustSum),
      rollupRow("Justia", "Mar to Aug", justiaContacts, 0, justiaSpend, 0)
    ];
    const websiteOrganicContacts = Math.max(0, websiteFormContacts - 33);
    const rollupTotalTrustN = (Number(hsAds.trustClients) || 0)
      + (Number(hsLsa.trustClients) || 0)
      + yelpTrustClients
      + findlawTrustClients
      + (Number(hsWeb.trustClients) || 0)
      + (Number(hsCli.trustClients) || 0)
      + (Number(hsPro.trustClients) || 0);
    const rollupTotalTrustSum = (Number(hsAds.trustSum) || 0)
      + (Number(hsLsa.trustSum) || 0)
      + yelpTrust
      + findlawTrust
      + (Number(hsWeb.trustSum) || 0)
      + (Number(hsCli.trustSum) || 0)
      + (Number(hsPro.trustSum) || 0);
    const rollupTotalSpend = ppcSpend + lsaSpend2026 + yelpSpend + findlawSpendPaid + websiteSpend2026 + justiaSpend;
    const rollupTotalContacts = (Number(hsAds.contacts) || 0)
      + (Number(hsLsa.contacts) || 0)
      + yelpContacts
      + findlawAll2026
      + websiteOrganicContacts
      + (Number(hsCli.contacts) || 0)
      + (Number(hsPro.contacts) || 0)
      + justiaContacts;
    channelRollupRows.push([
      "Total Attributed",
      "2026 YTD",
      String(rollupTotalContacts),
      String(rollupTotalTrustN),
      fmtMoney(rollupTotalSpend),
      rollupTotalContacts > 0 ? fmtMoney(rollupTotalSpend / rollupTotalContacts) : "—",
      fmtMoney(rollupTotalTrustSum),
      formatRoiPct(rollupTotalTrustSum, rollupTotalSpend)
    ]);

    const contactDetail = combinedMonthRows;
    const clsTags = DATA.contactLeadSource || {};
    const yelpTagBy = (clsTags.yelp && clsTags.yelp.byCreatedMonth) || {};
    const yelpMatchedTotal = clsTags.yelp && clsTags.yelp.matched != null
      ? Number(clsTags.yelp.matched)
      : Number(cv.matchedContacts) || 0;
    const yelpSignedBy = (cv.byMonth) || {};
    const yelpLeadBy = yelpBy;
    const yelpMoneyMonths = ["Nov", "Oct", "Sep", "Aug", "Jul", "Jun"];
    const yelpSpendByMonth = {};
    channelStack.forEach(r => {
      const m = String(r.month || "").replace(/\*/g, "");
      yelpSpendByMonth[m] = Number(r.yelpSpend) || 0;
    });
    const yelpMoneyRows = yelpMoneyMonths.map(month => {
      const signedCell = yelpSignedBy[month] || {};
      const signed = Number(signedCell.signed) || 0;
      const fee = Number(signedCell.contractedTotal) || 0;
      const trust = Number(signedCell.trustCredits) || 0;
      const leads = Number((yelpLeadBy[month] && yelpLeadBy[month].contacts) || 0);
      const sp = yelpSpendByMonth[month] || 0;
      return [
        escapeHtml(month === "Nov" ? "Nov*" : month),
        String(leads),
        sp > 0 ? fmtMoney(sp) : "$0",
        String(Number(yelpTagBy[month]) || 0),
        String(signed),
        fee ? fmtMoney(fee) : "—",
        trust ? fmtMoney(trust) : "—"
      ];
    });
    const yelpLeadTotal = yelpMoneyMonths.reduce(
      (sum, month) => sum + (Number((yelpLeadBy[month] && yelpLeadBy[month].contacts) || 0)),
      0
    );
    yelpMoneyRows.push([
      formatGuideMonthRange("Jun to Nov*"),
      String(yelpLeadTotal),
      fmtMoney(yelpSpend),
      String(yelpMatchedTotal),
      String(cv.signedWithFee || 0),
      fmtMoney(cv.contractedTotal || 0),
      fmtMoney(cv.trustCreditTotal || 0)
    ]);

    const justiaLast6 = j.last6 || {};
    const justiaTagBy = (clsTags.justia && clsTags.justia.byCreatedMonth) || {};
    const justiaMatchedTotal = clsTags.justia && clsTags.justia.matched != null
      ? Number(clsTags.justia.matched)
      : j.matchedClients != null
        ? Number(j.matchedClients)
        : Number((DATA.leadSourceConfirmed && DATA.leadSourceConfirmed.justia && DATA.leadSourceConfirmed.justia.confirmed) || 0);
    const justiaMonthRows = ["Aug", "Jul", "Jun", "May", "Apr", "Mar"].map(month => {
      const cell = justiaBy[month] || {};
      const tagged = justiaTagBy[month] != null ? Number(justiaTagBy[month]) : Number(cell.matchedClients) || 0;
      return [
        escapeHtml(month),
        String(Number(cell.calls) || 0),
        String(Number(cell.emails) || 0),
        String(Number(cell.contacts) || 0),
        String(tagged),
        fmtMoney(Number(j.spendMonthly) || 0)
      ];
    });
    justiaMonthRows.push([
      formatGuideMonthRange("Mar to Aug"),
      String(Number(justiaLast6.calls) || 0),
      String(Number(justiaLast6.emails) || Number(j.emailsLast6) || 0),
      String(justiaContacts),
      String(justiaMatchedTotal),
      fmtMoney(justiaSpend)
    ]);

    const dirSeriesKey = `<div class="kpi-chart-series-key">
      <span><span class="kpi-swatch" style="background:${CHANNEL_COLORS.LSA}"></span> LSA</span>
      <span><span class="kpi-swatch" style="background:${CHANNEL_COLORS.Search}"></span> Search</span>
      <span><span class="kpi-swatch" style="background:${CHANNEL_COLORS.Websites}"></span> Websites</span>
      <span><span class="kpi-swatch" style="background:${CHANNEL_COLORS.Yelp}"></span> Yelp</span>
      <span><span class="kpi-swatch" style="background:${CHANNEL_COLORS.Justia}"></span> Justia</span>
      <span><span class="kpi-swatch" style="background:${CHANNEL_COLORS.FindLaw}"></span> FindLaw</span>
    </div>`;

    const summaryTilesHtml = "";
    const cardsHtml = `
      ${lsCard(
        "Lead Source: Yelp",
        `${kpiDetailTable(
          [
            "Month",
            "Contacts",
            "Ad Spend",
            "Matched MyCase",
            "Signed",
            "Contracted Fee",
            "Trust Credits"
          ],
          yelpMoneyRows,
          { stackedHeads: true }
        )}`,
        { noHead: true }
      )}
      ${lsCard(
        "Lead Source: Justia",
        `${kpiDetailTable(
          ["Month", "Calls", "Emails", "Contacts", "Matched MyCase", "Spend"],
          justiaMonthRows,
          { stackedHeads: true }
        )}`,
        { noHead: true }
      )}`;
    return { summaryTilesHtml, cardsHtml };
  }

  function costPerClientAcquisitionPack() {
    const pack = DATA.lsaMatchedCases;
    if (!pack || !pack.months || !pack.months.length) return null;
    const spend = pack.months.reduce((sum, r) => sum + (Number(r.spend) || 0), 0);
    const trustTotal = pack.trustSum || pack.months.reduce((s, r) => s + (Number(r.trustSum) || 0), 0);
    const costRows = pack.months.slice().reverse().map(r => [
      escapeHtml(`${r.month} 2026`),
      String(r.matches),
      r.trustSum ? fmtMoney(r.trustSum) : "—",
      fmtMoney(r.spend)
    ]);
    costRows.push([
      "Mar to Nov*",
      String(pack.matched),
      fmtMoney(trustTotal),
      fmtMoney(spend)
    ]);
    return { pack, spend, trustTotal, costRows };
  }

  function channelMonthQuarterKey(monthLabel) {
    const key = String(monthLabel || "").replace(/\*$/, "");
    if (key === "Mar") return 1;
    if (key === "Apr" || key === "May" || key === "Jun") return 2;
    if (key === "Jul" || key === "Aug" || key === "Sep") return 3;
    if (key === "Oct" || key === "Nov" || key === "Dec") return 4;
    return null;
  }

  function lsaMatchedQuarterKey(monthLabel) {
    return channelMonthQuarterKey(monthLabel);
  }

  function lsaCpaAvgPerQuarter(months) {
    const buckets = new Map();
    (months || []).forEach(r => {
      const q = lsaMatchedQuarterKey(r.month);
      if (q == null) return;
      if (!buckets.has(q)) buckets.set(q, { spend: 0, matches: 0 });
      const b = buckets.get(q);
      b.spend += Number(r.spend) || 0;
      b.matches += Number(r.matches) || 0;
    });
    const cpas = [];
    [1, 2, 3, 4].forEach(q => {
      const b = buckets.get(q);
      if (b && b.matches > 0) cpas.push(b.spend / b.matches);
    });
    if (!cpas.length) return null;
    return cpas.reduce((s, v) => s + v, 0) / cpas.length;
  }

  function lsaCpaRolling6Month(months) {
    const window = (months || []).slice(-6);
    const spend = window.reduce((s, r) => s + (Number(r.spend) || 0), 0);
    const matches = window.reduce((s, r) => s + (Number(r.matches) || 0), 0);
    if (!matches) return null;
    return spend / matches;
  }

  function lsaCpaCurrentQuarter(months) {
    const rows = months || [];
    if (!rows.length) return null;
    const q = lsaMatchedQuarterKey(rows[rows.length - 1].month);
    if (q == null) return null;
    let spend = 0;
    let matches = 0;
    rows.forEach(r => {
      if (lsaMatchedQuarterKey(r.month) !== q) return;
      spend += Number(r.spend) || 0;
      matches += Number(r.matches) || 0;
    });
    if (!matches) return null;
    return spend / matches;
  }

  function casesLeadsSpendCacRows() {
    return chronological((DATA.casesLeadsSpend || []).filter(r => r && r.month));
  }

  function quarterIdToNum(quarterId) {
    const m = String(quarterId || "").match(/Q(\d)/i);
    return m ? Number(m[1]) : null;
  }

  /** Calendar quarter for CAC ribbon · tile month first, then collectionGoals / flat-fee quarter. */
  function activeCacQuarterNum() {
    const tileQ = channelMonthQuarterKey(periodToChannelMonth(DATA.period));
    if (tileQ != null) return tileQ;
    if (isRollupPeriod(DATA.period)) {
      const rollQ = quarterIdToNum(DATA.collectionGoals && DATA.collectionGoals.currentQuarterId);
      if (rollQ != null) return rollQ;
    }
    const goalsQ = quarterIdToNum(DATA.collectionGoals && DATA.collectionGoals.currentQuarterId);
    if (goalsQ != null) return goalsQ;
    const fq = quarterIdToNum(currentFlatFeeQuarterId());
    if (fq != null) return fq;
    const rows = casesLeadsSpendCacRows();
    if (rows.length) return channelMonthQuarterKey(rows[rows.length - 1].month);
    return null;
  }

  const CAC_MONTH_ORDER = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function casesLeadsSpendRowsThroughTile(rows) {
    const tileKey = periodToChannelMonth(DATA.period);
    if (!tileKey || isRollupPeriod(DATA.period)) return rows;
    const tileIdx = CAC_MONTH_ORDER.indexOf(tileKey);
    if (tileIdx < 0) return rows;
    return (rows || []).filter(r => {
      const mk = String(r.month || "").replace(/\*$/, "");
      const ri = CAC_MONTH_ORDER.indexOf(mk);
      return ri >= 0 && ri <= tileIdx;
    });
  }

  /** Search + LSA + Yelp from channelMonths when on file, else casesLeadsSpend Search + LSA. Kate 12/08/2026: no FindLaw or Justia on CAC ribbon. */
  function monthPaidMediaSpend(row) {
    const key = String(row.month || "").replace(/\*/g, "");
    const ch = findChannelMonthRow(key) || {};
    if (ch.searchSpend != null || ch.lsaSpend != null || ch.yelpSpend != null) {
      return (
        (Number(ch.searchSpend) || 0)
        + (Number(ch.lsaSpend) || 0)
        + (Number(ch.yelpSpend) || 0)
      );
    }
    return (Number(row.adsSpend) || 0) + (Number(row.lsaSpend) || 0);
  }

  function cacFromCasesLeadsSpendRows(rows) {
    let spend = 0;
    let cases = 0;
    (rows || []).forEach(r => {
      spend += monthPaidMediaSpend(r);
      const c = r.cases != null ? Number(r.cases) : 0;
      if (Number.isFinite(c) && c > 0) cases += c;
    });
    if (!cases) return null;
    return spend / cases;
  }

  function allChannelCacCurrentQuarter() {
    const rows = casesLeadsSpendCacRows();
    if (!rows.length) return null;
    const q = activeCacQuarterNum();
    if (q == null) return null;
    const throughTile = casesLeadsSpendRowsThroughTile(rows);
    const subset = throughTile.filter(r => channelMonthQuarterKey(r.month) === q);
    return cacFromCasesLeadsSpendRows(subset);
  }

  function allChannelCacRolling6Month() {
    const rows = casesLeadsSpendCacRows();
    if (!rows.length) return null;
    return cacFromCasesLeadsSpendRows(rows.slice(-6));
  }

  /** Q CPA vs rolling 6 Mo. Lower cost is positive. */
  function clientAcqCostVsRollingMomHtml(qCpa, rollCpa) {
    const mom = momPct(qCpa, rollCpa);
    if (!mom) return "";
    const raw = String(mom).trim();
    const num = parseFloat(raw.replace(/[^0-9.\-]/g, ""));
    if (!Number.isFinite(num) || num === 0) return momChangeHtml(mom);
    const tone = num < 0 ? "kpi-mom-cost-good" : "kpi-mom-cost-bad";
    const val = raw.replace(/^[↑↓]\s*/, "");
    const arrow = num > 0 ? "↑" : "↓";
    return `<span class="kpi-mom-change kpi-client-acq-cost-trend ${tone}"><span class="kpi-mom-arrow" aria-hidden="true">${arrow}</span><span class="kpi-mom-pct">${escapeHtml(val)}</span></span>`;
  }

  function clientAcquisitionCostRibbonPack() {
    const rows = casesLeadsSpendCacRows();
    if (!rows.length) return null;
    const qNum = activeCacQuarterNum();
    const qCpa = allChannelCacCurrentQuarter();
    const rollCpa = allChannelCacRolling6Month();
    const value = qCpa != null ? fmtMoney(Math.round(qCpa)) : "—";
    const label =
      qNum != null ? `Client Acquisition Cost, Q${qNum} 2026` : "Client Acquisition Cost, Current Quarter";
    const rollVal = rollCpa != null ? fmtMoney(Math.round(rollCpa)) : "—";
    const delta = clientAcqCostVsRollingMomHtml(qCpa, rollCpa);
    return { label, value, rollVal, rollCpa, delta };
  }

  const CLIENT_ACQ_COST_RIBBON_SUB =
    "Client acquisition cost across paid Search, LSA, and Yelp media divided by new MyCase client creates in the same window.";

  function leadSourceClientAcquisitionCostRibbonCellHtml() {
    const p = clientAcquisitionCostRibbonPack();
    if (!p) return "";
    const rollSub =
      p.rollCpa != null
        ? `<div class="ls-ribbon-sub ls-ribbon-sub-metric">
            <span class="ls-ribbon-sub-metric-label">Rolling 6 Mo</span>
            <span class="ls-ribbon-sub-metric-val">${escapeHtml(p.rollVal)}${p.delta ? ` ${p.delta}` : ""}</span>
          </div>
          <div class="ls-ribbon-sub">${escapeHtml(CLIENT_ACQ_COST_RIBBON_SUB)}</div>`
        : `<div class="ls-ribbon-sub">${escapeHtml(CLIENT_ACQ_COST_RIBBON_SUB)}</div>`;
    return `<div class="ls-ribbon-cell ls-ribbon-cell-client-acq-cost" data-kpi-focus="client-acq-cost-ribbon">
      ${kpiHelpBtn("client-acquisition-cost-ribbon")}
      <div class="ls-ribbon-label">${escapeHtml(p.label)}</div>
      <div class="ls-ribbon-value ls-ribbon-value-client-acq-cost">${leadSourceMoneyValueHtml(p.value)}</div>
      ${rollSub}
    </div>`;
  }

  function clientAcquisitionCostMergedCardHtml() {
    const p = clientAcquisitionCostRibbonPack();
    if (!p) return "";
    const rollHtml =
      p.rollCpa != null
        ? `<p class="ls-client-acq-cost-roll"><span class="ls-client-acq-cost-roll-lbl">Rolling 6 Mo</span> <span class="ls-client-acq-cost-roll-val">${escapeHtml(p.rollVal)}</span>${p.delta ? ` ${p.delta}` : ""}</p>`
        : "";
    return `<div class="kpi-goal-card ls-stat-tile ls-stat-tile-money ls-client-acq-cost-compact kpi-verified kpi-aug-updated" data-kpi-focus="client-acq-cost-ribbon" aria-label="${escapeHtml(p.label)} ${escapeHtml(p.value)}">
      ${statusCorner(true)}
      <div class="kpi-goal-visual">
        <span class="kpi-stat-val">${leadSourceMoneyValueHtml(p.value)}</span>
        <span class="kpi-stat-label">${escapeHtml(p.label)}</span>
        ${rollHtml}
      </div>
    </div>`;
  }

  function channelPackTrustN(pack, monthKey) {
    if (!pack || !pack.months) return 0;
    const row = pack.months.find(r => String(r.month || "").replace(/\*/g, "") === monthKey);
    return row ? Number(row.trustN) || 0 : 0;
  }

  function channelDealsByMonth() {
    const monthKeys = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
    const ch = DATA.channelMonthlyTrust || {};
    const lsa = DATA.lsaMatchedCases;
    const series = [
      { name: "Search", pack: ch.googleAds, color: CHANNEL_COLORS.Search },
      { name: "LSA", color: CHANNEL_COLORS.LSA, lsa: true },
      { name: "Websites", pack: ch.website, color: CHANNEL_COLORS.Websites },
      { name: "Yelp", pack: ch.yelp, color: CHANNEL_COLORS.Yelp },
      { name: "Justia", pack: ch.justia, color: CHANNEL_COLORS.Justia },
      { name: "FindLaw", pack: ch.findlaw, color: CHANNEL_COLORS.FindLaw }
    ];
    return monthKeys.map(month => {
      const label = month === "Nov" ? "Nov*" : month === "Oct" ? "Oct*" : month;
      const segments = series.map(s => {
        let count = 0;
        if (s.lsa && lsa && lsa.months) {
          const row = lsa.months.find(r => String(r.month || "").replace(/\*/g, "") === month);
          count = row ? Number(row.trustN != null ? row.trustN : row.clients) || 0 : 0;
        } else {
          count = channelPackTrustN(s.pack, month);
        }
        return { name: s.name, count, color: s.color };
      });
      return { month: label, segments };
    });
  }

  function channelDealsDetailTable(dealMonths) {
    if (!dealMonths || !dealMonths.length) return "";
    const series = dealMonths[0].segments.map(s => ({ name: s.name, color: s.color }));
    const monthLabels = dealMonths.map(m => m.month);
    const rows = series.map((s, si) => {
      const counts = dealMonths.map(m => Number(m.segments[si].count) || 0);
      const summary = channelMonthSummaryCells(counts);
      return [
        `<span class="kpi-stack-swatch" style="background:${s.color}" aria-hidden="true"></span> ${escapeHtml(s.name)}`,
        ...counts.map(n => String(n)),
        ...summary
      ];
    });
    const totals = dealMonths.map(m =>
      m.segments.reduce((sum, seg) => sum + (Number(seg.count) || 0), 0)
    );
    const totalSummary = channelMonthSummaryCells(totals);
    rows.push([
      '<span class="kpi-table-total">Total</span>',
      ...totals.map(t => `<span class="kpi-table-total">${t}</span>`),
      `<span class="kpi-table-total">${totalSummary[0]}</span>`,
      `<span class="kpi-table-total">${totalSummary[1]}</span>`
    ]);
    return kpiDetailTable(
      ["Channel", ...monthLabels, "Quarterly<br>Average", "Average<br>MoM Change"],
      rows,
      { stackedHeads: true }
    );
  }

  function leadSourceMonthlyChannelDealsHtml() {
    return lsCard(
      "Monthly Channel Deals",
      "",
      { draftLabel: "HubSpot Integration Build", asOf: "11/27/2026" }
    );
  }

  function lsaCpaSummaryTilesHtml(months) {
    const qAvg = lsaCpaAvgPerQuarter(months);
    const roll6 = lsaCpaRolling6Month(months);
    const qVal = qAvg != null ? fmtMoney(qAvg) : "—";
    const rVal = roll6 != null ? fmtMoney(roll6) : "—";
    return `<div class="kpi-goals-grid kpi-stat-grid kpi-tiles-2 ls-cpa-tile-grid">
      ${leadSourceStatTile(qVal, "Avg Cost Per Match By Quarter", null, "lsa")}
      ${leadSourceStatTile(rVal, "Rolling Avg, Last 6 Months", null, "lsa")}
    </div>
    <p class="ls-note ls-cpa-tile-note">LSA media divided by MyCase matches. Quarter tile averages Q1 through Q4 pool costs. Rolling window is the newest six months on file.</p>`;
  }

  function leadSourceClientAcquisitionCostTileSectionHtml() {
    const card = clientAcquisitionCostMergedCardHtml();
    if (!card) return "";
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-lead-source-client-acq-cost" data-feedback-label="Lead Source client acquisition cost">
      ${statusCorner(true)}
      ${kpiSectionStaticHead(
        "Client Acquisition Cost",
        "Current-quarter Search, LSA, and Yelp media divided by new MyCase client creates, versus the rolling six-month average."
      )}
      <div class="kpi-section-body kpi-section-body-flush-top">
        <div class="kpi-goals-layout">
          <div class="kpi-goals-grid kpi-stat-grid ls-client-acq-tile-grid ls-client-acq-cost-compact-wrap">${card}</div>
        </div>
      </div>
    </section>`;
  }

  function leadSourceCostPerClientAcquisitionHtml() {
    const cpa = costPerClientAcquisitionPack();
    if (!cpa) return "";
    const months = cpa.pack.months || [];
    return lsCard(
      "Cost Per Client Acquisition Per Month",
      `<div class="ls-chart-split ls-cpa-summary-split">
        <div class="ls-chart-plot ls-cpa-tile-plot">${lsaCpaSummaryTilesHtml(months)}</div>
        <div class="ls-chart-desc">${kpiDetailTable(
          ["Month", "Matches", "Trust $", "LSA Media"],
          cpa.costRows
        )}</div>
      </div>`,
      { draftLabel: "HubSpot Integration Build", asOf: "11/27/2026" }
    );
  }

  function leadSourceLsaMoneyCardsHtml(pack) {
    if (!pack) return "";
    const months = pack.months || [];
    const moneyRows = months.slice().reverse().map(r => [
      escapeHtml(r.month),
      String(r.trustN || 0),
      r.trustSum ? fmtMoney(r.trustSum) : "—"
    ]);
    moneyRows.push([
      "Mar to Nov*",
      String(pack.trustClients || 0),
      fmtMoney(pack.trustSum || 0)
    ]);
    return `${lsCard(
      "LSA Trust Balance",
      `<div class="ls-chart-split">
        <div class="ls-chart-plot">${lsaMatchedFeeBars()}</div>
        <div class="ls-chart-desc">${kpiDetailTable(
          ["Month", "Payments", "Trust $"],
          moneyRows,
          { stackedHeads: true }
        )}</div>
      </div>`,
      { verified: true, asOf: "11/27/2026" }
    )}`;
  }

  function leadSourceChannelSummaryTableHtml() {
    const j = DATA.justiaBaseline || {};
    const y = DATA.yelpBaseline || {};
    const fl = DATA.findlawPackage || {};
    const conf = DATA.leadSourceConfirmed || {};
    const channelStack = DATA.channelMonths || [];
    const casesSpend = DATA.casesLeadsSpend || [];
    const hs = DATA.referralSourceContacts || {};

    const sumKey = (rows, key) => rows.reduce((s, r) => s + (Number(r[key]) || 0), 0);
    const monthsWith = (rows, key) => rows.filter(r => Number(r[key]) > 0).length;
    const monthlyAvg = (total, n) => (n > 0 ? total / n : 0);

    const lsaSpend2026 = sumKey(casesSpend, "lsaSpend");
    const lsaMonthsN = monthsWith(casesSpend, "lsaSpend");
    const searchSpend2026 = sumKey(casesSpend, "adsSpend");
    const searchMonthsN = monthsWith(casesSpend, "adsSpend");
    const findlawMonthly = Number(fl.monthly) || 0;
    const findlawSpend2026 = sumKey(channelStack, "findlawSpend") || findlawMonthly * monthsWith(channelStack, "findlawSpend");
    const findlawMonthsN = monthsWith(channelStack, "findlawSpend") || (findlawMonthly > 0 ? channelStack.length : 0);
    const findlawBy = fl.leadsByMonth || {};
    const findlawMayNovLeads = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].reduce(
      (s, m) => s + (Number(findlawBy[m]) || 0),
      0
    );
    const findlawConfirmed = fl.trustClients != null
      ? Number(fl.trustClients)
      : Number((conf.findlaw && conf.findlaw.trustClients) || 1);
    const justiaMonthly = Number(j.spendMonthly) || Number(DATA.referralSitesMonthly) || 0;
    const justiaSpend2026 = Number((j.last6 && j.last6.spend) || 0) || justiaMonthly * 6;
    const justiaMonthsN = 6;
    const justiaContacts = Number((j.last6 && j.last6.contacts) || 0);
    const justiaConfirmed = conf.justia && conf.justia.confirmed != null
      ? Number(conf.justia.confirmed)
      : Number(j.confirmedClients) || 0;
    const yelpBy = y.byMonth || {};
    const yelpContactMonths = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
    const yelpContacts = yelpContactMonths.reduce(
      (s, m) => s + (Number(yelpBy[m] && yelpBy[m].contacts) || 0),
      0
    );
    const yelpSpend2026 = sumKey(channelStack, "yelpSpend");
    const yelpMonthsN = monthsWith(channelStack, "yelpSpend");
    const yelpConfirmed = conf.yelp && conf.yelp.trustClients != null
      ? Number(conf.yelp.trustClients)
      : conf.yelp && conf.yelp.confirmed != null
        ? Number(conf.yelp.confirmed)
        : Number((y.caseValue && y.caseValue.confirmedClients) || 0);

    const costCell = (spend, clients) => {
      if (!clients || clients <= 0 || spend == null || !(spend > 0)) return "—";
      return fmtMoney(spend / clients);
    };
    const formatPct = rate => {
      const pct = Math.round(rate * 1000) / 10;
      const label = Number.isInteger(pct) ? String(pct) : pct.toFixed(1);
      return `${label}%`;
    };
    /** Confirmed Clients ÷ Leads / contacts for every channel. */
    const conversionCell = (confirmed, volume) => {
      if (confirmed == null || !(volume > 0)) return "—";
      return formatPct(confirmed / volume);
    };
    const row = (channel, window, volume, confirmed, windowSpend, monthlyCost, monthsN, monthlyPairs, monthSpend, monthClients, opts) => {
      let channelCell = escapeHtml(channel);
      if (opts && opts.verified) {
        channelCell = `<span class="ls-channel-verified">${freshMark()}<span>${escapeHtml(channel)}</span></span>`;
      } else if (opts && opts.blocked) {
        channelCell = `<span class="ls-channel-verified"><span class="kpi-blocked-mark" title="Blocked" aria-label="Blocked"></span><span>${escapeHtml(channel)}</span></span>`;
      } else if (opts && opts.wip) {
        channelCell = `<span class="ls-channel-verified">${wipMark()}<span>${escapeHtml(channel)}</span></span>`;
      } else if (opts && opts.flag) {
        const flagNote = opts.flagNote
          ? String(opts.flagNote)
          : "Flagged";
        channelCell = `<span class="ls-channel-verified"><span class="kpi-flag-mark" title="${escapeHtml(flagNote)}" aria-label="${escapeHtml(flagNote)}"></span><span>${escapeHtml(channel)}</span></span>`;
      }
      return [
        channelCell,
        escapeHtml(formatGuideMonthRange(window)),
        volume == null ? "—" : String(volume),
        confirmed == null ? "—" : String(confirmed),
        conversionCell(confirmed, volume),
        costCell(windowSpend, confirmed == null ? 0 : confirmed),
        monthlyCost == null || !(monthlyCost > 0) ? "—" : fmtMoney(monthlyCost)
      ];
    };

    const tagCompare = (label, key, windowLabel, periodSpend, monthly, monthsN, monthlyPairs, monthSpend, monthClients, opts) => {
      const pack = hs[key] || {};
      const n = Number(pack.contacts) || 0;
      const confirmed = pack.trustClients != null ? Number(pack.trustClients) : null;
      return row(
        label,
        windowLabel,
        n,
        confirmed,
        periodSpend || 0,
        monthly || 0,
        monthsN,
        monthlyPairs || null,
        monthSpend,
        monthClients,
        opts || null
      );
    };
    const referralYtdMonths = 11;
    const yelpContactMonthsN = yelpContactMonths.length;
    const lsaMatchedMonths = (DATA.lsaMatchedCases && DATA.lsaMatchedCases.months) || [];
    const yelpSignedBy = (y.caseValue && y.caseValue.byMonth) || {};
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const curCases = casesSpend.length
      ? casesSpend[casesSpend.length - 1]
      : null;
    const curMonthKey = curCases
      ? String(curCases.month || "").replace(/\*$/, "")
      : "Nov";
    const curChannel = channelStack.find(
      m => String(m.month || "").replace(/\*$/, "") === curMonthKey
    ) || null;
    const lsaCurMatched = [...lsaMatchedMonths]
      .reverse()
      .find(r => (Number(r.spend) || 0) > 0 && (r.trustN != null ? Number(r.trustN) : Number(r.clients) || 0) > 0);
    const lsaMonthSpend = curCases && Number(curCases.lsaSpend) > 0
      ? Number(curCases.lsaSpend)
      : lsaCurMatched
        ? Number(lsaCurMatched.spend) || 0
        : null;
    const lsaMonthClients = lsaMatchedMonths
      .filter(r => String(r.month || "").replace(/\*$/, "") === curMonthKey)
      .reduce((s, r) => s + (r.trustN != null ? Number(r.trustN) : Number(r.clients) || 0), 0);
    const lsaMonthClientsUse = lsaMonthClients > 0
      ? lsaMonthClients
      : lsaCurMatched
        ? (lsaCurMatched.trustN != null ? Number(lsaCurMatched.trustN) : Number(lsaCurMatched.clients) || 0)
        : null;
    const lsaMonthSpendUse = lsaMonthClients > 0
      ? lsaMonthSpend
      : lsaCurMatched
        ? Number(lsaCurMatched.spend) || 0
        : lsaMonthSpend;
    const searchMonthSpend = curCases && Number(curCases.adsSpend) > 0
      ? Number(curCases.adsSpend)
      : null;
    const yelpMonthSpend = curChannel && Number(curChannel.yelpSpend) > 0
      ? Number(curChannel.yelpSpend)
      : Number(y.billingSpend) || null;
    const yelpMonthClients = Number(yelpSignedBy[curMonthKey] && yelpSignedBy[curMonthKey].signed) || 0;
    let websiteLeads = 0;
    let websiteSpend = 0;
    let websiteFeeMonths = 0;
    let websiteLeadMonths = 0;
    let websiteCurForms = 0;
    channelStack.forEach(m => {
      const web = channelWebsiteLeads(m);
      if (!web.known && !(web.count > 0)) return;
      websiteLeads += web.count;
      if (web.count > 0) websiteLeadMonths += 1;
      const monthKey = String(m.month || "").replace(/\*$/, "");
      const monthIdx = monthOrder.indexOf(monthKey);
      if (web.forms > 0 && monthIdx >= 5 && hubFee > 0) {
        websiteSpend += hubFee;
        websiteFeeMonths += 1;
      }
      if (monthKey === curMonthKey) websiteCurForms = web.forms;
    });
    const websiteMonthsN = websiteLeadMonths || channelStack.length || 7;
    const websiteConfirmed = conf.website && conf.website.trustClients != null
      ? Number(conf.website.trustClients)
      : conf.website && conf.website.confirmed != null
        ? Number(conf.website.confirmed)
        : null;
    const websiteMonthSpend = websiteCurForms > 0 && monthOrder.indexOf(curMonthKey) >= 5
      ? hubFee
      : null;
    const justiaMonthSpend = justiaMonthly > 0 ? justiaMonthly : null;
    const findlawMonthSpend = findlawMonthly > 0 ? findlawMonthly : null;
    const searchLeadVol = sumSearchPaidEngagementsAcrossMonths(channelStack, { fromMonth: "May" });
    const searchConfirmed =
      hs.searchPpcPaidCaptureOnly && hs.searchPpcPaidCaptureOnly.ytd2026TrustClients != null
        ? Number(hs.searchPpcPaidCaptureOnly.ytd2026TrustClients)
        : hs.googleAds && hs.googleAds.trustClients != null
          ? Number(hs.googleAds.trustClients)
          : null;
    const rows = [
      tagCompare(
        "LSA",
        "lsa",
        "Feb to Nov*",
        lsaSpend2026,
        monthlyAvg(lsaSpend2026, lsaMonthsN),
        lsaMonthsN || 10,
        null,
        lsaMonthSpendUse,
        lsaMonthClientsUse
      ),
      row(
        "Search",
        "May to Dec*",
        searchLeadVol.known ? searchLeadVol.count : null,
        searchConfirmed,
        searchSpend2026,
        monthlyAvg(searchSpend2026, searchMonthsN),
        searchMonthsN || 7,
        null,
        searchMonthSpend,
        null,
        { verified: true, flagNote: "Leads = Call details phones + HubSpot form submits. Confirmed = paid capture YTD Trust." }
      ),
      tagCompare("Referral via Client", "clientReferral", "2026 YTD", 0, 0, referralYtdMonths, null, null, null),
      tagCompare("Referral via Colleague", "professionalReferral", "2026 YTD", 0, 0, referralYtdMonths, null, null, null),
      row(
        "FindLaw",
        "May to Nov*",
        findlawMayNovLeads,
        findlawConfirmed,
        findlawSpend2026,
        monthlyAvg(findlawSpend2026, findlawMonthsN) || findlawMonthly,
        findlawMonthsN || 7,
        null,
        findlawMonthSpend,
        null,
        null
      ),
      row(
        "Justia",
        "Mar to Aug",
        justiaContacts,
        justiaConfirmed,
        justiaSpend2026,
        monthlyAvg(justiaSpend2026, justiaMonthsN) || justiaMonthly,
        justiaMonthsN,
        null,
        justiaMonthSpend,
        null,
        { blocked: true }
      ),
      row(
        "Yelp",
        "Jun to Nov*",
        yelpContacts,
        yelpConfirmed,
        yelpSpend2026,
        monthlyAvg(yelpSpend2026, yelpMonthsN),
        yelpContactMonthsN,
        null,
        yelpMonthSpend,
        yelpMonthClients,
        null
      ),
      row(
        "Website",
        "May to Nov*",
        websiteLeads,
        websiteConfirmed,
        websiteSpend,
        websiteFeeMonths > 0 ? websiteSpend / websiteFeeMonths : hubFee || 0,
        websiteMonthsN,
        null,
        websiteMonthSpend,
        null,
        null
      )
    ].sort((a, b) => {
      const aRef = /referral/i.test(String(a[0]).replace(/<[^>]+>/g, ""));
      const bRef = /referral/i.test(String(b[0]).replace(/<[^>]+>/g, ""));
      if (aRef !== bRef) return aRef ? 1 : -1;
      return (Number(b[2]) || 0) - (Number(a[2]) || 0);
    });

    const convPlain = cell => String(cell == null ? "" : cell).replace(/<[^>]*>/g, "").trim();
    const convRate = cell => {
      const plain = convPlain(cell);
      if (!plain || plain === "—") return null;
      const n = parseFloat(plain);
      return Number.isFinite(n) ? n / 100 : null;
    };
    const convRates = rows.map(r => convRate(r[4])).filter(r => r != null);
    const convMin = convRates.length ? Math.min(...convRates) : 0;
    const convMax = convRates.length ? Math.max(...convRates) : 1;
    rows.forEach(r => {
      const rate = convRate(r[4]);
      if (rate == null) return;
      const t = convMax > convMin ? (rate - convMin) / (convMax - convMin) : 0.5;
      let tier = "mid";
      let status = "Mid conversion";
      if (t >= 2 / 3) {
        tier = "high";
        status = "Higher conversion";
      } else if (t < 1 / 3) {
        tier = "low";
        status = "Lower conversion";
      }
      const label = convPlain(r[4]);
      const shortStatus = tier === "high" ? "Higher" : tier === "low" ? "Lower" : "Mid";
      r[4] = `<span class="kpi-conv-scale kpi-conv-scale-${tier}" title="${escapeHtml(status)}"><span class="kpi-conv-pct">${escapeHtml(label)}</span><span class="kpi-conv-status">${escapeHtml(shortStatus)}</span></span>`;
    });

    return `${kpiDetailTable(
      [
        "Channel",
        "Date Range",
        "Leads / Contacts",
        "Confirmed Clients",
        "Conversion %",
        "Avg. Cost / Client",
        "Avg. Monthly Cost"
      ],
      rows,
      { stackedHeads: true }
    )}`;
  }

  function leadSourceTrustReturnStripParts() {
    const src = DATA.referralSourceContacts || {};
    const conf = DATA.leadSourceConfirmed || {};
    const fl = DATA.findlawPackage || {};
    const j = DATA.justiaBaseline || {};
    const active = src.active2026Clients || {};
    const withSource = Number(active.withLeadSource) || 0;
    const totalHs = Number(active.inHubSpot) || 0;
    const pct = active.pct != null
      ? Number(active.pct)
      : totalHs > 0 ? Math.round((withSource / totalHs) * 1000) / 10 : 0;
    const pctLabel = Number.isInteger(pct) ? String(pct) : pct.toFixed(1);

    const hsChannels = ["googleAds", "lsa", "clientReferral", "professionalReferral", "websiteForm", "findlaw", "yelp"];
    const totalTrustClients = hsChannels.reduce((s, k) => s + (Number(src[k] && src[k].trustClients) || 0), 0);
    const totalTrustSum = hsChannels.reduce((s, k) => s + (Number(src[k] && src[k].trustSum) || 0), 0);

    const pack = DATA.lsaMatchedCases || {};
    const lsaMonths = pack.months || [];
    const lsaSpend = lsaMonths.reduce((s, r) => s + (Number(r.spend) || 0), 0);
    const lsaTrust = Number(pack.trustSum) || 0;

    const casesSpend = DATA.casesLeadsSpend || [];
    const channelStack = DATA.channelMonths || [];
    const sumKey = (rows, key) => rows.reduce((s, r) => s + (Number(r[key]) || 0), 0);
    const searchSpend = sumKey(casesSpend, "adsSpend");
    const searchPaidRow = src.searchPpcPaidCaptureOnly || src.searchPpc || {};
    const searchPpcRow = src.searchPpc || {};
    const gaVerifiedTrust =
      Number(searchPaidRow.ytd2026TrustSum) || Number(searchPaidRow.trustSum) || 0;
    const gaVerifiedClients =
      Number(searchPaidRow.ytd2026TrustClients) || Number(searchPaidRow.trustClients) || 0;
    const gaVerifiedFee =
      Number(searchPaidRow.ytd2026FeeSum) || Number(searchPaidRow.feeSum) || 0;
    const yelpSpend = sumKey(channelStack, "yelpSpend");
    const yelpTrust = Number(
      conf.yelp && conf.yelp.trustSum != null
        ? conf.yelp.trustSum
        : (src.yelp && src.yelp.trustSum) || 0
    ) || 0;
    const hubFee = Number(DATA.websiteHubspotMonthlyFromJun) || 0;
    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let websiteHubspotFeeSpend = 0;
    channelStack.forEach(m => {
      const web = channelWebsiteLeads(m);
      const monthKey = String(m.month || "").replace(/\*$/, "");
      if (web.forms > 0 && monthOrder.indexOf(monthKey) >= 5 && hubFee > 0) {
        websiteHubspotFeeSpend += hubFee;
      }
    });
    /* Kate 12/05/2026: Trust Return Website Organic Spend stays blank. Do not fall back to HubSpot monthly or the old $27k build fee. */
    const websiteSpendLocked = Number(DATA.websiteOrganicSpendTrustReturn);
    const websiteSpend =
      Number.isFinite(websiteSpendLocked) && websiteSpendLocked >= 0
        ? websiteSpendLocked
        : 0;
    const websiteOrganicTrust = Number(
      conf.website && conf.website.primaryIntakeTrustSum != null
        ? conf.website.primaryIntakeTrustSum
        : (src.websiteForm && src.websiteForm.trustSum) || 0
    ) || 0;
    const organicMyCaseTrust = Number(src.organicMyCase && src.organicMyCase.trustSum) || 0;
    const clientRefTrust = Number(src.clientReferral && src.clientReferral.trustSum) || 0;
    const profRefTrust = Number(src.professionalReferral && src.professionalReferral.trustSum) || 0;
    const findlawMonthly = Number(fl.monthly) || 0;
    const findlawSpend = sumKey(channelStack, "findlawSpend") || findlawMonthly * channelStack.length;
    const findlawTrust = Number(
      fl.trustSum != null
        ? fl.trustSum
        : (conf.findlaw && conf.findlaw.trustSum) || 0
    ) || 0;
    const justiaSpend = Number((j.last6 && j.last6.spend) || 0) || (Number(j.spendMonthly) || 0) * 6;
    const justiaTrust = Number((conf.justia && conf.justia.trustSum) || 0);

    const yCv = (DATA.yelpBaseline && DATA.yelpBaseline.caseValue) || {};
    const collPctForEst = firmCollectionRatePctForEstimates();
    const estFromQuoted = quoted => estimateCollectibleFromListedFee(quoted);
    const quotedFeeAtLeastTrust = (quoted, trust, opts = {}) => {
      const q = Number(quoted);
      const t = Number(trust) || 0;
      const trustProxy = opts.trustProxy !== false;
      if (q > 0) return q;
      if (trustProxy && t > 0) return t;
      return null;
    };
    const channelQuotedFee = name => {
      if (name === "LSA") return Number(pack.feeSum) || null;
      if (name === "Yelp") return Number(yCv.contractedTotal) || null;
      if (name === "Search") return gaVerifiedFee > 0 ? gaVerifiedFee : Number(searchPaidRow.feeSum) || null;
      if (name === "FindLaw") return Number(fl.feeSum) || null;
      if (name === "Website Organic") {
        const webFee = Number(conf.website && conf.website.feeSum);
        return Number.isFinite(webFee) && webFee > 0 ? webFee : null;
      }
      if (name === "Client Referral") {
        const n = Number(src.clientReferral && src.clientReferral.feeSum);
        return Number.isFinite(n) && n > 0 ? n : null;
      }
      if (name === "Professional Referral") {
        const n = Number(src.professionalReferral && src.professionalReferral.feeSum);
        return Number.isFinite(n) && n > 0 ? n : null;
      }
      return null;
    };
    const withFeeCols = (c, opts = {}) => {
      const isSoftSub = opts.sub && String(c.name || "").indexOf("Soft") === 0;
      const rawQuoted = c.quotedFee != null ? c.quotedFee : channelQuotedFee(c.name);
      const fee = quotedFeeAtLeastTrust(rawQuoted, c.trust, { trustProxy: !isSoftSub });
      const trustBal = Number(c.trust) || 0;
      let estCollected = fee != null ? estFromQuoted(fee) : null;
      if (trustBal > 0 && (estCollected == null || estCollected < trustBal)) {
        estCollected = trustBal;
      }
      return {
        ...c,
        quotedFee: fee,
        estCollected
      };
    };

    const advRelabel = src.advertisementCohortRelabel || {};
    const advOrganicRelabel = advRelabel.organic || {};
    const advPendingAds = advRelabel.googleAdsPending || {};
    const softSearchClients = Number(advPendingAds.trustClients) || 0;
    const softSearchTrust = Number(advPendingAds.trustSum) || 0;
    const softSearchFee = Number(advPendingAds.feeSum) || 0;
    const searchQuotedFee =
      (gaVerifiedFee > 0 ? gaVerifiedFee : 0) + (softSearchFee > 0 ? softSearchFee : 0);

    const paidChannels = [
      {
        name: "Search",
        trust: gaVerifiedTrust + softSearchTrust,
        spend: searchSpend,
        window: "2026 YTD",
        clients: gaVerifiedClients + softSearchClients,
        quotedFee: searchQuotedFee > 0 ? searchQuotedFee : null
      },
      {
        name: "Yelp",
        trust: yelpTrust,
        spend: yelpSpend,
        window: "Jun to Nov*",
        clients:
          Number(conf.yelp && conf.yelp.trustClients) ||
          Number(src.yelp && src.yelp.trustClients) ||
          0
      },
      {
        name: "LSA",
        trust: lsaTrust,
        spend: lsaSpend,
        window: "Mar to Nov*",
        clients: Number(pack.trustClients) || Number(src.lsa && src.lsa.trustClients) || 0
      },
      {
        name: "FindLaw",
        trust: findlawTrust,
        spend: findlawSpend,
        window: "May to Nov*",
        clients:
          Number(conf.findlaw && conf.findlaw.trustClients) ||
          Number(src.findlaw && src.findlaw.trustClients) ||
          0
      },
      {
        name: "Justia",
        trust: justiaTrust,
        spend: justiaSpend,
        window: "Mar to Aug",
        clients: Number(conf.justia && conf.justia.trustClients) || 0
      }
    ];
    const paidChannelsLive = paidChannels
      .filter(c => c.spend > 0 || c.pendingImport)
      .map(withFeeCols)
      .map(c => ({
        ...c,
        pct:
          c.pendingImport || !(c.spend > 0)
            ? null
            : Math.round(((c.trust - c.spend) / c.spend) * 100)
      }))
      .sort((a, b) => (Number(b.pct) || -9999) - (Number(a.pct) || -9999) || b.trust - a.trust);

    const paidTrustTotal = paidChannelsLive.reduce((s, c) => s + c.trust, 0);
    const paidSpendTotal = paidChannelsLive.reduce((s, c) => s + c.spend, 0);
    const paidClientsTotal = paidChannelsLive.reduce((s, c) => s + (Number(c.clients) || 0), 0);
    const paidReturnLabel = paidSpendTotal > 0 ? formatRoiPct(paidTrustTotal, paidSpendTotal) : "-";

    const confirmedOrganicClients =
      (Number(conf.website && conf.website.primaryIntakeTrustClients) ||
        Number(src.websiteForm && src.websiteForm.trustClients) ||
        0) + (Number(src.organicMyCase && src.organicMyCase.trustClients) || 0);
    const confirmedOrganicTrust = websiteOrganicTrust + organicMyCaseTrust;
    const softOrganicClients = Number(advOrganicRelabel.trustClients) || 0;
    const softOrganicTrust = Number(advOrganicRelabel.trustSum) || 0;

    let organicChannels = [
      {
        name: "Website Organic",
        trust: confirmedOrganicTrust + softOrganicTrust,
        spend: websiteSpend,
        window: "May to Nov*",
        clients: confirmedOrganicClients + softOrganicClients
      },
      {
        name: "Client Referral",
        trust: clientRefTrust,
        spend: 0,
        window: "All-time",
        clients: Number(src.clientReferral && src.clientReferral.trustClients) || 0
      },
      {
        name: "Professional Referral",
        trust: profRefTrust,
        spend: 0,
        window: "All-time",
        clients: Number(src.professionalReferral && src.professionalReferral.trustClients) || 0
      }
    ];
    organicChannels = organicChannels.map(withFeeCols);
    const organicRollupChannels = organicChannels;
    const organicTrustTotal = organicRollupChannels.reduce((s, c) => s + c.trust, 0);
    const organicSpendTotal = organicRollupChannels.reduce((s, c) => s + c.spend, 0);
    const organicClientsTotal = organicRollupChannels.reduce((s, c) => s + (Number(c.clients) || 0), 0);
    const organicReturnLabel = organicSpendTotal > 0 ? formatRoiPct(organicTrustTotal, organicSpendTotal) : "Organic";

    const verifiedAndOrganicTrust = paidTrustTotal + organicTrustTotal;
    const totalTrackedSpend = paidSpendTotal + organicSpendTotal;
    const blendedClientsTotal = paidClientsTotal + organicClientsTotal;
    const blendedRoiPct = totalTrackedSpend > 0 ? roiReturnPctValue(verifiedAndOrganicTrust, totalTrackedSpend) : null;

    const sumChannelFees = rows =>
      rows.reduce(
        (acc, c) => {
          const q = Number(c.quotedFee);
          if (q > 0) {
            acc.quoted += q;
            acc.hasQuoted = true;
          }
          const e = Number(c.estCollected);
          if (e > 0) {
            acc.est += e;
            acc.hasEst = true;
          }
          return acc;
        },
        { quoted: 0, est: 0, hasQuoted: false, hasEst: false }
      );
    const paidFeeTotals = sumChannelFees(paidChannelsLive);
    const organicFeeTotals = sumChannelFees(organicChannels);
    const blendedQuotedTotal = paidFeeTotals.hasQuoted || organicFeeTotals.hasQuoted
      ? paidFeeTotals.quoted + organicFeeTotals.quoted
      : null;
    const blendedEstTotal = paidFeeTotals.hasEst || organicFeeTotals.hasEst
      ? paidFeeTotals.est + organicFeeTotals.est
      : null;

    const renderPctCell = pctVal => lsReturnRoiTrendCell(pctVal);
    const renderClientsCell = (n, { sub = false } = {}) => {
      const cls = sub ? "ls-return-clients ls-return-sub-clients" : "ls-return-clients";
      if (n == null || n === "") {
        return `<td class="${cls} ls-return-muted">—</td>`;
      }
      return `<td class="${cls}">${Number(n).toLocaleString("en-US")}</td>`;
    };

    const lsReturnChannelNeedsEstMark = name => {
      const n = String(name || "");
      return n === "Search" || n === "Website Organic";
    };
    const lsReturnChannelCell = name => {
      const n = String(name || "");
      if (!lsReturnChannelNeedsEstMark(n)) {
        return escapeHtml(n);
      }
      return `${escapeHtml(n)}<span class="ls-return-ch-mark" title="Includes soft Advertisement cohort trust from remainder relabel file 0012 until CRM tags match">*</span>`;
    };

    const renderLsReturnMoneyCell = (val, cls, muted) => {
      const n = Number(val);
      if (!(n > 0)) {
        return `<td class="ls-return-money ${cls}${muted ? " ls-return-muted" : ""}">—</td>`;
      }
      return `<td class="ls-return-money ${cls}"${lsChartMoneyTitleAttr(n)}>${escapeHtml(fmtMoneyChartAbbrev(n))}</td>`;
    };

    const paidRowsHtml = paidChannelsLive.map(c => {
      const tip =
        c.name === "Search" && softSearchClients > 0
          ? `Search: ${fmtMoney(c.trust)} trust and ${fmtMoney(c.quotedFee)} quoted fee on file include paid capture plus soft remainder from Advertisement cohort relabel file 0012. Search spend ${fmtMoney(c.spend)}.`
          : c.pendingImport
            ? `${c.name}: ${fmtMoney(c.trust)} trust on file. Relabel import not posted to CRM yet.`
            : `${c.name}: ${fmtMoney(c.trust)} trust on file on ${fmtMoney(c.spend)} spend, ${c.window}`;
      const pctCell =
        c.pct == null
          ? `<td class="ls-return-pct kpi-col-pct ls-return-muted">—</td>`
          : renderPctCell(c.pct);
      const spendCell = c.pendingImport
        ? renderLsReturnMoneyCell(0, "kpi-col-spend", true)
        : renderLsReturnMoneyCell(c.spend, "kpi-col-spend", false);
      const chClass = c.name === "Search" ? "ls-return-ch ls-return-ch-alert" : "ls-return-ch";
      return `<tr class="ls-return-row" title="${escapeHtml(tip)}">
        <td class="${chClass}">${lsReturnChannelCell(c.name)}</td>
        ${renderClientsCell(c.clients)}
        <td class="ls-return-win">${escapeHtml(formatGuideMonthRange(c.window))}</td>
        ${renderLsReturnMoneyCell(c.quotedFee, "kpi-col-fee", false)}
        ${renderLsReturnMoneyCell(c.estCollected, "kpi-col-est-collected", false)}
        ${spendCell}
        ${pctCell}
      </tr>`;
    }).join("");

    const organicRowsHtml = organicChannels.map(c => {
      const hasSpend = c.spend > 0;
      const pctVal = hasSpend ? Math.round(((c.trust - c.spend) / c.spend) * 100) : null;
      const pctCell = hasSpend
        ? renderPctCell(pctVal)
        : `<td class="ls-return-pct kpi-col-pct ls-return-organic">Organic</td>`;
      const organicTip =
        c.name === "Website Organic" && softOrganicClients > 0
          ? `Website Organic: ${fmtMoney(c.trust)} trust on file. Primary Intake, MyCase Organic, and soft Advertisement cohort from remainder relabel file 0012.`
          : "";
      const chClass = c.name === "Website Organic" ? "ls-return-ch ls-return-ch-alert" : "ls-return-ch";
      return `<tr class="ls-return-row"${organicTip ? ` title="${escapeHtml(organicTip)}"` : ""}>
        <td class="${chClass}">${lsReturnChannelCell(c.name)}</td>
        ${renderClientsCell(c.clients)}
        <td class="ls-return-win">${escapeHtml(formatGuideMonthRange(c.window))}</td>
        ${renderLsReturnMoneyCell(c.quotedFee, "kpi-col-fee", false)}
        ${renderLsReturnMoneyCell(c.estCollected, "kpi-col-est-collected", false)}
        ${hasSpend ? renderLsReturnMoneyCell(c.spend, "kpi-col-spend", false) : renderLsReturnMoneyCell(0, "kpi-col-spend", true)}
        ${pctCell}
      </tr>`;
    }).join("");

    const trustReturnAsOf =
      formatPulledMd(searchPaidRow.asOf || searchPpcRow.asOf)
      || formatPulledMd(conf.asOf)
      || formatPulledMd(DATA.cashCollectedTotals && DATA.cashCollectedTotals.asOf)
      || "";

    const ribbonHtml = leadSourceHeadlineRibbonHtml(pctLabel, withSource, totalHs);

    const returnCardHtml = lsCard(
      "Trust Return By Channel",
      `${kpiHelpBtn("lead-source-trust-return")}<div class="kpi-chart-detail kpi-chart-detail-stacked ls-return-table-wrap">
        <table class="kpi-table kpi-chart-table kpi-chart-table-stacked ls-return-list ls-return-table ls-return-table-fit" aria-label="Trust return by advertising and organic channel">
          <colgroup>
            <col class="ls-return-col-channel" />
            <col class="ls-return-col-clients" />
            <col class="ls-return-col-window" />
            <col class="ls-return-col-money" />
            <col class="ls-return-col-money" />
            <col class="ls-return-col-money" />
            <col class="ls-return-col-return" />
          </colgroup>
          <thead>
            <tr class="ls-return-head">
              <th scope="col" class="ls-return-th-channel">Channel</th>
              <th scope="col" class="ls-return-th-clients kpi-th-stacked">Case<br>Count</th>
              <th scope="col" class="ls-return-th-window kpi-th-stacked">Date<br>Range</th>
              <th scope="col" class="ls-return-th-money kpi-th-stacked kpi-col-fee">Quoted<br>Fee</th>
              <th scope="col" class="ls-return-th-money kpi-th-stacked kpi-col-est-collected">Est.<br>Collected</th>
              <th scope="col" class="ls-return-th-money kpi-th-stacked kpi-col-spend">Spend</th>
              <th scope="col" class="ls-return-th-return kpi-th-stacked kpi-col-pct">Return</th>
            </tr>
          </thead>
          <tbody>
            ${paidRowsHtml}
            ${organicRowsHtml}
          </tbody>
          <tfoot>
            <tr class="ls-return-total kpi-row-total">
              <td class="ls-return-ch">Blended Total</td>
              ${renderClientsCell(blendedClientsTotal)}
              <td class="ls-return-win ls-return-muted">—</td>
              ${renderLsReturnMoneyCell(blendedQuotedTotal, "kpi-col-fee", false)}
              ${renderLsReturnMoneyCell(blendedEstTotal, "kpi-col-est-collected", false)}
              ${renderLsReturnMoneyCell(totalTrackedSpend, "kpi-col-spend", false)}
              ${blendedRoiPct != null ? lsReturnRoiTrendCell(blendedRoiPct) : `<td class="ls-return-pct kpi-col-pct ls-return-muted">—</td>`}
            </tr>
          </tfoot>
        </table>
        <div class="ls-return-footnotes">
          <p class="ls-note ls-return-est-note">Est. Collected starts at quoted fee × ${escapeHtml(String(collPctForEst))}% Rolling 6 Mo collection rate. When trust on file for the row already exceeds that estimate, Est. Collected rises to trust balance. Net Lead Share Est. Collectible never uses that trust floor.</p>
          <p class="ls-note ls-return-data-note"><span class="ls-return-foot-lead">*</span> Search* and Website Organic* include soft Advertisement cohort trust from remainder relabel file 0012 until CRM tags match.</p>
        </div>
      </div>`,
      trustReturnAsOf ? { asOf: trustReturnAsOf } : null
    );

    return { ribbonHtml, returnCardHtml };
  }

  function leadSourceAttributionRibbonHtml() {
    return leadSourceTrustReturnStripParts().ribbonHtml;
  }

  function leadSourceTrustReturnByChannelCardHtml() {
    return leadSourceTrustReturnStripParts().returnCardHtml;
  }

  function leadSourceSummaryStripHtml() {
    return leadSourceAttributionRibbonHtml();
  }

  function leadSourceCoverageLine() {
    const src = DATA.referralSourceContacts || {};
    const active = src.active2026Clients || {};
    const withSource = Number(active.withLeadSource) || 0;
    const total = Number(active.inHubSpot) || 0;
    if (!total) return "";
    const pct = active.pct != null
      ? Number(active.pct)
      : Math.round((withSource / total) * 1000) / 10;
    const pctLabel = Number.isInteger(pct) ? String(pct) : pct.toFixed(1);
    const asOfLabel = formatPulledMd(src.asOf) || "12/05/2026";
    const myCaseN = Number(active.myCaseTrust2026) || 0;
    const myCaseSum = Number(active.myCaseTrust2026Sum) || 0;
    const myCaseLine =
      myCaseN > 0
        ? ` MyCase Created 2026 with Trust: ${myCaseN.toLocaleString("en-US")}, ${fmtMoney(myCaseSum)} on file.`
        : "";
    return `<p class="ls-sub">${pctLabel}% of active 2026 clients in HubSpot have a Lead Source: ${withSource.toLocaleString("en-US")} of ${total.toLocaleString("en-US")} as of ${escapeHtml(asOfLabel)}.${myCaseLine} Coverage rises as remainder relabel rows post to HubSpot. MyCase Lead Source on Contact_12-22-2026: 4 tagged Clients of 584.</p>`;
  }

  function leadSourceChannelDualCardHtml(cfg) {
    if (!cfg || !cfg.months || !cfg.months.length) return "";
    const months = cfg.months;
    const returnOnFee = cfg.returnValueKey === "fee";
    const valueKey = returnOnFee ? "feeSum" : "trustSum";
    const valueLabel = returnOnFee ? "Fee" : "Trust $";
    const totalSpend = months.reduce((s, r) => s + (Number(r.spend) || 0), 0);
    const totalLeads = months.reduce((s, r) => s + (Number(r.leads) || 0), 0);
    const totalMatches = months.reduce((s, r) => s + (Number(r.matches) || 0), 0);
    const totalTrustN = months.reduce((s, r) => s + (Number(r.trustN) || 0), 0);
    const returnValueTotal = months.reduce((s, r) => s + (Number(r[valueKey]) || 0), 0);
    const returnPct = spend => formatRoiPct(returnValueTotal, spend);
    const detailRows = months.slice().reverse().map(r => {
      const confirmed = Number(r.trustN) || 0;
      const spend = Number(r.spend) || 0;
      const row = [
        escapeHtml(r.month),
        String(r.leads || 0),
        String(r.matches || 0),
        String(confirmed)
      ];
      const monthValue = Number(r[valueKey]) || 0;
      row.push(
        fmtMoneyChartAbbrev(spend),
        monthValue ? fmtMoneyChartAbbrev(monthValue) : "—"
      );
      return row;
    });
    const totalRow = [
      escapeHtml(formatGuideMonthRange(cfg.periodLabel || "Total")),
      String(totalLeads),
      String(totalMatches),
      String(totalTrustN)
    ];
    totalRow.push(
      fmtMoneyChartAbbrev(totalSpend),
      returnValueTotal > 0 ? fmtMoneyChartAbbrev(returnValueTotal) : "$0"
    );
    detailRows.push(totalRow);
    const isLossReturn = totalSpend > 0 && returnValueTotal < totalSpend;
    const periodSummaryHtml = `<div class="ls-period-summary" role="note">
      <span class="kpi-col-trust">${escapeHtml(valueLabel)} ${fmtMoneyChartAbbrev(returnValueTotal)}</span>
      <span class="kpi-col-spend">${escapeHtml(cfg.spendLabel || "Spend")} ${fmtMoneyChartAbbrev(totalSpend)}</span>
      <span${isLossReturn ? ` class="kpi-negative-value"` : ""}>Return ${returnPct(totalSpend)}</span>
    </div>`;
    const chartSvg = leadSourceDualChart(months, {
      leadsLabel: cfg.leadsLabel,
      leadsColor: cfg.color,
      valueKey,
      lineAxisLabel: returnOnFee ? "Fee" : "Trust $",
      lineLegendLabel: returnOnFee ? "Contracted fee" : "Trust balance",
      countMax: cfg.countMax,
      width: cfg.splitLayout ? 460 : undefined,
      height: cfg.splitLayout ? 300 : undefined
    });
    const plotHtml = `<div class="ls-chart-plot">
          ${chartSvg}
          ${cfg.splitLayout ? "" : periodSummaryHtml}
        </div>`;
    const tableHeaders = [
      "Month",
      cfg.leadsColHead || "Leads",
      "Matches",
      "Payments"
    ];
    tableHeaders.push("Monthly Cost", returnOnFee ? "Contracted Fee" : "Trust $");
    const tableHtml = kpiDetailTable(
      tableHeaders,
      detailRows,
      { stackedHeads: true }
    );
    const bodyHtml = cfg.splitLayout
      ? `<div class="ls-chart-split ls-chart-split-wide-table">
          ${plotHtml}
          <div class="ls-chart-desc">
            ${tableHtml}
            ${periodSummaryHtml}
          </div>
        </div>`
      : `${plotHtml}
        ${tableHtml}`;
    const cardOpts = { asOf: cfg.asOf || "11/27/2026" };
    if (cfg.noDraft) {
      if (cfg.verified) cardOpts.verified = true;
    } else {
      cardOpts.draftLabel = cfg.draftLabel || "HubSpot Integration Build";
    }
    return lsCard(cfg.title, bodyHtml, cardOpts);
  }

  /**
   * Lead Source channel scorecard shell for brief channel templates: accent, title, meta row, ribbon grid.
   * Pass ribbonCellsHtml as concatenated ls-ribbon-cell blocks. Used for Yelp today; Search, LSA, and others next.
   */
  function channelScorecardShellHtml(opts) {
    const o = opts || {};
    const channelName = String(o.channelName || "").trim();
    const accent = o.accentColor || "#7c3aed";
    const spendWindow = o.spendWindow != null ? String(o.spendWindow) : "";
    const asOf = o.asOf != null ? String(o.asOf) : "";
    const cols = Math.min(6, Math.max(2, Number(o.ribbonCols) || 4));
    const title =
      o.title != null && String(o.title).trim()
        ? String(o.title).trim()
        : channelName
          ? `${channelName} Channel Scorecard`
          : "Channel Scorecard";
    const aria =
      o.ribbonAriaLabel != null && String(o.ribbonAriaLabel).trim()
        ? String(o.ribbonAriaLabel).trim()
        : channelName
          ? `${channelName} channel metrics`
          : "Channel metrics";
    const ribbonInner = o.ribbonCellsHtml || "";
    const shellStyle = `--ls-channel-accent:${accent};`;
    const metaParts = [];
    if (spendWindow) {
      metaParts.push(
        `<span class="ls-channel-scorecard-meta-item">Spend window: ${escapeHtml(spendWindow)}</span>`
      );
    }
    if (asOf) {
      if (metaParts.length) {
        metaParts.push(`<span class="ls-channel-scorecard-meta-sep" aria-hidden="true"></span>`);
      }
      metaParts.push(
        `<span class="ls-channel-scorecard-meta-item">As of ${escapeHtml(asOf)}</span>`
      );
    }
    const metaExtra =
      o.metaExtra != null && String(o.metaExtra).trim() ? String(o.metaExtra).trim() : "";
    if (metaExtra) {
      if (metaParts.length) {
        metaParts.push(`<span class="ls-channel-scorecard-meta-sep" aria-hidden="true"></span>`);
      }
      metaParts.push(
        `<span class="ls-channel-scorecard-meta-item">${escapeHtml(metaExtra)}</span>`
      );
    }
    const metaHtml = metaParts.length
      ? `<p class="ls-channel-scorecard-meta">${metaParts.join("")}</p>`
      : "";
    const deprecateNote =
      o.deprecateNote != null && String(o.deprecateNote).trim()
        ? String(o.deprecateNote).trim()
        : "";
    const headWarnCls = deprecateNote ? " ls-channel-scorecard-head-warn" : "";
    const cornerX = deprecateNote
      ? `<span class="kpi-unverified-mark ls-channel-scorecard-corner-x" title="${escapeHtml(deprecateNote)}" aria-label="${escapeHtml(deprecateNote)}"></span>`
      : "";
    return `<div class="ls-channel-scorecard" style="${shellStyle}">
      <div class="ls-channel-scorecard-head${headWarnCls}">
        ${cornerX}
        <div class="ls-channel-scorecard-head-main">
          <span class="kpi-stack-swatch ls-channel-scorecard-swatch" style="background:${accent}" aria-hidden="true"></span>
          <h3 class="ls-channel-scorecard-title">${escapeHtml(title)}</h3>
        </div>
        ${metaHtml}
      </div>
      <div class="ls-metric-ribbon ls-metric-ribbon-channel ls-metric-ribbon-cols-${cols}" role="region" aria-label="${escapeHtml(aria)}">
        ${ribbonInner}
      </div>
      ${o.breakdownHtml || ""}
    </div>`;
  }

  function channelScorecardCaseTypeMixLabel(caseTypes) {
    const list = Array.isArray(caseTypes) ? caseTypes : [];
    if (!list.length) return "—";
    return list
      .map(t => {
        const label = String(t.type || "Unspecified").trim() || "Unspecified";
        const n = Number(t.n) || 0;
        return n > 1 ? `${label} (${n})` : label;
      })
      .join(", ");
  }

  function channelScorecardPracticeBreakdownHtml(opts) {
    const o = opts || {};
    const rows = (o.rows || [])
      .map(r => ({
        area: String(r.area || "").trim(),
        clients: Number(r.clients) || 0,
        contracted: Number(r.contracted) || 0,
        trust: Number(r.trust) || 0,
        caseTypes: Array.isArray(r.caseTypes) ? r.caseTypes : []
      }))
      .filter(r => r.area && r.clients > 0)
      .sort((a, b) => b.contracted - a.contracted || b.trust - a.trust || b.clients - a.clients);
    if (!rows.length) return "";
    const title = o.title != null ? String(o.title) : "Practice Mix and Case Type";
    const note = o.note != null ? String(o.note).trim() : "";
    const bodyRows = rows
      .map(r => {
        const color = PRACTICE_AREA_COLORS[r.area] || "#64748b";
        const contractedCell =
          r.contracted > 0
            ? `<td class="ls-channel-practice-contracted"${lsChartMoneyTitleAttr(r.contracted)}>${escapeHtml(fmtMoneyChartAbbrev(r.contracted))}</td>`
            : `<td class="ls-channel-practice-contracted ls-return-muted">—</td>`;
        const trustCell =
          r.trust > 0
            ? `<td class="ls-channel-practice-trust"${lsChartMoneyTitleAttr(r.trust)}>${escapeHtml(fmtMoneyChartAbbrev(r.trust))}</td>`
            : `<td class="ls-channel-practice-trust ls-return-muted">—</td>`;
        return `<tr class="ls-channel-practice-row">
          <td class="ls-channel-practice-area">
            <span class="kpi-stack-swatch ls-channel-practice-swatch" style="background:${color}" aria-hidden="true"></span>
            <span class="ls-channel-practice-area-name">${escapeHtml(r.area)}</span>
          </td>
          <td class="ls-channel-practice-clients">${r.clients.toLocaleString("en-US")}</td>
          <td class="ls-channel-practice-types">${escapeHtml(channelScorecardCaseTypeMixLabel(r.caseTypes))}</td>
          ${contractedCell}
          ${trustCell}
        </tr>`;
      })
      .join("");
    const noteHtml = note
      ? `<p class="ls-note ls-channel-practice-note">${escapeHtml(note)}</p>`
      : "";
    return `<div class="ls-channel-scorecard-breakdown" role="region" aria-label="${escapeHtml(title)}">
        <h4 class="ls-channel-scorecard-breakdown-title">${escapeHtml(title)}</h4>
        <table class="kpi-table kpi-chart-table ls-channel-practice-table" aria-label="${escapeHtml(title)}">
          <thead>
            <tr>
              <th scope="col">Practice Area</th>
              <th scope="col" class="ls-channel-practice-th-clients">Clients</th>
              <th scope="col">Case Type</th>
              <th scope="col" class="ls-channel-practice-th-contracted">Contracted Fee</th>
              <th scope="col" class="ls-channel-practice-th-trust">Trust on File</th>
            </tr>
          </thead>
          <tbody>${bodyRows}</tbody>
        </table>
        ${noteHtml}
      </div>`;
  }

  function yelpRibbonSplitValueHtml(leftText, rightText, ariaLabel) {
    return `<div class="ls-ribbon-value ls-ribbon-value-split ls-ribbon-value-royal" aria-label="${escapeHtml(ariaLabel)}">
      <span class="ls-ribbon-split-num">${escapeHtml(leftText)}</span>
      <span class="ls-ribbon-split-sep" aria-hidden="true">/</span>
      <span class="ls-ribbon-split-num">${escapeHtml(rightText)}</span>
    </div>`;
  }

  function yelpRibbonSignedInfluencedValueHtml(signedN, influencedN) {
    const s = Number(signedN) || 0;
    const i = Number(influencedN) || 0;
    return yelpRibbonSplitValueHtml(
      s.toLocaleString("en-US"),
      i.toLocaleString("en-US"),
      `${s} signed with quoted fee, ${i} influenced without fee on file`
    );
  }

  function yelpRibbonSplitMoneyHtml(leftAmt, rightAmt, ariaLabel) {
    return `<div class="ls-ribbon-value ls-ribbon-value-split ls-ribbon-value-royal" aria-label="${escapeHtml(ariaLabel)}">
      ${fmtMoneyHtml(leftAmt)}
      <span class="ls-ribbon-split-sep" aria-hidden="true">/</span>
      ${fmtMoneyHtml(rightAmt)}
    </div>`;
  }

  function yelpRibbonContractedTrustValueHtml(contractedAmt, trustPaidAmt) {
    const contracted = fmtMoney(Number(contractedAmt) || 0);
    const trustPaid = fmtMoney(Number(trustPaidAmt) || 0);
    return yelpRibbonSplitMoneyHtml(
      Number(contractedAmt) || 0,
      Number(trustPaidAmt) || 0,
      `Contracted fee ${contracted}, trust paid ${trustPaid}`
    );
  }

  function yelpRibbonSubMetricHtml(label, moneyHtml) {
    return `<div class="ls-ribbon-sub ls-ribbon-sub-metric">
      <span class="ls-ribbon-sub-metric-label">${escapeHtml(label)}</span>
      <span class="ls-ribbon-sub-metric-val">${moneyHtml}</span>
    </div>`;
  }

  function leadSourceDirectoryScorecardHtml() {
    const fl = DATA.findlawPackage || {};
    const ji = DATA.justiaBaseline || {};
    if (!fl.monthly && !ji.last6) return "";
    const flConf = (DATA.leadSourceConfirmed || {}).findlaw || {};
    const findlawLeads = Number(fl.leadsReal) || 0;
    const justiaContacts = Number(ji.last6 && ji.last6.contacts) || 0;
    const findlawMatched = Number(fl.matchedContacts) || Number(flConf.confirmed) || 0;
    const findlawTrustClients = Number(fl.trustClients) || Number(flConf.trustClients) || 0;
    const findlawTrust = Number(fl.trustSum) || Number(flConf.trustSum) || 0;
    const findlawMonths = fl.leadsByMonth
      ? Object.keys(fl.leadsByMonth).filter(m => /^(May|Jun|Jul|Aug|Sep|Oct|Nov)/i.test(m)).length
      : 7;
    const findlawSpend = Math.round((Number(fl.monthly) || 0) * Math.max(1, findlawMonths));
    const justiaSpend = Number(ji.last6 && ji.last6.spend) || Math.round((Number(ji.spendMonthly) || 1500) * 6);
    const totalSpend = findlawSpend + justiaSpend;
    const returnOnTrust = formatRoiPct(findlawTrust, totalSpend);
    const findlawAsOf = formatPulledMd(fl.asOf) || "12/03/2026";
    const justiaAsOf = formatPulledMd(ji.asOf) || "09/18/2026";
    const directoryAccent = CHANNEL_COLORS.FindLaw;
    const ribbonCellsHtml = `<div class="ls-ribbon-cell">
          <div class="ls-ribbon-label">FindLaw / Justia Leads</div>
          <div class="ls-ribbon-value ls-ribbon-value-split ls-ribbon-value-royal" aria-label="FindLaw ${findlawLeads} leads, Justia ${justiaContacts} contacts">
            <span class="ls-ribbon-split-num">${findlawLeads.toLocaleString("en-US")}</span>
            <span class="ls-ribbon-split-sep" aria-hidden="true">/</span>
            <span class="ls-ribbon-split-num">${justiaContacts.toLocaleString("en-US")}</span>
          </div>
          <div class="ls-ribbon-sub">INSIGHT leads · Profile Stats contacts</div>
        </div>
        <div class="ls-ribbon-cell">
          <div class="ls-ribbon-label">Matches / Trust Clients</div>
          <div class="ls-ribbon-value">${fmtMoneyHtml(findlawTrust)}</div>
          <div class="ls-ribbon-sub ls-ribbon-sub-metric">
            <span class="ls-ribbon-sub-metric-label">FindLaw matches</span>
            <span class="ls-ribbon-sub-metric-val">${findlawMatched.toLocaleString("en-US")} / ${findlawTrustClients.toLocaleString("en-US")} trust</span>
          </div>
        </div>
        <div class="ls-ribbon-cell">
          <div class="ls-ribbon-label">Profile Engagement</div>
          <div class="ls-ribbon-value">${Number(fl.engagements || 0).toLocaleString("en-US")} engagements</div>
          <div class="ls-ribbon-sub">FindLaw ${Number(fl.impressions || 0).toLocaleString("en-US")} impr · Justia ${Number(ji.last6 && ji.last6.calls) || 0} calls. ${returnOnTrust} return on FindLaw trust</div>
        </div>`;
    return channelScorecardShellHtml({
      title: "Justia / FindLaw Scorecard",
      accentColor: directoryAccent,
      spendWindow: "FindLaw May to Nov* · Justia Mar to Aug",
      asOf: findlawAsOf === justiaAsOf ? findlawAsOf : `${justiaAsOf} · FindLaw ${findlawAsOf}`,
      ribbonCols: 3,
      ribbonAriaLabel: "Justia and FindLaw directory scorecard metrics",
      ribbonCellsHtml,
      deprecateNote:
        "Not worth using for channel decisions. Mixed spend windows, zero Justia Lead Source tags on file, and ROI leans on FindLaw trust only."
    });
  }

  function yelpReviewScorecardMeta(y) {
    const yelpReview = (DATA.reviews || []).find(r => r.platform === "Yelp");
    const rating = String((y && y.rating) || (yelpReview && yelpReview.rating) || "—");
    const visible = Number(y && y.reviewsRecommended);
    const hidden = Number(y && y.reviewsHidden);
    const total =
      Number((y && y.reviewsTotal) || 0) || Number((yelpReview && yelpReview.count) || 0) || 0;
    const scrapeAsOf = formatPulledMd((y && y.reviewsAsOf) || (yelpReview && yelpReview.asOf) || "");
    const scrapeNote = scrapeAsOf ? ` · Yelp scrape ${scrapeAsOf}` : "";
    if (Number.isFinite(visible) && Number.isFinite(hidden) && total > 0) {
      return `${rating}★ · ${visible} recommended visible · ${hidden} not recommended hidden · ${total} total${scrapeNote}`;
    }
    return `${rating}★ · ${total} reviews${scrapeNote}`;
  }

  function yelpChannelScorecardHtml() {
    const y = DATA.yelpBaseline;
    if (!y || !y.byMonth) return "";
    const cv = y.caseValue || {};
    const clsTags = DATA.contactLeadSource || {};
    const yelpTagBy = (clsTags.yelp && clsTags.yelp.byCreatedMonth) || {};
    const channelStack = DATA.channelMonths || [];
    const yelpSpendByMonth = {};
    channelStack.forEach(r => {
      const m = String(r.month || "").replace(/\*/g, "");
      yelpSpendByMonth[m] = Number(r.yelpSpend) || 0;
    });
    const monthKeys = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dualMonths = monthKeys.map(month => {
      const bm = y.byMonth[month] || {};
      const signed = (cv.byMonth && cv.byMonth[month]) || {};
      const stackSpend = yelpSpendByMonth[month];
      const billingSpend = month === "Jul"
        ? Number(y.julBillingSpend) || 0
        : month === "Aug"
          ? Number(y.augBillingSpend) || 0
          : month === "Sep"
            ? Number(y.sepBillingSpend) || 0
            : month === "Oct"
              ? Number(y.billingSpend) || 0
              : month === "Nov"
                ? Number(y.novBillingSpend) || 0
                : month === "Dec"
                  ? Number(y.decBillingSpend) || 0
                  : 0;
      const spend = stackSpend > 0 ? stackSpend : billingSpend;
      const partial = month === "Nov" || month === "Dec";
      return {
        month: partial ? `${month}*` : month,
        leads: Number(bm.contacts) || 0,
        matches: Number(yelpTagBy[month]) || 0,
        trustN: Number(signed.signed) || 0,
        trustSum: Number(signed.trustCredits) || 0,
        feeSum: Number(signed.contractedTotal) || 0,
        spend
      };
    });
    const juneYelpSpend = Number(yelpSpendByMonth.Jun) || 0;
    const yelpSpendTotal =
      juneYelpSpend + dualMonths.reduce((s, r) => s + (Number(r.spend) || 0), 0);
    const yelpSpendWindowLabel =
      Number(yelpSpendByMonth.Dec) > 0 || Number(y.decBillingSpend) > 0
        ? "Jun to Dec*"
        : "Jun to Nov*";
    const yelpFeeTotal =
      Number(cv.contractedTotal) || dualMonths.reduce((s, r) => s + (Number(r.feeSum) || 0), 0);
    const yelpTrustPaidTotal = Number(cv.trustCreditTotal) || 0;
    const pt = y.phoneTracking || {};
    const signedN = Number(cv.signedWithFee) || 0;
    const phoneMatchN = Number(pt.mycasePhoneMatchCalls) || 0;
    const yelpAttributedMatches =
      phoneMatchN
      || Number(cv.matchedContacts)
      || Number(clsTags.yelp && clsTags.yelp.matched)
      || 0;
    const influencedN =
      Number(cv.potentialNoFee) > 0
        ? Number(cv.potentialNoFee)
        : Math.max(0, yelpAttributedMatches - signedN);
    const costPerSigned = Number(cv.costPerSigned) || (signedN ? Number(cv.spendForSigned) / signedN : null);
    const spendWindowReturn = formatRoiPct(yelpFeeTotal, yelpSpendTotal);
    const yelpEstCollected =
      estimateCollectibleFromListedFee(yelpFeeTotal) || 0;
    const yelpScorecardAsOf =
      formatPulledMd(y.reviewsAsOf || y.phoneTrackingAsOf || y.asOf) || "12/16/2026";
    const yelpRibbonCellsHtml = `<div class="ls-ribbon-cell">
          <div class="ls-ribbon-label">Signed / Influenced</div>
          ${yelpRibbonSignedInfluencedValueHtml(signedN, influencedN)}
        </div>
        <div class="ls-ribbon-cell">
          <div class="ls-ribbon-label">Contracted / Trust Paid</div>
          ${yelpRibbonContractedTrustValueHtml(cv.contractedTotal || 0, yelpTrustPaidTotal)}
          ${yelpRibbonSubMetricHtml("Est. Collected", yelpEstCollected > 0 ? fmtMoneyHtml(yelpEstCollected) : "—")}
        </div>
        <div class="ls-ribbon-cell">
          <div class="ls-ribbon-label">Ad Spend</div>
          <div class="ls-ribbon-value">${fmtMoneyHtml(yelpSpendTotal)}</div>
          ${(() => {
            const tileKey = periodToChannelMonth(DATA.period);
            const chRow = findChannelMonthRow(tileKey) || {};
            const tileSpend = Number(chRow.yelpSpend) || 0;
            const tileClicks = paidChannelClicksForMonth(tileKey, "Yelp");
            const tileCpc = paidChannelCpcFromSpend(tileSpend, tileClicks);
            const cpcLabel = tileKey ? `${tileKey.replace(/\*$/, "")} CPC` : "Tile CPC";
            return yelpRibbonSubMetricHtml(cpcLabel, tileCpc != null ? fmtMoneyHtml(tileCpc) : "—");
          })()}
          ${yelpRibbonSubMetricHtml("Cost Per Signed Client", costPerSigned != null ? fmtMoneyHtml(costPerSigned) : "—")}
          <div class="ls-ribbon-sub">${yelpSpendWindowLabel}. ${spendWindowReturn} return on contracted fees</div>
        </div>`;
    const yelpPracticeRows =
      (cv.byPracticeArea && cv.byPracticeArea.length ? cv.byPracticeArea : null) || [];
    const yelpPracticeBreakdownHtml = channelScorecardPracticeBreakdownHtml({
      rows: yelpPracticeRows
    });
    return channelScorecardShellHtml({
      channelName: "Yelp",
      accentColor: CHANNEL_COLORS.Yelp,
      asOf: yelpScorecardAsOf,
      metaExtra: yelpReviewScorecardMeta(y),
      ribbonCols: 3,
      ribbonAriaLabel: "Yelp channel scorecard metrics",
      ribbonCellsHtml: yelpRibbonCellsHtml,
      breakdownHtml: yelpPracticeBreakdownHtml
    });
  }

  function websiteAnalysisMonthRows() {
    const gaBy = (DATA.gaWebsiteFunnel && DATA.gaWebsiteFunnel.byMonth) || {};
    const months = chronological(DATA.channelMonths || []).filter(m => {
      const k = String(m.month || "").replace(/\*$/, "");
      return ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].includes(k);
    });
    return months.map(m => {
      const key = String(m.month || "").replace(/\*$/, "");
      const ga = gaBy[key] || {};
      const views = ga.views != null ? Number(ga.views) : null;
      const users = ga.users != null ? Number(ga.users) : null;
      const formsPack = hubspotFormSubmitsForPpcMonth(m.month);
      const forms = formsPack.known ? Number(formsPack.count) || 0 : null;
      let formRate = null;
      if (forms != null && users != null && users > 0) {
        formRate = (forms / users) * 100;
      }
      return {
        month: m.month,
        views,
        users,
        forms,
        formRate
      };
    }).filter(r => r.views != null || r.forms != null);
  }

  function websiteGaViewsChart(rows) {
    if (!rows || !rows.length) return "";
    const values = rows.map(r => (r.views != null ? Number(r.views) : 0));
    const max = chartAxisMax(values, 500);
    const w = Math.max(540, rows.length * 72 + 100);
    const h = 300;
    const pad = { l: 58, r: 18, t: 56, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / rows.length;
    const barW = Math.min(52, slot * 0.62);
    const ticks = axisTicks(max, 5).map(val => {
      const y = pad.t + plotH * (1 - val / max);
      const label = val >= 1000 ? `${Math.round(val / 1000)}k` : String(val);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${label}</text>
      </g>`;
    }).join("");
    const color = CHANNEL_COLORS.Websites;
    const bars = rows.map((r, i) => {
      const views = r.views != null ? Number(r.views) : 0;
      const bh = views > 0 ? Math.max(6, (plotH * views) / max) : 0;
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const bar = bh > 0
        ? `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="${color}"/>`
        : `<line x1="${x}" y1="${pad.t + plotH}" x2="${x + barW}" y2="${pad.t + plotH}" stroke="${color}" stroke-width="4"/>`;
      const label = r.views != null ? String(views) : "—";
      return `<g>
        ${bar}
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total">${escapeHtml(label)}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(String(r.month || ""))}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="GA4 website views by month">
      <text x="${w / 2}" y="22" text-anchor="middle" class="kpi-chart-plot-title">GA4 website views by month</text>
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
      <text x="16" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${pad.t + plotH / 2})" class="kpi-chart-axis">Views</text>
    </svg>`;
  }

  function websiteAnalysisDetailTable(rows) {
    if (!rows || !rows.length) return "";
    const body = rows.map(r => {
      const rate =
        r.formRate != null && Number.isFinite(r.formRate)
          ? `${Math.round(r.formRate * 10) / 10}%`
          : "—";
      return [
        escapeHtml(String(r.month || "")),
        r.views != null ? String(r.views) : "—",
        r.users != null ? String(r.users) : "—",
        r.forms != null ? String(r.forms) : "—",
        rate
      ];
    });
    return kpiDetailTable(
      ["Month", "GA4 views", "GA4 30-day users", "HubSpot forms"],
      body.map(row => row.slice(0, 4))
    );
  }

  function websiteYtdScrubbedChannelChart(baseline) {
    const ch = (baseline && baseline.channelsUsEstimated) || {};
    const raw = (baseline && baseline.channelsScrubbedGlobal) || {};
    const share = Number(baseline && baseline.usShareCountryIdentified) || 0.4327;
    const organicSocial = Math.ceil((Number(raw["Organic Social"]) || 0) * share);
    const unassigned = Math.ceil((Number(raw.Unassigned) || 0) * share);
    const otherRemainder = Math.max(
      0,
      (Number(ch.Other) || 0) - organicSocial - unassigned
    );
    const items = [
      { name: "Direct · none / bookmark", value: Number(ch.Direct) || 0, color: "#64748b" },
      { name: "Organic Search", value: Number(ch["Organic Search"]) || 0, color: "#b23a78" },
      { name: "Paid Search", value: Number(ch["Paid Search"]) || 0, color: "#c45c26" },
      { name: "Organic Social", value: organicSocial, color: "#a855f7" },
      { name: "Unassigned", value: unassigned, color: "#94a3b8" },
      { name: "Paid Other + video", value: otherRemainder, color: "#1e3a8a" }
    ].filter(i => i.value > 0);
    if (!items.length) return "";
    const w = 540;
    const h = Math.max(260, items.length * 44 + 48);
    const pad = { l: 120, r: 24, t: 36, b: 32 };
    const plotW = w - pad.l - pad.r;
    const max = chartAxisMax(items.map(i => i.value), 500);
    const plotH = h - pad.t - pad.b;
    const barH = Math.min(36, plotH / items.length - 8);
    const bars = items.map((item, i) => {
      const val = item.value;
      const bw = Math.max(4, (plotW * val) / max);
      const y = pad.t + i * (plotH / items.length) + 4;
      return `<g>
        <text x="${pad.l - 8}" y="${y + barH / 2 + 4}" text-anchor="end" class="kpi-chart-label">${escapeHtml(item.name)}</text>
        <rect x="${pad.l}" y="${y}" width="${bw}" height="${barH}" rx="4" fill="${item.color}"/>
        <text x="${pad.l + bw + 6}" y="${y + barH / 2 + 4}" class="kpi-chart-total">${val.toLocaleString("en-US")}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="US-estimated sessions by channel YTD">
      <text x="${w / 2}" y="22" text-anchor="middle" class="kpi-chart-plot-title">US-estimated sessions by channel</text>
      ${bars}
    </svg>`;
  }

  function websiteAnalysisTileRibbonHtml(row, gaAsOf) {
    if (!row) return "";
    const views = row.views != null ? String(row.views) : "—";
    const users = row.users != null ? String(row.users) : "—";
    const forms = row.forms != null ? String(row.forms) : "—";
    const monthLabel = escapeHtml(String(row.month || tileMonthMeta().label));
    return `<div class="ls-metric-ribbon ls-metric-ribbon-cols-3" role="region" aria-label="Website tile month metrics">
      <div class="ls-ribbon-cell"><div class="ls-ribbon-label">${monthLabel} views</div><div class="ls-ribbon-value">${views}</div></div>
      <div class="ls-ribbon-cell"><div class="ls-ribbon-label">${monthLabel} users</div><div class="ls-ribbon-value">${users}</div></div>
      <div class="ls-ribbon-cell"><div class="ls-ribbon-label">${monthLabel} forms</div><div class="ls-ribbon-value">${forms}</div><div class="ls-ribbon-sub">GA4 as of ${escapeHtml(gaAsOf || "—")}</div></div>
    </div>`;
  }

  function websiteAnalysisKpiRibbonSectionHtml() {
    const rows = websiteAnalysisMonthRows();
    if (!rows.length) return "";
    const gaPack = DATA.gaWebsiteFunnel || {};
    const meta = tileMonthMeta();
    const tileRow =
      rows.find(r => String(r.month || "").replace(/\*$/, "") === meta.key) ||
      rows[rows.length - 1];
    const gaAsOf = gaPack.asOf ? formatPulledMd(gaPack.asOf) : "12/3/2026";
    const ribbon = websiteAnalysisTileRibbonHtml(tileRow, gaAsOf);
    if (!ribbon) return "";
    return `<section class="kpi-section kpi-section-static kpi-section-website-tile-ribbon" data-feedback-id="section-website-tile-ribbon" data-feedback-label="Website tile month">
      <div class="kpi-section-body kpi-section-body-flush-top">${ribbon}</div>
    </section>`;
  }

  function leadSourceWebsiteSectionHtml() {
    const rows = websiteAnalysisMonthRows();
    const gaPack = DATA.gaWebsiteFunnel || {};
    const baseline = DATA.websiteTrafficBaseline || {};
    if (!rows.length && !baseline.sessionsUsEstimated) return "";
    const meta = tileMonthMeta();
    const tileRow =
      rows.find(r => String(r.month || "").replace(/\*$/, "") === meta.key) ||
      rows[rows.length - 1];
    const gaAsOf = gaPack.asOf ? formatPulledMd(gaPack.asOf) : "12/3/2026";
    const baselineAsOf = baseline.asOf ? formatPulledMd(baseline.asOf) : "12/3/2026";
    const chart = websiteGaViewsChart(rows);
    const table = websiteAnalysisDetailTable(rows);
    const channelChart = websiteYtdScrubbedChannelChart(baseline);
    const ytdCard = channelChart
      ? lsCard(
          "YTD scrubbed traffic",
          `<div class="ls-chart-split">
            <div class="ls-chart-plot">${channelChart}</div>
            <div class="ls-chart-desc"><p class="data-inline-note">Direct has no GA4 sub-channels. The bar splits Organic Social, Unassigned, and other small groups out of the old Other bucket. Referral and Cross-network spam stay excluded from this scrub.</p></div>
          </div>`,
          { asOf: baselineAsOf, verified: true }
        )
      : "";
    const monthlyCard = chart || table
      ? lsCard(
          "GA4 and forms by month",
          `<div class="ls-chart-split ls-chart-split-table-left">
            <div class="ls-chart-desc">${table}</div>
            <div class="ls-chart-plot">${chart}</div>
            <div class="ls-chart-split-foot">${kpiHelpBtn("website-analysis")}<span class="data-inline-note">HubSpot forms on each row use Conversion Date. They also count in Search paid volume on Lead Calls. Form rate divides those forms by GA4 30-day active users on the same calendar month when both exist.</span></div>
          </div>`,
          { asOf: gaAsOf, verified: true }
        )
      : "";
    if (!monthlyCard && !ytdCard) return "";
    return `<section class="kpi-section kpi-section-static kpi-verified" data-feedback-id="section-website-analysis" data-feedback-label="Website">
      ${statusCorner(true)}
      ${kpiSectionStaticHead(
        "Website",
        "GA4 traffic and HubSpot form submits by month. YTD panel uses the US-scrubbed baseline from website-data."
      )}
      <div class="kpi-section-body ls-website-analysis-body">
        ${monthlyCard}
        ${ytdCard}
        <p class="data-inline-note">Full scrub method and hire landing detail: <a href="website-data.html">website-data.html</a>, <a href="WEBSITE-DATA-BASELINE.md">WEBSITE-DATA-BASELINE.md</a>, draft chart spec <a href="SITE-TRAFFIC-DATA-DRAFT.md">SITE-TRAFFIC-DATA-DRAFT.md</a>.</p>
      </div>
    </section>`;
  }

  function leadSourceMarketingScorecardsSectionHtml() {
    return `<section class="kpi-section kpi-section-static kpi-verified" data-feedback-id="section-marketing-channel-scorecards" data-feedback-label="Marketing channel scorecards">
      ${statusCorner(true)}
      ${kpiSectionStaticHead(
        "Marketing Channel Scorecards",
        "Directory and Yelp ROI detail moved to channel tiles on Monthly KPIs and project overviews."
      )}
      <div class="kpi-section-body ls-marketing-scorecards-body"></div>
    </section>`;
  }

  function leadSourceYelpInsightsHtml() {
    return leadSourceMarketingScorecardsSectionHtml();
  }

  function practicePayTimingDaysCell(days) {
    return days != null && Number.isFinite(Number(days)) ? `${Number(days)}d` : "—";
  }

  function practicePayTimingPctCell(pct) {
    return pct != null && Number.isFinite(Number(pct)) ? `${Number(pct)}%` : "—";
  }

  function practicePayTimingMoneyCell(amount) {
    const n = Number(amount);
    return n > 0 ? fmtMoney(n) : "—";
  }

  function practicePayTimingRowSortAttrs(row) {
    const area = String(row.area || row.segment || "");
    const matters = Number(row.matters) || 0;
    const payers = Number(row.payers) || 0;
    const avgCol = Number(row.avgCollected);
    const planSpan = Number(row.planSpan);
    const full90 = Number(row.full90Pct);
    return [
      `data-sort-0="${escapeHtml(area)}"`,
      `data-sort-1="${matters}"`,
      `data-sort-2="${payers}"`,
      `data-sort-3="${Number.isFinite(full90) ? full90 : ""}"`,
      `data-sort-4="${Number.isFinite(avgCol) && avgCol > 0 ? avgCol : ""}"`,
      `data-sort-5="${Number.isFinite(planSpan) ? planSpan : ""}"`
    ].join(" ");
  }

  function practicePayTimingSortTh(idx, label, type, className, labelHtml, btnTitle) {
    const labelMarkup = labelHtml || escapeHtml(label);
    const cls = className ? ` class="${className}"` : "";
    const titleAttr = btnTitle ? ` title="${escapeHtml(btnTitle)}"` : "";
    return `<th scope="col"${cls} aria-sort="none"><button type="button" class="kpi-sort-btn" data-sort-col="${idx}" data-sort-type="${type}"${titleAttr}><span class="kpi-sort-label">${labelMarkup}</span><span class="kpi-sort-ind" aria-hidden="true">↕</span></button></th>`;
  }

  function practicePayTimingTableRowHtml(row, opts) {
    const o = opts || {};
    const area = o.subsegment ? String(row.segment || row.area || "") : String(row.area || row.segment || "");
    const colorKey = o.subsegment
      ? "Other Criminal"
      : String(row.area || row.segment || "");
    const color = PRACTICE_AREA_COLORS[colorKey] || "#64748b";
    const nameClass = o.subsegment
      ? "ls-channel-practice-area-name ls-practice-pay-subname"
      : "ls-channel-practice-area-name";
    let rowClass = o.subsegment ? "ls-practice-pay-subrow" : "ls-channel-practice-row";
    if (o.subsectionSummary || o.trafficSummary) {
      rowClass += " ls-practice-pay-subsection-summary";
    }
    if (o.trafficSummary) rowClass += " ls-practice-pay-traffic-summary";
    const subAttr = o.subsectionId
      ? ` data-pay-subsection="${escapeHtml(o.subsectionId)}"`
      : "";
    return `<tr class="${rowClass}"${subAttr} ${practicePayTimingRowSortAttrs(row)}>
      <td class="ls-channel-practice-area">
        <span class="kpi-stack-swatch ls-channel-practice-swatch" style="background:${color}" aria-hidden="true"></span>
        <span class="${nameClass}">${escapeHtml(area)}</span>
      </td>
      <td class="ls-practice-pay-num">${Number(row.matters || 0).toLocaleString("en-US")}</td>
      <td class="ls-practice-pay-num">${Number(row.payers || 0).toLocaleString("en-US")}</td>
      <td class="ls-practice-pay-num">${escapeHtml(practicePayTimingPctCell(row.full90Pct))}</td>
      <td class="ls-practice-pay-num">${escapeHtml(practicePayTimingMoneyCell(row.avgCollected))}</td>
      <td class="ls-practice-pay-num">${escapeHtml(practicePayTimingDaysCell(row.planSpan))}</td>
    </tr>`;
  }

  function practicePayTimingSubsectionBlockHtml(sectionKey, label, colorArea, section) {
    const segmentRows = section && Array.isArray(section.rows) ? section.rows : [];
    if (!segmentRows.length) return "";
  let html = "";
    segmentRows.forEach(r => {
      html += practicePayTimingTableRowHtml(
        Object.assign({}, r, { area: r.segment || label }),
        { subsegment: true, subsectionId: sectionKey }
      );
    });
    return html;
  }

  function leadSourcePracticePayTimingTableHtml() {
    const pack = DATA.practiceAreaPayTiming || {};
    const rows = Array.isArray(pack.rows) ? pack.rows : [];
    const otherCriminal = pack.otherCriminalSection || {};
    if (!rows.length && !(Array.isArray(otherCriminal.rows) && otherCriminal.rows.length)) return "";
    const bodyRows = rows.map(r => practicePayTimingTableRowHtml(r)).join("");
    const otherCriminalHtml = practicePayTimingSubsectionBlockHtml(
      "other-criminal",
      "Other Criminal",
      "Other Criminal",
      otherCriminal
    );
    const asOfLabel = formatPulledMd(pack.asOf) || "12/08/2026";
    const note =
      "Rows use case-linked trust credits on matters that paid at least once. Of Payers % Paid In Full w/in 90d is the share of matters that paid their full listed flat fee where payment finished within 90 days of open. Denominator is full-fee completions only, not the Payers or Cases count. Pay Window is median days from first to last trust payment when the matter has 2 or more payments, not how long the case stayed open. Not % Of Fee Paid on the collections table above. Other Criminal charge-type rows use Case Type plus case name with no separate section header. Traffic is one rolled-up row.";
    return chartBlock({
      focus: "practice-area-pay-timing",
      helpId: "practice-area-pay-timing",
      head: chartShieldSubheadHtml("Practice Area Pay Timing"),
      table: `<div class="kpi-chart-detail kpi-practice-pay-timing-detail">
        <table class="kpi-table kpi-chart-table kpi-sortable-table ls-channel-practice-table ls-practice-pay-table" aria-label="Practice area pay timing">
          <thead>
            <tr>
              ${practicePayTimingSortTh(0, "Practice Area", "text", "")}
              ${practicePayTimingSortTh(1, "Cases", "num", "ls-practice-pay-num")}
              ${practicePayTimingSortTh(2, "Payers", "num", "ls-practice-pay-num")}
              ${practicePayTimingSortTh(
                3,
                "Of Payers percent paid in full within 90 days",
                "num",
                "ls-practice-pay-num",
                "Of Payers % Paid<br>In Full w/in 90d",
                "Of matters that paid their full listed flat fee, the share that finished within 90 days of open. Full-fee completions only, not the Payers or Cases count."
              )}
              ${practicePayTimingSortTh(4, "Avg Collected", "num", "ls-practice-pay-num", "Avg<br>Collected")}
              ${practicePayTimingSortTh(
                5,
                "Pay window",
                "num",
                "ls-practice-pay-num",
                "Pay<br>Window",
                "Median days from first to last trust payment when the matter has 2 or more payments."
              )}
            </tr>
          </thead>
          <tbody>${bodyRows}${otherCriminalHtml}</tbody>
        </table>
      </div>
      <div class="kpi-practice-table-foot kpi-practice-pay-timing-footnote">${kpiCollapsibleTableNotesHtml("Source and field definitions", [`As of ${asOfLabel}. ${note}`])}</div>`
    });
  }

  function leadSourceHeadlineMetricColumnHtml(opts) {
    const focus = opts.focus ? ` data-kpi-focus="${escapeHtml(opts.focus)}"` : "";
    const help = opts.helpId ? kpiHelpBtn(opts.helpId) : "";
    const valueClass = opts.valueClass ? ` ${opts.valueClass}` : "";
    const sub = opts.subHtml || "";
    return `<div class="ls-ribbon-headline-metric"${focus}>
      ${help}
      <div class="ls-ribbon-label">${escapeHtml(opts.label)}</div>
      <div class="ls-ribbon-value${valueClass}">${opts.valueHtml}</div>
      ${sub}
    </div>`;
  }

  function leadSourceHeadlineRibbonHtml(pctLabel, withSource, totalHs) {
    const pack = currentAdSpendPack();
    const acq = clientAcquisitionCostRibbonPack();
    const adSpendTotal = pack.channels.length ? fmtAdSpendWhole(pack.total) : "—";
    const attribCol = leadSourceHeadlineMetricColumnHtml({
      label: "2026 Attribution Coverage",
      valueHtml: `${escapeHtml(pctLabel)}%`,
      valueClass: "ls-ribbon-value-royal",
      subHtml: `<div class="ls-ribbon-sub ls-ribbon-sub-compact">${withSource.toLocaleString("en-US")} of ${totalHs.toLocaleString("en-US")} HubSpot active clients</div>`
    });
    let acqCol = "";
    if (acq) {
      const rollLine =
        acq.rollCpa != null
          ? `<div class="ls-ribbon-sub ls-ribbon-sub-compact"><span class="ls-ribbon-sub-metric-label">Rolling 6 Mo</span> <span class="ls-ribbon-sub-metric-val">${escapeHtml(acq.rollVal)}${acq.delta ? ` ${acq.delta}` : ""}</span></div>`
          : "";
      acqCol = leadSourceHeadlineMetricColumnHtml({
        label: acq.label,
        focus: "client-acq-cost-ribbon",
        helpId: "client-acquisition-cost-ribbon",
        valueHtml: leadSourceMoneyValueHtml(acq.value),
        valueClass: "ls-ribbon-value-client-acq-cost",
        subHtml: rollLine
      });
    }
    const adColInner = leadSourceHeadlineMetricColumnHtml({
      label: "Ad Spend",
      focus: "ad-spend-by-channel",
      helpId: "ad-spend-by-channel",
      valueHtml: adSpendTotal,
      subHtml: pack.channels.length
        ? `<div class="ls-ribbon-sub ls-ribbon-sub-compact">${escapeHtml(pack.meta.full)}</div>`
        : ""
    });
    const tracks =
      pack.channels.length
        ? `<div class="ls-ribbon-ad-spend-tracks">${adSpendGoalTrackHtml(pack.channels)}</div>`
        : "";
    return `<div class="ls-metric-ribbon ls-metric-ribbon-cols-1 ls-lead-source-top-bar" role="region" aria-label="Data Analysis headline metrics">
      <div class="ls-ribbon-cell ls-ribbon-cell-ad-spend ls-ribbon-cell-headline-row">
        <div class="ls-ribbon-ad-spend-top">
          <div class="ls-ribbon-headline-col ls-ribbon-headline-col-ad">
            ${adColInner}
            ${tracks}
          </div>
          ${attribCol}
          ${acqCol}
        </div>
      </div>
    </div>`;
  }

  function leadSourceAdSpendRibbonCellHtml() {
    const src = DATA.referralSourceContacts || {};
    const active = src.active2026Clients || {};
    const withSource = Number(active.withLeadSource) || 0;
    const totalHs = Number(active.inHubSpot) || 0;
    const pct = active.pct != null
      ? Number(active.pct)
      : totalHs > 0 ? Math.round((withSource / totalHs) * 1000) / 10 : 0;
    const pctLabel = Number.isInteger(pct) ? String(pct) : pct.toFixed(1);
    return leadSourceHeadlineRibbonHtml(pctLabel, withSource, totalHs);
  }

  function healthMetricsLeadSourceSectionHtml() {
    return "";
  }

  function leadSourceSectionHtml() {
    return `<div class="ls-canvas" data-feedback-id="tab-lead-source" data-feedback-label="Lead Source">
      <div class="ls-stack">
        ${leadSourceSummaryStripHtml()}
        ${healthMetricsLeadSourceSectionHtml()}
        ${channelActivitySectionHtml()}
        ${leadSourceCallsFormsLineSectionHtml()}
        ${leadSourceWebsiteSectionHtml()}
        ${leadSourceYelpInsightsHtml()}
      </div>
    </div>`;
  }

  function renderLeadSource(el) {
    if (!el) return;
    if (el.dataset.rendered === RENDER_VER) return;
    el.innerHTML = leadSourceSectionHtml();
    el.dataset.rendered = RENDER_VER;
    bindKpiInteractions(el);
    bindDashboardInteractions(el);
    dispatchRendered(el, "leadsource");
  }

  function lsaChargeRateSectionHtml() {
    const rows = DATA.lsaEfficiency || [];
    if (!rows.length) return "";
    return `<section class="kpi-section kpi-section-static" data-feedback-id="section-lsa-charge-rate" data-feedback-label="#13 LSA % charged">
      <div class="kpi-section-body">
        <article class="kpi-split-panel data-chart-table-panel kpi-aug-updated" data-feedback-id="section-lsa-charge-table" data-feedback-label="#13 LSA charge rate table">
          ${augUpdatedMark()}
          ${kpiHelpBtn("#13")}
          <div class="kpi-split-panel-body">
            ${chartBlock({
              focus: "#13",
              title: "LSA Charge Rate",
              table: lsaEfficiencyTable(rows)
            })}
            <p class="data-inline-note">Jul full LSA media from account_activities_202607(2). Aug* from account_activities_202608(3) through Aug 24 · inbox(3) through Aug 21.</p>
          </div>
          ${kpiRefMark("#13")}
        </article>
      </div>
    </section>`;
  }

  function trustApplicationsChart(rows) {
    rows = chronological(rows);
    const max = chartAxisMax(rows.map(r => r.applications || 0));
    const w = 720;
    const h = 220;
    const pad = { l: 58, r: 16, t: 28, b: 52 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / rows.length;
    const barW = Math.max(4, Math.min(22, slot * 0.7));
    const ticks = [0, 0.5, 1].map(p => {
      const y = pad.t + plotH * (1 - p);
      const val = Math.round((max * p) / 1000);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">$${val}k</text>
      </g>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const isCurrent = /\*/.test(r.month || "");
      const amt = r.applications || 0;
      const bh = amt ? Math.max(3, (plotH * amt) / max) : 0;
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const short = String(r.month || "").replace(" 20", " '").replace("Jul*", "Jul*");
      return `<g>
        ${bh ? `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="2" fill="${isCurrent ? "#1e3a8a" : "#7a6a58"}"/>` : ""}
        <text x="${x + barW / 2}" y="${h - 8}" text-anchor="middle" class="kpi-chart-label" transform="rotate(-55 ${x + barW / 2} ${h - 8})" style="font-size:8px">${escapeHtml(short)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Trust applications by month">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
    </svg>`;
  }

  function trustTransfersTable(trust) {
    const rows = trust.monthly || [];
    const y2025 = rows.filter(r => /2025/.test(r.month));
    const y2026 = rows.filter(r => /2026/.test(r.month));
    const sumApps = list => list.reduce((s, r) => s + (r.applications || 0), 0);
    const sumRows = list => list.reduce((s, r) => s + (r.rows || 0), 0);
    const active = rows.filter(r => (r.applications || 0) > 0);
    const snap = trust.snapshot || {};
    return `
      ${kpiDetailTable(
        ["Window", "Trust applications", "Ledger rows"],
        [
          ...active.map(r => [
            escapeHtml(r.month),
            fmtMoney(r.applications),
            String(r.rows)
          ]),
          ["2025 total (ledger)", fmtMoney(sumApps(y2025)), String(sumRows(y2025))],
          ["2026 to date through Aug 24", fmtMoney(sumApps(y2026)), String(sumRows(y2026))]
        ]
      )}
      ${kpiDetailTable(
        ["Client trust snapshot", "Value"],
        [
          [`As of ${escapeHtml(formatPulledMd(snap.asOf) || snap.asOf || "—")}`, "Trust account summary"],
          ["Clients with trust balance", String(snap.clientsWithBalance || "—")],
          ["Trust still on books", fmtMoney(snap.totalBalance || 0)],
          ["Mean trust balance", fmtMoney(snap.meanBalance || 0)]
        ]
      )}
      <p class="data-inline-note"><strong>Range:</strong> ledger ${escapeHtml(trust.rangeStart || "")} → ${escapeHtml(trust.rangeEnd || "")} · ${escapeHtml(trust.method || "Payment Method = Trust")}. Bars = trust applied to invoices (debits), not new cash. Insight: Jun–Jul 2025 carried almost all applications ($${Math.round(sumApps(y2025) / 1000)}k); 2026 YTD is nearly quiet ($${Math.round(sumApps(y2026) / 1000)}k) while ~$${Math.round((snap.totalBalance || 0) / 1000)}k remains on Client trust balances.</p>
    `;
  }

  function cashAndCasesChartRows() {
    return [
      ...(DATA.cashCollected || []).map(row => ({ ...row, year: 2025 })),
      ...(DATA.cashCollected2026Ytd || []).map(row => ({ ...row, year: 2026 }))
    ];
  }

  function cashCollectedYearToggleHtml() {
    const y = Number(cashCollectedViewYear) === 2025 ? 2025 : 2026;
    return `<div class="kpi-report-pills kpi-cash-year-pills" role="group" aria-label="Monthly revenue year">
      <button type="button" class="kpi-report-pill${y === 2026 ? " is-active" : ""}" data-cash-year="2026" aria-pressed="${y === 2026 ? "true" : "false"}">2026</button>
      <button type="button" class="kpi-report-pill${y === 2025 ? " is-active" : ""}" data-cash-year="2025" aria-pressed="${y === 2025 ? "true" : "false"}">2025</button>
    </div>`;
  }

  function setCashCollectedYear(year) {
    const next = Number(year) === 2025 ? 2025 : 2026;
    if (cashCollectedViewYear === next) return;
    cashCollectedViewYear = next;
    const el = document.getElementById("kpi-report-data");
    if (el) renderData(el, { force: true });
  }

  function cashCollectedDataSectionHtml() {
    const year = Number(cashCollectedViewYear) === 2025 ? 2025 : 2026;
    const chartRows = cashAndCasesChartRows().filter(r => Number(r.year) === year);
    const tableRows = year === 2026
      ? (DATA.cashCollected2026Ytd || []).map(row => ({ ...row, year: 2026 }))
      : (DATA.cashCollected || []).map(row => ({ ...row, year: 2025 }));
    if (!chartRows.length && !tableRows.length) return "";
    const ledgerHint = formatPulledMd(cashLedgerAsOf());
    /* Do not gray the whole Finances block when ledger MTD is older than the KPI recheck.
       Green = cash months on file. Partial Oct* stays labeled in the chart/table. */
    const hasCash = !!(chartRows.length || tableRows.length);
    const legendGoal = year === 2026
      ? `<li><span class="kpi-stack-swatch" style="background:#3a1a6e" aria-hidden="true"></span><span>$${Math.round(cashGoalMonthly() / 1000)}k goal</span></li>`
      : `<li><span class="kpi-stack-swatch" style="background:#9a3f14" aria-hidden="true"></span><span>Expense pace</span></li>`;
    return `<section class="kpi-section kpi-section-static${hasCash ? " kpi-verified kpi-aug-updated" : ""}" data-feedback-id="section-finances" data-feedback-label="Finances">
      ${hasCash ? freshMark() : staleMark()}
      ${kpiSectionStaticHead("Finances", ledgerHint ? `Trust activity through ${ledgerHint}` : "Monthly revenue")}
      <div class="kpi-section-body">
        ${cashCollectedYearToggleHtml()}
        <div class="data-chart-table-stack">
          ${chartBlock({
            helpId: "cash-collected",
            chart: cashCollectedChart(chartRows),
            legend: `<ul class="kpi-stack-legend" aria-label="Cash chart marks">
              <li><span class="kpi-stack-swatch" style="background:#5c4f45" aria-hidden="true"></span><span>Revenue</span></li>
              <li><span class="kpi-stack-swatch" style="background:#1e3a8a" aria-hidden="true"></span><span>Projected</span></li>
              ${legendGoal}
            </ul>`,
            table: cashCollectedTable(tableRows, String(year))
          })}
        </div>
        ${sourceFootnote("financial")}
      </div>
    </section>`;
  }

  function financialSectionHtml() {
    return cashCollectedDataSectionHtml();
  }

  function cashCollectedSectionHtml() {
    return cashCollectedDataSectionHtml();
  }

  function stackedSeriesDetailTable(series, opts) {
    const firstCol = (opts && opts.firstCol) || "Lead type";
    const totalMom = opts && opts.totalMom;
    const mayTotal = series.reduce((s, c) => s + c.prior, 0);
    const junTotal = series.reduce((s, c) => s + c.count, 0);
    const momLabel = totalMom != null
      ? totalMom
      : (mayTotal ? ((junTotal - mayTotal) / mayTotal >= 0 ? "+" : "") + Math.round(((junTotal - mayTotal) / mayTotal) * 100) + "%" : "—");
    const rows = series.map(c => [
      `<span class="kpi-stack-swatch" style="background:${c.color}" aria-hidden="true"></span> ${escapeHtml(c.name)}`,
      String(c.prior),
      String(c.count),
      String(c.count - c.prior >= 0 ? "+" + (c.count - c.prior) : c.count - c.prior),
      momChangeHtml(c.mom) || "—",
      escapeHtml(c.spend)
    ]);
    rows.push([
      '<span class="kpi-table-total">Total</span>',
      `<span class="kpi-table-total">${mayTotal}</span>`,
      `<span class="kpi-table-total">${junTotal}</span>`,
      `<span class="kpi-table-total">${junTotal - mayTotal >= 0 ? "+" : ""}${junTotal - mayTotal}</span>`,
      momChangeHtml(momLabel) || "—",
      "—"
    ]);
    return kpiDetailTable(
      [firstCol, "May", "Jun", "Δ", "Change", "Spend"],
      rows
    );
  }

  function channelsDetailTable(channels) {
    const months = DATA.channelMonths ? chronological(DATA.channelMonths) : null;
    if (months && months.length >= 3) {
      const keys = [
        { key: "search", name: "Search", color: CHANNEL_COLORS.Search },
        { key: "lsa", name: "LSA calls", color: CHANNEL_COLORS.LSA },
        { key: "websites", name: "Websites", color: CHANNEL_COLORS.Websites },
        { key: "yelp", name: "Yelp", color: CHANNEL_COLORS.Yelp },
        { key: "justia", name: "Justia", color: CHANNEL_COLORS.Justia },
        { key: "findlaw", name: "FindLaw", color: CHANNEL_COLORS.FindLaw }
      ];
      const monthLabels = months.map(m => m.month);
      const rows = keys.map(k => {
        const vals = months.map(m => {
          const mk = String(m.month || "").replace(/\*$/, "");
          if (k.key === "search") {
            const paid = searchPaidLeadCount(m, mk);
            return paid.known ? paid.count : Number(m.search) || 0;
          }
          if (k.key === "websites") return channelSiteOnlyLeads(m);
          return Number(m[k.key]) || 0;
        });
        const summary = channelMonthSummaryCells(vals);
        return [
          `<span class="kpi-stack-swatch" style="background:${k.color}" aria-hidden="true"></span> ${escapeHtml(k.name)}`,
          ...vals.map((v, i) => {
            const cell = channelLeadMomCell(v, i > 0 ? vals[i - 1] : null);
            const count = Number(v) || 0;
            const title = ` title="${count} leads"`;
            if (cell === "—") return `<span class="kpi-channel-mom-na"${title}>—</span>`;
            return `<span${title}>${cell}</span>`;
          }),
          ...summary
        ];
      });
      const totals = months.map(m => {
        const mk = String(m.month || "").replace(/\*$/, "");
        const paid = searchPaidLeadCount(m, mk);
        const searchN = paid.known ? paid.count : Number(m.search) || 0;
        return (
          searchN +
          (Number(m.lsa) || 0) +
          channelSiteOnlyLeads(m) +
          (Number(m.yelp) || 0) +
          (Number(m.justia) || 0) +
          (Number(m.findlaw) || 0)
        );
      });
      const totalSummary = channelMonthSummaryCells(totals);
      rows.push([
        '<span class="kpi-table-total">Total</span>',
        ...totals.map((t, i) => {
          const cell = channelLeadMomCell(t, i > 0 ? totals[i - 1] : null);
          const title = ` title="${t} leads"`;
          if (cell === "—") return `<span class="kpi-table-total kpi-channel-mom-na"${title}>—</span>`;
          return `<span class="kpi-table-total"${title}>${cell}</span>`;
        }),
        `<span class="kpi-table-total">${totalSummary[0]}</span>`,
        `<span class="kpi-table-total">${totalSummary[1]}</span>`
      ]);
      return kpiDetailTable(
        ["Lead type", ...monthLabels, "Quarterly<br>Average", "Average<br>MoM Change"],
        rows,
        { stackedHeads: true }
      );
    }
    return stackedSeriesDetailTable(channels, { firstCol: "Lead type" });
  }

  function campaignLeadsDetailTable(campaigns) {
    return stackedSeriesDetailTable(campaigns, { firstCol: "Campaign" });
  }

  function sourceMixDetailTable(segments) {
    const rate = DATA.phoneIntake.leadToCaseRate;
    const fee = DATA.phoneIntake.avgCaseFee;
    const estRev = count => Math.round(Number(count || 0) * rate * fee);
    const leadRows = segments.map(s => [
      `<span class="kpi-stack-swatch" style="background:${s.color}" aria-hidden="true"></span> ${escapeHtml(s.name)}`,
      String(s.count != null ? s.count : "—"),
      `${s.pct}%`,
      s.count != null ? fmtMoney(estRev(s.count)) : "—"
    ]);
    const leadTotal = segments.reduce((n, s) => n + (Number(s.count) || 0), 0);
    const revTotal = estRev(leadTotal);
    leadRows.push([
      '<span class="kpi-table-total">Total</span>',
      `<span class="kpi-table-total">${leadTotal}</span>`,
      '<span class="kpi-table-total">100%</span>',
      `<span class="kpi-table-total">${fmtMoney(revTotal)}</span>`
    ]);
    const momRows = segments.map(s => {
      const prior = Number(s.prior) || 0;
      const curr = Number(s.count) || 0;
      const delta = curr - prior;
      const deltaLabel = delta === 0 ? "0" : (delta > 0 ? `+${delta}` : String(delta));
      return [
        `<span class="kpi-stack-swatch" style="background:${s.color}" aria-hidden="true"></span> ${escapeHtml(s.name)}`,
        String(prior || "—"),
        String(curr || "—"),
        deltaLabel,
        s.mom ? momChangeHtml(s.mom) : "—"
      ];
    });
    const priorTotal = segments.reduce((n, s) => n + (Number(s.prior) || 0), 0);
    const momTotalPct = priorTotal
      ? `${leadTotal - priorTotal >= 0 ? "+" : ""}${Math.round(((leadTotal - priorTotal) / priorTotal) * 100)}%`
      : "—";
    momRows.push([
      '<span class="kpi-table-total">Total</span>',
      `<span class="kpi-table-total">${priorTotal}</span>`,
      `<span class="kpi-table-total">${leadTotal}</span>`,
      `<span class="kpi-table-total">${leadTotal - priorTotal >= 0 ? "+" : ""}${leadTotal - priorTotal}</span>`,
      momChangeHtml(momTotalPct) || "—"
    ]);
    return (
      kpiDetailTable(["Source", "Leads", "Share", "Est. potential revenue"], leadRows) +
      `<h4 class="kpi-subtable-title">Month comparison</h4>` +
      kpiDetailTable(["Source", "Prior", "Current", "Δ leads", "Change"], momRows)
    );
  }

  function campaignDetailTable(items) {
    const total = items.reduce((s, i) => s + i.count, 0);
    const rows = items.map(i => [
      `<span class="kpi-stack-swatch" style="background:${i.color}" aria-hidden="true"></span> ${escapeHtml(i.name)}`,
      String(i.count),
      total ? `${Math.round((i.count / total) * 100)}%` : "—"
    ]);
    rows.push(['<span class="kpi-table-total">Total</span>', `<span class="kpi-table-total">${total}</span>`, '<span class="kpi-table-total">100%</span>']);
    return kpiDetailTable(["Campaign", "Calls", "Share"], rows);
  }

  function donutChart(segments, opts) {
    const showPctLabels = Boolean(opts && opts.showPctLabels);
    const hideLegend = Boolean(opts && opts.hideLegend);
    const fullPie = Boolean(opts && opts.fullPie);
    const vw = showPctLabels ? (fullPie ? 268 : 232) : 112;
    const vh = showPctLabels ? (fullPie ? 228 : 200) : 112;
    const r = showPctLabels ? (fullPie ? 50 : 62) : 42;
    const innerR = showPctLabels && !fullPie ? 32 : 24;
    const cx = showPctLabels ? vw / 2 : 56;
    const cy = showPctLabels ? vh / 2 : 56;
    let angle = -Math.PI / 2;
    const sliceMeta = [];
    const arcs = segments.map((seg, sliceIndex) => {
      const startA = angle;
      const slice = (seg.pct / 100) * Math.PI * 2;
      const midA = startA + slice / 2;
      const x1 = cx + r * Math.cos(startA);
      const y1 = cy + r * Math.sin(startA);
      angle += slice;
      const x2 = cx + r * Math.cos(angle);
      const y2 = cy + r * Math.sin(angle);
      const large = slice > Math.PI ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
      const ch = seg.name ? String(seg.name) : "";
      sliceMeta.push({
        pct: Number(seg.pct) || 0,
        midA,
        sliceIndex,
        channel: ch,
        leads: seg.count != null ? Number(seg.count) : null,
        lines: [`${seg.pct}%`],
        className: fullPie ? "kpi-pie-slice" : "kpi-donut-slice",
        insideStyle: "fill:#ffffff;font-weight:700",
        outsideStyle: "fill:#000000;font-weight:700"
      });
      const pathCls = fullPie ? "kpi-pie-slice-path" : "kpi-donut-slice-path";
      const pathData = ch
        ? ` data-channel="${escapeHtml(ch)}" data-pct="${seg.pct}" data-leads="${seg.count != null ? seg.count : ""}"`
        : "";
      return `<path class="${pathCls}" d="${d}" fill="${seg.color}"${pathData}><title>${escapeHtml(ch ? `${ch} ${seg.pct}%` : `${seg.pct}%`)}</title></path>`;
    }).join("");
    let pctLabelsSvg = "";
    if (showPctLabels) {
      const placed = placePieSliceLabels(sliceMeta, {
        cx,
        cy,
        r,
        innerR: fullPie ? 0 : innerR,
        insideMinPct: fullPie ? 101 : 2,
        forceOutside: fullPie,
        allowLegendOnly: !hideLegend && !fullPie,
        bounds: { x0: 8, y0: 8, x1: vw - 8, y1: vh - 8 }
      });
      pctLabelsSvg = pieSliceLabelsSvg(placed);
    }
    const legendHtml = hideLegend
      ? ""
      : `<div class="kpi-donut-legend">${segments.map(seg =>
          `<span class="kpi-donut-legend-item"><span class="kpi-donut-swatch" style="background:${seg.color}"></span>${seg.name} ${seg.pct}%</span>`
        ).join("")}</div>`;
    const donutAria = showPctLabels
      ? "Lead share by channel, May through November"
      : "Mix donut";
    const centerHole = fullPie
      ? ""
      : `<circle cx="${cx}" cy="${cy}" r="${innerR}" fill="var(--gg-paper)"/>`;
    const wrapClass = fullPie ? "kpi-donut-wrap kpi-pie-wrap" : "kpi-donut-wrap";
    const svgClass = fullPie ? "kpi-donut-svg kpi-pie-svg" : "kpi-donut-svg";
    return `<div class="${wrapClass}">
      <svg class="${svgClass}" viewBox="0 0 ${vw} ${vh}" width="${vw}" height="${vh}" role="img" aria-label="${escapeHtml(donutAria)}">${arcs}${centerHole}${pctLabelsSvg}</svg>
      ${legendHtml}
    </div>`;
  }

  function horizontalBarChart(items) {
    const max = chartAxisMax(items.map(i => i.count));
    const rows = items.map((item, i) => {
      const y = 8 + i * 28;
      const bw = Math.max(8, (item.count / max) * 180);
      return `<g>
        <text x="0" y="${y + 14}" class="kpi-chart-axis">${item.name}</text>
        <rect x="72" y="${y}" width="${bw}" height="18" rx="4" fill="${item.color}"/>
        <text x="${72 + bw + 6}" y="${y + 14}" class="kpi-chart-val-sm">${item.count}</text>
      </g>`;
    }).join("");
    const h = items.length * 28 + 8;
    return `<svg class="kpi-chart-svg" viewBox="0 0 240 ${h}" role="img" aria-label="Search calls by campaign">${rows}</svg>`;
  }

  function missedRevenueModel(pi) {
    const p = pi || DATA.phoneIntake;
    const missed = Number(p.missedSearchCalls != null ? p.missedSearchCalls : p.missedLsaCalls);
    const priorMissed = Number(p.priorMissedSearchCalls != null ? p.priorMissedSearchCalls : p.priorMissedLsaCalls);
    const close = Number(p.closeRateEst != null ? p.closeRateEst : p.leadToCaseRate);
    const fee = Number(p.avgCaseFee);
    const monthlyLost = Math.round(missed * close * fee);
    const priorMonthlyLost = Math.round(priorMissed * close * fee);
    const closePct = (close * 100).toFixed(close * 100 < 10 ? 1 : 0);
    const monthKeys = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const tileKey = periodToChannelMonth(DATA.period);
    const tileIdx = Math.max(0, monthKeys.indexOf(tileKey));
    const qStart = Math.floor(tileIdx / 3) * 3;
    const qKeys = monthKeys.slice(qStart, qStart + 3);
    const ytdKeys = monthKeys.slice(0, tileIdx + 1);
    const phone = DATA.phoneByMonth || {};
    const missedSum = keys => keys.reduce((sum, key) => {
      const row = phone[key];
      return sum + (row ? Number(row.missed) || 0 : 0);
    }, 0);
    const quarterLost = Math.round(missedSum(qKeys) * close * fee);
    const yearLost = Math.round(missedSum(ytdKeys) * close * fee);
    const cumulativeYtd = p.cumulativeYtd != null
      ? Number(p.cumulativeYtd)
      : yearLost;
    return {
      missedSearchCalls: missed,
      missedLsaCalls: missed,
      priorMissedSearchCalls: priorMissed,
      priorMissedLsaCalls: priorMissed,
      closeRateEst: close,
      avgCaseFee: fee,
      monthlyLost,
      priorMonthlyLost,
      quarterLost,
      yearLost,
      cumulativeYtd,
      formulaText: `Missed Search calls × ${closePct}% lead→case × avg case value`,
      formulaWorked: `${missed} × ${closePct}% × ${fmtMoney(fee)} = ${fmtMoney(monthlyLost)}/mo`
    };
  }

  function missedRevenuePanel(pi) {
    const model = missedRevenueModel(pi);
    const momLabel = pi.missedMomPp < 0
      ? `↓ ${Math.abs(pi.missedMomPp)} pp fewer missed`
      : pi.missedMomPp > 0
        ? `↑ +${pi.missedMomPp} pp more missed`
        : "No change";
    const momClassName = pi.missedMomPp <= 0 ? "kpi-mom-up" : "kpi-mom-down";
    const maxLost = Math.max(model.monthlyLost, model.priorMonthlyLost, model.cumulativeYtd / 6, 1);
    const priorW = Math.max(12, (model.priorMonthlyLost / maxLost) * 160);
    const currW = Math.max(12, (model.monthlyLost / maxLost) * 160);
    const cumW = Math.max(12, (model.cumulativeYtd / (maxLost * 6)) * 160);
    return `<div class="kpi-missed-panel">
      <div class="kpi-missed-stats">
        <div class="kpi-missed-stat">
          <span class="kpi-missed-label">Missed calls</span>
          <span class="kpi-missed-val">${pi.missedPct}%</span>
          <span class="kpi-missed-sub">goal ≤ ${pi.missedTargetPct}% · was ${pi.priorMissedPct}% prior month · <span class="${momClassName}">${momLabel}</span></span>
        </div>
        <div class="kpi-missed-stat">
          <span class="kpi-missed-label">Est. revenue lost (Jun)</span>
          <span class="kpi-missed-val">${fmtMoney(model.monthlyLost)}</span>
          <span class="kpi-missed-sub">was ${fmtMoney(model.priorMonthlyLost)} prior month</span>
        </div>
        <div class="kpi-missed-stat">
          <span class="kpi-missed-label">Cumulative YTD lost</span>
          <span class="kpi-missed-val">${fmtMoney(model.cumulativeYtd)}</span>
          <span class="kpi-missed-sub">${escapeHtml(model.formulaText)}</span>
        </div>
      </div>
      <svg class="kpi-chart-svg" viewBox="0 0 260 100" role="img" aria-label="Missed revenue comparison">
        <text x="0" y="14" class="kpi-chart-axis">Prior mo lost</text>
        <rect x="88" y="4" width="${priorW}" height="16" rx="4" fill="#3a1a6e" opacity="0.45"/>
        <text x="${88 + priorW + 6}" y="16" class="kpi-chart-val-sm">${fmtMoney(model.priorMonthlyLost)}</text>
        <text x="0" y="44" class="kpi-chart-axis">Jun lost</text>
        <rect x="88" y="34" width="${currW}" height="16" rx="4" fill="#3a1a6e"/>
        <text x="${88 + currW + 6}" y="46" class="kpi-chart-val-sm">${fmtMoney(model.monthlyLost)}</text>
        <text x="0" y="74" class="kpi-chart-axis">YTD cumulative</text>
        <rect x="88" y="64" width="${cumW}" height="16" rx="4" fill="#c45c26"/>
        <text x="${88 + cumW + 6}" y="76" class="kpi-chart-val-sm">${fmtMoney(model.cumulativeYtd)}</text>
      </svg>
      ${kpiDetailTable(
        ["Measure", "Value", "Notes"],
        [
          ["Missed Search calls", String(model.missedSearchCalls), `rate ${pi.missedPct}% · goal ≤ ${pi.missedTargetPct}%`],
          ["Lead→case", `${(model.closeRateEst * 100).toFixed(1)}%`, "ADS-LSA lock"],
          ["Avg case value", fmtMoney(model.avgCaseFee), "KPI #28"],
          ["Est. lost (Jun)", fmtMoney(model.monthlyLost), escapeHtml(model.formulaWorked)],
          ["YTD cumulative", fmtMoney(model.cumulativeYtd), "109 missed May–Jul"]
        ]
      )}
    </div>`;
  }

  function momClass(mom) {
    if (!mom) return "";
    const s = String(mom).trim();
    if (/^[+↑]/.test(s)) return "kpi-mom-up";
    if (/^[-−↓]/.test(s) || s.startsWith("-")) return "kpi-mom-down";
    return "";
  }

  /** Small change label: black regular-weight arrow + percent. no “MoM” label. */
  function momChangeHtml(mom) {
    if (mom == null || mom === "") return "";
    const raw = String(mom).trim();
    if (!raw || raw === "—" || raw === "-") return "";
    const cls = momClass(raw);
    const val = raw.replace(/^[↑↓]\s*/, "");
    const num = parseFloat(val.replace(/[^0-9.\-−]/g, "").replace("−", "-"));
    let arrow = "";
    if (cls === "kpi-mom-up" || (Number.isFinite(num) && num > 0)) arrow = "↑";
    else if (cls === "kpi-mom-down" || (Number.isFinite(num) && num < 0)) arrow = "↓";
    const tone = arrow === "↑" ? "kpi-mom-up" : arrow === "↓" ? "kpi-mom-down" : "kpi-mom-flat";
    return `<span class="kpi-mom-change ${tone}"><span class="kpi-mom-arrow" aria-hidden="true">${arrow}</span><span class="kpi-mom-pct">${escapeHtml(val)}</span></span>`;
  }

  /** Key Metrics Pace track: projected percent plus green up or red down arrow only. Status text in title and aria-label. */
  function teamGoalPaceDeltaHtml(pctDisplay, isUp, statusLabel, detailTitle) {
    const pct =
      pctDisplay != null && pctDisplay !== "" && String(pctDisplay).trim() !== "—"
        ? `${escapeHtml(String(pctDisplay).replace(/%$/, ""))}%`
        : "—";
    if (pct === "—") return "—";
    const tone = isUp ? "kpi-mom-up" : "kpi-mom-down";
    const arrow = isUp ? "↑" : "↓";
    const aria = escapeHtml(String(statusLabel || ""));
    const title = detailTitle ? escapeHtml(String(detailTitle)) : aria;
    return `${pct} <span class="kpi-mom-change kpi-team-goal-pace-delta ${tone}" title="${title}" aria-label="${aria}"><span class="kpi-mom-arrow" aria-hidden="true">${arrow}</span></span>`;
  }

  function channelLeadMomCell(curr, prior) {
    if (prior == null) return "—";
    const c = Number(curr) || 0;
    const p = Number(prior);
    if (!Number(p)) {
      if (!c) return momChangeHtml("0%") || "—";
      return momChangeHtml("+100%") || "—";
    }
    const label = momPct(c, p);
    return label ? momChangeHtml(label) || "—" : "—";
  }

  function channelMonthSummaryCells(vals) {
    const nums = (vals || []).map(v => Number(v) || 0);
    const sum = nums.reduce((a, b) => a + b, 0);
    const qAvg = nums.length ? Math.ceil(sum / nums.length - 1e-9) : 0;
    const momPcts = [];
    for (let i = 1; i < nums.length; i++) {
      const label = momPct(nums[i], nums[i - 1]);
      if (label != null) {
        const n = parseFloat(String(label).replace(/[^0-9.\-−]/g, "").replace("−", "-"));
        if (Number.isFinite(n)) momPcts.push(n);
      }
    }
    let avgMomCell = "—";
    if (momPcts.length) {
      const avg = Math.round(momPcts.reduce((a, b) => a + b, 0) / momPcts.length);
      const avgLabel = `${avg > 0 ? "+" : ""}${avg}%`;
      avgMomCell = momChangeHtml(avgLabel) || "—";
    }
    return [String(qAvg), avgMomCell];
  }

  function metricWithDeltaHtml(mainHtml, mom) {
    const delta = momChangeHtml(mom);
    /* Always wrap so Monthly KPI plot panels can center the value under a pinned title. */
    return `<div class="kpi-metric-with-delta">${mainHtml}${delta || ""}</div>`;
  }

  function metricWithPaceHtml(mainHtml, k) {
    if (!k || !k.trackLabel) return mainHtml;
    const tone = k.trackOn ? "kpi-pace-on" : "kpi-pace-behind";
    return `<div class="kpi-metric-with-delta">${mainHtml}<span class="kpi-pace-status ${tone}">${escapeHtml(k.trackLabel)}</span></div>`;
  }

  function presenceLabel(status) {
    const map = {
      active: "Listed",
      building: "Listed",
      wip: "WIP",
      revised: "Tested",
      updated: "Updated",
      outdated: "Disqualified",
      "not wired": "WIP",
      "not on": "WIP"
    };
    return map[status] || status || "—";
  }

  /** WIP · Listed · Tested · Updated · Disqualified. Stable within each bucket. */
  function presenceStatusSortRank(status) {
    const label = presenceLabel(status);
    if (label === "WIP") return 0;
    if (label === "Listed") return 1;
    if (label === "Tested") return 2;
    if (label === "Updated") return 3;
    if (label === "Disqualified") return 4;
    return 5;
  }

  function sortByPresenceStatus(rows) {
    return (rows || []).slice().sort((a, b) =>
      presenceStatusSortRank(a && a.status) - presenceStatusSortRank(b && b.status)
    );
  }

  /** Collapse tracking-only "not wired" into the not-on presence pie bucket. */
  function presenceBucket(status) {
    const s = status || "not on";
    if (s === "active" || s === "building" || s === "updated" || s === "revised") return "active";
    if (s === "outdated" || s === "wip") return "outdated";
    return "not on";
  }

  const PRESENCE_PIE_COLORS = {
    active: "#1f8a65",
    outdated: "#4c1d95",
    "not on": "#3a1a6e"
  };

  function presencePieSegments(rows) {
    const counts = {};
    (rows || []).forEach(r => {
      const k = presenceBucket(r.status);
      counts[k] = (counts[k] || 0) + 1;
    });
    const keys = ["active", "not on", "outdated"].filter(k => counts[k]);
    const total = keys.reduce((s, k) => s + counts[k], 0) || 1;
    let allocated = 0;
    return keys.map((status, i) => {
      let pct = Math.round((counts[status] / total) * 100);
      if (i === keys.length - 1) pct = Math.max(0, 100 - allocated);
      allocated += pct;
      return {
        name: presenceLabel(status),
        pct,
        color: PRESENCE_PIE_COLORS[status] || "#3a1a6e",
        count: counts[status]
      };
    });
  }

  function dash(v) {
    return v == null || v === "" ? "—" : v;
  }

  function halfMoonPoint(cx, cy, r, progress) {
    const angle = Math.PI * (1 - progress);
    return { x: cx + r * Math.cos(angle), y: cy - r * Math.sin(angle) };
  }

  function halfMoonPath(cx, cy, r, progress) {
    const clamped = Math.max(0, Math.min(1, progress));
    const steps = Math.max(2, Math.ceil(40 * clamped));
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const p = halfMoonPoint(cx, cy, r, (clamped * i) / steps);
      d += (i === 0 ? "M" : " L") + ` ${p.x} ${p.y}`;
    }
    return d;
  }

  function halfMoonFillPath(cx, cy, r, progress) {
    const clamped = Math.max(0, Math.min(1, progress));
    const left = halfMoonPoint(cx, cy, r, 0);
    const right = halfMoonPoint(cx, cy, r, 1);
    if (clamped <= 0) return "";
    if (clamped >= 1) {
      return `${halfMoonPath(cx, cy, r, 1)} L ${right.x} ${cy} L ${left.x} ${cy} Z`;
    }
    const end = halfMoonPoint(cx, cy, r, clamped);
    return `${halfMoonPath(cx, cy, r, clamped)} L ${end.x} ${cy} L ${left.x} ${cy} Z`;
  }

  const SUCCESS_GAUGE = { pale: "#b7e4d2", mid: "#4fb58f", dark: "#1f8a65" };
  const PROGRESS_GAUGE = { red: "#cf2d56", mid: "#eab308", green: "#1f8a65" };

  function heatHexChannels(hex) {
    const h = String(hex || "").replace("#", "");
    if (h.length !== 6) return [0, 0, 0];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function lerpHeatHex(fromHex, toHex, t) {
    const clamp = Math.max(0, Math.min(1, t));
    const a = heatHexChannels(fromHex);
    const b = heatHexChannels(toHex);
    const mix = (i) => Math.round(a[i] + (b[i] - a[i]) * clamp);
    return `#${[mix(0), mix(1), mix(2)].map(n => n.toString(16).padStart(2, "0")).join("")}`;
  }

  /** Below collection goal uses stronger fill and red ring. Goal defaults to 80%. */
  function feeRealizationLowThresholdDecimal() {
    return collectionRateGoalPct() / 100;
  }

  function feePaidPctHeatScaleHtml() {
    const goal = Math.round(collectionRateGoalPct());
    return `<span class="kpi-fee-pct-scale" aria-hidden="true" title="Red below ${goal}% goal, green at 100%"></span>`;
  }

  function feeRealizationHeatColor(ratio) {
    if (ratio == null || !Number.isFinite(ratio)) return "#64748b";
    const r = Math.max(0, Math.min(1, Number(ratio)));
    const goal = collectionRateGoalPct() / 100;
    if (r < goal) {
      const t = goal > 0 ? r / goal : 0;
      return lerpHeatHex(PROGRESS_GAUGE.red, PROGRESS_GAUGE.mid, Math.max(0, Math.min(1, t)));
    }
    const span = Math.max(0.001, 1 - goal);
    const t = (r - goal) / span;
    return lerpHeatHex(PROGRESS_GAUGE.mid, PROGRESS_GAUGE.green, Math.max(0, Math.min(1, t)));
  }

  function feeRealizationHeatStyle(ratio) {
    if (ratio == null || !Number.isFinite(ratio)) return "";
    const t = Math.max(0, Math.min(1, Number(ratio)));
    const bg = feeRealizationHeatColor(ratio);
    const mixPct = Math.round(32 + t * 38);
    return `color:#111;background:color-mix(in srgb, ${bg} ${mixPct}%, var(--gg-paper, #fffcf7))`;
  }

  function practiceBucketFeePctCell(ratio, pctText) {
    if (ratio == null || !Number.isFinite(ratio)) return pctText;
    const style = feeRealizationHeatStyle(ratio);
    const lowCls = Number(ratio) < feeRealizationLowThresholdDecimal() ? " kpi-fee-pct-heat--low" : "";
    return `<span class="kpi-fee-pct-heat${lowCls}"${style ? ` style="${style}"` : ""}>${pctText}</span>`;
  }

  /** Overdue accounts ÷ priced cases in the bucket, 0–1. */
  function practiceBucketListedFeePct(net, fee) {
    const listed = Number(fee) || 0;
    const paidNet = Number(net) || 0;
    if (listed <= 0) return { text: "N/A", ratio: null };
    if (paidNet > listed * 1.001) return { text: "N/A", ratio: null };
    const ratio = paidNet / listed;
    return { text: `${(ratio * 100).toFixed(1)}%`, ratio };
  }

  function practiceBucketOverdueRate(overdue, priced) {
    const p = Number(priced) || 0;
    if (p <= 0) return null;
    return Math.min(1, Math.max(0, (Number(overdue) || 0) / p));
  }

  function practiceBucketCloseDayNorms(rows) {
    const days = rows
      .map(r => Number(r && r.avgCloseDays))
      .filter(d => Number.isFinite(d) && d > 0);
    if (!days.length) return { closeMin: 0, closeSpan: 1 };
    const closeMin = Math.min(...days);
    const closeMax = Math.max(...days);
    return { closeMin, closeSpan: Math.max(1, closeMax - closeMin) };
  }

  /**
   * 0–100 collection score for priority rank: capped fee realization, low % Overdue, light close speed.
   * Weights: 60% realization / 32% low overdue / 8% close speed.
   */
  function practiceBucketPriorityScore(row, norms) {
    const fee = Number(row && row.listedFee) || 0;
    const net = Number(row && row.netTrustPaid) || 0;
    const priced = Number(row && row.priced) || 0;
    const overdue = Number(row && row.overdue) || 0;
    if (!(fee > 0)) return null;
    let paidRatio = Math.max(0, Math.min(1, net / fee));
    if (net > fee * 1.001) {
      paidRatio = Math.max(0, Math.min(1, fee / net));
    }
    const odRate = practiceBucketOverdueRate(overdue, priced);
    if (odRate == null) return null;
    const collHealth = 1 - odRate;
    const closeDays = Number(row && row.avgCloseDays);
    let speed = 0.5;
    if (Number.isFinite(closeDays) && closeDays > 0 && norms) {
      speed = 1 - (closeDays - norms.closeMin) / norms.closeSpan;
      speed = Math.max(0, Math.min(1, speed));
    }
    const raw = 0.6 * paidRatio + 0.32 * collHealth + 0.08 * speed;
    return Math.round(raw * 1000) / 10;
  }

  function practiceBucketRankBy(rows, valueFn, higherFirst) {
    const list = rows
      .map(r => ({ area: r.area, v: Number(valueFn(r)) }))
      .filter(x => x.area && Number.isFinite(x.v));
    list.sort((a, b) => (higherFirst ? b.v - a.v : a.v - b.v));
    const rankByArea = new Map();
    let rank = 0;
    let prev = null;
    list.forEach((item, idx) => {
      if (prev === null || item.v !== prev) rank = idx + 1;
      rankByArea.set(item.area, rank);
      prev = item.v;
    });
    return rankByArea;
  }

  function practiceBucketPriorityCell(priorityRank) {
    if (priorityRank == null) return "—";
    const tip = "Priority # ranks each rollup bucket and Other Criminal charge row by a collection score: 60% fee realization, 32% low % Overdue on priced cases, 8% faster Avg Close Days. When trust paid net exceeds listed fee, realization uses listed fee ÷ trust paid net.";
    return `<span class="kpi-practice-priority-wrap" title="${escapeHtml(tip)}"><span class="kpi-practice-priority-rank">#${priorityRank}</span></span>`;
  }

  function practiceBucketOverdueArDollars(row) {
    const n = Number(row && row.overdueAr);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function practiceBucketAvgCloseDaysCell(row) {
    const days = Number(row && row.avgCloseDays);
    const n = Number(row && row.closeDaysN);
    if (!(days > 0)) return "—";
    const label = `${Math.round(days).toLocaleString("en-US")}d`;
    if (n > 0) {
      return `<span title="Average Open Date to Closed Date on ${n.toLocaleString("en-US")} priced flat-fee closed cases in this bucket.">${escapeHtml(label)}</span>`;
    }
    return escapeHtml(label);
  }

  function practiceBucketWeightedAvgCloseDays(rows) {
    let sum = 0;
    let n = 0;
    (rows || []).forEach(r => {
      const d = Number(r.avgCloseDays);
      const c = Number(r.closeDaysN);
      if (d > 0 && c > 0) {
        sum += d * c;
        n += c;
      }
    });
    return n > 0 ? Math.round(sum / n) : null;
  }

  const OVERDUE_AR_HEAT_PALE = "#fde2e5";

  function practiceBucketOverdueArHeatScaleHtml() {
    return `<span class="kpi-fee-pct-scale kpi-overdue-ar-scale" aria-hidden="true" title="Low overdue dollars pale red to high overdue deep red"></span>`;
  }

  function practiceBucketTableMoneyHtml(n) {
    const amt = Number(n);
    if (!Number.isFinite(amt)) return "—";
    const rounded = Math.round(amt);
    const display = fmtMoneyChartAbbrev(rounded);
    const full = fmtMoney(rounded);
    if (display === full) return escapeHtml(display);
    return `<span${lsChartMoneyTitleAttr(rounded)}>${escapeHtml(display)}</span>`;
  }

  function practiceBucketOverdueArHeatColor(amount, maxAmt) {
    const max = Number(maxAmt) || 0;
    const amt = Number(amount) || 0;
    if (!(amt > 0)) return OVERDUE_AR_HEAT_PALE;
    if (!(max > 0)) return PROGRESS_GAUGE.red;
    const t = Math.max(0, Math.min(1, amt / max));
    if (t <= 0.5) {
      return lerpHeatHex(OVERDUE_AR_HEAT_PALE, "#f5a8b8", t / 0.5);
    }
    return lerpHeatHex("#f5a8b8", PROGRESS_GAUGE.red, (t - 0.5) / 0.5);
  }

  function practiceBucketOverdueArMoneyCell(amount, maxAmt) {
    const n = Number(amount) || 0;
    const text = fmtMoneyChartAbbrev(n);
    const full = fmtMoney(n);
    if (!(n > 0)) return text;
    const bg = practiceBucketOverdueArHeatColor(n, maxAmt);
    const t = Number(maxAmt) > 0 ? n / Number(maxAmt) : 0;
    const mixPct = Math.round(28 + t * 58);
    const style = `color:#111;background:color-mix(in srgb, ${bg} ${mixPct}%, var(--gg-paper, #fffcf7))`;
    const titleAttr = text !== full ? ` title="${escapeHtml(full)}"` : "";
    return `<span class="kpi-fee-pct-heat kpi-overdue-ar-heat" style="${style}"${titleAttr}>${escapeHtml(text)}</span>`;
  }

  function halfMoonGauge(pct, gradId, options) {
    const opts = options || {};
    const clamped = Math.max(0, Math.min(1, pct));
    const celebrate = !!(opts.celebrate || clamped >= 1);
    const cx = 94;
    const cy = 88;
    const r = 58;
    const strokeW = 12;
    const left = halfMoonPoint(cx, cy, r, 0);
    const right = halfMoonPoint(cx, cy, r, 1);
    const rimGradId = `${gradId}-rim`;
    const successStops = `<stop offset="0%" stop-color="${SUCCESS_GAUGE.pale}"/><stop offset="40%" stop-color="${SUCCESS_GAUGE.mid}"/><stop offset="100%" stop-color="${SUCCESS_GAUGE.dark}"/>`;
    let progressStops = `<stop offset="0%" stop-color="${PROGRESS_GAUGE.red}"/><stop offset="45%" stop-color="${PROGRESS_GAUGE.mid}"/><stop offset="100%" stop-color="${PROGRESS_GAUGE.green}"/>`;
    if (opts.warmUntilPct != null && opts.scaleEndPct != null) {
      const warmUntil = Number(opts.warmUntilPct);
      const scaleEnd = Number(opts.scaleEndPct);
      if (Number.isFinite(warmUntil) && Number.isFinite(scaleEnd) && scaleEnd > 0 && warmUntil > 0) {
        const greenAt = Math.min(99.5, (warmUntil / scaleEnd) * 100);
        const midAt = Math.max(8, greenAt * 0.5);
        progressStops = `<stop offset="0%" stop-color="${PROGRESS_GAUGE.red}"/><stop offset="${midAt.toFixed(1)}%" stop-color="${PROGRESS_GAUGE.mid}"/><stop offset="${greenAt.toFixed(1)}%" stop-color="${PROGRESS_GAUGE.mid}"/><stop offset="100%" stop-color="${PROGRESS_GAUGE.green}"/>`;
      }
    }
    const fillAmt = celebrate && opts.goalMark == null ? 1 : clamped;
    const arcLen = Math.PI * r;
    const dashLen = Math.max(0, Math.min(arcLen, fillAmt * arcLen));
    const endLabel = opts.endLabel != null ? opts.endLabel : "";
    const valueLabel = opts.valueLabel != null ? String(opts.valueLabel) : "";
    const centerClass = opts.centerClass ? `kpi-gauge-center ${opts.centerClass}` : "kpi-gauge-center";
    const aria = celebrate ? "Target reached" : "Progress rim gauge";
    const track = "var(--gg-cream-panel)";
    const arcD = `M ${left.x} ${left.y} A ${r} ${r} 0 0 1 ${right.x} ${right.y}`;
    const shadowPct = opts.shadowPct == null ? null : Math.max(0, Math.min(1, Number(opts.shadowPct)));
    const shadowDash = shadowPct != null && Number.isFinite(shadowPct)
      ? Math.max(0, Math.min(arcLen, shadowPct * arcLen))
      : null;
    const shadowSvg = shadowDash != null && shadowDash > 0
      ? `<path class="kpi-gauge-shadow" d="${arcD}" fill="none" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="${shadowDash.toFixed(2)} ${(arcLen + 1).toFixed(2)}"/>`
      : "";
    /* In-progress arcs use red→caution→positive gradient. Solid green only on celebrate / target hit. */
    function gaugeTickLine(t) {
      const p = Math.max(0, Math.min(1, Number(t)));
      const inner = halfMoonPoint(cx, cy, r - strokeW / 2 - 2, p);
      const outer = halfMoonPoint(cx, cy, r + strokeW / 2 + 6, p);
      return `<line x1="${inner.x.toFixed(1)}" y1="${inner.y.toFixed(1)}" x2="${outer.x.toFixed(1)}" y2="${outer.y.toFixed(1)}" class="kpi-gauge-goal-mark"/>`;
    }
    let goalSvg = "";
    if (opts.goalMark != null && Number.isFinite(Number(opts.goalMark))) {
      const g = Math.max(0, Math.min(1, Number(opts.goalMark)));
      goalSvg = gaugeTickLine(g);
      /* Label the goal tick when it is not sitting on the end scale mark. */
      const goalLabel = opts.goalLabel != null ? String(opts.goalLabel).trim() : "";
      const atEnd = g >= 0.97 || g <= 0.03;
      const sameAsEnd = goalLabel !== "" && endLabel !== "" && goalLabel === String(endLabel);
      if (goalLabel && !atEnd && !sameAsEnd) {
        const labelR = r + strokeW / 2 + (g >= 0.7 ? 20 : 18);
        const labelPt = halfMoonPoint(cx, cy, labelR, g);
        let anchor = "middle";
        if (g < 0.38) anchor = "end";
        else if (g > 0.72) anchor = "end";
        else if (g > 0.62) anchor = "start";
        const dy = g >= 0.72 ? 5 : 0;
        goalSvg += `<text x="${labelPt.x.toFixed(1)}" y="${(labelPt.y + dy).toFixed(1)}" class="kpi-gauge-goal-label" text-anchor="${anchor}" dominant-baseline="middle">${escapeHtml(goalLabel)}</text>`;
      }
    }
    /* Optional end-of-scale tick · same stroke as goal mark · sits on the stretch end. */
    if (opts.endMark) {
      goalSvg += gaugeTickLine(1);
    }

    return `<svg class="kpi-gauge-svg kpi-half-moon-gauge${celebrate ? " kpi-gauge-celebrate" : ""}" viewBox="0 0 188 136" role="img" aria-label="${aria}">
      <defs><linearGradient id="${rimGradId}" x1="0%" y1="0%" x2="100%" y2="0%">${celebrate ? successStops : progressStops}</linearGradient></defs>
      <path d="${arcD}" fill="none" stroke="${track}" stroke-width="${strokeW}" stroke-linecap="round"/>
      ${shadowSvg}
      <path class="kpi-gauge-progress" d="${arcD}" fill="none" stroke="url(#${rimGradId})" stroke-width="${strokeW}" stroke-linecap="round"
        stroke-dasharray="${dashLen.toFixed(2)} ${(arcLen + 1).toFixed(2)}"/>
      ${goalSvg}
      <text x="28" y="126" class="kpi-gauge-tick">0</text>
      ${endLabel !== "" ? `<text x="156" y="128" class="kpi-gauge-tick kpi-gauge-tick-end" text-anchor="end">${endLabel}</text>` : ""}
      ${valueLabel !== "" ? `<text x="${cx}" y="${cy - 4}" class="${centerClass}" text-anchor="middle">${escapeHtml(valueLabel)}</text>` : ""}
    </svg>`;
  }

  function autoCaseColumns(g) {
    if (g.autoColumns && g.autoColumns.length) {
      return g.autoColumns;
    }
    return [
      { label: g.label || "DUI/DWAI", current: Number(g.current) || 0 }
    ];
  }

  function autoCaseTotal(g) {
    return autoCaseColumns(g).reduce((sum, col) => sum + (Number(col.current) || 0), 0);
  }

  /** Team Goal Auto Cases thermostat and pace row · DUI/DWAI column only, not Traffic. */
  function autoCaseThermostatCount(g) {
    return autoCaseColumns(g)
      .filter(col => !/^traffic$/i.test(String(col.label || "").trim()))
      .reduce((sum, col) => sum + (Number(col.current) || 0), 0);
  }

  /** Mean contracted fee for DUI / DWAI / Traffic from #29 feeByPractice · fallback only. */
  function autoCaseMeanFee() {
    const row = (DATA.feeByPractice || []).find(r => /DUI|DWAI|Traffic/i.test(String(r.name || "")));
    const mean = row && row.mean != null ? Number(row.mean) : NaN;
    return Number.isFinite(mean) && mean > 0 ? mean : 3600;
  }

  /**
   * Est. auto revenue from dui-goal-data cross-ref pack when present.
   * Else count × #29 DUI/Traffic mean.
   */
  function autoCategoryQuotedFee(g, kind) {
    const key = kind === "traffic" ? "feeTraffic" : "feeDui";
    const direct = g && g[key] != null ? Number(g[key]) : NaN;
    if (Number.isFinite(direct) && direct > 0) return direct;
    const pack = g && g.estRevenue;
    if (!pack) return null;
    const ytd = kind === "traffic" ? pack.trafficYtd : pack.duiYtd;
    const n = Number(ytd);
    return Number.isFinite(n) && n > 0 ? n : null;
  }

  function autoCategoryEstCollected(g, kind) {
    return estimateCollectibleFromListedFee(autoCategoryQuotedFee(g, kind));
  }

  function autoCategoryEstCollectedTrackRow(g, kind, label, rowLabel) {
    const est = autoCategoryEstCollected(g, kind);
    if (est == null) return null;
    const quoted = autoCategoryQuotedFee(g, kind);
    const pct = firmCollectionRatePctForEstimates();
    const asOf = g.feeAsOf || g.trustAsOf || g.updatedAt || "";
    const note = g.feeNote ? ` ${g.feeNote}` : "";
    const title = `${fmtMoney(quoted)} quoted fee on the 2026 ${label} cohort through ${asOf}. Est. collected is quoted fee times ${pct}% firm collection rate.${note}`;
    const head = rowLabel != null && String(rowLabel).trim() ? String(rowLabel).trim() : `${label} est. collected`;
    return [head, `<span title="${escapeHtml(title)}">${fmtMoney(est)}</span>`, "actual"];
  }

  function autoTrafficCaseCountTrackRow(g) {
    const col = autoCaseColumns(g).find(c => /^traffic$/i.test(String(c.label || "").trim()));
    const n = col != null ? Number(col.current) : NaN;
    if (!Number.isFinite(n)) return null;
    const src = (g && g.sourceFile) || "Contact export";
    const title = `Traffic-only auto stack in ${Number(g && g.year) || 2026}. Literal (Traffic) tag with no DUI/DWAI matter. Source ${src}.`;
    return [
      "Traffic Case Count",
      `<span title="${escapeHtml(title)}">${String(Math.round(n))}</span>`,
      "actual"
    ];
  }

  function emergencyAutoCampaignTrackRow(g) {
    const n = g && g.emergencyAutoCount != null ? Number(g.emergencyAutoCount) : NaN;
    if (!Number.isFinite(n)) return null;
    const since = (g && g.emergencyCampaignStart) || "2026-12-15";
    const title = `Auto Client creates on or after ${since} · Emergency Yelp campaign window. Contact_12-22-2026.csv.`;
    return [
      "Emergency Cmpg",
      `<span title="${escapeHtml(title)}">${String(Math.round(n))}</span>`,
      "actual"
    ];
  }

  function autoCaseEstRevenuePack(g) {
    const pack = (g && g.estRevenue) || (window.DUI_GOAL_DATA && window.DUI_GOAL_DATA.estRevenue) || null;
    if (pack && pack.ytd != null && pack.goal != null) {
      return {
        ytd: Math.round(Number(pack.ytd)),
        goal: Math.round(Number(pack.goal)),
        title: pack.note
          || `Cross-ref ${pack.matchedN || "—"}/${pack.totalN || "—"} case fees + median fill · DUI $${Number(pack.duiMedian || 0).toLocaleString("en-US")} · Traffic $${Number(pack.trafficMedian || 0).toLocaleString("en-US")}`
      };
    }
    const total = autoCaseTotal(g);
    const target = Number(g && g.target) || 50;
    const fee = autoCaseMeanFee();
    return {
      ytd: Math.round(total * fee),
      goal: Math.round(target * fee),
      title: `Est. contracted revenue · DUI + Traffic × $${fee.toLocaleString("en-US")} mean fee`
    };
  }

  /** Revenue Goal half-circle only. Not CHANNEL_COLORS. Kate 12/05/2026: no LSA blue or lead-source green. */
  const REVENUE_COLLECTED_MIX_COLORS = {
    Current: "#6b21a8",
    New: "#15803d",
    Collections: "#6b21a8",
    Collected: "#6b21a8"
  };
  /** Light tank · half-goal not yet met or dollars above half-goal. Kate 12/22/2026: #ddd0eb @ 60% lighter */
  const REVENUE_MIX_HALF_BG = { Current: "#f1ecff", New: "#dcfce7" };

  /** Label near the fill meniscus so the printed % matches the visible waterline */
  function revenueMixDualLabelY(rawPct, cy, r) {
    const raw = Math.max(0, Number(rawPct) || 0);
    const top = cy - r;
    const bottom = cy + r;
    const diam = 2 * r;
    const minY = top + 16;
    const maxY = bottom - 10;
    if (raw >= 100) {
      const over = Math.min(100, raw - 100);
      const hOver = (diam * over) / 100;
      return Math.max(minY, top + Math.max(hOver * 0.55, 16));
    }
    const fillPct = Math.min(100, raw);
    const waterY = bottom - (diam * fillPct) / 100;
    const headroom = (diam * (100 - fillPct)) / 100;
    if (headroom >= 22) return Math.max(minY, Math.min(maxY, waterY - 7));
    return Math.max(minY, Math.min(maxY, waterY + Math.min(headroom * 0.42, 14)));
  }

  function revenueMixDualLabelClass() {
    return "kpi-revenue-mix-dual-label";
  }

  function cashMonthCurrentNewTrackRows(monthKey) {
    const split = cashMonthRevenueSplit(monthKey);
    if (!split) {
      return [
        ["Current", "—", "actual", "kpi-revenue-track-current"],
        ["New", "—", "actual", "kpi-revenue-track-new"]
      ];
    }
    return [
      ["Current", formatActualPart(fmtMoney(split.collections)), "actual", "kpi-revenue-track-current"],
      ["New", formatActualPart(fmtMoney(split.newClients)), "actual", "kpi-revenue-track-new"]
    ];
  }

  /** Above half-goal uses same light tank as empty headroom, not a darker overflow */
  const REVENUE_MIX_OVERFLOW_FILL = { Current: "#f1ecff", New: "#dcfce7" };

  function revenueMixHalfTankSvg(side, fillPct, overflowPct, cx, cy, r, clipId, bg, fill, overflowFill, tip, halfGoalMoney) {
    const pct = Math.max(0, Math.min(100, Number(fillPct) || 0));
    const over = Math.max(0, Math.min(100, Number(overflowPct) || 0));
    const top = cy - r;
    const waterY = cy + r - (2 * r * pct) / 100;
    const x0 = side === "left" ? cx - r : cx;
    const hFill = Math.max(0, cy + r - waterY);
    const hOverTop = (2 * r * over) / 100;
    const goalY = top + hOverTop;
    const goalLine =
      over > 0
        ? `<line x1="${x0}" y1="${goalY}" x2="${x0 + r}" y2="${goalY}" stroke="var(--gg-royal-deep,#2d1454)" stroke-width="1" stroke-opacity="0.4"/>`
        : "";
    return `<g clip-path="url(#${clipId})">
      <rect x="${x0}" y="${top}" width="${r}" height="${2 * r}" fill="${bg}"/>
      ${pct > 0 ? `<rect x="${x0}" y="${waterY}" width="${r}" height="${hFill}" fill="${fill}"><title>${escapeHtml(tip)} · Half-goal met to here</title></rect>` : ""}
      ${over > 0 ? `<rect x="${x0}" y="${top}" width="${r}" height="${hOverTop}" fill="${overflowFill}" class="kpi-revenue-mix-overflow-fill"><title>${escapeHtml(tip)} · Above ${fmtMoney(Math.round(halfGoalMoney))} half-goal</title></rect>` : ""}
      ${goalLine}
    </g>`;
  }

  /** Team Revenue Goal plot: each half = half of revenueGaugeGoal dial. Fill and label = bucket $ ÷ half goal, not mix % of MTD total. */
  function cashCollectedMixPieChart(m) {
    const credit = Number(m && m.credit) || 0;
    const split = cashMonthRevenueSplit(m && m.monthKey);
    const total = split ? split.total : credit;
    if (!(total > 0)) return `<span class="kpi-stat-val">${escapeHtml(fmtMoney(0))}</span>`;
    const collShare = split ? split.collectionsPct : 100;
    const newShare = split ? split.newPct : 0;
    const collAmt = split ? split.collections : credit;
    const newAmt = split ? split.newClients : 0;
    const halfGoal = Math.max(1, Math.round(revenueGaugeGoals(m && m.monthKey).goal / 2));
    const collRaw = (collAmt / halfGoal) * 100;
    const newRaw = (newAmt / halfGoal) * 100;
    const collFillDraw = Math.min(100, collRaw);
    const newFillDraw = Math.min(100, newRaw);
    const collOverDraw = Math.max(0, Math.min(100, collRaw - 100));
    const newOverDraw = Math.max(0, Math.min(100, newRaw - 100));
    const collLabel = Math.round(collRaw);
    const newLabel = Math.round(newRaw);
    const labelPad = 28;
    const chartInner = 200;
    const w = chartInner + labelPad * 2;
    const h = 200;
    const cx = labelPad + chartInner / 2;
    const cy = h / 2;
    const r = 78;
    const labelGap = 6;
    const clipL = "kpi-rev-mix-clip-left";
    const clipR = "kpi-rev-mix-clip-right";
    const leftHalf = `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} L ${cx} ${cy - r} Z`;
    const rightHalf = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} L ${cx} ${cy - r} Z`;
    const collTip = `Current clients: ${fmtMoney(collAmt)} · ${collLabel}% of ${fmtMoney(halfGoal)} half-goal · ${collShare}% of month mix`;
    const newTip = `New clients: ${fmtMoney(newAmt)} · ${newLabel}% of ${fmtMoney(halfGoal)} half-goal · ${newShare}% of month mix`;
    const splitNote = split ? "" : " Month split pending ledger tags.";
    return `<div class="kpi-revenue-mix-pie-wrap">
      <svg class="kpi-chart-svg kpi-revenue-collected-mix-chart kpi-revenue-mix-dual-gauge" viewBox="0 0 ${w} ${h}" role="img" aria-label="Trust Credits ${fmtMoney(total)} · Current ${collLabel}% of ${fmtMoney(halfGoal)} · New ${newLabel}% of ${fmtMoney(halfGoal)}${splitNote}">
        <defs>
          <clipPath id="${clipL}"><path d="${leftHalf}"/></clipPath>
          <clipPath id="${clipR}"><path d="${rightHalf}"/></clipPath>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--gg-royal-deep,#2d1454)" stroke-width="2"/>
        <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="var(--gg-royal-deep,#2d1454)" stroke-width="1.5"/>
        ${revenueMixHalfTankSvg("left", collFillDraw, collOverDraw, cx, cy, r, clipL, REVENUE_MIX_HALF_BG.Current, REVENUE_COLLECTED_MIX_COLORS.Current, REVENUE_MIX_OVERFLOW_FILL.Current, collTip, halfGoal)}
        ${revenueMixHalfTankSvg("right", newFillDraw, newOverDraw, cx, cy, r, clipR, REVENUE_MIX_HALF_BG.New, REVENUE_COLLECTED_MIX_COLORS.New, REVENUE_MIX_OVERFLOW_FILL.New, newTip, halfGoal)}
        <text x="${cx - r - labelGap}" y="${cy}" text-anchor="end" dominant-baseline="middle" class="${revenueMixDualLabelClass()} kpi-revenue-mix-dual-label-out">${collLabel}%</text>
        <text x="${cx + r + labelGap}" y="${cy}" text-anchor="start" dominant-baseline="middle" class="${revenueMixDualLabelClass()} kpi-revenue-mix-dual-label-out">${newLabel}%</text>
      </svg>
    </div>`;
  }

  function duiGoalTargetBarChart() {
    const g = DATA.duiGoal;
    const columns = autoCaseColumns(g);
    const total = autoCaseTotal(g);
    const target = Number(g.target) || 50;
    const colMax = columns.reduce((m, col) => Math.max(m, Number(col.current) || 0), 0);
    /* Scale to the goal so bars and the 50 line fill the tile height. */
    const maxVal = Math.max(target, colMax, 1);
    const w = 320;
    const h = 228;
    const pad = { l: 36, r: 10, t: 18, b: 44 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const baselineY = pad.t + plotH;
    const catY = baselineY + 30;
    const targetY = baselineY - (plotH * target) / maxVal;
    const n = Math.max(columns.length, 1);
    const slot = plotW / n;
    const barW = Math.min(88, slot * 0.72);

    const bars = columns.map((col, i) => {
      const count = Number(col.current) || 0;
      const hh = Math.max(count ? 8 : 0, (plotH * count) / maxVal);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = baselineY - hh;
      const fill = AUTO_CHARGE_COLORS[col.label] || "#3a1a6e";
      const labelY = barLabelY(y, pad.t, 8);
      return `<g class="kpi-target-bar-group">
        <rect x="${x}" y="${y}" width="${barW}" height="${hh}" rx="4" fill="${fill}">
          <title>${escapeHtml(col.label)}: ${count}</title>
        </rect>
        <text x="${x + barW / 2}" y="${labelY}" text-anchor="middle" class="kpi-target-bar-val">${count}</text>
        <text x="${x + barW / 2}" y="${catY}" text-anchor="middle" class="kpi-target-bar-cat kpi-auto-charge-cat">${escapeHtml(col.label)}</text>
      </g>`;
    }).join("");

    return `<svg class="kpi-chart-svg kpi-target-bar-chart kpi-target-bar-chart-compact kpi-target-bar-chart-goal" viewBox="0 0 ${w} ${h}" role="img" aria-label="Auto cases by type ${total} vs goal ${target}">
      <line x1="${pad.l}" y1="${baselineY}" x2="${w - pad.r}" y2="${baselineY}" class="kpi-target-baseline"/>
      <line x1="${pad.l}" y1="${targetY}" x2="${w - pad.r}" y2="${targetY}" class="kpi-target-line"/>
      <text x="${pad.l - 5}" y="${targetY + 5}" text-anchor="end" class="kpi-target-label">${target}</text>
      ${bars}
    </svg>`;
  }

  /** Key Metrics Auto Cases · fundraiser-style thermometer toward annual DUI/DWAI goal. */
  function duiGoalThermostatChart() {
    const g = DATA.duiGoal;
    const total = Math.max(0, Math.round(autoCaseThermostatCount(g)));
    const target = Math.max(1, Number(g.target) || 50);
    const hit = total >= target;
    const ratio = Math.min(1, total / target);
    const w = 102;
    const h = 196;
    const cx = 40;
    const stemW = 26;
    const stemX = cx - stemW / 2;
    const innerW = 14;
    const innerX = cx - innerW / 2;
    const stemTop = 14;
    const bulbR = 20;
    const bulbCy = h - bulbR - 6;
    const stemH = bulbCy - bulbR + 6 - stemTop;
    const stemBottom = stemTop + stemH;
    const mercuryTop = stemTop + 3;
    const mercuryBottom = bulbCy + bulbR - 4;
    const mercuryH = mercuryBottom - mercuryTop;
    const fillH = ratio > 0 ? mercuryH * ratio : 0;
    const fillY = mercuryBottom - fillH;
    const fillColor = hit ? "#1a7a52" : "#e53935";
    const shellRx = stemW / 2;
    const innerRx = innerW / 2;
    const tickX0 = stemX + stemW + 3;
    const tickX1 = stemX + stemW + 11;
    const tickLabelX = stemX + stemW + 14;
    let tickMarks = "";
    let tickLabels = "";
    const tickStep = 10;
    const tickCount = Math.max(1, Math.round(target / tickStep));
    for (let i = 1; i <= tickCount; i++) {
      const y = mercuryBottom - (mercuryH * i) / tickCount;
      tickMarks += `<line x1="${tickX0}" y1="${y}" x2="${tickX1}" y2="${y}" class="kpi-auto-thermo-tick"/>`;
      const val = i * tickStep;
      tickLabels += `<text x="${tickLabelX}" y="${y + 4}" class="kpi-auto-thermo-tick-label">${val}</text>`;
    }
    const goalY = mercuryTop;
    return `<svg class="kpi-chart-svg kpi-auto-thermostat-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="DUI and DWAI cases ${total} of ${target} annual goal, ${Math.round(ratio * 100)} percent fill">
      <defs>
        <clipPath id="kpi-auto-thermo-clip-v4">
          <rect x="${innerX}" y="${mercuryTop}" width="${innerW}" height="${stemBottom - mercuryTop + 2}" rx="${innerRx}"/>
          <circle cx="${cx}" cy="${bulbCy}" r="${bulbR - 3.5}"/>
        </clipPath>
        <linearGradient id="kpi-auto-thermo-fill-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${hit ? "#27ae68" : "#ef5350"}"/>
          <stop offset="100%" stop-color="${fillColor}"/>
        </linearGradient>
      </defs>
      <rect x="${stemX}" y="${stemTop}" width="${stemW}" height="${stemH}" rx="${shellRx}" class="kpi-auto-thermo-shell"/>
      <circle cx="${cx}" cy="${bulbCy}" r="${bulbR}" class="kpi-auto-thermo-shell"/>
      <ellipse cx="${cx - 7}" cy="${bulbCy + 5}" rx="5" ry="3.5" class="kpi-auto-thermo-shine"/>
      ${fillH > 0 ? `<rect x="${innerX}" y="${fillY}" width="${innerW}" height="${fillH}" class="kpi-auto-thermo-fill" fill="url(#kpi-auto-thermo-fill-grad)" clip-path="url(#kpi-auto-thermo-clip-v4)"/>` : ""}
      ${tickMarks}
      ${tickLabels}
      <line x1="${tickX0}" y1="${goalY}" x2="${tickX1 + 2}" y2="${goalY}" class="kpi-auto-thermo-tick kpi-auto-thermo-tick-goal"/>
      <text x="${tickLabelX}" y="${goalY + 3.5}" class="kpi-auto-thermo-tick-label kpi-auto-thermo-tick-label-goal">${target}</text>
      <text x="${tickLabelX}" y="${mercuryBottom + 4}" class="kpi-auto-thermo-tick-label">0</text>
    </svg>`;
  }

  /** Compare YTD auto total against the straight-line target for elapsed time. */
  function duiScheduleStatus(g, totalSigned) {
    const year = Number(g.year) || new Date().getFullYear();
    const now = new Date();
    const start = new Date(year, 0, 1);
    const end = new Date(year + 1, 0, 1);
    let frac = (now - start) / (end - start);
    frac = Math.max(0, Math.min(1, frac));
    const signed = totalSigned != null ? Number(totalSigned) : Number(g.current) || 0;
    const expected = (Number(g.target) || 0) * frac;
    const delta = signed - expected;
    const expectedRounded = Math.round(expected);
    const gap = Math.round(Math.abs(delta));
    if (delta >= 0) {
      return {
        cls: "kpi-mom-up",
        arrow: "↑",
        label: `Ahead ${gap}`,
        detail: `${Math.round(frac * 100)}% of year elapsed. on straight-line pace you'd have ~${expectedRounded} auto cases by now.`
      };
    }
    return {
      cls: "kpi-mom-down",
      arrow: "↓",
      label: `Behind ${gap}`,
      detail: `${Math.round(frac * 100)}% of year elapsed. straight-line pace is ~${expectedRounded} auto cases by now.`
    };
  }

  /**
   * Monthly cases needed Aug–Dec to hit the annual auto goal from current YTD.
   * Front-loads the remainder so early months carry the extra case.
   */
  function monthlyNeedToAnnualGoal(signed, target, fromMonthIndex) {
    const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const start = Math.max(0, Math.min(11, fromMonthIndex | 0));
    const monthsLeft = 12 - start;
    const remaining = Math.max(0, (Number(target) || 0) - (Number(signed) || 0));
    if (!monthsLeft) return [];
    const base = Math.floor(remaining / monthsLeft);
    const extra = remaining % monthsLeft;
    let running = Number(signed) || 0;
    return monthLabels.slice(start).map((label, i) => {
      const need = base + (i < extra ? 1 : 0);
      running += need;
      return {
        label,
        need,
        ytdAfter: running,
        title: `Need ${need} auto case${need === 1 ? "" : "s"} in ${label} · YTD would be ${running} of ${target}`
      };
    });
  }

  function cashLedgerAsOf() {
    return String((DATA.cashCollectedTotals && DATA.cashCollectedTotals.asOf) || "");
  }

  /** Revenue Team Goal dial and Pace row · Jan–Nov $100k / $120k stretch · Dec $130k / $156k stretch. Charts and commission still use cashGoalMonthly. */
  function revenueGaugeGoals(monthKeyOptional) {
    const totals = DATA.cashCollectedTotals || {};
    const meta = tileMonthMeta();
    const mk = String(monthKeyOptional != null ? monthKeyOptional : meta.key || "").replace(/\*$/, "");
    if (mk === "Dec") {
      const decGoal = Number(totals.revenueGaugeGoalDecember);
      const decStretch = Number(totals.revenueGaugeStretchDecember);
      return {
        goal: Number.isFinite(decGoal) && decGoal > 0 ? decGoal : 130000,
        stretch: Number.isFinite(decStretch) && decStretch > 0 ? decStretch : 156000
      };
    }
    const goal = Number(totals.revenueGaugeGoal);
    const stretch = Number(totals.revenueGaugeStretch);
    return {
      goal: Number.isFinite(goal) && goal > 0 ? goal : 100000,
      stretch: Number.isFinite(stretch) && stretch > 0 ? stretch : 120000
    };
  }

  /** Team Revenue Goal Pace row uses month-specific revenueGaugeGoal, not cashGoalMonthly. */
  function revenueDialPaceGoal(monthKeyOptional) {
    return revenueGaugeGoals(monthKeyOptional).goal;
  }

  /** Kate 10/02/2026: cash tile green when a credit value is on the dial. Red only for. */
  function cashLedgerIsCurrent() {
    const m = cashMonthPaceModel();
    return !!(m && tileValuePresent(String(m.credit)));
  }

  function cashMonthPaceModel(paceGoalOverride) {
    const totals = DATA.cashCollectedTotals || {};
    const target =
      Number(paceGoalOverride) > 0 ? Number(paceGoalOverride) : cashGoalMonthly();
    const rows = DATA.cashCollected2026Ytd || [];
    const meta = tileMonthMeta();
    const row = rows.find(r => String(r.month || "").replace(/\*$/, "") === meta.key)
      || rows.find(r => /\*/.test(String(r.month || "")))
      || rows[rows.length - 1];
    if (!row) return null;
    const credit = Number(row.credit) || 0;
    const isPartial = /\*/.test(String(row.month || ""));
    const daysInMonth = daysInCalendarMonth(meta.key);
    const daysElapsed = isPartial
      ? (Number(row.daysElapsed) || Number(totals.partialDaysElapsed) || 1)
      : daysInMonth;
    const monthKeyEarly = meta.key || String(row.month || "").replace(/\*$/, "");
    const paceDaysInMonth = monthRevenuePaceDaysInMonth(daysInMonth, monthKeyEarly);
    const paceDaysElapsed = monthRevenuePaceElapsed(daysElapsed, monthKeyEarly);
    const expectedToDate = target * (paceDaysElapsed / paceDaysInMonth);
    const projected = isPartial
      ? monthRevenuePaceProjected(credit, daysElapsed, daysInMonth, monthKeyEarly)
      : credit;
    const deltaToDate = Math.round(credit - expectedToDate);
    const gap = Math.abs(deltaToDate);
    const onPace = credit >= expectedToDate;
    const monthKey = meta.key || String(row.month || "").replace(/\*$/, "");
    const monthLabel = meta.short || (monthKey === "Aug" ? "August" : monthKey === "Jul" ? "July" : monthKey === "Jun" ? "June" : monthKey);
    const pacePct = Math.round((projected / target) * 100);
    return {
      credit,
      projected,
      target,
      expectedToDate: Math.round(expectedToDate),
      daysElapsed,
      daysInMonth,
      paceDaysElapsed,
      paceDaysInMonth,
      isPartial,
      onPace,
      deltaToDate,
      gap,
      monthKey,
      monthLabel,
      monthDisplay: isPartial ? `${monthLabel}*` : monthLabel,
      pacePct,
      asOf: totals.asOf || cashLedgerAsOf() || "2026-08-24",
      cls: onPace ? "kpi-mom-up" : "kpi-mom-down",
      arrow: onPace ? "↑" : "↓",
      label: onPace ? `Ahead ${fmtMoney(gap)}` : `Behind ${fmtMoney(gap)}`,
      detail: isPartial
        ? `Through day ${daysElapsed} of ${daysInMonth}: expected ${fmtMoney(expectedToDate)} for an ${fmtMoney(target)} month · revenue ${fmtMoney(credit)} · projected ${fmtMoney(projected)}.${monthRevenuePaceHolidayNote(monthKey)}`
        : `${monthLabel} full month vs ${fmtMoney(target)} target · revenue ${fmtMoney(credit)} · projected ${fmtMoney(projected)}.${monthRevenuePaceHolidayNote(monthKey)}`
    };
  }

  /**
   * W1–W4 running Trust Credit total for the Revenue tile.
   * Completed weeks = cumulative ledger actuals through that week, grayed in the UI.
   * Live week = projected running total if MTD pace continues through that week’s last day
   *   (current collected stays on the dial only).
   * Future weeks = projected running total if MTD daily Credit pace continues through that week’s last day.
   */
  function cashWeekCollectionEstimates(m) {
    if (!m) return [];
    const daysInMonth = Math.max(1, Number(m.daysInMonth) || 30);
    const day = m.isPartial
      ? Math.max(1, Number(m.daysElapsed) || 1)
      : daysInMonth;
    const paceElapsed = m.paceDaysElapsed != null ? m.paceDaysElapsed : day;
    const paceMonthLen = m.paceDaysInMonth != null ? m.paceDaysInMonth : daysInMonth;
    const pace = (Number(m.credit) || 0) / Math.max(paceElapsed, 1);
    const actuals = (DATA.cashCreditsByWeek && DATA.cashCreditsByWeek[m.monthKey]) || {};
    const weeks = [
      { id: "W1", start: 1, end: 7 },
      { id: "W2", start: 8, end: 14 },
      { id: "W3", start: 15, end: 21 },
      { id: "W4", start: 22, end: daysInMonth }
    ];
    let runActual = 0;
    return weeks
      .filter(w => w.start <= daysInMonth)
      .map(w => {
        const end = Math.min(w.end, daysInMonth);
        const weekActual = Math.round(Number(actuals[w.id]) || 0);
        const paceEnd = m.monthKey
          ? monthRevenuePaceElapsed(end, m.monthKey)
          : end;
        const eowProj = Math.round(pace * Math.min(paceEnd, paceMonthLen));
        if (day >= end) {
          runActual += weekActual;
          return {
            id: w.id,
            start: w.start,
            end,
            kind: "done",
            weekActual,
            running: runActual,
            eowProj: null
          };
        }
        if (day >= w.start) {
          runActual += weekActual;
          return {
            id: w.id,
            start: w.start,
            end,
            kind: "live",
            weekActual,
            running: runActual,
            eowProj
          };
        }
        return {
          id: w.id,
          start: w.start,
          end,
          kind: "proj",
          weekActual: 0,
          running: eowProj,
          eowProj
        };
      });
  }

  function cashWeekEstimatesTrackHtml(m, goalOverride) {
    const weeks = cashWeekCollectionEstimates(m);
    if (!weeks.length) return "";
    const goal = Number(goalOverride) > 0 ? Number(goalOverride) : (Number(m && m.target) || revenueDialPaceGoal());
    const rows = weeks.map(w => {
      const shown = w.kind === "live" ? w.eowProj : w.running;
      const goalClass = w.kind === "done"
        ? ""
        : (Number(shown) >= goal ? " kpi-week-goal" : " kpi-week-short");
      const rowClass = (w.kind === "done"
        ? "kpi-week-done"
        : w.kind === "live"
          ? "kpi-week-live"
          : "kpi-week-proj") + goalClass;
      let tip;
      let value;
      if (w.kind === "done") {
        tip = `Week collected ${fmtMoney(w.weekActual)} · running ${fmtMoney(w.running)}`;
        value = fmtMoney(w.running);
      } else if (w.kind === "live") {
        tip = `End-of-week estimate if MTD pace continues through day ${w.end} · collected ${fmtMoney(w.running)} on dial`;
        value = `~${fmtMoney(w.eowProj)}`;
      } else {
        tip = `Estimated running total if MTD pace continues through day ${w.end}`;
        value = `~${fmtMoney(w.running)}`;
      }
      /* No week ✓ · Kate 10/18/2026 · removed after hit-logic thrash */
      return `<tr class="${rowClass}" title="${escapeHtml(tip)}"><th scope="row">${w.id}</th><td>${value}</td></tr>`;
    }).join("");
    return `<table class="kpi-goal-track kpi-cash-week-track"><tbody>${rows}</tbody></table>`;
  }

  /** Trust Credits in month: new client vs collections on prior signings. Optional on cashCollected2026Ytd row. */
  function cashMonthRevenueSplit(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const row = (DATA.cashCollected2026Ytd || []).find(r => String(r.month || "").replace(/\*$/, "") === key);
    if (!row) return null;
    const total = Number(row.credit) || 0;
    if (!(total > 0)) return null;
    const newClients = Number(row.creditNewClients);
    const collections = Number(row.creditCollections);
    if (!Number.isFinite(newClients) && !Number.isFinite(collections)) return null;
    const neu = Number.isFinite(newClients) ? newClients : Math.max(0, total - collections);
    const col = Number.isFinite(collections) ? collections : Math.max(0, total - neu);
    const sum = neu + col;
    const denom = sum > 0 ? sum : total;
    const collectionsPct = Math.round((col / denom) * 100);
    const newPct = Math.round((neu / denom) * 100);
    return {
      total,
      collections: col,
      newClients: neu,
      collectionsPct,
      newPct,
      note: row.revenueSplitNote || ""
    };
  }

  /** Trust Credits by Guide practice for the tile month. Aggregates only. */
  function cashMonthPracticeCreditRows(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const row = (DATA.cashCollected2026Ytd || []).find(r => String(r.month || "").replace(/\*$/, "") === key);
    const list = row && Array.isArray(row.creditByPractice) ? row.creditByPractice : [];
    return list
      .map(r => ({
        area: String(r.area || "").trim(),
        credit: Number(r.credit) || 0
      }))
      .filter(r => r.area && r.credit > 0)
      .sort((a, b) => b.credit - a.credit || a.area.localeCompare(b.area));
  }

  function cashPracticeTrackLabel(area) {
    return String(area || "")
      .replace("Domestic Violence / DV", "DV")
      .replace("Assault / Menacing", "Assault")
      .replace("Theft / Property", "Theft")
      .replace("Sex Assault / Sex Offense", "Sex Offense")
      .replace("Criminal Defense (other)", "Other Crim.")
      .replace("Other Criminal", "Other Crim.")
      .replace("Probation Revocation", "Probation")
      .replace("DUI / DWAI", "DUI / DWAI");
  }

  function cashCollectedPaceCardHtml(variant) {
    const topTeam = variant === "top-team";
    const tileKey = tileMonthMeta().key;
    const gaugeGoals = revenueGaugeGoals(tileKey);
    const dialGoal = gaugeGoals.goal;
    const monthGoal = cashGoalMonthly();
    const m = cashMonthPaceModel(dialGoal);
    if (!m) return "";
    const displayGoal = dialGoal;
    const gaugeGoal = dialGoal;
    const hit = m.credit >= dialGoal;
    const cashValue = fmtMoney(m.credit);
    const onPaceGauge = m.onPace;
    const gapGauge = m.gap;
    const pacePctTile = Math.round((m.projected / displayGoal) * 100);
    const paceLabel = m.label;
    const gaugeStretch = topTeam
      ? Math.ceil(Math.max(monthGoal, gaugeGoals.stretch, m.credit, m.projected) / 10000) * 10000
      : gaugeGoals.stretch;
    const scaleMax = gaugeStretch;
    const plotVisual = topTeam
      ? cashCollectedMixPieChart(m)
      : halfMoonGauge(m.credit / scaleMax, "cash-pace", {
          valueLabel: cashValue,
          endLabel: `${Math.round(gaugeStretch / 1000)}k`,
          goalMark: gaugeGoal / scaleMax,
          goalLabel: `${Math.round(gaugeGoal / 1000)}k`,
          endMark: true,
          centerClass: "kpi-gauge-center-amt",
          celebrate: hit
        });
    const paceDelta = teamGoalPaceDeltaHtml(pacePctTile, onPaceGauge, paceLabel, m.detail);
    const paceCell = topTeam
      ? `${actualGoalCell(fmtMoney(m.credit), fmtMoneyThousandsK(gaugeGoals.goal), `Trust Credits collected this month vs ${fmtMoney(gaugeGoals.goal)} dial goal`)} ${paceDelta}`
      : paceDelta;
    const cashAsOf = resolveTileAsOf("cash-pace") || cashLedgerAsOf();
    const freshClass = periodFreshClass(true, true, cashValue, "cash-pace", cashAsOf);
    const freshMarkHtml = periodFreshMark(true, true, cashValue, cashAsOf, null, "cash-pace");
    const weekAria = cashWeekCollectionEstimates(m)
      .map(w => {
        if (w.kind === "done") return `${w.id} ${fmtMoney(w.running)} done`;
        if (w.kind === "live") return `${w.id} ~${fmtMoney(w.eowProj)}`;
        return `${w.id} ~${fmtMoney(w.running)}`;
      })
      .join(" · ");
    const title = topTeam ? "Revenue Goal" : "Revenue";
    const ariaGoal = fmtMoney(displayGoal);
    const topTeamPlotClass = topTeam
      ? " kpi-stat-target-bar kpi-stat-revenue-collected-mix kpi-stat-revenue-goal kpi-team-goal-tile"
      : " kpi-stat-gauge";
    return `<button type="button" class="kpi-goal-card${topTeamPlotClass}${freshClass}${topTeam && !hit ? " kpi-stat-attention" : ""}" data-kpi-focus="cash-pace" aria-label="${escapeHtml(title)} ${fmtMoney(m.credit)} · Goal ${ariaGoal} · projected ${fmtMoney(m.projected)} · ${paceLabel} · ${m.monthDisplay} · weeks ${weekAria} · Trust activity ${cashLedgerAsOf() || "stale"}">
      ${topTeam ? "" : freshMarkHtml}
      ${topTeam ? "" : kpiHelpBtn("cash-pace")}
      ${topTeam ? kpiTeamGoalCardTitle(title) : ""}
      <div class="kpi-goal-visual">
        ${topTeam ? "" : kpiCardTitle(title)}
        ${metricWithDeltaHtml(plotVisual, null)}
        ${topTeam ? "" : heroActualGoalLabel(fmtMoney(m.credit), fmtMoney(displayGoal))}
      </div>
      ${goalTrackRows([
        ["Pace", paceCell],
        ...(topTeam
          ? cashMonthCurrentNewTrackRows(m.monthKey)
          : [
              [
                "Projected",
                actualGoalCell(fmtMoney(m.projected), fmtMoney(displayGoal))
              ],
              ...(function () {
                const cashRow = (DATA.cashCollected2026Ytd || []).find(r => String(r.month || "").replace(/\*$/, "") === m.monthKey);
                if (!cashRow) return [];
                const rows = [];
                if (cashRow.cashiersCheck) rows.push(["Cashier's check", fmtMoney(cashRow.cashiersCheck), "actual"]);
                if (cashRow.cash) rows.push(["Cash", fmtMoney(cashRow.cash), "actual"]);
                return rows;
              })()
            ])
      ])}
      ${topTeam ? "" : cashWeekEstimatesTrackHtml(m, gaugeGoal)}
      ${hit && !topTeam ? '<span class="kpi-target-hit">Target reached</span>' : ""}
      ${topTeam ? kpiTeamGoalTileFoot(freshMarkHtml, kpiHelpBtn("cash-pace")) : ""}
      ${topTeam ? "" : kpiRefMark("#09")}
    </button>`;
  }

  function teamDuiGoalCardHtml() {
    const g = DATA.duiGoal;
    const total = autoCaseThermostatCount(g);
    const target = Number(g.target) || 50;
    const pct = total / (target || 1);
    const hit = pct >= 1;
    const pace = Math.round((total / (target || 1)) * 100);
    const sched = duiScheduleStatus(g, total);
    const paceCell = teamGoalPaceDeltaHtml(pace, sched.cls === "kpi-mom-up", sched.label, sched.detail);
    const autoAsOf = resolveTileAsOf("#03")
      || (window.DUI_GOAL_DATA && window.DUI_GOAL_DATA.updatedAt)
      || g.updatedAt;
    const autoVal = String(total);
    const freshClass = periodFreshClass(true, true, autoVal, "#03", autoAsOf);
    const autoTitle = (g.title || "DUI/ DWAI Cases").replace(/^#\s*/, "");
    const autoFreshMark = periodFreshMark(true, true, autoVal, autoAsOf, null, "#03");
    return `<button type="button" class="kpi-goal-card kpi-stat-auto-thermostat kpi-team-goal-tile${freshClass}" data-kpi-focus="#03">
      ${kpiTeamGoalCardTitle(autoTitle)}
      <div class="kpi-goal-visual">
        ${metricWithDeltaHtml(duiGoalThermostatChart(), null)}
      </div>
      ${goalTrackRows([
        ["Pace", paceCell],
        ["Total", actualGoalCell(String(total), String(target))],
        ...[autoTrafficCaseCountTrackRow(g), emergencyAutoCampaignTrackRow(g)].filter(Boolean)
      ])}
      ${kpiTeamGoalTileFoot(autoFreshMark, kpiHelpBtn("#03"))}
      ${kpiRefMark("#03")}
    </button>`;
  }

  /**
   * Actual / goal pair · Kate 11/06/2026.
   * One line: brown current · slash · purple target. Numbers only. No MTD / Goal / Forecast words.
   * Locked fee stays Locked fee on the purple side.
   */
  function formatActualPart(actualText) {
    let t = String(actualText == null ? "" : actualText).trim();
    if (!t) return "—";
    t = t.replace(/^(MTD|Actual|Current)\s+/i, "");
    t = t.replace(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+/i, "");
    t = t.replace(/^~\s*/, "");
    t = t.replace(/^\+\s*/, "");
    return t || "—";
  }

  function formatGoalPart(goalText) {
    let t = String(goalText == null ? "" : goalText).trim();
    if (!t) return "—";
    if (/^Locked\b/i.test(t)) return t;
    t = t.replace(/^(Forecast|Goal)\s+/i, "");
    t = t.replace(/^~\s*/, "");
    t = t.replace(/^[≥≤<>]\s*/, "");
    t = t.replace(/^\+\s*/, "");
    t = t.replace(/\/mo\s*$/i, "");
    return t || "—";
  }

  /** @deprecated use formatGoalPart · kept for any stray callers */
  function formatGoalLine(goalText) {
    return formatGoalPart(goalText);
  }

  /** Purple lock mark for Justia / FindLaw locked monthly fees. */
  function lockedFeeGoalHtml() {
    return `<span class="kpi-locked-fee" title="Locked fee" aria-label="Locked fee"><svg class="kpi-lock-icon" viewBox="0 0 24 24" width="11" height="11" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17 8h-1V6a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4V6zm2 12.25a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5z"/></svg></span>`;
  }

  /** Shared actual / goal · brown current · purple target · inline `n / n`. Locked fee → lock icon. */
  function actualGoalCell(actualText, goalText, tip) {
    const tipAttr = tip ? ` title="${escapeHtml(tip)}"` : "";
    const goalRaw = String(goalText == null ? "" : goalText).trim();
    const goalInner = /^Locked\b/i.test(goalRaw) ? lockedFeeGoalHtml() : formatGoalPart(goalText);
    return `<span class="kpi-mtd-forecast"${tipAttr}><span class="kpi-mtd-line">${formatActualPart(actualText)}</span><span class="kpi-goal-slash" aria-hidden="true"> / </span><span class="kpi-forecast-line">${goalInner}</span></span>`;
  }

  /** Hero / label under a gauge or bar · same `n / n` pair. Empty when no target. */
  function heroActualGoalLabel(actualText, targetText) {
    if (targetText == null || targetText === "") return "";
    const actual = actualText == null || actualText === "" ? "—" : String(actualText);
    return `<span class="kpi-stat-label">${actualGoalCell(actual, targetText)}</span>`;
  }

  function inferTrackValueKind(label, value) {
    const html = String(value == null ? "" : value);
    if (html.includes("kpi-mtd-forecast") || html.includes("kpi-forecast-line") || html.includes("kpi-mtd-line")) {
      return "";
    }
    const k = String(label || "").toLowerCase();
    if (/\b(goal|projected|forecast|of goal|left|target)\b/.test(k)) return "goal";
    return "actual";
  }

  /** Lead Calls channel track: show only channels with a non-zero count this month. */
  function channelLeadTrackHasActivity(actual) {
    if (actual == null || actual === "") return false;
    return (Number(actual) || 0) > 0;
  }

  function goalTrackRows(rows) {
    if (!rows || !rows.length) return "";
    return `<table class="kpi-goal-track"><tbody>${rows.map(row => {
      const k = row[0];
      const v = row[1];
      const kind = row[2] || inferTrackValueKind(k, v);
      const trClass = row[3] ? String(row[3]) : "";
      const tdClass = kind === "goal" ? "kpi-track-goal" : kind === "actual" ? "kpi-track-actual" : "";
      return `<tr${trClass ? ` class="${trClass}"` : ""}><th scope="row">${k}</th><td${tdClass ? ` class="${tdClass}"` : ""}>${v}</td></tr>`;
    }).join("")}</tbody></table>`;
  }

  /** November lead count cell: current / paced target. Target is not added to the tile total. */
  function leadCountForecastCell(actual, forecast, tip) {
    const shown = actual == null || actual === "" ? "—" : String(Number(actual) || 0);
    if (periodToChannelMonth(DATA.period) !== "Nov" || forecast == null) {
      return `<span class="kpi-track-actual">${shown}</span>`;
    }
    return actualGoalCell(shown, String(forecast), tip);
  }

  function novLeadForecasts() {
    const daysOnFile = Number(DATA.spendGoalNov && DATA.spendGoalNov.daysOnFile) || 4;
    const daysInMonth = daysInCalendarMonth("Nov");
    const pace = daysInMonth / daysOnFile;
    const nov = findChannelMonthRow("Nov") || {};
    const oct = findChannelMonthRow("Oct") || {};
    const novAds = (DATA.funnelAds && DATA.funnelAds.Nov) || {};
    const octAds = (DATA.funnelAds && DATA.funnelAds.Oct) || {};
    const novClicks = Number(novAds.clicks) || 0;
    const octClicks = Number(octAds.clicks) || 0;
    const octCalls = Number(oct.search) || Number(octAds.phoneCalls) || 0;
    const search = octClicks > 0 ? Math.round(novClicks * pace * (octCalls / octClicks)) : 0;
    const lsa = Math.round((Number(nov.lsa) || 0) * pace);
    const forms = Math.round((Number(nov.hubspotForms) || 0) * pace);
    const openDaysAfterFile = 21;
    const yelpSpendPlan = (Number(nov.yelpSpend) || 0) + (openDaysAfterFile * 100);
    const octYelp = Number(oct.yelp) || 0;
    const octYelpSpend = Number(oct.yelpSpend) || 0;
    const yelp = octYelpSpend > 0 ? Math.round(octYelp * (yelpSpendPlan / octYelpSpend)) : 0;
    return {
      search,
      lsa,
      yelp,
      forms,
      justia: 0,
      findlaw: 0,
      yelpSpendPlan
    };
  }

  /** Signed cases from the November lead forecast. Same rates as the Lead Calls tile. */
  function novSignedForecast() {
    const fc = novLeadForecasts();
    const appleLeads = 5;
    const search = Math.round(fc.search * (1 / 20));
    const lsa = Math.round(fc.lsa * (10 / 119));
    const yelp = Math.round(fc.yelp * (3 / 5));
    const forms = Math.round(fc.forms * (4 / 28));
    const apple = Math.round(appleLeads * (1 / 20));
    return {
      search,
      lsa,
      yelp,
      forms,
      apple,
      total: search + lsa + yelp + forms + apple
    };
  }

  /** Thanksgiving week light-staff days for extra-retainer pacing on the Nov cash path only. Yelp Ads stayed on. Collections on older matters still run. */
  function novStaffedDay(dayOfMonth) {
    return dayOfMonth < 23 || dayOfMonth > 27;
  }

  /**
   * November cash path.
   * Base is Trust Credits already in, run forward at that daily rate.
   * The lead forecast signs more cases than the new-case pace, so the extra
   * retainers are added on staffed days only. Retainer is Yelp trust ÷ signed.
   */
  function novCashPath() {
    const row = (DATA.cashCollected2026Ytd || []).find(r => String(r.month || "").replace(/\*$/, "") === "Nov");
    const yelp = (DATA.yelpBaseline && DATA.yelpBaseline.caseValue) || {};
    const signedN = Number(yelp.signedWithFee) || 0;
    const trustTotal = Number(yelp.trustCreditTotal) || 0;
    if (!row || !signedN || !trustTotal) return null;
    const days = Math.max(1, Number(row.daysElapsed) || 1);
    const daysInMonth = daysInCalendarMonth("Nov");
    const credit = Number(row.credit) || 0;
    const casesNow = Number(row.newCases) || 0;
    const signed = novSignedForecast();
    const casePace = Math.round(casesNow * daysInMonth / days);
    const extra = Math.max(0, signed.total - casePace);
    const trustEach = Math.round(trustTotal / signedN);
    const added = extra * trustEach;
    const baseDaily = credit / days;
    let openLeft = 0;
    for (let d = days + 1; d <= daysInMonth; d++) if (novStaffedDay(d)) openLeft++;
    const extraDaily = openLeft ? added / openLeft : 0;
    const running = (day) => {
      const end = Math.max(days, Math.min(daysInMonth, day));
      if (end <= days) return Math.round(credit);
      let open = 0;
      for (let d = days + 1; d <= end; d++) if (novStaffedDay(d)) open++;
      return Math.round(credit + (end - days) * baseDaily + open * extraDaily);
    };
    return {
      signed,
      casePace,
      extra,
      trustEach,
      added,
      credit,
      days,
      daysInMonth,
      projected: running(daysInMonth),
      running,
      note: `Collected ${fmtMoney(credit)} through day ${days}. That pace continues every day. The lead forecast signs ${signed.total} against a ${casePace}-case pace, about ${fmtMoney(added)} more in retainers on staffed intake days only. 11/23/2026 through 11/27/2026 is light staff for that extra case lift, not a Yelp Ads pause.`
    };
  }

  function practiceSectionLabel(name) {
    const keep = { dv: "DV", ppo: "PPO", dui: "DUI", dwai: "DWAI" };
    return String(name || "").split(/(\s+|[/])/).map(part => {
      const key = part.toLowerCase();
      if (keep[key]) return keep[key];
      if (!/[A-Za-z]/.test(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    }).join("");
  }

  function newCasesPracticeTrackHtml(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const pack = DATA.newCasesByPractice || {};
    const rows = (pack[key] || [])
      .map(r => ({
        name: String(r.name || "").trim(),
        n: Number(r.n) || 0
      }))
      .filter(r => r.name && !/^other$/i.test(r.name) && r.n > 0)
      .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
    const body = rows.map(r =>
      `<tr><th scope="row">${escapeHtml(practiceSectionLabel(r.name))}</th><td>${r.n}</td></tr>`
    ).join("");
    if (!body) return "";
    return `<table class="kpi-goal-track"><tbody>${body}</tbody></table>`;
  }

  function placeholderGoalCardHtml() {
    return `<button type="button" class="kpi-goal-card kpi-goal-placeholder kpi-outdated" data-kpi-focus="#GOAL3" disabled aria-disabled="true">
      ${outdatedMark()}
      <div class="kpi-goal-visual">
        <span class="kpi-stat-id">#—</span>
        ${halfMoonGauge(0, "goal-placeholder", { endLabel: "—", valueLabel: "—" })}
      </div>
      ${goalTrackRows([
        ["Change", "—"]
      ])}
    </button>`;
  }

  function kpiSectionSummary(title, hint) {
    const hintHtml = hint ? `<span class="kpi-section-hint">${hint}</span>` : "";
    return `<summary class="kpi-section-summary">
      <span class="kpi-section-heading"><span class="kpi-section-title">${title}</span>${hintHtml}</span>
      <span class="kpi-section-chevron" aria-hidden="true">▾</span>
    </summary>`;
  }

  function kpiSectionStaticHead(title, hint) {
    const hintHtml = hint ? `<span class="kpi-section-hint">${hint}</span>` : "";
    return `<div class="kpi-section-summary kpi-section-summary-static">
      <span class="kpi-section-heading"><span class="kpi-section-title">${title}</span>${hintHtml}</span>
    </div>`;
  }

  function formatPulledMd(iso) {
    const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[2]}/${m[3]}/${m[1]}` : "";
  }

  function monthlyKpisAsOfHint() {
    return "";
  }

  function kpiSectionIntro(text) {
    if (!text) return "";
    return `<p class="kpi-section-intro">${text}</p>`;
  }

  function reportKey() {
    return "";
  }

  function reportHeader() {
    return `<header class="kpi-report-head">
      ${reportPeriodPillsHtml()}
    </header>
    ${reportKey()}`;
  }

  function formatRefreshedAt(d) {
    const dt = d instanceof Date ? d : new Date();
    const month = dt.getMonth() + 1;
    const day = dt.getDate();
    const y = dt.getFullYear();
    let h = dt.getHours();
    const min = dt.getMinutes();
    const ampm = h >= 12 ? "PM" : "AM";
    h %= 12;
    if (h === 0) h = 12;
    const minStr = min < 10 ? `0${min}` : String(min);
    return `${month}/${day}/${y} ${h}:${minStr} ${ampm}`;
  }

  /** Lower-right stamp · browser time when KPIs render · data-through from pack. */
  function syncDataAsOfStamp() {
    const dataThrough = formatPulledMd(DATA.lastUpdated || DATA.asOf || "");
    const refreshed = formatRefreshedAt(new Date());
    let el = document.getElementById("guide-data-as-of");
    if (!el) {
      el = document.createElement("p");
      el.id = "guide-data-as-of";
      el.className = "guide-data-as-of";
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = dataThrough
      ? `Last refreshed ${refreshed} · data through ${dataThrough}`
      : `Last refreshed ${refreshed}`;
  }

  function parseGaugeNums(value, target) {
    const v = parseFloat(String(value).replace(/[^0-9.]/g, ""));
    const tMatch = String(target || "").match(/([0-9]+(?:\.[0-9]+)?)/);
    const t = tMatch ? parseFloat(tMatch[1]) : NaN;
    if (!Number.isFinite(v) || !Number.isFinite(t) || t <= 0) return null;
    return { current: v, target: t, pct: v / t };
  }

  /** Percent gauges: dial 0 → goal % · over goal expands the scale. Kate 10/18/2026. */
  function percentScaleGauge(k, nums) {
    const looksPct = /%/.test(String(k.value)) || /%/.test(String(k.target));
    return !!(looksPct && nums && nums.target > 0 && nums.target <= 100);
  }

  function formatGaugePct(n) {
    const v = Math.round(Number(n) * 10) / 10;
    if (!Number.isFinite(v)) return "";
    return Number.isInteger(v) ? `${v}%` : `${v}%`;
  }

  function halfMoonOptsForKpi(k, nums, hit) {
    const current = nums.current;
    const target = nums.target;
    const isPct = percentScaleGauge(k, nums);
    const isMoney = /\$/.test(String(k.value)) || /\$/.test(String(k.target));
    /* Percent goals · dial ends at the goal %. Over goal expands so the fill can pass the tick. */
    const scaleMax = isPct ? Math.max(current, target, 1) : Math.max(current, target, 1);
    const valueLabel = isPct
      ? formatGaugePct(current)
      : isMoney
        ? `$${Math.round(current).toLocaleString("en-US")}`
        : String(Math.round(current));
    /* #12: right tick = average LSA call cost (the ceiling to stay under), not max(actual, target). */
    const endIsLsaAvg = k.id === "#12" && k.lowerIsBetter && Number.isFinite(target);
    const endVal = endIsLsaAvg ? target : scaleMax;
    /* Percent right tick = goal % when under/at goal · scale max when over. */
    const endLabel = isPct
      ? formatGaugePct(current <= target ? target : scaleMax)
      : isMoney
        ? `$${Math.round(endVal).toLocaleString("en-US")}`
        : String(Math.round(endVal));
    const goalLabel = isPct
      ? formatGaugePct(target)
      : isMoney
        ? `$${Math.round(target).toLocaleString("en-US")}`
        : String(Math.round(target));
    return {
      pct: Math.min(1, current / scaleMax),
      endLabel,
      goalMark: target / scaleMax,
      goalLabel,
      endMark: isPct,
      celebrate: hit,
      valueLabel
    };
  }

  /* GGL brand: on-target = --gg-positive · over-target = --gg-negative */
  const TARGET_BAR_COLORS = { hit: "#1f8a65", miss: "#cf2d56" };

  function parseMetricNum(val) {
    if (typeof val === "number" && Number.isFinite(val)) return val;
    return parseFloat(String(val).replace(/[^0-9.]/g, "")) || 0;
  }

  function parseTargetNum(targetStr) {
    const m = String(targetStr || "").match(/([0-9]+(?:\.[0-9]+)?)/);
    return m ? parseFloat(m[1]) : NaN;
  }

  /** lowerIsBetter: cost metrics. GGL positive when actual ≤ target, negative when above. */
  function meetsTarget(actual, target, lowerIsBetter) {
    if (!Number.isFinite(target)) return true;
    return lowerIsBetter ? actual <= target : actual >= target;
  }

  function fmtBarMoney(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function fmtBarCount(n) {
    return String(Math.round(n));
  }

  function fmtBarPercent(n) {
    const r = Math.round(Number(n) * 10) / 10;
    return `${r}%`;
  }

  /**
   * Vertical bars with per-category horizontal target markers (screenshot style).
   * items: [{ label, value, vsTarget?, color? }]. value numeric or "$72" string.
   * vsTarget defaults true (hit/miss vs shared target). Set false + color for context columns.
   */
  function barWithTargetChart(items, options) {
    const opts = options || {};
    const lowerIsBetter = opts.lowerIsBetter !== false;
    const target = opts.target != null ? opts.target : parseTargetNum(opts.targetStr);
    const compact = opts.compact !== false;
    const fmt = typeof opts.formatValue === "function"
      ? opts.formatValue
      : (opts.format === "count" ? fmtBarCount : opts.format === "percent" ? fmtBarPercent : fmtBarMoney);
    const bars = (items || []).map(it => ({
      label: it.label || it.name || it.channel || "",
      actual: parseMetricNum(it.value != null ? it.value : it.cost),
      vsTarget: it.vsTarget !== false,
      color: it.color || null
    })).filter(b => b.label);
    if (!bars.length || !Number.isFinite(target)) return "";

    const maxVal = chartAxisMax([...bars.map(b => b.actual), target]);
    const w = opts.width || (compact ? Math.max(268, 72 * bars.length + 70) : 420);
    const h = opts.height || (compact ? 118 : 200);
    /* Left pad must fit full money labels ($120). Too-tight pad clipped to “20”. */
    const pad = opts.pad || (compact
      ? { l: 46, r: 14, t: 14, b: opts.fullCategoryLabels || bars.length === 1 ? 38 : 30 }
      : { l: 52, r: 20, t: 20, b: 44 });
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / bars.length;
    const barW = Math.min(opts.barWidth || (compact ? 36 : 56), slot * (opts.barWidth ? 1 : 0.52));
    const baselineY = pad.t + plotH;
    const targetY = baselineY - (plotH * target) / maxVal;
    const targetLabel = fmt(target);

    const barEls = bars.map((b, i) => {
      const bh = Math.max(5, (plotH * b.actual) / maxVal);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = baselineY - bh;
      const hit = meetsTarget(b.actual, target, lowerIsBetter);
      const fill = b.color
        ? b.color
        : (b.vsTarget ? (hit ? TARGET_BAR_COLORS.hit : TARGET_BAR_COLORS.miss) : "#1e3a8a");
      const valLabel = fmt(b.actual);
      const labelY = barLabelY(y, pad.t, 6);
      const shortLabel = opts.fullCategoryLabels || bars.length === 1
        ? b.label
        : (b.label.length > 14 ? b.label.replace(/\s.*/, "") : b.label);
      return `<g class="kpi-target-bar-group">
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="2" fill="${fill}"/>
        <text x="${x + barW / 2}" y="${labelY}" text-anchor="middle" class="kpi-target-bar-val">${escapeHtml(valLabel)}</text>
        <text x="${x + barW / 2}" y="${h - 8}" text-anchor="middle" class="kpi-target-bar-cat">${escapeHtml(shortLabel)}</text>
      </g>`;
    }).join("");

    return `<svg class="kpi-chart-svg kpi-target-bar-chart${compact ? " kpi-target-bar-chart-compact" : ""}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeHtml(opts.ariaLabel || "Actual vs target bar chart")}">
      <line x1="${pad.l}" y1="${baselineY}" x2="${w - pad.r}" y2="${baselineY}" class="kpi-target-baseline"/>
      <line x1="${pad.l}" y1="${targetY}" x2="${w - pad.r}" y2="${targetY}" class="kpi-target-line"/>
      <text x="${pad.l - 4}" y="${targetY + 4}" text-anchor="end" class="kpi-target-label">${escapeHtml(targetLabel)}</text>
      ${barEls}
    </svg>`;
  }

  function costPerCallBarItems() {
    const d = DATA.directContactCost;
    if (d && d.totalContacts) {
      const items = [{ label: "Blend", value: d.cost }];
      if (d.digitalCalls) items.push({ label: "Calls", value: Math.round(d.digitalSpend / d.digitalCalls) });
      if (d.forms) items.push({ label: "Forms", value: Math.round(d.formFee / d.forms) });
      if (d.yelp && d.yelpSpend) items.push({ label: "Yelp", value: Math.round(d.yelpSpend / d.yelp) });
      if (d.justia && d.justiaSpend) items.push({ label: "Justia", value: Math.round(d.justiaSpend / d.justia) });
      return items;
    }
    const overall = DATA.costPerCall.find(c => /direct contact|all campaigns/i.test(String(c.channel)));
    if (overall) return [{ label: "Avg", value: overall.cost }];
    const k12 = DATA.kpis.find(k => k.id === "#12");
    return k12 ? [{ label: "Avg", value: k12.value }] : [];
  }

  function cplByCampaignItems() {
    return DATA.leadsByCampaign.map(c => {
      const spend = parseMetricNum(c.spend);
      const count = Math.max(c.count, 1);
      return { label: c.name, value: Math.round(spend / count) };
    });
  }

  function targetBarChartForKpi(k) {
    const target = parseTargetNum(k.target);
    const items = k.id === "#12" ? costPerCallBarItems() : (k.targetBarItems || []);
    const isPct = /%/.test(String(k.value)) || /%/.test(String(k.target));
    const isDg = String(k.id || "").startsWith("dg-");
    const dgBarCount = isDg ? items.length : 0;
    return barWithTargetChart(items, {
      target,
      lowerIsBetter: k.lowerIsBetter !== false,
      targetStr: k.target,
      compact: true,
      format: isPct ? "percent" : (k.targetBarFormat || undefined),
      fullCategoryLabels: isDg,
      height: isDg ? (dgBarCount >= 3 ? 168 : 150) : undefined,
      width: isDg ? Math.max(240, 72 * Math.max(dgBarCount, 2) + 56) : undefined,
      ariaLabel: `${k.label} ${k.value} vs ${k.target}`
    });
  }

  function avgDepositTargetBarChart() {
    const { current, target } = DATA.avgDeposit;
    return barWithTargetChart(
      [{ label: "Deposit", value: current }],
      {
        target,
        lowerIsBetter: false,
        compact: true,
        ariaLabel: `Avg deposit ${fmtBarMoney(current)} vs goal ${fmtBarMoney(target)}`
      }
    );
  }

  function kpiGoalCardHtml(k) {
    /* Keep #19 lost-tracker chrome in goals grid. do not force gauge layout */
    if (k.lostTracker) return missedRevenueTrackerHtml();
    const nums = k.gauge ? parseGaugeNums(k.value, k.target) : null;
    const vClass = verifiedClass(!!k.verified);
    /* Source/formula live in ? help popup. not on the goal card face. */
    if (nums) {
      const grad = "goal-" + String(k.id).replace(/\W/g, "");
      const hit = !!(k.hit || meetsTarget(nums.current, nums.target, k.lowerIsBetter === true));
      const gOpts = halfMoonOptsForKpi(k, nums, hit);
      const gauge = halfMoonGauge(gOpts.pct, grad, gOpts);
      return `<button type="button" class="kpi-goal-card kpi-stat-gauge${vClass}${k.alert ? " kpi-stat-attention" : ""} kpi-outdated" data-kpi-focus="${k.id}">
        ${outdatedMark()}
        ${kpiHelpBtn(k.id)}
        <div class="kpi-goal-visual">
          ${kpiCardTitle(k.label)}
          ${metricWithDeltaHtml(gauge, k.mom)}
        </div>
        ${kpiRefMark(k.id)}
      </button>`;
    }
    const lostCap = 6000;
    const lostN = parseFloat(String(k.value).replace(/[^0-9.]/g, "")) || 0;
    const lostPct = Math.min(1, lostN / lostCap);
    const grad = "goal-" + String(k.id).replace(/\W/g, "");
    const gauge = halfMoonGauge(lostPct, grad, {
      endLabel: k.target || "$0",
      valueLabel: fmtMoney(lostN)
    });
    return `<button type="button" class="kpi-goal-card kpi-stat-gauge${vClass}${k.alert ? " kpi-stat-attention" : ""} kpi-outdated" data-kpi-focus="${k.id}">
      ${outdatedMark()}
      ${kpiHelpBtn(k.id)}
      <div class="kpi-goal-visual">
        ${kpiCardTitle(k.label || (k.alert ? "Requires action" : k.id))}
        ${metricWithDeltaHtml(gauge, k.mom)}
      </div>
      ${kpiRefMark(k.id)}
    </button>`;
  }

  /**
   * School-style letter grade from 0–100 score.
   * A+ 97–100 · A 93–96 · A- 90–92 · B+ 87–89 · B 83–86 · B- 80–82
   * C+ 77–79 · C 73–76 · C- 70–72 · D+ 67–69 · D 63–66 · D- 60–62 · F <60
   */
  function scoreToLetterGrade(score) {
    const n = Math.round(Number(score) || 0);
    if (n >= 97) return "A+";
    if (n >= 93) return "A";
    if (n >= 90) return "A-";
    if (n >= 87) return "B+";
    if (n >= 83) return "B";
    if (n >= 80) return "B-";
    if (n >= 77) return "C+";
    if (n >= 73) return "C";
    if (n >= 70) return "C-";
    if (n >= 67) return "D+";
    if (n >= 63) return "D";
    if (n >= 60) return "D-";
    return "F";
  }

  function bhiLetterGradeCardHtml(k) {
    const score = Math.round(parseFloat(String(k.value).replace(/[^0-9.]/g, "")) || 0);
    const grade = scoreToLetterGrade(score);
    return `<button type="button" class="kpi-stat-card kpi-bhi-grade${verifiedClass(!!k.verified)}${k.alert ? " kpi-stat-attention" : ""} kpi-outdated" data-kpi-focus="${k.id}">
      ${outdatedMark()}
      ${kpiHelpBtn(k.id)}
      ${kpiCardTitle(k.label)}
      <span class="kpi-bhi-grade-letter">${escapeHtml(grade)}</span>
      <span class="kpi-bhi-grade-pct">${score}%</span>
      ${heroActualGoalLabel(`${score}%`, k.target || "100")}
      ${momChangeHtml(k.mom)}
      ${k.verified ? sourceFootnote(k.id) : ""}
      ${kpiRefMark(k.id)}
    </button>`;
  }

  function missedCallsTargetBarChart(p) {
    /* Match the Auto Cases goal chart box so both goal tiles read at the same scale. */
    return barWithTargetChart(
      [{ label: "Missed Call Rate", value: p.missedPct }],
      {
        target: p.missedTargetPct,
        lowerIsBetter: true,
        format: "percent",
        compact: true,
        fullCategoryLabels: true,
        width: 320,
        height: 210,
        pad: { l: 36, r: 10, t: 18, b: 28 },
        barWidth: 88,
        ariaLabel: `Missed call rate ${p.missedPct}% vs goal ≤ ${p.missedTargetPct}%`
      }
    );
  }

  function missedRevenueTrackerHtml() {
    const p = DATA.phoneIntake;
    const model = missedRevenueModel(p);
    const key = periodToChannelMonth(DATA.period);
    const lsaRows = (DATA.lsaEfficiency || []).slice();
    const lsaRow = lsaRows.find(r => String(r.month).replace(/\*$/, "") === key) || {};
    const lsaCalls = Number(lsaRow.leads) || 0;
    const lsaCharged = Number(lsaRow.charged) || 0;
    const phoneReady = !!(DATA.phoneByMonth && DATA.phoneByMonth[key]);
    const freshClass = phoneReady ? " kpi-verified kpi-aug-updated" : " kpi-outdated";
    const freshMark = phoneReady ? statusCorner(true) : outdatedMark();
    return `<button type="button" class="kpi-goal-card kpi-stat-attention kpi-stat-target-bar${freshClass}" data-kpi-focus="#19">
      ${freshMark}
      ${kpiHelpBtn("#19")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Missed Opportunity")}
        ${missedCallsTargetBarChart(p)}
        <span class="kpi-stat-val kpi-val-negative">${fmtMoney(model.monthlyLost)}/mo</span>
      </div>
      ${goalTrackRows([
        ["Search Calls", `${model.missedSearchCalls} of ${p.monthlyCalls}`],
        ["LSA calls", lsaCalls ? `${lsaCalls} · ${lsaCharged} charged` : "—"],
        ["YTD lost", fmtMoney(model.cumulativeYtd)]
      ])}
      ${kpiRefMark("#19")}
    </button>`;
  }

  function lsaReallocationWasteModel(rows) {
    const periods = (rows || [])
      .filter(r => r.month === "Jun" || r.month === "Jul" || r.month === "Jul*")
      .map(r => {
        const lsaResponses = Number(r.leads) || 0;
        const digitalResponses = Number(r.adsLeads) || 0;
        const lsaSpend = Number(r.lsaSpend) || 0;
        const digitalSpend = Number(r.adsSpend) || 0;
        const digitalCostPerResponse = digitalResponses ? digitalSpend / digitalResponses : 0;
        const sameVolumeAtDigitalRate = lsaResponses * digitalCostPerResponse;
        const waste = Math.max(0, lsaSpend - sameVolumeAtDigitalRate);
        const digitalResponsesAtLsaSpend = digitalCostPerResponse ? lsaSpend / digitalCostPerResponse : 0;
        return {
          month: r.month,
          lsaResponses,
          lsaSpend,
          digitalCostPerResponse,
          waste,
          extraResponses: Math.max(0, digitalResponsesAtLsaSpend - lsaResponses)
        };
      });
    return {
      periods: newestFirst(periods),
      totalWaste: Math.round(periods.reduce((sum, r) => sum + r.waste, 0)),
      extraResponses: Math.round(periods.reduce((sum, r) => sum + r.extraResponses, 0))
    };
  }

  function lsaMismanagementTrackerHtml() {
    const model = lsaReallocationWasteModel(DATA.casesLeadsSpend);
    const benchmark = model.periods[0] || {};
    return `<button type="button" class="kpi-goal-card kpi-spend-waste-card kpi-outdated" data-kpi-focus="#07" aria-description="Under construction">
      ${outdatedMark()}
      ${kpiHelpBtn("#07")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Spend Waste")}
        <span class="kpi-stat-val kpi-negative-value">−${fmtMoney(model.totalWaste)}</span>
      </div>
      ${goalTrackRows([
        ["Potential responses", String(model.extraResponses)],
        ["Digital benchmark", `${fmtMoney(benchmark.digitalCostPerResponse || 0)}/response`]
      ])}
      ${kpiRefMark("#07")}
    </button>`;
  }

  function kpiStatKickerHtml(kpiId) {
    if (kpiId === "financial") {
      return `<span class="kpi-stat-kicker">2026 forecast</span>`;
    }
    return "";
  }

  /* Freshness = export numbers on file. Method caveats stay in the note, not the corner mark. */
  function kpiCostPerCaseCardHtml(k) {
    const foot = k.verified ? sourceFootnote(k.id) : "";
    const range = k.periodRange || "";
    const formula = k.formulaLine || "";
    const note = k.noteLine || "";
    const asOf = resolveTileAsOf(k.id, k.updatedAsOf);
    return `<button type="button" class="kpi-stat-card${periodFreshClass(!!k.augUpdated, !!k.verified, k.value, k.id, asOf)}" data-kpi-focus="${k.id}">
      ${periodFreshMark(!!k.augUpdated, !!k.verified, k.value, asOf, null, k.id)}
      ${kpiHelpBtn(k.id)}
      ${kpiCardTitle(k.label)}
      ${range ? `<span class="kpi-stat-subhead">${escapeHtml(range)}</span>` : ""}
      <span class="kpi-stat-val">${escapeHtml(k.value)}</span>
      ${formula ? `<span class="kpi-stat-formula">${escapeHtml(formula)}</span>` : ""}
      ${note ? `<span class="kpi-stat-note">${escapeHtml(note)}</span>` : ""}
      ${foot}
      ${kpiRefMark(k.id)}
    </button>`;
  }

  /** Sits beside #30. same card shape so cost and value read as a pair. */
  function avgCaseValueCardHtml() {
    const m = DATA.avgCaseValue;
    if (!m) return "";
    const months = m.months || [];
    const range = months.length >= 2
      ? `${months[0]}–${months[months.length - 1]} 2026`
      : months[0] ? `${months[0]} 2026` : "";
    const cost = DATA.marketingCostPerCase && DATA.marketingCostPerCase.allInPerCase;
    const fee = Number((DATA.cashCollectedTotals || {}).contractedMean) || 0;
    const formula = `${fmtMoney(m.cash)} collected ÷ ${m.cases} new cases`;
    const noteParts = [
      "Collections mix older-case payments with new deposits. Contracted fee at signing is the cleaner case-value basis when available."
    ];
    if (fee) noteParts.push(`Contracted mean fee is ${fmtMoney(fee)}.`);
    if (cost) noteParts.push(`Net of the ${fmtMoney(cost)} marketing cost per case, ${fmtMoney(m.perCase - cost)} stays with the firm.`);
    const value = fmtMoney(m.perCase);
    const asOf = resolveTileAsOf("avg-case-value", (DATA.avgCaseValue && DATA.avgCaseValue.asOf) || "2026-09-10");
    return `<button type="button" class="kpi-stat-card${periodFreshClass(true, true, value, "avg-case-value", asOf)}" data-kpi-focus="avg-case-value">
      ${periodFreshMark(true, true, value, asOf, null, "avg-case-value")}
      ${kpiHelpBtn("avg-case-value")}
      ${kpiCardTitle("Avg Case Value")}
      ${range ? `<span class="kpi-stat-subhead">${escapeHtml(range)}</span>` : ""}
      <span class="kpi-stat-val">${escapeHtml(value)}</span>
      <span class="kpi-stat-formula">${escapeHtml(formula)}</span>
      <span class="kpi-stat-note">${escapeHtml(noteParts.join(" "))}</span>
    </button>`;
  }

  /* #19 in Financial Breakdown. text only, no mini chart, same shape as the cost/value pair. */
  function missedOpportunityTextCardHtml() {
    const p = DATA.phoneIntake;
    if (!p) return "";
    const key = periodToChannelMonth(DATA.period);
    const monthNames = { May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October" };
    const monthName = monthNames[key] || key || "—";
    const phoneReady = !!(DATA.phoneByMonth && DATA.phoneByMonth[key]);
    const model = phoneReady ? missedRevenueModel(p) : null;
    const value = model ? `${fmtMoney(model.monthlyLost)}/mo` : "—";
    const lsaRow = (DATA.lsaEfficiency || []).find(r => String(r.month).replace(/\*$/, "") === key) || {};
    const lsaCalls = Number(lsaRow.leads) || 0;
    const lsaCharged = Number(lsaRow.charged) || 0;
    const lsaUncharged = lsaRow.notCharged != null
      ? Number(lsaRow.notCharged)
      : Math.max(0, lsaCalls - lsaCharged);
    const phone = (DATA.phoneByMonth && DATA.phoneByMonth[key]) || {};
    const searchCalls = Number(phone.calls) || 0;
    const searchMissed = Number(phone.missed) || 0;
    const missedCell = !phoneReady
      ? "—"
      : searchCalls
        ? `${Math.round((searchMissed / searchCalls) * 100)}% · ${searchMissed} of ${searchCalls}`
        : "No calls";
    const splitRows = `<tr><th scope="row">Search phones</th><td>${escapeHtml(missedCell)}</td></tr>`;
    const lostLine = model
      ? `Est. lost · month ${fmtMoney(model.monthlyLost)} · quarter ${fmtMoney(model.quarterLost)} · year ${fmtMoney(model.yearLost)}`
      : "Sep Call details still need · missed Search not on file for this month";
    const unchargedNote = lsaCalls
      ? `Uncharged LSA calls this month: ${lsaUncharged} of ${lsaCalls}. To value them, pull the LSA inbox, filter Charge status to not charged, then check each one against the phone log for an outbound callback to the same number within 48 hours. Count only the never-reached calls as lost, and apply the same lead-to-case rate.`
      : "LSA call count not on file for this month. Pull the LSA inbox, filter Charge status to not charged, then check each one against the phone log for a callback within 48 hours before counting any as lost.";
    return `<button type="button" class="kpi-stat-card${periodFreshClass(phoneReady, phoneReady, value, "#19")}${phoneReady ? "" : " kpi-stat-attention"}" data-kpi-focus="#19">
      ${periodFreshMark(phoneReady, phoneReady, value, resolveTileAsOf("#19"), null, "#19")}
      ${kpiHelpBtn("#19")}
      ${kpiCardTitle("Missed Opportunity")}
      <span class="kpi-stat-subhead">${escapeHtml(monthName)} 2026</span>
      <span class="kpi-stat-val${phoneReady ? " kpi-val-negative" : ""}">${escapeHtml(value)}</span>
      ${model ? `<span class="kpi-stat-formula">${escapeHtml(lostLine)}</span>` : `<span class="kpi-stat-note">${escapeHtml(lostLine)}</span>`}
      <table class="kpi-goal-track kpi-missed-split"><caption class="kpi-stat-formula">Missed call rate · target ${escapeHtml(String(p.missedTargetPct))}% or less</caption><tbody>${splitRows}</tbody></table>
      <span class="kpi-stat-note">${escapeHtml(unchargedNote)}</span>
      ${kpiRefMark("#19")}
    </button>`;
  }

  function kpiStatCardHtml(k) {
    if (k.lostTracker) return missedRevenueTrackerHtml();
    if (k.letterGrade || k.id === "#BHI") return bhiLetterGradeCardHtml(k);
    if (k.id === "#30") return kpiCostPerCaseCardHtml(k);
    const heroGoal = k.id === "#01" || k.id === "#02"
      ? ""
      : k.id === "#12" && k.cashGoalNote
      ? heroActualGoalLabel(k.value, `${k.target} · ${k.cashGoalNote}`)
      : heroActualGoalLabel(k.value, k.target);
    const vClass = verifiedClass(!!k.verified);
    const foot = k.verified ? sourceFootnote(k.id) : "";
    const icon = kpiMetricIconHtml(k.id);
    const kicker = kpiStatKickerHtml(k.id);
    const nums = k.gauge ? parseGaugeNums(k.value, k.target) : null;
    if (nums) {
      const grad = "km-" + String(k.id).replace(/\W/g, "");
      const hit = !!(k.hit || meetsTarget(nums.current, nums.target, k.lowerIsBetter === true));
      const gOpts = halfMoonOptsForKpi(k, nums, hit);
      const gauge = halfMoonGauge(gOpts.pct, grad, gOpts);
      const channelTrack = k.id === "#01"
        ? (() => {
            const tileKey = periodToChannelMonth(DATA.period);
            const ch = findChannelMonthRow(tileKey);
            const searchPaid = searchPaidLeadCount(ch, tileKey);
            const searchTrackActual = searchPaid.known ? searchPaid.count : null;
            const fc = periodToChannelMonth(DATA.period) === "Nov" ? novLeadForecasts() : null;
            const searchForecast = fc && fc.search != null && fc.forms != null
              ? Number(fc.search) + Number(fc.forms)
              : fc && fc.search;
            const cell = (actual, forecast, tip) => leadCountForecastCell(actual, fc ? forecast : null, tip);
            const justiaCell = cell(ch && ch.justia, fc && fc.justia, "No Justia contacts since August. Goal stays 0.");
            const findlawCell = cell(ch && ch.findlaw, fc && fc.findlaw, "No FindLaw contacts in recent months. Goal stays 0.");
            const activity = (actual, forecast) => {
              const seen = actual == null || actual === "" ? 0 : Number(actual) || 0;
              const ahead = forecast == null ? seen : Number(forecast) || 0;
              return Math.max(seen, ahead);
            };
            const ranked = [
              { label: "Search", actual: searchTrackActual, forecast: searchForecast, tip: "Phones from Call details plus HubSpot form submits. Same paid Search stack as cost per engagement." },
              { label: "LSA", actual: ch && ch.lsa, forecast: fc && fc.lsa, tip: "4 leads in the first 4 days, paced across 30 days." },
              { label: "Yelp", actual: ch && ch.yelp, forecast: fc && fc.yelp, tip: "Live Yelp Ads daily is $100. About $3,000 monthly max. Raised 12/22/2026. Watch contacts and signings through holiday party season." }
            ];
            ranked.sort((a, b) => activity(b.actual, b.forecast) - activity(a.actual, a.forecast));
            const rows = ranked
              .filter(r => channelLeadTrackHasActivity(r.actual))
              .map(r => [r.label, cell(r.actual, r.forecast, r.tip)]);
            if (ch && channelLeadTrackHasActivity(ch.justia)) rows.push(["Justia", justiaCell]);
            if (ch && channelLeadTrackHasActivity(ch.findlaw)) rows.push(["FindLaw", findlawCell]);
            return goalTrackRows(rows);
          })()
        : k.id === "#02"
        ? newCasesPracticeTrackHtml(periodToChannelMonth(DATA.period))
        : (k.trackHtml || "");
      /* Monthly KPIs grid chrome = Revenue tile · always kpi-goal-card, never plain kpi-stat-card. */
      const gaugeAsOf = resolveTileAsOf(k.id, k.updatedAsOf);
      return `<button type="button" class="kpi-goal-card kpi-stat-gauge${vClass}${k.alert ? " kpi-stat-attention" : ""}${periodFreshClass(!!k.augUpdated, !!k.verified, k.value, k.id, gaugeAsOf)}" data-kpi-focus="${k.id}">
        ${periodFreshMark(!!k.augUpdated, !!k.verified, k.value, gaugeAsOf, null, k.id)}
        ${kpiHelpBtn(k.id)}
        <div class="kpi-goal-visual">
          ${kicker}
          ${icon}
          ${kpiCardTitle(k.label)}
          ${metricWithDeltaHtml(gauge, k.id === "#01" || k.id === "#02" ? null : k.mom)}
          ${heroGoal}
        </div>
        ${channelTrack}
        ${hit ? '<span class="kpi-target-hit">Target reached</span>' : ""}
        ${foot}
        ${kpiRefMark(k.id)}
      </button>`;
    }
    if (k.targetBar) {
      const targetNum = parseTargetNum(k.target);
      const hit = k.hit != null
        ? !!k.hit
        : meetsTarget(parseMetricNum(k.value), targetNum, k.lowerIsBetter !== false);
      const barAsOf = resolveTileAsOf(k.id, k.updatedAsOf);
      const barTrack = k.trackHtml || "";
      return `<button type="button" class="kpi-goal-card kpi-stat-target-bar${vClass}${k.alert ? " kpi-stat-attention" : ""}${periodFreshClass(!!k.augUpdated, !!k.verified, k.value, k.id, barAsOf)}" data-kpi-focus="${k.id}">
        ${periodFreshMark(!!k.augUpdated, !!k.verified, k.value, barAsOf, null, k.id)}
        ${kpiHelpBtn(k.id)}
        <div class="kpi-goal-visual">
          ${icon}
          ${kpiCardTitle(k.label)}
          ${metricWithDeltaHtml(targetBarChartForKpi(k), k.mom)}
          ${heroGoal}
        </div>
        ${barTrack}
        ${hit && !k.hideTargetHit ? '<span class="kpi-target-hit">Target reached</span>' : ""}
        ${foot}
        ${kpiRefMark(k.id)}
      </button>`;
    }
    const plainAsOf = resolveTileAsOf(k.id, k.updatedAsOf);
    return `<button type="button" class="kpi-goal-card${vClass}${k.alert ? " kpi-stat-attention" : ""}${periodFreshClass(!!k.augUpdated, !!k.verified, k.value, k.id, plainAsOf)}" data-kpi-focus="${k.id}">
      ${periodFreshMark(!!k.augUpdated, !!k.verified, k.value, plainAsOf, null, k.id)}
      ${kpiHelpBtn(k.id)}
      <div class="kpi-goal-visual">
        ${icon}
        ${kpiCardTitle(k.label)}
        ${kicker}
        ${metricWithDeltaHtml(`<span class="kpi-stat-val">${k.value}</span>`, k.mom)}
        ${heroGoal}
      </div>
      ${k.hit ? '<span class="kpi-target-hit">Target reached</span>' : ""}
      ${foot}
      ${kpiRefMark(k.id)}
    </button>`;
  }

  /**
   * Biggest opportunity needs LOE from feedback. not fee pool.
   * When numeric LOE is set: highest mean fee ÷ LOE wins.
   * Blank LOE on every row → no mark.
   */
  function feePracticeLoeNumeric(row) {
    if (!row || row.loe == null || row.loe === "") return null;
    if (typeof row.loe === "number" && Number.isFinite(row.loe) && row.loe > 0) return row.loe;
    const map = { low: 1, med: 2, medium: 2, high: 3 };
    const key = String(row.loe).trim().toLowerCase();
    if (map[key] != null) return map[key];
    const n = Number(row.loe);
    return Number.isFinite(n) && n > 0 ? n : null;
  }

  function feePracticeLoeLabel(row) {
    if (!row || row.loe == null || row.loe === "") {
      return `<span class="kpi-cell-missing" title="LOE not set">—</span>`;
    }
    return escapeHtml(String(row.loe));
  }

  /** Biggest opportunity needs enough fee rows. n ≥ 15. Thin samples like Probation stay unmarked. */
  const FEE_OPPORTUNITY_MIN_N = 15;

  function feeByPracticeOpportunity(rows) {
    const scored = (rows || []).filter(r =>
      feePracticeLoeNumeric(r) != null && Number(r.n) >= FEE_OPPORTUNITY_MIN_N
    );
    if (!scored.length) return null;
    return scored.reduce((best, row) => {
      const score = Number(row.mean) / feePracticeLoeNumeric(row);
      const bestScore = Number(best.mean) / feePracticeLoeNumeric(best);
      return score > bestScore ? row : best;
    });
  }

  function feeByPracticeBarChart(rows) {
    const items = rows || DATA.feeByPractice || [];
    const opportunity = feeByPracticeOpportunity(items);
    const practiceColors = PRACTICE_AREA_COLORS;
    const trustColor = "#1f8a65";
    const max = niceAxisMax(
      Math.max(...items.map(r => Math.max(Number(r.mean) || 0, Number(r.trustMean) || 0)), 1)
    );
    const w = 760;
    const h = 380;
    const pad = { l: 56, r: 12, t: opportunity ? 40 : 32, b: 72 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / Math.max(items.length, 1);
    const pairGap = 5;
    const barW = Math.min(40, (slot * 0.88 - pairGap) / 2);
    const groupW = barW * 2 + pairGap;
    const yOf = v => pad.t + plotH * (1 - v / max);
    const fmtK = v =>
      v >= 1000 ? `$${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : `$${Math.round(v)}`;
    const ticks = axisTicks(max, 5).map(t => {
      const y = yOf(t);
      const label = t >= 1000 ? `$${Math.round(t / 1000)}k` : `$${t}`;
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${label}</text>
      </g>`;
    }).join("");
    const bars = items.map((r, i) => {
      const quote = Number(r.mean) || 0;
      const trust = Number(r.trustMean) || 0;
      const groupX = pad.l + i * slot + (slot - groupW) / 2;
      const qBh = quote ? Math.max(4, plotH * (quote / max)) : 0;
      const tBh = trust ? Math.max(4, plotH * (trust / max)) : 0;
      const qx = groupX;
      const tx = groupX + barW + pairGap;
      const qy = pad.t + plotH - qBh;
      const ty = pad.t + plotH - tBh;
      const isOpp = opportunity && r.name === opportunity.name;
      const short = String(r.name)
        .replace(" / Sex Offense", "")
        .replace("Domestic Violence / DV", "DV")
        .replace("Criminal Defense (other)", "Crim. Def.")
        .replace("Probation Revocation", "Probation")
        .replace("DUI / DWAI / Traffic", "DUI/Traffic")
        .replace("Assault / Menacing", "Assault")
        .replace("Theft / Property", "Theft")
        .replace("Sex Assault", "Sex Assault");
      const color = practiceColors[r.name] || "#64748b";
      const wash = isOpp
        ? `<rect x="${groupX - 8}" y="${pad.t}" width="${groupW + 16}" height="${plotH}" rx="6" fill="rgba(58,26,110,0.08)"/>`
        : "";
      const oppTag = isOpp
        ? `<text x="${groupX + groupW / 2}" y="${Math.max(14, Math.min(qy, ty) - 26)}" text-anchor="middle" class="kpi-chart-opp-label">Biggest opportunity</text>`
        : "";
      const qStroke = isOpp ? ` stroke="#3a1a6e" stroke-width="2"` : "";
      return `<g>
        ${wash}
        <rect x="${qx}" y="${qy}" width="${barW}" height="${qBh}" rx="5" fill="${color}"${qStroke}/>
        <rect x="${tx}" y="${ty}" width="${barW}" height="${tBh}" rx="5" fill="${trustColor}"/>
        ${oppTag}
        <text x="${qx + barW / 2}" y="${barLabelY(qy, pad.t)}" text-anchor="middle" class="kpi-chart-total">${fmtK(quote)}</text>
        <text x="${tx + barW / 2}" y="${barLabelY(ty, pad.t)}" text-anchor="middle" class="kpi-chart-total" style="fill:${trustColor}">${fmtK(trust)}</text>
        <text x="${groupX + groupW / 2}" y="${h - 30}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(short)}</text>
        <text x="${groupX + groupW / 2}" y="${h - 12}" text-anchor="middle" class="kpi-chart-axis">n=${r.n}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Practice area quoted fee versus trust balance">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}${bars}
    </svg>`;
  }

  function feeByPracticeSectionHtml() {
    const rows = DATA.feeByPractice || [];
    /* No card corner · Cases and Fees section already carries the one WIP · Kate 10/18/2026 */
    return chartBlock({
      focus: "#29",
      helpId: "#29",
      title: "Practice Area Average Fee",
      chart: feeByPracticeBarChart(rows),
      omitTable: true
    });
  }

  function flatFeeAttorneyPaidRatio(row) {
    if (!row) return null;
    if (row.netTrustPaid != null && Number(row.total) > 0) {
      return Number(row.netTrustPaid) / Number(row.total);
    }
    if (row.feePaidPct != null) return Number(row.feePaidPct) / 100;
    return null;
  }

  function refreshFlatFeeAttorneyViews() {
    const dataEl = document.getElementById("kpi-report-data");
    if (dataEl) renderData(dataEl, { force: true });
    const stagingEl = document.getElementById("kpi-report-staging");
    if (stagingEl) renderStaging(stagingEl, { force: true });
  }

  function setFlatFeeAttorneyQuarter(qId) {
    const quarters = Array.isArray((DATA.flatFeeByAttorney || {}).quarters) ? DATA.flatFeeByAttorney.quarters : [];
    if (!quarters.some(q => q.id === qId)) return;
    if (flatFeeAttorneyQuarter === qId) return;
    flatFeeAttorneyQuarter = qId;
    refreshFlatFeeAttorneyViews();
  }

  function flatFeeAttorneyQuarterMeta() {
    const pack = DATA.flatFeeByAttorney || {};
    const quarters = Array.isArray(pack.quarters) ? pack.quarters : [];
    const activeQ = quarters.find(q => q.id === flatFeeAttorneyQuarter) || quarters[0] || null;
    return { pack, quarters, activeQ, view: activeQ || pack };
  }

  function flatFeeAttorneyQuarterPillsHtml(quarters, activeQ) {
    if (!quarters.length) return "";
    return `<div class="kpi-report-pills kpi-attorney-quarter-pills" role="group" aria-label="Flat fee quarter">${quarters.map(q => {
      const on = activeQ && q.id === activeQ.id;
      return `<button type="button" class="kpi-report-pill${on ? " is-active" : ""}" data-attorney-quarter="${escapeHtml(q.id)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(q.label)}</button>`;
    }).join("")}</div>`;
  }

  function flatFeeByAttorneyCardHtml() {
    const { pack, view, activeQ } = flatFeeAttorneyQuarterMeta();
    const rows = Array.isArray(view.rows) ? view.rows : [];
    if (!rows.length) return "";
    const isOpenView = rows.some(r => r.openCases != null);
    const hasNewCol = false;
    const hasClosedCol = false;
    const quarterTag = activeQ && activeQ.id ? String(activeQ.id).replace(/^\d{4}-/, "") : "This Q";
    const hasTotalCases = isOpenView || rows.some(r => r.totalCases != null);
    const totalAllCases = rows.reduce((sum, r) => sum + (Number(r.openCases != null ? r.openCases : (r.totalCases != null ? r.totalCases : r.cases)) || 0), 0);
    const totalNewCases = rows.reduce((sum, r) => sum + (Number(r.newCases) || 0), 0);
    const totalClosedCases = rows.reduce((sum, r) => sum + (Number(r.closedCases) || 0), 0);
    const totalCases = rows.reduce((sum, r) => sum + (Number(r.cases) || 0), 0);
    const totalFees = rows.reduce((sum, r) => sum + (Number(r.total) || 0), 0);
    const overallAvg = totalCases > 0 ? totalFees / totalCases : 0;
    const fmtExact = n => "$" + Number(n || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    const quarterMonths = view.partial ? 2 : 3;
    const totalNetTrust = rows.reduce((sum, r) => sum + (Number(r.netTrustPaid) || 0), 0);
    const firmRealization = totalFees > 0 && rows.some(r => r.netTrustPaid != null)
      ? totalNetTrust / totalFees
      : (pack.listedFeeTotal && pack.netTrustPaidTotal
        ? Number(pack.netTrustPaidTotal) / Number(pack.listedFeeTotal)
        : (totalFees > 0 && pack.trustPaidTotal ? Number(pack.trustPaidTotal) / totalFees : null));
    const pctFromRatio = ratio => (ratio != null && Number.isFinite(ratio) ? (ratio * 100).toFixed(1) + "%" : "—");
    const collPctLabel = firmCollectionRatePctForEstimates();
    const contribMonthsLabel = quarterMonths;
    const avgTrustContribPerMonth = netTrust => {
      const n = netTrust != null ? Number(netTrust) : NaN;
      if (!Number.isFinite(n) || contribMonthsLabel <= 0) return null;
      return Math.round(n / contribMonthsLabel);
    };
    const rankByAttorney = new Map();
    const rankSorted = rows.slice().sort((a, b) => (Number(b.total) || 0) - (Number(a.total) || 0));
    let rankN = 0;
    let prevTotalRank = null;
    rankSorted.forEach((r, i) => {
      const t = Number(r.total) || 0;
      if (t !== prevTotalRank) rankN = i + 1;
      prevTotalRank = t;
      rankByAttorney.set(r.attorney, rankN);
    });
    const body = rows.map(r => {
      const openVal = Number(r.openCases != null ? r.openCases : r.totalCases) || 0;
      const newQ = Number(r.newCases) || 0;
      const closedQ = Number(r.closedCases) || 0;
      const avgNewMo = hasNewCol ? String(Math.ceil(newQ / quarterMonths - 1e-9)) : "—";
      const avgClosedQt = hasClosedCol ? String(Math.ceil(closedQ / quarterMonths - 1e-9)) : "—";
      const paidRatio = flatFeeAttorneyPaidRatio(r);
      const pctPaidText = paidRatio != null ? pctFromRatio(paidRatio) : "—";
      const pctPaidCell = paidRatio != null
        ? practiceBucketFeePctCell(paidRatio, pctPaidText)
        : pctPaidText;
      const caseGroupCells = hasNewCol && hasClosedCol;
      const allCell = hasTotalCases ? `<td>${openVal}</td>` : "";
      const newCell = hasNewCol
        ? `<td class="${caseGroupCells ? "kpi-col-group-new kpi-col-group-edge-start" : ""}">${newQ}</td>`
        : "";
      const avgNewCell = hasNewCol
        ? `<td class="${caseGroupCells ? "kpi-col-group-new kpi-col-group-edge-end" : ""}">${avgNewMo}</td>`
        : "";
      const closedCell = hasClosedCol
        ? `<td class="${caseGroupCells ? "kpi-col-group-closed kpi-col-group-edge-start" : ""}">${closedQ}</td>`
        : "";
      const avgClosedCell = hasClosedCol
        ? `<td class="${caseGroupCells ? "kpi-col-group-closed kpi-col-group-edge-end" : ""}">${avgClosedQt}</td>`
        : "";
      const feeTotal = Number(r.total) || 0;
      const estColl = estimateCollectibleFromListedFee(feeTotal);
      const estCollCell = estColl != null
        ? `<span title="Est. Collected: listed flat fees ${escapeHtml(fmtMoney(feeTotal))} × ${collPctLabel}% Rolling 6 Mo collection rate.">${fmtMoney(estColl)}</span>`
        : "—";
      const avgContribMo = avgTrustContribPerMonth(r.netTrustPaid);
      const avgContribCell = avgContribMo != null
        ? `<span title="Avg Contributed / Mo: Trust Paid Net ${escapeHtml(fmtMoney(Number(r.netTrustPaid) || 0))} ÷ ${contribMonthsLabel} month${contribMonthsLabel === 1 ? "" : "s"} in ${escapeHtml(activeQ && activeQ.label ? activeQ.label : "this quarter")}.">${fmtMoney(avgContribMo)}</span>`
        : "—";
      const rank = rankByAttorney.get(r.attorney);
      const rankCell = rank != null ? String(rank) : "—";
      return `<tr><td class="kpi-col-rank">${rankCell}</td><td>${escapeHtml(r.attorney)}</td>${allCell}<td>${r.cases}</td>${newCell}${avgNewCell}${closedCell}${avgClosedCell}<td>${pctPaidCell}</td><td>${fmtMoney(r.total)}</td><td class="kpi-col-est-collected">${estCollCell}</td><td>${fmtExact(r.avg)}</td><td>${avgContribCell}</td></tr>`;
    }).join("");
    const totalAllCell = hasTotalCases ? `<td>${totalAllCases}</td>` : "";
    const caseGroupCells = hasNewCol && hasClosedCol;
    const totalNewCell = hasNewCol
      ? `<td class="${caseGroupCells ? "kpi-col-group-new kpi-col-group-edge-start" : ""}">${totalNewCases}</td>`
      : "";
    const totalAvgNewMo = hasNewCol && quarterMonths > 0 ? String(Math.ceil(totalNewCases / quarterMonths - 1e-9)) : "—";
    const totalAvgNewCell = hasNewCol
      ? `<td class="${caseGroupCells ? "kpi-col-group-new kpi-col-group-edge-end" : ""}">${totalAvgNewMo}</td>`
      : "";
    const totalAvgClosedQt = hasClosedCol && quarterMonths > 0 ? String(Math.ceil(totalClosedCases / quarterMonths - 1e-9)) : "—";
    const totalClosedCell = hasClosedCol
      ? `<td class="${caseGroupCells ? "kpi-col-group-closed kpi-col-group-edge-start" : ""}">${totalClosedCases}</td>`
      : "";
    const totalAvgClosedCell = hasClosedCol
      ? `<td class="${caseGroupCells ? "kpi-col-group-closed kpi-col-group-edge-end" : ""}">${totalAvgClosedQt}</td>`
      : "";
    const totalPctPaid = firmRealization != null
      ? practiceBucketFeePctCell(firmRealization, pctFromRatio(firmRealization))
      : "—";
    const totalEstColl = estimateCollectibleFromListedFee(totalFees);
    const totalEstCollCell = totalEstColl != null ? fmtMoney(totalEstColl) : "—";
    const totalAvgContribMo = avgTrustContribPerMonth(totalNetTrust);
    const totalAvgContribCell = totalAvgContribMo != null ? fmtMoney(totalAvgContribMo) : "—";
    const totalRow = `<tr class="kpi-table-total"><td class="kpi-col-rank">—</td><td>Total</td>${totalAllCell}<td>${totalCases}</td>${totalNewCell}${totalAvgNewCell}${totalClosedCell}${totalAvgClosedCell}<td>${totalPctPaid}</td><td>${fmtMoney(totalFees)}</td><td class="kpi-col-est-collected">${totalEstCollCell}</td><td>${fmtExact(overallAvg)}</td><td>${totalAvgContribCell}</td></tr>`;
    const baseCases = view.openCases != null ? view.openCases : (view.openedCases || totalAllCases);
    const nonPricedCount = Math.max(0, baseCases - totalCases);
    const noteParts = [];
    if (isOpenView && view.asOf) {
      noteParts.push(`Source: MyCase case_list_report 15 exported 11/23/2026. Open Cases includes all assigned matters opened on or before ${view.asOf} with no Closed Date on or before ${view.asOf}.`);
    } else if (view.window) {
      noteParts.push(`Source: MyCase case_list_report 15 exported 11/23/2026, open dates ${view.window}.`);
    }
    if (view.partial) {
      noteParts.push("Partial quarter through 11/19/2026.");
    }
    if (view.nonPricedSummary && nonPricedCount > 0) {
      noteParts.push(`Excludes ${nonPricedCount} open cases without a listed flat fee above $0 from fee averages: ${view.nonPricedSummary}.`);
    }
    const noteText = noteParts.join(" ");
    const noteHtml = noteText ? kpiCollapsibleTableNotesHtml("Source and exclusions", [noteText]) : "";
    const totalCasesHead = hasTotalCases
      ? `<th scope="col">${isOpenView ? "Open<br>Cases" : "Total<br>Cases"}</th>`
      : "";
    const newCasesHead = hasNewCol ? `<th scope="col">New<br>${escapeHtml(quarterTag)}</th>` : "";
    const avgNewMoHead = hasNewCol ? `<th scope="col">Avg<br>/ Mo</th>` : "";
    const closedQuarterHead = hasClosedCol ? `<th scope="col">Closed<br>${escapeHtml(quarterTag)}</th>` : "";
    const avgClosedQtHead = hasClosedCol ? `<th scope="col">Avg<br>/ Qt</th>` : "";
    const pricedHead = hasTotalCases ? "Priced<br>Cases" : "Flat-Fee<br>Cases";
    const feePaidTitle = `Red below ${Math.round(collectionRateGoalPct())}% goal, green at 100%`;
    const feePaidHeadRowspan = `<th scope="col" rowspan="2" class="kpi-th-fee-paid-heat" title="${escapeHtml(feePaidTitle)}">% Of<br>Fee Paid</th>`;
    const feePaidHead = `<th scope="col" class="kpi-th-fee-paid-heat" title="${escapeHtml(feePaidTitle)}">% Of<br>Fee Paid</th>`;
    const attorneyFeeColgroup = caseGroupCells && hasTotalCases
      ? `<colgroup>
          <col class="kpi-acol-rank">
          <col class="kpi-acol-attorney">
          <col class="kpi-acol-num">
          <col class="kpi-acol-num">
          <col class="kpi-acol-num">
          <col class="kpi-acol-num">
          <col class="kpi-acol-num">
          <col class="kpi-acol-num">
          <col class="kpi-acol-pct">
          <col class="kpi-acol-money">
          <col class="kpi-acol-money">
        </colgroup>`
      : "";
    const thead = caseGroupCells
      ? `<thead>
        <tr class="kpi-attorney-fee-group-row">
          <th scope="col" class="kpi-col-rank" rowspan="2">#</th>
          <th scope="col" rowspan="2">Lead<br>Attorney</th>
          ${hasTotalCases ? `<th scope="col" rowspan="2">${isOpenView ? "Open<br>Cases" : "Total<br>Cases"}</th>` : ""}
          <th scope="col" rowspan="2">${pricedHead}</th>
          <th scope="col" colspan="2" class="kpi-attorney-col-group kpi-attorney-col-group-new">New Cases</th>
          <th scope="col" colspan="2" class="kpi-attorney-col-group kpi-attorney-col-group-closed">Closed Cases</th>
          ${feePaidHeadRowspan}
          <th scope="col" rowspan="2">Total<br>Contracted</th>
          <th scope="col" rowspan="2">Est.<br>Collected</th>
          <th scope="col" rowspan="2">Avg<br>Flat Fee</th>
          <th scope="col" rowspan="2">Avg<br>Contrib<br>/ Mo</th>
        </tr>
        <tr class="kpi-attorney-fee-subhead-row">
          <th scope="col" class="kpi-col-group-new kpi-col-group-edge-start">New<br>${escapeHtml(quarterTag)}</th>
          <th scope="col" class="kpi-col-group-new kpi-col-group-edge-end">Avg<br>/ Mo</th>
          <th scope="col" class="kpi-col-group-closed kpi-col-group-edge-start">Closed<br>${escapeHtml(quarterTag)}</th>
          <th scope="col" class="kpi-col-group-closed kpi-col-group-edge-end">Avg<br>/ Qt</th>
        </tr>
      </thead>`
      : `<thead><tr><th scope="col" class="kpi-col-rank">#</th><th scope="col">Lead<br>Attorney</th>${totalCasesHead}<th scope="col">${pricedHead}</th>${newCasesHead}${avgNewMoHead}${closedQuarterHead}${avgClosedQtHead}${feePaidHead}<th scope="col">Total<br>Contracted</th><th scope="col">Est.<br>Collected</th><th scope="col">Avg<br>Flat Fee</th><th scope="col">Avg<br>Contrib<br>/ Mo</th></tr></thead>`;
    const table = `<div class="kpi-chart-detail">
      <table class="kpi-table kpi-chart-table kpi-table-stacked-heads kpi-attorney-fee-table">
        ${attorneyFeeColgroup}
        ${thead}
        <tbody>${body}${totalRow}</tbody>
      </table>
      ${noteHtml}
    </div>`;
    return chartBlock({
      focus: "attorney-flat-fee",
      helpId: "attorney-flat-fee",
      help: false,
      table
    });
  }

  function flatFeeByAttorneySectionHtml() {
    const { quarters, activeQ } = flatFeeAttorneyQuarterMeta();
    const card = flatFeeByAttorneyCardHtml();
    if (!card) return "";
    const asOf = (DATA.flatFeeByAttorney && DATA.flatFeeByAttorney.asOf) || "2026-11-23";
    const headHint = activeQ && activeQ.label ? String(activeQ.label) : "";
    const pillsHtml = flatFeeAttorneyQuarterPillsHtml(quarters, activeQ);
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-attorney-flat-fee" data-feedback-label="Fee Performance" id="data-attorney-flat-fee">
      ${statusCorner(true, asOf)}
      ${kpiHelpBtn("attorney-flat-fee")}
      ${kpiSectionStaticHead("Cases & Fees", headHint)}
      <div class="kpi-section-body">
        ${pillsHtml}
        <div class="data-chart-table-stack">${card}</div>
      </div>
    </section>`;
  }

  function dataTabProposedGoalsSectionHtml() {
    const card = goalsProposedGoalsTopHtml();
    if (!card) return "";
    return `<section class="kpi-section kpi-section-static kpi-section-data-proposed-goals" data-feedback-id="section-data-proposed-goals" data-feedback-label="Proposed Goals">
      <div class="kpi-section-body kpi-section-body-flush-top">
        <div class="kpi-work-goals-list kpi-work-goals-list-top">${card}</div>
      </div>
    </section>`;
  }

  function dataSectionRevenuePlanningHtml() {
    const body = rewardRevenueTargetBySeatTableHtml();
    if (!body) return "";
    return `<section class="kpi-section kpi-section-static kpi-section-data-revenue" data-feedback-id="section-data-revenue-planning" data-feedback-label="Revenue Planning">
      ${kpiSectionStaticHead("Revenue Planning", "Whole cases by cash target and seat")}
      <div class="kpi-section-body">${body}</div>
    </section>`;
  }

  function dataSectionGoalsCompensationHtml() {
    const mdCards = goalsMarkdownCardsHtml();
    const cards = mdCards && mdCards.length ? mdCards.join("") : "";
    return `<section class="kpi-section kpi-section-static kpi-section-work-goals kpi-section-data-comp" data-feedback-id="section-goals-comp" data-feedback-label="Goals and Compensation">
      ${kpiSectionStaticHead("Goals and Compensation", "Collection tiers and sales commission")}
      <div class="kpi-section-body kpi-goals-collections-body">
        ${goalsCollectionTiersCardHtml()}
        ${rewardScaleHtml()}
        ${cards ? `<div class="kpi-work-goals-list">${cards}</div>` : ""}
      </div>
    </section>`;
  }

  function practiceBucketOtherCriminalDisplayRows() {
    const pack = DATA.practiceBucketBreakdown || {};
    const oc = (DATA.practiceAreaPayTiming && DATA.practiceAreaPayTiming.otherCriminalSection) || {};
    const segmentRows = Array.isArray(oc.rows) ? oc.rows : [];
    const collBySegment = new Map();
    (Array.isArray(pack.otherCriminalSegments) ? pack.otherCriminalSegments : []).forEach(seg => {
      const key = String(seg.segment || "");
      if (key) collBySegment.set(key, seg);
    });
    return segmentRows.map(seg => {
      const coll = collBySegment.get(String(seg.segment || "")) || {};
      const priced = coll.priced == null ? null : Number(coll.priced) || 0;
      const overdue = coll.overdue == null ? null : Number(coll.overdue) || 0;
      return {
        area: seg.segment,
        subsegment: true,
        subsectionColor: "Other Criminal",
        cases: Number(seg.matters) || 0,
        priced,
        paying: Number(seg.payers) || 0,
        overdue,
        overdueAr: coll.overdueAr == null ? null : Number(coll.overdueAr) || 0,
        listedFee: coll.listedFee == null ? null : Number(coll.listedFee) || 0,
        netTrustPaid: coll.netTrustPaid == null ? null : Number(coll.netTrustPaid) || 0,
        trustBalance: coll.trustBalance == null ? null : Number(coll.trustBalance) || 0,
        avgCloseDays: null,
        closeDaysN: null
      };
    });
  }

  function practiceBucketBreakdownCardHtml() {
    const pack = DATA.practiceBucketBreakdown || {};
    const rawRows = Array.isArray(pack.rows) ? pack.rows : [];
    if (!rawRows.length) return "";
    const rows = [];
    rawRows.forEach(r => {
      if (String(r.area || "") === "Other Criminal") {
        practiceBucketOtherCriminalDisplayRows().forEach(sub => rows.push(sub));
        return;
      }
      rows.push(r);
    });
    const rollupRows = [...rawRows];
    const closeNorms = practiceBucketCloseDayNorms(rollupRows);
    const priorityPool = [
      ...rollupRows.filter(r => String(r.area || "") !== "Other Criminal"),
      ...rows.filter(r => r.subsegment && r.priced != null)
    ];
    const priorityRankByArea = practiceBucketRankBy(
      priorityPool,
      r => practiceBucketPriorityScore(r, closeNorms),
      true
    );
    const practiceBucketSortRank = r => priorityRankByArea.get(r.area) || 999;
    rows.sort((a, b) => {
      const pa = practiceBucketSortRank(a);
      const pb = practiceBucketSortRank(b);
      if (pa !== pb) return pa - pb;
      if (a.subsegment !== b.subsegment) return a.subsegment ? 1 : -1;
      return String(a.area || "").localeCompare(String(b.area || ""), "en-US", { sensitivity: "base" });
    });
    const fmtPct = (num, den) => (den > 0 ? `${((num / den) * 100).toFixed(1)}%` : "N/A");
    const totCases = rollupRows.reduce((s, r) => s + (Number(r.cases) || 0), 0);
    const totPriced = rollupRows.reduce((s, r) => s + (Number(r.priced) || 0), 0);
    const totPaying = rollupRows.reduce((s, r) => s + (Number(r.paying) || 0), 0);
    const totOverdue = rollupRows.reduce((s, r) => s + (Number(r.overdue) || 0), 0);
    const totFee = rollupRows.reduce((s, r) => s + (Number(r.listedFee) || 0), 0);
    const totNet = rollupRows.reduce((s, r) => s + (Number(r.netTrustPaid) || 0), 0);
    const totOverdueAr = rollupRows.reduce((s, r) => s + practiceBucketOverdueArDollars(r), 0);
    const maxOverdueAr = Math.max(
      1,
      ...rollupRows.map(practiceBucketOverdueArDollars),
      ...rows.filter(r => r.subsegment && r.overdueAr != null).map(r => Number(r.overdueAr) || 0)
    );
    const body = rows.map(r => {
      const isSub = !!r.subsegment;
      const subMetrics = isSub && r.priced != null;
      const cases = Number(r.cases) || 0;
      const priced = r.priced == null ? null : Number(r.priced) || 0;
      const paying = Number(r.paying) || 0;
      const overdue = r.overdue == null ? null : Number(r.overdue) || 0;
      const fee = r.listedFee == null ? null : Number(r.listedFee) || 0;
      const net = r.netTrustPaid == null ? null : Number(r.netTrustPaid) || 0;
      const overdueAr = subMetrics ? (Number(r.overdueAr) || 0) : (isSub ? 0 : practiceBucketOverdueArDollars(r));
      const overdueArCell = isSub && !subMetrics
        ? "—"
        : practiceBucketOverdueArMoneyCell(overdueAr, maxOverdueAr);
      const pricedPos = priced != null && priced > 0;
      const avgFeeVal = pricedPos ? fee / priced : "";
      const avgFee = isSub && !subMetrics
        ? "—"
        : (pricedPos ? practiceBucketTableMoneyHtml(Math.round(fee / priced)) : "$0");
      const feeExceedsListed = fee > 0 && net > fee * 1.001;
      const avgCollDenom = subMetrics && feeExceedsListed && paying > 0 ? paying : priced;
      const avgCollPos = avgCollDenom != null && avgCollDenom > 0;
      const avgFeeCollectedVal = avgCollPos ? net / avgCollDenom : "";
      const avgFeeCollected = isSub && !subMetrics
        ? "—"
        : (avgCollPos
          ? `<span title="Avg Fee Collected: Trust Paid Net ${escapeHtml(fmtMoney(net))} ÷ ${Number(avgCollDenom).toLocaleString("en-US")} ${feeExceedsListed && subMetrics ? "payers" : "priced cases"}.">${practiceBucketTableMoneyHtml(Math.round(net / avgCollDenom))}</span>`
          : "$0");
      const pctPack = practiceBucketListedFeePct(net, fee);
      const ratio = pctPack.ratio;
      const pctText = pctPack.text;
      const pctCell = isSub && !subMetrics ? "—" : practiceBucketFeePctCell(ratio, pctText);
      const odRate = practiceBucketOverdueRate(overdue, priced);
      const priorityScore = subMetrics || !isSub ? practiceBucketPriorityScore(r, closeNorms) : null;
      const priorityRank = priorityScore != null ? priorityRankByArea.get(r.area) : null;
      const priorityCell = priorityRank != null ? practiceBucketPriorityCell(priorityRank) : "—";
      const overdueHtml = overdue == null
        ? "—"
        : (overdue > 0 ? `<span class="kpi-negative-value">${overdue}</span>` : String(overdue));
      const payingOverdueCell = isSub && !subMetrics
        ? `${paying} / —`
        : `${paying} / ${overdueHtml}`;
      const payingOverdueSort = (overdue != null ? overdue : 0) + paying / 100000;
      const sortAttrs = [
        `data-sort-rank="${priorityRank != null ? priorityRank : ""}"`,
        `data-sort-score="${priorityScore != null ? priorityScore : ""}"`,
        `data-sort-0="${priorityRank != null ? priorityRank : ""}"`,
        `data-sort-1="${escapeHtml(String(r.area || ""))}"`,
        `data-sort-2="${cases}"`,
        `data-sort-3="${payingOverdueSort}"`,
        `data-sort-4="${odRate != null ? odRate : ""}"`,
        `data-sort-5="${avgFeeVal}"`,
        `data-sort-6="${avgFeeCollectedVal}"`,
        `data-sort-7="${ratio != null ? ratio : ""}"`,
        `data-sort-8="${overdueAr}"`
      ].join(" ");
      const rowClass = isSub ? ` class="kpi-practice-bucket-subrow"` : "";
      const areaName = isSub
        ? `<span class="kpi-practice-bucket-subname">${escapeHtml(r.area)}</span>`
        : escapeHtml(r.area);
      const odPctCell = isSub && !subMetrics ? "—" : (odRate != null ? fmtPct(overdue, priced) : "N/A");
      return `<tr${rowClass} ${sortAttrs}><td>${priorityCell}</td><td class="kpi-col-practice-area">${areaName}</td><td class="kpi-pb-nowrap">${cases}</td><td class="kpi-pb-nowrap kpi-pb-pay-od">${payingOverdueCell}</td><td class="kpi-pb-nowrap">${odPctCell}</td><td class="kpi-pb-nowrap">${avgFee}</td><td class="kpi-col-avg-fee-collected kpi-pb-nowrap">${avgFeeCollected}</td><td class="kpi-pb-nowrap">${pctCell}</td><td class="kpi-pb-nowrap">${overdueArCell}</td></tr>`;
    }).join("");
    const totAvgFee = totPriced > 0 ? practiceBucketTableMoneyHtml(Math.round(totFee / totPriced)) : "$0";
    const totPctText = fmtPct(totNet, totFee);
    const totOdRate = practiceBucketOverdueRate(totOverdue, totPriced);
    const totAvgFeeCollected =
      totPriced > 0 ? practiceBucketTableMoneyHtml(Math.round(totNet / totPriced)) : "$0";
    const totalRow = `<tr class="kpi-table-total"><td>—</td><td>Total</td><td class="kpi-pb-nowrap">${totCases}</td><td class="kpi-pb-nowrap kpi-pb-pay-od">${totPaying} / ${totOverdue}</td><td class="kpi-pb-nowrap">${totOdRate != null ? fmtPct(totOverdue, totPriced) : "N/A"}</td><td class="kpi-pb-nowrap">${totAvgFee}</td><td class="kpi-col-avg-fee-collected kpi-pb-nowrap">${totAvgFeeCollected}</td><td class="kpi-pb-nowrap">${totPctText}</td><td class="kpi-pb-nowrap">${practiceBucketTableMoneyHtml(totOverdueAr)}</td></tr>`;
    const pctFieldsNote = `% Of Fee Paid = Trust Paid Net ÷ Listed Fee. Listed Fee is the sum of MyCase listed flat fees for cases in the bucket. Trust Paid Net is case-link trust credits plus single-case blank-link credits minus client refunds and rejected eChecks from ledger_account_activity_report (29). % Overdue = Overdue accounts ÷ Priced cases. Overdue accounts are distinct matched accounts with Invoice Status Overdue on the 672-case export. Priced cases are matters in the bucket with listed flat fee above $0. Avg Fee Collected = Trust Paid Net ÷ Priced cases. Priority # collection score = 60% fee realization capped at 100%, 32% low % Overdue, 8% relative close speed, on each rollup bucket and Other Criminal charge row. When trust paid net exceeds listed fee on a row, priority realization uses listed fee ÷ trust paid net instead of a ratio above 100%.`;
    const scopeNote = pack.scopeNote ? `${pack.scopeNote} ` : "";
    const sourceNote = `${scopeNote}Source: case_list_report (15) and ledger (29) through 11/23/2026, plus Accounts_receivable_11-19-2026. Paying / Overdue counts cases with Trust Paid Net greater than $0 and overdue account count, not a percent. Total Overdue is overdue AR dollars on matched AR rows by bucket, pull 11/19/2026. Avg Fee = Listed Fee ÷ Priced cases. Avg Fee Collected = Trust Paid Net ÷ Priced cases. Heat on % Of Fee Paid and Total Overdue is background color only.`;
    const cols = [
      { label: "Priority", type: "practice-priority", initial: "none" },
      {
        label: "Practice Area",
        labelHtml:
          "<span class=\"kpi-pb-head-word\">Practice</span><br><span class=\"kpi-pb-head-word\">Area</span>",
        type: "text",
        noSort: true
      },
      { label: "Cases", type: "num" },
      {
        label: "Paying / Overdue",
        labelHtml: `Paying<br>/<br><span class="kpi-pb-head-word kpi-negative-value">Overdue</span>`,
        type: "num"
      },
      { label: "% Overdue", labelHtml: `%<br><span class="kpi-pb-head-word">Overdue</span>`, type: "num" },
      { label: "Avg Fee", labelHtml: `Avg<br>Fee`, type: "num" },
      {
        label: "Avg Fee Collected",
        labelHtml: `<span class="kpi-pb-head-word">Avg Fee</span><br><span class="kpi-pb-head-word">Collected</span>`,
        type: "num"
      },
      {
        label: "% Of Fee Paid",
        labelHtml: `<span class="kpi-pb-head-word">% Of Fee</span><br><span class="kpi-pb-head-word">Paid</span>${feePaidPctHeatScaleHtml()}`,
        type: "num"
      },
      {
        label: "Total Overdue",
        labelHtml: `<span class="kpi-pb-head-word">Total</span><br><span class="kpi-pb-head-word">Overdue</span>${practiceBucketOverdueArHeatScaleHtml()}`,
        type: "num"
      }
    ];
    const headCells = cols
      .map((c, idx) => {
        const labelMarkup = c.labelHtml || escapeHtml(c.label);
        if (c.noSort) {
          return `<th scope="col" class="kpi-pb-th-no-sort">${labelMarkup}</th>`;
        }
        const sortState = c.initial || "none";
        const ind = sortState === "descending" ? "↓" : sortState === "ascending" ? "↑" : "↕";
        return `<th scope="col" aria-sort="${sortState}"><button type="button" class="kpi-sort-btn" data-sort-col="${idx}" data-sort-type="${c.type}" aria-label="Sort ${c.label}"><span class="kpi-sort-label">${labelMarkup}</span><span class="kpi-sort-ind" aria-hidden="true">${ind}</span></button></th>`;
      })
      .join("");
    const table = `<div class="kpi-chart-detail kpi-practice-bucket-detail">
      <table class="kpi-table kpi-chart-table kpi-sortable-table kpi-practice-bucket-table">
        <colgroup>
          <col class="kpi-pb-col-priority" />
          <col class="kpi-pb-col-area" />
          <col class="kpi-pb-col-cases" />
          <col class="kpi-pb-col-paying" />
          <col class="kpi-pb-col-pct-od" />
          <col class="kpi-pb-col-avg-fee" />
          <col class="kpi-pb-col-avg-coll" />
          <col class="kpi-pb-col-pct-fee" />
          <col class="kpi-pb-col-overdue" />
        </colgroup>
        <thead><tr>${headCells}</tr></thead>
        <tbody>${body}${totalRow}</tbody>
      </table>
    </div>
    <div class="kpi-practice-table-foot">${kpiCollapsibleTableNotesHtml("Source and field definitions", [pctFieldsNote, sourceNote])}</div>`;
    return chartBlock({
      focus: "practice-bucket-fees",
      helpId: "practice-bucket-fees",
      table
    });
  }

  function practiceBucketBreakdownSectionHeadHtml() {
    const pack = DATA.practiceBucketBreakdown || {};
    const label = pack.label || "opens, paying or expected";
    const windowLabel = pack.window || (pack.asOf ? `through ${formatPulledMd(pack.asOf)}` : "");
    const hint = windowLabel
      ? `Realization, overdue share, and collection score on ${label}, ${windowLabel}`
      : `Realization, overdue share, and collection score on ${label}`;
    return kpiSectionStaticHead("Practice Area x Collections", hint);
  }

  function practiceBucketKpiSectionHtml() {
    const card = practiceBucketBreakdownCardHtml();
    const payTiming = leadSourcePracticePayTimingTableHtml();
    if (!card && !payTiming) return "";
    const asOf =
      (DATA.practiceAreaPayTiming && DATA.practiceAreaPayTiming.asOf)
      || (DATA.practiceBucketBreakdown && DATA.practiceBucketBreakdown.asOf)
      || "2026-11-23";
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-practice-bucket-kpi" data-feedback-label="Practice Area x Collections">
      ${statusCorner(true, asOf)}
      ${practiceBucketBreakdownSectionHeadHtml()}
      <div class="kpi-section-body">
        <div class="data-chart-table-stack kpi-practice-bucket-stack">
          ${card}
        </div>
        ${payTiming ? `<div class="data-chart-table-stack">${payTiming}</div>` : ""}
      </div>
    </section>`;
  }

  function forecastExpenseCoverageDialHtml() {
    const collectibleAnnual = 884981;
    const expensesAnnual = 960000;
    const collectible = collectibleAnnual / 4;
    const expenses = expensesAnnual / 4;
    const coverage = Math.min(1.15, collectible / expenses);
    const shortfall = expenses - collectible;
    const hit = collectible >= expenses;
    const gauge = halfMoonGauge(Math.min(1, coverage), "forecast-expense-coverage", {
      valueLabel: `${Math.round((collectible / expenses) * 100)}%`,
      endLabel: "100%",
      goalMark: 1,
      celebrate: hit
    });
    return `<button type="button" class="kpi-stat-card kpi-stat-gauge kpi-verified kpi-outdated" data-kpi-focus="financial" aria-label="Quarterly collectible forecast coverage of the quarterly expense run-rate">
      ${outdatedMark()}
      ${kpiHelpBtn("financial")}
      ${kpiStatKickerHtml("financial")}
      ${kpiMetricIconHtml("financial")}
      ${kpiCardTitle("Breakeven Forecast")}
      ${metricWithDeltaHtml(gauge, null)}
      <span class="kpi-stat-label">Quarterly expenses ${fmtMoney(expenses)}</span>
      ${hit
        ? '<span class="kpi-target-hit">Target reached</span>'
        : `<span class="kpi-stat-label kpi-negative-value">Coverage gap −${fmtMoney(shortfall)}</span>`}
      ${kpiRefMark("#09")}
    </button>`;
  }

  function forecastExpenseCoverageGoalCardHtml() {
    const collectibleAnnual = 884981;
    const expensesAnnual = 960000;
    const collectible = collectibleAnnual / 4;
    const expenses = expensesAnnual / 4;
    const coverage = Math.min(1.15, collectible / expenses);
    const shortfall = expenses - collectible;
    const hit = collectible >= expenses;
    const gauge = halfMoonGauge(Math.min(1, coverage), "forecast-expense-coverage", {
      valueLabel: `${Math.round((collectible / expenses) * 100)}%`,
      endLabel: "100%",
      goalMark: 1,
      celebrate: hit
    });
    return `<button type="button" class="kpi-goal-card kpi-stat-gauge kpi-verified kpi-outdated" data-kpi-focus="financial" aria-label="Quarterly collectible forecast coverage of the quarterly expense run-rate">
      ${outdatedMark()}
      ${kpiHelpBtn("financial")}
      ${kpiStatKickerHtml("financial")}
      ${kpiMetricIconHtml("financial")}
      ${kpiCardTitle("Breakeven Forecast")}
      ${metricWithDeltaHtml(gauge, null)}
      <span class="kpi-stat-label">Quarterly expenses ${fmtMoney(expenses)}</span>
      ${hit
        ? '<span class="kpi-target-hit">Target reached</span>'
        : `<span class="kpi-stat-label kpi-negative-value">Coverage gap −${fmtMoney(shortfall)}</span>`}
      ${kpiRefMark("#09")}
    </button>`;
  }

  function yelpBaselineData() {
    const y = DATA.yelpBaseline || {};
    const reviewsFromListing = Number((DATA.reviews || []).find(r => r.platform === "Yelp")?.count);
    const cv = y.caseValue || {};
    return {
      messages: Number(y.messages) || 0,
      calls: Number(y.calls) || 0,
      websiteVisits: Number(y.websiteVisits) || 0,
      reviews: Number.isFinite(reviewsFromListing) ? reviewsFromListing : (Number(y.reviews) || 0),
      reviewsTotal: Number(y.reviewsTotal != null ? y.reviewsTotal : (Number.isFinite(reviewsFromListing) ? reviewsFromListing : y.reviews)) || 0,
      reviewsJuly: Number(y.reviewsJuly) || 0,
      reviewsSeptember: Number(y.reviewsSeptember) || 0,
      reviewsOctober: Number(y.reviewsOctober) || 0,
      reviewsNovember: Number(y.reviewsNovember) || 0,
      reviewsPrior: Number(y.reviewsPrior) || 0,
      /* Goal progress uses calendar month from screenshot, not last-30 list length. */
      leads: Number(y.leads) || 0,
      julyLeads: Number(y.julyLeads) || 0,
      augustLeads: Number(y.augustLeads) || 0,
      septemberLeads: Number(y.septemberLeads) || 0,
      octoberLeads: Number(y.octoberLeads) || 0,
      todayLeads: Number(y.todayLeads) || 0,
      last30: y.last30 || null,
      messageCategories: Array.isArray(y.messageCategories) ? y.messageCategories : [],
      visiblyReplied: Number(y.visiblyReplied) || 0,
      responseStatusNotVisible: Number(y.responseStatusNotVisible) || 0,
      asOf: y.asOf || "",
      messagesAsOf: y.messagesAsOf || y.asOf || "",
      reviewsAsOf: y.reviewsAsOf || y.asOf || "",
      caseValue: {
        asOf: cv.asOf || y.asOf || "",
        contractedTotal: Number(cv.contractedTotal) || 0,
        contractedMean: Number(cv.contractedMean) || 0,
        trustCreditTotal: Number(cv.trustCreditTotal) || 0,
        signedWithFee: Number(cv.signedWithFee) || 0,
        spendForSigned: Number(cv.spendForSigned) || 0,
        costPerSigned: cv.costPerSigned != null ? Number(cv.costPerSigned) : null,
        byMonth: cv.byMonth || {}
      }
    };
  }

  function lsaAnswerPctForMonth(key) {
    const lsa = findLsaEfficiencyMonth(key);
    if (!lsa) return null;
    const leads = Number(lsa.leads) || 0;
    if (leads <= 0) return null;
    return Math.round(((Number(lsa.charged) || 0) / leads) * 100);
  }

  function answerRateChannelMonthRow(key) {
    const want = String(key || "").replace(/\*$/, "");
    return (DATA.channelMonths || []).find(r => {
      const m = String(r.month || "").replace(/\*$/, "");
      return m === want;
    }) || null;
  }

  function yelpMonthDialCounts(y) {
    if (!y) return { calls: 0, answered: null };
    const platformCalls = Number(y.calls) || 0;
    const hubspotCalls = Number(y.hubspotInboundCalls) || 0;
    const calls = platformCalls > 0 ? platformCalls : hubspotCalls;
    const answered = y.answeredCalls != null && Number.isFinite(Number(y.answeredCalls))
      ? Number(y.answeredCalls)
      : null;
    return { calls, answered };
  }

  function yelpAnswerPctForMonth(key, opts) {
    const allowFallback = !!(opts && opts.allowFallback);
    const want = String(key || "").replace(/\*$/, "");
    const yelpBy = (DATA.yelpBaseline && DATA.yelpBaseline.byMonth) || {};
    const y = yelpBy[want] || yelpBy[String(want).toLowerCase()] || null;
    const yelpFallbackPct =
      DATA.yelpBaseline && DATA.yelpBaseline.answerRate != null
        ? Math.round(Number(DATA.yelpBaseline.answerRate) * 100)
        : null;
    const { calls, answered } = yelpMonthDialCounts(y);
    if (calls > 0 && answered != null) {
      return Math.round((answered / calls) * 100);
    }
    if (allowFallback && calls > 0 && yelpFallbackPct != null) return yelpFallbackPct;
    return null;
  }

  function answerRateTrackLabel(status) {
    const st = status || {};
    if (st.state === "ready" && st.pct != null && Number.isFinite(st.pct)) return `${st.pct}%`;
    if (st.state === "outdated") return "Outdated";
    return "—";
  }

  function answerRateSearchStatus(key) {
    const want = String(key || "").replace(/\*$/, "");
    const cur = (DATA.phoneByMonth || {})[want];
    const pct = cur ? searchWeekdayAnswerPct(cur) : null;
    if (pct != null && Number.isFinite(pct)) return { pct, state: "ready" };
    const cm = answerRateChannelMonthRow(key);
    const phones = cur
      ? Number(cur.calls) || 0
      : cm && Number(cm.search) > 0
        ? Number(cm.search)
        : 0;
    if (phones > 0) return { pct: null, state: "outdated" };
    return { pct: null, state: "missing" };
  }

  function answerRateLsaStatus(key) {
    const pct = lsaAnswerPctForMonth(key);
    if (pct != null && Number.isFinite(pct)) return { pct, state: "ready" };
    const lsa = findLsaEfficiencyMonth(key);
    const leads = lsa ? Number(lsa.leads) || 0 : 0;
    const cm = answerRateChannelMonthRow(key);
    const cmLeads = cm && Number(cm.lsa) > 0 ? Number(cm.lsa) : 0;
    if (leads > 0 || cmLeads > 0) return { pct: null, state: "outdated" };
    return { pct: null, state: "missing" };
  }

  function answerRateYelpStatus(key) {
    const want = String(key || "").replace(/\*$/, "");
    const yelpBy = (DATA.yelpBaseline && DATA.yelpBaseline.byMonth) || {};
    const y = yelpBy[want] || yelpBy[String(want).toLowerCase()] || null;
    const pct = yelpAnswerPctForMonth(key);
    if (pct != null && Number.isFinite(pct)) return { pct, state: "ready" };
    const dial = yelpMonthDialCounts(y);
    const calls = dial.calls;
    const answered = dial.answered;
    const contacts = y ? Number(y.contacts) || 0 : 0;
    const hubspot = y ? Number(y.hubspotInboundCalls) || 0 : 0;
    const cm = answerRateChannelMonthRow(key);
    const cmYelp = cm && Number(cm.yelp) > 0 ? Number(cm.yelp) : 0;
    if (calls > 0 && answered == null) return { pct: null, state: "outdated" };
    if (hubspot > 0 || contacts > 0 || cmYelp > 0 || (y && y.contactsImplied)) {
      return { pct: null, state: "outdated" };
    }
    return { pct: null, state: "missing" };
  }

  /** Team Goals answer tile month: mean of Search, LSA, and Yelp when each has dial + answer data. No Yelp platform fallback unless opts.allowFallback. */
  function answerRateTileCombinedPct(key, opts) {
    const want = String(key || "").replace(/\*$/, "");
    const phone = (DATA.phoneByMonth || {})[want];
    const parts = [];
    if (phone) {
      const searchPct = searchWeekdayAnswerPct(phone);
      if (searchPct != null && Number.isFinite(searchPct)) parts.push(searchPct);
    }
    const lsaPct = lsaAnswerPctForMonth(want);
    if (lsaPct != null && Number.isFinite(lsaPct)) parts.push(lsaPct);
    const yelpPct = yelpAnswerPctForMonth(want, opts);
    if (yelpPct != null && Number.isFinite(yelpPct)) parts.push(yelpPct);
    if (!parts.length) return null;
    return Math.round(parts.reduce((sum, v) => sum + v, 0) / parts.length);
  }

  function answerRateRollingMonthKeys(endKey) {
    const order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const end = String(endKey || "").replace(/\*$/, "");
    const endIdx = order.indexOf(end);
    if (endIdx < 0) return [];
    const startIdx = Math.max(0, endIdx - 5);
    return order.slice(startIdx, endIdx + 1);
  }

  /** Rolling 6 Mo ending tile month. Yelp platform fallback allowed on history months. */
  function answerRateRolling6Pct(endKey) {
    const keys = answerRateRollingMonthKeys(endKey);
    const combined = [];
    keys.forEach(k => {
      const pct = answerRateTileCombinedPct(k, { allowFallback: true });
      if (pct != null && Number.isFinite(pct)) combined.push(pct);
    });
    if (!combined.length) return null;
    return Math.round(combined.reduce((sum, v) => sum + v, 0) / combined.length);
  }

  function answerRateYearAvgPct() {
    return answerRateRolling6Pct(periodToChannelMonth(DATA.period));
  }

  function answerRateGoalCardHtml(variant) {
    const topTeam = variant === "top-team";
    const key = periodToChannelMonth(DATA.period);
    const phone = DATA.phoneByMonth || {};
    const cur = phone[key];
    const target = (DATA.phoneIntake && DATA.phoneIntake.targetPct) || 80;
    const searchSt = answerRateSearchStatus(key);
    const lsaSt = answerRateLsaStatus(key);
    const yelpSt = answerRateYelpStatus(key);
    const pct = answerRateTileCombinedPct(key);
    const roll6 = answerRateRolling6Pct(key);
    const ready = pct != null && Number.isFinite(pct);
    const roll6Ready = roll6 != null && Number.isFinite(roll6);
    const displayPct = ready ? pct : null;
    const displayReady = displayPct != null && Number.isFinite(displayPct);
    const hit = displayReady && displayPct >= target;
    const outdatedNames = [
      searchSt.state === "outdated" ? "Search" : null,
      lsaSt.state === "outdated" ? "LSA" : null,
      yelpSt.state === "outdated" ? "Yelp" : null
    ].filter(Boolean);
    const outdatedNote = outdatedNames.length
      ? `<p class="kpi-work-goal-note">Outdated: ${outdatedNames.join(", ")}. Pull dial and answer fields before using a combined %.</p>`
      : "";
    const heroMissingNote = !displayReady
      ? `<p class="kpi-work-goal-note">No combined % on file for this month. Refresh Search Call details, LSA inbox, and Yelp answered ÷ calls when those channels ran.</p>`
      : "";
    const monthCalls = cur ? Number(cur.calls) : null;
    const missed = cur ? Number(cur.missed) : null;
    const missedReady = missed != null && Number.isFinite(missed) && monthCalls > 0;
    const answerValue = displayReady ? `${displayPct}%` : "—";
    const answerAsOf = resolveTileAsOf("answer-rate");
    const ariaMissed = missedReady ? `${missed} Search phones missed` : "Search missed unavailable";
    const gaugeScalePct = 100;
    const gauge = displayReady
      ? halfMoonGauge(Math.min(1, displayPct / gaugeScalePct), "answer-rate", {
          valueLabel: `${displayPct}%`,
          endLabel: "100%",
          goalMark: target / gaugeScalePct,
          goalLabel: `${target}%`,
          warmUntilPct: target,
          scaleEndPct: gaugeScalePct,
          celebrate: hit
        })
      : `<span class="kpi-stat-val">—</span>`;
    const freshClass = periodFreshClass(true, true, answerValue, "answer-rate", answerAsOf);
    const freshMark = periodFreshMark(true, true, answerValue, answerAsOf, null, "answer-rate");
    const help = kpiHelpBtn("answer-rate");
    const track = goalTrackRows([
      ["Rolling 6 Mo", actualGoalCell(roll6Ready ? `${roll6}%` : "—", `${target}%`)],
      ["Search", actualGoalCell(answerRateTrackLabel(searchSt), `${target}%`)],
      ["LSA", actualGoalCell(answerRateTrackLabel(lsaSt), `${target}%`)],
      ["Yelp", actualGoalCell(answerRateTrackLabel(yelpSt), `${target}%`)]
    ]);
    const hitHtml = hit ? '<span class="kpi-target-hit">Target reached</span>' : "";
    const aria = `Answer rate combined ${ready ? pct + "%" : "not on file"} · Search ${answerRateTrackLabel(searchSt)} · LSA ${answerRateTrackLabel(lsaSt)} · Yelp ${answerRateTrackLabel(yelpSt)} · ${ariaMissed} · rolling 6 Mo ${roll6Ready ? roll6 + "%" : "—"} · goal ${target}%`;
    if (topTeam) {
      return `<button type="button" class="kpi-goal-card kpi-stat-answer-rate kpi-team-goal-tile${freshClass}${!hit && displayReady ? " kpi-stat-attention" : ""}" data-kpi-focus="answer-rate" aria-label="${aria}">
      ${kpiTeamGoalCardTitle("Answer Rate")}
      <div class="kpi-goal-visual">
        ${metricWithDeltaHtml(gauge, null)}
        ${heroActualGoalLabel(answerValue, `${target}%`)}
      </div>
      ${track}
      ${outdatedNote}
      ${heroMissingNote}
      ${hitHtml}
      ${kpiTeamGoalTileFoot(freshMark, help)}
      ${kpiRefMark("#21")}
    </button>`;
    }
    return `<button type="button" class="kpi-goal-card kpi-stat-answer-rate${freshClass}${!hit && displayReady ? " kpi-stat-attention" : ""}" data-kpi-focus="answer-rate" aria-label="${aria}">
      ${freshMark}
      ${help}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Answer Rate")}
        ${metricWithDeltaHtml(gauge, null)}
        ${heroActualGoalLabel(answerValue, `${target}%`)}
      </div>
      ${track}
      ${outdatedNote}
      ${heroMissingNote}
      ${hitHtml}
      ${sourceFootnote("answer-rate")}
      ${kpiRefMark("#21")}
    </button>`;
  }

  function collectionsRateGoalCardHtml() {
    const rolling = firmFeeRealizationRolling6Pct();
    const ytdPct = firmFeeRealizationYtdDlPct();
    const closedPct = firmFeeRealizationClosedPricedPct();
    const target = collectionRateGoalPct();
    const rollReady = rolling != null && Number.isFinite(rolling);
    const ready = rollReady;
    const hit = rollReady && rolling >= target;
    const value = rollReady ? `${rolling}%` : "—";
    const asOf = resolveTileAsOf("collections-goals")
      || (DATA.collectionGoals && DATA.collectionGoals.asOf)
      || (DATA.flatFeeByAttorney && DATA.flatFeeByAttorney.asOf)
      || "";
    const freshClass = periodFreshClass(true, ready, value, "collections-goals", asOf);
    const gaugeScalePct = 100;
    const gauge = rollReady
      ? halfMoonGauge(Math.min(1, rolling / gaugeScalePct), "collection-rate", {
          valueLabel: `${rolling}%`,
          endLabel: "100%",
          goalMark: target / gaugeScalePct,
          goalLabel: `${target}%`,
          celebrate: hit,
          warmUntilPct: 75,
          scaleEndPct: gaugeScalePct
        })
      : `<span class="kpi-stat-val">—</span>`;
    const rollTrack = rollReady ? formatActualPart(`${rolling}%`) : "—";
    const closedTrack =
      closedPct != null && Number.isFinite(closedPct) ? formatActualPart(`${closedPct}%`) : "—";
    const ytdTrack = ytdPct != null && Number.isFinite(ytdPct) ? formatActualPart(`${ytdPct}%`) : "—";
    const collFreshMark = periodFreshMark(true, ready, value, asOf, null, "collections-goals");
    return `<button type="button" class="kpi-goal-card kpi-stat-collection-rate kpi-team-goal-tile${freshClass}${!hit && ready ? " kpi-stat-attention" : ""}" data-kpi-focus="collections-goals" aria-label="Collections rate six month rolling average ${value} · goal ${target} percent">
      ${kpiTeamGoalCardTitle("Collections Rate")}
      <div class="kpi-goal-visual">
        ${metricWithDeltaHtml(gauge, null)}
      </div>
      ${goalTrackRows([
        ["6mo rolling avg", rollTrack, "actual"],
        ["Closed Cases", closedTrack, "actual"],
        ["YTD", ytdTrack, "actual"]
      ])}
      ${hit ? '<span class="kpi-target-hit">Target reached</span>' : ""}
      ${kpiTeamGoalTileFoot(collFreshMark, kpiHelpBtn("collections-goals"))}
    </button>`;
  }

  function yelpSingleCountHtml(n, label) {
    const value = n == null || n === "" ? "—" : String(n);
    const labelText = label ? String(label) : "";
    const aria = labelText ? `${value} ${labelText}` : value;
    const labelHtml = labelText
      ? `<span class="kpi-yelp-dual-l">${escapeHtml(labelText)}</span>`
      : "";
    return `<div class="kpi-yelp-single" role="img" aria-label="${escapeHtml(aria)}">
      <span class="kpi-yelp-dual-n">${escapeHtml(value)}</span>
      ${labelHtml}
    </div>`;
  }

  function reviewProfileByPlatform(name) {
    const rows = DATA.reviews || [];
    const want = String(name || "").toLowerCase();
    return rows.find(r => String(r.platform || "").toLowerCase() === want) || null;
  }

  function reviewProfileMonthNew(profile, key) {
    if (!profile || !key) return null;
    const by = profile.newByMonth || {};
    if (!Object.prototype.hasOwnProperty.call(by, key)) return null;
    const v = by[key];
    if (v == null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function yelpMonthReviewsCount(y, key) {
    const yelpProfile = reviewProfileByPlatform("Yelp");
    const fromProfile = reviewProfileMonthNew(yelpProfile, key);
    if (fromProfile != null) return fromProfile;
    if (key === "Jun") return y.reviewsJune != null ? Number(y.reviewsJune) || 0 : null;
    if (key === "Jul") return y.reviewsJuly != null ? Number(y.reviewsJuly) || 0 : null;
    if (key === "Aug") return y.reviewsAugust != null ? Number(y.reviewsAugust) || 0 : null;
    if (key === "Sep") return y.reviewsSeptember != null ? Number(y.reviewsSeptember) || 0 : null;
    if (key === "Oct") return y.reviewsOctober != null ? Number(y.reviewsOctober) || 0 : null;
    if (key === "Nov") return y.reviewsNovember != null ? Number(y.reviewsNovember) || 0 : null;
    if (key === "Dec") return y.reviewsDecember != null ? Number(y.reviewsDecember) || 0 : null;
    return null;
  }

  function yelpMonthLeadsCount(y, key) {
    const by = (DATA.yelpBaseline && DATA.yelpBaseline.byMonth && DATA.yelpBaseline.byMonth[key]) || null;
    if (by && by.contacts != null) return Number(by.contacts) || 0;
    if (key === "Oct") return Number(y.octoberLeads) || 0;
    if (key === "Sep") return Number(y.septemberLeads) || 0;
    if (key === "Aug") return Number(y.augustLeads) || 0;
    if (key === "Jul") return Number(y.julyLeads) || 0;
    return null;
  }

  function reviewMonthAddLabel(n) {
    if (n == null) return "—";
    const v = Number(n);
    if (!Number.isFinite(v)) return "—";
    if (v > 0) return `+${v}`;
    return String(v);
  }

  /** 2026 average of new reviews per month. Yelp plus Google. A month counts only when both are known. */
  function yelpMonthlyNewAverage() {
    const yelpProfile = reviewProfileByPlatform("Yelp");
    const gbpProfile = reviewProfileByPlatform("Google Business Profile");
    const order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const vals = [];
    for (const m of order) {
      const yelpN = reviewProfileMonthNew(yelpProfile, m);
      const gbpN = reviewProfileMonthNew(gbpProfile, m);
      if (yelpN == null || gbpN == null) continue;
      vals.push(yelpN + gbpN);
    }
    if (!vals.length) return null;
    return vals.reduce((sum, v) => sum + v, 0) / vals.length;
  }

  function yelpMonthlyReviewGoal() {
    const avg = yelpMonthlyNewAverage();
    if (avg == null || !Number.isFinite(avg)) return 1;
    return Math.ceil(avg);
  }

  const REVIEWS_MONTHLY_NEW_GOAL = 2;

  function reviewsPlatformShortName(platformName) {
    const p = String(platformName || "");
    if (/google/i.test(p)) return "Google";
    if (/yelp/i.test(p)) return "Yelp";
    if (/apple/i.test(p)) return "Apple";
    return p.split(/\s/)[0] || p;
  }

  function reviewsMonthNewForPlatform(platformName, profile, y, monthKey) {
    if (/yelp/i.test(platformName)) return yelpMonthReviewsCount(y, monthKey);
    return reviewProfileMonthNew(profile, monthKey);
  }

  function reviewsGoalChannelTrackRows(y, monthKey, monthName, goal) {
    const specs = [
      { platform: "Yelp", profile: reviewProfileByPlatform("Yelp") },
      { platform: "Google Business Profile", profile: reviewProfileByPlatform("Google Business Profile") },
      { platform: "Apple Maps", profile: reviewProfileByPlatform("Apple Maps") }
    ];
    const rows = [];
    specs.forEach(spec => {
      const raw = reviewsMonthNewForPlatform(spec.platform, spec.profile, y, monthKey);
      if (raw == null || !Number.isFinite(Number(raw))) return;
      const n = Number(raw);
      if (n <= 0) return;
      const label = reviewsPlatformShortName(spec.platform);
      const tip = `${label} new reviews in ${monthName} vs ${goal} per month`;
      rows.push([label, actualGoalCell(String(n), String(goal), tip), "actual"]);
    });
    return rows;
  }

  function reviewsMonthNewHeroTotal(y, monthKey) {
    const specs = [
      { platform: "Yelp", profile: reviewProfileByPlatform("Yelp") },
      { platform: "Google Business Profile", profile: reviewProfileByPlatform("Google Business Profile") },
      { platform: "Apple Maps", profile: reviewProfileByPlatform("Apple Maps") }
    ];
    let sum = 0;
    let anyPositive = false;
    specs.forEach(spec => {
      const raw = reviewsMonthNewForPlatform(spec.platform, spec.profile, y, monthKey);
      if (raw == null || !Number.isFinite(Number(raw))) return;
      const n = Number(raw);
      if (n > 0) {
        sum += n;
        anyPositive = true;
      }
    });
    return anyPositive ? sum : null;
  }

  function yelpReviewsGoalCardHtml() {
    const monthlyGoal = REVIEWS_MONTHLY_NEW_GOAL;
    const y = yelpBaselineData();
    const yelpProfile = reviewProfileByPlatform("Yelp");
    const gbpProfile = reviewProfileByPlatform("Google Business Profile");
    const key = periodToChannelMonth(DATA.period);
    const monthNames = {
      Jun: "June",
      Jul: "July",
      Aug: "August",
      Sep: "September",
      Oct: "October",
      Nov: "November",
      Dec: "December"
    };
    const monthName = monthNames[key] || key || "Month";
    const channelRows = reviewsGoalChannelTrackRows(y, key, monthName, monthlyGoal);
    const heroTotal = reviewsMonthNewHeroTotal(y, key);
    const heroReady = heroTotal != null;
    const heroValue = heroReady ? String(heroTotal) : "—";
    const asOfCandidates = [
      y.reviewsAsOf,
      y.asOf,
      yelpProfile && yelpProfile.asOf,
      gbpProfile && gbpProfile.asOf
    ].filter(Boolean);
    const yelpAsOf = resolveTileAsOf("yelp", asOfCandidates[0] || "");
    const freshClass = periodFreshClass(heroReady, heroReady, heroValue, "yelp", yelpAsOf);
    const channelAria = channelRows.length
      ? channelRows.map(row => String(row[0])).join(" · ")
      : "no new reviews this month";
    return `<button type="button" class="kpi-goal-card kpi-stat-yelp-single${freshClass}" data-kpi-focus="yelp" aria-label="Reviews ${monthName} ${heroValue} new · goal ${monthlyGoal} per channel · ${escapeHtml(channelAria)}">
      ${periodFreshMark(heroReady, heroReady, heroValue, yelpAsOf, null, "yelp")}
      ${kpiHelpBtn("yelp")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Reviews")}
        ${yelpSingleCountHtml(heroReady ? heroTotal : null, "")}
      </div>
      ${channelRows.length ? goalTrackRows(channelRows) : ""}
      ${kpiRefMark("#17")}
    </button>`;
  }

  function yelpLeadsGoalCardHtml() {
    const y = yelpBaselineData();
    const key = periodToChannelMonth(DATA.period);
    const monthNames = { Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November" };
    const monthName = monthNames[key] || key || "Month";
    const monthLeads = yelpMonthLeadsCount(y, key);
    /* Hero = calendar month · Kate 10/17/2026. Last 30 row removed · Kate 10/18/2026. */
    const leadsN = monthLeads != null
      ? Number(monthLeads)
      : (y.leads != null ? Number(y.leads) : null);
    const monthLeadsLabel = monthLeads == null ? "—" : String(monthLeads);
    const signedTotalLabel = y.caseValue.contractedTotal
      ? fmtMoney(y.caseValue.contractedTotal)
      : "—";
    const costSigned = y.caseValue.costPerSigned != null
      ? fmtMoney(y.caseValue.costPerSigned)
      : "—";
    const leadsAsOf = resolveTileAsOf("yelp-leads") || y.messagesAsOf || y.asOf || y.caseValue.asOf;
    const leadsValue = leadsN == null ? "—" : String(leadsN);
    const freshClass = periodFreshClass(true, true, leadsValue, "yelp-leads", leadsAsOf);
    return `<button type="button" class="kpi-goal-card kpi-stat-yelp-single${freshClass}" data-kpi-focus="yelp-leads" aria-label="Yelp Leads ${leadsValue} · ${monthName} ${monthLeadsLabel} · signed fees ${signedTotalLabel}">
      ${periodFreshMark(true, true, leadsValue, leadsAsOf, null, "yelp-leads")}
      ${kpiHelpBtn("yelp-leads")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Yelp Leads")}
        ${yelpSingleCountHtml(leadsN, "Leads")}
      </div>
      ${goalTrackRows([
        [monthName, monthLeadsLabel],
        ["Signed fees", signedTotalLabel],
        ["Cost / signed", costSigned]
      ])}
      ${kpiRefMark("#17")}
    </button>`;
  }

  function financialBreakdownTilesHtml() {
    /* Avg Case Value staged 09/10/2026 · DASHBOARD-STAGING.md */
    const tiles = []
      .filter(Boolean)
      .map(html => `<div class="kpi-tile-with-projects">${html}</div>`)
      .join("");
    if (!tiles) return "";
    return `<section class="kpi-section kpi-section-static" data-feedback-id="section-financial-breakdown-tiles" data-feedback-label="Financial Breakdown">
      ${kpiSectionStaticHead("Financial Breakdown")}
      <div class="kpi-section-body">
        <div class="kpi-goals-layout">
          <div class="kpi-stat-grid kpi-tiles-4">${tiles}</div>
        </div>
      </div>
    </section>`;
  }

  /** Baseline tracked click→call % for hidden-phone estimates. */
  function clickToCallBaselinePct() {
    const g = DATA.digitalGoals || {};
    const n = g.clickToCallBaseline != null ? Number(g.clickToCallBaseline) : Number(g.clickToCall);
    return Number.isFinite(n) && n > 0 ? n : 20;
  }

  /** Hidden-phone estimate from clicks × baseline − tracked phones. */
  function hiddenPhoneEstimate(clicks, phones, baselinePct) {
    const c = clicks != null ? Number(clicks) : null;
    const p = phones != null ? Number(phones) : null;
    const b = baselinePct != null ? Number(baselinePct) : clickToCallBaselinePct();
    if (c == null || !(c > 0) || p == null || !Number.isFinite(p) || !Number.isFinite(b) || !(b > 0)) {
      return { ratio: null, estPhones: null, hidden: null, baselinePct: b };
    }
    const ratio = (p / c) * 100;
    const estPhones = Math.round(c * (b / 100));
    const hidden = Math.max(0, estPhones - Math.round(p));
    return { ratio, estPhones, hidden, baselinePct: b };
  }

  /** User-visible when Impr/clicks use a Campaign report window, not the calendar tile month. */
  function funnelAdsImprClicksFootnote(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const pack = (DATA.funnelAds && DATA.funnelAds[key]) || {};
    if (!pack.imprClicksWindow) return "";
    const report = pack.imprClicksReport ? `${pack.imprClicksReport} ` : "";
    const tile = key === "Dec" ? "Dec*" : key;
    let line = `Search Impr and clicks: ${report}${pack.imprClicksWindow}.`;
    if (pack.imprClicksNotCalendar) {
      line += ` Not ${tile.replace(/\*/, "")} 1–31 calendar.`;
    }
    if (pack.phonesWindow) {
      line += ` Phones: ${pack.phonesWindow}.`;
    } else if (pack.imprClicksNotCalendar) {
      line += " Phones and spend use Call details and billing windows in Sources.";
    }
    return line;
  }

  function funnelAdsImprClicksFootnoteHtml(monthKey) {
    const text = funnelAdsImprClicksFootnote(monthKey);
    if (!text) return "";
    return `<p class="data-inline-note kpi-funnel-impr-window">${escapeHtml(text)}</p>`;
  }

  /** Tile-month digital quality metrics for the four October digital goals. */
  function computeDigitalQualityMetrics(abbrev) {
    const key = String(abbrev || "").replace(/\*$/, "");
    const ads = (DATA.funnelAds && DATA.funnelAds[key]) || {};
    const ch = findChannelMonthRow(key);
    const cls = findCasesLeadsSpendRow(key);
    const impressions = ads.impressions != null ? Number(ads.impressions) : null;
    const clicks = ads.clicks != null ? Number(ads.clicks) : null;
    /* Click → call / Search phones = funnelAds.phoneCalls from Call details only. Null = no data. Never invent 0. Kate 11/06/2026. */
    const phones = ads.phoneCalls != null ? Number(ads.phoneCalls) : null;
    const ppcForms = hubspotFormSubmitsForPpcMonth(key);
    const hubspotForms = ppcForms.known
      ? ppcForms.count
      : ch && ch.hubspotForms != null
        ? Number(ch.hubspotForms) || 0
        : ch && ch.hubspot != null
          ? Number(ch.hubspot) || 0
          : null;
    const searchPaid = searchPaidLeadCount(ch, key);
    const searchContacts = searchPaid.known
      ? searchPaid.count
      : phones != null || hubspotForms != null
        ? (Number(phones) || 0) + (Number(hubspotForms) || 0)
        : null;
    let searchSpend = ads.searchSpendLock != null ? Number(ads.searchSpendLock) : null;
    if (searchSpend == null && ch && ch.searchSpend != null) searchSpend = Number(ch.searchSpend);
    /* Avg $/case media = Search + LSA from casesLeadsSpend + Yelp when on channelMonths. */
    const adsSpendPart = cls && cls.adsSpend != null ? Number(cls.adsSpend) : null;
    const lsaSpendPart = cls && cls.lsaSpend != null ? Number(cls.lsaSpend) : null;
    const lsaLeads = ch && ch.lsa != null ? Number(ch.lsa) || 0 : 0;
    const lsaSpendMissing = lsaLeads > 0 && lsaSpendPart == null;
    const yelpSpendPart = ch && ch.yelpSpend != null ? Number(ch.yelpSpend) || 0 : 0;
    let mediaSpend = null;
    if (!lsaSpendMissing && (adsSpendPart != null || lsaSpendPart != null)) {
      mediaSpend = (Number(adsSpendPart) || 0) + (Number(lsaSpendPart) || 0);
      if (yelpSpendPart > 0) mediaSpend += yelpSpendPart;
    } else if (!lsaSpendMissing && cls && cls.spend != null) {
      mediaSpend = Number(cls.spend);
      if (yelpSpendPart > 0) mediaSpend += yelpSpendPart;
    }
    const cases = cls && cls.cases != null ? Number(cls.cases) : null;
    const ctr = impressions != null && impressions > 0 && clicks != null
      ? (clicks / impressions) * 100
      : null;
    const clickToCall = clicks != null && clicks > 0 && phones != null
      ? (phones / clicks) * 100
      : null;
    const costPerPhone =
      searchContacts != null && searchContacts > 0 && searchSpend != null
        ? searchSpend / searchContacts
        : null;
    const costPerClient = cases != null && cases > 0 && mediaSpend != null
      ? mediaSpend / cases
      : null;
    const hid = hiddenPhoneEstimate(clicks, phones, clickToCallBaselinePct());
    return {
      ctr,
      clickToCall,
      costPerPhone,
      costPerClient,
      impressions,
      clicks,
      phones,
      hubspotForms,
      searchContacts,
      lsaLeads,
      searchSpend,
      adsSpend: adsSpendPart,
      lsaSpend: lsaSpendPart,
      yelpSpend: yelpSpendPart > 0 ? yelpSpendPart : null,
      mediaSpend,
      cases,
      estPhones: hid.estPhones,
      hiddenPhones: hid.hidden,
      baselinePct: hid.baselinePct
    };
  }

  /** Avg $/case track rows · Search + LSA + Yelp ÷ new Clients. */
  function avgCostPerCaseTrackHtml(metrics) {
    const m = metrics || {};
    if (m.costPerClient == null || m.mediaSpend == null || m.cases == null) return "";
    const money = n => n == null || !Number.isFinite(Number(n)) ? "—" : fmtMoney(Number(n));
    return goalTrackRows([
      ["Search", money(m.adsSpend != null ? m.adsSpend : m.searchSpend)],
      ["LSA", money(m.lsaSpend)],
      ["Yelp", money(m.yelpSpend)],
      ["Cases", String(m.cases)]
    ]);
  }

  /** GA4 website funnel · users ÷ views for the tile month when on file. */
  function websiteCtrForMonth(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const pack = DATA.gaWebsiteFunnel;
    if (!pack || !pack.byMonth) return null;
    const row = pack.byMonth[key];
    if (!row) return null;
    const views = row.views != null ? Number(row.views) : null;
    const users = row.users != null ? Number(row.users) : null;
    if (views == null || users == null || !(views > 0) || !(users >= 0)) return null;
    return {
      views,
      users,
      ctr: (users / views) * 100
    };
  }

  /** Yelp Ad Analytics clicks + impressions for the tile month when on file. */
  function yelpAdAnalyticsForMonth(monthKey) {
    const key = String(monthKey || "").replace(/\*$/, "");
    const y = DATA.yelpBaseline || {};
    const clicksMap = y.adClicksByMonth || {};
    const imprMap = y.adImpressionsByMonth || {};
    let clicks = clicksMap[key] != null ? Number(clicksMap[key]) : null;
    let impressions = imprMap[key] != null ? Number(imprMap[key]) : null;
    if ((clicks == null || impressions == null) && key === "Oct" && y.octAdAnalytics) {
      if (clicks == null && y.octAdAnalytics.clicks != null) clicks = Number(y.octAdAnalytics.clicks);
      if (impressions == null && y.octAdAnalytics.impressions != null) impressions = Number(y.octAdAnalytics.impressions);
    }
    if ((clicks == null || impressions == null) && key === "Sep" && y.sepAdAnalytics) {
      if (clicks == null && y.sepAdAnalytics.clicks != null) clicks = Number(y.sepAdAnalytics.clicks);
      if (impressions == null && y.sepAdAnalytics.impressions != null) impressions = Number(y.sepAdAnalytics.impressions);
    }
    if (clicks == null || impressions == null || !(impressions > 0) || !(clicks >= 0)) return null;
    return {
      clicks,
      impressions,
      ctr: (clicks / impressions) * 100
    };
  }

  /** CTR tile channel rows · percent only · Search owns the goal pair above. */
  function ctrChannelTrackRows(metrics, monthKey) {
    const m = metrics || {};
    if (m.ctr == null) return [];
    const key = String(monthKey || periodToChannelMonth(DATA.period) || "").replace(/\*$/, "");
    const searchPct = `${Math.round(m.ctr * 10) / 10}%`;
    const rows = [["Search", searchPct]];
    const site = websiteCtrForMonth(key);
    rows.push(["Website", site ? `${Math.round(site.ctr * 10) / 10}%` : "—"]);
    const yelp = yelpAdAnalyticsForMonth(key);
    if (yelp) {
      rows.push(["Yelp Ads", `${Math.round(yelp.ctr * 10) / 10}%`]);
    }
    return rows;
  }

  function searchCtrHealthMetricCardHtml() {
    const key = periodToChannelMonth(DATA.period);
    const m = computeDigitalQualityMetrics(key);
    const g = DATA.digitalGoals || { ctr: 4 };
    const ctrReady = m.ctr != null && Number.isFinite(m.ctr);
    const searchPct = ctrReady ? `${Math.round(m.ctr * 10) / 10}%` : "—";
    const goalPct = `${g.ctr}%`;
    const asOf = resolveTileAsOf("dg-ctr");
    const freshClass = periodFreshClass(ctrReady, ctrReady, searchPct, "dg-ctr", asOf);
    const track = ctrReady ? goalTrackRows(ctrChannelTrackRows(m, key)) : "";
    const alertClass = ctrReady && m.ctr < g.ctr ? " kpi-stat-attention" : "";
    return `<button type="button" class="kpi-goal-card${freshClass}${alertClass}" data-kpi-focus="dg-ctr" aria-label="CTR ${searchPct} · goal ${goalPct}">
      ${periodFreshMark(ctrReady, ctrReady, searchPct, asOf, null, "dg-ctr")}
      ${kpiHelpBtn("dg-ctr")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("CTR")}
        ${heroActualGoalLabel(searchPct, goalPct)}
      </div>
      ${track}
      ${funnelAdsImprClicksFootnoteHtml(key)}
      ${kpiRefMark("dg-ctr")}
    </button>`;
  }

  function directContactToSignedHealthMetricCardHtml() {
    const pack = salesFunnelContactsToSignedPack();
    const roll = contactToCaseRolling6MoPack();
    const g = DATA.digitalGoals || {};
    const goal = Number(g.contactToCase) || 20;
    const ready = pack.ready && pack.pct != null && Number.isFinite(pack.pct);
    const value = ready ? pack.label : "—";
    const goalPct = `${goal}%`;
    const asOf = resolveTileAsOf("dg-contact-case") || resolveTileAsOf("sales-cost-funnel");
    const freshClass = periodFreshClass(true, ready, value, "dg-contact-case", asOf);
    const hit = ready && pack.pct >= goal;
    const fmtVol = n => Math.round(Number(n) || 0).toLocaleString("en-US");
    const rollRow =
      roll.ready && roll.label
        ? ["Rolling 6 Mo", actualGoalCell(roll.label, goalPct)]
        : ["Rolling 6 Mo", "—"];
    const track = ready
      ? goalTrackRows([
        ["Rate", actualGoalCell(value, goalPct)],
        rollRow,
        ["Direct contacts", fmtVol(pack.contacts), "actual"],
        ["Signed cases", fmtVol(pack.cases), "actual"]
      ].filter(Boolean))
      : "";
    const alertClass = ready && !hit ? " kpi-stat-attention" : "";
    return `<button type="button" class="kpi-goal-card kpi-stat-word-metric${freshClass}${alertClass}" data-kpi-focus="dg-contact-case" aria-label="Contact to case ${value} · team goal ${goalPct} · May through November all channels">
      ${periodFreshMark(true, ready, value, asOf, null, "dg-contact-case")}
      ${kpiHelpBtn("dg-contact-case")}
      <span class="kpi-stat-id kpi-digital-goal-head">Contact → Case</span>
      ${track}
      ${hit ? '<span class="kpi-target-hit">Target reached</span>' : ""}
      ${kpiRefMark("dg-contact-case")}
    </button>`;
  }

  function clickToCallHealthMetricCardHtml() {
    const key = periodToChannelMonth(DATA.period);
    const m = computeDigitalQualityMetrics(key);
    const goal = (DATA.digitalGoals && DATA.digitalGoals.clickToCall) || 15;
    const ready = m.clickToCall != null && Number.isFinite(m.clickToCall);
    const shown = ready ? `${Math.round(m.clickToCall * 10) / 10}%` : "—";
    const goalPct = `${goal}%`;
    const asOf = resolveTileAsOf("dg-click-call");
    const freshClass = periodFreshClass(ready, ready, shown, "dg-click-call", asOf);
    const track = clickToCallPlatformTrackHtml(m, key);
    const alertClass = ready && m.clickToCall < goal ? " kpi-stat-attention" : "";
    return `<button type="button" class="kpi-goal-card${freshClass}${alertClass}" data-kpi-focus="dg-click-call" aria-label="Click to call ${shown} · goal ${goalPct}">
      ${periodFreshMark(ready, ready, shown, asOf, null, "dg-click-call")}
      ${kpiHelpBtn("dg-click-call")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Click to Call")}
        ${heroActualGoalLabel(shown, goalPct)}
      </div>
      ${track}
      ${funnelAdsImprClicksFootnoteHtml(key)}
      ${kpiRefMark("dg-click-call")}
    </button>`;
  }

  function searchPhoneCostHealthMetricCardHtml() {
    const key = periodToChannelMonth(DATA.period);
    const m = computeDigitalQualityMetrics(key);
    const goal = Number((DATA.digitalGoals && DATA.digitalGoals.costPerPhone) || 175);
    const ready = m.costPerPhone != null && Number.isFinite(m.costPerPhone);
    const costRounded = ready ? Math.round(m.costPerPhone) : null;
    const value = ready ? fmtMoney(costRounded) : "—";
    const goalStr = `≤ ${fmtMoney(goal)}`;
    const asOf = resolveTileAsOf("dg-phone-cost");
    const freshClass = periodFreshClass(ready, ready, value, "dg-phone-cost", asOf);
    const alertClass = ready && costRounded > goal ? " kpi-stat-attention" : "";
    const contactsVal =
      m.searchContacts != null
        ? String(m.searchContacts)
        : m.phones != null
          ? String(m.phones)
          : "—";
    const lsaLeads = m.lsaLeads != null ? Number(m.lsaLeads) : 0;
    const lsaCpp =
      lsaLeads > 0 && m.lsaSpend != null ? Math.round(Number(m.lsaSpend) / lsaLeads) : null;
    const lsaHero = lsaCpp != null ? fmtMoney(lsaCpp) : "—";
    const track = ready
      ? goalTrackRows([
        ["Search $", fmtMoney(m.searchSpend)],
        ["Calls", contactsVal, "actual"],
        ["$/phone", actualGoalCell(value, goalStr)],
        ...(lsaLeads > 0 && m.lsaSpend != null
          ? [
              ["LSA $", fmtMoney(m.lsaSpend), "actual"],
              ["LSA leads", String(lsaLeads), "actual"],
              ["LSA $/lead", lsaCpp != null ? fmtMoney(lsaCpp) : "—", "actual"]
            ]
          : [])
      ])
      : "";
    return `<button type="button" class="kpi-goal-card${freshClass}${alertClass}" data-kpi-focus="dg-phone-cost" aria-label="Search cost per contact ${value} · goal ${goalStr}">
      ${periodFreshMark(ready, ready, value, asOf, null, "dg-phone-cost")}
      ${kpiHelpBtn("dg-phone-cost")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Search $/Phone")}
        ${heroActualGoalLabel(value, goalStr)}
        <span class="kpi-stat-label kpi-search-lsa-sub">LSA $/lead ${lsaHero}</span>
      </div>
      ${track}
      ${kpiRefMark("dg-phone-cost")}
    </button>`;
  }

  function avgCaseCostHealthMetricCardHtml() {
    const key = periodToChannelMonth(DATA.period);
    const m = computeDigitalQualityMetrics(key);
    const goal = Number((DATA.digitalGoals && DATA.digitalGoals.costPerClient) || 650);
    const ready = m.costPerClient != null && Number.isFinite(m.costPerClient);
    const costRounded = ready ? Math.round(m.costPerClient) : null;
    const value = ready ? fmtMoney(costRounded) : "—";
    const goalStr = `≤ ${fmtMoney(goal)}`;
    const asOf = resolveTileAsOf("dg-case-cost");
    const freshClass = periodFreshClass(ready, ready, value, "dg-case-cost", asOf);
    const alertClass = ready && costRounded > goal ? " kpi-stat-attention" : "";
    const track = avgCostPerCaseTrackHtml(m);
    return `<button type="button" class="kpi-goal-card${freshClass}${alertClass}" data-kpi-focus="dg-case-cost" aria-label="Average cost per new case ${value} · goal ${goalStr}">
      ${periodFreshMark(ready, ready, value, asOf, null, "dg-case-cost")}
      ${kpiHelpBtn("dg-case-cost")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Avg $/Case Media")}
        ${heroActualGoalLabel(value, goalStr)}
      </div>
      ${track}
      ${kpiRefMark("dg-case-cost")}
    </button>`;
  }

  /**
   * Click → call track · Search construction only.
   * Clicks · calls · rate / goal. No Yelp or LSA on this tile.
   */
  function clickToCallPlatformTrackHtml(metrics, monthKey) {
    const m = metrics || {};
    if (m.clickToCall == null) return "";
    const searchClicks = m.clicks != null ? Number(m.clicks) : null;
    const searchPhones = m.phones != null ? Number(m.phones) : null;
    if (!(searchClicks > 0) || searchPhones == null) return "";
    const rate = `${Math.round(m.clickToCall * 10) / 10}%`;
    const goal = (DATA.digitalGoals && DATA.digitalGoals.clickToCall) || 15;
    return goalTrackRows([
      ["Clicks", String(searchClicks), "actual"],
      ["Calls", String(searchPhones), "actual"],
      ["Rate", actualGoalCell(rate, `${goal}%`)]
    ]);
  }

  /** Month rows with clicks + phones for the Click → call monitor. Newest first. */
  function clickCallMonitorMonthRows() {
    const ads = DATA.funnelAds || {};
    const order = ["Dec", "Nov", "Oct", "Sep", "Aug", "Jul", "Jun", "May"];
    const baseline = clickToCallBaselinePct();
    const rows = [];
    order.forEach(key => {
      const pack = ads[key];
      if (!pack) return;
      const clicks = pack.clicks != null ? Number(pack.clicks) : null;
      let phones = pack.phoneCalls != null ? Number(pack.phoneCalls) : null;
      if (phones == null) {
        const ch = findChannelMonthRow(key);
        if (ch && ch.search != null) phones = Number(ch.search);
      }
      if (clicks == null || !(clicks > 0) || phones == null) return;
      const hid = hiddenPhoneEstimate(clicks, phones, baseline);
      const cls = findCasesLeadsSpendRow(key);
      const label = cls && String(cls.month || "").includes("*")
        ? String(cls.month)
        : (key === "Oct" ? "Oct*" : key);
      const imprShort = pack.imprClicksWindow && pack.imprClicksNotCalendar
        ? ` · clicks ${pack.imprClicksWindow}`
        : "";
      rows.push({
        key,
        label: label + imprShort,
        clicks,
        phones,
        ratio: hid.ratio,
        estPhones: hid.estPhones,
        hidden: hid.hidden,
        baselinePct: baseline,
        windowNote: pack.windowNote || ""
      });
    });
    return rows;
  }

  function clickCallMonitorCampaignRows() {
    const baseline = clickToCallBaselinePct();
    return (DATA.clickCallByCampaign || []).map(r => {
      const hid = hiddenPhoneEstimate(r.clicks, r.phones, baseline);
      return {
        ...r,
        ratio: hid.ratio,
        estPhones: hid.estPhones,
        hidden: hid.hidden,
        baselinePct: baseline
      };
    });
  }

  function clickCallMonitorChart(rows) {
    const list = (rows || []).slice().reverse();
    if (!list.length) return `<p class="data-inline-note">Need months with both Search clicks and phones.</p>`;
    const w = 820;
    const h = 360;
    const pad = { l: 54, r: 20, t: 48, b: 68 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const vals = list.flatMap(r => [r.phones, r.estPhones].filter(v => v != null));
    const axisMax = chartAxisMax(vals);
    const slot = plotW / list.length;
    const pairW = Math.min(56, slot * 0.7);
    const barW = pairW / 2 - 2;
    const trackedColor = "#3a1a6e";
    const estColor = "#c45c26";
    const ticks = axisTicks(axisMax, 5).map(value => {
      const y = pad.t + plotH * (1 - value / axisMax);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 9}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${value}</text>
      </g>`;
    }).join("");
    const bars = list.map((r, i) => {
      const x0 = pad.l + i * slot + (slot - pairW) / 2;
      const bhT = Math.max(4, (plotH * r.phones) / axisMax);
      const bhE = Math.max(4, (plotH * r.estPhones) / axisMax);
      const yT = pad.t + plotH - bhT;
      const yE = pad.t + plotH - bhE;
      const total = (Number(r.phones) || 0) + (Number(r.estPhones) || 0);
      const cx = x0 + pairW / 2;
      return `<g>
        <rect x="${x0}" y="${yT}" width="${barW}" height="${bhT}" rx="3" fill="${trackedColor}"/>
        <text x="${x0 + barW / 2}" y="${barLabelY(yT, pad.t)}" text-anchor="middle" class="kpi-chart-total">${r.phones}</text>
        <rect x="${x0 + barW + 4}" y="${yE}" width="${barW}" height="${bhE}" rx="3" fill="${estColor}"/>
        <text x="${x0 + barW + 4 + barW / 2}" y="${barLabelY(yE, pad.t)}" text-anchor="middle" class="kpi-chart-total">${r.estPhones}</text>
        <text x="${cx}" y="${h - 34}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.label)}</text>
        <text x="${cx}" y="${h - 14}" text-anchor="middle" class="kpi-chart-axis">${total}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Tracked Search phones versus estimated phones at click to call baseline">
      ${ticks}
      <line x1="${pad.l}" y1="${pad.t + plotH}" x2="${w - pad.r}" y2="${pad.t + plotH}" class="kpi-chart-baseline"/>
      ${bars}
    </svg>`;
  }

  function clickCallMonitorDetailTable(rows) {
    const baseline = clickToCallBaselinePct();
    const body = (rows || []).map(r => [
      escapeHtml(r.label),
      String(r.clicks),
      String(r.phones),
      r.ratio != null ? `${Math.round(r.ratio * 10) / 10}%` : "—",
      r.estPhones != null ? String(r.estPhones) : "—",
      r.hidden != null ? String(r.hidden) : "—"
    ]);
    return kpiDetailTable(
      [
        "Month",
        "Clicks",
        '<span class="kpi-stack-swatch" style="background:#3a1a6e" aria-hidden="true"></span> Tracked phones',
        "Click → call",
        `<span class="kpi-stack-swatch" style="background:#c45c26" aria-hidden="true"></span> Est @ ${baseline}%`,
        "Possible hidden"
      ],
      body
    );
  }

  function clickCallCampaignDetailTable(rows) {
    const baseline = clickToCallBaselinePct();
    const body = (rows || []).map(r => {
      const swatch = r.color || "#64748b";
      const ratioLabel = r.ratio != null ? (Math.round(r.ratio * 10) / 10) + "%" : "—";
      return [
        '<span class="kpi-stack-swatch" style="background:' + swatch + '" aria-hidden="true"></span> ' + escapeHtml(r.name),
        String(r.clicks),
        String(r.phones),
        ratioLabel,
        r.estPhones != null ? String(r.estPhones) : "—",
        r.hidden != null ? String(r.hidden) : "—",
        r.spend != null ? fmtMoney(r.spend) : "—"
      ];
    });
    return kpiDetailTable(
      [
        "Campaign",
        "Clicks",
        "Tracked phones",
        "Click → call",
        "Est @ " + baseline + "%",
        "Possible hidden",
        "Spend"
      ],
      body
    );
  }

  function clickCallMonitorSectionHtml() {
    const months = clickCallMonitorMonthRows();
    const baseline = clickToCallBaselinePct();
    /* Section owns ? and corner mark · nested cards stay clean · Kate 10/18/2026 */
    const monthBlock = chartBlock({
      focus: "click-call-monitor",
      title: "Click → Call Monitor",
      help: false,
      chart: clickCallMonitorChart(months),
      legend: `<ul class="kpi-stack-legend" aria-label="Search phone series">
        <li><span class="kpi-stack-swatch" style="background:#3a1a6e" aria-hidden="true"></span><span>Tracked phones</span></li>
        <li><span class="kpi-stack-swatch" style="background:#c45c26" aria-hidden="true"></span><span>Estimated @ ${baseline}%</span></li>
      </ul>`,
      table: clickCallMonitorDetailTable(months) + funnelAdsImprClicksFootnoteHtml(periodToChannelMonth(DATA.period))
    });
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-click-call-monitor" data-feedback-label="Click to call monitor">
      ${statusCorner(true)}
      ${kpiHelpBtn("click-call-monitor")}
      ${kpiSectionStaticHead("Click → Call Monitor", `Hidden phone estimate @ ${baseline}% baseline`)}
      <div class="kpi-section-body">
        <div class="data-chart-table-stack">
          ${monthBlock}
        </div>
      </div>
    </section>`;
  }

  function rollup2026ReviewGoalMonthsCounted() {
    const gbpProfile = reviewProfileByPlatform("Google Business Profile");
    const yelpProfile = reviewProfileByPlatform("Yelp");
    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let n = 0;
    monthOrder.forEach(m => {
      const g = reviewProfileMonthNew(gbpProfile, m);
      const y = reviewProfileMonthNew(yelpProfile, m);
      if (g != null || y != null) n += 1;
    });
    return n;
  }

  function rollup2027ReviewGoalProjection() {
    const r = rollup2026ReviewsPack();
    const refPack = DATA.clientReferralsReview || {};
    const attorneyN = (refPack.attorneys || []).filter(row => String(row.who || "").trim()).length || 3;
    const minYear = attorneyN * 12;
    const months = rollup2026ReviewGoalMonthsCounted() || 1;
    const runRateYear = Math.round((Number(r.firmYtd) || 0) / months * 12);
    const gbpProfile = r.gbpProfile;
    const yelpProfile = r.yelpProfile;
    const sumMonths = keys => keys.reduce((sum, m) => {
      const g = reviewProfileMonthNew(gbpProfile, m);
      const y = reviewProfileMonthNew(yelpProfile, m);
      return sum + (Number(g) || 0) + (Number(y) || 0);
    }, 0);
    const h1 = sumMonths(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
    const h2 = sumMonths(["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
    let growthNote = "";
    let projected = runRateYear;
    if (h1 > 0 && h2 > 0) {
      const growth = h2 / h1;
      projected = Math.round(runRateYear * Math.max(1, growth));
      if (growth > 1.05) {
        growthNote = ` H2 2026 ran ${Math.round((growth - 1) * 100)}% above H1 on new reviews on file.`;
      }
    }
    const goal2027 = Math.max(minYear, projected);
    const label = `2027 target ${goal2027} new firm-wide`;
    const detail = `${label} uses the ${months}-month run rate projected to a full year${growthNote} Floor ${minYear} is one new review per attorney per month across ${attorneyN} attorneys.`;
    return { goal2027, minYear, attorneyN, months, projected, label, detail };
  }

  function rollup2026ReviewsPack() {
    const gbpProfile = reviewProfileByPlatform("Google Business Profile");
    const yelpProfile = reviewProfileByPlatform("Yelp");
    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const teamYearGoal = 72;
    const teamMonthGoal = 6;
    const channelMonthGoal = REVIEWS_MONTHLY_NEW_GOAL;
    let googleYtd = 0;
    let yelpYtd = 0;
    let googleGoalMonths = 0;
    let yelpGoalMonths = 0;
    let ytdGoalMonths = 0;
    monthOrder.forEach(m => {
      const g = reviewProfileMonthNew(gbpProfile, m);
      const y = reviewProfileMonthNew(yelpProfile, m);
      if (g != null) {
        googleYtd += Number(g) || 0;
        googleGoalMonths += 1;
      }
      if (y != null) {
        yelpYtd += Number(y) || 0;
        yelpGoalMonths += 1;
      }
      if (g != null || y != null) ytdGoalMonths += 1;
    });
    const firmYtd = googleYtd + yelpYtd;
    const firmYtdGoal = ytdGoalMonths * teamMonthGoal;
    const googleYtdGoal = googleGoalMonths * channelMonthGoal;
    const yelpYtdGoal = yelpGoalMonths * channelMonthGoal;
    const pct = (actual, goal) => (goal > 0 && actual != null ? `${Math.round((Number(actual) / goal) * 100)}%` : null);
    return {
      gbpProfile,
      yelpProfile,
      googleYtd,
      yelpYtd,
      firmYtd,
      teamYearGoal,
      firmYtdGoal,
      googleYtdGoal,
      yelpYtdGoal,
      pctTeamYear: pct(firmYtd, teamYearGoal),
      pctTeamYtd: pct(firmYtd, firmYtdGoal),
      pctGoogleYtd: pct(googleYtd, googleYtdGoal),
      pctYelpYtd: pct(yelpYtd, yelpYtdGoal),
      googleTotal: gbpProfile?.count,
      googleRating: gbpProfile?.rating,
      googleAsOf: formatPulledMd(gbpProfile?.asOf),
      yelpTotal: yelpProfile?.count,
      yelpRating: yelpProfile?.rating,
      yelpAsOf: formatPulledMd(yelpProfile?.asOf)
    };
  }

  function rollupFirmReviewsMonthNew(gbpProfile, yelpProfile, monthKey) {
    const g = reviewProfileMonthNew(gbpProfile, monthKey);
    const y = reviewProfileMonthNew(yelpProfile, monthKey);
    if (g == null && y == null) return null;
    return (Number(g) || 0) + (Number(y) || 0);
  }

  function rollup2026ReviewsBlockHtml() {
    const r = rollup2026ReviewsPack();
    if (!r.firmYtd && r.googleTotal == null && r.yelpTotal == null) return "";
    const row = (label, rating, total, asOf, ytdNew, ytdGoal, pct) => `<tr>
      <th scope="row">${escapeHtml(label)}</th>
      <td>${rating != null ? `${escapeHtml(String(rating))}★` : "—"}</td>
      <td>${total != null ? String(total) : "—"}</td>
      <td>${asOf ? escapeHtml(asOf) : "—"}</td>
      <td>${ytdNew != null ? String(ytdNew) : "—"}</td>
      <td>${ytdGoal != null ? String(ytdGoal) : "—"}</td>
      <td class="${pct && Number(String(pct).replace("%", "")) >= 100 ? "kpi-rollup-pos" : ""}">${pct || "—"}</td>
    </tr>`;
    const goal2027 = rollup2027ReviewGoalProjection();
    const body = [
      row("Google", r.googleRating, r.googleTotal, r.googleAsOf, r.googleYtd, r.googleYtdGoal, r.pctGoogleYtd),
      row("Yelp", r.yelpRating, r.yelpTotal, r.yelpAsOf, r.yelpYtd, r.yelpYtdGoal, r.pctYelpYtd)
    ].join("");
    return `<div class="kpi-rollup-reviews-wrap">
      <h3 class="kpi-rollup-subhead kpi-rollup-subhead-first">Reviews</h3>
      <p class="kpi-rollup-growth-lead">2026 new counts sum monthly deltas from DATA.reviews Google Maps scrape and Yelp listing screenshots. Per-channel YTD goal is ${REVIEWS_MONTHLY_NEW_GOAL} new per month while that month is on file.</p>
      <div class="kpi-rollup-reviews-table-wrap">
        <table class="kpi-table kpi-chart-table kpi-rollup-reviews-table" aria-label="2026 reviews summary">
          <thead>
            <tr>
              <th scope="col">Platform</th>
              <th scope="col">Rating</th>
              <th scope="col">Live total</th>
              <th scope="col">As of</th>
              <th scope="col">2026 new</th>
              <th scope="col">YTD goal</th>
              <th scope="col">% goal</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
          <tfoot>
            <tr class="kpi-rollup-growth-total">
              <th scope="row">${escapeHtml(goal2027.label)}</th>
              <td colspan="6">${escapeHtml(goal2027.detail)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>`;
  }

  function rollup2026YtdNewCases() {
    return (DATA.cashCollected2026Ytd || []).reduce((sum, row) => sum + (Number(row.newCases) || 0), 0);
  }

  function rollup2026YtdLeadCalls() {
    const paidMonths = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let sum = 0;
    let any = false;
    paidMonths.forEach(m => {
      const row = findCasesLeadsSpendRow(m) || findCasesLeadsSpendRow(`${m}*`);
      if (row && row.leads != null) {
        sum += Number(row.leads) || 0;
        any = true;
      }
    });
    return any ? sum : null;
  }

  function rollup2026InsightLines() {
    const totals = DATA.cashCollectedTotals || {};
    const lines = [];
    const revYtd = Number(totals.total2026ToDate) || 0;
    const junCls = findCasesLeadsSpendRow("Jun");
    const novCls = findCasesLeadsSpendRow("Nov") || findCasesLeadsSpendRow("Nov*");
    const octCls = findCasesLeadsSpendRow("Oct") || findCasesLeadsSpendRow("Oct*");
    if (novCls && novCls.leads != null && novCls.cases != null) {
      const novLeads = Number(novCls.leads) || 0;
      const novCases = Number(novCls.cases) || 0;
      const novRate = novLeads > 0 ? Math.round((novCases / novLeads) * 1000) / 10 : null;
      const junLeads = junCls && junCls.leads != null ? Number(junCls.leads) : null;
      const junCases = junCls && junCls.cases != null ? Number(junCls.cases) : null;
      const junRate = junLeads && junCases && junLeads > 0 ? Math.round((junCases / junLeads) * 1000) / 10 : null;
      const octLeads = octCls && octCls.leads != null ? Number(octCls.leads) : null;
      const octCases = octCls && octCls.cases != null ? Number(octCls.cases) : null;
      const octRate = octLeads && octCases && octLeads > 0 ? Math.round((octCases / octLeads) * 1000) / 10 : null;
      const chNov = findChannelMonthRow("Nov");
      const lsaNov = chNov && chNov.lsa != null ? Number(chNov.lsa) : null;
      const searchNov = chNov ? searchPaidLeadCount(chNov, "Nov").count : null;
      let rateCompare = "";
      if (junRate != null && novRate != null) {
        rateCompare = ` June still converts near ${junRate}% on ${junLeads} contacts versus November near ${novRate}% on ${novLeads}, the stack high.`;
      } else if (octRate != null && novRate != null) {
        rateCompare = ` October ran near ${octRate}% on ${octLeads} contacts versus November near ${novRate}% on ${novLeads}.`;
      }
      const channelNote =
        lsaNov != null && searchNov != null
          ? ` LSA inbox jumped to ${lsaNov} with Search paid engagements at ${searchNov}, so intake volume rose faster than signed Client creates.`
          : "";
      lines.push(
        `November logged ${novLeads} paid-stack contacts but only ${novCases} new cases on the rollup, about ${novRate != null ? `${novRate}%` : "—"} contact-to-case versus a stronger summer month.${rateCompare}${channelNote} The gap points to consult-to-sign delay and holiday-light coverage late in the month, not missing lead volume.`
      );
    }
    const mayRow = findCasesLeadsSpendRow("May");
    if (mayRow && novCls && mayRow.leads != null && novCls.leads != null) {
      const mom = momPct(novCls.leads, mayRow.leads);
      if (mom && String(mom).startsWith("+")) {
        lines.push(`Paid lead stack grew ${mom} from May ${mayRow.leads} to November ${novCls.leads} contacts as LSA and Search scaled together.`);
      }
    }
    const closed = DATA.closedPricedCases;
    if (closed && closed.feeRealizationPct != null) {
      lines.push(
        `Priced matters closed in calendar 2026 show ${closed.feeRealizationPct}% of listed flat fee collected through Case Link trust credits, ${closed.pricedCases} priced closes on file through ${formatPulledMd(closed.asOf) || "12/14/2026"}.`
      );
    }
    const rev2025 = Number(totals.total2025) || 0;
    if (rev2025 > 0 && revYtd > 0) {
      const yoy = momPct(revYtd, rev2025);
      if (yoy) {
        lines.push(`2026 YTD Trust Credits ${fmtMoney(revYtd)} compares to full-year 2025 ${fmtMoney(rev2025)} at ${yoy} on the all-credits roll-up.`);
      }
    }
    return lines;
  }

  function rollup2026AtAGlanceHtml() {
    const totals = DATA.cashCollectedTotals || {};
    const casesYtd = rollup2026YtdNewCases();
    const leadsYtd = rollup2026YtdLeadCalls();
    const revYtd = Number(totals.total2026ToDate) || 0;
    const asOf = formatPulledMd(totals.asOf) || "12/14/2026";
    const revPerCase = revYtd > 0 && casesYtd > 0 ? fmtMoneyChartAbbrev(revYtd / casesYtd) : "—";
    const reviews = rollup2026ReviewsPack();
    const reviewsGlanceValue = reviews.firmYtd ? String(reviews.firmYtd) : "—";
    const reviewsGlanceNote = reviews.firmYtd
      ? `${reviews.pctTeamYear || "—"} of ${reviews.teamYearGoal} yr · G ${reviews.googleYtd} · Y ${reviews.yelpYtd}`
      : "Google Maps and Yelp newByMonth";
    const stats = [
      { label: "Trust Credits YTD", value: revYtd ? fmtMoney(revYtd) : "—", note: `Jan through Dec* · as of ${asOf}` },
      { label: "New Cases YTD", value: casesYtd ? String(casesYtd) : "—", note: "MyCase Client creates by month" },
      { label: "Direct Contacts YTD", value: leadsYtd != null ? String(leadsYtd) : "—", note: "Paid-stack contacts by month, May through Dec*" },
      { label: "Cash per New Case", value: revPerCase, note: "YTD credits ÷ YTD creates" },
      { label: "New Reviews YTD", value: reviewsGlanceValue, note: reviewsGlanceNote }
    ];
    const cells = stats.map(s => `<div class="kpi-rollup-glance-stat">
      <span class="kpi-rollup-glance-label">${escapeHtml(s.label)}</span>
      <span class="kpi-rollup-glance-value">${escapeHtml(s.value)}</span>
      <span class="kpi-rollup-glance-note">${escapeHtml(s.note)}</span>
    </div>`).join("");
    return `<div class="kpi-rollup-glance" role="group" aria-label="2026 headline metrics">${cells}</div>`;
  }

  function rollup2026InsightsListHtml() {
    const lines = rollup2026InsightLines();
    if (!lines.length) return "";
    const items = lines.map(t => `<li>${escapeHtml(t)}</li>`).join("");
    return `<div class="kpi-rollup-insights-wrap">
      <h3 class="kpi-rollup-subhead">What Stands Out</h3>
      <ul class="kpi-rollup-insights">${items}</ul>
    </div>`;
  }

  function rollupLeadCostYtdHtml() {
    const totals = DATA.cashCollectedTotals || {};
    const endKey = String(totals.partialMonthKey || "Dec").replace(/\*$/, "");
    const channels = sortChannelsByCostPerLead(
      costPerResponseChannelsYtd(DATA.casesLeadsSpend || [], endKey)
    );
    if (!channels.length) return "";
    return lsCard(
      "Lead Cost Per Channel YTD",
      `<div class="ls-chart-split ls-chart-split-table-left">
        <div class="ls-chart-desc">${costPerResponseDetailTableFromChannels(channels)}</div>
        <div class="ls-chart-plot">${costPerResponseChart(channels)}</div>
      </div>`,
      { verified: true, asOf: formatPulledMd(totals.asOf) || "12/14/2026" }
    );
  }

  function buildRollup2026Wins() {
    const totals = DATA.cashCollectedTotals || {};
    const ytd = DATA.cashCollected2026Ytd || [];
    const casesYtd = rollup2026YtdNewCases();
    const mayRow = findCasesLeadsSpendRow("May");
    const novRow = findCasesLeadsSpendRow("Nov") || findCasesLeadsSpendRow("Nov*");
    const leadMom = mayRow && novRow && mayRow.leads != null && novRow.leads != null
      ? momPct(novRow.leads, mayRow.leads)
      : null;
    const yelp = DATA.yelpBaseline || {};
    const google = (DATA.reviews || []).find(r => /google/i.test(String(r.platform || "")));
    const octCash = ytd.find(r => String(r.month || "").replace(/\*$/, "") === "Oct");
    const junCls = findCasesLeadsSpendRow("Jun");
    const wins = [];
    wins.push({
      title: "Revenue YTD",
      value: fmtMoney(totals.total2026ToDate || 0),
      detail: `Trust Credits Jan through Dec*, as of ${formatPulledMd(totals.asOf) || "12/14/2026"}`
    });
    wins.push({
      title: "New Cases YTD",
      value: String(casesYtd),
      detail: "Contact Created stack, Jan through Dec*"
    });
    if (junCls && junCls.cases != null) {
      wins.push({
        title: "Sales Record",
        value: `${junCls.cases} cases`,
        detail: "June 2026, highest new-case month on file"
      });
    }
    if (octCash && Number(octCash.credit) >= 130000) {
      wins.push({
        title: "October Revenue Goal",
        value: fmtMoney(octCash.credit),
        detail: "Cleared $130,000 monthly cash goal"
      });
    }
    const junCash = ytd.find(r => r.month === "Jun");
    const julCash = ytd.find(r => r.month === "Jul");
    if (junCash && julCash && Number(julCash.credit) > Number(junCash.credit)) {
      wins.push({
        title: "Revenue Growth Streak",
        value: fmtMoney(julCash.credit),
        detail: `July beat June ${fmtMoney(junCash.credit)}, back-to-back strong cash months`
      });
    }
    if (leadMom && String(leadMom).startsWith("+")) {
      wins.push({
        title: "Lead Stack Momentum",
        value: `${novRow.leads} Lead Calls`,
        detail: `Nov* vs May paid stack, ${leadMom} on the lead total`
      });
    }
    const novCh = findChannelMonthRow("Nov") || findChannelMonthRow("Nov*");
    if (novCh && channelHubspotFormsCount(novCh).known) {
      wins.push({
        title: "HubSpot Forms",
        value: String(channelHubspotFormsCount(novCh).count),
        detail: "November form submits, intake scale on the website"
      });
    }
    const reviewsRollup = rollup2026ReviewsPack();
    if (yelp.reviews != null) {
      const novNew = Number(yelp.reviewsNovember) || 0;
      const yelpPct = reviewsRollup.pctYelpYtd ? `, ${reviewsRollup.pctYelpYtd} of ${reviewsRollup.yelpYtdGoal} YTD channel goal` : "";
      wins.push({
        title: "Yelp Reviews",
        value: `${yelp.reviews} live, ${yelp.rating || "4.5"}★`,
        detail: `2026 new ${reviewsRollup.yelpYtd} on Yelp${yelpPct}${novNew ? ` · Nov +${novNew}` : ""}`
      });
    }
    if (google && google.count != null) {
      const gPct = reviewsRollup.pctGoogleYtd ? `, ${reviewsRollup.pctGoogleYtd} of ${reviewsRollup.googleYtdGoal} YTD channel goal` : "";
      wins.push({
        title: "Google Reviews",
        value: `${google.count} total, ${google.rating || "4.9"}★`,
        detail: `2026 new ${reviewsRollup.googleYtd} on Google${gPct} · trust on hire pages`
      });
    }
    if (reviewsRollup.firmYtd > 0 && reviewsRollup.pctTeamYear) {
      wins.push({
        title: "Review Pace",
        value: `${reviewsRollup.pctTeamYear} of year`,
        detail: `${reviewsRollup.firmYtd} new in 2026 vs ${reviewsRollup.teamYearGoal} team goal, 6 per month across Google and Yelp`
      });
    }
    const months2025 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
    const rev2025JanNov = (DATA.cashCollected || [])
      .filter(r => months2025.includes(String(r.month || "")))
      .reduce((sum, row) => sum + (Number(row.credit) || 0), 0);
    const revGrowth = momPct(totals.total2026ToDate, rev2025JanNov);
    if (revGrowth && String(revGrowth).startsWith("+")) {
      wins.push({
        title: "Revenue vs 2025",
        value: revGrowth,
        detail: `2026 Jan-Dec* ${fmtMoney(totals.total2026ToDate)} vs same 2025 months ${fmtMoney(rev2025JanNov)}`
      });
    }
    const rev2025Full = Number(totals.total2025) || 0;
    const yoyFull = rev2025Full > 0 ? momPct(totals.total2026ToDate, rev2025Full) : null;
    if (yoyFull && String(yoyFull).startsWith("+") && totals.total2026ToDate > rev2025Full) {
      wins.push({
        title: "Ahead of 2025 Pace",
        value: yoyFull,
        detail: `2026 YTD ${fmtMoney(totals.total2026ToDate)} already above all of 2025 ${fmtMoney(rev2025Full)}`
      });
    }
    return wins;
  }

  function rollup2026WinCardHtml(win) {
    return `<article class="kpi-goal-card kpi-rollup-win-card" data-feedback-label="2026 win">
      <header class="kpi-goal-card-head kpi-rollup-win-head">
        <h3 class="kpi-goal-title">${escapeHtml(win.title)}</h3>
      </header>
      <div class="kpi-goal-body">
        <p class="kpi-rollup-win-value">${escapeHtml(win.value)}</p>
        <p class="kpi-rollup-win-detail">${escapeHtml(win.detail)}</p>
      </div>
    </article>`;
  }

  /** Single source for rollup MoM table and trend chart · ledger cases + casesLeadsSpend leads. */
  function rollup2026GrowthRows() {
    const ytd = DATA.cashCollected2026Ytd || [];
    const spend = DATA.casesLeadsSpend || [];
    const gbpProfile = reviewProfileByPlatform("Google Business Profile");
    const yelpProfile = reviewProfileByPlatform("Yelp");
    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let priorCases = null;
    let priorLeads = null;
    let priorCredit = null;
    let priorFirmReviews = null;
    return monthOrder.map(m => {
      const cash = ytd.find(r => String(r.month || "").replace(/\*$/, "") === m);
      const cls = spend.find(r => String(r.month || "").replace(/\*$/, "") === m);
      const partial = !!(cash && /\*/.test(String(cash.month || "")))
        || !!(cls && /\*/.test(String(cls.month || "")));
      const label = partial ? `${m}*` : m;
      const credit = cash && cash.credit != null ? Number(cash.credit) : null;
      const cases = cash && cash.newCases != null ? Number(cash.newCases) : null;
      const leads = cls && cls.leads != null ? Number(cls.leads) : null;
      const googleNew = reviewProfileMonthNew(gbpProfile, m);
      const yelpNew = reviewProfileMonthNew(yelpProfile, m);
      const firmReviews = rollupFirmReviewsMonthNew(gbpProfile, yelpProfile, m);
      const creditMom = priorCredit != null && credit != null ? momPct(credit, priorCredit) : "—";
      const casesMom = priorCases != null && cases != null ? momPct(cases, priorCases) : "—";
      const leadsMom = priorLeads != null && leads != null ? momPct(leads, priorLeads) : "—";
      const reviewsMom = priorFirmReviews != null && firmReviews != null ? momPct(firmReviews, priorFirmReviews) : "—";
      if (cases != null) priorCases = cases;
      if (leads != null) priorLeads = leads;
      if (credit != null) priorCredit = credit;
      if (firmReviews != null) priorFirmReviews = firmReviews;
      return {
        key: m,
        label,
        partial,
        credit,
        cases,
        leads,
        googleNew,
        yelpNew,
        firmReviews,
        creditMom,
        casesMom,
        leadsMom,
        reviewsMom
      };
    });
  }

  function rollup2026GrowthTrendChart(dataRows) {
    const rows = (dataRows || []).filter(r => r.credit != null);
    if (!rows.length) return "";
    const w = Math.max(880, rows.length * 56 + 110);
    const h = 300;
    const pad = { l: 56, r: 56, t: 36, b: 44 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const creditMax = chartAxisMax(rows.map(r => r.credit), 10000);
    const countMax = chartAxisMax(
      rows.map(r => Math.max(Number(r.cases) || 0, Number(r.leads) || 0)),
      5
    );
    const slot = plotW / rows.length;
    const barW = Math.min(36, slot * 0.55);
    const yCredit = v => pad.t + plotH * (1 - (Number(v) || 0) / creditMax);
    const yCount = v => pad.t + plotH * (1 - (Number(v) || 0) / countMax);
    const ticks = axisTicks(creditMax, 4).map(t => {
      const y = yCredit(t);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">$${Math.round(t / 1000)}k</text>
      </g>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const x = pad.l + i * slot + (slot - barW) / 2;
      const bh = Math.max(4, (plotH * r.credit) / creditMax);
      const y = pad.t + plotH - bh;
      const fill = cashTierFill(r.credit) || "#5c4f45";
      return `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="3" fill="${fill}"/>`;
    }).join("");
    const linePts = (key, yFn) => rows
      .map((r, i) => {
        const val = r[key];
        if (val == null) return null;
        const cx = pad.l + i * slot + slot / 2;
        return `${cx},${yFn(val)}`;
      })
      .filter(Boolean)
      .join(" ");
    const casesLine = linePts("cases", yCount);
    const leadsLine = linePts("leads", yCount);
    const monthLabels = rows.map((r, i) => {
      const cx = pad.l + i * slot + slot / 2;
      return `<text x="${cx}" y="${h - 12}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.label)}</text>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-rollup-growth-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026 revenue bars with cases and lead-call trend lines">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      ${bars}
      ${casesLine ? `<polyline points="${casesLine}" fill="none" stroke="#3a1a6e" stroke-width="2.5"/>` : ""}
      ${leadsLine ? `<polyline points="${leadsLine}" fill="none" stroke="#1e3a8a" stroke-width="2.5" stroke-dasharray="6 4"/>` : ""}
      ${monthLabels}
    </svg>`;
  }

  function rollup2026GrowthTableOnlyHtml() {
    const totals = DATA.cashCollectedTotals || {};
    const dataRows = rollup2026GrowthRows();
    const body = dataRows.map(r => {
      const caseClass = r.casesMom !== "—" && String(r.casesMom).startsWith("+") ? " kpi-rollup-pos" : "";
      const leadClass = r.leadsMom !== "—" && String(r.leadsMom).startsWith("+") ? " kpi-rollup-pos" : "";
      const creditClass = r.creditMom !== "—" && String(r.creditMom).startsWith("+") ? " kpi-rollup-pos" : "";
      const revClass = r.reviewsMom !== "—" && String(r.reviewsMom).startsWith("+") ? " kpi-rollup-pos" : "";
      return `<tr>
        <th scope="row">${escapeHtml(r.label)}</th>
        <td>${r.credit != null ? fmtMoney(r.credit) : "—"}</td>
        <td class="${creditClass.trim()}">${r.creditMom}</td>
        <td>${r.cases != null ? String(r.cases) : "—"}</td>
        <td class="${caseClass.trim()}">${r.casesMom}</td>
        <td>${r.leads != null ? String(r.leads) : "—"}</td>
        <td class="${leadClass.trim()}">${r.leadsMom}</td>
        <td>${r.googleNew != null ? String(r.googleNew) : "—"}</td>
        <td>${r.yelpNew != null ? String(r.yelpNew) : "—"}</td>
        <td class="${revClass.trim()}">${r.reviewsMom}</td>
      </tr>`;
    }).join("");
    const revYtd = Number(totals.total2026ToDate) || 0;
    const casesYtd = rollup2026YtdNewCases();
    const leadsYtd = rollup2026YtdLeadCalls();
    const reviewsYtd = rollup2026ReviewsPack();
    return `<div class="kpi-rollup-growth-table-only">
      <h3 class="kpi-rollup-subhead">2026 Month-by-Month Detail</h3>
      <div class="kpi-rollup-growth-table-wrap kpi-rollup-growth-table-wide">
      <p class="kpi-rollup-growth-lead">MoM compares each month to the prior month on file. New cases follow Client creates in cashCollected2026Ytd. Direct contacts follow casesLeadsSpend from May onward. Google and Yelp columns follow DATA.reviews newByMonth. Dec* partial through ${formatPulledMd(totals.asOf) || "12/14/2026"}.</p>
      <table class="kpi-table kpi-chart-table kpi-rollup-growth-table" aria-label="2026 month-by-month detail">
        <caption class="kpi-sr-only">2026 month-by-month revenue, cases, contacts, and reviews</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Revenue</th>
            <th scope="col">Rev MoM</th>
            <th scope="col">New Cases</th>
            <th scope="col">Cases MoM</th>
            <th scope="col">Contacts</th>
            <th scope="col">Contacts MoM</th>
            <th scope="col">G reviews</th>
            <th scope="col">Y reviews</th>
            <th scope="col">Reviews MoM</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
        <tfoot>
          <tr class="kpi-rollup-growth-total">
            <th scope="row">2026 YTD</th>
            <td>${revYtd ? fmtMoney(revYtd) : "—"}</td>
            <td>—</td>
            <td>${casesYtd ? String(casesYtd) : "—"}</td>
            <td>—</td>
            <td>${leadsYtd != null ? String(leadsYtd) : "—"}</td>
            <td>—</td>
            <td>${reviewsYtd.googleYtd || "—"}</td>
            <td>${reviewsYtd.yelpYtd || "—"}</td>
            <td>—</td>
          </tr>
        </tfoot>
      </table>
    </div>
    </div>`;
  }

  function rollup2026GrowthBlockHtml() {
    return rollup2026GrowthTableOnlyHtml();
  }

  function rollup2026AnnualChartsSectionHtml() {
    const ytdRows = (DATA.cashCollected2026Ytd || []).map(row => ({ ...row, year: 2026 }));
    const spendRows = DATA.casesLeadsSpend || [];
    if (!ytdRows.length && !spendRows.length) return "";
    const ledgerHint = formatPulledMd(cashLedgerAsOf());
    const cashGoal = cashGoalMonthly();
    const revenueLegend = `<ul class="kpi-stack-legend" aria-label="Cash chart marks">
      <li><span class="kpi-stack-swatch" style="background:#5c4f45" aria-hidden="true"></span><span>Revenue</span></li>
      <li><span class="kpi-stack-swatch" style="background:#1e3a8a" aria-hidden="true"></span><span>Projected</span></li>
      <li><span class="kpi-stack-swatch" style="background:#3a1a6e" aria-hidden="true"></span><span>$${Math.round(cashGoal / 1000)}k goal</span></li>
    </ul>`;
    const revenueBlock = ytdRows.length
      ? chartBlock({
        helpId: "cash-collected",
        title: "Monthly Revenue",
        splitStack: true,
        chart: cashCollectedChart(ytdRows),
        legend: revenueLegend,
        table: cashCollectedTable(ytdRows, "2026")
      })
      : "";
    const activityBlock = spendRows.length
      ? chartBlock({
        helpId: "cases-leads-spend",
        title: "New Cases, Contacts and Spend",
        splitStack: true,
        omitTable: true,
        chart: dualAxisCasesSpendAnnualChart(spendRows),
        legend: casesLeadsSpendLegend()
      })
      : "";
    return `<section class="kpi-section kpi-section-static kpi-section-rollup-annual" data-feedback-id="section-2026-rollup-annual" data-feedback-label="2026 annual charts">
      ${kpiSectionStaticHead("2026 Annual Charts", ledgerHint ? `Trust activity through ${ledgerHint}` : "Full calendar year")}
      <div class="kpi-section-body">
        <div class="data-chart-table-stack">${revenueBlock}${activityBlock}</div>
        ${sourceFootnote("financial")}
      </div>
    </section>`;
  }

  function rollup2026SectionHtml() {
    const wins = buildRollup2026Wins();
    let tileNum = 1;
    const cards = wins.map(w => kpiGoalsTileShell(rollup2026WinCardHtml(w), tileNum++)).join("");
    const glance = rollup2026AtAGlanceHtml();
    const reviewsBlock = rollup2026ReviewsBlockHtml();
    const insights = rollup2026InsightsListHtml();
    const annual = rollup2026AnnualChartsSectionHtml();
    const growth = rollup2026GrowthBlockHtml();
    const costYtd = rollupLeadCostYtdHtml();
    return `${annual}
    <section class="kpi-section kpi-section-static kpi-section-rollup" data-feedback-id="section-2026-rollup" data-feedback-label="2026 Rollup">
      ${kpiSectionStaticHead("2026 Full-Year Rollup", keyMetricsPeriodHint())}
      <div class="kpi-section-body kpi-rollup-body">
        ${glance}
        ${reviewsBlock}
        ${insights}
        ${growth}
        <h3 class="kpi-rollup-subhead">Win Cards</h3>
        <div class="kpi-goals-layout">
          <div class="kpi-goals-grid kpi-stat-grid kpi-tiles-4">${cards}</div>
        </div>
      </div>
    </section>
    ${costYtd ? `<section class="kpi-section kpi-section-static" data-feedback-id="section-rollup-roi" data-feedback-label="Channel ROI YTD">
      ${kpiSectionStaticHead("Channel ROI YTD", "May through Dec* paid media · YTD cost per lead")}
      <div class="kpi-section-body kpi-rollup-roi-body">${costYtd}</div>
    </section>` : ""}`;
  }

  function kpiDataStat(id) {
    return (DATA.kpis || []).find(k => String(k.id) === String(id)) || null;
  }

  function casesLeadsSpendTileRow() {
    const key = periodToChannelMonth(DATA.period);
    if (!key) return null;
    return (DATA.casesLeadsSpend || []).find(r => String(r.month || "").replace(/\*$/, "") === key) || null;
  }

  function collectionTierRow(yearId, tierNeedle) {
    const years = (DATA.collectionTiers && DATA.collectionTiers.years) || [];
    const pack = years.find(y => y.id === yearId) || years.find(y => y.id === "2026") || years[0];
    if (!pack || !Array.isArray(pack.rows)) return null;
    const needle = String(tierNeedle || "").toLowerCase();
    return pack.rows.find(r => String(r.tier || "").toLowerCase().includes(needle)) || null;
  }

  function teamGoalDriverRow(label, valueHtml) {
    return `<tr><th scope="row">${escapeHtml(label)}</th><td>${valueHtml}</td></tr>`;
  }

  function teamGoalDriversRevenueRows() {
    const leads = kpiDataStat("#01");
    const cases = kpiDataStat("#02");
    const ctc = contactToCaseRolling6MoPack();
    const goal = Number(DATA.digitalGoals && DATA.digitalGoals.contactToCase) || 20;
    const rows = [];
    if (ctc.ready) {
      rows.push(teamGoalDriverRow("Contact → Case Close Rate", actualGoalCell(ctc.label, `${goal}%`)));
    }
    if (cases) {
      rows.push(teamGoalDriverRow("New cases", escapeHtml(String(cases.value || "—"))));
    }
    if (leads) {
      rows.push(teamGoalDriverRow("Lead calls", escapeHtml(String(leads.value || "—"))));
    }
    return rows.join("");
  }

  function teamGoalDriversCollectionsRows() {
    const lock = DATA.teamGoalDrivers || {};
    const tier4 = collectionTierRow("2026", "tier 4");
    const n = lock.openUnpaidAccounts;
    const bal = lock.openUnpaidOutstanding;
    const rows = [];
    const acctN = n != null && Number.isFinite(Number(n))
      ? Math.round(Number(n))
      : (tier4 && tier4.accounts != null ? Number(tier4.accounts) : null);
    const outAmt = bal != null && Number.isFinite(Number(bal))
      ? Number(bal)
      : (tier4 && tier4.outstanding != null ? Number(tier4.outstanding) : null);
    if (acctN != null && Number.isFinite(acctN)) {
      const drvAsOf = lock.asOf || (DATA.collectionTiers && DATA.collectionTiers.asOf) || "";
      const src = lock.openUnpaidSource || "Payment Installments Tracker tier 4 blend";
      const tip = `Tier 4 open unpaid · ${src}${drvAsOf ? ` · as of ${drvAsOf}` : ""}. Audited 12/22/2026: Ro Status Worked wo $ tab shows 8 Tier 4 rows; 2026 tier table still 73 from 12/07 GROUP-4 blend until a refreshed GROUP-4 export lands.`;
      rows.push(teamGoalDriverRow("Open unpaid", `<span title="${escapeHtml(tip)}">${escapeHtml(String(acctN))} accts</span>`));
    }
    if (outAmt != null && Number.isFinite(outAmt)) {
      rows.push(teamGoalDriverRow("Overdue balance", fmtMoneyHtml(outAmt)));
    }
    return rows.join("");
  }

  function teamGoalDriversAutoRows() {
    const g = DATA.duiGoal;
    const cols = autoCaseColumns(g);
    const spendRow = casesLeadsSpendTileRow();
    const rows = [];
    cols.forEach(col => {
      const lab = String(col.label || "").trim();
      if (!lab) return;
      rows.push(teamGoalDriverRow(lab, escapeHtml(String(Number(col.current) || 0))));
    });
    if (spendRow) {
      if (spendRow.leads != null) {
        rows.push(teamGoalDriverRow("Tile leads", escapeHtml(String(spendRow.leads))));
      }
      if (spendRow.cases != null) {
        rows.push(teamGoalDriverRow("All new cases", escapeHtml(String(spendRow.cases))));
      }
    }
    return rows.join("");
  }

  function teamGoalDriversAnswerRows() {
    const leads = kpiDataStat("#01");
    const key = periodToChannelMonth(DATA.period);
    const phone = (DATA.phoneByMonth && DATA.phoneByMonth[key]) || {};
    const p = DATA.phoneIntake;
    const rows = [];
    if (leads) {
      rows.push(teamGoalDriverRow("Lead calls", escapeHtml(String(leads.value || "—"))));
    }
    const calls = Number(phone.calls) || 0;
    const missed = Number(phone.missed) || 0;
    if (calls > 0 && Number.isFinite(missed)) {
      rows.push(teamGoalDriverRow("Missed", escapeHtml(`${missed} of ${calls}`)));
    }
    if (p && calls > 0) {
      const model = missedRevenueModel(p);
      if (model) {
        rows.push(teamGoalDriverRow("Est. lost", escapeHtml(`${fmtMoney(model.monthlyLost)}/mo`)));
      }
    }
    return rows.join("");
  }

  function teamGoalDriverPlaceholderOnly(focusKey) {
    const keys = (DATA.teamGoalDrivers && DATA.teamGoalDrivers.placeholderFocusKeys) || [];
    return keys.some(k => String(k) === String(focusKey || ""));
  }

  function teamGoalDriversBodyHtml(focusKey) {
    const id = String(focusKey || "");
    if (teamGoalDriverPlaceholderOnly(id)) return "";
    if (id === "cash-pace") return teamGoalDriversRevenueRows();
    if (id === "collections-goals") return teamGoalDriversCollectionsRows();
    if (id === "#03") return teamGoalDriversAutoRows();
    if (id === "answer-rate") return teamGoalDriversAnswerRows();
    return "";
  }

  function teamGoalDriverCampaignItems(focusKey) {
    const map = (DATA.teamGoalDrivers && DATA.teamGoalDrivers.campaignByFocus) || {};
    const key = String(focusKey || "");
    const raw = map[key] || map[focusKey] || "";
    if (Array.isArray(raw)) return raw.map(s => String(s || "").trim()).filter(Boolean);
    if (!raw) return [];
    return String(raw)
      .split(/\s+-\s+/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  function teamGoalDriverMarketingHtml(focusKey) {
    const items = teamGoalDriverCampaignItems(focusKey);
    if (!items.length) return "";
    const lis = items.map(line => `<li>${escapeHtml(line)}</li>`).join("");
    return `<div class="kpi-team-goal-drivers-marketing">
      <p class="kpi-team-goal-drivers-marketing-title">Marketing Support</p>
      <ul class="kpi-team-goal-drivers-campaign-list">${lis}</ul>
    </div>`;
  }

  function teamGoalDriversBoxHtml(focusKey) {
    const body = teamGoalDriversBodyHtml(focusKey);
    const placeholder = teamGoalDriverPlaceholderOnly(focusKey);
    const marketingHtml = teamGoalDriverMarketingHtml(focusKey);
    if (!body && !placeholder && !marketingHtml) return "";
    const track = body
      ? `<table class="kpi-goal-track kpi-team-goal-drivers-track"><tbody>${body}</tbody></table>`
      : "";
    const placeholderClass = !body && placeholder ? " kpi-team-goal-drivers-placeholder" : "";
    if (!track && !marketingHtml) return "";
    return `<div class="kpi-team-goal-drivers${placeholderClass}" data-kpi-drivers-for="${escapeHtml(focusKey)}">
      ${track}
      ${marketingHtml}
    </div>`;
  }

  function kpiTeamGoalsTileShell(innerHtml, tileNum) {
    if (!innerHtml) return "";
    const stamped = /kpi-team-goal-tile/.test(innerHtml)
      ? finalizeTeamGoalTileFoot(innerHtml, tileNum)
      : kpiRelocateGoalTileChromeToFoot(stampTileNum(innerHtml, tileNum), tileNum);
    return `<div class="kpi-tile-with-projects">${stamped}</div>`;
  }

  function kpiGoalsTileShell(html, tileNum) {
    if (!html) return "";
    const stamped = /kpi-team-goal-tile/.test(html)
      ? finalizeTeamGoalTileFoot(html, tileNum)
      : kpiRelocateGoalTileChromeToFoot(stampTileNum(html, tileNum), tileNum);
    return `<div class="kpi-tile-with-projects">${stamped}</div>`;
  }

  function kpiTileFocusKey(html) {
    const m = String(html || "").match(/\bdata-kpi-focus="([^"]+)"/);
    return m ? m[1] : null;
  }

  function kpiGoalsRegisterFocuses(html, usedFocus) {
    if (!html || !usedFocus) return;
    const re = /\bdata-kpi-focus="([^"]+)"/g;
    let m;
    const text = String(html);
    while ((m = re.exec(text))) usedFocus.add(m[1]);
  }

  function kpiGoalsFocusUsed(html, usedFocus) {
    const focus = kpiTileFocusKey(html);
    return !!(focus && usedFocus && usedFocus.has(focus));
  }

  /** One visible tile per data-kpi-focus across Team Bonus, Goals, and Health Metrics. */
  function kpiGoalsPushTile(shells, usedFocus, innerHtml, tileNum) {
    if (!innerHtml) return tileNum;
    if (kpiGoalsFocusUsed(innerHtml, usedFocus)) return tileNum;
    const focus = kpiTileFocusKey(innerHtml);
    if (focus && usedFocus) usedFocus.add(focus);
    shells.push(kpiGoalsTileShell(innerHtml, tileNum));
    return tileNum + 1;
  }

  function healthMetricsPushTile(shells, usedFocus, innerHtml, tileNum) {
    if (!innerHtml) return tileNum;
    if (kpiGoalsFocusUsed(innerHtml, usedFocus)) return tileNum;
    const focus = kpiTileFocusKey(innerHtml);
    if (focus && usedFocus) usedFocus.add(focus);
    shells.push(`<div class="kpi-tile-with-projects">${kpiRelocateGoalTileChromeToFoot(stampTileNum(innerHtml, tileNum), tileNum)}</div>`);
    return tileNum + 1;
  }

  function kpiTopTeamGoalsGroupHtml(goalShells, driverFocusKeys) {
    const shells = (goalShells || []).filter(Boolean);
    if (!shells.length) return "";
    const span = shells.length;
    const keys = Array.isArray(driverFocusKeys) ? driverFocusKeys : [];
    const driverCells = [];
    for (let i = 0; i < span; i++) {
      const fk = keys[i];
      const box = fk ? teamGoalDriversBoxHtml(fk) : "";
      driverCells.push(`<div class="kpi-top-team-drivers-cell">${box}</div>`);
    }
    const hasDrivers = keys.some(
      fk => teamGoalDriversBodyHtml(fk)
        || teamGoalDriverPlaceholderOnly(fk)
        || teamGoalDriverCampaignItems(fk).length
    );
    const driversBand = hasDrivers
      ? `<div class="kpi-top-team-drivers-band">
      <p class="kpi-top-team-drivers-title">Key Marketing Drivers</p>
      <div class="kpi-top-team-drivers-grid">${driverCells.join("")}</div>
    </div>`
      : "";
    return `<div class="kpi-top-team-goals-group${hasDrivers ? " kpi-top-team-goals-has-drivers" : ""}" style="grid-column: span ${span}; --kpi-top-team-cols: ${span}" data-feedback-id="section-top-team-goals" data-feedback-label="Team Goals">
      <p class="kpi-top-team-goals-title">Team Goals</p>
      <div class="kpi-top-team-goals-cards">${shells.join("")}</div>
      ${driversBand}
    </div>`;
  }

  function monthlySpendTilesSectionHtml(tileNumStart, usedFocus) {
    let tileNum = Number(tileNumStart);
    if (!Number.isFinite(tileNum) || tileNum < 1) tileNum = 1;
    return { html: "", nextTileNum: tileNum };
  }

  function topTeamGoalsSectionHtml(tileNumStart, opts) {
    let tileNum = Number(tileNumStart);
    if (!Number.isFinite(tileNum) || tileNum < 1) tileNum = 1;
    const driverKeys = ["cash-pace", "collections-goals", "#03", "answer-rate"];
    const teamTiles = [
      kpiTeamGoalsTileShell(cashCollectedPaceCardHtml("top-team"), tileNum++),
      kpiTeamGoalsTileShell(collectionsRateGoalCardHtml(), tileNum++),
      kpiTeamGoalsTileShell(teamDuiGoalCardHtml(), tileNum++),
      kpiTeamGoalsTileShell(answerRateGoalCardHtml("top-team"), tileNum++)
    ].filter(Boolean);
    const topTeamGoalsGroup = kpiTopTeamGoalsGroupHtml(teamTiles, driverKeys);
    if (!topTeamGoalsGroup) return { html: "", nextTileNum: tileNum };
    const gridClass = "kpi-tiles-4";
    const trustMix = opts && opts.trustMixTable ? goalsTrustCreditsMixCardHtml() : "";
    return {
      html: `<section class="kpi-section kpi-section-static kpi-section-top-team-goals" data-feedback-id="section-top-team-goals" data-feedback-label="Team Goals">
        <div class="kpi-section-body kpi-section-body-flush-top">
          <div class="kpi-goals-layout">
            <div class="kpi-goals-grid kpi-stat-grid ${gridClass}">${topTeamGoalsGroup}</div>
            ${trustMix ? `<div class="kpi-top-team-trust-mix-wrap">${trustMix}</div>` : ""}
          </div>
        </div>
      </section>`,
      nextTileNum: tileNum
    };
  }

  function kpiGoalsSectionHtml(tileShells) {
    const cards = (tileShells || []).filter(Boolean).join("");
    if (!cards) return "";
    return `<section class="kpi-section kpi-section-static kpi-section-goals" data-feedback-id="section-goals" data-feedback-label="Goals">
      <div class="kpi-section-body kpi-section-body-flush-top">
        <div class="kpi-goals-layout">
          <div class="kpi-goals-grid kpi-stat-grid kpi-tiles-4">${cards}</div>
        </div>
      </div>
    </section>`;
  }

  function healthMetricsSectionHtml(startNum, usedFocus) {
    let n = Number(startNum);
    if (!Number.isFinite(n) || n < 1) n = 1;
    const focusSeen = usedFocus || new Set();
    const shells = [];
    n = healthMetricsPushTile(shells, focusSeen, searchCtrHealthMetricCardHtml(), n);
    n = healthMetricsPushTile(shells, focusSeen, clickToCallHealthMetricCardHtml(), n);
    n = healthMetricsPushTile(shells, focusSeen, searchPhoneCostHealthMetricCardHtml(), n);
    n = healthMetricsPushTile(shells, focusSeen, avgCaseCostHealthMetricCardHtml(), n);
    n = healthMetricsPushTile(shells, focusSeen, directContactToSignedHealthMetricCardHtml(), n);
    const cards = shells.join("");
    if (!cards) return { html: "", nextTileNum: n };
    return {
      html: `<section class="kpi-section kpi-section-static kpi-section-digital-goals" data-feedback-id="section-digital-goals" data-feedback-label="Health Metrics">
      ${kpiSectionStaticHead("Health Metrics")}
      <div class="kpi-section-body">
        <div class="kpi-goals-layout">
          <div class="kpi-goals-grid kpi-stat-grid kpi-tiles-4">${cards}</div>
        </div>
      </div>
    </section>`,
      nextTileNum: n
    };
  }

  function renderKpis(el, opts) {
    if (!el) return;
    if (!(opts && opts.force) && el.dataset.rendered === RENDER_VER) return;
    if (isRollupPeriod(DATA.period)) {
      el.innerHTML = `${reportHeader()}${rollup2026SectionHtml()}${practiceBucketKpiSectionHtml()}`;
      el.dataset.rendered = RENDER_VER;
      bindKpiInteractions(el);
      bindDashboardInteractions(el);
      dispatchRendered(el, "kpis");
      return;
    }
    const liveKpis = DATA.kpis.filter(k => !k.archived);
    const goals = liveKpis.filter(k => k.goal);
    const usedKpiFocus = new Set();
    const topSection = topTeamGoalsSectionHtml(1);
    kpiGoalsRegisterFocuses(topSection.html, usedKpiFocus);
    let tileNum = topSection.nextTileNum || 4;
    const spendSection = monthlySpendTilesSectionHtml(tileNum, usedKpiFocus);
    kpiGoalsRegisterFocuses(spendSection.html, usedKpiFocus);
    tileNum = spendSection.nextTileNum || tileNum;
    const middleSpecs = goals.map(k => ({ id: k.id, html: kpiGoalCardHtml(k) })).filter(s => Boolean(s.html));
    const goalsTileShells = [];
    middleSpecs.forEach(s => {
      tileNum = kpiGoalsPushTile(goalsTileShells, usedKpiFocus, s.html, tileNum);
    });
    el.innerHTML = `${reportHeader()}
      ${websiteAnalysisKpiRibbonSectionHtml()}
      ${topSection.html}
      ${spendSection.html}
      ${kpiGoalsSectionHtml(goalsTileShells)}
      ${practiceBucketKpiSectionHtml()}`;
    el.dataset.rendered = RENDER_VER;
    bindKpiInteractions(el);
    bindDashboardInteractions(el);
    dispatchRendered(el, "kpis");
  }

  /**
   * #08 panel. Impact / Results tab (campaign lead volume).
   * Data: DATA.leadsByCampaign · source KPI_SOURCES["#08"]
   */
  function leadsByCampaignPanelHtml() {
    return `<article class="kpi-split-panel" data-feedback-id="section-leads-campaign" data-feedback-label="#08 Leads by campaign">
      ${statusCorner(true)}
      ${kpiHelpBtn("#08")}
      ${kpiSectionStaticHead("Leads by Campaign", "Stacked by month")}
      <div class="kpi-split-panel-body">
        ${chartBlock({
          focus: "#08",
          title: "Leads by Campaign",
          chart: stackedLeadsByMonthChart(leadsByMonthFromChannels(DATA.leadsByCampaign)),
          legend: channelLegend(DATA.leadsByCampaign),
          table: campaignLeadsDetailTable(DATA.leadsByCampaign)
        })}
        ${sourceFootnote("#08")}
      </div>
      ${kpiRefMark("#08")}
    </article>`;
  }

  /** Results tab. map live stacks to Guide project IDs. */
  function resultsCampaignProjectMapHtml() {
    const rows = [
      ["Military Search", "#08 leads / spend", ["RETAINER", "AdEnhance"]],
      ["Core DV Search", "#08 leads / spend", ["RETAINER", "AdEnhance"]],
      ["NTGUILT Ads", "#08 leads / spend", ["NtguiltAd", "SocialAds"]],
      ["LSA intake", "#07 · #13 · phone", ["LsaCall", "HsVoip"]],
      ["Digital profiles / reviews", "#16 presence", ["DigProf", "CaseyBrand"]],
      ["Referral network", "#17 referrals", ["Referral"]],
      ["HubSpot / CRM forms", "Website forms fee", ["HsVoip", "HsSetup"]],
      ["Financial waste", "#07 spend waste", ["RETAINER", "HsVoip"]]
    ];
    const body = rows.map(([stack, metric, ids]) => [
      escapeHtml(stack),
      escapeHtml(metric),
      escapeHtml(ids.join(" · "))
    ]);
    return kpiDetailTable(["Channel / stack", "Tied KPI", "Guide project"], body);
  }

  /** Results tab. INDEX statuses that should show measurable outcomes. */
  function resultsProjectStatusBoardHtml() {
    const data = window.PROJECT_DATA || {};
    const items = [];
    if (data.retainer) items.push({ ...data.retainer, id: "RETAINER" });
    (data.projects || []).forEach(p => items.push(p));
    const keep = new Set(["required", "recommended", "launched", "wip", "started", "completed", "ongoing"]);
    const rows = items
      .filter(p => keep.has(String(p.status || "").toLowerCase().replace(/\s+/g, "")) || /wip|started|launched|recommended|required|completed|ongoing/i.test(String(p.status || "")))
      .slice(0, 18)
      .map(p => {
        const st = String(p.status || "available");
        const tip = p.id === "NtguiltAd" ? "#08 NTGUILT"
          : p.id === "RETAINER" ? "#08 Military · Core DV · mgmt"
          : p.id === "LsaCall" ? "LSA process"
          : p.id === "DigProf" ? "#16 presence"
          : p.id === "Referral" ? "#17 referrals"
          : p.id === "WasteAud" ? "Spend waste"
          : p.id === "SummerEmail" || p.id === "StackAudit" || p.id === "AccessAud" || p.id === "EmailDns" ? "Completed report-out"
          : "Guide outcomes";
        return [
          escapeHtml(p.id),
          escapeHtml(p.title || p.id),
          escapeHtml(st),
          escapeHtml(tip)
        ];
      });
    if (!rows.length) {
      return `<p class="data-inline-note">No INDEX projects with active/completed status yet.</p>`;
    }
    return `${kpiDetailTable(["ID", "Project", "Status", "Results tie-in"], rows)}
      <p class="data-inline-note">Board reads live <code>PROJECT_DATA</code> from INDEX. Completed rows also feed the report-out draft below.</p>`;
  }

  function lsaResultsStripHtml() {
    const rows = DATA.lsaEfficiency || [];
    if (!rows.length) return `<p class="data-inline-note">LSA efficiency rows not loaded.</p>`;
    const newest = chronological(rows);
    const body = newest.map(r => [
      escapeHtml(r.month),
      String(r.leads),
      String(r.charged),
      r.leads ? `${Math.round((r.charged / r.leads) * 1000) / 10}%` : "—",
      fmtMoney(r.lsaSpend),
      r.charged ? fmtMoney(r.lsaSpend / r.charged) : "—"
    ]);
    return kpiDetailTable(["Month", "Leads", "Charged", "Charge rate", "Spend", "Avg charge cost"], body);
  }

  function renderImpact(el) {
    if (!el || el.dataset.rendered === RENDER_VER) return;
    el.innerHTML = `<div class="data-grid">
      ${dataCardHtml(
        "Leads by campaign",
        "#08 · Military · Core DV · NTGUILT",
        leadsByCampaignPanelHtml(),
        { full: true, id: "results-leads-campaign" }
      )}
      ${dataCardHtml(
        "Project status board",
        "Required · recommended · launched · WIP · completed. from INDEX.",
        resultsProjectStatusBoardHtml(),
        { full: true, id: "results-status-board" }
      )}
      ${dataCardHtml(
        "LSA efficiency",
        "Inbox charge rate by month",
        lsaResultsStripHtml(),
        { full: true, id: "results-lsa" }
      )}
    </div>`;
    el.dataset.rendered = RENDER_VER;
    bindKpiInteractions(el);
    bindDashboardInteractions(el);
    dispatchRendered(el, "impact");
  }

  /**
   * #17 Referral Network. placeholder counts (null) until Referral tracking wires.
   * Doc: parked/KPI-17-REFERRAL-NETWORK.md
   */
  function totalReferralNetworkPanelHtml() {
    const segs = presencePieSegments(DATA.referrals);
    const tableRows = DATA.referrals.map(r => [
      `${star(!!r.verified)} ${escapeHtml(r.platform)}`,
      dash(r.count),
      r.delta != null ? (momChangeHtml(r.delta) || dash(r.delta)) : dash(r.delta)
    ]);
    return chartBlock({
      focus: "#17",
      title: "Referral Network Activity",
      chart: donutChart(segs),
      table: kpiDetailTable(["Channel", "Referrers", "Change"], tableRows)
    });
  }

  function dashboardSectionsHtml() {
    const depositHit = meetsTarget(DATA.avgDeposit.current, DATA.avgDeposit.target, false);
    return `<section class="kpi-section kpi-section-static" data-feedback-id="section-business-health" data-feedback-label="Pipeline & deposits">
        ${kpiSectionStaticHead("Pipeline & Source Mix")}
        <div class="kpi-section-body">
          <div class="kpi-split-grid">
            <article class="kpi-split-panel" data-feedback-id="section-cases-mom" data-feedback-label="#04 Cases MoM">
              ${statusCorner(false)}
              ${kpiSectionStaticHead("Cases MoM", "Closed · New · Red accounts")}
              <div class="kpi-split-panel-body">
                ${chartBlock({
                  focus: "#04",
                  title: "Cases by Month",
                  chart: stackedCasesMomChart(casesMomByMonth(DATA.casesMom, DATA.casesMomSeries)),
                  legend: casesMomLegend(DATA.casesMomSeries, DATA.casesMom),
                  table: casesMomDetailTable(DATA.casesMom)
                })}
              </div>
              ${kpiRefMark("#04")}
            </article>
            <article class="kpi-split-panel kpi-verified" data-feedback-id="section-source-mix" data-feedback-label="#10 Source mix">
              ${kpiSectionStaticHead("Source Mix", "Lead share by channel")}
              <div class="kpi-split-panel-body">
                ${chartBlock({
                  focus: "#10",
                  title: "Source Mix",
                  chart: donutChart(DATA.sourceMix),
                  table: sourceMixDetailTable(DATA.sourceMix)
                })}
                ${sourceFootnote("#10")}
              </div>
              ${kpiRefMark("#10")}
            </article>
          </div>
          <div class="kpi-dash-grid-2 kpi-dash-grid-1" style="margin-top:1rem">
            <div class="kpi-dash-card kpi-dash-target-bar" data-kpi-focus="#20">
              ${statusCorner(false)}
              <span class="kpi-stat-id">Avg deposit</span>
              ${avgDepositTargetBarChart()}
              <div class="kpi-stat-label">Goal $${DATA.avgDeposit.target} · placeholder current $${DATA.avgDeposit.current}</div>
              ${depositHit ? '<span class="kpi-target-hit">Target reached</span>' : ""}
              ${kpiDetailTable(
                ["Measure", "Amount"],
                [
                  ["Current (placeholder)", `$${DATA.avgDeposit.current}`],
                  ["Goal", `$${DATA.avgDeposit.target}`],
                  ["Gap", `$${DATA.avgDeposit.target - DATA.avgDeposit.current}`]
                ]
              )}
              ${kpiRefMark("#20")}
            </div>
          </div>
        </div>
      </section>`;
  }

  function presenceToneClass(status) {
    if (status === "active") return "kpi-presence kpi-presence-on";
    if (status === "building") return "kpi-presence kpi-presence-building";
    if (status === "wip") return "kpi-presence kpi-presence-wip";
    if (status === "revised") return "kpi-presence kpi-presence-revised";
    if (status === "updated") return "kpi-presence kpi-presence-updated";
    if (status === "outdated") return "kpi-presence kpi-presence-outdated";
    return "kpi-presence kpi-presence-gap";
  }

  /** Channel name; optional listing URL opens in a new tab. */
  function presenceChannelNameHtml(r) {
    const name = escapeHtml(r.platform);
    if (!r.url) return `${star(!!r.verified)} ${name}`;
    return `${star(!!r.verified)} <a class="kpi-presence-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${name}</a>`;
  }

  /** Rating column. plain value only. Directory ranks use the same cell as star ratings. */
  function presenceRatingHtml(r) {
    if (r && r.rating != null && r.rating !== "") return dash(r.rating);
    if (r && r.rank != null && Number.isFinite(Number(r.rank))) return dash(String(r.rank));
    return dash(null);
  }

  function presenceMixColumnHtml() {
    const anyVerified = DATA.reviews.some(r => r.verified);
    const sorted = sortByPresenceStatus(DATA.reviews);
    const rows = sorted.map(r => [
      presenceChannelNameHtml(r),
      presenceRatingHtml(r),
      dash(r.count),
      `<span class="${presenceToneClass(r.status)}">${escapeHtml(presenceLabel(r.status))}</span>`
    ]);
    const channelTable = kpiDetailAccordion(
      "Channel table",
      `${DATA.reviews.length} directories`,
      ["Channel", "Rating", "#", "Status"],
      rows,
      true
    );
    return chartBlock({
      focus: "#16",
      title: "Reviews by Channel",
      help: false,
      verified: anyVerified,
      chart: channelTable,
      omitTable: true
    });
  }

  function reviewsByChannelPanelHtml() {
    return presenceMixColumnHtml();
  }

  /**
   * Parked. Lead Share & Potential Revenue (#10).
   * Doc: parked/KPI-10-LEAD-SHARE-REVENUE.md
   * Restore: insert `${sourceMixPanelHtml()}` (or KPI_REPORT.parked.sourceMixPanelHtml()).
   */
  function sourceMixPanelHtml() {
    return `<article class="kpi-split-panel" data-feedback-id="section-source-mix" data-feedback-label="#10 Source mix">
      ${statusCorner(true)}
      ${kpiSectionStaticHead("Source Mix", "Lead share by channel")}
      <div class="kpi-split-panel-body">
        ${chartBlock({
          focus: "#10",
          title: "Source Mix",
          chart: donutChart(DATA.sourceMix),
          table: sourceMixDetailTable(DATA.sourceMix)
        })}
        ${sourceFootnote("#10")}
      </div>
      ${kpiRefMark("#10")}
    </article>`;
  }

  function casesMomPanelHtml() {
    return chartBlock({
      focus: "#04",
      title: "Cases by Month",
      chart: stackedCasesMomChart(casesMomByMonth(DATA.casesMom, DATA.casesMomSeries)),
      legend: casesMomLegend(DATA.casesMomSeries, DATA.casesMom),
      table: casesMomDetailTable(DATA.casesMom)
    });
  }

  function casesCreatedYearToggleHtml() {
    const y = Number(casesCreatedViewYear) === 2025 ? 2025 : 2026;
    return `<div class="kpi-report-pills kpi-cash-year-pills" role="group" aria-label="Cases created year">
      <button type="button" class="kpi-report-pill${y === 2026 ? " is-active" : ""}" data-cases-year="2026" aria-pressed="${y === 2026 ? "true" : "false"}">2026</button>
      <button type="button" class="kpi-report-pill${y === 2025 ? " is-active" : ""}" data-cases-year="2025" aria-pressed="${y === 2025 ? "true" : "false"}">2025</button>
    </div>`;
  }

  function setCasesCreatedYear(year) {
    const next = Number(year) === 2025 ? 2025 : 2026;
    if (casesCreatedViewYear === next) return;
    casesCreatedViewYear = next;
    const el = document.getElementById("kpi-report-data");
    if (el) renderData(el, { force: true });
  }

  function casesCreatedPanelHtml() {
    const year = Number(casesCreatedViewYear) === 2025 ? 2025 : 2026;
    const chartRows = cashAndCasesChartRows().filter(r => Number(r.year) === year);
    if (!chartRows.length) return "";
    const trendLegend = year === 2026
      ? `<li><span class="kpi-stack-swatch" style="background:#1e3a8a" aria-hidden="true"></span><span>2026 trend</span></li>`
      : `<li><span class="kpi-stack-swatch" style="background:#c45c26" aria-hidden="true"></span><span>2025 trend</span></li>`;
    return chartBlock({
      helpId: "cases-created",
      title: "Cases Created",
      chart: casesCreatedChart(chartRows),
      legend: `<ul class="kpi-stack-legend" aria-label="Cases chart marks">
        <li><span class="kpi-stack-swatch" style="background:#3a1a6e" aria-hidden="true"></span><span>Cases</span></li>
        ${trendLegend}
      </ul>`,
      table: `${casesCreatedTrendTable(chartRows)}${sourceFootnote("cases-created")}`
    });
  }

  /** Jan–Oct · YoY % for Data tab. Partial months keep * on the label. */
  function casesYoyComparableRows() {
    function monthPack(rows) {
      const counts = new Map();
      const partial = new Set();
      (rows || []).forEach(r => {
        if (r.newCases == null) return;
        const raw = String(r.month || "");
        const key = raw.replace(/\*$/, "");
        if (!key) return;
        counts.set(key, Number(r.newCases) || 0);
        if (/\*/.test(raw)) partial.add(key);
      });
      return { counts, partial };
    }
    const y25 = monthPack(DATA.cashCollected);
    const y26 = monthPack(DATA.cashCollected2026Ytd);
    const order = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
    return order
      .filter(m => y25.counts.has(m) && y26.counts.has(m) && y25.counts.get(m) > 0)
      .map(month => {
        const c25 = y25.counts.get(month);
        const c26 = y26.counts.get(month);
        const delta = c26 - c25;
        const yoyPct = Math.round(((c26 - c25) / c25) * 1000) / 10;
        const label = y25.partial.has(month) || y26.partial.has(month) ? `${month}*` : month;
        return { month: label, c25, c26, delta, yoyPct };
      });
  }

  function casesYoyPctChart(rows) {
    rows = chronological(rows || []);
    if (!rows.length) return "";
    const vals = rows.map(r => Number(r.yoyPct) || 0);
    /* Negative scale ends at −100%. Positive scale still clears the highest YoY bar. */
    const axisMin = -100;
    const posMax = Math.max(...vals.filter(v => v > 0), 1);
    const axisMax = chartAxisMax([posMax]);
    const w = Math.max(720, rows.length * 80 + 110);
    const h = 340;
    const pad = { l: 58, r: 18, t: 28, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / rows.length;
    const barW = Math.min(58, slot * 0.78);
    const span = axisMax - axisMin;
    const yFor = val => {
      const clamped = Math.max(axisMin, Math.min(axisMax, Number(val) || 0));
      return pad.t + plotH * (1 - (clamped - axisMin) / span);
    };
    const zeroY = yFor(0);
    const tickVals = [axisMin, Math.round(axisMin / 2), 0];
    const posStep = axisMax >= 200 ? Math.round(axisMax / 2) : Math.round(axisMax / 2) || axisMax;
    if (posStep > 0 && posStep < axisMax) tickVals.push(posStep);
    tickVals.push(axisMax);
    const ticks = [...new Set(tickVals)].sort((a, b) => a - b).map(val => {
      const y = yFor(val);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${val}%</text>
      </g>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const pct = Number(r.yoyPct) || 0;
      const y1 = yFor(pct);
      const y = Math.min(zeroY, y1);
      const bh = Math.max(4, Math.abs(zeroY - y1));
      const x = pad.l + i * slot + (slot - barW) / 2;
      const fill = pct >= 0 ? "var(--gg-positive)" : "var(--gg-negative)";
      const label = `${pct > 0 ? "+" : ""}${pct}%`;
      const labelY = pct >= 0 ? barLabelY(y, pad.t, 8) : y + bh + 14;
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="${fill}"/>
        <text x="${x + barW / 2}" y="${labelY}" text-anchor="middle" class="kpi-chart-total" style="fill:${fill}">${escapeHtml(label)}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-cash-long-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="YoY percent change in new cases, comparable months Jan through Oct, scale from negative 100 percent to positive peak">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      <line x1="${pad.l}" y1="${zeroY}" x2="${w - pad.r}" y2="${zeroY}" stroke="var(--gg-brown)" stroke-width="1.5"/>
      ${bars}
    </svg>`;
  }

  function casesYoyCountsChart(rows) {
    rows = chronological(rows || []);
    if (!rows.length) return "";
    const values = rows.flatMap(r => [r.c25, r.c26]);
    const max = chartAxisMax(values);
    const w = Math.max(720, rows.length * 80 + 110);
    const h = 340;
    const pad = { l: 58, r: 18, t: 28, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / rows.length;
    const groupW = Math.min(64, slot * 0.86);
    const barW = Math.max(12, (groupW - 6) / 2);
    const ticks = axisTicks(max, 4).map(val => {
      const y = pad.t + plotH * (1 - val / max);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${val}</text>
      </g>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const x0 = pad.l + i * slot + (slot - groupW) / 2;
      const h25 = Math.max(4, (plotH * r.c25) / max);
      const h26 = Math.max(4, (plotH * r.c26) / max);
      return `<g>
        <rect x="${x0}" y="${pad.t + plotH - h25}" width="${barW}" height="${h25}" rx="4" fill="#64748b"/>
        <rect x="${x0 + barW + 6}" y="${pad.t + plotH - h26}" width="${barW}" height="${h26}" rx="4" fill="#3a1a6e"/>
        <text x="${x0 + groupW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-cash-long-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="New cases 2025 versus 2026 by comparable month">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      ${bars}
    </svg>`;
  }

  function casesYoyDetailTable(rows) {
    return kpiDetailTable(
      ["Month", "2025", "2026", "Δ cases", "YoY %"],
      rows.map(r => [
        r.month,
        String(r.c25),
        String(r.c26),
        `${r.delta > 0 ? "+" : ""}${r.delta}`,
        `${r.yoyPct > 0 ? "+" : ""}${r.yoyPct}%`
      ])
    );
  }

  function casesYoyPanelHtml() {
    const rows = casesYoyComparableRows();
    if (!rows.length) return "";
    return chartBlock({
      helpId: "cases-yoy",
      title: "Cases Year Over Year",
      chart: casesYoyPctChart(rows),
      legend: `<ul class="kpi-stack-legend" aria-label="YoY percent marks">
        <li><span class="kpi-stack-swatch" style="background:var(--gg-positive)" aria-hidden="true"></span><span>Up vs 2025</span></li>
        <li><span class="kpi-stack-swatch" style="background:var(--gg-negative)" aria-hidden="true"></span><span>Down vs 2025</span></li>
      </ul>`,
      table: `${casesYoyDetailTable(rows)}${sourceFootnote("cases-yoy")}`
    });
  }

  function casesYoyCountsPanelHtml() {
    const rows = casesYoyComparableRows();
    if (!rows.length) return "";
    return chartBlock({
      helpId: "cases-yoy",
      title: "Cases by Comparable Month",
      chart: casesYoyCountsChart(rows),
      legend: `<ul class="kpi-stack-legend" aria-label="Year count marks">
        <li><span class="kpi-stack-swatch" style="background:#64748b" aria-hidden="true"></span><span>2025</span></li>
        <li><span class="kpi-stack-swatch" style="background:#3a1a6e" aria-hidden="true"></span><span>2026</span></li>
      </ul>`,
      table: casesYoyDetailTable(rows)
    });
  }

  const ROAS_TARGET_X = 10;

  /** Match casesLeadsSpend month keys to cashCollected2026Ytd · Sep* ↔ Sep*. */
  function cashCreditForMonth(monthKey) {
    const want = String(monthKey || "").trim();
    const wantBase = want.replace(/\*$/, "");
    const rows = DATA.cashCollected2026Ytd || [];
    const hit =
      rows.find(r => String(r.month || "").trim() === want) ||
      rows.find(r => String(r.month || "").replace(/\*$/, "").trim() === wantBase);
    if (!hit || hit.credit == null) return null;
    return Number(hit.credit);
  }

  function roasMonthlyRows() {
    const rows = chronological(DATA.casesLeadsSpend || []).filter(r => r && r.month);
    return rows.map(r => {
      const cases = r.cases == null ? null : Number(r.cases);
      const search = r.adsSpend == null ? null : Number(r.adsSpend);
      const lsa = r.lsaSpend == null ? null : Number(r.lsaSpend);
      const media =
        search == null && lsa == null
          ? null
          : (Number(search) || 0) + (Number(lsa) || 0);
      const credits = cashCreditForMonth(r.month);
      let roas = null;
      /* Skip Search $0 months. LSA-only media inflates ROAS. */
      const searchOn = search != null && search > 0;
      if (credits != null && media != null && media > 0 && searchOn) {
        roas = Math.round((credits / media) * 10) / 10;
      }
      return {
        month: r.month,
        cases,
        credits,
        search,
        lsa,
        media,
        roas
      };
    });
  }

  function roasMonthlyChart(rows) {
    const plot = chronological((rows || []).filter(r => r.roas != null));
    if (!plot.length) return "";
    const vals = plot.map(r => Number(r.roas) || 0);
    const max = chartAxisMax([...vals, ROAS_TARGET_X]);
    const w = Math.max(720, plot.length * 72 + 110);
    const h = 300;
    const pad = { l: 58, r: 22, t: 40, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / plot.length;
    const barW = Math.min(42, slot * 0.58);
    const targetY = pad.t + plotH * (1 - ROAS_TARGET_X / max);
    const ticks = axisTicks(max, 4).map(val => {
      const y = pad.t + plotH * (1 - val / max);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${val}×</text>
      </g>`;
    }).join("");
    const bars = plot.map((r, i) => {
      const v = Number(r.roas) || 0;
      const bh = Math.max(4, (plotH * v) / max);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const fill = "#64748b";
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="${fill}"/>
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total">${v.toFixed(1)}×</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-cash-long-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly return on marketing spend with ${ROAS_TARGET_X} times target">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      <line x1="${pad.l}" y1="${targetY}" x2="${w - pad.r}" y2="${targetY}" stroke="var(--gg-brown)" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="${w - pad.r}" y="${chartTopAnnoY(pad.t)}" text-anchor="end" class="kpi-chart-axis">target ${ROAS_TARGET_X}×</text>
      ${bars}
    </svg>`;
  }

  function roasMonthlyTable(rows) {
    const list = chronological(rows || []);
    return kpiDetailTable(
      ["Month", "Cases", "Credits", "Search", "LSA", "Media", "ROAS"],
      list.map(r => [
        escapeHtml(r.month),
        r.cases == null ? "—" : String(r.cases),
        r.credits == null ? "—" : `$${Math.round(r.credits).toLocaleString("en-US")}`,
        r.search == null ? "—" : `$${Math.round(r.search).toLocaleString("en-US")}`,
        r.lsa == null ? "—" : `$${Math.round(r.lsa).toLocaleString("en-US")}`,
        r.media == null ? "—" : `$${Math.round(r.media).toLocaleString("en-US")}`,
        r.roas == null ? "—" : `${r.roas.toFixed(1)}×`
      ])
    );
  }

  function roasMonthlyPanelHtml() {
    const rows = roasMonthlyRows();
    if (!rows.length) return "";
    return chartBlock({
      helpId: "roas-monthly",
      title: "Return on Marketing Spend",
      chart: roasMonthlyChart(rows),
      table: `${roasMonthlyTable(rows)}${sourceFootnote("roas-monthly")}`
    });
  }

  function findLsaEfficiencyMonth(key) {
    const want = String(key || "").replace(/\*$/, "");
    return (DATA.lsaEfficiency || []).find(r => String(r.month || "").replace(/\*$/, "") === want) || null;
  }

  function searchWeekdayAnswerPct(phoneRow) {
    const p = phoneRow || {};
    const calls = Number(p.calls) || 0;
    if (calls > 0) {
      const received = Number(p.received);
      const missed = Number(p.missed);
      const answered = Number.isFinite(received) && received >= 0
        ? received
        : Math.max(0, calls - (Number.isFinite(missed) ? missed : 0));
      return Math.round((answered / calls) * 100);
    }
    if (p.answeredPct != null) return Number(p.answeredPct);
    return null;
  }

  function answerRateRows() {
    const phone = DATA.phoneByMonth || {};
    const yelpBy = (DATA.yelpBaseline && DATA.yelpBaseline.byMonth) || {};
    const target = (DATA.phoneIntake && DATA.phoneIntake.targetPct) || 80;
    const order = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
    const partial = { Nov: true };
    return order.filter(k => phone[k] || findLsaEfficiencyMonth(k) || yelpBy[k] || yelpBy[String(k).toLowerCase()]).map(k => {
      const p = phone[k] || {};
      const searchCalls = Number(p.calls) || 0;
      const searchReceived = Number(p.received) || Math.max(0, searchCalls - (Number(p.missed) || 0));
      const searchMissed = Number(p.missed) || 0;
      const searchPct = searchWeekdayAnswerPct(p);
      const lsa = findLsaEfficiencyMonth(k);
      const lsaLeads = lsa ? Number(lsa.leads) || 0 : null;
      const lsaCharged = lsa ? Number(lsa.charged) || 0 : null;
      const lsaPct = lsaLeads
        ? Math.round((lsaCharged / lsaLeads) * 100)
        : null;
      const y = yelpBy[k] || yelpBy[String(k).toLowerCase()] || null;
      const yelpCalls = y ? Number(y.calls) || 0 : null;
      const yelpAnswered = y && y.answeredCalls != null ? Number(y.answeredCalls) : null;
      const yelpPct = yelpAnswerPctForMonth(k);
      const channelPcts = [searchPct, lsaPct, yelpPct].filter(v => v != null && Number.isFinite(v));
      const avgPct = channelPcts.length
        ? Math.round(channelPcts.reduce((sum, v) => sum + v, 0) / channelPcts.length)
        : null;
      return {
        month: partial[k] ? `${k}*` : k,
        key: k,
        searchCalls,
        searchReceived,
        searchMissed,
        searchPct,
        lsaLeads,
        lsaCharged,
        lsaPct,
        yelpCalls,
        yelpAnswered,
        yelpPct,
        avgPct,
        channelCount: channelPcts.length,
        target,
        /* Keep answeredPct alias for KPI tile Search-only callers. */
        answeredPct: searchPct,
        calls: searchCalls,
        received: searchReceived,
        missed: searchMissed
      };
    });
  }

  function answerRateChart(rows) {
    const plot = chronological((rows || []).filter(r => r.avgPct != null));
    if (!plot.length) return "";
    const target = (plot[0] && plot[0].target) || 80;
    const max = 100;
    const w = Math.max(380, plot.length * 52 + 76);
    const h = 300;
    const pad = { l: 58, r: 18, t: 40, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const slot = plotW / plot.length;
    const barW = Math.min(58, slot * 0.78);
    const targetY = pad.t + plotH * (1 - target / max);
    const ticks = [0, 25, 50, 75, 100].map(val => {
      const y = pad.t + plotH * (1 - val / max);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${val}%</text>
      </g>`;
    }).join("");
    const bars = plot.map((r, i) => {
      const v = Number(r.avgPct) || 0;
      const bh = Math.max(4, (plotH * v) / max);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      const fill = "#64748b";
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="${fill}"/>
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total">${v}%</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}</text>
      </g>`;
    }).join("");
    return `<svg class="kpi-chart-svg kpi-chart-svg-plot kpi-answer-rate-chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Average answer rate across Search, LSA, and Yelp with ${target} percent target">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      <line x1="${pad.l}" y1="${targetY}" x2="${w - pad.r}" y2="${targetY}" stroke="var(--gg-brown)" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="${w - pad.r}" y="${chartTopAnnoY(pad.t)}" text-anchor="end" class="kpi-chart-axis">target ${target}%</text>
      ${bars}
    </svg>`;
  }

  function answerRateTable(rows) {
    return kpiDetailTable(
      [
        "Month",
        "Avg %",
        "Search %",
        "LSA %",
        "Yelp %"
      ],
      newestFirst(rows || []).map(r => {
        const key = r.key || String(r.month || "").replace(/\*$/, "");
        return [
          escapeHtml(r.month),
          r.avgPct == null ? "—" : `${r.avgPct}%`,
          answerRateTrackLabel(answerRateSearchStatus(key)),
          answerRateTrackLabel(answerRateLsaStatus(key)),
          answerRateTrackLabel(answerRateYelpStatus(key))
        ];
      })
    );
  }

  function answerRatePanelHtml() {
    const rows = answerRateRows();
    if (!rows.length) return "";
    return chartBlock({
      focus: "#21",
      help: false,
      chart: answerRateChart(rows),
      table: `${answerRateTable(rows)}${sourceFootnote("answer-rate")}`
    });
  }

  function answerRateDecemberGoalNoteHtml() {
    const bullets = [
      "Missed calls are missed cases. Search and LSA spend still lands when nobody picks up, but the firm gets no conversation, consult, or signed fee.",
      "Near-perfect answer rate keeps paid leads from leaking between the ad and intake.",
      "December is a strong month to lock this as a team goal. Holiday cover and form volume both spike.",
      "Stretch target is 90% answered. A month at 90% earns a $1,500 bonus.",
      "Beat the starting average by 30% month over month and the minimum goal rises with a $500 bonus."
    ];
    const refs = [
      {
        label: "Clio 2024 Legal Trends Report",
        url: "https://www.clio.com/about/press/clio-latest-legal-trends-report/",
        note: "Secret shopper study found only 40% of firms answered the first phone call and 48% were unreachable overall."
      },
      {
        label: "Harvard Business Review: The Short Life of Online Sales Leads",
        url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
        note: "Firms that respond within an hour are far more likely to qualify a web lead than firms that wait."
      },
      {
        label: "Clio: Law Firm Intake Process",
        url: "https://www.clio.com/blog/fall-in-love-law-firm-client-intake-process/",
        note: "Clients expect a prompt reply on phone, email, and web intake. Slow pickup is a common firm gap."
      }
    ];
    const items = bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("");
    const refItems = refs.map(r => {
      return `<li><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)}</a>. ${escapeHtml(r.note)}</li>`;
    }).join("");
    return `<ul class="kpi-work-goal-note kpi-answer-rate-intro">${items}</ul>
      <h4 class="kpi-answer-rate-refs-head">References</h4>
      <ul class="kpi-work-goal-note kpi-answer-rate-refs">${refItems}</ul>`;
  }

  function answerRateDataSectionHtml() {
    const panel = answerRatePanelHtml();
    if (!panel) return "";
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-answer-rate" data-feedback-label="Answer rate">
      ${statusCorner(true)}
      ${kpiHelpBtn("answer-rate")}
      ${kpiSectionStaticHead("Answer Rate", "Avg of Search · LSA · Yelp · team goal ≥ 80%")}
      <div class="kpi-section-body">
        ${answerRateDecemberGoalNoteHtml()}
        <div class="data-chart-table-stack">
          ${panel}
        </div>
      </div>
    </section>`;
  }

  function avgDepositPanelHtml() {
    const depositHit = meetsTarget(DATA.avgDeposit.current, DATA.avgDeposit.target, false);
    return `<div class="kpi-dash-card kpi-dash-target-bar" data-kpi-focus="#20">
      ${statusCorner(false)}
      <span class="kpi-stat-id">Avg deposit</span>
      ${avgDepositTargetBarChart()}
      <div class="kpi-stat-label">Goal $${DATA.avgDeposit.target} · placeholder current $${DATA.avgDeposit.current}</div>
      ${depositHit ? '<span class="kpi-target-hit">Target reached</span>' : ""}
      ${kpiDetailTable(
        ["Measure", "Amount"],
        [
          ["Current (placeholder)", `$${DATA.avgDeposit.current}`],
          ["Goal", `$${DATA.avgDeposit.target}`],
          ["Gap", `$${DATA.avgDeposit.target - DATA.avgDeposit.current}`]
        ]
      )}
      ${kpiRefMark("#20")}
    </div>`;
  }

  function dataCardHtml(title, note, body, opts) {
    const full = opts && opts.full ? " data-grid-full" : "";
    const extraClass = opts && opts.className ? ` ${escapeHtml(opts.className)}` : "";
    const id = opts && opts.id ? ` id="${escapeHtml(opts.id)}"` : "";
    const inputNeeded = opts && opts.inputNeeded;
    const inputClass = inputNeeded ? " data-card-input-needed" : "";
    const disabled = inputNeeded ? ' aria-disabled="true"' : "";
    const inputProjectEgg = opts && opts.inputProjectId
      ? projectEggLink(opts.inputProjectId, opts.inputProjectLabel, opts.inputProjectEgg)
      : "";
    const head = title ? `<h3>${escapeHtml(title)}</h3>` : "";
    return `<section class="data-card${full}${extraClass}${inputClass}"${id}${disabled}>
      ${head}
      ${note ? `<p class="data-card-note">${escapeHtml(note)}</p>` : ""}
      <div class="data-card-body">${body || ""}</div>
      ${inputNeeded ? '<div class="data-input-needed-overlay" role="status">Data Input Needed</div>' : ""}
      ${inputProjectEgg}
    </section>`;
  }

  function trustTransfersSectionHtml() {
    const trust = DATA.trustTransfers;
    if (!trust) return "";
    const rows = (trust.monthly || []).filter(r => (r.applications || 0) > 0 || /\*/.test(String(r.month || "")));
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-trust-transfers" data-feedback-label="Trust applications">
      ${statusCorner(true)}
      ${kpiSectionStaticHead("Trust Applications", `Ledger through ${formatPulledMd(trust.rangeEnd) || "—"}`)}
      <div class="kpi-section-body">
        ${chartBlock({
          title: "Trust Applications",
          chart: trustApplicationsChart(trust.monthly || []),
          table: trustTransfersTable(trust)
        })}
      </div>
    </section>`;
  }

  function searchEfficiencyDataSectionHtml() {
    const months = chronological(DATA.channelMonths || []).filter(m => m && Number(m.searchSpend) >= 0);
    if (!months.length) return "";
    const phone = DATA.phoneByMonth || {};
    const rows = newestFirst(months).map(m => {
      const key = String(m.month || "").replace(/\*$/, "");
      const p = phone[key] || {};
      const calls = Number(p.calls) || Number(m.search) || 0;
      const received = Number(p.received) || 0;
      const missed = Number(p.missed) || 0;
      const spend = Number(m.searchSpend) || 0;
      const answeredPct = p.answeredPct != null ? p.answeredPct : (calls ? Math.round((received / calls) * 100) : null);
      return [
        escapeHtml(m.month),
        fmtMoney(spend),
        String(received),
        String(missed),
        answeredPct != null ? `${answeredPct}%` : "—",
        calls ? fmtMoney(spend / calls) : "—",
        received ? fmtMoney(spend / received) : "—"
      ];
    });
    return `<section class="kpi-section kpi-section-static kpi-verified kpi-aug-updated" data-feedback-id="section-search-efficiency" data-feedback-label="Search efficiency">
      ${statusCorner(true)}
      ${kpiSectionStaticHead("Search Efficiency", "Call details + activities")}
      <div class="kpi-section-body">
        ${chartBlock({
          title: "Search Efficiency",
          table: kpiDetailTable(
            ["Month", "Search $", "Received", "Missed", "Answer %", "$ / call", "$ / answered"],
            rows
          )
        })}
        <p class="data-inline-note">Aug* Search calls through Aug 14 from Call details (4) · no rows Aug 15–24 · Search $ from account_activities_202608(3) NTGUILT clicks only.</p>
      </div>
    </section>`;
  }

  function goalsWorkListHtml(items, ordered, preserveOrder) {
    const filtered = (items || []).filter(item => item && item.text);
    const rows = preserveOrder
      ? filtered
      : filtered.slice().sort((a, b) => {
          const ak = a.kind === "individual" ? 1 : 0;
          const bk = b.kind === "individual" ? 1 : 0;
          return ak - bk;
        });
    if (!rows.length) return "";
    const bullets = rows.map(item => {
      const who = item.who ? `<span class="kpi-work-goal-bullet-who">${escapeHtml(item.who)}:</span> ` : "";
      return `<li>${who}${escapeHtml(item.text)}</li>`;
    }).join("");
    const tag = ordered ? "ol" : "ul";
    return `<${tag} class="kpi-work-goal-bullets">${bullets}</${tag}>`;
  }

  function goalsWorkCardHtml(opts) {
    const insightItems = Array.isArray(opts.insights)
      ? opts.insights.filter(Boolean)
      : [];
    const insightsHtml = insightItems.length
      ? `<div class="kpi-work-goal-highlight kpi-insights-tile">
            <span class="kpi-insights-tile-title">${escapeHtml(opts.insightsTitle || "Business Insights")}</span>
            <ul class="kpi-insights-list">${insightItems.map(line => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
          </div>`
      : (opts.highlight ? `<p class="kpi-work-goal-highlight">${escapeHtml(opts.highlight)}</p>` : "");
    const headHtml = (!opts.hideHead && (opts.title || opts.nowHtml))
      ? `<div class="kpi-work-goal-head">
        <span class="kpi-work-goal-title">${escapeHtml(opts.title || "")}</span>
        ${opts.nowHtml ? `<span class="kpi-work-goal-now">${opts.nowHtml}</span>` : ""}
      </div>`
      : "";
    const statsItems = Array.isArray(opts.stats) ? opts.stats.filter(s => s && s.label) : [];
    const statsHtml = statsItems.length
      ? `<div class="kpi-work-goal-stats" role="group" aria-label="${escapeHtml(opts.statsAria || "Collection rate windows")}">${statsItems.map(item => `<div class="kpi-work-goal-stat"><span class="kpi-work-goal-stat-label">${escapeHtml(item.label)}</span><span class="kpi-work-goal-stat-val">${item.valueHtml != null ? item.valueHtml : escapeHtml(item.value != null ? String(item.value) : "—")}</span></div>`).join("")}</div>`
      : "";
    return `<div class="kpi-work-goal-section" data-kpi-focus="${escapeHtml(opts.focus || "")}">
      ${headHtml}
      ${statsHtml}
      ${opts.note ? `<p class="kpi-work-goal-note">${escapeHtml(opts.note)}</p>` : ""}
      ${insightsHtml}
      ${goalsWorkListHtml(opts.goals, opts.ordered, Boolean(opts.preserveOrder))}
    </div>`;
  }

  function goalsAnswerRateCardHtml() {
    const rows = answerRateRows();
    const last = rows.length ? rows[rows.length - 1] : null;
    const target = (DATA.phoneIntake && DATA.phoneIntake.targetPct) || 80;
    const pct = last && last.avgPct != null ? Number(last.avgPct) : null;
    const ready = pct != null && Number.isFinite(pct);
    const value = ready ? `${pct}%` : "—";
    const month = last ? last.month : "the latest month on file";
    return goalsWorkCardHtml({
      title: "Answer Rate",
      focus: "answer-rate",
      nowHtml: escapeHtml(value),
      note: ready ? `${month} average` : "",
      aria: `Answer Rate ${value}. Team, Romina, Andrew, Jack, and Casey each work toward at least ${target} percent.`,
      help: kpiHelpBtn("answer-rate"),
      goals: [
        {
          who: "Team",
          kind: "team",
          text: `Firm Search phone answer rate at least ${target}% on all Call details phones in the month.`,
          reward: "1.5× team mark when the collective average clears 90%",
          payout: "Multiplier only. Answer pay is an individual flat and is not set",
          spiffCost: "Not set",
          state: ready ? (pct >= target ? "met" : "short") : ""
        },
        {
          who: "Romina",
          kind: "individual",
          text: `Her phone-cover months at ${target}% or better`,
          reward: "Answer pay is an individual flat and is not set",
          payout: "Clears with her cover months at the team mark",
          spiffCost: "Not set"
        },
        {
          who: "Andrew",
          kind: "individual",
          text: `Sets the annual personal average bar with Romina. Team Search answer rate still must clear ${target}%`,
          reward: "No individual answer flat. Owner sets the staff bar",
          payout: "—",
          spiffCost: "—"
        },
        {
          who: "Jack",
          kind: "individual",
          text: `His phone-cover months at ${target}% or better`,
          reward: "Answer pay is an individual flat and is not set",
          payout: "Clears with his cover months at the team mark",
          spiffCost: "Not set"
        },
        {
          who: "Casey",
          kind: "individual",
          text: `Her phone-cover months at ${target}% or better`,
          reward: "Answer pay is an individual flat and is not set",
          payout: "Clears with her cover months at the team mark",
          spiffCost: "Not set"
        }
      ]
    });
  }

  function goalsClickCallCardHtml() {
    const key = periodToChannelMonth(DATA.period);
    const m = computeDigitalQualityMetrics(key);
    const goal = (DATA.digitalGoals && DATA.digitalGoals.clickToCall) || 15;
    const pct = m.clickToCall != null && Number.isFinite(m.clickToCall) ? m.clickToCall : null;
    const ready = pct != null;
    const shown = ready ? Math.round(pct * 10) / 10 : null;
    const value = ready ? `${shown}%` : "—";
    const yelp = yelpAdAnalyticsForMonth(key);
    const imprNote = funnelAdsImprClicksFootnote(key);
    return goalsWorkCardHtml({
      title: "Click to Call",
      focus: "dg-click-call",
      nowHtml: escapeHtml(value),
      note: imprNote || (key ? `${key} Search` : ""),
      aria: `Click to call ${value}. Account, Search, and Yelp each aim for at least ${goal} percent.`,
      help: kpiHelpBtn("dg-click-call"),
      goals: [
        {
          who: "Account",
          kind: "team",
          text: `At least ${goal}% of clicks become a call`,
          reward: "—",
          payout: "—",
          spiffCost: "—",
          state: ready ? (pct >= goal ? "met" : "short") : ""
        },
        {
          who: "Search",
          kind: "team",
          text: `Search click to call at least ${goal}%`,
          reward: "—",
          payout: "—",
          spiffCost: "—",
          state: ready ? (pct >= goal ? "met" : "short") : ""
        },
        {
          who: "Yelp",
          kind: "team",
          text: yelp ? `Yelp click to call at least ${goal}% on ${yelp.clicks} clicks` : `Yelp click to call at least ${goal}% when clicks are on file`,
          reward: "—",
          payout: "—",
          spiffCost: "—"
        }
      ]
    });
  }

  function goalsRevenueCardHtml() {
    const model = cashMonthPaceModel(revenueDialPaceGoal());
    if (!model) return "";
    const goal = cashGoalMonthly();
    const credit = Number(model.credit) || 0;
    const value = fmtMoney(credit);
    return goalsWorkCardHtml({
      title: "Revenue",
      focus: "cash-pace",
      nowHtml: escapeHtml(value),
      note: "Collected this month",
      aria: `Revenue ${value}. Team goal ${fmtMoney(goal)}. Projected ${fmtMoney(model.projected)}.`,
      help: kpiHelpBtn("cash-pace"),
      goals: [
        {
          who: "Team",
          kind: "team",
          text: `Collect ${fmtMoney(goal)} this month.`
        },
        {
          who: "Pace",
          kind: "team",
          text: `Current path lands near ${fmtMoney(model.projected)}.`
        },
        {
          who: "Romina",
          kind: "individual",
          text: "Work the collections ladder toward the cash target, flat tiers $150, $300, or $500 / mo."
        }
      ]
    });
  }

  function goalsYoyCardHtml() {
    const rows = casesYoyComparableRows();
    const last = rows.length ? rows[rows.length - 1] : null;
    if (!last) return "";
    const pct = Number(last.yoyPct);
    const ready = Number.isFinite(pct);
    const value = ready ? `${pct > 0 ? "+" : ""}${pct}%` : "—";
    const key = periodToChannelMonth(DATA.period);
    const cashRow = (DATA.cashCollected2026Ytd || []).find(r => String(r.month || "").replace(/\*$/, "") === key);
    const monthCases = cashRow && cashRow.newCases != null ? Number(cashRow.newCases) : null;
    return goalsWorkCardHtml({
      title: "Cases",
      focus: "cases-yoy",
      nowHtml: escapeHtml(value),
      note: `${last.month} versus 2025`,
      aria: `Cases ${value} in ${last.month}. Team goals are above 2025 and at least 23 new cases.`,
      help: kpiHelpBtn("cases-yoy"),
      goals: [
        {
          who: "Team",
          kind: "team",
          text: `Beat ${last.month} 2025 new cases.`
        },
        {
          who: "Team",
          kind: "team",
          text: "At least 23 new cases this month."
        },
        {
          who: "Romina",
          kind: "individual",
          text: "9 to 11 signed cases target month, flat tiers $300, $600, $1,000, or $1,500 / mo."
        }
      ]
    });
  }

  function goalsFeeCardHtml() {
    const rows = (DATA.feeByPractice || [])
      .map(r => ({
        name: String(r.name || ""),
        quoted: Number(r.mean) || 0,
        trust: Number(r.trustMean) || 0,
        gap: (Number(r.mean) || 0) - (Number(r.trustMean) || 0)
      }))
      .filter(r => r.name && r.quoted > 0)
      .sort((a, b) => b.gap - a.gap)
      .slice(0, 3);
    if (!rows.length) return "";
    const top = rows[0];
    const value = fmtMoney(top.trust);
    return goalsWorkCardHtml({
      title: "Practice Fee",
      focus: "#29",
      nowHtml: escapeHtml(value),
      note: `${top.name} trust`,
      aria: rows.map(r => `${r.name} trust ${fmtMoney(r.trust)} toward quoted ${fmtMoney(r.quoted)}`).join(". "),
      help: kpiHelpBtn("#29"),
      goals: rows.map(r => ({
        who: r.name,
        kind: "team",
        text: `Trust ${fmtMoney(r.trust)} toward quoted ${fmtMoney(r.quoted)}`,
        reward: "—",
        payout: "—",
        spiffCost: "—",
        state: r.trust >= r.quoted ? "met" : "short"
      }))
    });
  }

  function clientReferralsReviewPack() {
    const pack = DATA.clientReferralsReview || {};
    const monthGoal = Number(pack.monthlyReviewsPerAttorney) || 2;
    const quarterGoal = Number(pack.quarterlyReviewsPerAttorney) || (monthGoal * 3);
    const yearGoal = Number(pack.yearlyReviewsPerAttorney) || (monthGoal * 12);
    const attorneys = (pack.attorneys || []).map(row => {
      const yelp = Number(row.yelpHits) || 0;
      const google = Number(row.googleHits) || 0;
      const reviewsMonth = Number(row.reviewsMonth) || 0;
      const reviewsQuarter = Number(row.reviewsQuarter) || 0;
      const reviewsYear = Number(row.reviewsYear) || 0;
      return {
        who: String(row.who || ""),
        yelpHits: yelp,
        googleHits: google,
        hits: yelp + google,
        reviewsMonth,
        reviewsQuarter,
        reviewsYear,
        monthGoal,
        quarterGoal,
        yearGoal,
        yelpSlug: String(row.yelpSlug || ""),
        googleSlug: String(row.googleSlug || "")
      };
    }).filter(r => r.who);
    const totalYelpHits = attorneys.reduce((n, r) => n + r.yelpHits, 0);
    const totalGoogleHits = attorneys.reduce((n, r) => n + r.googleHits, 0);
    const totalHits = totalYelpHits + totalGoogleHits;
    const teamMonthGoal = attorneys.length * monthGoal;
    const teamQuarterGoal = attorneys.length * quarterGoal;
    const teamYearGoal = attorneys.length * yearGoal;
    const gbpProfile = reviewProfileByPlatform("Google Business Profile");
    const yelpProfile = reviewProfileByPlatform("Yelp");
    const monthKey = periodToChannelMonth(DATA.period) || "Nov";
    const quarterMap = {
      Jan: ["Jan", "Feb", "Mar"], Feb: ["Jan", "Feb", "Mar"], Mar: ["Jan", "Feb", "Mar"],
      Apr: ["Apr", "May", "Jun"], May: ["Apr", "May", "Jun"], Jun: ["Apr", "May", "Jun"],
      Jul: ["Jul", "Aug", "Sep"], Aug: ["Jul", "Aug", "Sep"], Sep: ["Jul", "Aug", "Sep"],
      Oct: ["Oct", "Nov", "Dec"], Nov: ["Oct", "Nov", "Dec"], Dec: ["Oct", "Nov", "Dec"]
    };
    const yearMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const sumFirmReviews = (months) => months.reduce((sum, m) => {
      const g = reviewProfileMonthNew(gbpProfile, m);
      const y = reviewProfileMonthNew(yelpProfile, m);
      return sum + (g != null && Number.isFinite(Number(g)) ? Number(g) : 0) + (y != null && Number.isFinite(Number(y)) ? Number(y) : 0);
    }, 0);
    const teamReviewsMonth = sumFirmReviews([monthKey]);
    const teamReviewsQuarter = sumFirmReviews(quarterMap[monthKey] || [monthKey]);
    const teamReviewsYear = sumFirmReviews(yearMonths);
    return {
      asOf: pack.asOf || "",
      monthGoal,
      quarterGoal,
      yearGoal,
      teamMonthGoal,
      teamQuarterGoal,
      teamYearGoal,
      teamReviewsMonth,
      teamReviewsQuarter,
      teamReviewsYear,
      attorneys,
      totalYelpHits,
      totalGoogleHits,
      totalHits
    };
  }

  function goalsClientReferralsReviewCardHtml() {
    const pack = clientReferralsReviewPack();
    if (!pack.attorneys.length) return "";
    return goalsWorkCardHtml({
      title: "Client Review",
      focus: "client-referrals-review",
      nowHtml: escapeHtml(String(pack.totalHits)),
      goals: [
        {
          who: "Each Attorney",
          kind: "individual",
          text: `${pack.monthGoal} client reviews per month, ${pack.quarterGoal} per quarter, ${pack.yearGoal} per year.`
        }
      ]
    });
  }

  function goalsLeadResponseCardHtml() {
    const cls = Array.isArray(DATA.casesLeadsSpend) ? DATA.casesLeadsSpend : [];
    const novRow = cls.find(r => /^Nov/i.test(String(r.month || ""))) || cls[cls.length - 1] || null;
    const octRow = cls.find(r => /^Oct/i.test(String(r.month || ""))) || null;
    const novPhone = (DATA.phoneByMonth && DATA.phoneByMonth.Nov) || null;
    const junPhone = (DATA.phoneByMonth && DATA.phoneByMonth.Jun) || null;
    const lsaRows = Array.isArray(DATA.lsaEfficiency) ? DATA.lsaEfficiency : [];
    const novLsa = lsaRows.find(r => /^Nov/i.test(String(r.month || ""))) || lsaRows[lsaRows.length - 1] || null;
    const octLsa = lsaRows.find(r => /^Oct/i.test(String(r.month || ""))) || null;
    const chRows = Array.isArray(DATA.channelMonths) ? DATA.channelMonths : [];
    const novAds = (DATA.funnelAds && DATA.funnelAds.Nov) || null;
    const octAds = (DATA.funnelAds && DATA.funnelAds.Oct) || null;
    const econByMonth = (DATA.salesFunnelCaseEconomics && DATA.salesFunnelCaseEconomics.byMonth) || {};
    if (!novRow) return "";
    const novLeads = Math.ceil(Number(novRow.leads) || 0);
    const octLeads = octRow ? Math.ceil(Number(octRow.leads) || 0) : 0;
    const novForms = Math.ceil(Number(novRow.websiteLeads) || 0);
    const octForms = octRow ? Math.ceil(Number(octRow.websiteLeads) || 0) : 0;
    const novCases = Math.ceil(Number(novRow.cases) || 0);
    const decCasesGoal = 23;
    const leadsUpPct = octLeads > 0 ? Math.round(((novLeads - octLeads) / octLeads) * 100) : 0;
    const leadToCasePct = novLeads > 0 ? Math.round((novCases / novLeads) * 1000) / 10 : 0;
    const targetAnswerPct = (DATA.phoneIntake && DATA.phoneIntake.targetPct) || 80;
    const searchAnsPct = novPhone && novPhone.answeredPct != null ? Number(novPhone.answeredPct) : 0;
    const novReceived = novPhone ? Math.ceil(Number(novPhone.received) || 0) : 0;
    const novMissed = novPhone ? Math.ceil(Number(novPhone.missed) || 0) : 0;
    const junAnsPct = junPhone && junPhone.answeredPct != null ? Number(junPhone.answeredPct) : 71;
    const recordCases = cls.reduce((m, r) => Math.max(m, Math.ceil(Number(r.cases) || 0)), 0) || 36;
    const lsaLeads = novLsa ? Math.ceil(Number(novLsa.leads) || 0) : 0;
    const octLsaLeads = octLsa ? Math.ceil(Number(octLsa.leads) || 0) : 0;
    const lsaUpPct = octLsaLeads > 0 ? Math.round(((lsaLeads - octLsaLeads) / octLsaLeads) * 100) : 0;
    const lsaCharged = novLsa ? Math.ceil(Number(novLsa.charged) || 0) : 0;
    const lsaChargedPct = lsaLeads > 0 ? Math.round((lsaCharged / lsaLeads) * 100) : 0;
    const novLsaSpend = novLsa ? Number(novLsa.lsaSpend) || 0 : 0;
    const lsaCostPerCharged = lsaCharged > 0 ? novLsaSpend / lsaCharged : 0;
    const lsaCostPerLead = lsaLeads > 0 ? novLsaSpend / lsaLeads : 0;
    const totalLsaAll = chRows.reduce((s, r) => s + Math.ceil(Number(r.lsa) || 0), 0);
    const totalNetLeadsAll = chRows.reduce((s, r) => (
      s + Math.ceil(Number(r.search) || 0) + Math.ceil(Number(r.lsa) || 0) + Math.ceil(Number(r.hubspotForms ?? r.hubspot) || 0)
      + Math.ceil(Number(r.yelp) || 0) + Math.ceil(Number(r.justia) || 0) + Math.ceil(Number(r.findlaw) || 0)
    ), 0);
    const lsaSharePct = totalNetLeadsAll > 0 ? Math.round((totalLsaAll / totalNetLeadsAll) * 100) : 49;
    const formsLeadsAll = chRows.reduce((s, r) => s + Math.ceil(Number(r.hubspotForms ?? r.hubspot) || 0), 0);
    const formsSignedAll = Object.keys(econByMonth).reduce((s, k) => {
      const m = econByMonth[k] && econByMonth[k].signedByChannel;
      return s + Math.ceil(Number(m && m.Websites) || 0);
    }, 0);
    const formsClosePct = formsLeadsAll > 0 ? Math.round((formsSignedAll / formsLeadsAll) * 1000) / 10 : 0;
    const novFormsSigned = econByMonth.Nov && econByMonth.Nov.signedByChannel
      ? Math.ceil(Number(econByMonth.Nov.signedByChannel.Websites) || 0)
      : 0;
    const novFormsClosePct = novForms > 0 ? Math.round((novFormsSigned / novForms) * 1000) / 10 : 0;
    const novClicks = novAds ? Math.ceil(Number(novAds.clicks) || 0) : 0;
    const octClicks = octAds ? Math.ceil(Number(octAds.clicks) || 0) : 0;
    const novImpr = novAds ? Math.ceil(Number(novAds.impressions) || 0) : 0;
    const novSearchCalls = novAds ? Math.ceil(Number(novAds.phoneCalls) || 0) : 0;
    const novSearchSpend = novAds ? Number(novAds.searchSpendLock) || 0 : 0;
    const clicksUpPct = octClicks > 0 ? Math.round(((novClicks - octClicks) / octClicks) * 100) : 0;
    const searchCtr = novImpr > 0 ? Math.round((novClicks / novImpr) * 1000) / 10 : 0;
    const clickToCallPct = novClicks > 0 ? Math.round((novSearchCalls / novClicks) * 1000) / 10 : 0;
    const searchCostPerCall = novSearchCalls > 0 ? novSearchSpend / novSearchCalls : 0;
    const dirLeadsAll = chRows.reduce((s, r) => s + Math.ceil(Number(r.findlaw) || 0) + Math.ceil(Number(r.justia) || 0), 0);
    const dirSignedAll = Object.keys(econByMonth).reduce((s, k) => {
      const m = econByMonth[k] && econByMonth[k].signedByChannel;
      return s + Math.ceil(Number(m && m.FindLaw) || 0) + Math.ceil(Number(m && m.Justia) || 0);
    }, 0);
    const lastCh = chRows[chRows.length - 1] || {};
    const dirMonthlySpend = (Number(lastCh.justiaSpend) || 1500) + (Number(lastCh.findlawSpend) || 924.38);
    const avgFee = (DATA.cashCollectedTotals && Number(DATA.cashCollectedTotals.contractedMean)) || 5661;
    const targetCasesAt16 = Math.ceil(novLeads * 0.16);
    const addCasesAt16 = Math.max(0, targetCasesAt16 - novCases);
    const addRevAt16 = addCasesAt16 * avgFee;
    const ansRows = answerRateRows();
    const novAnsRow = ansRows.find(r => r.key === "Nov") || ansRows[ansRows.length - 1] || null;
    const junAnsRow = ansRows.find(r => r.key === "Jun") || null;
    const novAllAnsPct = novAnsRow && novAnsRow.avgPct != null ? Number(novAnsRow.avgPct) : searchAnsPct;
    const junAllAnsPct = junAnsRow && junAnsRow.avgPct != null ? Number(junAnsRow.avgPct) : junAnsPct;
    const asOf = resolveTileAsOf("lead-response-goals") || "2026-11-27";
    const corner = periodFreshMark(true, true, `${leadToCasePct}%`, asOf, null, "lead-response-goals");
    const insights = [
      `Lead volume climbed ${leadsUpPct}% in November to ${novLeads} leads, led by LSA at ${lsaLeads} and HubSpot Forms rising to ${novForms}.`,
      `All-channel answer rate averaged ${novAllAnsPct}% in November, down from ${junAllAnsPct}% in June when the firm signed ${recordCases} cases.`,
      `Moving lead-to-case conversion from ${leadToCasePct}% to 16% on current volume adds ${addCasesAt16} signed cases and about ${fmtMoney(addRevAt16)} in case value without raising ad spend.`
    ];
    return goalsWorkCardHtml({
      hideHead: true,
      focus: "answer-rate",
      insightsTitle: "Business Insights",
      insights,
      ordered: true,
      corner,
      help: kpiHelpBtn("lead-response-goals"),
      aria: `Business Insights. ${novLeads} Nov* leads, ${novAllAnsPct} percent all-channel answer rate, ${leadToCasePct} percent lead conversion toward 16 percent, ${novCases} new cases.`,
      goals: []
    });
  }

  function firmCollectiveFeeRealizationPct(net, listed) {
    const n = Number(net);
    const l = Number(listed);
    if (!(l > 0) || !Number.isFinite(n)) return null;
    return Math.round((n / l) * 1000) / 10;
  }

  function firmCollectiveSumRows(rows, netKey, listedKey) {
    let net = 0;
    let listed = 0;
    (rows || []).forEach(r => {
      net += Number(r[netKey]) || 0;
      listed += Number(r[listedKey]) || 0;
    });
    return { net, listed };
  }

  function firmFeeRealizationPct() {
    const pack = DATA.practiceBucketBreakdown;
    const rows = pack && Array.isArray(pack.rows) ? pack.rows : [];
    if (!rows.length) return null;
    const { net, listed } = firmCollectiveSumRows(rows, "netTrustPaid", "listedFee");
    return firmCollectiveFeeRealizationPct(net, listed);
  }

  /** Open priced caseload Q3+Q4 2026 unless collectionGoals.rolling6Pct is set. */
  function firmOpenPricedListedFeeTotal() {
    const pack = DATA.flatFeeByAttorney;
    const quarters = pack && Array.isArray(pack.quarters) ? pack.quarters : [];
    const recent = quarters.filter(q => String(q.id || "").startsWith("2026-Q"));
    if (!recent.length) return null;
    let listed = 0;
    recent.forEach(q => {
      (q.rows || []).forEach(r => {
        listed += Number(r.total) || 0;
      });
    });
    return listed > 0 ? listed : null;
  }

  /** Firm collective Σ collected ÷ Σ quoted on 2026-Q3+Q4 open priced rows. Per matter collected ≤ quoted; over-quote is a data error on refresh. */
  function firmFeeRealizationRolling6Pct() {
    const stored = DATA.collectionGoals && Number(DATA.collectionGoals.rolling6Pct);
    if (Number.isFinite(stored) && stored > 0) {
      return stored <= 1 ? Math.round(stored * 1000) / 10 : Math.round(stored * 10) / 10;
    }
    const pack = DATA.flatFeeByAttorney;
    const quarters = pack && Array.isArray(pack.quarters) ? pack.quarters : [];
    const recent = quarters.filter(q => String(q.id || "").startsWith("2026-Q"));
    if (!recent.length) return null;
    let net = 0;
    let listed = 0;
    recent.forEach(q => {
      const sums = firmCollectiveSumRows(q.rows, "netTrustPaid", "total");
      net += sums.net;
      listed += sums.listed;
    });
    return firmCollectiveFeeRealizationPct(net, listed);
  }

  function estimateCollectibleAtRatePct(listedOrQuotedFee, pct) {
    const fee = Number(listedOrQuotedFee);
    const rate = Number(pct);
    if (!(fee > 0) || !(rate > 0)) return null;
    const dec = rate <= 1 ? rate : rate / 100;
    return Math.round(fee * dec);
  }

  function collectionGoalIntakeEstimateHtml() {
    const listed = firmOpenPricedListedFeeTotal();
    const goalPct = collectionRateGoalPct();
    const est = estimateCollectibleAtRatePct(listed, goalPct);
    if (est == null) return "—";
    const tip = listed
      ? `Open priced Q3 and Q4 2026 listed flat fees ${fmtMoney(listed)} times ${goalPct}% goal rate. Est. collectible ${fmtMoney(est)} if realization reaches the goal this month.`
      : "";
    return `<span title="${escapeHtml(tip)}">${fmtMoney(est)}</span>`;
  }

  /** Decimal rate for #30, cash projection, expense pace, and new-cases cash goal fallbacks. Rolling 6 Mo 2026 unless overridden. */
  function firmCollectionRateDecimal() {
    const roll = firmFeeRealizationRolling6Pct();
    if (roll != null && Number.isFinite(roll) && roll > 0) return roll / 100;
    const stored = DATA.collectionGoals && Number(DATA.collectionGoals.rolling6Pct);
    if (Number.isFinite(stored) && stored > 0) return stored <= 1 ? stored : stored / 100;
    return 0.691;
  }

  function firmCollectionRatePctForEstimates() {
    const roll = firmFeeRealizationRolling6Pct();
    if (roll != null && Number.isFinite(roll)) return roll;
    return Math.round(firmCollectionRateDecimal() * 1000) / 10;
  }

  /** Listed or quoted flat fee × Rolling 6 Mo rate. Same basis as Trust Return Est. Collected. */
  function estimateCollectibleFromListedFee(listedOrQuotedFee) {
    const n = Number(listedOrQuotedFee);
    if (!(n > 0)) return null;
    return Math.round(n * firmCollectionRateDecimal());
  }

  /** Trust balance plus overdue AR × the same Rolling 6 Mo rate. */
  function estimateCollectibleFromTrustAndOverdue(trustBalance, overdueAr) {
    const base = (Number(trustBalance) || 0) + (Number(overdueAr) || 0);
    if (!(base > 0)) return null;
    return Math.round(base * firmCollectionRateDecimal());
  }

  function estimateYtd2026CollectibleNet() {
    return estimateCollectibleFromListedFee(parseFlatFeeYtd2026Listed());
  }

  function parseFlatFeeYtd2026Listed() {
    const pack = DATA.flatFeeByAttorney || {};
    const ytd = pack.ytd2026Opens || {};
    const stored = Number(ytd.listedFee);
    if (Number.isFinite(stored) && stored > 0) return stored;
    const m = String(pack.ytd2026Summary || "").match(/totaling \$([0-9,]+)/i);
    return m ? Number(m[1].replace(/,/g, "")) : null;
  }

  /** 2026 open listed fees use Rolling 6 Mo for collectible estimates until a case-level YTD net export lands. */
  function firmFeeRealizationYtd2026Pct() {
    const pack = DATA.flatFeeByAttorney || {};
    const ytd = pack.ytd2026Opens || {};
    const listed = parseFlatFeeYtd2026Listed();
    const storedNet = Number(ytd.netTrustPaid);
    if (listed > 0 && Number.isFinite(storedNet) && storedNet >= 0 && !ytd.estimateUsesRolling6) {
      return Math.round((storedNet / listed) * 1000) / 10;
    }
    return firmFeeRealizationRolling6Pct();
  }

  function currentFlatFeeQuarterId() {
    const fromGoals = DATA.collectionGoals && DATA.collectionGoals.currentQuarterId;
    if (fromGoals) return String(fromGoals);
    const quarters = (DATA.flatFeeByAttorney?.quarters || []).filter(q => /^2026-Q/.test(String(q.id || "")));
    if (!quarters.length) return null;
    quarters.sort((a, b) => String(b.id).localeCompare(String(a.id)));
    return quarters[0].id;
  }

  function flatFeeQuarterLabel(quarterId) {
    const q = (DATA.flatFeeByAttorney?.quarters || []).find(x => x.id === quarterId);
    if (q && q.label) return String(q.label);
    return quarterId ? String(quarterId).replace(/^(\d{4})-/, "") : "";
  }

  function firmFeeRealizationQuarterPct(quarterId) {
    if (!quarterId) return null;
    const q = (DATA.flatFeeByAttorney?.quarters || []).find(x => x.id === quarterId);
    if (!q || !Array.isArray(q.rows)) return null;
    const { net, listed } = firmCollectiveSumRows(q.rows, "netTrustPaid", "total");
    return firmCollectiveFeeRealizationPct(net, listed);
  }

  /** % Of Fee Paid on priced flat-fee matters with Closed Date in calendar 2026 · case_list + Case Link ledger credits. */
  function firmFeeRealizationClosedPricedPct() {
    const goals = DATA.collectionGoals || {};
    const stored = Number(goals.closedCasesPct);
    if (Number.isFinite(stored) && stored > 0) {
      return stored <= 1 ? Math.round(stored * 1000) / 10 : Math.round(stored * 10) / 10;
    }
    const pack = DATA.closedPricedCases || {};
    const locked = Number(pack.feeRealizationPct);
    if (Number.isFinite(locked) && locked > 0) {
      return locked <= 1 ? Math.round(locked * 1000) / 10 : Math.round(locked * 10) / 10;
    }
    const listed = Number(pack.listedFee);
    const net = Number(pack.netTrustPaid);
    if (listed > 0 && Number.isFinite(net) && net >= 0) {
      return firmCollectiveFeeRealizationPct(net, listed);
    }
    return null;
  }

  /** 2026 priced opens from case_list via flatFeeByAttorney. Practice buckets not used. */
  function firmFeeRealizationYtdDlPct() {
    const goals = DATA.collectionGoals || {};
    const stored = Number(goals.ytdOpensPct);
    if (Number.isFinite(stored) && stored > 0) {
      return stored <= 1 ? Math.round(stored * 1000) / 10 : Math.round(stored * 10) / 10;
    }
    const pack = DATA.flatFeeByAttorney || {};
    const ytd = pack.ytd2026Opens || {};
    const locked = Number(ytd.feeRealizationPct);
    if (Number.isFinite(locked) && locked > 0) {
      return locked <= 1 ? Math.round(locked * 1000) / 10 : Math.round(locked * 10) / 10;
    }
    const listed = parseFlatFeeYtd2026Listed();
    const net = Number(ytd.netTrustPaid);
    if (listed > 0 && Number.isFinite(net) && net >= 0 && !ytd.estimateUsesRolling6) {
      return firmCollectiveFeeRealizationPct(net, listed);
    }
    return null;
  }

  function formatCollectionRatePct(pct) {
    if (pct == null || !Number.isFinite(pct)) return "—";
    return `${pct}%`;
  }

  /** Higher realization vs rolling window is positive. */
  function collectionRateVsRollingMomHtml(current, roll) {
    const mom = momPct(current, roll);
    if (!mom) return "";
    const raw = String(mom).trim();
    const num = parseFloat(raw.replace(/[^0-9.\-]/g, ""));
    if (!Number.isFinite(num) || num === 0) return momChangeHtml(mom);
    const tone = num > 0 ? "kpi-mom-up" : "kpi-mom-down";
    const val = raw.replace(/^[↑↓]\s*/, "");
    const arrow = num > 0 ? "↑" : "↓";
    return `<span class="kpi-mom-change kpi-collection-rate-trend ${tone}"><span class="kpi-mom-arrow" aria-hidden="true">${arrow}</span><span class="kpi-mom-pct">${escapeHtml(val)}</span></span>`;
  }

  function collectionsRateHealthMetricCardHtml() {
    const rolling = firmFeeRealizationRolling6Pct();
    const allTime = firmFeeRealizationPct();
    const goal = collectionRateGoalPct();
    const rollReady = rolling != null && Number.isFinite(rolling);
    const hit = rollReady && rolling >= goal;
    const value = rollReady ? `${rolling}%` : "—";
    const allTimeVal = allTime != null && Number.isFinite(allTime) ? `${allTime}%` : "—";
    const asOf = resolveTileAsOf("collections-goals")
      || (DATA.collectionGoals && DATA.collectionGoals.asOf)
      || (DATA.flatFeeByAttorney && DATA.flatFeeByAttorney.asOf)
      || "";
    const freshClass = periodFreshClass(true, rollReady, value, "collections-goals", asOf);
    const gaugeScalePct = 100;
    const gauge = rollReady
      ? halfMoonGauge(Math.min(1, rolling / gaugeScalePct), "collection-rate", {
          valueLabel: `${rolling}%`,
          endLabel: "100%",
          goalMark: goal / gaugeScalePct,
          goalLabel: `${goal}%`,
          celebrate: hit,
          warmUntilPct: 75,
          scaleEndPct: gaugeScalePct
        })
      : `<span class="kpi-stat-val">—</span>`;
    return `<button type="button" class="kpi-goal-card kpi-stat-collection-rate kpi-stat-gauge${freshClass}${!hit && rollReady ? " kpi-stat-attention" : ""}" data-kpi-focus="collections-goals" aria-label="Collections rate rolling six months ${value} · all-time practice ${allTimeVal} · goal ${goal} percent">
      ${periodFreshMark(true, rollReady, value, asOf, null, "collections-goals")}
      ${kpiHelpBtn("collections-goals")}
      <div class="kpi-goal-visual">
        ${kpiCardTitle("Collections Rate")}
        ${metricWithDeltaHtml(gauge, null)}
        ${heroActualGoalLabel(value, `${goal}%`)}
      </div>
      ${goalTrackRows([
        ["6mo rolling avg", rollReady ? formatActualPart(value) : "—"],
        ["All-time practice", allTimeVal !== "—" ? formatActualPart(allTimeVal) : "—"]
      ])}
      ${sourceFootnote("collections-goals")}
    </button>`;
  }

  function collectionRateGoalPct() {
    const fromGoals = DATA.collectionGoals && Number(DATA.collectionGoals.targetPct);
    if (Number.isFinite(fromGoals) && fromGoals > 0) return fromGoals <= 1 ? fromGoals * 100 : fromGoals;
    return 80;
  }

  function goalsCollectionRateMonitorCardHtml() {
    const target = collectionRateGoalPct();
    const rollingPct = firmFeeRealizationRolling6Pct();
    const ytdPct = firmFeeRealizationYtdDlPct();
    const closedPct = firmFeeRealizationClosedPricedPct();
    const ready = rollingPct != null && Number.isFinite(rollingPct);
    const value = formatCollectionRatePct(rollingPct);
    const ytdPack = (DATA.flatFeeByAttorney && DATA.flatFeeByAttorney.ytd2026Opens) || {};
    const ytdCases = Number(ytdPack.pricedCases) || null;
    const ytdAsOf = ytdPack.asOf ? String(ytdPack.asOf) : "2026-11-23";
    const ytdAsOfLabel = /^\d{4}-\d{2}-\d{2}$/.test(ytdAsOf)
      ? `${ytdAsOf.slice(5, 7)}/${ytdAsOf.slice(8, 10)}/${ytdAsOf.slice(0, 4)}`
      : ytdAsOf;
    const estNet = estimateYtd2026CollectibleNet();
    const rollLabel = formatCollectionRatePct(rollingPct);
    const ytdNote = ytdCases && estNet != null
      ? `2026 opens: ${ytdCases} priced, ${fmtMoney(parseFlatFeeYtd2026Listed())} listed through ${ytdAsOfLabel}. Est. collectible ${fmtMoney(estNet)} at ${rollLabel} Rolling 6 Mo.`
      : "Firm collective rollup on open priced Q3 and Q4 2026 caseload for Rolling 6 Mo.";
    return goalsWorkCardHtml({
      title: "Collection Rate",
      focus: "collections-goals",
      statsAria: "Rolling six month collection rate, closed cases percent of fee paid, and YTD opens percent",
      stats: [
        { label: "Rolling 6 Mo", value },
        { label: "Closed Cases", value: formatCollectionRatePct(closedPct) },
        { label: "YTD", value: formatCollectionRatePct(ytdPct) }
      ],
      note: ytdNote,
      help: kpiHelpBtn("collections-goals"),
      aria: ready
        ? `Collection rate rolling six months ${value}. Next goal ${target} percent fee realization.`
        : "Collection rate not on file.",
      goals: [
        {
          who: "Team",
          kind: "team",
          text: `Next goal ${target}% fee realization. One collected bucket ÷ contract fee. Tracker Total Paid and contract fee win when matched.`,
          state: ready ? (rollingPct >= target ? "met" : "short") : ""
        },
        {
          who: "Phone team",
          kind: "individual",
          text: "HubSpot collection calls, Affirm payment plans, and payment reminders move the firm rate toward 80%."
        }
      ]
    });
  }

  function setCollectionTierYear(yr) {
    const years = Array.isArray((DATA.collectionTiers || {}).years) ? DATA.collectionTiers.years : [];
    if (!years.some(y => y.id === yr)) return;
    if (collectionTierYear === yr) return;
    collectionTierYear = yr;
    const el = document.getElementById("kpi-report-data");
    if (el) renderData(el, { force: true });
  }

  function goalsCollectionTiersCardHtml() {
    const pack = DATA.collectionTiers;
    if (!pack || !Array.isArray(pack.years) || !pack.years.length) return "";
    const rates = Array.isArray(pack.rates) ? pack.rates : [];
    const activeYear = pack.years.find(y => y.id === collectionTierYear) || pack.years[0];
    const rows = Array.isArray(activeYear.rows) ? activeYear.rows : [];
    const fmtWhole = v => `$${Math.round(Number(v) || 0).toLocaleString("en-US")}`;
    const pillsHtml = `<div class="kpi-report-pills kpi-collection-tier-year-pills" role="group" aria-label="Collections recovery year">${pack.years.map(y => {
      const on = y.id === activeYear.id;
      return `<button type="button" class="kpi-report-pill${on ? " is-active" : ""}" data-collection-tier-year="${escapeHtml(y.id)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(y.label)}</button>`;
    }).join("")}</div>`;
    const activeRows = rows.filter(r => r.active !== false);
    const goalRateKey = "p80";
    const estRateKey = "p70";
    const rateColClass = rt => {
      if (!rt) return "";
      if (rt.key === goalRateKey) return " kpi-collection-tiers-goal-col";
      if (rt.key === estRateKey) return " kpi-collection-tiers-est-col";
      return "";
    };
    const renderDataRow = (r, cls) => {
      const amt = Number(r.outstanding) || 0;
      const cells = rates.map(rt => `<td class="kpi-num${rateColClass(rt)}">${escapeHtml(fmtWhole(amt * rt.rate))}</td>`).join("");
      return `<tr${cls ? ` class="${cls}"` : ""}><td>${escapeHtml(r.tier)}</td><td class="kpi-num">${Number(r.accounts || 0).toLocaleString("en-US")}</td><td class="kpi-num">${escapeHtml(fmtWhole(amt))}</td>${cells}</tr>`;
    };
    const totAccounts = rows.reduce((s, r) => s + (Number(r.accounts) || 0), 0);
    const totOutstanding = rows.reduce((s, r) => s + (Number(r.outstanding) || 0), 0);
    const bodyHtml = [
      ...activeRows.map(r => renderDataRow(r, "")),
      renderDataRow({ tier: "Total All Tiers", accounts: totAccounts, outstanding: totOutstanding }, "kpi-table-total")
    ].join("");
    const rateHeads = rates.map(rt => {
      const estTitle = rt.key === estRateKey ? ' title="Current collection rate estimator"' : "";
      return `<th scope="col" class="kpi-num${rateColClass(rt)}"${estTitle}>${escapeHtml(rt.label)}</th>`;
    }).join("");
    const yearSuffix = activeYear.id === "All" ? "All Years" : activeYear.label;
    return `<article class="kpi-chart-card kpi-collection-tiers-card" data-feedback-id="goals-collection-tiers" data-feedback-label="Collections Recovery By Tier">
      <div class="kpi-chart-head kpi-collection-tiers-head">
        <span class="kpi-chart-title">Collections Recovery By Tier: ${escapeHtml(yearSuffix)}</span>
        ${pillsHtml}
      </div>
      <div class="kpi-chart-detail">
        <table class="kpi-table kpi-chart-table kpi-collection-tiers-table">
          <thead>
            <tr>
              <th scope="col">Tier</th>
              <th scope="col" class="kpi-num">Accounts</th>
              <th scope="col" class="kpi-num">Total</th>
              ${rateHeads}
            </tr>
          </thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </div>
    </article>`;
  }

  function goalsTrustCreditsMixCardHtml() {
    const list = DATA.cashCollected2026Ytd || [];
    if (!list.length) return "";
    const totals = DATA.cashCollectedTotals || {};
    const asOfLabel = formatPulledMd(totals.asOf) || "";
    const bodyHtml = list.map(r => {
      const monthKey = String(r.month || "").replace(/\*$/, "");
      const credit = Number(r.credit) || 0;
      const split = cashMonthRevenueSplit(monthKey);
      const collAmt = split ? fmtMoney(split.collections) : "—";
      const collPct = split ? `${split.collectionsPct}%` : "—";
      const newAmt = split ? fmtMoney(split.newClients) : "—";
      const newPct = split ? `${split.newPct}%` : "—";
      return `<tr><td>${escapeHtml(r.month)}</td><td class="kpi-num">${escapeHtml(fmtMoney(credit))}</td><td class="kpi-num">${escapeHtml(collAmt)}</td><td class="kpi-num">${escapeHtml(collPct)}</td><td class="kpi-num">${escapeHtml(newAmt)}</td><td class="kpi-num">${escapeHtml(newPct)}</td></tr>`;
    }).join("");
    const totCredit = list.reduce((s, r) => s + (Number(r.credit) || 0), 0);
    const splitRows = list.filter(r => cashMonthRevenueSplit(String(r.month || "").replace(/\*$/, "")));
    let splitNote = "";
    if (splitRows.length) {
      const latest = splitRows[splitRows.length - 1];
      const splitAsOf = latest.revenueSplitAsOf ? formatPulledMd(latest.revenueSplitAsOf) : asOfLabel;
      splitNote = latest.revenueSplitNote
        ? String(latest.revenueSplitNote)
        : "Collections on prior signings and new deposits share the same month Trust Credits total.";
      if (splitAsOf) splitNote = `${splitNote} As of ${splitAsOf}.`;
    }
    const noteHtml = splitNote
      ? `<p class="data-inline-note kpi-trust-credits-mix-note">${escapeHtml(splitNote)}</p>`
      : `<p class="data-inline-note kpi-trust-credits-mix-note">Collections % and new deposit % are shares of that month Trust Credits total. Split fills in when ledger month tags are on file.</p>`;
    const totalRow = `<tr class="kpi-table-total"><td>${escapeHtml(totals.partialMonthKey ? "2026 YTD" : "Total")}</td><td class="kpi-num">${escapeHtml(fmtMoney(totCredit))}</td><td class="kpi-num">—</td><td class="kpi-num">—</td><td class="kpi-num">—</td><td class="kpi-num">—</td></tr>`;
    return `<article class="kpi-chart-card kpi-trust-credits-mix-card" data-feedback-id="goals-trust-credits-mix" data-feedback-label="Trust Credits Mix By Month">
      <div class="kpi-chart-head">
        <span class="kpi-chart-title">Trust Credits Mix By Month</span>
      </div>
      <div class="kpi-chart-detail">
        <table class="kpi-table kpi-chart-table kpi-trust-credits-mix-table">
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col" class="kpi-num">Trust Credits</th>
              <th scope="col" class="kpi-num">Collections</th>
              <th scope="col" class="kpi-num">% Of Month</th>
              <th scope="col" class="kpi-num">New Deposits</th>
              <th scope="col" class="kpi-num">% Of Month</th>
            </tr>
          </thead>
          <tbody>${bodyHtml}${totalRow}</tbody>
        </table>
        ${noteHtml}
      </div>
    </article>`;
  }

  function goalsCollectionsCardHtml() {
    const pack = DATA.practiceBucketBreakdown;
    const rows = pack && Array.isArray(pack.rows) ? pack.rows : [];
    if (!rows.length) return "";
    const totalCases = rows.reduce((s, r) => s + Math.ceil(Number(r.cases) || 0), 0);
    const totalPriced = rows.reduce((s, r) => s + Math.ceil(Number(r.priced) || 0), 0);
    const totalPaying = rows.reduce((s, r) => s + Math.ceil(Number(r.paying) || 0), 0);
    const totalOverdue = rows.reduce((s, r) => s + Math.ceil(Number(r.overdue) || 0), 0);
    const totalListed = rows.reduce((s, r) => s + (Number(r.listedFee) || 0), 0);
    const totalNet = rows.reduce((s, r) => s + (Number(r.netTrustPaid) || 0), 0);
    const unpricedCount = Math.max(0, totalCases - totalPriced);
    const unpaidCount = Math.max(0, totalCases - totalPaying);
    const realPct = totalListed > 0 ? Math.round((totalNet / totalListed) * 1000) / 10 : 0;
    const unpricedPct = totalCases > 0 ? Math.round((unpricedCount / totalCases) * 1000) / 10 : 0;
    const unpaidPct = totalCases > 0 ? Math.round((unpaidCount / totalCases) * 1000) / 10 : 0;
    const gapAmt = Math.max(0, totalListed - totalNet);
    return goalsWorkCardHtml({
      title: "Proposed Goals",
      focus: "cash-pace",
      note: "For team members covering phones and intake in HubSpot.",
      goals: [
        {
          who: "Answer rate",
          kind: "individual",
          text: "Hold firm Search phone answer rate at 90% or higher on all Call details phones in the month."
        },
        {
          who: "Collection rate",
          kind: "individual",
          text: "Team goal 80% fee realization on open priced matters. Net trust paid divided by listed flat fee. Dash estimates use Rolling 6 Mo Q3+Q4, not the 80% goal rate."
        },
        {
          who: "Closed cases per month",
          kind: "individual",
          text: "Sign at least 23 new Client creates per month to stay on the $130,000 monthly cash goal."
        },
        {
          who: "Reviews",
          kind: "individual",
          text: "Collect 2 new client reviews per month across Google and Yelp."
        }
      ]
    });
  }

  function goalsLaterOpsCardHtml() {
    const pack = DATA.practiceBucketBreakdown;
    const rows = pack && Array.isArray(pack.rows) ? pack.rows : [];
    const totalCases = rows.reduce((s, r) => s + Math.ceil(Number(r.cases) || 0), 0);
    const totalPaying = rows.reduce((s, r) => s + Math.ceil(Number(r.paying) || 0), 0);
    const unpaidCount = Math.max(0, totalCases - totalPaying);
    const unpaidPct = totalCases > 0 ? Math.round((unpaidCount / totalCases) * 1000) / 10 : 28.9;
    return goalsWorkCardHtml({
      title: "Later Ops Goals",
      focus: "cash-pace",
      nowHtml: "",
      goals: [
        {
          who: "Team",
          kind: "team",
          text: `Keep $0 net Trust paid matters under 10%, down from ${unpaidPct}%, with upfront deposit floors at signing.`
        }
      ]
    });
  }

  function rewardCollectiveNow() {
    const phone = DATA.phoneByMonth || {};
    const order = ["Nov", "Oct", "Sep", "Aug", "Jul", "Jun", "May"];
    for (let i = 0; i < order.length; i++) {
      const row = phone[order[i]];
      const pct = row ? searchWeekdayAnswerPct(row) : null;
      if (pct != null) return { pct: pct, month: order[i] };
    }
    return null;
  }

  function rewardSeatAnswerAvgPct(name, yearAvg) {
    if (yearAvg != null && Number.isFinite(yearAvg)) return yearAvg;
    const collective = rewardCollectiveNow();
    if (collective && collective.pct != null) return collective.pct;
    return null;
  }

  function rewardSeatCaseGoalLocked(seatName) {
    const locked = { Andrew: 15 };
    const n = locked[seatName];
    return n != null ? n : null;
  }

  /** Monthly new-case goal: at least the seat average, plus one when the scale rule applies. Never below average. */
  function rewardSeatMonthlyCaseGoal(seatName, seatCasesAvgMo, fallbackAvg) {
    const avg = seatCasesAvgMo != null && Number.isFinite(seatCasesAvgMo)
      ? seatCasesAvgMo
      : (seatName === "Jack" || seatName === "Casey" ? 2 : fallbackAvg);
    const floor = Math.max(1, avg);
    const fromRule = Math.max(1, avg + 1);
    let goal = Math.max(floor, fromRule);
    const lock = rewardSeatCaseGoalLocked(seatName);
    if (lock != null) goal = Math.max(goal, lock, floor);
    return goal;
  }

  function rewardSeatAvgMonthlyCases(seatName) {
    const attorneyBySeat = {
      Romina: "Cassandra Dinaro",
      Andrew: "Andrew Brown",
      Jack: "Jack Strong"
    };
    const attorney = attorneyBySeat[seatName];
    const pack = DATA.flatFeeByAttorney;
    if (seatName === "Casey") {
      const mayOctMonths = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
      const mayOctRows = (DATA.casesLeadsSpend || []).filter(r => {
        return mayOctMonths.indexOf(String(r.month || "")) >= 0 && !/\*$/.test(String(r.month || "")) && Number(r.cases) > 0;
      });
      if (!mayOctRows.length) return 2;
      const firmAvg = mayOctRows.reduce((s, r) => s + Number(r.cases), 0) / mayOctRows.length;
      return Math.max(1, Math.ceil(firmAvg / 4 - 1e-9));
    }
    if (!pack || !Array.isArray(pack.quarters) || !attorney) return null;
    const quarters = pack.quarters.filter(q => {
      if (q.partial) return false;
      const id = String(q.id || "");
      return id === "2026-Q2" || id === "2026-Q3";
    });
    let sum = 0;
    let months = 0;
    quarters.forEach(q => {
      const row = (q.rows || []).find(r => r.attorney === attorney);
      if (!row) return;
      const n = Number(row.newCases);
      if (!Number.isFinite(n)) return;
      sum += n;
      months += 3;
    });
    if (!months) return null;
    return Math.ceil(sum / months - 1e-9);
  }

  /** New signed-case listed fee average on the same Q2 and Q3 windows as rewardSeatAvgMonthlyCases. */
  function rewardSeatAvgNewCaseValue(seatName) {
    const attorneyBySeat = {
      Romina: "Cassandra Dinaro",
      Andrew: "Andrew Brown",
      Jack: "Jack Strong"
    };
    const attorney = attorneyBySeat[seatName];
    const pack = DATA.flatFeeByAttorney;
    if (!pack || !Array.isArray(pack.quarters) || !attorney) return null;
    const quarters = pack.quarters.filter(q => {
      if (q.partial) return false;
      const id = String(q.id || "");
      return id === "2026-Q2" || id === "2026-Q3";
    });
    let weighted = 0;
    let newSum = 0;
    quarters.forEach(q => {
      const row = (q.rows || []).find(r => r.attorney === attorney);
      if (!row) return;
      const n = Number(row.newCases);
      const avg = Number(row.avg);
      if (!(n > 0) || !(avg > 0)) return;
      weighted += n * avg;
      newSum += n;
    });
    if (newSum > 0) return Math.round(weighted / newSum);
    const allRow = (pack.rows || []).find(r => r.attorney === attorney);
    return allRow && Number(allRow.avg) > 0 ? Math.round(Number(allRow.avg)) : null;
  }

  function rewardFirmAvgMonthlyCasesMayOct() {
    const mayOctMonths = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
    const rows = (DATA.casesLeadsSpend || []).filter(r => {
      return mayOctMonths.indexOf(String(r.month || "")) >= 0 && !/\*$/.test(String(r.month || "")) && Number(r.cases) > 0;
    });
    if (!rows.length) return null;
    return Math.ceil(rows.reduce((s, r) => s + Number(r.cases), 0) / rows.length - 1e-9);
  }

  /** Q3+Q4 open priced caseload fee realization by seat. Casey uses firm rolling window. */
  function roundCollectionPctInput(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return null;
    return Math.round(v * 10) / 10;
  }

  function rewardSeatCollectionsPct(seatName) {
    const attorneyBySeat = {
      Romina: "Cassandra Dinaro",
      Andrew: "Andrew Brown",
      Jack: "Jack Strong"
    };
    const attorney = attorneyBySeat[seatName];
    if (!attorney) return firmFeeRealizationRolling6Pct();
    const pack = DATA.flatFeeByAttorney;
    const quarters = pack && Array.isArray(pack.quarters) ? pack.quarters.filter(q => String(q.id || "").startsWith("2026-Q")) : [];
    if (!quarters.length) return null;
    let net = 0;
    let listed = 0;
    quarters.forEach(q => {
      const row = (q.rows || []).find(r => r.attorney === attorney);
      if (!row) return;
      net += Number(row.netTrustPaid) || 0;
      listed += Number(row.total) || 0;
    });
    if (listed <= 0) return null;
    return Math.round((net / listed) * 1000) / 10;
  }

  function rewardAndrewWeekendPct() {
    const phone = DATA.phoneByMonth || {};
    let calls = 0;
    let answered = 0;
    Object.keys(phone).forEach(k => {
      const row = phone[k] || {};
      const n = Number(row.weekendCalls) || 0;
      if (!n) return;
      const missed = Number(row.weekendMissed) || 0;
      calls += n;
      answered += Math.max(0, n - missed);
    });
    if (!calls) return null;
    return Math.round((answered / calls) * 100);
  }

  function rewardWeekdayAnswerFloorPct() {
    const phone = DATA.phoneByMonth || {};
    const keys = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
    let floor = null;
    let floorMonth = "";
    keys.forEach(k => {
      const row = phone[k] || {};
      const n = Number(row.calls) || 0;
      if (!(n > 0)) return;
      const pct = searchWeekdayAnswerPct(row);
      if (pct == null) return;
      if (floor == null || pct < floor) {
        floor = pct;
        floorMonth = k;
      }
    });
    return floor == null ? { pct: 46, month: "Sep" } : { pct: floor, month: floorMonth };
  }

  /* All paid phones May–Oct · Search Call details + LSA inbox leads from channelMonths.
     Signed cases ÷ those phones. Not Search-only. Not LSA Agreement Sent 50%. Kate 11/06/2026. */
  function rewardAllPhoneBook(keys) {
    const months = keys || ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
    const phone = DATA.phoneByMonth || {};
    const channel = DATA.channelMonths || [];
    const spend = DATA.casesLeadsSpend || [];
    let searchCalls = 0;
    let searchReceived = 0;
    let lsaLeads = 0;
    let cases = 0;
    let monthsWithPhones = 0;
    months.forEach(k => {
      const row = phone[k] || {};
      const ch = channel.find(r => String(r.month || "").replace(/\*$/, "") === k) || {};
      const leadRow = spend.find(r => String(r.month || "").replace(/\*$/, "") === k) || {};
      const search = Number(row.calls != null ? row.calls : ch.search) || 0;
      const lsa = Number(ch.lsa) || 0;
      const monthCases = Number(leadRow.cases) || 0;
      if (!(search > 0 || lsa > 0)) return;
      monthsWithPhones += 1;
      searchCalls += search;
      searchReceived += Number(row.received) || Math.max(0, search - (Number(row.missed) || 0));
      lsaLeads += lsa;
      cases += monthCases;
    });
    const phones = searchCalls + lsaLeads;
    /* LSA leads are answered contacts. Search answered = received. */
    const answeredLike = searchReceived + lsaLeads;
    const fallback = Number(DATA.phoneIntake && DATA.phoneIntake.closeRateEst) || 0.073;
    /* Whole percents only · Kate 11/06/2026. Snap the rate, then run money math on that percent. */
    const wholeRate = (raw) => {
      const pct = Math.round((Number(raw) || 0) * 100);
      return { pct, rate: pct / 100 };
    };
    const callRaw = phones > 0 && cases > 0 ? cases / phones : fallback;
    const answeredRaw = answeredLike > 0 && cases > 0 ? cases / answeredLike : callRaw;
    const call = wholeRate(callRaw);
    const answered = wholeRate(answeredRaw);
    const searchShare = searchCalls > 0 ? searchCalls / Math.max(phones, 1) : 0;
    return {
      phones,
      answeredLike,
      cases,
      searchCalls,
      lsaLeads,
      searchReceived,
      months: monthsWithPhones,
      callToCase: call.rate,
      answeredToCase: answered.rate,
      callPct: call.pct,
      answeredPct: answered.pct,
      weekdayCallToCase: call.rate,
      weekendCallToCase: call.rate,
      weekdayAnsweredToCase: answered.rate,
      weekendAnsweredToCase: answered.rate,
      weekdayCallPct: call.pct,
      weekendCallPct: call.pct,
      weekdayAnsweredPct: answered.pct,
      weekendAnsweredPct: answered.pct,
      weekdayPhones: phones,
      weekendPhones: phones,
      weekdayAnsweredLike: answeredLike,
      weekendAnsweredLike: answeredLike,
      searchShare
    };
  }

  function rewardWeekdayCloseRates() {
    const book = rewardAllPhoneBook();
    return {
      callToCase: book.callToCase,
      answeredToCase: book.answeredToCase,
      callPct: book.callPct,
      answeredPct: book.answeredPct,
      phones: book.phones,
      answeredLike: book.answeredLike,
      book
    };
  }

  function rewardWeekendCloseRates() {
    return rewardWeekdayCloseRates();
  }

  /* Keep old names as aliases so any leftover call sites still resolve. */
  function rewardWeekdaySearchCloseRates() { return rewardWeekdayCloseRates(); }
  function rewardWeekendSearchCloseRates() { return rewardWeekendCloseRates(); }

  /* Monthly answered contacts May–Oct · Search received + LSA leads. Seat Target Calls Answered min/max. */
  function rewardAnsweredHistory() {
    const keys = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
    const phone = DATA.phoneByMonth || {};
    const channel = DATA.channelMonths || [];
    const monthly = [];
    keys.forEach(k => {
      const row = phone[k] || {};
      const ch = channel.find(r => String(r.month || "").replace(/\*$/, "") === k) || {};
      const search = Number(row.calls != null ? row.calls : ch.search) || 0;
      const lsa = Number(ch.lsa) || 0;
      if (!(search > 0 || lsa > 0)) return;
      const received = Number(row.received) || Math.max(0, search - (Number(row.missed) || 0));
      monthly.push({
        month: k,
        answered: received + lsa
      });
    });
    const values = monthly.map(r => r.answered).filter(n => n > 0);
    if (!values.length) {
      return { monthly: [], low: 0, high: 0, avg: 0, months: 0 };
    }
    const low = Math.min.apply(null, values);
    const high = Math.max.apply(null, values);
    const sum = values.reduce((a, b) => a + b, 0);
    return {
      monthly,
      low,
      high,
      avg: Math.ceil(sum / values.length - 1e-9),
      months: values.length
    };
  }

  function rewardPaidMediaCostPerPhoneMayOct() {
    const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
    const spend = DATA.casesLeadsSpend || [];
    let media = 0;
    months.forEach(k => {
      const row = spend.find(r => String(r.month || "").replace(/\*$/, "") === k);
      if (!row) return;
      media += (Number(row.adsSpend) || 0) + (Number(row.lsaSpend) || 0);
    });
    const book = rewardAllPhoneBook(months);
    if (!(book.phones > 0) || !(media > 0)) return null;
    return media / book.phones;
  }

  function rewardCallVolumeFunnelMetrics(calls, callClose, fee, costPerPhone, collectionPct) {
    const callN = Math.max(0, Math.ceil(Number(calls) || 0));
    const close = Number(callClose) || 0;
    const signed = close > 0 && callN > 0 ? Math.ceil(callN * close - 1e-9) : 0;
    const avgFee = Math.round(Number(fee) || 0);
    const cpp = Number(costPerPhone);
    const adCost = callN > 0 && Number.isFinite(cpp) && cpp > 0 ? Math.round(callN * cpp) : null;
    const coll = Number(collectionPct);
    const contracted = signed * avgFee;
    const endPaid = coll > 0 ? Math.round(contracted * (coll / 100)) : contracted;
    return { calls: callN, adCost, signed, fee: avgFee, contracted, endPaid };
  }

  function rewardAnswerLift() {
    const book = rewardAllPhoneBook();
    const calls = book.phones;
    const answered = book.answeredLike;
    const months = book.months;
    const close = book.answeredToCase;
    const callClose = book.callToCase;
    const fee = Number(DATA.phoneIntake && DATA.phoneIntake.avgCaseFee) || 5661;
    const at90 = Math.round(calls * 0.9);
    const extraAnswers = Math.max(0, at90 - answered);
    const extraCases = extraAnswers * close;
    const nowRevenue = answered * close * fee;
    const nextRevenue = at90 * close * fee;
    /* People counts round up · Kate 11/06/2026 */
    const caseLabel = extraCases > 0 ? String(Math.ceil(extraCases - 1e-9)) : "0";
    const monthlyCalls = months > 0 ? Math.ceil(calls / months - 1e-9) : 0;
    const monthlyAnswered = months > 0 ? Math.ceil(answered / months - 1e-9) : 0;
    const monthlyAt90 = months > 0 ? Math.ceil(at90 / months - 1e-9) : 0;
    const cashGoal = typeof cashGoalMonthly === "function" ? cashGoalMonthly() : 130000;
    const unitRev = close * fee;
    const answersForCashGoal = unitRev > 0 ? Math.ceil(cashGoal / unitRev - 1e-9) : 0;
    const callsForCashGoal = answersForCashGoal > 0 ? Math.ceil(answersForCashGoal / 0.9 - 1e-9) : 0;
    const casesForCashGoal = answersForCashGoal > 0 ? Math.ceil(answersForCashGoal * close - 1e-9) : 0;
    const moreCallsForCashGoal = Math.max(0, callsForCashGoal - monthlyCalls);
    const monthlyRevAt90 = monthlyAt90 * unitRev;
    const monthlyRevNow = monthlyAnswered * unitRev;
    return {
      calls,
      answered,
      months,
      monthlyCalls,
      monthlyAnswered,
      monthlyAt90,
      cashGoal,
      answersForCashGoal,
      callsForCashGoal,
      casesForCashGoal,
      moreCallsForCashGoal,
      monthlyRevAt90,
      monthlyRevNow,
      at90,
      extraAnswers,
      extraCases,
      caseLabel,
      nowRevenue,
      nextRevenue,
      close,
      callClose,
      callPct: book.callPct,
      answeredPct: book.answeredPct,
      fee,
      book
    };
  }

  function rewardSalesRecord() {
    const names = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
    const rows = DATA.casesMom || [];
    let best = null;
    rows.forEach(row => {
      const n = Number(row.newCases);
      if (!Number.isFinite(n)) return;
      if (!best || n > best.n) best = { n: n, month: String(row.month || "").replace("*", "") };
    });
    const current = rows.length ? rows[rows.length - 1] : null;
    const currentMonth = current ? String(current.month || "").replace("*", "") : "";
    const currentN = current ? Number(current.newCases) : null;
    const broken = !!(best && current && currentMonth !== best.month && Number.isFinite(currentN) && currentN > best.n);
    const label = (key) => names[key] || key;
    return {
      record: best ? best.n : null,
      recordMonth: best ? label(best.month) : "",
      current: Number.isFinite(currentN) ? currentN : null,
      currentMonth: label(currentMonth),
      broken: broken
    };
  }

  function seatAnswerRateBonus(answerPct, minGoalPct) {
    const ans = Number(answerPct);
    if (!Number.isFinite(ans)) return { amount: 0, label: "—" };
    const min = Number(minGoalPct);
    if (ans >= 90) return { amount: 1500, label: "90%+" };
    if (Number.isFinite(min) && min > 0 && ans >= Math.ceil(min * 1.3 - 1e-9)) {
      return { amount: 500, label: "+30% MoM" };
    }
    return { amount: 0, label: "—" };
  }

  function seatAnswerRateBonusView(answerPct, minGoalPct, stretchPct) {
    const stretch = Number(stretchPct) || 90;
    const pack = seatAnswerRateBonus(answerPct, minGoalPct);
    const min = Number(minGoalPct);
    const momMin = Number.isFinite(min) && min > 0 ? Math.ceil(min * 1.3 - 1e-9) : null;
    let calcText = "—";
    if (pack.amount === 1500) {
      calcText = stretch + "%+";
    } else if (pack.amount === 500) {
      calcText = "+30% MoM";
    } else if (momMin != null) {
      calcText = momMin + "% or " + stretch + "%";
    }
    return { amount: pack.amount, label: pack.label, calcText };
  }

  function rewardSeatPlanningFees() {
    const firmFee = Number(DATA.phoneIntake && DATA.phoneIntake.avgCaseFee) || 5661;
    const seats = (DATA.currentCaseloadBySeat && DATA.currentCaseloadBySeat.seats) || {};
    const jackLoad = seats.Jack;
    const caseyLoad = seats.Casey;
    const jackFee = jackLoad && Number(jackLoad.priced) > 0
      ? Math.round(Number(jackLoad.value) / Number(jackLoad.priced))
      : 4621;
    const caseyFee = caseyLoad && Number(caseyLoad.priced) > 0
      ? Math.round(Number(caseyLoad.value) / Number(caseyLoad.priced))
      : 5545;
    const rominaFee = rewardSeatAvgNewCaseValue("Romina") || firmFee;
    return { firmFee, rominaFee, jackFee, caseyFee };
  }

  function rewardRevenueTargetSeatSplit(totalCases) {
    const jackAvg = rewardSeatAvgMonthlyCases("Jack");
    const caseyAvg = rewardSeatAvgMonthlyCases("Casey");
    let jack = rewardSeatMonthlyCaseGoal("Jack", jackAvg, 2);
    let casey = rewardSeatMonthlyCaseGoal("Casey", caseyAvg, 2);
    if (totalCases < jack + casey) {
      jack = Math.floor(totalCases / 2);
      casey = totalCases - jack;
    }
    const rominaPlan = Math.ceil(rewardSeatAvgMonthlyCases("Romina") || 0);
    let romina = Math.min(rominaPlan, Math.max(0, totalCases - jack - casey));
    const andrew = Math.max(0, totalCases - jack - casey - romina);
    return { romina, andrew, jack, casey };
  }

  function rewardRevenueTargetFirmRev(split, fees) {
    return split.romina * fees.rominaFee
      + split.andrew * fees.firmFee
      + split.jack * fees.jackFee
      + split.casey * fees.caseyFee;
  }

  function rewardRevenueTargetCasesForCash(cash, fees) {
    if (!(cash > 0) || !(fees.firmFee > 0)) {
      const split = rewardRevenueTargetSeatSplit(0);
      return { firmCases: 0, firmRev: 0, split };
    }
    let firmCases = Math.ceil(cash / fees.firmFee - 1e-9);
    for (let guard = 0; guard < 200; guard++) {
      const split = rewardRevenueTargetSeatSplit(firmCases);
      const firmRev = rewardRevenueTargetFirmRev(split, fees);
      if (firmRev >= cash) return { firmCases, firmRev, split };
      firmCases += 1;
    }
    const split = rewardRevenueTargetSeatSplit(firmCases);
    return { firmCases, firmRev: rewardRevenueTargetFirmRev(split, fees), split };
  }

  function rewardRevenueTargetCasesCell(cases) {
    const casesN = Math.ceil(Number(cases) || 0);
    if (!(casesN > 0)) return "—";
    return casesN.toLocaleString("en-US");
  }

  function rewardRevenueTargetBySeatTableHtml() {
    const fees = rewardSeatPlanningFees();
    const asOf = (DATA.currentCaseloadBySeat && DATA.currentCaseloadBySeat.asOf) || "2026-11-23";
    const rows = [];
    for (let cash = 100000; cash <= 200000; cash += 10000) {
      const pack = rewardRevenueTargetCasesForCash(cash, fees);
      rows.push({ cash, firmCases: pack.firmCases, firmRev: pack.firmRev, split: pack.split });
    }
    const body = rows.map((row) => {
      const s = row.split;
      return `<tr>
        <th scope="row">${fmtMoney(row.cash)}</th>
        <td>${rewardRevenueTargetCasesCell(row.firmCases)}</td>
        <td>${rewardRevenueTargetCasesCell(s.romina)}</td>
        <td>${rewardRevenueTargetCasesCell(s.andrew)}</td>
        <td>${rewardRevenueTargetCasesCell(s.jack)}</td>
        <td>${rewardRevenueTargetCasesCell(s.casey)}</td>
      </tr>`;
    }).join("");
    const rominaCasesPlan = rewardSeatAvgMonthlyCases("Romina");
    const rominaCasesLabel = rominaCasesPlan != null ? String(rominaCasesPlan) : "—";
    const note = `Planning revenue only. Seat columns list whole cases, rounded up. Firm case count is the minimum whole cases so seat fees sum to at least the cash target. Romina uses ${rominaCasesLabel} cases per month from Q2 and Q3 2026 new signed MyCase opens at ${fmtMoney(fees.rominaFee)} average listed fee on those new cases. Andrew uses ${fmtMoney(fees.firmFee)} firm average on his seat count. Jack uses ${fmtMoney(fees.jackFee)} and Casey uses ${fmtMoney(fees.caseyFee)} from open caseload listed value divided by priced cases on MyCase as of ${escapeHtml(asOf)}. Jack and Casey monthly goals follow the reward scale: average plus one, never below their computed average. Andrew takes the remaining firm cases after Romina, Jack, and Casey.`;
    return `<div class="kpi-revenue-target-by-seat">
      <table class="kpi-reward-scale-table">
        <caption>Revenue Target By Seat</caption>
        <thead>
          <tr>
            <th scope="col">Cash Target</th>
            <th scope="col">Cases</th>
            <th scope="col">Romina</th>
            <th scope="col">Andrew</th>
            <th scope="col">Jack</th>
            <th scope="col">Casey</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
      </table>
      <p class="kpi-reward-scale-note">${note}</p>
    </div>`;
  }

  function rewardScaleHtml() {
    const yearAvg = answerRateYearAvgPct();
    const collective = rewardCollectiveNow();
    const collectiveGoal = (DATA.phoneIntake && DATA.phoneIntake.targetPct) || 80;
    const lift = rewardAnswerLift();
    const liftRevenue = fmtMoney(lift.nextRevenue);
    const liftGain = fmtMoney(lift.nextRevenue - lift.nowRevenue);
    const closePct = lift.callPct != null
      ? String(lift.callPct).replace(/\.0$/, "")
      : ((lift.callClose || lift.close) * 100).toFixed(1).replace(/\.0$/, "");
    const avgCalls = lift.monthlyCalls > 0 ? lift.monthlyCalls : 0;
    const goalCalls = lift.callsForCashGoal > 0 ? lift.callsForCashGoal : 0;
    const avgAnswered = lift.monthlyAnswered > 0 ? lift.monthlyAnswered : 0;
    const goalAnswered = lift.answersForCashGoal > 0 ? lift.answersForCashGoal : 0;
    const goalCases = lift.casesForCashGoal > 0 ? lift.casesForCashGoal : 0;
    const fmtVol = (n, empty) => n > 0 ? n.toLocaleString("en-US") : empty;
    const costPerPhone = rewardPaidMediaCostPerPhoneMayOct();
    const avgCollPct = firmFeeRealizationRolling6Pct();
    const goalCollPct = collectionRateGoalPct();
    const callCloseRate = lift.callClose || lift.close;
    const funnelAvg = rewardCallVolumeFunnelMetrics(avgCalls, callCloseRate, lift.fee, costPerPhone, avgCollPct);
    const fmtAdCost = (n) => n != null && n > 0 ? fmtMoney(n) : "—";
    const answeredPctLabel = lift.answeredPct != null
      ? String(lift.answeredPct).replace(/\.0$/, "")
      : ((lift.close || 0) * 100).toFixed(1).replace(/\.0$/, "");
    const costPerPhoneLabel = costPerPhone != null ? fmtMoney(Math.round(costPerPhone)) : "not on file";
    const callVolNote = lift.months > 0
      ? "Average uses May through October paid phones and Search plus LSA media per phone at about " + costPerPhoneLabel + ". Goal clears " + fmtMoney(lift.cashGoal) + " at a 90% answer rate and " + goalCollPct + "% collections. Measured call to case " + closePct + "%. Signed cases round up. Contracted fee is signed cases times average case value. Average collection rate is rolling 6 months" + (avgCollPct != null ? " at " + avgCollPct + "%." : ".")
      : "All-phone monthly average is not on file yet.";
    const liftAddRev = Math.max(0, lift.monthlyRevAt90 - lift.monthlyRevNow);
    const record = rewardSalesRecord();
    const yearBaseline = lift.monthlyCalls > 0 ? lift.monthlyCalls : 0;
    const minCallsForGoal = lift.callsForCashGoal > 0 ? lift.callsForCashGoal : 0;
    const minCasesForGoal = lift.fee > 0
      ? Math.ceil(lift.cashGoal / lift.fee - 1e-9)
      : (lift.casesForCashGoal > 0 ? lift.casesForCashGoal : 22);
    const firmCasesAvgMo = rewardFirmAvgMonthlyCasesMayOct();
    const avgCases = firmCasesAvgMo != null ? firmCasesAvgMo : minCasesForGoal;
    const completeCaseRows = (DATA.casesLeadsSpend || []).filter(r => !/\*$/.test(String(r.month || "")) && Number(r.cases) > 0);
    const avgMonthlyCases2026 = completeCaseRows.length > 0
      ? Math.ceil(completeCaseRows.reduce((s, r) => s + Number(r.cases), 0) / completeCaseRows.length - 1e-9)
      : avgCases;
    const answerFloor = rewardWeekdayAnswerFloorPct();
    const seatNames = ["Andrew", "Jack", "Casey"];
    const collectionsGoalPct = collectionRateGoalPct();
    const firmCollectionsPct = firmFeeRealizationRolling6Pct();
    const companyAnswerStart = yearAvg != null ? yearAvg : (collective ? collective.pct : answerFloor.pct);
    const defaultSeatCases = {};
    const defaultSeatAnswer = {};
    seatNames.forEach(name => {
      const seatCasesAvgMo = rewardSeatAvgMonthlyCases(name);
      defaultSeatCases[name] = rewardSeatMonthlyCaseGoal(name, seatCasesAvgMo, avgCases);
      const personalAns = rewardSeatAnswerAvgPct(name, yearAvg);
      defaultSeatAnswer[name] = name === "Jack" || name === "Casey"
        ? 53
        : (personalAns != null ? personalAns : companyAnswerStart != null ? companyAnswerStart : collectiveGoal);
    });
    const teamCasesGoal = seatNames.reduce((s, n) => s + (defaultSeatCases[n] != null ? defaultSeatCases[n] : 0), 0);
    const caseloadMap = (DATA.currentCaseloadBySeat && DATA.currentCaseloadBySeat.seats) || {};
    let totalCurrentCases = 0;
    let totalCurrentValue = 0;
    const seatFeeShared = Math.round(lift.fee || 5661);
    const seatCards = seatNames.map((name, i) => {
      const id = "kpi-reward-seat-" + i;
      const seatCaseDefault = defaultSeatCases[name] != null ? defaultSeatCases[name] : 2;
      const seatRevDefault = seatCaseDefault * seatFeeShared;
      const seatGoalShareDefault = lift.cashGoal > 0
        ? Math.round((seatRevDefault / lift.cashGoal) * 100)
        : 0;
      const seatAnsDefault = defaultSeatAnswer[name] != null ? defaultSeatAnswer[name] : collectiveGoal;
      const ansStart = Math.min(100, Math.max(REWARD_ANSWER_ENTRY_MIN, Math.round(seatAnsDefault)));
      const seatBonusPack = seatAnswerRateBonusView(ansStart, seatAnsDefault, collectiveGoal);
      const seatBonusDefault = seatBonusPack.amount;
      const load = caseloadMap[name] || null;
      if (load && load.cases > 0) {
        totalCurrentCases += Math.ceil(Number(load.cases) || 0);
        totalCurrentValue += Number(load.value) || 0;
      }
      const caseloadCountHtml = load && load.cases > 0
        ? `<span class="kpi-reward-caseload-count">${Math.ceil(load.cases).toLocaleString("en-US")}</span>`
        : `<span class="kpi-reward-seat-total-dash">—</span>`;
      const listedValueFull = load && load.value > 0 ? fmtMoney(load.value) : "—";
      const listedValueHtml = load && load.value > 0 ? fmtMoneyThousandsK(load.value) : "—";
      const caseloadTip = load && load.cases > 0
        ? `${name} active open caseload as of 11/23/2026: ${Math.ceil(load.cases)} active cases, ${load.priced} priced, ${listedValueFull} listed value`
        : `${name} has no Lead Attorney caseload`;
      const seatAnswerAvg = defaultSeatAnswer[name];
      const seatAvgAttr = seatAnswerAvg == null ? "" : String(seatAnswerAvg);
      const seatCasesAvgMo = rewardSeatAvgMonthlyCases(name);
      const seatCasesAvgLabel = seatCasesAvgMo == null ? "—" : String(seatCasesAvgMo);
      const seatCasesAvgAttr = seatCasesAvgMo == null ? "" : String(seatCasesAvgMo);
      const seatCollPct = rewardSeatCollectionsPct(name);
      const seatCollMin = seatCollPct != null
        ? seatCollPct
        : (firmCollectionsPct != null ? firmCollectionsPct : 0);
      const seatCollStart = roundCollectionPctInput(seatCollMin != null ? seatCollMin : collectionsGoalPct) || 0;
      const seatCollMinAttr = roundCollectionPctInput(seatCollMin) != null ? roundCollectionPctInput(seatCollMin) : 0;
      return `<tr class="kpi-reward-scale-seat" data-seat="${i}" data-seat-name="${escapeHtml(name)}" data-seat-base-rev="${seatRevDefault}" data-seat-base-cases="${seatCaseDefault}" data-seat-answer-avg="${seatAvgAttr}" data-seat-answer-start="${seatAvgAttr}" data-seat-answer-min="${REWARD_ANSWER_ENTRY_MIN}" data-seat-cases-avg="${seatCasesAvgAttr}" data-seat-collection-min="${seatCollMinAttr}">
          <th scope="row" class="kpi-reward-seat-name">${escapeHtml(name)}</th>
          <td class="kpi-reward-seat-input-cell kpi-reward-answer-avg-goal-cell">
            <div class="kpi-reward-pct-wrap" role="group" aria-label="${escapeHtml(name)} answer rate entry, minimum ${REWARD_ANSWER_ENTRY_MIN} percent">
              <input type="number" class="kpi-reward-scale-input kpi-reward-scale-average" data-seat-answer value="${ansStart}" min="${REWARD_ANSWER_ENTRY_MIN}" max="100" step="1" aria-label="${escapeHtml(name)} answer rate entry percent, minimum ${REWARD_ANSWER_ENTRY_MIN} percent" />
              <span class="kpi-reward-pct-unit">%</span>
            </div>
          </td>
          <td class="kpi-reward-collection-cell kpi-reward-seat-collection" role="group" aria-label="${escapeHtml(name)} collections rate entry, minimum ${seatCollMinAttr} percent">
            <div class="kpi-reward-pct-wrap kpi-reward-collection-pct-wrap">
              <input type="number" class="kpi-reward-scale-input kpi-reward-scale-collection" data-seat-collection value="${seatCollStart}" min="${seatCollMinAttr}" max="100" step="0.1" aria-label="${escapeHtml(name)} collections rate percent, minimum ${seatCollMinAttr} percent on open priced caseload" />
              <span class="kpi-reward-pct-unit">%</span>
            </div>
          </td>
          <td class="kpi-reward-seat-input-cell kpi-reward-seat-cases" role="group" aria-label="${escapeHtml(name)} average ${seatCasesAvgLabel} new cases per month, goal ${seatCaseDefault}">
            <div class="kpi-reward-seat-cases-value">
              <span class="kpi-mtd-line" data-seat-cases-avg>${seatCasesAvgLabel}</span>
              <span class="kpi-goal-slash">/</span>
              <span class="kpi-forecast-line" data-seat-cases-goal>${seatCaseDefault}</span>
            </div>
            <input type="hidden" value="${seatCaseDefault}" data-seat-cases>
          </td>
          <td class="kpi-reward-td-eq" aria-hidden="true">=</td>
          <td class="kpi-reward-seat-result-cell kpi-reward-caseload-cell kpi-reward-seat-caseload" title="${escapeHtml(caseloadTip)}" role="group" aria-label="${escapeHtml(name)} current caseload ${load && load.cases > 0 ? Math.ceil(load.cases) : 0} active cases">${caseloadCountHtml}</td>
          <td class="kpi-reward-seat-result-cell kpi-reward-seat-listed-value" role="group" aria-label="${escapeHtml(name)} estimated listed caseload value ${listedValueFull}" title="${escapeHtml(caseloadTip)}">
            <span class="kpi-reward-caseload-val kpi-mtd-line" data-seat-listed-value>${listedValueHtml}</span>
          </td>
          <td class="kpi-reward-seat-result-cell kpi-reward-bonus-calc-cell" role="group" aria-label="${escapeHtml(name)} bonus calculation ${escapeHtml(seatBonusPack.calcText)}">
            <span class="kpi-forecast-line kpi-reward-bonus-calc" data-seat-bonus-calc>${escapeHtml(seatBonusPack.calcText)}</span>
          </td>
          <td class="kpi-reward-seat-result-cell kpi-reward-bonus-est-cell kpi-reward-seat-bonus" role="group" aria-label="${escapeHtml(name)} estimated answer bonus ${fmtMoney(seatBonusDefault)}">
            <strong class="kpi-mtd-line" data-seat-bonus-money>${fmtMoney(seatBonusDefault)}</strong>
          </td>
          <td class="kpi-reward-seat-result-cell kpi-reward-seat-contrib kpi-reward-seat-output" role="group" aria-label="${escapeHtml(name)} estimated contribution ${fmtMoney(seatRevDefault)}, ${seatGoalShareDefault}% of cash goal">
            <div class="kpi-reward-seat-contrib-value" data-seat-contrib>
              <strong class="kpi-mtd-line" data-seat-contrib-money>${fmtMoney(seatRevDefault)}</strong>
              <span class="kpi-goal-slash">/</span>
              <span class="kpi-forecast-line" data-seat-contrib-pct>${seatGoalShareDefault}%</span>
            </div>
          </td>
        </tr>`;
    }).join("");
    const firmCasesAvgAttr = firmCasesAvgMo == null ? "" : String(firmCasesAvgMo);
    const scaleNote = "New-case goal is each person's monthly average plus one. Jack and Casey start from the company average Search answer rate on Call details, May through October. Attorneys start from their own average. Stretch answer rate is 90%. A month at 90% earns a $1,500 bonus. Beat the starting average by 30% month over month and the minimum goal rises with a $500 bonus.";
    return `<div class="kpi-reward-scale" data-reward-scale data-year-avg="${yearAvg == null ? "" : yearAvg}" data-collective="${collective ? collective.pct : ""}" data-collective-goal="${collectiveGoal}" data-answer-stretch="${REWARD_ANSWER_STRETCH_BONUS}" data-answer-entry-min="${REWARD_ANSWER_ENTRY_MIN}" data-monthly-baseline="${yearBaseline}" data-calls-for-goal="${minCallsForGoal}" data-answers-for-goal="${lift.answersForCashGoal || 0}" data-cases-for-goal="${minCasesForGoal}" data-team-cases-goal="${teamCasesGoal}" data-firm-cases-avg-mo="${firmCasesAvgAttr}" data-avg-monthly-cases="${avgMonthlyCases2026}" data-record-cases="${record.record == null ? "" : record.record}" data-record-month="${escapeHtml(record.recordMonth || "")}" data-cash-goal="${lift.cashGoal || 130000}" data-close="${lift.close}" data-call-close="${lift.callClose}" data-answered-pct="${lift.answeredPct || ""}" data-fee="${lift.fee}" data-media-cost-per-phone="${costPerPhone == null ? "" : costPerPhone}" data-avg-collection-pct="${avgCollPct == null ? "" : avgCollPct}" data-goal-collection-pct="${goalCollPct}" data-seat-count="${seatNames.length}" data-answer-floor="${answerFloor.pct}" data-answer-floor-month="${escapeHtml(answerFloor.month)}">
      <h3 class="kpi-reward-scale-title">Lawyers Commission Calculator</h3>
      <input type="hidden" id="kpi-reward-target-cases" value="${minCasesForGoal}" data-target-cases>
      <div class="kpi-reward-scale-inputs">
        <div class="kpi-reward-scale-seats">
          <div class="kpi-reward-seats-wrap">
            <table class="kpi-reward-seats-table">
              <colgroup>
                <col class="kpi-reward-col-seat">
                <col class="kpi-reward-col-answer">
                <col class="kpi-reward-col-collection">
                <col class="kpi-reward-col-cases">
                <col class="kpi-reward-col-eq">
                <col class="kpi-reward-col-caseload">
                <col class="kpi-reward-col-listed-value">
                <col class="kpi-reward-col-bonus-calc">
                <col class="kpi-reward-col-bonus-est">
                <col class="kpi-reward-col-contrib">
              </colgroup>
              <thead>
                <tr class="kpi-reward-seats-head-main">
                  <th scope="col" class="kpi-reward-th-seat" aria-label="Team member"></th>
                  <th scope="col" class="kpi-reward-th-answer" title="Entry cannot go below ${REWARD_ANSWER_ENTRY_MIN}%. Stretch is ${REWARD_ANSWER_STRETCH_BONUS}% for the $1,500 answer bonus.">Answer<br><span class="kpi-reward-th-sub">${REWARD_ANSWER_ENTRY_MIN}% min / ${REWARD_ANSWER_STRETCH_BONUS}% bonus</span></th>
                  <th scope="col" class="kpi-reward-th-collection" title="Trust paid net divided by listed flat fee on priced open caseload. Firm goal is ${collectionsGoalPct} percent.">Collections<br><span class="kpi-reward-th-sub">Entry rate</span></th>
                  <th scope="col" class="kpi-reward-th-cases" title="Monthly average new cases plus one.">New Cases<br><span class="kpi-reward-th-sub">Avg Mo / Goal</span></th>
                  <th scope="col" class="kpi-reward-th-eq" aria-label="Equals">=</th>
                  <th scope="col" class="kpi-reward-th-result kpi-reward-th-caseload" title="Active open caseload from MyCase as of 11/23/2026">Caseload</th>
                  <th scope="col" class="kpi-reward-th-result kpi-reward-th-listed-value" title="Listed flat fee total on priced open caseload">Est. Value</th>
                  <th scope="col" class="kpi-reward-th-result kpi-reward-th-bonus-calc kpi-reward-th-bonus-col" title="Tier or threshold at this input.">Bonus<br><span class="kpi-reward-th-sub">Calc</span></th>
                  <th scope="col" class="kpi-reward-th-result kpi-reward-th-bonus-est kpi-reward-th-bonus-col" title="Estimated flat bonus this month.">Bonus<br><span class="kpi-reward-th-sub">Est.</span></th>
                  <th scope="col" class="kpi-reward-th-result kpi-reward-th-contrib kpi-reward-th-output" title="Signed cases times average case value ${fmtMoney(seatFeeShared)} versus cash goal">Contribution<br><span class="kpi-reward-th-sub">Rev / % Goal</span></th>
                </tr>
              </thead>
              <tbody>${seatCards}</tbody>
              <tfoot>
                <tr class="kpi-reward-seats-total">
                  <th scope="row" class="kpi-reward-seat-name">Team Total</th>
                  <td class="kpi-reward-seat-total-num kpi-reward-answer-avg-goal-cell" data-seat-total-answer>
                    <span class="kpi-mtd-line" data-seat-total-answer-avg>—</span>
                  </td>
                  <td class="kpi-reward-collection-cell kpi-reward-seat-collection" data-seat-total-collection role="group" aria-label="Team collections rate average entry">
                    <span class="kpi-mtd-line" data-seat-total-collection-avg>—</span>
                  </td>
                  <td class="kpi-reward-seat-input-cell kpi-reward-seat-cases" data-seat-total-cases>
                    <div class="kpi-reward-seat-cases-value">
                      <span class="kpi-mtd-line" data-seat-total-cases-avg>${firmCasesAvgMo == null ? "—" : firmCasesAvgMo}</span>
                      <span class="kpi-goal-slash">/</span>
                      <span class="kpi-forecast-line" data-seat-total-cases-goal>${teamCasesGoal}</span>
                    </div>
                  </td>
                  <td class="kpi-reward-td-eq" aria-hidden="true">=</td>
                  <td class="kpi-reward-seat-result-cell kpi-reward-caseload-cell kpi-reward-seat-caseload" data-seat-total-caseload><span class="kpi-reward-caseload-count">${totalCurrentCases.toLocaleString("en-US")}</span></td>
                  <td class="kpi-reward-seat-result-cell kpi-reward-seat-listed-value" data-seat-total-listed-value>
                    <span class="kpi-reward-caseload-val kpi-mtd-line">${totalCurrentValue > 0 ? fmtMoneyThousandsK(totalCurrentValue) : "—"}</span>
                  </td>
                  <td class="kpi-reward-seat-total-dash" data-seat-total-bonus-calc aria-hidden="true">—</td>
                  <td class="kpi-reward-seat-result-cell kpi-reward-bonus-est-cell">
                    <strong class="kpi-mtd-line" data-seat-total-bonus-money>$0</strong>
                  </td>
                  <td class="kpi-reward-seat-result-cell kpi-reward-seat-contrib kpi-reward-seat-output">
                    <div class="kpi-reward-seat-contrib-value">
                      <strong class="kpi-mtd-line" data-seat-total-contrib-money>$0</strong>
                      <span class="kpi-goal-slash">/</span>
                      <span class="kpi-forecast-line" data-seat-total-contrib-pct>0%</span>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
        <small data-seat-note>Each seat sets New Cases Signed and answer rate. Est. Contribution is signed cases multiplied by average case value against the ${fmtMoney(lift.cashGoal)} cash goal. Collections Rate uses Q3 and Q4 2026 open priced matters. Nonlawyer pay stays flat dollars only and never a percent of legal fees.</small>
      </div>
      <p class="kpi-reward-scale-note" data-reward-note>${escapeHtml(scaleNote)}</p>
      <div class="kpi-reward-scale-control">
        <div class="kpi-reward-scale-lift">
          <table class="kpi-reward-scale-table kpi-reward-scale-lift-table">
            <caption>Call Volume</caption>
            <thead>
              <tr>
                <th scope="col">Metric</th>
                <th scope="col">Average</th>
              </tr>
            </thead>
            <tbody class="kpi-call-volume-funnel-body">
              <tr>
                <td>Calls / month</td>
                <td data-call-funnel-avg-calls>${fmtVol(funnelAvg.calls, "—")}</td>
              </tr>
              <tr>
                <td>Signed cases / month</td>
                <td data-call-funnel-avg-signed>${fmtVol(funnelAvg.signed, "—")}</td>
              </tr>
              <tr>
                <td>Contracted fee / month</td>
                <td data-call-funnel-avg-contracted>${funnelAvg.contracted > 0 ? fmtMoney(funnelAvg.contracted) : "—"}</td>
              </tr>
              <tr class="kpi-call-volume-funnel-lift">
                <td>Additional revenue · 90%<br><span class="kpi-call-vol-lift-desc">Lift from current answer rate to 90% on the incoming book</span></td>
                <td data-call-vol-revenue class="${liftAddRev > 0 ? "kpi-call-vol-revenue-up" : ""}">${liftAddRev > 0 ? "+" + fmtMoney(liftAddRev) : fmtMoney(0)}</td>
              </tr>
            </tbody>
          </table>
          <small data-call-vol-note>${callVolNote}</small>
          <small data-call-vol-lift-note>On the incoming book, lifting answer rate to 90% adds revenue at measured answered to case ${answeredPctLabel}%. Average case value ${fmtMoney(lift.fee)}.</small>
        </div>
      </div>
    </div>`;
  }

  function bindRewardScale(root) {
    const box = root.querySelector("[data-reward-scale]");
    if (!box) return;
    const targetCasesInput = box.querySelector("[data-target-cases]");
    const note = box.querySelector("[data-reward-note]");
    const seats = Array.from(box.querySelectorAll("[data-seat]"));
    const paintSeats = (targetCases) => {
      const defaultFee = Number(box.getAttribute("data-fee")) || 5661;
      const cashGoal = Math.max(0, Number(box.getAttribute("data-cash-goal")) || 130000);
      const answerGoal = Number(box.getAttribute("data-answer-stretch")) || REWARD_ANSWER_STRETCH_BONUS;
      let casesSum = 0;
      let revSum = 0;
      let baseRevSum = 0;
      let answerAvgSum = 0;
      let answerAvgCount = 0;
      let bonusSum = 0;
      let collEntrySum = 0;
      let collEntryCount = 0;
      seats.forEach((seat) => {
        const collEl = seat.querySelector("[data-seat-collection]");
        const answerEl = seat.querySelector("[data-seat-answer]");
        const casesEl = seat.querySelector("[data-seat-cases]");
        const feeEl = seat.querySelector("[data-seat-fee]");
        const contribEl = seat.querySelector("[data-seat-contrib]");
        const contribMoneyEl = seat.querySelector("[data-seat-contrib-money]");
        const contribPctEl = seat.querySelector("[data-seat-contrib-pct]");
        const bonusInputEl = seat.querySelector("[data-seat-bonus-input]");
        const bonusCalcEl = seat.querySelector("[data-seat-bonus-calc]");
        const bonusMoneyEl = seat.querySelector("[data-seat-bonus-money]");
        const bonusGroup = seat.querySelector(".kpi-reward-seat-bonus");
        const gainMoneyEl = seat.querySelector("[data-seat-gain-money]");
        const gainGroup = seat.querySelector(".kpi-reward-seat-gain");
        const seatName = seat.getAttribute("data-seat-name") || "Seat";
        const baseRev = Math.max(0, Number(seat.getAttribute("data-seat-base-rev")) || 0);
        baseRevSum += baseRev;
        const seatAvgRaw = seat.getAttribute("data-seat-answer-avg");
        const seatAvgPct = seatAvgRaw === "" || seatAvgRaw == null ? null : Number(seatAvgRaw);
        if (seatAvgPct != null && Number.isFinite(seatAvgPct)) {
          answerAvgSum += seatAvgPct;
          answerAvgCount += 1;
        }
        const startAnsRaw = seat.getAttribute("data-seat-answer-start");
        const startAnsPct = startAnsRaw === "" || startAnsRaw == null ? null : Number(startAnsRaw);
        let seatAns = answerGoal;
        if (answerEl) {
          let ans = Number(answerEl.value);
          if (!Number.isFinite(ans)) {
            ans = startAnsPct != null ? Math.max(REWARD_ANSWER_ENTRY_MIN, startAnsPct) : REWARD_ANSWER_ENTRY_MIN;
          }
          if (ans < REWARD_ANSWER_ENTRY_MIN) ans = REWARD_ANSWER_ENTRY_MIN;
          if (ans > 100) ans = 100;
          ans = Math.round(ans);
          if (String(answerEl.value) !== String(ans)) answerEl.value = String(ans);
          seatAns = ans;
        }
        const answerGoalEl = seat.querySelector("[data-seat-answer-goal]");
        if (answerGoalEl) {
          answerGoalEl.textContent = answerGoal + "%";
        }
        const collMinRaw = seat.getAttribute("data-seat-collection-min");
        const collMin = collMinRaw === "" || collMinRaw == null ? 0 : Number(collMinRaw);
        let seatColl = collMin;
        if (collEl) {
          let coll = Number(collEl.value);
          if (!Number.isFinite(coll)) {
            coll = collMin;
          }
          if (coll < collMin) coll = collMin;
          if (coll > 100) coll = 100;
          coll = roundCollectionPctInput(coll);
          if (coll == null) coll = collMin;
          if (String(collEl.value) !== String(coll)) collEl.value = String(coll);
          seatColl = coll;
          collEntrySum += coll;
          collEntryCount += 1;
          const collCell = seat.querySelector(".kpi-reward-seat-collection");
          if (collCell) {
            collCell.setAttribute(
              "aria-label",
              seatName + " collections rate " + coll + " percent, minimum " + collMin + " percent on open priced caseload"
            );
          }
        }
        let cases = casesEl ? Number(casesEl.value) : 0;
        if (!Number.isFinite(cases) || cases < 0) cases = 0;
        cases = Math.ceil(cases - 1e-9);
        if (casesEl && String(casesEl.value) !== String(cases)) casesEl.value = String(cases);
        let seatFee = feeEl ? Number(feeEl.value) : defaultFee;
        if (!Number.isFinite(seatFee) || seatFee < 0) seatFee = 0;
        seatFee = Math.round(seatFee);
        if (feeEl && String(feeEl.value) !== String(seatFee)) feeEl.value = String(seatFee);
        const rev = cases * seatFee;
        const goalShare = cashGoal > 0 ? Math.round((rev / cashGoal) * 100) : 0;
        const gain = rev - baseRev;
        const bonusStart = startAnsPct != null ? startAnsPct : seatAns;
        const bonusPack = seatAnswerRateBonusView(seatAns, bonusStart, answerGoal);
        const bonusAmt = bonusPack.amount;
        casesSum += cases;
        revSum += rev;
        bonusSum += bonusAmt;
        if (contribMoneyEl) contribMoneyEl.textContent = fmtMoney(rev);
        if (contribPctEl) contribPctEl.textContent = goalShare + "%";
        if (contribEl) {
          const group = seat.querySelector(".kpi-reward-seat-contrib");
          if (group) {
            group.setAttribute("aria-label", seatName + " estimated contribution " + fmtMoney(rev) + ", " + goalShare + "% of cash goal");
          }
        }
        if (bonusInputEl) bonusInputEl.textContent = seatAns + "%";
        if (bonusCalcEl) bonusCalcEl.textContent = bonusPack.calcText;
        if (bonusMoneyEl) bonusMoneyEl.textContent = fmtMoney(bonusAmt);
        const bonusInputCell = seat.querySelector(".kpi-reward-bonus-input-cell");
        const bonusCalcCell = seat.querySelector(".kpi-reward-bonus-calc-cell");
        if (bonusInputCell) {
          bonusInputCell.setAttribute("aria-label", seatName + " answer rate input " + seatAns + " percent");
        }
        if (bonusCalcCell) {
          bonusCalcCell.setAttribute("aria-label", seatName + " bonus calculation " + bonusPack.calcText);
        }
        if (bonusGroup) {
          bonusGroup.setAttribute(
            "aria-label",
            seatName + " estimated answer bonus " + fmtMoney(bonusAmt)
          );
        }
        if (gainMoneyEl) {
          const gainText = gain === 0
            ? "$0"
            : (gain > 0 ? "+" : "−") + fmtMoney(Math.abs(gain));
          gainMoneyEl.textContent = gainText;
          gainMoneyEl.classList.toggle("kpi-seat-gain-up", gain > 0);
          gainMoneyEl.classList.toggle("kpi-seat-gain-down", gain < 0);
        }
        if (gainGroup) {
          const gainAria = gain === 0
            ? "no money gain versus starting goal"
            : (gain > 0 ? "money gain " : "money down ") + fmtMoney(Math.abs(gain)) + " versus starting goal";
          gainGroup.setAttribute("aria-label", seatName + " " + gainAria);
        }
      });
      const teamShare = cashGoal > 0 ? Math.round((revSum / cashGoal) * 100) : 0;
      const totalGain = revSum - baseRevSum;
      const weightedFee = casesSum > 0 ? Math.round(revSum / casesSum) : Math.round(defaultFee);
      const totalAnswerEl = box.querySelector("[data-seat-total-answer]");
      const totalCasesEl = box.querySelector("[data-seat-total-cases]");
      const totalAvgFeeEl = box.querySelector("[data-seat-total-avg-fee]");
      const totalContribMoneyEl = box.querySelector("[data-seat-total-contrib-money]");
      const totalContribPctEl = box.querySelector("[data-seat-total-contrib-pct]");
      const totalBonusMoneyEl = box.querySelector("[data-seat-total-bonus-money]");
      const totalGainMoneyEl = box.querySelector("[data-seat-total-gain-money]");
      const collectiveRaw = box.getAttribute("data-collective");
      const collectivePct = collectiveRaw === "" || collectiveRaw == null ? null : Number(collectiveRaw);
      const teamAvgPct = collectivePct != null && Number.isFinite(collectivePct)
        ? Math.round(collectivePct)
        : (answerAvgCount > 0 ? Math.round(answerAvgSum / answerAvgCount) : null);
      const totalAnswerAvgEl = box.querySelector("[data-seat-total-answer-avg]");
      if (totalAnswerAvgEl) {
        totalAnswerAvgEl.textContent = teamAvgPct == null ? "—" : teamAvgPct + "%";
      }
      const firmCasesAvgRaw = box.getAttribute("data-firm-cases-avg-mo");
      const teamCasesGoalRaw = box.getAttribute("data-team-cases-goal");
      const totalCasesAvgEl = box.querySelector("[data-seat-total-cases-avg]");
      const totalCasesGoalEl = box.querySelector("[data-seat-total-cases-goal]");
      if (totalCasesAvgEl) {
        totalCasesAvgEl.textContent = firmCasesAvgRaw === "" || firmCasesAvgRaw == null ? "—" : firmCasesAvgRaw;
      }
      if (totalCasesGoalEl && teamCasesGoalRaw) {
        totalCasesGoalEl.textContent = teamCasesGoalRaw;
      }
      if (totalAvgFeeEl) totalAvgFeeEl.textContent = fmtMoney(weightedFee);
      if (totalContribMoneyEl) totalContribMoneyEl.textContent = fmtMoney(revSum);
      if (totalContribPctEl) totalContribPctEl.textContent = teamShare + "%";
      if (totalBonusMoneyEl) totalBonusMoneyEl.textContent = fmtMoney(bonusSum);
      if (totalGainMoneyEl) {
        totalGainMoneyEl.textContent = totalGain === 0
          ? "$0"
          : (totalGain > 0 ? "+" : "−") + fmtMoney(Math.abs(totalGain));
        totalGainMoneyEl.classList.toggle("kpi-seat-gain-up", totalGain > 0);
        totalGainMoneyEl.classList.toggle("kpi-seat-gain-down", totalGain < 0);
      }
      const totalCollAvgEl = box.querySelector("[data-seat-total-collection-avg]");
      if (totalCollAvgEl) {
        totalCollAvgEl.textContent = collEntryCount > 0
          ? (Math.round((collEntrySum / collEntryCount) * 10) / 10) + "%"
          : "—";
      }
      const seatNote = box.querySelector("[data-seat-note]");
      if (seatNote) {
        const goalTarget = targetCases > 0 ? targetCases : casesSum;
        const diff = casesSum - goalTarget;
        const paceText = diff === 0
          ? "Team Total matches the " + goalTarget.toLocaleString("en-US") + "-case target."
          : diff > 0
            ? "Team Total is +" + diff.toLocaleString("en-US") + " cases above the " + goalTarget.toLocaleString("en-US") + "-case target."
            : "Team Total is " + Math.abs(diff).toLocaleString("en-US") + " cases short of the " + goalTarget.toLocaleString("en-US") + "-case target.";
        seatNote.textContent = "Each seat sets New Cases Signed and Avg. Case Value. Est. Contribution is signed cases multiplied by average case value against the " + fmtMoney(cashGoal) + " cash goal. Money Gain shows the revenue difference versus each seat's starting case target. " + paceText + " Combined est. contribution is " + fmtMoney(revSum) + ", or " + teamShare + "% of the cash goal. Nonlawyer pay stays flat dollars only and never a percent of legal fees.";
      }
      return { casesSum, revSum };
    };
    const paintIncoming = () => {
      const baseline = Math.max(0, Number(box.getAttribute("data-monthly-baseline")) || 0);
      const goalCalls = Math.max(0, Number(box.getAttribute("data-calls-for-goal")) || 0);
      const goalAnswers = Math.max(0, Number(box.getAttribute("data-answers-for-goal")) || 0);
      const goalCases = Math.max(1, Number(box.getAttribute("data-cases-for-goal")) || 22);
      const avgMonthlyCases = Math.max(0, Number(box.getAttribute("data-avg-monthly-cases")) || 0);
      const recordCases = box.getAttribute("data-record-cases") || "";
      const recordMonth = box.getAttribute("data-record-month") || "";
      const cashGoal = Math.max(0, Number(box.getAttribute("data-cash-goal")) || 130000);
      const close = Number(box.getAttribute("data-close")) || 0.22;
      const callCloseRaw = box.getAttribute("data-call-close");
      const callClose = callCloseRaw === "" || callCloseRaw == null ? close : Number(callCloseRaw);
      const fee = Number(box.getAttribute("data-fee")) || 5661;
      const closePct = String(Math.round((Number.isFinite(callClose) ? callClose : close) * 100));
      const answeredPctRaw = box.getAttribute("data-answered-pct");
      const answeredPctLabel = answeredPctRaw
        ? String(Math.round(Number(answeredPctRaw) || 0))
        : String(Math.round((close || 0) * 100));
      let enteredCases = targetCasesInput ? Number(targetCasesInput.value) : goalCases;
      if (!Number.isFinite(enteredCases) || enteredCases < 1) enteredCases = 1;
      enteredCases = Math.ceil(enteredCases - 1e-9);
      if (targetCasesInput && String(targetCasesInput.value) !== String(enteredCases)) {
        targetCasesInput.value = String(enteredCases);
      }
      const targetRev = enteredCases * fee;
      const targetPct = cashGoal > 0 ? Math.round((targetRev / cashGoal) * 100) : 0;
      const incomingNote = box.querySelector("[data-incoming-note]");
      if (incomingNote) {
        const recordPart = recordCases && recordMonth ? " Sales record is " + recordCases + " in " + recordMonth + "." : "";
        incomingNote.textContent = "Target " + enteredCases.toLocaleString("en-US") + " new cases at " + fmtMoney(fee) + " average case equals " + fmtMoney(targetRev) + ", or " + targetPct + "% of the " + fmtMoney(cashGoal) + " cash goal. Complete-month 2026 average is " + avgMonthlyCases.toLocaleString("en-US") + " new cases per month." + recordPart;
      }
      const impliedCalls = Math.max(
        baseline,
        close > 0 ? Math.ceil((enteredCases / close) / 0.9 - 1e-9) : baseline
      );
      const answersAt90 = Math.ceil(impliedCalls * 0.9 - 1e-9);
      const casesAt90 = Math.ceil(answersAt90 * close - 1e-9);
      const revAt90 = answersAt90 * close * fee;
      const collectiveRaw = box.getAttribute("data-collective");
      let currentRate = Number(collectiveRaw);
      if (!Number.isFinite(currentRate) || currentRate < 0) currentRate = 0;
      if (currentRate > 100) currentRate = 100;
      currentRate = currentRate / 100;
      const answersNow = Math.ceil(impliedCalls * currentRate - 1e-9);
      const casesNow = Math.ceil(answersNow * close - 1e-9);
      const revNow = answersNow * close * fee;
      const addRev = Math.max(0, revAt90 - revNow);
      const addCases = Math.max(0, casesAt90 - casesNow);
      const minEl = box.querySelector("[data-call-vol-min]");
      if (minEl) minEl.textContent = goalCalls > 0 ? goalCalls.toLocaleString("en-US") + " / month" : "Not set";
      const revEl = box.querySelector("[data-call-vol-revenue]");
      if (revEl) {
        revEl.textContent = addRev > 0 ? "+" + fmtMoney(addRev) : fmtMoney(0);
        revEl.classList.toggle("kpi-call-vol-revenue-up", addRev > 0);
      }
      const volNote = box.querySelector("[data-call-vol-note]");
      if (volNote) {
        volNote.textContent = goalCalls > 0
          ? "Average is all paid phones, May through October. Search calls plus LSA leads. Goal clears " + fmtMoney(cashGoal) + " at a 90% answer rate. Target cases entry is " + enteredCases.toLocaleString("en-US") + ". Call to case " + closePct + "%. Answered to case " + answeredPctLabel + "%. Average case value " + fmtMoney(fee) + ". That is " + goalAnswers.toLocaleString("en-US") + " answered and " + goalCases.toLocaleString("en-US") + " cases at the goal."
          : "Cash goal call volume is not on file yet.";
      }
      const liftNote = box.querySelector("[data-call-vol-lift-note]");
      if (liftNote) {
        const curPctLabel = String(Math.round(currentRate * 1000) / 10).replace(/\.0$/, "");
        liftNote.textContent = "On " + impliedCalls.toLocaleString("en-US") + " implied incoming phones, lifting answer rate from " + curPctLabel + "% to 90% adds " + answersAt90.toLocaleString("en-US") + " answered vs " + answersNow.toLocaleString("en-US") + ", about +" + addCases.toLocaleString("en-US") + " cases and +" + fmtMoney(addRev) + " a month. Answered to case " + answeredPctLabel + "%. Average case value " + fmtMoney(fee) + ".";
      }
      paintSeats(enteredCases);
    };
    const paint = () => {
      const yearRaw = box.getAttribute("data-year-avg");
      const avg = yearRaw === "" ? null : Number(yearRaw);
      const set = avg !== null && !Number.isNaN(avg);
      if (note) {
        note.textContent = set
          ? "Company average Search answer rate is " + avg + "% on Call details, May through October. New-case goal is personal average plus one. $1,500 when the month hits 90% answer rate. $500 when answer rate beats the starting average by 30% month over month."
          : "Company average Search answer rate is not on file yet. New-case goal is personal average plus one. $1,500 when the month hits 90% answer rate. $500 when answer rate beats the starting average by 30% month over month.";
      }
      paintIncoming();
    };
    seats.forEach((seat) => {
      const feeEl = seat.querySelector("[data-seat-fee]");
      if (feeEl) {
        feeEl.addEventListener("input", paintIncoming);
        feeEl.addEventListener("change", paintIncoming);
        feeEl.addEventListener("blur", paintIncoming);
      }
      const answerEl = seat.querySelector("[data-seat-answer]");
      if (answerEl) {
        answerEl.addEventListener("input", paintIncoming);
        answerEl.addEventListener("change", paintIncoming);
        answerEl.addEventListener("blur", paintIncoming);
      }
      const collEl = seat.querySelector("[data-seat-collection]");
      if (collEl) {
        collEl.addEventListener("input", paintIncoming);
        collEl.addEventListener("change", paintIncoming);
        collEl.addEventListener("blur", paintIncoming);
      }
    });
    if (targetCasesInput) {
      targetCasesInput.addEventListener("input", paintIncoming);
      targetCasesInput.addEventListener("change", paintIncoming);
      targetCasesInput.addEventListener("blur", paintIncoming);
    }
    paint();
  }

  function goalsProposedGoalsTopHtml() {
    const content = typeof window !== "undefined" ? window.GOALS_CONTENT : null;
    const sections = content && Array.isArray(content.sections) ? content.sections : null;
    if (!sections) {
      return goalsCollectionsCardHtml();
    }
    const proposed = sections.find(sec => sec && sec.slug === "proposed-goals");
    const goals = proposed && Array.isArray(proposed.goals) ? proposed.goals : [];
    if (!goals.length) return "";
    return goalsWorkCardHtml({
      title: "Proposed Goals",
      focus: "cash-pace",
      goals,
      preserveOrder: true
    });
  }

  function goalsMarkdownCardsHtml() {
    const content = typeof window !== "undefined" ? window.GOALS_CONTENT : null;
    const sections = content && Array.isArray(content.sections) ? content.sections : null;
    if (!sections || !sections.length) return null;
    const reviewPack = clientReferralsReviewPack();
    const asOf = resolveTileAsOf("lead-response-goals") || "2026-11-27";
    return sections.map(sec => {
      if (!sec || !sec.title) return "";
      if (sec.slug === "proposed-goals") return "";
      if (/client\s+review/i.test(sec.title || "") || sec.slug === "client-review") return "";
      if (sec.style === "insights") {
        const insights = Array.isArray(sec.insights) ? sec.insights.filter(Boolean) : [];
        if (!insights.length) return "";
        const corner = periodFreshMark(true, true, "1", asOf, null, "lead-response-goals");
        return goalsWorkCardHtml({
          hideHead: true,
          focus: "answer-rate",
          insightsTitle: sec.title,
          insights,
          ordered: true,
          corner,
          help: kpiHelpBtn("lead-response-goals"),
          aria: sec.title,
          goals: []
        });
      }
      const isClientReview = /client\s+review/i.test(sec.title) || sec.slug === "client-review";
      const focus = /answer-rate/i.test(sec.slug || "") ? "answer-rate" : (isClientReview ? "client-referrals-review" : "cash-pace");
      const nowHtml = isClientReview ? escapeHtml(String(reviewPack.totalHits)) : "";
      const goals = Array.isArray(sec.goals) ? sec.goals : [];
      if (!goals.length && !sec.note) return "";
      return goalsWorkCardHtml({
        title: sec.title,
        focus,
        nowHtml,
        note: sec.note || "",
        goals,
        preserveOrder: true
      });
    }).filter(Boolean);
  }

  const GUIDE_STAGING_BLOCKS = [
    {
      id: "net-lead-share",
      label: "Net Lead Share",
      stagedOff: "2026-12-08",
      liveTarget: "Lead Source tab casesLeadsSpendSectionHtml",
      render: () => {
        const card = netLeadShareChartCardHtml();
        if (!card) return "";
        return `<div class="ls-canvas" data-feedback-id="staging-net-lead-share" data-feedback-label="Net Lead Share staging">
          <div class="ls-stack"><div class="data-chart-channel-funnel-row">${card}</div></div>
        </div>`;
      }
    },
    {
      id: "lead-source-trust-return",
      label: "Trust Return By Channel",
      stagedOff: "2026-12-06",
      liveTarget: "Lead Source tab leadSourceSummaryStripHtml",
      render: () =>
        `<div class="ls-canvas" data-feedback-id="staging-trust-return" data-feedback-label="Trust Return By Channel staging">
          <div class="ls-stack">${leadSourceTrustReturnByChannelCardHtml()}</div>
        </div>`
    },
    {
      id: "attorney-flat-fee",
      label: "Flat Fee by Lead Attorney",
      stagedOff: "2026-12-05",
      liveTarget: "Goals tab renderData",
      render: () => flatFeeByAttorneySectionHtml()
    }
  ];

  function stagingDashboardIntroHtml() {
    const registryRows = GUIDE_STAGING_BLOCKS.map(b => {
      return `<tr><td>${escapeHtml(b.label)}</td><td>${escapeHtml(b.stagedOff)}</td><td>${escapeHtml(b.liveTarget)}</td></tr>`;
    }).join("");
    return `<div class="kpi-staging-intro" role="region" aria-label="Guide staging">
      <h1 class="kpi-staging-title">Guide staging</h1>
      <p class="kpi-staging-lead">Tables and charts here are not on the live Gilbert Guide until you wire them back into <code>renderData</code> or <code>renderKpis</code>. Work notes live in <a href="DASHBOARD-STAGING.md">DASHBOARD-STAGING.md</a>.</p>
      <table class="kpi-table kpi-chart-table kpi-staging-registry" aria-label="Staged blocks">
        <thead><tr><th scope="col">Block</th><th scope="col">Staged off</th><th scope="col">Publish target</th></tr></thead>
        <tbody>${registryRows}</tbody>
      </table>
    </div>`;
  }

  function renderStaging(el, opts) {
    if (!el) return;
    const stagingVer = `${RENDER_VER}-staging`;
    if (!(opts && opts.force) && el.dataset.rendered === stagingVer) return;
    const blocks = GUIDE_STAGING_BLOCKS.map(b => (typeof b.render === "function" ? b.render() : "")).filter(Boolean).join("");
    el.innerHTML = `${stagingDashboardIntroHtml()}${blocks}`;
    el.dataset.rendered = stagingVer;
    bindKpiInteractions(el);
    bindDashboardInteractions(el);
    dispatchRendered(el, "staging");
  }

  function renderData(el, opts) {
    if (!el) return;
    if (!(opts && opts.force) && el.dataset.rendered === RENDER_VER) return;
    el.innerHTML = `
      ${dataSectionGoalsCompensationHtml()}
      ${financialBreakdownTilesHtml()}
      ${answerRateDataSectionHtml()}`;
    el.dataset.rendered = RENDER_VER;
    bindKpiInteractions(el);
    bindRewardScale(el);
    bindDashboardInteractions(el);
    dispatchRendered(el, "data");
  }

  /** Blended 2026 case forecast: prior-year H2 seasonality + current H1 run rate. */
  function caseForecastPanelHtml() {
    const forecast = [
      { month: "Nov", cases: 12 },
      { month: "Dec", cases: 14 }
    ];
    const actual = [
      { month: "Feb", cases: 14 },
      { month: "Mar", cases: 17 },
      { month: "Apr", cases: 15 },
      { month: "May", cases: 22 },
      { month: "Jun", cases: 36 },
      { month: "Jul", cases: 35 },
      { month: "Aug", cases: 20 },
      { month: "Sep", cases: 16 },
      { month: "Oct*", cases: 20 }
    ];
    const rows = [
      ...actual.map(r => ({ ...r, forecast: false })),
      ...forecast.map(r => ({ ...r, forecast: true }))
    ];
    const w = 820;
    const h = 290;
    const pad = { l: 54, r: 20, t: 50, b: 48 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const axisMax = chartAxisMax(rows.map(r => r.cases));
    const slot = plotW / rows.length;
    const barW = Math.min(42, slot * 0.58);
    const ticks = axisTicks(axisMax, 5).map(value => {
      const y = pad.t + plotH * (1 - value / axisMax);
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 9}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${value}</text>
      </g>`;
    }).join("");
    const bars = rows.map((r, i) => {
      const bh = Math.max(5, (plotH * r.cases) / axisMax);
      const x = pad.l + i * slot + (slot - barW) / 2;
      const y = pad.t + plotH - bh;
      return `<g>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="var(--gg-royal-blue)" fill-opacity="${r.forecast ? "0.38" : "1"}"/>
        <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total"${r.forecast ? ' opacity="0.62"' : ""}>${r.cases}</text>
        <text x="${x + barW / 2}" y="${h - 16}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(r.month)}${r.forecast ? " F" : ""}</text>
      </g>`;
    }).join("");
    const dividerX = pad.l + actual.length * slot;
    const actualCenter = pad.l + (actual.length * slot) / 2;
    const forecastCenter = dividerX + (forecast.length * slot) / 2;
    const chart = `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026 cases: February through September actual, then October through December forecast, oldest to newest">
      <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
      ${ticks}
      <text x="${actualCenter}" y="24" text-anchor="middle" class="kpi-chart-total">Completed · Feb → Sep</text>
      <text x="${forecastCenter}" y="24" text-anchor="middle" class="kpi-chart-total">Forecast · Oct → year end</text>
      <line x1="${dividerX}" y1="32" x2="${dividerX}" y2="${h - pad.b + 8}" stroke="var(--secondary)" stroke-width="2" stroke-dasharray="4 6"/>
      ${bars}
      <text x="15" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 15 ${pad.t + plotH / 2})" class="kpi-chart-axis">Cases</text>
    </svg>`;
    const tableRows = rows.map(r => [
      r.month,
      String(r.cases),
      r.forecast ? "Forecast · transparent" : "Actual · completed"
    ]);
    return `<div class="kpi-mini-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.75rem;margin-bottom:0.85rem">
        <div class="kpi-mini-card"><h3>Jan–Jun actual</h3><p class="kpi-mini-value">116</p></div>
        <div class="kpi-mini-card"><h3>Jul–Dec forecast</h3><p class="kpi-mini-value">85</p></div>
        <div class="kpi-mini-card"><h3>2026 full-year estimate</h3><p class="kpi-mini-value">201</p></div>
      </div>
      ${chartBlock({
        title: "Cases Forecast",
        chart,
        table: kpiDetailTable(["Month", "Cases", "Status"], tableRows)
      })}
      <p class="data-formula-line">Seasonal H2 = 2025 H2 (57) × 2026/2025 H1 factor (116 ÷ 121) = 54 cases</p>
      <p class="data-formula-line">Run-rate H2 = 2026 H1 average (~19.3/mo) × 6 = 116 cases</p>
      <p class="data-formula-line">Blended H2 = (54 seasonal + 116 run-rate) ÷ 2 = 85 cases · full year = 116 actual H1 + 85 forecast H2 = 201</p>
      <p class="data-warning-note">Jul 35 and Aug 20 are actuals. Sep 16 through 09/30, Oct 21, and Nov* 4 from Contact_11-08-2026. Dec remains an estimate until that month closes.</p>`;
  }

  function expensePaceGraphHtml() {
    const m = expensePaceMetrics();
    const estCollLabel = `Est. collectible (${firmCollectionRatePctForEstimates()}%)`;
    const periods = [
      {
        label: "Full-year forecast",
        forecast: true,
        values: [m.quotedFullYear, m.collectibleFullYear, m.expenseFullYear]
      },
      {
        label: "Jan–Jun actual",
        forecast: false,
        values: [m.quotedH1, m.collectibleH1, m.expenseH1]
      }
    ];
    const series = [
      { name: "Quoted value", color: "var(--gg-royal-blue)" },
      { name: estCollLabel, color: "var(--gg-positive)" },
      { name: "Expenses", color: "var(--gg-royal)" }
    ];
    const w = 760;
    const h = 320;
    const pad = { l: 64, r: 22, t: 52, b: 64 };
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    const axisMax = chartAxisMax(periods.flatMap(p => p.values));
    const groupSlot = plotW / periods.length;
    const barW = 58;
    const gap = 12;
    const groupW = series.length * barW + (series.length - 1) * gap;
    const ticks = axisTicks(axisMax, 5).map(value => {
      const y = pad.t + plotH * (1 - value / axisMax);
      const label = value === 0 ? "$0" : value >= 1000000
        ? `$${(value / 1000000).toFixed(1)}M`
        : `$${Math.round(value / 1000)}k`;
      return `<g>
        <line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" class="kpi-chart-grid"/>
        <text x="${pad.l - 9}" y="${y + 4}" text-anchor="end" class="kpi-chart-axis">${label}</text>
      </g>`;
    }).join("");
    const bars = periods.map((period, periodIndex) => {
      const groupX = pad.l + periodIndex * groupSlot + (groupSlot - groupW) / 2;
      const periodBars = period.values.map((value, seriesIndex) => {
        const bh = Math.max(6, plotH * value / axisMax);
        const x = groupX + seriesIndex * (barW + gap);
        const y = pad.t + plotH - bh;
        const label = value >= 1000000
          ? `$${(value / 1000000).toFixed(2)}M`
          : `$${Math.round(value / 1000)}k`;
        return `<g>
          <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="5" fill="${series[seriesIndex].color}" fill-opacity="${period.forecast ? "0.48" : "1"}"/>
          <text x="${x + barW / 2}" y="${barLabelY(y, pad.t)}" text-anchor="middle" class="kpi-chart-total"${period.forecast ? ' opacity="0.68"' : ""}>${label}</text>
        </g>`;
      }).join("");
      return `<g>
        ${periodBars}
        <text x="${groupX + groupW / 2}" y="${h - 22}" text-anchor="middle" class="kpi-chart-label">${escapeHtml(period.label)}</text>
      </g>`;
    }).join("");
    const legend = `<div class="kpi-chart-legend">${series.map(item =>
      `<span><i class="kpi-stack-swatch" style="background:${item.color}"></i> ${escapeHtml(item.name)}</span>`
    ).join("")}<span style="opacity:0.52">Lighter bars = forecast</span></div>`;
    return chartBlock({
      title: "Quoted, collectible & expenses",
      chart: `<svg class="kpi-chart-svg kpi-chart-svg-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="Full-year forecast and Jan through June actual quoted value, collectible value, and expenses">
        <rect x="${pad.l}" y="${pad.t}" width="${plotW}" height="${plotH}" class="kpi-chart-plot-bg"/>
        ${ticks}${bars}
        <text x="16" y="${pad.t + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${pad.t + plotH / 2})" class="kpi-chart-axis">Value ($)</text>
      </svg>`,
      legend,
      table: kpiDetailTable(
        ["Window", "Quoted value", "Est. collectible", "Expenses"],
        periods.map(p => [
          escapeHtml(p.label),
          fmtMoney(p.values[0]),
          fmtMoney(p.values[1]),
          fmtMoney(p.values[2])
        ])
      )
    });
  }

  /** Shared $85k/mo expense-pace math for Financials + Predictions · June sample baseline. */
  function expensePaceMetrics() {
    const mean = 5661;
    const collectionRate = firmCollectionRateDecimal();
    const monthlyExpense = 85000;
    const monthsElapsed = 6;
    const actualH1 = 116;
    const fullYearCases = 201;
    const quotedH1 = actualH1 * mean;
    const collectibleH1 = Math.round(quotedH1 * collectionRate);
    const quotedFullYear = fullYearCases * mean;
    const collectibleFullYear = Math.round(quotedFullYear * collectionRate);
    const expenseH1 = monthlyExpense * monthsElapsed;
    const expenseFullYear = monthlyExpense * 12;
    const linearQuotedPace = Math.round(quotedFullYear * monthsElapsed / 12);
    const linearCollectiblePace = Math.round(collectibleFullYear * monthsElapsed / 12);
    const quotedPaceDelta = quotedH1 - linearQuotedPace;
    const collectiblePaceDelta = collectibleH1 - linearCollectiblePace;
    const netCollectibleH1 = collectibleH1 - expenseH1;
    const netCollectibleFullYear = collectibleFullYear - expenseFullYear;
    const quotedPacePct = Math.round((quotedPaceDelta / linearQuotedPace) * 100);
    return {
      monthlyExpense,
      quotedH1,
      collectibleH1,
      quotedFullYear,
      collectibleFullYear,
      expenseH1,
      expenseFullYear,
      linearQuotedPace,
      linearCollectiblePace,
      quotedPaceDelta,
      collectiblePaceDelta,
      netCollectibleH1,
      netCollectibleFullYear,
      quotedPacePct
    };
  }

  function expensePaceCheckpointTableHtml() {
    const m = expensePaceMetrics();
    return kpiDetailTable(
      ["Checkpoint", "Target / expense", "Actual or forecast", "Gap", "Status"],
      [
        ["Mid-year quoted pace", fmtMoney(m.linearQuotedPace), fmtMoney(m.quotedH1), `+${fmtMoney(m.quotedPaceDelta)}`, "Ahead"],
        ["Mid-year collectible pace", fmtMoney(m.linearCollectiblePace), fmtMoney(m.collectibleH1), `+${fmtMoney(m.collectiblePaceDelta)}`, "Ahead"],
        ["H1 expenses covered (collectible)", fmtMoney(m.expenseH1), fmtMoney(m.collectibleH1), `+${fmtMoney(m.netCollectibleH1)}`, "Issue: unknown debt"],
        ["Full-year expenses covered (collectible forecast)", fmtMoney(m.expenseFullYear), fmtMoney(m.collectibleFullYear), `−${fmtMoney(Math.abs(m.netCollectibleFullYear))}`, "Short"]
      ]
    );
  }

  /** $85k/mo expense pace vs 2026 quoted / collectible forecast · June sample baseline. */
  function expensePaceRecommendationHtml() {
    const m = expensePaceMetrics();
    return `<div class="kpi-mini-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.75rem;margin-bottom:0.85rem">
        <div class="kpi-mini-card"><h3>Expense / month</h3><p class="kpi-mini-value">${fmtMoney(m.monthlyExpense)}</p></div>
        <div class="kpi-mini-card"><h3>Quoted pace vs mid-year</h3><p class="kpi-mini-value">+${fmtMoney(m.quotedPaceDelta)}</p></div>
        <div class="kpi-mini-card"><h3>Full-year collectible after expenses</h3><p class="kpi-mini-value">−${fmtMoney(Math.abs(m.netCollectibleFullYear))}</p></div>
      </div>
      ${expensePaceGraphHtml()}
      <p class="data-warning-note"><strong>Recommendation:</strong> Case/quoted volume is <strong>ahead of mid-year pace</strong> (+${m.quotedPacePct}%), but the full-year collectible forecast still does <strong>not cover</strong> an $85k/mo expense run-rate (June sample: 36 cases · $20k digital · $6k ops · ~$59k salaries/misc). Treat expense coverage as the tighter constraint. raise collectible value (higher-fee practice mix, Sex Crimes Defense, collection rate) or cut recurring spend before assuming the ~$1.14M quoted forecast means the year is safe. Add Jack full-time payroll on top of this floor when start date and rate lock.</p>
      <p class="data-warning-note"><strong>Issue. do not treat H1 surplus as positive:</strong> H1 collectible after expenses shows +${fmtMoney(m.netCollectibleH1)}, but <strong>unknown business debt</strong> (loans, credit balances, and other liabilities outside the $85k/mo operating assumption) is not included. Flag this as a negative / unreliable indicator until WasteAud maps every liability.</p>
      <p class="data-inline-note"><strong>Mid-year quoted pace:</strong> Target ${fmtMoney(m.linearQuotedPace)} · actual ${fmtMoney(m.quotedH1)} · ahead ${fmtMoney(m.quotedPaceDelta)} (+${m.quotedPacePct}%).</p>
      <p class="data-inline-note"><strong>Mid-year collectible pace:</strong> Target ${fmtMoney(m.linearCollectiblePace)} · actual ${fmtMoney(m.collectibleH1)} · ahead ${fmtMoney(m.collectiblePaceDelta)}.</p>
      <p class="data-formula-line">H1 expenses = ${fmtMoney(m.monthlyExpense)} × 6 = ${fmtMoney(m.expenseH1)} · H1 collectible after expenses = ${fmtMoney(m.netCollectibleH1)} (unreliable. unknown debt)</p>
      <p class="data-formula-line">Full-year expenses = ${fmtMoney(m.expenseFullYear)} · collectible forecast ${fmtMoney(m.collectibleFullYear)} · shortfall ${fmtMoney(Math.abs(m.netCollectibleFullYear))}</p>
      ${expensePaceCheckpointTableHtml()}
      <p class="data-inline-note"><strong>Next actions:</strong> Keep Sex Crimes Defense / high-mean practice focus in AdEnhance · cut known waste now without waiting on a full WasteAud audit · lock Jack FT start + salary into the expense floor · reforecast after September MyCase close.</p>`;
  }

  /** Intake-driven cash projection. historical case volume × practice-weighted fee × financed payment curve. */
  function cashProjectionPanelHtml() {
    const meanFee = 5661;
    const collectionRate = firmCollectionRateDecimal();
    const collectionPctLabel = firmCollectionRatePctForEstimates();
    /* Financing / payment-plan curve: month 0 deposit through month 6. */
    const payCurve = [0.4, 0.2, 0.15, 0.1, 0.07, 0.05, 0.03];
    const practiceMix = DATA.feeByPractice || [];
    const practiceN = practiceMix.reduce((s, p) => s + (Number(p.n) || 0), 0);
    const mixWeightedFee = practiceN
      ? practiceMix.reduce((s, p) => s + (Number(p.mean) || 0) * (Number(p.n) || 0), 0) / practiceN
      : meanFee;
    const feeUsed = Math.round(mixWeightedFee);
    const collectibleUsed = feeUsed * collectionRate;

    const actualCohorts = [
      { month: "Jan", cases: 12, forecast: false },
      { month: "Feb", cases: 14, forecast: false },
      { month: "Mar", cases: 17, forecast: false },
      { month: "Apr", cases: 15, forecast: false },
      { month: "May", cases: 22, forecast: false },
      { month: "Jun", cases: 36, forecast: false },
      { month: "Jul", cases: 23, forecast: false }
    ];
    const forecastCohorts = [
      { month: "Aug", cases: 15, forecast: true },
      { month: "Sep", cases: 14, forecast: true },
      { month: "Oct", cases: 15, forecast: true },
      { month: "Nov", cases: 12, forecast: true },
      { month: "Dec", cases: 14, forecast: true }
    ];
    const cohorts = [...actualCohorts, ...forecastCohorts];
    const monthIndex = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    const cash = Array(12).fill(0);
    const residual = Array(12).fill(0);
    const newIntake = Array(12).fill(0);

    cohorts.forEach(c => {
      const signIdx = monthIndex[c.month];
      const billed = c.cases * collectibleUsed;
      payCurve.forEach((share, lag) => {
        const arriveIdx = signIdx + lag;
        if (arriveIdx > 11) return;
        const amt = billed * share;
        cash[arriveIdx] += amt;
        if (c.forecast) newIntake[arriveIdx] += amt;
        else residual[arriveIdx] += amt;
      });
    });

    const forwardMonths = ["Aug", "Sep", "Oct", "Nov", "Dec"];
    const cashTable = kpiDetailTable(
      ["Cash arrives", "Projected cash-in", "From prior cohorts", "From new intake", "Notes"],
      forwardMonths.map(m => {
        const i = monthIndex[m];
        const total = Math.round(cash[i]);
        const fromPrior = Math.round(residual[i]);
        const fromNew = Math.round(newIntake[i]);
        return [
          m,
          fmtMoney(total),
          fmtMoney(fromPrior),
          fmtMoney(fromNew),
          fromNew
            ? "Prior payment tails + financed new cases"
            : "Payment-plan tails from Jan–Jul* only"
        ];
      })
    );

    const cohortTable = kpiDetailTable(
      [`Signing month`, `New cases`, `Billed`, `Collectible (${collectionPctLabel}%)`, `Status`],
      chronological(cohorts).map(c => [
        c.month,
        String(c.cases),
        fmtMoney(Math.round(c.cases * feeUsed)),
        fmtMoney(Math.round(c.cases * collectibleUsed)),
        c.forecast ? "Forecast cases" : "Actual"
      ]).concat([[
        "Jan–Jul* total",
        "139",
        fmtMoney(Math.round(139 * feeUsed)),
        fmtMoney(Math.round(139 * collectibleUsed)),
        "Actual through 2026-07-23"
      ]])
    );

    const h1AvgCases = 19;
    const recentAvgCases = 24;
    const junCases = 36;
    const runRateTable = kpiDetailTable(
      ["Steady-state intake", "Monthly cash-in"],
      [
        [`Jun run-rate (${junCases}/mo)`, fmtMoney(Math.round(junCases * collectibleUsed))],
        [`Recent avg (${recentAvgCases}/mo)`, fmtMoney(Math.round(recentAvgCases * collectibleUsed))],
        [`H1 avg (${h1AvgCases}/mo)`, fmtMoney(Math.round(h1AvgCases * collectibleUsed))]
      ]
    );

    const mixLine = practiceMix.slice(0, 4).map(p =>
      `${escapeHtml(String(p.name).replace(" / Sex Offense", ""))} ${Math.round((p.n / practiceN) * 100)}% @ ${fmtMoney(p.mean)}`
    ).join(" · ");

    return `${cashTable}
      <p class="data-inline-note"><strong>Model:</strong> historical + forecast cases/month × practice-weighted mean fee (${fmtMoney(feeUsed)}) × ${collectionPctLabel}% Rolling 6 Mo collectible × financed payment plan 40/20/15/10/7/5/3% over months 0–6.</p>
      <p class="data-formula-line">Collectible/case = ${fmtMoney(feeUsed)} × ${collectionPctLabel}% = ${fmtMoney(Math.round(collectibleUsed))}</p>
      <p class="data-formula-line">Practice mix (fee sample n=${practiceN}): ${mixLine}</p>
      <p class="data-formula-line">Cash in month M = Σ (cases signed in M−lag × collectible/case × plan share[lag]) for lag 0–6</p>
      <h3 class="kpi-subtable-title">2026 cohorts</h3>
      ${cohortTable}
      <h3 class="kpi-subtable-title">Steady-state run rates</h3>
      ${runRateTable}
      <p class="data-warning-note"><strong>Research note:</strong> Jul–Dec adds forecast intake on top of payment tails from Jan–Jun. Pre-2026 collections are excluded. Fee sample is quoted means, not QuickBooks cash. reforecast when July MyCase + collections land.</p>
      <p class="data-inline-note">Source basis: MyCase cases-by-month · fee-by-practice means · financed payment curve (Ad Reports cash-from-cases model).</p>`;
  }

  /** Known A/R subset with payment_amount. MyCase Contact_07-25-2026 · assumed monthly. */
  function knownPaymentArPanelHtml() {
    const knownBal = 160700;
    const paySum = 48617;
    const cycle1 = 47617;
    const unknownBal = 140374;
    const arTotal = 301074;
    const payoff = [
      { c: 0, rem: 160700, cash: 0, cum: 0 },
      { c: 1, rem: 113083, cash: 47617, cum: 47617 },
      { c: 2, rem: 73967, cash: 39117, cum: 86733 },
      { c: 3, rem: 43500, cash: 30467, cum: 117200 },
      { c: 4, rem: 24000, cash: 19500, cum: 136700 },
      { c: 5, rem: 16000, cash: 8000, cum: 144700 },
      { c: 6, rem: 9500, cash: 6500, cum: 151200 },
      { c: 7, rem: 4750, cash: 4750, cum: 155950 },
      { c: 8, rem: 1000, cash: 3750, cum: 159700 },
      { c: 9, rem: 250, cash: 750, cum: 160450 },
      { c: 10, rem: 0, cash: 250, cum: 160700 }
    ];
    const byCycles = [
      [1, 3, 7000],
      [2, 4, 12000],
      [3, 7, 24700],
      [4, 6, 47000],
      [5, 2, 21500],
      [6, 1, 9000],
      [7, 2, 8500],
      [8, 2, 24000],
      [10, 1, 7000]
    ];
    const payoffTable = kpiDetailTable(
      ["Cycle", "Cash this cycle", "Cumulative", "Remaining", "% known $ in"],
      payoff.map(r => [
        String(r.c),
        fmtMoney(r.cash),
        fmtMoney(r.cum),
        fmtMoney(r.rem),
        `${Math.round((r.cum / knownBal) * 100)}%`
      ])
    );
    const cycleTable = kpiDetailTable(
      ["Cycles to payoff", "Accounts", "Balance"],
      byCycles.map(([c, n, bal]) => [String(c), String(n), fmtMoney(bal)])
    );
    return `<div class="kpi-mini-grid" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0.75rem;margin-bottom:0.85rem">
        <div class="kpi-mini-card"><h3>Known A/R balance</h3><p class="kpi-mini-value">${fmtMoney(knownBal)}</p></div>
        <div class="kpi-mini-card"><h3>Cycle-1 expected cash</h3><p class="kpi-mini-value">${fmtMoney(cycle1)}</p></div>
        <div class="kpi-mini-card"><h3>Median cycles</h3><p class="kpi-mini-value">3.5</p></div>
        <div class="kpi-mini-card"><h3>Unknown A/R (no plan)</h3><p class="kpi-mini-value">${fmtMoney(unknownBal)}</p></div>
      </div>
      <p class="data-inline-note"><strong>Definition:</strong> 28 of 67 positive A/R rows (${fmtMoney(knownBal)} / ${fmtMoney(arTotal)} = 53%) have <code>payment_amount</code>. Cycles = ceil(balance ÷ payment_amount). Cadence assumed monthly. not in export.</p>
      <p class="data-formula-line">Sum of payment_amount = ${fmtMoney(paySum)} · Cycle-1 cash = Σ min(payment, remaining) = ${fmtMoney(cycle1)} · Aggregate balance ÷ payments = 3.31 cycles</p>
      <p class="data-formula-line">Milestones (from 2026-07-25): 50% known $ by cycle 2 (~Sep) · 75% by cycle 4 (~Nov) · 90% by cycle 5 (~Dec) · tail through cycle 10 (~May 2027)</p>
      <h3 class="kpi-subtable-title">Accounts by cycles to payoff</h3>
      ${cycleTable}
      <h3 class="kpi-subtable-title">Assumed monthly runoff · known subset</h3>
      ${payoffTable}
      <p class="data-warning-note"><strong>Do not treat as firm cash:</strong> Unknown ${fmtMoney(unknownBal)} has no installment. Contact A/R ≠ QuickBooks collections. Cross-check ledger Credits before booking runoff as collected.</p>
      <p class="data-inline-note">Source: mycase/as-of-2026-07-25/Contact_07-25-2026.csv · ar-known-payment-cycles.csv · last updated 2026-07-25 · canvas: mycase-close-and-payment-estimate</p>`;
  }

  function predictionsPageHtml() {
    return `<header class="data-page-head">
      <div>
        <h2 class="data-page-title">Predictions</h2>
        <p class="data-page-sub">Rest-of-year case forecast · $85k/mo expense pace · intake cash · known A/R payment cycles</p>
      </div>
    </header>
    <div class="data-grid">
      ${dataCardHtml(
        "Headline",
        "Collectible cash from 2026 case intake. not total firm cash.",
        `<div class="kpi-mini-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.75rem">
          <div class="kpi-mini-card"><h3>Collectible / case</h3><p class="kpi-mini-value">$4,470</p></div>
          <div class="kpi-mini-card"><h3>Jan–Jun collectible</h3><p class="kpi-mini-value">$509,534</p></div>
          <div class="kpi-mini-card"><h3>Jun steady-state</h3><p class="kpi-mini-value">~$152k/mo</p></div>
        </div>`,
        { full: true, id: "prediction-headline" }
      )}
      ${dataCardHtml(
        "Recommendation · expense pace vs 2026 forecast",
        "Quoted volume is ahead of mid-year pace, but $85k/mo expenses still outrun the full-year collectible forecast.",
        expensePaceRecommendationHtml(),
        { full: true, id: "prediction-expense-pace" }
      )}
      ${dataCardHtml(
        "2026 cases · actual + rest-of-year forecast",
        "Oldest to newest · forecast bars are lighter and transparent.",
        caseForecastPanelHtml(),
        { full: true, id: "prediction-case-forecast" }
      )}
      ${dataCardHtml(
        "Projected cash-in by month",
        "Next months estimated from case volume, practice-weighted fees, and financed payment plans.",
        cashProjectionPanelHtml(),
        { full: true, id: "prediction-cash-by-month" }
      )}
      ${dataCardHtml(
        "Known A/R payment-plan subset",
        "MyCase contacts with payment_amount · assumed monthly cycles · last updated 2026-07-25.",
        knownPaymentArPanelHtml(),
        { full: true, id: "prediction-known-ar-pay" }
      )}
    </div>`;
  }

  function renderPredictions(el) {
    if (!el || el.dataset.rendered === RENDER_VER) return;
    el.innerHTML = predictionsPageHtml();
    el.dataset.rendered = RENDER_VER;
    bindKpiInteractions(el);
    bindDashboardInteractions(el);
    dispatchRendered(el, "predictions");
  }

  /** June LSA → digital reallocation recommendations (media + management retainer). */
  function junPaidChannelRecs() {
    const jun = (DATA.casesLeadsSpend || []).find(r => r.month === "Jun");
    if (!jun || !jun.leads || !jun.adsLeads) return null;
    const mgmt = DATA.digitalMgmtMonthly || 3000;
    const lsaCpl = jun.lsaSpend / jun.leads;
    const digCpl = jun.adsSpend / jun.adsLeads;
    const digAllIn = (jun.adsSpend + mgmt) / jun.adsLeads;
    const breakEvenCalls = mgmt / (lsaCpl - digCpl);
    const breakEvenMedia = breakEvenCalls * digCpl;
    const minDivert = mgmt + breakEvenMedia;
    const closeMultiple = lsaCpl / digAllIn;
    const paidCalls = jun.leads + jun.adsLeads;
    const paidSpend = jun.lsaSpend + jun.adsSpend;
    const digEff = jun.adsLeads / paidCalls / (jun.adsSpend / paidSpend);
    const lsaEff = jun.leads / paidCalls / (jun.lsaSpend / paidSpend);
    const divertRows = [mgmt, Math.round(minDivert), 5000, 8000, 10000, mgmt + jun.adsSpend].map(total => {
      const toMgmt = Math.min(mgmt, total);
      const toMedia = Math.max(0, total - mgmt);
      const calls = toMedia > 0 ? toMedia / digCpl : 0;
      const allIn = calls > 0 ? (toMedia + mgmt) / calls : null;
      let decision = "Consulting only: no media";
      if (allIn != null) {
        const d = lsaCpl - allIn;
        if (Math.abs(d) < 1) decision = "Cost break-even vs LSA";
        else if (d > 0) decision = `Digital cheaper by ${fmtMoney(d)}/call`;
        else decision = `LSA cheaper by ${fmtMoney(-d)}/call`;
      }
      return {
        total,
        toMgmt,
        toMedia,
        mgmtPct: Math.round((toMgmt / total) * 100),
        mediaPct: Math.round((toMedia / total) * 100),
        calls,
        allIn,
        decision
      };
    });
    return {
      jun,
      mgmt,
      lsaCpl,
      digCpl,
      digAllIn,
      breakEvenCalls,
      breakEvenMedia,
      minDivert,
      closeMultiple,
      digEff,
      lsaEff,
      divertRows,
      digAtLsaCost: jun.adsLeads * lsaCpl,
      digAdvantage: jun.adsLeads * lsaCpl - jun.adsSpend,
      digAllInAdvantage: jun.adsLeads * lsaCpl - (jun.adsSpend + mgmt)
    };
  }

  function recCallout(kind, label, statusLabel, html) {
    return `<aside class="rec-callout rec-callout-${escapeHtml(kind)}" aria-label="${escapeHtml(statusLabel)}">
      <span class="rec-callout-status">${escapeHtml(statusLabel)}</span>
      <span class="rec-callout-label">${escapeHtml(label)}</span>
      <div class="rec-callout-body">${html}</div>
    </aside>`;
  }

  function recSolutionsHtml(html) {
    return `<section class="kpi-related-projects rec-solutions" aria-label="Solutions">
      <strong class="kpi-related-projects-title">Solutions</strong>
      <div class="rec-solutions-body">${html}</div>
    </section>`;
  }

  function recProofHtml(summary, bodyHtml) {
    return `<details class="rec-proof"><summary>${escapeHtml(summary)}</summary><div class="rec-proof-body">${bodyHtml}</div></details>`;
  }

  function recStatTile(label, value, context) {
    return `<div class="rec-stat-tile">
      <span class="rec-stat-label">${escapeHtml(label)}</span>
      <span class="rec-stat-value">${value}</span>
      ${context ? `<span class="rec-stat-context">${escapeHtml(context)}</span>` : ""}
    </div>`;
  }

  function recSectionHtml(id, title, hint, bodyHtml) {
    return `<section class="kpi-section kpi-section-static rec-section" id="${escapeHtml(id)}">
      ${kpiSectionStaticHead(title, hint)}
      <div class="kpi-section-body rec-section-body">${bodyHtml}</div>
    </section>`;
  }

  function recStatusKind(statusLabel) {
    const s = String(statusLabel || "").toLowerCase();
    if (s.includes("action") || s.includes("required") || s.includes("negative")) return "negative";
    if (s.includes("on track") || s.includes("verified") || s.includes("positive")) return "positive";
    return "watch";
  }

  function recFillTokens(text, tokens) {
    return String(text || "").replace(/\{\{(\w+)\}\}/g, (_, key) => (
      Object.prototype.hasOwnProperty.call(tokens, key) ? String(tokens[key]) : `{{${key}}}`
    ));
  }

  function recInlineMd(text, tokens) {
    let s = escapeHtml(recFillTokens(text, tokens));
    s = s.replace(/\[([^\]]+)\]\(project:([A-Za-z0-9_-]+)\)/g, (_, label) => label);
    s = s.replace(/\*\*([^*]+)\*\*/g, "$1");
    s = s.replace(/\*([^*]+)\*/g, "$1");
    return s;
  }

  function recSexCrimesChartHtml() {
    return chartPairGridHtml(chartBlock({
      title: "Case Recovery",
      chart: barWithTargetChart(
        [
          { label: "YTD", value: 5 },
          { label: "Pace", value: 10 },
          { label: "Recovery", value: 13 }
        ],
        {
          target: 13,
          lowerIsBetter: false,
          compact: false,
          width: 640,
          height: 220,
          format: "count",
          ariaLabel: "Sex Crimes Defense cases: 5 year to date, 10 at current full-year pace, and 13 under the recovery plan"
        }
      ),
      table: kpiDetailTable(
        ["Stage", "Cases"],
        [
          ["YTD", "5"],
          ["Pace", "10"],
          ["Recovery", "13"]
        ]
      )
    }));
  }

  function recYelpAugustChartHtml() {
    const baseline = 6;
    const goal = 20;
    return chartPairGridHtml(chartBlock({
      title: "Yelp Referral Target",
      chart: barWithTargetChart(
        [
          { label: "Baseline", value: baseline },
          { label: "Aug MTD", value: 0, vsTarget: false, color: "#6a5acd" }
        ],
        {
          target: goal,
          lowerIsBetter: false,
          compact: false,
          width: 640,
          height: 220,
          format: "count",
          targetLabel: String(goal),
          ariaLabel: `Yelp baseline ${baseline} leads per 30 days vs August goal ${goal} channel referrals`
        }
      ),
      table: kpiDetailTable(
        ["Measure", "Leads"],
        [
          ["Baseline last 30", String(baseline)],
          ["Aug MTD", "0"],
          ["Goal", String(goal)]
        ]
      )
    }));
  }

  function recLsaVsDigitalChartHtml() {
    const rows = DATA.casesLeadsSpend || [];
    if (!rows.length) return "";
    const months = costCompareMonths(rows);
    return `${chartPairGridHtml(chartBlock({
      title: "LSA vs Digital Cost Per Call",
      chart: lsaVsDigitalCostTrendChart(rows),
      legend: lsaVsDigitalCostTrendLegend(),
      table: kpiDetailTable(
        ["Period", "LSA $/call", "Digital $/call"],
        months.map(m => [
          escapeHtml(m.partial ? `${m.month}*` : m.month),
          fmtMoney(m.lsaCpl),
          fmtMoney(m.digCpl)
        ])
      )
    }))}${lsaVsDigitalCostTrendNote(rows)}`;
  }

  function recommendationsPageHtml() {
    const r = junPaidChannelRecs();
    if (!r) {
      return `<header class="data-page-head"><div><h2 class="data-page-title">Recommendations</h2></div></header>
        <p class="data-inline-note">Need a complete June LSA + digital month to build recommendations.</p>`;
    }
    const content = window.RECOMMENDATIONS_CONTENT;
    if (!content || !Array.isArray(content.recs) || !content.recs.length) {
      return `<header class="data-page-head"><div><h2 class="data-page-title">Recommendations</h2></div></header>
        <p class="data-inline-note">Missing recommendations content. Edit <code>content/recommendations.md</code> and run <code>npm run build</code>.</p>`;
    }
    const tokens = {
      lsaCpl: fmtMoney(r.lsaCpl),
      digCpl: fmtMoney(r.digCpl),
      digAllIn: fmtMoney(r.digAllIn),
      minDivert: fmtMoney(r.minDivert),
      mgmt: fmtMoney(r.mgmt),
      breakEvenMedia: fmtMoney(r.breakEvenMedia),
      closeMultiple: r.closeMultiple.toFixed(2),
      junLsaSpend: fmtMoney(r.jun.lsaSpend),
      junLeads: String(r.jun.leads),
      junAdsSpend: fmtMoney(r.jun.adsSpend),
      junAdsLeads: String(r.jun.adsLeads)
    };
    const divertRows = r.divertRows.map(row => [
      fmtMoney(row.total),
      fmtMoney(row.toMgmt),
      fmtMoney(row.toMedia),
      `${row.mgmtPct}%`,
      `${row.mediaPct}%`,
      row.allIn != null ? fmtMoney(row.allIn) : "—",
      escapeHtml(row.decision)
    ]);
    const page = content.page || {};
    const jump = (content.jump || []).map(item => {
      const rankHtml = item.rank
        ? `<span class="rec-rank">${escapeHtml(item.rank)}</span> `
        : "";
      return `<a class="rec-jump-link" href="#${escapeHtml(item.anchor)}">${rankHtml}${escapeHtml(item.label)}</a>`;
    }).join("");
    const sections = content.recs.map(rec => {
      const bodyType = rec.bodyType || "";
      if (bodyType === "projects-table") {
        const rows = (rec.projects || []).map(row => [
          recInlineMd(row.project, tokens),
          escapeHtml(recFillTokens(row.priority, tokens)),
          escapeHtml(recFillTokens(row.fee, tokens)),
          escapeHtml(recFillTokens(row.role, tokens)),
          escapeHtml(recFillTokens(row.gate, tokens))
        ]);
        return recSectionHtml(
          rec.id,
          recFillTokens(rec.title, tokens),
          recFillTokens(rec.hint, tokens),
          kpiDetailTable(["Project", "Score / status", "Fee", "Role", "Success gate"], rows)
        );
      }
      if (bodyType === "actions-list") {
        const items = (rec.actions || []).map(item =>
          `<li>${recInlineMd(item, tokens)}</li>`
        ).join("");
        return recSectionHtml(
          rec.id,
          recFillTokens(rec.title, tokens),
          recFillTokens(rec.hint, tokens),
          `<ol class="rec-actions kpi-action-list">${items}</ol>`
        );
      }
      const stats = rec.stats || [];
      const statsHtml = stats.length
        ? `<div class="rec-stat-grid" data-cols="${Math.min(4, Math.max(2, stats.length))}">${stats.map(s =>
            recStatTile(
              recFillTokens(s.label, tokens),
              escapeHtml(recFillTokens(s.value, tokens)),
              recFillTokens(s.context, tokens)
            )
          ).join("")}</div>`
        : "";
      const chartHtml = (rec.chart === "yelp-august" || rec.id === "recommendation-yelp")
        ? recYelpAugustChartHtml()
        : (rec.chart === "cases-recovery" || rec.id === "recommendation-sex-crimes")
        ? recSexCrimesChartHtml()
        : (rec.chart === "lsa-vs-digital" || rec.id === "recommendation-divert" || rec.id === "recommendation-primary")
          ? recLsaVsDigitalChartHtml()
          : "";
      const whyKind = recStatusKind(rec.whyStatus);
      const whyHtml = rec.why
        ? recCallout(whyKind, "Why", rec.whyStatus || "Watch", `<p>${recInlineMd(rec.why, tokens)}</p>`)
        : "";
      const solutionsHtml = rec.solutions
        ? recSolutionsHtml(`<p>${recInlineMd(rec.solutions, tokens)}</p>`)
        : "";
      let proofBody = "";
      if (rec.proofType === "divert-table") {
        proofBody = kpiDetailTable(
          ["Divert from LSA", "→ Consulting", "→ Digital ads", "Consulting %", "Media %", "All-in $/call", "Decision"],
          divertRows
        );
      } else if ((rec.proof || []).length) {
        proofBody = rec.proof.map(line => {
          const filled = recInlineMd(line, tokens);
          const cls = /savings windows|do not double-count/i.test(line)
            ? "data-inline-note"
            : "data-formula-line";
          return `<p class="${cls}">${filled}</p>`;
        }).join("");
      }
      const proofHtml = proofBody
        ? recProofHtml(rec.proofTitle || "Proof", proofBody)
        : "";
      return recSectionHtml(
        rec.id,
        recFillTokens(rec.title, tokens),
        recFillTokens(rec.hint, tokens),
        `${statsHtml}${chartHtml}${whyHtml}${solutionsHtml}${proofHtml}`
      );
    }).join("");
    const alertText = String(page.alert || "").trim();
    const alertHtml = alertText
      ? `<aside class="rec-callout rec-callout-${recStatusKind(page.alertStatus)} rec-page-alert" aria-label="${escapeHtml(page.alertStatus || "Action required")}">
      <span class="rec-callout-status">${escapeHtml(page.alertStatus || "Action required")}</span>
      <span class="rec-callout-label">${escapeHtml(page.alertLabel || "Alert")}</span>
      <div class="rec-callout-body"><p>${recInlineMd(alertText, tokens)}</p></div>
    </aside>`
      : "";
    return `<header class="data-page-head">
      <div>
        <h2 class="data-page-title">${escapeHtml(page.title || "Recommendations")}</h2>
        <p class="data-page-sub">${escapeHtml(page.subtitle || "")}</p>
      </div>
    </header>
    ${alertHtml}
    <nav class="rec-jump" aria-label="Jump to recommendation">${jump}</nav>
    <div class="rec-stack">${sections}</div>`;
  }

  function renderRecommendations(el) {
    if (!el || el.dataset.rendered === RENDER_VER) return;
    el.innerHTML = recommendationsPageHtml();
    el.dataset.rendered = RENDER_VER;
    bindKpiInteractions(el);
    bindDashboardInteractions(el);
    dispatchRendered(el, "recommendations");
  }

  /** @deprecated Dashboards tab removed. content is in renderKpis(). Kept for callers. */
  function renderDashboards(el) {
    if (!el) return;
    el.innerHTML = "";
    delete el.dataset.rendered;
    dispatchRendered(el, "dashboards");
  }

  function dispatchRendered(el, kind) {
    syncDataAsOfStamp();
    window.dispatchEvent(new CustomEvent("kpi-report-rendered", { detail: { root: el, kind } }));
  }

  function renderAll(kpisEl) {
    if (kpisEl) renderKpis(kpisEl);
    window.dispatchEvent(new CustomEvent("kpi-report-ready"));
  }

  function bindKpiInteractions(root) {
    root.querySelectorAll(".kpi-report-pill[data-kpi-period]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.disabled || btn.classList.contains("is-unavailable")) return;
        const period = btn.getAttribute("data-kpi-period");
        if (period) setTilePeriod(period);
      });
    });
    root.querySelectorAll(".kpi-stat-card[data-kpi-focus], .kpi-goal-card[data-kpi-focus]").forEach(btn => {
      btn.addEventListener("click", () => {
        root.querySelectorAll(".kpi-stat-card, .kpi-goal-card").forEach(c => c.classList.remove("kpi-stat-active"));
        btn.classList.add("kpi-stat-active");
      });
    });
  }

  function bindDashboardInteractions(root) {
    root.querySelectorAll(".kpi-expand-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.expand;
        const panel = root.querySelector(`.kpi-expand-panel[data-panel="${key}"]`);
        if (!panel) return;
        const open = panel.hidden;
        panel.hidden = !open;
        btn.textContent = open ? "Hide table" : "Show table";
      });
    });
    root.querySelectorAll("[data-cash-year]").forEach(btn => {
      btn.addEventListener("click", () => {
        const year = btn.getAttribute("data-cash-year");
        if (year) setCashCollectedYear(year);
      });
    });
    root.querySelectorAll("[data-cases-year]").forEach(btn => {
      btn.addEventListener("click", () => {
        const year = btn.getAttribute("data-cases-year");
        if (year) setCasesCreatedYear(year);
      });
    });
    root.querySelectorAll("[data-attorney-quarter]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qId = btn.getAttribute("data-attorney-quarter");
        if (qId) setFlatFeeAttorneyQuarter(qId);
      });
    });
    root.querySelectorAll("[data-collection-tier-year]").forEach(btn => {
      btn.addEventListener("click", () => {
        const yr = btn.getAttribute("data-collection-tier-year");
        if (yr) setCollectionTierYear(yr);
      });
    });
    root.querySelectorAll(".kpi-sortable-table").forEach(table => {
      table.querySelectorAll(".kpi-sort-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const col = btn.getAttribute("data-sort-col");
          const type = btn.getAttribute("data-sort-type") || "num";
          const th = btn.closest("th");
          const tbody = table.querySelector("tbody");
          if (col == null || !th || !tbody) return;
          const prev = th.getAttribute("aria-sort");
          const next = prev === "descending"
            ? "ascending"
            : (prev === "ascending"
              ? "descending"
              : (type === "text" ? "ascending" : "descending"));
          const attr = `data-sort-${col}`;
          const totalRows = Array.from(tbody.querySelectorAll("tr.kpi-table-total"));
          const practicePay = table.classList.contains("ls-practice-pay-table");
          const subsectionBlocks = practicePay
            ? Array.from(tbody.querySelectorAll("tr.ls-practice-pay-section-head")).map(head => {
              const id = head.getAttribute("data-subsection") || "";
              const summary =
                tbody.querySelector(`tr.ls-practice-pay-subsection-summary[data-pay-subsection="${id}"]`)
                || (id === "traffic" ? tbody.querySelector("tr.ls-practice-pay-traffic-summary") : null);
              const subs = id
                ? Array.from(tbody.querySelectorAll(`tr.ls-practice-pay-subrow[data-pay-subsection="${id}"]`))
                : [];
              return { head, summary, subs };
            })
            : [];
          const practiceBucket = table.classList.contains("kpi-practice-bucket-table");
          const dataRows = practicePay
            ? Array.from(
                tbody.querySelectorAll(
                  "tr.ls-channel-practice-row:not(.ls-practice-pay-subrow):not(.ls-practice-pay-subsection-summary):not(.ls-practice-pay-traffic-summary)"
                )
              )
            : Array.from(tbody.querySelectorAll("tr:not(.kpi-table-total)"));
          const sortAttr = practiceBucket ? `data-sort-${col}` : attr;
          const sortCompare = (a, b) => {
            if (type === "practice-priority") {
              const ar = Number(a.getAttribute("data-sort-rank"));
              const br = Number(b.getAttribute("data-sort-rank"));
              const as = Number(a.getAttribute("data-sort-score"));
              const bs = Number(b.getAttribute("data-sort-score"));
              const aRank = Number.isFinite(ar) ? ar : 9999;
              const bRank = Number.isFinite(br) ? br : 9999;
              const aScore = Number.isFinite(as) ? as : -1;
              const bScore = Number.isFinite(bs) ? bs : -1;
              if (next === "ascending") {
                if (aRank !== bRank) return aRank - bRank;
                return bScore - aScore;
              }
              return bScore - aScore;
            }
            const av = a.getAttribute(sortAttr);
            const bv = b.getAttribute(sortAttr);
            if (type === "text") {
              const cmp = String(av || "").localeCompare(String(bv || ""), "en-US", { sensitivity: "base" });
              return next === "ascending" ? cmp : -cmp;
            }
            const aEmpty = av === null || av === "" || !Number.isFinite(Number(av));
            const bEmpty = bv === null || bv === "" || !Number.isFinite(Number(bv));
            if (aEmpty && bEmpty) return 0;
            if (aEmpty) return 1;
            if (bEmpty) return -1;
            const diff = Number(av) - Number(bv);
            return next === "ascending" ? diff : -diff;
          };
          dataRows.sort(sortCompare);
          dataRows.forEach(tr => tbody.appendChild(tr));
          subsectionBlocks.forEach(block => {
            if (block.head) tbody.appendChild(block.head);
            if (block.summary) tbody.appendChild(block.summary);
            block.subs.forEach(tr => tbody.appendChild(tr));
          });
          totalRows.forEach(tr => tbody.appendChild(tr));
          table.querySelectorAll("thead th").forEach(header => {
            const isTarget = header === th;
            header.setAttribute("aria-sort", isTarget ? next : "none");
            const ind = header.querySelector(".kpi-sort-ind");
            if (ind) {
              ind.textContent = isTarget ? (next === "ascending" ? "↑" : "↓") : "↕";
            }
          });
        });
      });
    });
  }

  function focusKpi(kpiId) {
    const id = kpiId && String(kpiId).startsWith("#") ? kpiId : `#${String(kpiId || "").replace(/\D/g, "").padStart(2, "0")}`;
    const root = document.getElementById("kpi-report-kpis");
    if (!root) return false;
    const btn = root.querySelector(`[data-kpi-focus="${id}"]`);
    if (!btn) return false;
    const section = btn.closest("details");
    if (section) section.open = true;
    if (btn.classList.contains("kpi-stat-card") || btn.classList.contains("kpi-goal-card")) btn.click();
    btn.scrollIntoView({ behavior: "smooth", block: "nearest" });
    btn.classList.add("kpi-stat-active");
    setTimeout(() => btn.classList.remove("kpi-stat-active"), 2400);
    return true;
  }

    window.KPI_REPORT = {
    renderKpis,
    renderData,
    renderStaging,
    stagingBlocks: GUIDE_STAGING_BLOCKS,
    renderLeadSource,
    renderImpact,
    renderPredictions,
    renderRecommendations,
    renderDashboards,
    renderAll,
    setTilePeriod,
    setCashCollectedYear,
    setCasesCreatedYear,
    focusKpi,
    getData: () => ({ ...DATA }),
    relatedProjectsForKpi(kpiId) {
      const raw = String(kpiId || "").trim();
      if (!raw) return [];
      const ids = KPI_RELATED_PROJECTS[raw] || KPI_RELATED_PROJECTS[`#${raw.replace(/^#/, "")}`] || [];
      return ids.filter(id => !String(id).startsWith("REC:"));
    },
    kpiLabel(kpiId) {
      const help = getKpiHelp(kpiId);
      if (help && help.title) return String(help.title).replace(/^#\S+\s+/, "").trim();
      return String(kpiId || "");
    },
    /** Parked panels for other dashboard views */
    parked: {
      leadsByCampaignPanelHtml,
      totalReferralNetworkPanelHtml,
      sourceMixPanelHtml
    },
    refresh() {
      document.querySelectorAll("[data-rendered]").forEach(el => {
        delete el.dataset.rendered;
        el.innerHTML = "";
      });
    }
  };
})();
