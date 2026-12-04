# Pav Law Case Data Analysis, Bonus Goals, And Dashboard KPIs Draft

Draft date: 11/23/2026. For review and feedback before adding any new tiles or charts to Gilbert Guide `kpi-report.js`.

Data sources analyzed in memory with aggregates only and zero client identifying records:

- MyCase `case_list_report (15).csv`: 672 total cases opened 04/30/2018 through 11/19/2026, 143 currently open and 529 closed
- MyCase billing snapshots as of 11/19/2026: `Case_balance_summary_11-19-2026(1).csv`, `Accounts_receivable_11-19-2026.csv`, and `Trust_account_summary_11-19-2026.csv`
- Pav Law incentive baseline: [SALES-INCENTIVE-TIERS-RESEARCH.md](../enablement/SALES-INCENTIVE-TIERS-RESEARCH.md)

Compliance lock carried forward: nonlawyer bonuses are predetermined flat dollar amounts only. Never percentage of legal fees, retainers, trust, settlements, or collections.

---

## Updates And Answers To Your Notes: 11/23/2026

All requested updates from your notes in this file are consolidated here at the top for quick review, and the matching sections below have been updated to match.

### 1. Case Growth Rate MoM, QoQ, And 2027 Annual / Quarterly Targets

- Same-period YoY growth from 01/01 through 11/19: 217 cases in 2025 to 291 cases in 2026, equal to +34.1% YoY.
- Projected full-year 2026 opens: 323 cases, combining 270 actual Jan through Oct, 33 projected Nov, and 20 seasonal Dec, up +39.8% YoY over 231 in 2025.
- Steady compound MoM growth rate from 2025 to 2026 run-rate: +2.5% to +2.8% per month. Raw monthly MoM swings with seasonality, averaging +5.8% across Jul 2024 through Oct 2026 with a +1.1% median, and +10.2% across Jan through Oct 2026 with a +22.1% median.
- Implied QoQ growth rate matching 2025 to 2026 pace is +7.7% to +8.7% QoQ. With 3 trial attorneys capped at 7 active trials max, a realistic 2027 growth goal is +15% YoY at +3.6% QoQ, or +20% YoY at +4.7% QoQ.

| 2027 Target Scenario | QoQ Growth Rate | Q1 Target | Q2 Target | Q3 Target | Q4 Target | 2027 Annual Target |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026 Actual / Projected Baseline | N/A | 65 | 86 | 96 | 76 proj | 323 proj |
| $120k/Mo Floor At 26/Mo Base | Flat | 76 | 97 | 76 | 70 | 319 |
| Recommended +15% YoY Goal | +3.6% QoQ | 90 | 115 | 91 | 82 | 378 |
| Stretch +20% YoY Goal | +4.7% QoQ | 94 | 120 | 96 | 85 | 395 |

### 2. Monthly 2027 Case Targets Per Lawyer

Using the recommended +15% YoY seasonal pace and actual Jul through Nov 2026 attorney share of Andrew 38%, Casey 31%, and Jack 31%, rounded up to whole cases per lawyer:

| Month | Seasonal Index | Firm 2027 Goal | Andrew Target | Casey Target | Jack Target |
| --- | ---: | ---: | ---: | ---: | ---: |
| Jan | 1.04x | 32 | 13 | 10 | 10 |
| Feb | 0.86x | 27 | 11 | 9 | 9 |
| Mar | 0.99x | 31 | 12 | 10 | 10 |
| Apr | 1.19x | 37 | 15 | 12 | 12 |
| May | 1.29x | 40 | 16 | 13 | 13 |
| Jun | 1.21x | 38 | 15 | 12 | 12 |
| Jul | 1.07x | 33 | 13 | 11 | 11 |
| Aug | 1.00x | 31 | 12 | 10 | 10 |
| Sep | 0.85x | 27 | 11 | 9 | 9 |
| Oct | 1.01x | 32 | 13 | 10 | 10 |
| Nov | 0.86x | 27 | 11 | 9 | 9 |
| Dec | 0.74x | 23 | 9 | 8 | 8 |
| 2027 Total | 1.00x avg | 378 | 151 | 123 | 123 |

