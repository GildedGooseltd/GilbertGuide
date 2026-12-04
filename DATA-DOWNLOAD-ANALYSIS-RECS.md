# Recent downloads — analysis & content recommendations

As-of: 2026-08-13 · Tonight’s Downloads are mostly GA4. Rechecked newest twins. Prefer pav.law; Pav Law - GA4 after scrub.  
Rule: aggregates only in repo / Guide. Never file Contact, Leads_referral, Case balance, Trust, Call details, or LSA inbox row-level files.

Related drafts: `[SITE-TRAFFIC-DATA-DRAFT.md](SITE-TRAFFIC-DATA-DRAFT.md)` · owner efficiency [owner-channel-efficiency-may-aug.csv](../../../Ad Reports/exports/2026-reference/derived/owner-channel-efficiency-may-aug.csv)

Charts below use filed aggregate numbers only. Draft visuals — not wired into Guide yet.

---

June credits $103k · July $108k vs the $100k monthly goal. August* is $30k through day 12. Linear pace from that MTD is about $77k if Search stays paused unpaid — below goal. 

LSA is carrying signed cases. Search impressions fell May→Jul 9,224 → 7,469 → 4,074 while new cases rose 22 → 36 → 35. LSA inbox calls those months were 72 → 83 → 132. Same-month Search impressions do not track cases. LSA activity leads do. July LSA media was $14,556 on 132 inbox calls / 52 charged. That is $110 per inbox call and $280 per charged lead. July Search media from the same activities file was $7,262 on 131 calls / 73 answered — $55 per call, $99 per answered call. Search is the cheaper response. Answering is the leak.

July Search answer rate was 56% vs June 72%. Fifty-eight missed July Search calls × 7.3% close × $5,587 mean fee ≈ $23,600 modeled. May–Jul missed Search 109 × same math ≈ $44,500 already on Guide #19. If July had held June’s 72% answer rate, that is about 21 more answered calls and ≈ $8,700 more modeled fee. HsVoip / LsaCall before more LSA budget.

MyCase still cannot tell Andrew which ads signed June and July. Contact Lead Source is blank on every Client row. Leads_referral 2026: 128 of 279 dated leads are Unspecified — 46%. Unspecified converts at 45% vs Advertisement 64% and LSA 58%. The “ads don’t work” story is partly unlabeled source, not only media.

2026 leads convert faster and more often than 2025: 54% ever-convert vs 35% · median time-to-convert still 1 day · 93% of 2026 conversions inside 7 days. Contacted status is 94% unconverted. Agreement Sent still has 150 stale 90d+ unsigned. Speed-to-lead is already there. The drop is Contacted that never moves, and agreements that sit.

The website is not the close path. pav.law YTD through Aug 13: 8,350 sessions. Organic engagement 55% · Paid 35% · Direct 23%. Form submit events on pav.law: 11 all year. HubSpot forms June 5 + July 4. July LSA alone was 132 phone calls. Photo-radar blog is now 523 landings / 51s — still the only blog magnet. Military practice page is 22 landings / 14s while Military Search is the call engine. Blog Revamp + military page fix before more content volume.

Pav Law - GA4 is not discarded wholesale. The site was hacked — the India / Türkiye spike is that hack. Remove India / Türkiye, Cross-network / Referral spam inflation, and fake key events before any KPI math. Organic query exports from the polluted spike window stay unusable. The rest of that property is still valid and can be used after scrubbing. Prefer pav.law when both exist for the same range. pav.law country mix is mostly United States 5,606 active users; Singapore / Germany look like crawler noise, not clients.

NTGUILT Search on pav.law non-Google campaign: 75 sessions · 7 engaged. Creative and landing are not holding that traffic. Next-Round Ad Creative owns the redesign brief.

What to tell him in one pass: keep LSA until phones hit 90% answered; Search is cheaper per call but bleeding missed revenue; August cash will miss $100k if Search stays off; CRM source tags are required before any “which channel signed” argument; website forms are not the business.

---

## Highest value — ship next

### 1. Ads impressions + clicks MoM · YoY chart

