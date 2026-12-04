# Lead Source channel cross-reference

As of 12/03/2026. Aggregates only.

## Search on Guide

Paid capture only on the **Search** row: Search calls, paid or NTGUILT forms, Leads Google PPC, PPC phone pack. **15** clients YTD on 12/03 pull.

**Trust Return also shows** ADV cohort soft-label import pending (T181), separate rows:

| Row | Clients | Trust |
| --- | ---: | ---: |
| Organic (ADV Cohort Import) | 29 | $168,575 |
| Google Ads (ADV Cohort Import) | 91 | $375,700 |

Not merged into Search. Not Advertisement phone join as channel.

RENDER_VER `20261203-leadsource-relabel-table`.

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
| Trust Return Search row | Paid capture YTD 15 / $34,568 + media spend | Website Organic + Client/Prof referral |
| Trust Return ADV import | Google Ads 91 pending, not in Search row | Organic 29 pending T181 |
| Channel comparison | Paid capture all-time 19 / $66,568 | website confirmed trust |
| Channel summary Confirmed | googleAds 15 YTD | website 7 + forms |
| `compute-google-ads-breakdown.mjs` | searchPpc paid only | N/A |