# Lead Source channel cross-reference

As of 12/03/2026. Aggregates only.

## Search on Guide

Paid capture only on the **Search** row: Search calls, paid or NTGUILT forms, Leads Google PPC, PPC phone pack. **15** clients YTD on 12/03 pull.

**Trust Return Search** is one row: paid capture plus soft ADV cohort pending T181. **106 / $410,268** against Search spend. Not Advertisement phone join.

**Trust Return Website Organic** is one group with sub-rows:

| Sub-row | Clients | Trust |
| --- | ---: | ---: |
| Confirmed organic | 3 | $7,500 |
| Soft ADV cohort pending T181 | 29 | $168,575 |

Organic rollup **32 / $176,075** plus HubSpot website spend on the parent row.

RENDER_VER `20261203-search-one-row`.

## Newest pulls

| Source | File |
| --- | --- |
| MyCase Contact + Trust | `Contact_12-03-2026.csv` |
| MyCase leads | `Leads_referral_12-03-2026.csv` |
| Search phones | `Call details (38).csv` |
| LSA inbox | `leads-inbox (35).csv` |
| Search spend | `account_activities_202611 (2).csv` |

## HubSpot cleanup (not Guide math)

Revert and remainder CSVs in `Documents/Pav Law/HubSpot Data Upload/`. tasks **T181**, **T163** verify.

## LSA tension

Trust Return uses `lsaMatchedCases` inbox join. HubSpot tag pool in `referralSourceContacts.lsa` may differ until imports finish.

## Final Search vs Organic surfaces

| Surface | Search | Organic |
| --- | --- | --- |
| Trust Return row | Search 106 / $410,268 one row | Website Organic 32 / $176,075 with organic sub-rows |
| Channel comparison | Paid capture all-time 19 / $66,568 | website confirmed trust |
| Channel summary Confirmed | googleAds 15 YTD | website 7 + forms |
| `compute-google-ads-breakdown.mjs` | searchPpc paid only | N/A |