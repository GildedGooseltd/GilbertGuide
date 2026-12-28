# Guide data refresh · standard process

Kate lock 10/08/2026. Any new export that maps to any Guide graph, tile, or table gets audited and refreshed. Not Lead Source only. Aggregates only. No person fields in the repo.

Kate lock 12/06/2026: always patch from the newest export on disk for that source. Scan `~/Downloads` by mtime, open the twin, confirm the in-file window, then update every DATA pack and tile that reads that aggregate. When two packs disagree, prefer the pack whose `asOf` matches the newest opened file. Example: FindLaw Avg Collected on Net Lead Share follows `leadSourceConfirmed.findlaw` on Contact_12-05 before older `channelMonthlyTrust` month slots.

Rule: [`.cursor/rules/guide-data-refresh-audit.mdc`](../../../.cursor/rules/guide-data-refresh-audit.mdc)

---

## Same-turn checklist

0. From `project-picker`, run `npm run verify:guide` after any `kpi-report.js` edit and before publish. Fix syntax and cache-bust mismatches first.
1. List newest matching files in `~/Downloads` by mtime. Open twins. Confirm in-file date range.
2. For each file: File · Window · Guide surfaces · DATA fields · Already wired? · Action.
3. Patch every surface that shares that aggregate. Update `tileAsOf` / source notes. Bump `RENDER_VER` + `kpi-report.js?v=` in `index.html` and `metrics.html`.
4. Update sibling docs when the same numbers are stated there.
5. Gaps only in chat + [`PAID-MEDIA-STILL-NEED.md`](PAID-MEDIA-STILL-NEED.md). Never on Guide KPIs/Data.

---

## Source → Guide matrix

| Source family | Newest name pattern | Primary Guide surfaces |
|---|---|---|
| Contact | `Contact_MM-DD-YYYY.csv` | New cases tile · practice mix · cases MoM · Lead Source tags · Confirmed when tagged · casesLeadsSpend.cases |
| Ledger Credits | `ledger_account_activity_report*.csv` | Revenue · cash pace · Trust Credits charts · cashCollected2026Ytd |
| Trust summary | `Trust_account_summary_*.csv` | Trust snapshot · Lead Source Trust $ · trust Clients signal |
| Case balance | `Case_balance_summary_*.csv` | Fee / Clients w/$ · Yelp and LSA fee packs · avg case value inputs |
| Call details | `Call details (N).csv` | Search phones = Search leads · Search $/phone denominator · Answer Rate Search · Sales Funnel Search · digital click→call · Click → call monitor · phoneByMonth · channelMonths.search · clickCallByCampaign phones |
| LSA inbox | `leads-inbox (N).csv` | LSA leads · charge rate · Answer Rate LSA · Sales Funnel LSA · lsaEfficiency · channelMonths.lsa · Lead Cost LSA uses charged when on file |
| LSA activities | `account_activities_YYYYMM*.csv` | LSA Home Services media · casesLeadsSpend.lsaSpend · Lead Cost LSA numerator only · never Search $/phone |
| Search activities | `account_activities_YYYYMM*.csv` HS Search lines | Search $/phone numerator · funnelAds.searchSpendLock · channelMonths.searchSpend · same window as Call details |
| Search / Billing | Campaign calendar report · Billing activity | CTR · impressions · funnelAds clicks/Impr · not All-time for Search $/phone |
| Search keyword / Ad / AG | keyword · Ad · Ad group reports | Editor packs · quality diagnosis · not always tile numbers |
| HubSpot forms | form-submit exports | HubSpot tile · funnel forms · channelMonths.hubspot · not CRM Contacts export |
| Yelp ads / inbox | `Yelp Ad Analytics*.csv` · screenshots | yelpBaseline · Reviews · Lead Cost Yelp · directory Yelp card · [CHANNEL-ACQUIRED-COST-SNAPSHOT.csv](CHANNEL-ACQUIRED-COST-SNAPSHOT.csv) when any paid channel month moves |
| Justia Profile Stats | pull / screenshot pack | justiaBaseline · directory Justia · Lead Cost Justia |
| FindLaw order / Lead-Source | Order PDF · `FindLaw-Lead-Source-*.csv` · matches | findlawPackage · directory FindLaw · Confirmed |
| LSA Lead-Source join | `LSA-Lead-Source-*.csv` | lsaMatchedCases · Lead Source LSA charts · Confirmed · Clients w/$ when fee-joined |
| PPC Lead-Source join | `PPC-Lead-Source-*.csv` | leadSourceConfirmed.ppc · PPC Matches · future PPC month card |
| Search PPC bucket | Contact · Leads_referral · Call details · HubSpot forms · Case_balance_summary | [`SEARCH-LEAD-SOURCE-RESEARCH.md`](SEARCH-LEAD-SOURCE-RESEARCH.md) · `referralSourceContacts.searchPpc` · Lead Source Search PPC row |
| Leads referral | `Leads_referral_*.csv` | Referral source may fill a blank Contact Lead Source. When both are filled, keep Contact Lead Source. Kate 10/18/2026 |
| Change history | Change history report | Ads post verify · not KPI tiles |