Source: `Time_series_chart(2021.02.01-2026.07.01) (2).csv` — Month · Clicks · Impr.  
May–Jul 2026 impressions + cost: `Time_series_chart(2024.06.01-2026.07.01) (1).csv`. Search media $ May–Aug* also on LSA activities click lines.

What it unlocks:

- Full calendar MoM impressions and clicks from Jan 2025 through Apr 2026
- True YoY same-month pairs for Jan–Apr 2025 vs 2026
- CTR = clicks ÷ impr through Apr 2026; May–Jul calendar clicks still need a Campaign pull
- Spend context May–Jul from time-series cost and activities Search $

Caveat: May–Jul 2026 clicks are blank in the main time series. Do not treat those click cells as zero. Impressions and cost for May–Jul come from the 2024-06→2026-07 pull.

#### Chart — impressions · Jan 2025 – Jul 2026

May–Jul 2026 impr included. Clicks for those months stay blank until Campaign re-pull.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#c45c26"
---
xychart-beta
  title "Search impressions · Jan 2025 – Jul 2026"
  x-axis [Jan25, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec, Jan26, Feb, Mar, Apr, May, Jun, Jul]
  y-axis "Impressions" 0 --> 18000
  bar [16067, 10033, 6785, 3651, 2964, 12071, 14934, 10071, 3259, 3257, 3839, 5325, 6355, 9907, 14133, 13567, 9224, 7469, 4074]
```

Series: burnt = Search impressions.

#### Chart — clicks · Jan 2025 – Apr 2026

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3a1a6e"
---
xychart-beta
  title "Search clicks · Jan 2025 – Apr 2026"
  x-axis [Jan25, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec, Jan26, Feb, Mar, Apr]
  y-axis "Clicks" 0 --> 700
  bar [267, 341, 280, 195, 93, 360, 452, 355, 85, 161, 223, 336, 391, 426, 628, 604]
```

Series: royal = Search clicks. May–Jul 2026 calendar clicks not plotted — blank in file.

#### Chart — Search cost trend · May–Jul 2026

Two cost sources disagree. Plot both as lines for audit; owner efficiency uses activities Search $.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#5b2a86, #c45c26"
---
xychart-beta
  title "Search $ · May–Jul 2026"
  x-axis [May, Jun, Jul]
  y-axis "USD" 0 --> 9000
  line [2692, 5092, 3038]
  line [6005, 8296, 7262]
```

Series: plum line = time-series cost · burnt line = activities Search $. June is the spend peak on both. July spend down, impressions still falling harder.

#### Chart — YoY same-month impressions · Jan–Apr

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#64748b, #c45c26"
---
xychart-beta
  title "Impressions YoY · 2025 vs 2026"
  x-axis [Jan, Feb, Mar, Apr]
  y-axis "Impressions" 0 --> 18000
  bar [16067, 10033, 6785, 3651]
  bar [6355, 9907, 14133, 13567]
```

Series: slate = 2025 impressions · burnt = 2026 impressions.

#### Chart — YoY same-month clicks · Jan–Apr

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#64748b, #3a1a6e"
---
xychart-beta
  title "Clicks YoY · 2025 vs 2026"
  x-axis [Jan, Feb, Mar, Apr]
  y-axis "Clicks" 0 --> 700
  bar [267, 341, 280, 195]
  bar [391, 426, 628, 604]