At the $120k/mo baseline floor of 26 cases/month, average monthly share is Andrew 10 cases, Casey 8 cases, and Jack 8 cases.

### 3. Historical Caseload Analysis With 7 Active Trials Max

Historical month-end active caseload and active trial load from Jun 2024 through 11/19/2026:

| Lead Attorney | All-Time Avg Open | All-Time Max Open | 2026 Avg Open | 2026 Avg Active Trials | Peak Active Trials | Current Open / Active Trials | Room To 7-Trial Max |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Andrew Brown | 65.2 | 106 in Jan 2025 | 56.8 | 8.8 | 10 in Mar to Jul, Oct 2026 | 53 open / 6 trials | 1 trial slot left |
| Cassandra Dinaro | 25.7 | 55 in Sep 2026 | 40.8 | 2.3 | 3 in May to Nov 2026 | 43 open / 3 trials | 4 trial slots left |
| Jack Strong | 10.7 | 46 in Nov 2026 | 20.0 | 4.7 | 6 in Sep to Nov 2026 | 46 open / 6 trials | 1 trial slot left |

Key takeaway: Andrew spent 6 months of 2026 at 10 active trials, well past a 7-trial ceiling, which aligns directly with his low Stage hygiene and bulk-sweep backlog. Across 3 lawyers, a 7-trial max gives the firm 21 total active trial slots. Today the firm holds 15 active trials, leaving 6 open trial slots, with 4 of those 6 slots sitting with Casey and only 1 slot each on Andrew and Jack.

### 4. Best Case Types Per Lawyer By Fee-Per-Day Efficiency

Replacing Close Rate with a weighted fee-per-day score equal to Average Flat Fee divided by Median Days To Close shows which practice areas return the most dollars per active day for each attorney. Higher dollars per day means better fee return for the time spent.

| Lead Attorney | Best-Fit Case Types By $/Day | All-Time $/Day | $/30d Active | Avg Flat Fee | Median Days | Routing Takeaway |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| Andrew Brown | PO & Appellate | $91.60 | $2,748 | $5,679 | 62d | Strongest return on high-fee Criminal Defense and PO/Appellate |
| Andrew Brown | Criminal Defense | $58.40 | $1,752 | $5,898 | 101d | Jumps to $82.20/day in 2026 cohort at $6,004 fee and 73d median |
| Andrew Brown | DUI/DWI | $30.40 | $912 | $4,806 | 158d | Lowest efficiency for Andrew; route standard DUIs to Casey |
| Cassandra Dinaro | PO & Appellate | $318.50 | $9,556 | $9,875 | 31d | Fastest firm resolution at 31d median; $155.90/day in 2026 |
| Cassandra Dinaro | DUI/DWI | $47.80 | $1,434 | $5,400 | 113d | Best DUI closer: 45d faster and $594 higher avg fee than Andrew |
| Cassandra Dinaro | Criminal Defense | $40.70 | $1,220 | $4,473 | 110d | Solid mid-tier criminal defense throughput |
| Cassandra Dinaro | Traffic | $21.00 | $629 | $1,781 | 85d | Fast low-effort fill work; no cap needed |
| Jack Strong | Criminal Defense | $52.60 | $1,577 | $5,203 | 99d | Strong early return at $51.20/day in 2026 across first closures |
| Jack Strong | DUI/DWI And Traffic | Ramping | Ramping | $5,125 / $1,978 | First closes pending | Good home for fast Traffic and standard non-trial DUI while near 6 trials |

### 5. Collections And Waiting For Payment Research By Lawyer

Joining `case_list_report (15).csv` with `Accounts_receivable_11-19-2026.csv` and `Case_balance_summary_11-19-2026(1).csv` reveals two very different collection bottlenecks by lawyer:

| Lead Attorney | Open AR Invoices | AR Cases | Invoiced | Paid | Amount Receivable | Median AR Aging | Waiting For Payment Stage Cases | WFP With Open AR | Median Days Since Close |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Andrew Brown | 66 | 62 | $373,050 | $88,700, 23.8% | $284,350 | 631d | 34 | 13 | 506d |
| Jack Strong | 2 | 2 | $10,500 | $1,250, 11.9% | $9,250 | 71d | 0 | 0 | N/A |
| Cassandra Dinaro | 1 | 1 | $4,500 | $1,000, 22.2% | $3,500 | 135d | 55 | 1 | 92d |
| Admin / Unmatched | 9 | 8 | $6,724 | $3,000 | $3,724 | 504d to 584d | 1 unassigned | 0 | 66d |