---

## Surfaces that must stay in sync

When an aggregate moves, update every reader of that aggregate across tabs. Examples:

| Aggregate changes | Also refresh |
|---|---|
| Search phones from Call details | Search $/phone · phoneByMonth · Answer Rate · Sales Funnel Search · digital click→call · Click → call monitor · Lead Cost PPC · channelMonths.search · clickCallByCampaign · see `.cursor/rules/pav-search-cost-per-phone-tile.mdc` |
| Search clicks / Impr from Campaign | funnelAds · digital CTR · click→call · Click → call monitor · clickCallByCampaign clicks |
| LSA leads or spend | lsaEfficiency · channelMonths · casesLeadsSpend · Lead Cost LSA · LSA charge rate · Sales Funnel LSA |
| New Client creates | New cases tile · practice mix · cases MoM · casesLeadsSpend.cases · media $/Client · cash pace case leg |
| Ledger Credits | Revenue tile · cash pace · cashCollected charts · ROAS numerator when Trust Credits |
| Channel Confirmed / Matches | Channel comparison · Channel rollup · month cards · DIRECTORY-LEADS-ANALYSIS when defs change |
| Yelp spend or signed | yelpBaseline · Lead Cost Yelp · Leadsource Yelp · Reviews if that pack moved |

No orphan one-table updates. No hardcoded `0` Matches while Confirmed > 0 on another card.

---

## Definitions

| Label | Meaning |
|---|---|
| Confirmed Clients / matched clients | MyCase match on Lead-Source join or Contact Lead Source tag. Prefer Trust balance when on the join. **Ignore Contact group** · Kate 10/08/2026 |
| Lead Source vs referral | Referral source fills a blank only. Existing Contact Lead Source wins on overlap. Kate 10/18/2026. 2026 creates are added beside the existing packs: LSA tags 64, Client Referral 5, Professional Referral 3. PPC Search calls and the 14 phone matches stay. Yelp contacts stay. Do not replace those with the tag counts. |
| Clients w/$ | Contracted fee on file |
| Matches | MyCase contact matches on the join |
| Cost/Contact | Window spend ÷ contacts or leads for that channel |
| New cases tiles | Contact group Client by Created date · separate from Lead Source Confirmed until Kate changes it |
| Direct contacts | Locked channel stack in sources · Search + LSA + HubSpot + Yelp + Justia + FindLaw when on file |

---

## Month tiles

Follow pav-kpi-month-update: period label matches values · green when filled · red for `—` · incomplete sources named · never prior complete month under a new month label.

---

## Audit log