```

Series: slate = 2025 clicks · royal = 2026 clicks.


| Month | 2025 impr | 2026 impr | Δ impr | 2025 clicks | 2026 clicks | Δ clicks | 2025 CTR | 2026 CTR |
| ----- | --------- | --------- | ------ | ----------- | ----------- | -------- | -------- | -------- |
| Jan   | 16,067    | 6,355     | −60%   | 267         | 391         | +46%     | 1.7%     | 6.2%     |
| Feb   | 10,033    | 9,907     | −1%    | 341         | 426         | +25%     | 3.4%     | 4.3%     |
| Mar   | 6,785     | 14,133    | +108%  | 280         | 628         | +124%    | 4.1%     | 4.4%     |
| Apr   | 3,651     | 13,567    | +272%  | 195         | 604         | +210%    | 5.3%     | 4.5%     |


| Month | Impr | Time-series cost | Activities Search $ | Search calls | New cases | Read |
| ----- | ---- | ---------------- | ------------------- | ------------ | --------- | ---- |
| May   | 9,224 | $2,692 | $6,005 | 39 | 22 | High impr · low calls · LSA still climbing |
| Jun   | 7,469 | $5,092 | $8,296 | 138 | 36 | Spend up · impr down · calls peak |
| Jul   | 4,074 | $3,038 | $7,262 | 131 | 35 | Impr keep falling · calls and cases stay high |


Insight:

- YoY Jan–Apr: 2026 buys fewer cheap impressions in January and far more efficient clicks — CTR 6.2% vs 1.7%. Mar–Apr 2026 are the volume peak for both impr and clicks.
- CTR plateaus ~4.3–4.5% Feb–Apr 2026 after the 2025 climb. That is stable creative/query fit, not a collapse.
- May→Jul 2026: impressions fall while Search $ and Search calls stay high. Dollars are buying calls in a tighter auction, not raw impression count. Same-month Search impr vs cases moves inverse in that window — do not use impr as a case KPI.
- Use clicks and Call details for Search lead volume; use LSA $ / inbox for signed-case association. Impressions answer “were we in the auction?” and feed CTR + impression share.

Content: Data-tab or Financials companion — Search impressions, clicks, cost · with YoY toggle like cash.

---

### 2. MyCase lead source · by year and month

Source: `Leads_referral_08-12-2026 (1).csv` — analyze in memory only. 782 rows · 759 dated · 23 no Date added. LSA variants merged.

#### Chart — 2025 vs 2026 source mix

```mermaid
pie showData
  title Dated leads · 2025
  "Advertisement" : 192
  "Unspecified" : 183
  "LSA" : 33
  "Google PPC" : 6
  "Client Referral" : 5
  "Website" : 2
```



```mermaid
pie showData
  title Dated leads · 2026 through Aug 12
  "Unspecified" : 128
  "Advertisement" : 96
  "LSA" : 50
  "Client Referral" : 4
  "Professional Referral" : 1
```




| Source                | 2025 | 2026* | Ever-convert 2025 | Ever-convert 2026 |
| --------------------- | ---- | ----- | ----------------- | ----------------- |
| Advertisement         | 192  | 96    | 42%               | 64%               |
| Unspecified           | 183  | 128   | —                 | 45%               |
| LSA                   | 33   | 50    | 48%               | 58%               |
| Google PPC            | 6    | 0     | —                 | —                 |
| Client Referral       | 5    | 4     | —                 | —                 |
| Website               | 2    | 0     | —                 | —                 |
| Professional Referral | 0    | 1     | —                 | —                 |
| Dated total           | 421  | 279   | 35%               | 54%               |


2024 dated leftover in the same export: 59. Not plotted.

#### Chart — leads added by month · 2025 vs 2026

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#64748b, #b23a78"
---
xychart-beta
  title "Leads added · 2025 vs 2026"
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug*]
  y-axis "Leads" 0 --> 90
  bar [26, 28, 12, 79, 63, 69, 30, 26]
  bar [22, 26, 34, 27, 37, 56, 58, 19]
```

Series: slate = 2025 leads · rose = 2026 leads. Aug* 2026 through Aug 12. 2025 August is the full month.

Insight — consistency:

- 2026 Jan–Jul is smoother than 2025. Mean ~37 leads/mo vs ~44, but range 22–58 vs 12–79 and coefficient of variation ~0.36 vs ~0.55.
- 2025 is erratic: Mar cliff 12, Apr spike 79, then Jun 69 → Jul 30. Five MoM sign flips Jan–Jul.
- 2026 climbs mostly one way: Jan 22 → Jul 58 with only one soft dip Apr 27. Two MoM sign flips.
- Why 2025 swung: Apr–Jun Unspecified and Advertisement dumped into the CRM without stable tagging — src-filled % fell to 33% in Jun 2025. Conversion % on those big months also sank. That is labeling + intake quality noise, not a clean demand curve.
- 2026 predictability tracks media: total dated leads vs new cases Jan–Jul r≈+0.99. Leads vs LSA Home Services $ Feb–Jul r≈+0.87. Tagged Advertisement + LSA together vs cases Jan–Jul r≈+0.97. The tagged media sources are the forecastable part.