Key finding: Andrew Brown holds 94.5% of all unpaid Accounts Receivable at $284,350 across 62 cases, with 53 of 66 invoices aged over 365 days and a 631-day median aging. Cassandra Dinaro does not have an unpaid-invoice collection problem: 54 of her 55 cases sitting in `Closed - Waiting for payment` have zero open AR invoices, meaning that stage is being left on paid or unbilled closed files instead of closing cleanly. Jack Strong has only 2 open AR invoices totaling $9,250 at 71 days median aging.

### 6. Practice Area Trends Per Month In 2026

| Month | Criminal Defense | DUI/DWI | Traffic | PO & Appellate | Not Specified | Other | Monthly Takeaway |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Jan 2026 | 10 | 2 | 1 | 0 | 4 | 0 | Slow winter start |
| Feb 2026 | 15 | 1 | 0 | 1 | 1 | 3 | Criminal ramps up |
| Mar 2026 | 14 | 3 | 3 | 0 | 6 | 1 | DUI and Traffic pick up |
| Apr 2026 | 9 | 5 | 4 | 0 | 2 | 2 | Peak DUI month |
| May 2026 | 19 | 1 | 6 | 1 | 2 | 0 | Spring Criminal and Traffic surge |
| Jun 2026 | 25 | 4 | 2 | 2 | 2 | 0 | Peak Criminal Defense and DUI |
| Jul 2026 | 27 | 1 | 7 | 2 | 8 | 0 | Highest total month of 2026 |
| Aug 2026 | 17 | 0 | 1 | 3 | 5 | 0 | DUI drops off; PO/Appellate rises |
| Sep 2026 | 16 | 0 | 0 | 1 | 7 | 1 | Steady Criminal; 7 untagged |
| Oct 2026 | 16 | 0 | 2 | 1 | 3 | 1 | Steady Criminal; zero DUI |
| Nov thru 11/19 | 6 | 2 | 9 | 0 | 3 | 1 | Traffic surge; DUI returns |

### 7. Approved Dashboard KPIs From Your Marks

Approved to add when ready for `kpi-report.js`:
- Opened Cases YTD on Monthly KPIs Main Page: 291 opened YTD, +26% vs 2025; table below with Closed 235, Median Days To Close 108d, and Close / Open Ratio 80.8%.
- Waiting For Payment Queue on Collections / Data: broken down by lawyer, dollar amount receivable, and days aging / days since close.
- Median Days To Close By Practice Area on Data Table: Civil PO 40d, Traffic 70d, Criminal Defense 102d, DUI/DWI 134d.

Removed per your `x` marks: Contracted Flat Fees MTD, Monthly Case Goal And Type Mix, Opened Vs Closed Monthly Velocity, Dark Open Files Count, and Active Caseload Aging Over 180 Days.

Removed per your notes: Traffic monthly cap dropped because Traffic files are easy and fast to close; Avg Flat Fee and Missing Stage columns removed from Monthly Breakdown and replaced with per-lawyer monthly fees; Dark Files, All 4 Hygiene, and Over 180d columns removed from Lead Attorney Caseload; Goal Targets rewritten clearly below without tables, Payout Method, or Why It Matters.

---

## Executive Findings From 672 MyCase Matters

1. Case volume is growing fast, while average flat fee compressed by $791 per case in 2026.

   Opened cases grew from 144 in 2024 to 231 in 2025 and 291 in 2026 through 11/19/2026, up +34.1% YoY on the same YTD window and pacing 323 full-year opens at +2.5% to +2.8% steady MoM compound growth. Over that same stretch, average flat fee fell from $5,880 in 2024 and $5,496 in 2025 down to $4,705 in 2026.
2. Traffic volume explains almost the entire fee drop, and Traffic files close quickly with low effort.

   Traffic cases jumped from 7 in all prior years combined to 35 opened in 2026 at an average flat fee of $1,845, median of $1,500, and median close time of 70 days. No cap is needed on Traffic volume because those cases require low attorney effort.
