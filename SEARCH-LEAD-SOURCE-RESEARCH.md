# Search · Lead Source Research

As of 12/03/2026. Aggregates only. No person rows in this file.

Guide **Search** = paid capture only in [`kpi-report.js`](kpi-report.js). Crossref: [`LEAD-SOURCE-CHANNEL-CROSSREF-12-03-2026.md`](LEAD-SOURCE-CHANNEL-CROSSREF-12-03-2026.md).

Agent rule for analysis and remainder logic: [`pav-lead-source-data-analysis.mdc`](../../../../.cursor/rules/pav-lead-source-data-analysis.mdc).

---

## Not lead source (locked)

MyCase **Leads_referral** row with Referral source **Advertisement** matched to MyCase **Contact** phone is phone overlap on two MyCase exports. It does not assign LSA, Search, Organic, or Referral. Do not put it on the Guide, in channel totals, or in sub-rows.

HubSpot work uses that overlap only to find contacts that were wrongly tagged Google Ads. Fix tags with revert and remainder import files.

---

## Guide Search row

Count each signed Trust contact once when any of these match:

| Match |
| --- |
| Search calls |
| Paid or NTGUILT forms |
| Leads Google PPC on `Leads_referral` |
| PPC phone pack |

| Window | Clients | Trust | Fees on file | Clients w/ fee |
| --- | ---: | ---: | ---: | ---: |
| All time | 19 | $66,568 | $12,860 | 6 |
| May–Nov 2026 create | 14 | $33,818 | $12,860 | 6 |

Recompute: `node scripts/compute-google-ads-breakdown.mjs`. Copy `searchPpc` into DATA.

---

## HubSpot

`pl_lead_source` **Google Ads** only with paid capture proof. Not HubSpot tag alone. Not **Advertisement**.

---

## Audit exports

`leadsAdvertisementNotInBucket` in DATA and HubSpot Data Upload sort CSVs are for false Google Ads cleanup. Not Guide channels.

---

## Refresh

1. `node scripts/compute-google-ads-breakdown.mjs`
2. Copy `searchPpc` into `kpi-report.js`
3. Bump `RENDER_VER` and cache-bust `index.html` and `metrics.html`

See [`GUIDE-DATA-REFRESH.md`](GUIDE-DATA-REFRESH.md).