#### Chart — 2026 Advertisement vs LSA by month

Unspecified removed from the plot — it is a data-quality gap, not a channel.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#c45c26, #1e3a8a"
---
xychart-beta
  title "2026 leads · Advertisement vs LSA"
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug*]
  y-axis "Leads" 0 --> 30
  bar [11, 4, 11, 8, 11, 23, 24, 4]
  bar [0, 10, 0, 8, 11, 9, 7, 5]
```

Series: burnt = Advertisement · blue = LSA.


| 2026 month | Advertisement | LSA | Unspecified | Other | Total | Src filled % | Ever-convert % |
| ---------- | ------------- | --- | ----------- | ----- | ----- | ------------ | -------------- |
| Jan        | 11            | 0   | 10          | 1     | 22    | 55%          | 55%            |
| Feb        | 4             | 10  | 12          | 0     | 26    | 54%          | 50%            |
| Mar        | 11            | 0   | 23          | 0     | 34    | 32%          | 47%            |
| Apr        | 8             | 8   | 10          | 1     | 27    | 63%          | 52%            |
| May        | 11            | 11  | 13          | 2     | 37    | 65%          | 57%            |
| Jun        | 23            | 9   | 23          | 1     | 56    | 59%          | 57%            |
| Jul        | 24            | 7   | 27          | 0     | 58    | 53%          | 59%            |
| Aug*       | 4             | 5   | 10          | 0     | 19    | 47%          | 47%            |


Tagged-source trends:

- Advertisement: weak Feb, then builds into Jun–Jul 23–24. That rise lines up with Search call volume and June–July cases 36 / 35.
- LSA as Referral source: Feb and May peaks 10–11, then softens Jul 7 while LSA inbox calls hit 132. CRM LSA tags are not the same as Google LSA inbox — tagging lag or Unspecified swallowing LSA.
- Unspecified stays the largest slice from Mar on. Src-filled % never clears 65% in 2026. That gap is why Andrew cannot see “which ads signed.”
- Ever-convert % on 2026 months holds ~47–59% even as volume rises — more consistent close rate than 2025’s 18–58% month swings.

Current status snapshot on all 782 rows: Agreement Sent 368 · Contacted 205 · blank 141 · Likely To Sign 68. Conversion date present 331. Contacted is 94% still open. Filed month table: [lead-source-monthly.csv](../../../Ad Reports/exports/mycase/as-of-2026-08-12/lead-source-monthly.csv)

#### Conversion depth — MyCase inputs

Sources: [conversion-timing-summary.csv](../../../Ad Reports/exports/mycase/as-of-2026-08-12/conversion-timing-summary.csv) · [conversion-cohort-monthly.csv](../../../Ad Reports/exports/mycase/as-of-2026-08-12/conversion-cohort-monthly.csv) · [status-open-age.csv](../../../Ad Reports/exports/mycase/as-of-2026-08-12/status-open-age.csv) · [lead-source-value-aggregates.csv](../../../Ad Reports/exports/mycase/as-of-2026-08-12/lead-source-value-aggregates.csv)

| Metric | 2025 | 2026* | Read |
| ------ | ---- | ----- | ---- |
| Ever-convert | 35% of 421 | 54% of 279 | 2026 converts more often |
| Within 7d among converters | 82% | 93% | Speed already there |
| Median time-to-convert | 1 day | 1 day | Same |
| Within-7d cohort rate | 29% of leads | 50% of aged ≥7d leads | 2026 closes half of the cohort fast |

| Status now | n | Still open | Open ≥90d | Read |
| ---------- | - | ---------- | --------- | ---- |
| Contacted | 205 | 94% | 168 | Dead pipeline — not a speed problem |
| Likely To Sign | 68 | 19% | 0 | Hot bucket works |
| Agreement Sent | 368 | 48% | 150 | Unsigned agreements sitting |
| No status | 118 | 39% | 45 | Untagged stage |

| Source slice | Ever-convert | Notes |
| ------------ | ------------ | ----- |
| Advertisement 2026 | 64% | Best tagged close rate |
| LSA 2026 | 58% | Strong · fee n too small |
| Unspecified 2026 | 45% | Large volume · worse close |
| Advertisement 2025 | 42% | Improved YoY when tagged |

Insight: drop-off is Contacted that never moves and Agreement Sent that sits 90d+, not slow first response. Fix CRM stage ownership and source tags before arguing channel ROI. Contact Lead Source is blank on every Client row — fee means by channel stay blocked.

---

### 5. Landing-page content winners — moved

Working brief: [Blog Revamp](content/projects/BlogRevamp.md). Newer pav.law landing pull filed at [range-2026-01-01_to_2026-08-13](../../../Ad Reports/exports/2026-reference/ga4/pav-dot-law/range-2026-01-01_to_2026-08-13/landing-page.csv). Top five through Aug 13: `/contact` 2,526 · `/` 1,735 · protection-orders 734 · dui-dwai 717 · photo-radar 523 / 51s. Military page 22 / 14s. Form submit events on pav.law: 11 YTD. Update Blog Revamp table from this file when you next edit that plan.

Do not duplicate the full table here.

---

## Strong supporting — Guide / Recommendations content

### 6. Call details MoM quality check

Sources: `Call details.csv` for June lock · `Call details (1).csv` for May + Jul + Aug* through Aug 6.

File (1) June is 126 calls. Full June is 138 from `Call details.csv`. Use 138.

#### Chart — Search calls · received vs missed

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#15803d, #b91c1c"
---
xychart-beta
  title "Search Call details · received vs missed"
  x-axis [May, Jun, Jul, Aug*]
  y-axis "Calls" 0 --> 160
  bar [26, 100, 73, 13]
  bar [13, 38, 58, 10]
```