3. Monthly revenue target is $120,000 contracted, equal to 26 priced cases per month at 2026 blended pricing.

   In 2026, June at $170,300 and July at $183,500 cleared $120,000 contracted, while August at $112,500 and October at $113,800 finished just under. See Section 1 at the top for 2027 QoQ growth goals.
4. Active caseload is balanced evenly across the three trial attorneys, with distinct fee and trial-load profiles.

   Active open matters stand at 143 total: Andrew Brown holds 53, Jack Strong holds 46, Cassandra Dinaro holds 43, and 1 is unassigned. Andrew carries the highest 2026 average flat fee at $5,713, Cassandra leads firm Stage hygiene at 88.4%, and Jack leads active calendar and task coverage at 91.3%.
5. Only 44.1% of active open cases pass all four MyCase data hygiene checks.

   Out of 143 open files, 63 are missing `Case Stage`, 23 are dark files with neither a `Your Next Event` nor a `Your Next Task`, 20 are missing `Practice Area`, 17 are missing `Case Number`, and 8 open Flat cases are missing a `Flat Fee` dollar value. Another 23 closed cases still have a `Your Next Event` attached, and 90 total matters sit in `Closed - Waiting for payment`.

---

## Year-Over-Year And 2026 Monthly Case Velocity

| Year | Cases Opened | Cases Closed | Flat-Fee Cases With Amount | Contracted Flat Fees | Avg Flat Fee | Median Flat Fee |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2024 | 144 | 65 | 95 | $558,600 | $5,880 | $5,000 |
| 2025 | 231 | 229 | 201 | $1,104,700 | $5,496 | $5,000 |
| 2026 YTD through 11/19/2026 | 291 | 235 | 251 | $1,180,950 | $4,705 | $4,500 |

### 2026 Case Close Rate Per Attorney

| Lead Attorney | 2026 Opened | 2026 Closed | Active Open | 2026 Clearance Rate |
| --- | ---: | ---: | ---: | ---: |
| Andrew Brown | 136 | 137 | 53 | 72.1% |
| Cassandra Dinaro | 100 | 72 | 43 | 62.6% |
| Jack Strong | 51 | 10 | 46 | 17.9% |
| Admin Operations | 0 | 13 | 0 | 100.0% |
| Unassigned | 4 | 3 | 1 | 75.0% |
| Firm Total | 291 | 235 | 143 | 62.2% |

2026 Clearance Rate divides 2026 closed cases by 2026 closed plus active open cases. Jack ramped volume starting in July 2026, so most of his open caseload has not reached the 102-day median close cycle yet.

### 2026 Monthly Breakdown With Per-Lawyer Fees

| Month | Opened | Closed | Andrew Opens | Andrew Fees | Casey Opens | Casey Fees | Jack Opens | Jack Fees | Total Contracted Fees |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Nov 2026 through 11/19 | 21 | 42 | 3 | $31,400 | 6 | $8,500 | 12 | $39,500 | $79,400 |
| Oct 2026 | 23 | 4 | 11 | $76,500 | 0 | $0 | 11 | $28,300 | $113,800 |
| Sep 2026 | 25 | 16 | 10 | $50,000 | 11 | $33,500 | 4 | $8,500 | $92,000 |
| Aug 2026 | 26 | 15 | 11 | $48,000 | 9 | $39,500 | 5 | $23,000 | $112,500 |
| Jul 2026 | 45 | 37 | 18 | $84,000 | 15 | $44,000 | 12 | $55,500 | $183,500 |
| Jun 2026 | 35 | 19 | 13 | $86,000 | 18 | $65,500 | 4 | $18,800 | $170,300 |
| May 2026 | 29 | 24 | 10 | $42,500 | 16 | $50,000 | 2 | $9,500 | $104,000 |
| Apr 2026 | 22 | 35 | 11 | $52,000 | 10 | $45,000 | 0 | $0 | $97,000 |
| Mar 2026 | 27 | 6 | 21 | $75,000 | 6 | $21,250 | 0 | $0 | $96,250 |
| Feb 2026 | 21 | 27 | 16 | $59,500 | 5 | $10,500 | 0 | $0 | $70,000 |
| Jan 2026 | 17 | 10 | 12 | $40,700 | 4 | $17,000 | 1 | $4,500 | $62,200 |

