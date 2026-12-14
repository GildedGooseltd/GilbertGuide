# Paid media · files on disk / still need

Simple name list for LSA + Search staging. Aggregates only. Do not file Contact, Call details caller rows, or LSA inbox Customer names into the repo.

Last Downloads scan: 12/13/2026 night. Guide RENDER_VER `20261214-publish` · dash as-of 12/14/2026.

## 12/13/2026 Night Pull

| Source | Newest on disk | Wired | Note |
|---|---|---|---|
| Trust Credits | ledger_account_activity_report (34).csv | Dec* $69,855 through 12/13 · YTD $1,086,074 | New $23,500 · Collections $46,355 on Contact_12-13 join |
| LSA inbox | leads-inbox (39).csv | Dec 31 received · 12 charged | Was 12 / 4 on (38) |
| Search phones | Call details (42).csv | Dec 6 HS phones through 12/13 | 2 Received · 4 Missed |
| Lead Calls | stack above + Yelp 3 | 40 | #01 tile |
| Contact | Contact_12-13-2026 (1).csv | Dec 10 · Nov 22 | Same counts as earlier 12-13 export |
| Search + LSA billing | account_activities_202612.csv | Unchanged through 12/07 | Spend tiles still 12/07 billing |

Held: Trust_account_summary after 12/11, HubSpot December forms, Yelp analytics past 12/2, account_activities billing through 12/13.

## 12/13/2026 PM Recheck

| Source | Newest on disk | Wired | Note |
|---|---|---|---|
| Contact | Contact_12-13-2026.csv | Dec* 10 · Nov 22 full month | Nov was still 20 on casesMoM from older export. Aligned to 12-13 file |
| Revenue | ledger (33) | Unchanged through 12/11 | New $22,500 · Collections $43,355 |
| LSA / Search / billing | (38), (41), account_activities_202612 | Unchanged | No newer pulls |

No new files since 12/13 AM refresh.

## 12/13/2026 Refresh

| Source | Newest on disk | Wired | Note |
|---|---|---|---|
| New cases | Contact_12-13-2026.csv | Dec* 10 Client creates | Was 3 on Contact_12-05. Created date uses ISO in this export |
| Revenue mix | ledger (33) + Contact_12-13 | New $22,500 · Collections $43,355 | MTD Credits still $65,855 through 12/11. Pace day 13 |
| LSA inbox | leads-inbox (38).csv | Unchanged 12 / 4 charged | Lead Calls 19 |
| Trust Credits | ledger (33) | Unchanged through 12/11 | No ledger (34) in DL |
| Trust snapshot | Trust_account_summary_12-11-2026.csv | Unchanged | No 12/13 trust summary in DL |
| Search + LSA billing | account_activities_202612.csv | Unchanged | Through 12/07 |
| Search phones | Call details (41).csv | Unchanged | No (42) in DL |

Held until newer pulls: ledger after 12/11, Trust_account_summary after 12/11, Call details and account_activities through 12/13, HubSpot December forms, Yelp analytics past Dec 2.

## 12/11/2026 Refresh · PM ledger

| Source | Newest on disk | Wired | Note |
|---|---|---|---|
| Trust Credits | ledger_account_activity_report (33).csv | Dec* $65,855 through 12/11 · 2026 YTD $1,082,074 | W1 $32,525 · W2 $33,330 on Revenue tile. New vs collections split scaled from (32) until Contact after 12/05 |
| Trust snapshot | Trust_account_summary_12-11-2026.csv | Open balance $1,947,152 · 418 clients with balance | Replaces 12/05 snapshot on trust pack |
| LSA inbox | leads-inbox (38).csv | Dec* 12 received, 4 charged through 12/08 | Lead Calls stack 19 |
| Search + LSA billing | account_activities_202612.csv | Unchanged Search $2,417.58, LSA $856.42 | Through 12/07 billing pull |
| Search phones | Call details (41).csv | Unchanged Dec 4 HS phones | No (42) in DL |
| New cases | Contact_12-05-2026 (1).csv | Still 3 Dec creates on tile | No Contact export after 12/05 in DL |

Held until newer pulls: Contact after 12/05 for New Cases and revenue new vs collections re-tag. Call details and account_activities through 12/11. HubSpot December forms. Yelp Ad Analytics past Dec 2.