Series: green = Received · red = Missed.


| Month | Calls | Received | Missed | Answered % |
| ----- | ----- | -------- | ------ | ---------- |
| May   | 39    | 26       | 13     | 67%        |
| Jun   | 138   | 100      | 38     | 72%        |
| Jul   | 131   | 73       | 58     | 56%        |
| Aug*  | 23    | 13       | 10     | 57%        |


This is the only answered / unanswered export on disk. LSA inbox has no Received / Missed column.

---

### 7. LSA media · spend, calls, charged · plus Search answered

Rechecked 99 `account_activities` files on this computer. Newest per month:


| Month | Newest file                            | HS $       | Activities leads |
| ----- | -------------------------------------- | ---------- | ---------------- |
| Feb   | `account_activities_202602.csv`        | $3,196.52  | 11               |
| Mar   | `account_activities_202603.csv`        | $920.90    | 4                |
| Apr   | `account_activities_202604 (2).csv`    | $3,448.51  | 19               |
| May   | `account_activities_202605` full twins | $11,005.75 | 41               |
| Jun   | `account_activities_202606` full twins | $13,206.13 | 41               |
| Jul   | `account_activities_202607(1).csv`     | $14,555.67 | 53               |
| Aug*  | `account_activities_202608(2).csv`     | $4,233.07  | 13               |


Do not use `account_activities_202607 (2).csv` — that older twin is incomplete. July (1) is Jul 1–31. August (2) ends Aug 13. January 2026 activities have $0 Home Services.

Inbox calls / charged from `leads-inbox (17).csv` through Aug 11. May and June inbox totals stay locked from the prior snapshot because (17) starts Jun 13.

#### Chart — Home Services LSA media $ · oldest → newest

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3a1a6e"
---
xychart-beta
  title "LSA Home Services media $"
  x-axis [Feb, Mar, Apr, May, Jun, Jul, Aug*]
  y-axis "$" 0 --> 16000
  bar [3197, 921, 3449, 11006, 13206, 14556, 4233]
```



#### Chart — LSA inbox calls vs charged

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#1e3a8a, #3a1a6e"
---
xychart-beta
  title "LSA inbox · calls vs charged"
  x-axis [May, Jun, Jul, Aug*]
  y-axis "Leads" 0 --> 150
  bar [72, 83, 132, 24]
  bar [27, 39, 52, 7]
```

Series: blue = Inbox calls · royal = Charged.