Note on stage drift: in October and November 2026, 37 of 44 newly opened cases, or 84.1%, have `Case Stage` left as `Not Specified`. Unassigned matters account for small differences between lawyer fee sums and total monthly contracted fees.

---

## Practice Area And Fee Band Mix

| Practice Area | All-Time Cases | 2026 Opened | Open Now | All-Time Avg Flat Fee | 2026 Avg Flat Fee | Median Days To Close |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Criminal Defense | 431 | 174 | 84 | $5,660 | $5,215 | 102 |
| Not Specified | 98 | 43 | 20 | $4,648 | $5,019 | 56 |
| DUI/DWI | 52 | 19 | 8 | $5,081 | $5,083 | 134 |
| Traffic | 42 | 35 | 21 | $1,835 | $1,845 | 70 |
| Civil | 23 | 4 | 2 | $4,321 | $0 | 62 |
| Appellate Criminal | 6 | 5 | 3 | $8,917 | $5,700 | 26 |
| Civil Protection Order | 6 | 6 | 2 | $4,625 | $4,625 | 40 |
| All Other Areas | 14 | 5 | 3 | $3,583 | $1,333 | 111 |

### Case Value Efficiency And Duration Per Lawyer And Case Type

Weighted value scores each case type by Average Flat Fee divided by Median Days To Close, shown as dollars per active day and dollars per 30-day month.

All-time breakdown through 11/19/2026 from `case_list_report (15).csv`:

| Lead Attorney | Case Type | Total | Closed | Open | Median Days | Avg Days | Avg Flat Fee | $/Day Value | $/30d Active |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Andrew Brown | PO & Appellate | 7 | 3 | 4 | 62d | 58d | $5,679 | $91.60 | $2,748 |
| Andrew Brown | Criminal Defense | 312 | 274 | 38 | 101d | 132d | $5,898 | $58.40 | $1,752 |
| Andrew Brown | Other | 29 | 27 | 2 | 83d | 117d | $3,778 | $45.50 | $1,365 |
| Andrew Brown | Traffic | 6 | 6 | 0 | 58d | 96d | $1,833 | $31.90 | $957 |
| Andrew Brown | DUI/DWI | 33 | 33 | 0 | 158d | 157d | $4,806 | $30.40 | $912 |
| Andrew Brown | Not Specified | 75 | 66 | 9 | 45d | 85d | $4,667 | $103.70 | $3,111 |
| Cassandra Dinaro | PO & Appellate | 4 | 3 | 1 | 31d | 28d | $9,875 | $318.50 | $9,556 |
| Cassandra Dinaro | DUI/DWI | 15 | 11 | 4 | 113d | 145d | $5,400 | $47.80 | $1,434 |
| Cassandra Dinaro | Criminal Defense | 61 | 41 | 20 | 110d | 105d | $4,473 | $40.70 | $1,220 |
| Cassandra Dinaro | Other | 5 | 3 | 2 | 157d | 174d | $5,750 | $36.60 | $1,099 |
| Cassandra Dinaro | Traffic | 25 | 15 | 10 | 85d | 94d | $1,781 | $21.00 | $629 |
| Cassandra Dinaro | Not Specified | 7 | 1 | 6 | 214d | 214d | $4,667 | $21.80 | $654 |
| Jack Strong | Criminal Defense | 34 | 9 | 25 | 99d | 147d | $5,203 | $52.60 | $1,577 |
| Jack Strong | Not Specified | 6 | 1 | 5 | 119d | 119d | $4,625 | $38.90 | $1,166 |
| Jack Strong | DUI/DWI | 4 | 0 | 4 | N/A | N/A | $5,125 | Pending | Pending |
| Jack Strong | Traffic | 11 | 0 | 11 | N/A | N/A | $1,978 | Pending | Pending |
| Jack Strong | Other | 1 | 0 | 1 | N/A | N/A | N/A | Pending | Pending |

2026 cohort opened in 2026 through 11/19/2026:

| Lead Attorney | Case Type | 2026 Opened | Closed | Open | Median Days | Avg Days | 2026 Avg Fee | $/Day Value | $/30d Active |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Andrew Brown | PO & Appellate | 7 | 3 | 4 | 62d | 58d | $5,679 | $91.60 | $2,748 |
| Andrew Brown | Criminal Defense | 91 | 55 | 36 | 73d | 93d | $6,004 | $82.20 | $2,467 |
| Andrew Brown | Other | 6 | 4 | 2 | 68d | 81d | $1,250 | $18.40 | $551 |
| Andrew Brown | DUI/DWI | 2 | 2 | 0 | 112d | 112d | $1,000 | $8.90 | $267 |
| Andrew Brown | Not Specified | 30 | 21 | 9 | 37d | 54d | $5,158 | $139.40 | $4,182 |
| Cassandra Dinaro | PO & Appellate | 3 | 3 | 0 | 31d | 28d | $4,833 | $155.90 | $4,677 |
| Cassandra Dinaro | DUI/DWI | 14 | 10 | 4 | 112d | 133d | $5,393 | $48.20 | $1,445 |
| Cassandra Dinaro | Criminal Defense | 51 | 33 | 18 | 98d | 91d | $4,000 | $40.80 | $1,224 |
| Cassandra Dinaro | Traffic | 24 | 14 | 10 | 77d | 75d | $1,793 | $23.30 | $699 |
| Cassandra Dinaro | Not Specified | 6 | 0 | 6 | N/A | N/A | $4,667 | Pending | Pending |
| Cassandra Dinaro | Other | 2 | 0 | 2 | N/A | N/A | $1,500 | Pending | Pending |
| Jack Strong | Criminal Defense | 30 | 8 | 22 | 95d | 92d | $4,868 | $51.20 | $1,537 |
| Jack Strong | Not Specified | 6 | 1 | 5 | 119d | 119d | $4,625 | $38.90 | $1,166 |
| Jack Strong | DUI/DWI | 3 | 0 | 3 | N/A | N/A | $5,000 | Pending | Pending |
| Jack Strong | Traffic | 11 | 0 | 11 | N/A | N/A | $1,978 | Pending | Pending |
| Jack Strong | Other | 1 | 0 | 1 | N/A | N/A | N/A | Pending | Pending |

### 2026 Flat Fee Bands With Time To Close And Efficiency

Lower-fee cases such as Traffic resolve in half the time with minimal attorney effort, so low flat fees still work well when turnaround stays fast.

| Fee Band | 2026 Cases | Share Of Cases | Contracted Dollars | Share Of Dollars | Median Days To Close | Avg Days To Close | $/Day Efficiency |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Under $2,000 | 48 | 19.1% | $58,050 | 4.9% | 56d | 84d | $21.80 |
| $2,000 to $3,999 | 35 | 13.9% | $90,400 | 7.7% | 83d | 112d | $31.10 |
| $4,000 to $5,999 | 114 | 45.4% | $556,000 | 47.1% | 101d | 121d | $48.30 |
| $6,000 to $9,999 | 42 | 16.7% | $304,500 | 25.8% | 120d | 144d | $60.40 |
| $10,000 and above | 12 | 4.8% | $172,000 | 14.6% | 221d | 233d | $64.90 |

Time to close uses all-time closed files in each band so long-running open 2026 cases do not skew duration short. The $4,000+ fee bands make up 66.9% of 2026 cases and generate 87.5% of contracted flat-fee dollars, while under-$2,000 cases turn over in 56 median days with low effort.

---

## Lead Attorney Caseload And Pricing

| Lead Attorney | Open Now | 2026 Opened | 2026 Closed | 2026 Avg Flat Fee | Median Close Days | Stage Filled Pct |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Andrew Brown | 53 | 136 | 137 | $5,713 | 101 | 37.7% |
| Cassandra Dinaro | 43 | 100 | 72 | $3,679 | 108 | 88.4% |
| Jack Strong | 46 | 51 | 10 | $4,264 | 102 | 45.7% |
| Unassigned | 1 | 4 | 3 | $4,333 | 26 | 100.0% |
| All Active Open | 143 | 291 | 235 | $4,705 | 102 | 55.9% |

Active caseload age distribution across all 143 open matters as of 11/23/2026:

- 0 to 60 days: 41 cases, 28.7%
- 61 to 120 days: 40 cases, 28.0%
- 121 to 180 days: 29 cases, 20.3%
- 181 to 365 days: 25 cases, 17.5%
- Over 365 days: 8 cases, 5.6%

---

## Billing And Collections Tie-In From 11/19/2026 Exports

- `Closed - Waiting for payment` stage holds 90 total matters: 87 closed and 3 still marked open. See Section 5 at the top for the full per-lawyer breakdown showing $284,350 AR on Andrew Brown at 631d median aging versus 54 zero-AR stage tags on Cassandra Dinaro.
- `Accounts_receivable_11-19-2026.csv` shows $394,774.00 total invoiced across 76 active AR invoices, $93,950.00 paid, and $300,824.00 receivable.
- `Case_balance_summary_11-19-2026(1).csv` shows $715,358.50 in total case balances across 128 accounts alongside $571,395.00 in Client Trust balances across 118 accounts.
- `Trust_account_summary_11-19-2026.csv` shows $1,862,446.74 across 406 positive trust entries.

Closing completed matters within 7 days instead of periodic multi-month sweeps speeds up earned trust-to-operating transfers and keeps past-due queues visible before balances age past 90 days.

---

## Seasonal Trend Analysis, Trial-Weighted Attorney Capacity, And 2027 Forecast

Trial-flagged matters take more than twice as long to resolve as non-trial files, so raw open case count alone hides attorney overload. Across 672 MyCase matters in `case_list_report (15).csv`:

| Matter Group | Closed Count | Median Days To Close | Avg Days To Close | P75 Days | Avg Flat Fee |
| --- | ---: | ---: | ---: | ---: | ---: |
| Trial-Flagged: Set For Trial, In Trial, Trial Track, Pre-Trial | 40 | 196d | 261d | 280d | $6,314 |
| Non-Trial Criminal, DUI, And PO | 489 | 92d | 118d | 155d | $5,049 |
| Traffic | 21 | 70d | 95d | 124d | $1,835 |
| High-Fee $8,000 And Above | 55 | 183d | 192d | 280d | $11,136 |
| High-Fee $10,000 And Above | 29 | 221d | 233d | 322d | $13,207 |

Today 36 of 143 active open cases, or 25.2%, carry a trial or pre-trial track flag. Weighting active files by real workload time produces a clear capacity score per attorney: Active Trial = 2.5 units, Pre-Trial Track = 1.5 units, Standard Defense = 1.0 unit, and Traffic = 0.4 units. Target comfortable ceiling is 55 weighted units, with 65 weighted units as the hard ceiling.

| Lead Attorney | Raw Open Now | Active Trials 2.5x | Pre-Trial 1.5x | Standard 1.0x | Traffic 0.4x | Weighted Units | Capacity Read |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Andrew Brown | 53 | 6 | 9 | 38 | 0 | 66.5 | Over 65 max; cap at 38 to 42 raw cases while carrying 6+ trials |
| Jack Strong | 46 | 6 | 5 | 27 | 8 | 52.7 | Near 55 target ceiling; cap at 44 to 48 raw cases while carrying 6 trials |
| Cassandra Dinaro | 43 | 3 | 7 | 25 | 8 | 46.2 | Healthy headroom inside 55 target; can hold 45 to 50 raw cases at current mix |

Recommended raw open case cap per attorney with 7 active trials as the hard max:

- 0 to 2 active trials: 48 to 55 raw open cases
- 3 to 5 active trials: 42 to 48 raw open cases
- 6 to 7 active trials max: 36 to 44 raw open cases, and pause additional trial-track intake until an active trial resolves

### Monthly Seasonality And 2027 Intake Forecast

Using full-MyCase history from June 2024 through 11/19/2026, intake peaks in spring and early summer from April through July at 1.07x to 1.29x average, then slows in late fall and winter from November through February at 0.74x to 0.86x average. Non-trial cases run roughly 3 months and trial cases run 6.5+ months, so spring intake surges create a lagged active-caseload peak 3 to 4 months later in August through October. In 2026, firm concurrent active open files rose from 88 in February to 160 in October before November close sweeps brought the count to 143. See Section 2 at the top for the full per-lawyer monthly breakdown.