## 12/07/2026 Refresh

| Source | Newest on disk | Wired | Note |
|---|---|---|---|
| Search + LSA billing | account_activities_202612.csv | Dec* MTD Search $2,417.58, LSA $856.42 | Through 12/07 billing pull in kpi-report Dec* channelMonths and casesLeadsSpend |
| Search phones | Call details (41).csv | Dec 4 Ad calls, 1 Received, 3 Missed | Nov calendar unchanged at 22 HS phones |
| LSA inbox | leads-inbox (37).csv | Dec 7 received, 3 charged | Nov 93 / 38 charged unchanged |
| Campaign | Campaign report (70).csv | Not wired to tiles | All time only |

Held until newer pulls: Contact and ledger after 12/05, HubSpot December forms, Yelp analytics past Dec 2, Dec calendar Campaign Impr, Trust summary after 12/05.

## 12/03/2026 Refresh

| Source | Newest on disk | Wired | Note |
|---|---|---|---|
| Ledger Credits | ledger_account_activity_report (31).csv | Nov $92,343, W4 $12,500, 2026 YTD $1,031,719 | Through 11/30, last credit 11/30, up $6,750 W4 from ledger (30) |
| Trust snapshot | Trust_account_summary_12-03-2026.csv | Open 409, balance $1,891,972 | Through 12/03 |
| New cases | Contact_12-03-2026.csv | Nov 20 Client creates | Through Created date in November |
| LSA Inbox | leads-inbox (35).csv | Nov 93 leads, 38 Charged, 54 Not charged, 1 Credited | Nov calendar month. Lead Calls stack 155 with Search 22, Forms 32, Yelp 2, FindLaw 6 |
| Search phones | Call details (38).csv | Nov 22 Ad calls, 10 Received, 12 Missed | Nov calendar. NTGUILT 11, Military 10, Protection Order 1. Replaces Call details (37) count 20 |
| GA4 YTD pull | Engagement_overview (6), Landing_page (10), Traffic_acquisition (10), User attributes (4), Events (10) | CTR tile Website Oct/Nov + website baseline | `gaWebsiteFunnel` Oct/Nov from Engagement (6) weekly views and month-end 30-day users, hack week 0013 excluded. US scrub stack in [website-data.html](website-data.html) and [WEBSITE-DATA-BASELINE.md](WEBSITE-DATA-BASELINE.md). Sales Funnel still needs calendar-month US channel exports per SITE-TRAFFIC-DATA-DRAFT |

Held from 11/27: account_activities_202611 (2) Search $10,242.72 and LSA $9,381.23, Campaign (67) Impr 12,759, HubSpot Forms 32. Campaign report (68) on disk 12/03 is All-time only, not Nov 1–30 calendar. Yelp Nov 3–30 spend $4,723.98 wired 12/03 from Yelp Ad Analytics CSV, FindLaw 6, Auto and #28 from Contact_11-19, case_list_report (15).

## Still Need

1. Contact, ledger, and Trust_account_summary newer than 12/05 for Dec cases, cash pace, and trust balance tiles
2. HubSpot form-submit exports for December
3. Calendar Nov 1 through Nov 30 Campaign report to confirm November Impr and CTR after month close
4. FindLaw INSIGHT export past 11/19
5. Newer Justia Profile Stats past 09/18
6. Newer Client Referrals QR scan counts once cards are handed out
7. GA4 monthly sessions by channel, United States floor, hack and spam scrubbed, through 11/30/2026 for Sales Funnel website leg. CTR Website row uses unscrubbed Engagement (6) monthly views and users until those US channel month files land.
8. case_list_report (16) and Leads_referral_12-03-2026 when Data fee and Lead Source follow-up is in scope

November Search phones and Lead Calls stack use Call details (38). Search spend and Campaign Impr still held from 11/27 until a November calendar Campaign export and fresher account_activities_202611 land. Yelp Nov 3 through 30 spend is wired from the 12/03 Yelp Ad Analytics CSV.

## Older history

11/23 refresh, 11/19 full refresh, and earlier pulls stay as archive. Prefer the 11/27 table above for the live still-need list.