| Month | Inbox | Charged | Not charged | Charged % | Not charged % | vs prior charged % | $ / call | $ / charged |
| ----- | ----- | ------- | ----------- | --------- | ------------- | ------------------ | -------- | ----------- |
| May   | 72    | 27      | 45          | 37.5%     | 62.5%         | —                  | $153     | $408        |
| Jun   | 83    | 39      | 44          | 47.0%     | 53.0%         | +9.5 pp            | $159     | $339        |
| Jul   | 132   | 52      | 79          | 39.4%     | 59.8%         | −7.6 pp            | $110     | $280        |
| Aug*  | 24    | 7       | 12          | 29.2%     | 50.0%         | −10.2 pp · 4 in review | $176 | $605    |


Charged % is not flat. June is the best charge month. July volume surged and charge rate slipped back toward May. August* is incomplete — 4 In review + 1 Credited are not in the charged or not-charged bars, so 29% charged understates what may clear.

Likely drivers of the swing:

1. Lead quality mix — July inbox jumped 83 → 132 while charged only 39 → 52. More volume arrived that Google did not bill — wrong geo, duplicate, outside hours, or not a real hire intent.
2. Dispute / credit timing — Credited and In review show up in Aug*. July’s 1 Credited already hints at post-charge cleanup. Charge status is Google’s billable decision, not “answered.”
3. Hours and coverage — same months Search answer rate crashed in weekday mornings. If LSA phones hit the same coverage gaps, more leads sit Not charged after no connect or short contact.
4. Not volume alone — June had higher charge % on lower volume than July. Efficiency of charge improved in June, then diluted when July flooded.

Do not read charged % as answer rate. For phones use Search Call details. For LSA cost efficiency use $ / charged alongside charged %.

#### Chart — Search answered vs missed · same months

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#15803d, #b91c1c"
---
xychart-beta
  title "Search Call details · received vs missed"
  x-axis [May, Jun, Jul, Aug*]
  y-axis "Calls" 0 --> 160
  bar [26, 100, 73, 13]
  bar [13, 38, 58, 10]
```

Series: green = Received · red = Missed.


| Month | LSA $   | Inbox calls | Charged | Not charged | Review / credited | Search calls | Received | Missed |
| ----- | ------- | ----------- | ------- | ----------- | ----------------- | ------------ | -------- | ------ |
| May   | $11,006 | 72          | 27      | 45          | —                 | 39           | 26       | 13     |
| Jun   | $13,206 | 83          | 39      | 44          | —                 | 138          | 100      | 38     |
| Jul   | $14,556 | 132         | 52      | 79          | 0 / 1             | 131          | 73       | 58     |
| Aug*  | $4,233  | 24          | 7       | 12          | 4 / 1             | 23           | 13       | 10     |


Inbox 17 has no answered field. Charge status is not answered. Activities “leads” line is smaller than inbox phone calls — use inbox for call volume.

Aggregate file: [lsa-media-outcome-monthly.csv](../../../Ad Reports/exports/2026-reference/derived/lsa-media-outcome-monthly.csv)

Spend + charged May–Aug* already on Guide. Jul/Aug $ are no longer missing.

---

### 13. Contact cases MoM already wired

Source: `Contact_08-12-2026.csv` — Client creates.

#### Chart — new cases 2026

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3a1a6e"
---
xychart-beta
  title "New cases · Client Created · 2026"
  x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug*]
  y-axis "Cases" 0 --> 40
  bar [12, 14, 17, 15, 22, 36, 35, 11]
```

Series: royal = new cases.

Matches Guide Jun 36 · Jul 35 · Aug* 11.

---

## Site traffic draft — still no calendar months

Tonight filed pav.law YTD 2026-01-01 → 2026-08-13: [range-2026-01-01_to_2026-08-13](../../../Ad Reports/exports/2026-reference/ga4/pav-dot-law/range-2026-01-01_to_2026-08-13/).


| Channel        | Sessions | Engaged | Engagement rate | Avg eng sec |
| -------------- | -------- | ------- | --------------- | ----------- |
| Direct         | 3,633    | 821     | 23%             | 16          |
| Organic Search | 2,371    | 1,293   | 55%             | 45          |
| Paid Search    | 1,561    | 545     | 35%             | 23          |
| Referral       | 703      | 225     | 32%             | 25          |
| Other          | 82       | 28      | —               | —           |
| Total          | 8,350    | 2,912   | —               | —           |