| Month | 2025 Opens | 2026 Opens | Seasonal Index | 2027 Floor At 26/Mo | 2027 Goal At +15% YoY | Andrew Share | Casey Share | Jack Share |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Jan | 28 | 17 | 1.04x | 28 | 32 | 13 | 10 | 10 |
| Feb | 18 | 21 | 0.86x | 23 | 27 | 11 | 9 | 9 |
| Mar | 19 | 27 | 0.99x | 26 | 31 | 12 | 10 | 10 |
| Apr | 30 | 22 | 1.19x | 31 | 37 | 15 | 12 | 12 |
| May | 29 | 29 | 1.29x | 34 | 40 | 16 | 13 | 13 |
| Jun | 20 | 35 | 1.21x | 32 | 38 | 15 | 12 | 12 |
| Jul | 17 | 45 | 1.07x | 28 | 33 | 13 | 11 | 11 |
| Aug | 18 | 26 | 1.00x | 26 | 31 | 12 | 10 | 10 |
| Sep | 13 | 25 | 0.85x | 23 | 27 | 11 | 9 | 9 |
| Oct | 19 | 23 | 1.01x | 27 | 32 | 13 | 10 | 10 |
| Nov | 8 | 21 thru 11/19 | 0.86x | 23 | 27 | 11 | 9 | 9 |
| Dec | 12 | TBD | 0.74x | 20 | 23 | 9 | 8 | 8 |

---

## Draft Goal Targets By Role

### 1. Intake And Sales Closer: Romina

- Signed-client volume: hit monthly signed-case targets aligned to the firm monthly goal of 26 cases floor and 2027 seasonal growth targets. Traffic cases count normally with no cap.
- MyCase intake entry: enter Practice Area, Fee Structure, Flat Fee, Lead Attorney, Lead Source, and initial Case Stage on 100% of newly signed cases within 24 hours.
- Phone answer rate: meet individual answer rate target and help lift collective firm answer rate from 63% to 90% or higher.
- Collections follow-through: work past-due payment plans on active AR invoices and verify posted cash in QuickBooks.

### 2. Associate Attorneys: Cassandra Dinaro And Jack Strong

- Open file health: maintain at least 90% completion across Case Stage, Practice Area, Next Event or Task, and Flat Fee on active open files.
- Real-time closure: close resolved matters within 7 days of disposition, clear leftover Next Events, and update `Closed - Waiting for payment` only when an actual unpaid balance remains.
- Trial caseload ceiling: cap active trials at 7 maximum per attorney. Route new trial-track files to the attorney with open trial slots and route fast Traffic and standard non-trial files where turnaround stays strong.
- Consult closes and phone coverage: meet monthly answered-call and signed-case targets set for each attorney seat.
- Client reviews: generate verified 5-star Google reviews tied to closed matters or naming the attorney.

### 3. Operations, Paralegal, And Support Staff

- Firm-wide MyCase hygiene: lift firm open-file completion from 44.1% to 90% or higher, clear missing Flat Fees on open Flat files, and clear stale Next Events on closed files.
- Pre-closing billing audit: verify trust-to-operating transfer eligibility and confirm whether an invoice is truly owed before any file moves to `Closed - Waiting for payment`.

---

## Approved And Pending Dashboard KPIs For Gilbert Guide

### Approved To Add When Ready

- Opened Cases YTD on Monthly KPIs Main Page: 291 opened YTD, +26% vs 2025. Table below shows Closed 235, Median Days To Close 108d, and Close / Open Ratio 80.8%.
- Waiting For Payment Queue on Collections / Data: broken down by lawyer, dollar amount receivable, and duration aging or days since close.
- Median Days To Close By Practice Area on Data Table: Civil PO 40d, Traffic 70d, Criminal Defense 102d, DUI/DWI 134d.

### Pending Decision

- Active Caseload And Trial Cap By Attorney on Team Goals / Ops: track raw open count alongside active trial count against the 7-trial maximum per lawyer.
- MyCase Open File Health Score on Team Goals / Hygiene Gate: track firm-wide open-file completion toward 90%+.

### Removed Per Feedback

- Contracted Flat Fees MTD
- Monthly Case Goal And Type Mix
- Opened Vs Closed Monthly Velocity
- Dark Open Files Count
- Active Caseload Aging Over 180 Days