| Date | Note |
|---|---|
| 12/20/2026 late | Campaign report (78) wired to funnelAds.Dec: 23,640 Impr, 1,198 interactions, CTR ~5.1%, window 11/20–12/20. dg-ctr and dg-click-call as-of 12/20. RENDER_VER 20261220-campaign78-impr. |
| 12/20/2026 PM | DL ledger (38), Trust_account_summary_12-20-2026, Contact_12-20-2026: Dec revenue $110,905 through 12/20, YTD $1,112,866, trust open $1,992,202, Dec cases 18, YTD creates 251, W3 incremental $26,600. Lead stack unchanged on Call details (47). RENDER_VER 20261220-ledger38-contact20. |
| 12/20/2026 | DL Call details (45), leads-inbox (43), account_activities_202612 (2): Dec* Lead Calls 60, Search 13 phones, LSA 40 / 20 charged, HS spend $7,195.78, LSA $4,861.89, Search $/phone ~$554, Answer hero 32%. Revenue and Contact still ledger (36) 12/18 and Contact_12-14. RENDER_VER 20261220-dl43-call45-act2. |
| 12/18/2026 | DL ledger (36) through 12/18: Dec* incoming $107,405, W3 incremental $23,100, 2026 YTD $1,109,366 with Oct cashier add-on. Trust open $1,988,702 Trust_account_summary_12-18-2026 (1). Lead and ad tiles held 12/14–12/15 pulls. RENDER_VER 20261218-ledger36-tiles. |
| 12/03/2026 | Website Organic one group: rollup with Confirmed organic and Soft ADV cohort sub-rows. Organic ADV 29 / $168,575 no longer a separate organic row. RENDER_VER 20261203-organic-soft-group. |
| 12/03/2026 | Search one paid group: Trust Return Search rollup with Paid capture and Soft ADV cohort sub-rows. Soft Google Ads 91 / $375,700 no longer a separate paid channel. Organic ADV 29 still on Organic. RENDER_VER 20261203-search-paid-group. |
| 12/03/2026 | Search and Organic publish: paid Search only on Search row 15 YTD $34,568. ADV cohort pending rows Organic 29 / $168,575 and Google Ads 91 / $375,700 separate, not merged into Search. Advertisement phone join audit-only off Guide. RENDER_VER 20261203-leadsource-relabel-table. |
| 12/03/2026 | Search refresh: Call details (38) phones in channelMonths, phoneByMonth, casesLeadsSpend Jun to Aug. Trust Return Search PPC soft match 144 clients $622,688. RENDER_VER 20261203-search-soft-match. |
| 12/03/2026 | Evening DL: Call details (38) Nov calendar Search phones 22, 10 Received, 12 Missed, Military 10, Lead Calls 155, Search $/phone ~$466, click to call 2.7%. Held 11/27 Search spend and Campaign (67) Impr. RENDER_VER 20261203-dl-call38. |
| 12/03/2026 | Trust Return table refresh: compute sync, Search YTD 15 clients $34,568, paid-only footnote, as-of 12/03/2026. RENDER_VER 20261203-trust-table-refresh. |
| 12/03/2026 | Lead Source crossref: Leads_referral_12-03-2026 plus compute script. Trust Return Search = paid capture YTD 15 clients $34,568 plus legacy sub-row 65 / $214,315. Channel comparison Search uses paid capture all-time 19 / $66,568. googleAds pack aligned. LEAD-SOURCE-CHANNEL-CROSSREF-12-03-2026.md. RENDER_VER 20261203-ls-crossref. |
| 12/03/2026 | Trust Return By Channel: Contact_12-03 Yelp Trust $14,720 and FindLaw $4,700, active 2026 Trust 219 clients $794,811. Spend legs unchanged from 12/03 channel stack. Google Ads and LSA trust still Leads_referral_11-27 and HubSpot 11/20 joins. RENDER_VER 20261203-trust-return. |
| 12/03/2026 | Nov close refresh: ledger (31) Nov revenue $92,343 through 11/30, W4 $12,500, 2026 YTD $1,031,719, Trust_account_summary_12-03 open 409 at $1,891,972, Contact_12-03 Nov cases 20, leads-inbox (35) LSA Nov 93 with 38 charged, Lead Calls 152. Held 11/27 Search, LSA spend, Call details, Campaign Impr, HubSpot Forms, Yelp, FindLaw. RENDER_VER 20261203-dl-refresh. |
| 11/23/2026 | Midday DL refresh: ledger_account_activity_report 29 through 11/23 (last credit 11/20) moved Nov* revenue from $73,493 to $79,843 (+$6,350 in W3 to $28,700), 2026 YTD to $1,019,219, and trust_account_activity_report 3 confirmed Trust balance $1,868,797 through 11/23. Yelp reviews confirmed at 11 total, Nov new 3 as of 11/23. RENDER_VER 20261123-ledger29. |
| 11/23/2026 | Search keyword report 70 Nov 1 through 11/19: Total Search Impr 7,322, clicks 513, CTR 7.01% (replacing Nov 1 through 16 Time_series 5,834). Click to call 10 / 513 = 1.9%. Synced yelpBaseline.reviewsAsOf to 2026-11-21 and lsaEfficiency Nov notCharged to 35 (1 in review). Verified case_list_report 15 Nov opens match Flat Fee By Lead Attorney. Published live with 11/21 LSA 60/24 and Yelp reviews 11. RENDER_VER 20261123-dl-refresh. |
| 11/21/2026 | Yelp reviews 11 · Nov new 3 Kate 11/21. RENDER_VER 20261121-yelp11. |
| 11/21/2026 | LSA only. leads-inbox (33) Nov 1–21: 60 received, 24 charged, 35 not charged, 1 in review. Lead Calls 109. LSA spend held $5,015.93 from activities 11/19. Campaign (66) Nov 14–20 week only, not applied to MTD Impr/clicks. No newer Call details, Contact, ledger, HubSpot forms, or activities. RENDER_VER 20261121-lsa-inbox33. |
| 11/19/2026 | Full 11/19 refresh: Auto Cases YTD 55/50 (DUI/DWAI 22, Traffic 33, Trust $112,120) fresh, #28 fee mean $5,661 (n=139) fresh, Flat Fee By Lead Attorney table added from case_list_report(1), Lead Source website/HubSpot aggregates refreshed post-11/19 uploads. RENDER_VER 20261119-refresh12. |
| 11/19/2026 | Yelp reviews 10 · Nov new 2. Nov contacts 1 from Desktop 11/08 Leads breakdown. Lead Calls 101. RENDER_VER 20261119-yelp10. |
| 11/19/2026 | Yelp Ad Analytics Nov 1–18 $2,808.09 · 120 clicks · Oct 1–31 $1,500 · 115 clicks. Call details (34)/(35) phones still 10. Lead Calls 100. RENDER_VER 20261119-yelp-pub. |
| 11/19/2026 | HubSpot form submits 11/19: Nov Forms 32 = ntguilt 24 + primary-intake 8. Lead Calls 100. Call details (33) same 10 phones as (32). RENDER_VER 20261119-hsforms. |
| 11/19/2026 | Evening Call details (32) Nov 1–19 phones 10 · 4 Received · 6 Missed · NTGUILT 7 · Military 3. FindLaw Contacts Nov 6. Lead Calls 73. Search $/phone ~$532. Click → call ~2.0%. RENDER_VER 20261119-call32. |
| 11/19/2026 | Nov* DL. Contact_11-19 cases 17 · Oct 22 · ledger (4) $73,493 · Trust 406 · $1,862,447 · LSA 52 / 16 charged · Search $5,321 · phones 5 · Lead Calls 62 · spend goal ~$10,765 · HubSpot/Yelp/Reviews/Auto/#28/Justia/Client Referrals marked stale red. RENDER_VER 20261119-nov-dl. |
| 11/08/2026 | Evening MyCase + Yelp. Contact_11-08 Nov* cases 4 · ledger (21) $15,775 · Trust 390 · $1,804,729 · Case_balance Nov contracted 3 · Yelp Nov 1–7 $427.21 · spend goal $4,374.37 · Lead Calls 26 held · Search $/phone ~$1,003 held · Oct* cash $120,470 held. RENDER_VER 20261108-nov-mycase-yelp. |
| 11/08/2026 | Nov* DL. leads-inbox (31) 19 / 8 charged. account_activities_202611 Search $2,006.37 · LSA $1,940.79. Call details (30) 2 phones. Lead Calls 26. Search $/phone ~$1,003. Spend goal $4,175.22. Oct* stack held. RENDER_VER 20261108-nov-dl. |
| 11/05/2026 | October revenue tile $120,470. Ledger (20)/(19) $104,970 through 10/30, plus $15,000 cashier's check and $500 cash. W4 $47,670. YTD $949,176. RENDER_VER 20261105-cash500. |
| 11/05/2026 | Full DL refresh. Campaign (63) Account Oct 1–31 Impr 10,203 · clicks 737 · CTR 7.22%. Statement Search $/phone $9,555.44 ÷ 19 ≈ $503. Oct practice DV 4 · Traffic/DUI 8 · PPO 1 · Other 8. Nov* channel Lead Calls 9 · cash $9,800 · cases 2 · Campaign (60) $1,023.97. YTD cash $933,676. RENDER_VER 20261105-full. |
| 11/05/2026 | Oct close refresh. ledger (20)/(19) Oct* Credits $104,970 through 10/30 · W4 $32,170 · YTD $923,876. Call details (28) Oct 1–31 · 19 phones. Campaign (63) Oct 1–31 Military+NTGUILT $7,982. Statement Search $9,555.44 · LSA $4,319.02 held. Lead Calls 108. Search $/phone ~$503. HubSpot Forms 18. RENDER_VER 20261105-octclose. |
| 11/05/2026 | Call details (27) October rows 19. Includes every call in Call details (25) plus one Military received call on 10/30. Lead Calls 108. Search $/phone about $503. RENDER_VER 20261105-calls19. |
| 11/05/2026 | Call details (25) Oct 1–30 Search 18. leads-inbox (30) Oct 64 received, 19 charged. Statement 10/31 live HS Search $9,555.44, LSA $4,319.02. HubSpot form submits 11/05: NTGUILT 16 in October from 10/08, Intake 2. Lead Calls 107. Search $/phone about $531. Avg cost per case about $722. CTR stays Campaign (59). Cash stays ledger (17). RENDER_VER 20261105-octtiles. |
| 10/29/2026 | ledger (17) Oct* Credits $100,220 through 10/29. 88 credit rows. W1 $24,200, W2 $17,000, W3 $31,600, W4 $27,420. Jan–Sep credits unchanged. YTD $919,126. RENDER_VER 20261029-cash. |
| 10/29/2026 | Trust_account_summary_10-29. Open trust 383, balance $1,784,204. Lifetime credits on that file rose $14,700 since the 10/28 snapshot. No new ledger activity export. October revenue stays $81,470 through 10/26 from ledger (16). RENDER_VER 20261029-trust. |
| 10/29/2026 | September marked complete. Lead Calls goal is the last 3 complete months: Jul 281, Aug 101, Sep 97, round to 160. October stays partial. RENDER_VER 20261029-sep. |
| 10/29/2026 | Goals. Targets unchanged: CTR at least 4%, click to call at least 15%, Search cost per phone at most $175, avg cost per case at most $650, Lead Calls at least 203, new cases at least 23 from the $100k cash formula, auto 50. October actuals: CTR 7.3% hit, click to call 2.3% miss, cost per case about $539 hit, Search cost per phone about $485 miss, Lead Calls 92 miss, new cases 20 miss, auto 43 of 50. RENDER_VER 20261029-goals. |
| 10/29/2026 | DL later. Contact_10-29 Oct* Client Created 20. Mix DV 4, Traffic/DUI 6, PPO 1, Other 9. Auto YTD still 43. Case_balance_10-29 contracted 18 of 20. Trust open on that cohort 13. Cost per case about $539. Campaign (59) Search account Impr 9,557, clicks 700, CTR 7.32%. NTGUILT clicks 174. Phones, Search spend, LSA spend, and cash unchanged. RENDER_VER 20261029-cases20. |
| 10/29/2026 | DL. leads-inbox (29) Oct* 55 received, 15 charged, 38 not charged, 1 in review, 1 credited. Lead Calls 92. Campaign (58) Oct 1 through Oct 29 Search account Impr 9,549, clicks 699, CTR 7.32%. Click to call 16/699 is about 2.3%. Enabled HS: Military 91 clicks, HS: NTGUILT 173 clicks. Search phones stay Call details (23) 16. Search and LSA spend stay activities (3). Cash stays ledger (15) $81,470. RENDER_VER 20261029-lsa55. |
| 10/28/2026 | DL · Contact_10-28 Oct* Client Created 17 · Auto YTD DUI 20 + Traffic tag 23 = 43 · Case_balance contracted 15/17 · Trust 10/28 380 open · $1,769,504 · Call details (23) Search 16 · Lead Calls 63 · Search $/phone $7,753.12÷16≈$485 · $/case ≈$634 · click→call 16/603≈2.7%. Cash still ledger (15) $81,470. No new activities. Call details (22) NTGUILT-only skipped. Campaign (55) Impr held. RENDER_VER 20261028-mycase. |
| 10/27/2026 | DL · leads-inbox (28) Oct* 40 received · 12 charged · Lead Calls 61. Campaign (56) Sep 27–Oct 26 skipped for Oct calendar Impr/CTR. ledger (16) identical to (15). No new Call details · Contact · activities. Spend/cash/$/phone held. RENDER_VER 20261027-lsa-inbox. |
| 10/26/2026 | DL $$ · ledger (15) Oct* Credits $81,470 through 10/26 · W1 $24,200 · W2 $17,000 · W3 $31,600 · W4 $8,670. Trust 10/26 · 379 · $1,765,454. Search $/phone activities (3) $7,753.12 ÷ Call details (21) 14 ≈ $554. LSA $2,096.03 · inbox (27) 31/9. Campaign (55) Impr 8,117 · clicks 603. Lead Calls 52. Cases still Contact_10-17 = 9. No new Case_balance. RENDER_VER 20261026-ledger-trust. |
| 10/21/2026 | DL financial · ledger (14) Oct* Credits $72,800 through 10/21 · W1 $24,200 · W2 $17,000 · W3 $31,600 · W4 $0. Trust snapshot 10/21 · 377 with balance · $1,756,784. Cases still Contact_10-17 = 9. No new Case_balance. RENDER_VER 20261021-ledger-oct. |
| 10/18/2026 | HubSpot first-conversion chart. Oct forms 3. May 7, Jun 8, Jul 6, Aug 0, Sep 4 already matched. Lead Calls 36. Websites bar on the monthly graph uses that 3. Zip still has no date column. RENDER_VER 20261018-hsforms3. |
| 10/18/2026 | Evening DL · Campaign (50) Oct 1–17 live HS Impr 7,113 · clicks 539 · Cost $6,543.42. Call details (20) All-time is Military-only · skipped. Phones stay Call details (19) = 14. Search $/phone stays activities $6,533.46 ÷ 14 ≈ $467. Lead Calls 34 · cases 9 · LSA 19/5 charged unchanged. |
| 10/18/2026 | Tile corner audit · green=fresh · red=stale · yellow WIP=missing. Recheck Contact Auto 20+22=42 · Oct clients 9 · CD19 phones 14. WIP Lead Calls HubSpot Oct forms. Red Yelp Reviews PDF 10/01 only. RENDER_VER 20261018-tileaudit. |
| 10/18/2026 | Call count ignores the 60-second rule. Any Call details row counts. Received and missed. |
| 10/17/2026 | Evening DL · Contact_10-17 Oct cases 7→9 · Trust snapshot 10/17 · Case_balance · Swag 41% · ledger (12) Oct* $58,050 · then Yelp Oct contacts 0 · Lead Calls 34 · LSA Lead Cost ÷ charged 5 not inbox 19. |
| 10/17/2026 | Morning DL · Call details (19) Oct Search 14 · leads-inbox (26) LSA 19 · account_activities_202610 (2) Search $6,533.46 · LSA $1,339.56 · Time_series Oct Impr 7,023 · Lead Calls 49 · Campaign (48) All-time skipped. |
| 10/09/2026 | DL refresh · Call details (17) Oct Search 8 · Contact_10-09 Oct cases 7 · Lead Calls 26. LSA inbox / Billing / ledger / Campaign calendar Impr unchanged. Campaign (47) All-time skipped for Oct Impr. |
| 10/08/2026 | Process locked Guide-wide. Lead Source Confirmed pack partial. Full Can update / Blocked list in that day’s chat audit. |
| 11/27/2026 | Refreshed Nov* revenue to $85,593, W4 $5,750, YTD $1,024,969, Trust balance $1,874,547, Search spend $10,242.72 across 823 clicks, Search calls 20 with 9 Received and 11 Missed at 45%, Impr 12,759, LSA 86 leads with 33 Charged and $9,381.23 spend, Lead Calls 145, Spend/Goal $22,432.04, and all refreshed tileAsOf dates to 2026-11-27. RENDER_VER `20261127-dl-refresh`. |