Jul 17 YTD was 6,838. Direct +807 · Organic +504 · Paid +169 · Referral +17 since that pull. Paid is slow because Search ads are paused unpaid in August. Still YTD only — no calendar-month traffic acquisition. Stacked 2026 Data chart still blocked.

Pav Law - GA4 tonight twins: scrub first, then use. Strip India / Türkiye hack traffic, Cross-network / Referral spam, and fake key events. Do not use organic queries from the polluted spike window. Prefer pav.law when an identical clean pull exists.

#### What this YTD table is for

| Use | How |
| --- | --- |
| Channel mix | Share of Direct vs Organic vs Paid vs Referral on the live site |
| Engagement quality | Organic 55% engaged vs Direct 23% — Direct is volume without depth |
| Paid health under pause | Paid only +169 sessions since Jul 17 while Search is unpaid — confirms Aug quiet is funding, not “ads failed” |
| Blog / page priorities | Pair with landing-page export — photo-radar vs military depth |
| Funnel ceiling | Forms 11 YTD vs July LSA 132 calls — site is not the close path |

| Compare to | Why |
| ---------- | --- |
| Search Call details + LSA inbox | Phone demand vs site sessions |
| New cases MoM | Only after calendar-month GA4 exists — YTD cannot explain June vs July cases |
| Search $ / LSA $ | Cost per engaged session once MoM sessions exist |
| Same month prior year | YoY site growth — needs pav.law calendar months, not this YTD blob |

#### Where to get the missing useful pulls

| Need | Where |
| ---- | ----- |
| Calendar-month sessions by channel | analytics.google.com → property pav.law → Reports → Acquisition → Traffic acquisition → set each calendar month → Share → Download CSV |
| Landing MoM or refreshed YTD | Reports → Engagement → Landing page → same property · already filed Aug 13 YTD |
| Country scrub check | Reports → User → Demographic details → Country — drop India / Türkiye hack rows on Pav Law - GA4; pav.law US-heavy is the clean read |
| Engaged sessions / key events | Traffic acquisition columns already include engaged rate — do not use fake key events from unscrubbed Pav Law - GA4 |
| Stacked 2026 Data chart | One CSV per closed month Jan–Jul minimum, filed under `ga4/pav-dot-law/range-YYYY-MM-01_to_YYYY-MM-DD/` |

Until those month files exist, treat this block as YTD mix only — not MoM truth and not a case predictor.

See `[SITE-TRAFFIC-DATA-DRAFT.md](SITE-TRAFFIC-DATA-DRAFT.md)`.

---

## Do not use as MoM truth


| File                                                                                     | Problem                                                             |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Campaign report 25 / 26                                                                  | All time                                                            |
| Search keyword 32 · Ad report 11 · Location 6 · most Aug 12 Ads exports                  | All time                                                            |
| Time series May–Jul 2026                                                                 | Zeros — incomplete for current stack                                |
| Pav Law - GA4 · India / Türkiye · Cross-network / fake key events / spam organic queries | Hack + spam rows only · scrub these; keep the rest of that property |
| Fee Allocation billed vs collected                                                       | Schedule-blind · skip for owner                                     |


---

## Filing checklist

Copy to `Ad Reports/exports/` as aggregates or clean ranges only:

- [x] Time-series impr/clicks aggregates → `2026-reference/derived/ads-impr-clicks-cost-monthly.csv`
- [x] Lead source by month → `mycase/as-of-2026-08-12/lead-source-monthly.csv`
- [x] pav.law YTD through Aug 13 → `2026-reference/ga4/pav-dot-law/range-2026-01-01_to_2026-08-13/`
- [x] Channel sessions + landing top 20 derived CSVs
- [x] Owner channel efficiency May–Aug* → `derived/owner-channel-efficiency-may-aug.csv`
- [ ] Calendar-month pav.law traffic acquisition still missing
- [ ] Leave unfiled: Contact · Call details · LSA inbox · Leads_referral rows · HubSpot form rows