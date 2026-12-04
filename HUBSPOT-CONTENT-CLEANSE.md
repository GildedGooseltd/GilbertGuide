# HubSpot content cleanse · site data compile

Started: 09/28/2026 · evidence folder refreshed 10/01/2026  
Purpose: improve pav.law page by page while preparing every kept URL for HubSpot CMS cutover.  
Not a WordPress transfer. Clean content · URL inventory · schema · forms · then rebuild in HubSpot.

Related: [PRIORITY-04-WEBSITE-SEO.md](PRIORITY-04-WEBSITE-SEO.md) · [WEBSITE-EXPANSION-PAGE-AUDIT.md](WEBSITE-EXPANSION-PAGE-AUDIT.md) · [HsWebRebuild Project Plan](content/projects/HsWebRebuild.md) · [PAGE-INVENTORY-AUDIT.md](PAGE-INVENTORY-AUDIT.md) · [seo-evidence/](seo-evidence/README.md)

---

## Data on disk · opened 09/28–10/01/2026

Project copies under [seo-evidence/](seo-evidence/README.md) unless noted Downloads-only.

| Source | File · date | Use |
| --- | --- | --- |
| HubSpot SEO | [seo-evidence · 09/28](seo-evidence/hubspot-seo-recommendations-export-pav-law-2026-09-28.csv) · landed 09/30 · current | 407 rows · 223 HIGH · LCP/TBT/uncrawlable 53 each · brand density/headings new · Ads finals still slow |
| HubSpot SEO NTGUILT | [seo-evidence](seo-evidence/hubspot-seo-recommendations-export-ntguilt-com-2026-09-28.csv) | 30 rows · schema + speed · test/kb junk · separate site |
| HubSpot SEO archived | [seo-evidence · 06/25](seo-evidence/hubspot-seo-recommendations-export-pav-law-2026-06-25.csv) | Baseline only · 239 rows |
| Bing Performance | [seo-evidence zip](seo-evidence/https___pav.law_-Performance-on-Search-2026-09-28.zip) | Top pages · queries · devices |
| Bing / GSC Coverage | [seo-evidence zip](seo-evidence/https___pav.law_-Coverage-2026-09-28.zip) | Indexed vs not indexed · 404 / redirect mass |
| Bing AI | [AIPageStats](seo-evidence/pav.law_AIPageStatsReport_9_29_2026.csv) · [AIPerformance](seo-evidence/pav.law_AIPerformanceOverviewStats_9_29_2026.csv) | AEO citation winners |
| Bing backlinks | [ReferringDomains](seo-evidence/pav.law_ReferringDomains_9_29_2026.csv) · [ReferringAnchors](seo-evidence/pav.law_ReferringAnchors_9_29_2026.csv) | Staging pollution · full ReferringPages stays Downloads-only |
| IndexNow | [seo-evidence](seo-evidence/pav.law_IndexNowSubmittedUrls_9_29_2026.csv) | 218 Yoast submissions |
| GA4 organic | Downloads · `Google_organic_search_traffic…(6).csv` · 10/01/2026 twin · prior (5) 08/13 | Landing engagement · summarize only |
| GA4 channels + social | [SCRUBBED-REPORTING](seo-evidence/ga4-as-of-10-01-2026/SCRUBBED-REPORTING.md) · 10/01/2026 | Türkiye+India and Referral+Cross-network removed · scrubbed sessions 15,845 · Organic Social 58 · no social surge |
| GSC queries | Downloads · `Queries_Organic_Google_Search_query (5).csv` · 10/01/2026 · prior (4) 08/13 | Brand vs hire queries · not copied |
| PageSpeed lab | [report](https://pagespeed.web.dev/analysis/https-pav-law/hkppdg47dy) · 09/28/2026 11:32 PM | Mobile 33 · Desktop 71 |
| Rich Results Test | [result](https://search.google.com/test/rich-results/result?id=Fw6fSLPC_QeGTnYzeLk5Qw) · 09/28/2026 11:32 PM | 12 valid · Breadcrumb 1 · Reviews 11 · Bluehost still inside graph |
| MentionAgent AEO | [seo-evidence PDF](seo-evidence/Free AEO Checker_ AEO Score and GEO Audit for Any Page.pdf) | Homepage AEO 81 · 13/17 pass |
| AI-Advisors AEO | [seo-evidence PDF](seo-evidence/AEO Audit Tool_ Free 29-Check AI Search Audit.pdf) | Overall 69 · Tech 80 · Content 64 · Authority 57 |
| seoscore.tools | seo-evidence page 1–3 PDFs | Overall 70 · SEO 78 · AEO 68 · GEO 67 · 66 issues · title 67 chars |
| Semrush | May 2026 PDFs · Downloads · older baseline only | Site Health 86% · AI Search Health 98% · do not override Sep Bing |
| Live sitemap | Yoast · 143 pages · 33 posts · ~176 URLs | Transfer inventory ceiling |
| DNS zone | `pav.law.txt` | Bluehost NS · SPF · not a content audit |

Not site SEO: `All recommendations+2026-09-28-152321.xlsx` is Google Ads Optimization Score · Broad match suggestions · leave in Ads lane only.

Do not copy client PII from any export into the repo. Aggregates only.

---

## Verdict · what the data says

1. Indexed count collapsed. Coverage chart: ~9,979 indexed on 07/09/2026 → ~170 indexed by mid-September. Live sitemap size ~176 matches today's indexed band. Thousands of old thin URLs left the index. Ghost inventory remains: ~75k Not found 404 · ~4k redirects · ~10k crawled-not-indexed.
2. Bing clicks are polluted. ~2,951 of ~3,861 query clicks are gambling spam terms like `parmabet` / `betexper`. Brand is real. Hire-intent organic is thin.
3. Expansion Ads lanes barely rank. Parent practice pages for criminal-mischief · weapons-charges · drug-charges show impressions and ~0 Bing clicks. traffic-offenses and dui-dwai are weak vs blogs.
4. Organic winners are brand · team · topical blogs · not hire practice pages. Photo-radar blog leads AI citations. Home · Andrew · contact · U-Haul · green-card DUI blog lead engagement.
5. Entity pollution continues. Referring pages: 1,373 of 1,438 from `pqq.xnh.mybluehost.me`. Yoast JSON-LD still uses that host. Rich Results Test 09/28 confirms Breadcrumb + 11 review snippets are valid, and the same crawl still exposes Bluehost `#website` / `#organization` under WebPage `isPartOf` / publisher. Fix before AEO expansion.
6. Speed blocks conversion and HubSpot SEO scores. Mobile LCP 17.1 s · Performance 33. HubSpot SEO 09/28: 53 LCP + 53 TBT HIGH · was 40/40 in Jun. Highend + WPBakery + unused JS/CSS. Do not port that stack to HubSpot.
7. Free AEO tools agree on homepage gaps even when scores look OK. MentionAgent 81 · AI-Advisors 69 · seoscore overall 70. Shared fails: no FAQPage / HowTo · thin author E-E-A-T · title too long · incomplete Organization fields · not enough short answer blocks under H2s. Strengths: llms.txt live · AI crawlers allowed · JSON-LD present · readable HTML without JS.
8. GA4 10/01/2026 scrubbed web activity: Türkiye + India and Referral + Cross-network are out of reporting. Scrubbed channel sessions 15,845 · US active users 22,209. Organic Social still tiny at 58 · platform hosts ~49. Vs 08/13 clean `pav.law` Organic Social 20 · small absolute rise only. Trust Direct · Organic Search · Paid Search · phone_click / form_submit only.

---

## AEO / GEO free-tool findings · homepage · 09/28/2026

| Tool | Score | Keep for HubSpot page modules |
| --- | --- | --- |
| MentionAgent | 81 · 13/17 | FAQPage or HowTo · author markup · paragraph under every H2 · already has llms.txt + AI bots allowed |
| AI-Advisors | 69 · T80 / C64 / A57 | FAQ sections + FAQPage · Organization description · foundingDate · hasOfferCatalog · Person/author · outbound citations |
| seoscore.tools | Overall 70 · SEO 78 · AEO 68 · GEO 67 | Title ≤60 chars · FAQ/Q&A blocks · Key Takeaways · fewer hidden/display:none words · cite sources · skip vendor Auto-Fix plugins |

Do not buy or install SEO Autopilot / Claude auto-fix plugins. Apply the checklist by hand into plain content that HubSpot can host.

Shared AEO page-pass adds:

1. Question H2s with a 40–120 word answer paragraph immediately under each  
2. FAQ module + FAQPage JSON-LD after Yoast entity URLs are on pav.law  
3. Visible author · Person schema for Andrew on attorney/practice pages  
4. Title under ~60 characters · no emoji scales  
5. Organization description on pav.law · not Bluehost  

---

## HubSpot transfer rules · every page pass

Apply these while editing WordPress now so the move is copy-and-module, not archaeology.

| Rule | Do | Do not |
| --- | --- | --- |
| Intent | One primary hire or FAQ intent per URL | Stuff every practice + every county on one page |
| Structure | One H1 · short intro · sections with H2 questions · FAQ · form CTA · related links | Multiple H1 · empty hero · WPBakery junk rows |
| Copy | Plain paragraphs Kate can paste into HubSpot rich text or modules | Shortcodes · Divi/Highend widgets · "click here" |
| Meta | One title ≤ ~60 chars · one meta description · og matches | Duplicate meta · emoji titles · staging URLs |
| Schema | Organization / WebSite / WebPage ids on `https://pav.law` | Bluehost staging ids · PLLC name unless Kate locks it for public |
| Forms | HubSpot Practice Intake + hidden UTMs | MyCase as primary paid path · call-only practice pages |
| Locations | Keep-list counties only · Springs/El Paso · Denver · Arapahoe · Jefferson · Douglas · Boulder · Pueblo · Adams · Teller | New thin city clones · laundry lists of unused counties |
| Modules | Reusable blocks: Hire CTA · Parent/student · License/DUR · Event/drug · FAQ · Form | Page-unique plugin embeds that HubSpot cannot host |
| URL fate | Tag KEEP · REWRITE · PRUNE · REDIRECT before edit | Migrate everything "just in case" |
| Offers / promos | Wave A offer bank only · same block on Ads finals · Andrew-approved | % off · coupon codes · holiday sales Google can scrape into Automated Promotions |
| Speed | HubSpot themes · deferred scripts · compressed images | Port Highend / js_composer / font stacks wholesale |

---

## URL fate buckets · first cut

### KEEP · rewrite for Ads + HubSpot first

| URL | Why | Cleanse focus |
| --- | --- | --- |
| `/` | Brand · AI citations · most clicks | Duplicate meta · schema pav.law · title ≤60 · FAQ module · hero speed · one description |
| `/contact/` | Only live HubSpot form today | UTM hidden fields · demote MyCase · test submits |
| `/areas-of-practice/drug-charges/` | Ads Drugs lane · 0 Bing clicks · impressions exist | Parent · event/rave · possession CTA · form · AEO H2s |
| `/areas-of-practice/criminal-mischief/` | Ads CM · 0 clicks | Hire CTA · form · link theft |
| `/areas-of-practice/weapons-charges/` | Ads Weapons · 0 clicks | Firearm defense · form · link assault/menacing |
| `/areas-of-practice/traffic-offenses/` | Ads Traffic · 1 click | License/DUR/points/CDL modules · form |
| `/areas-of-practice/dui-dwai/` | Ads DUI · multi H1 in HS SEO · weak clicks vs impr | Single H1 · parent/student · cars/license · form |
| `/areas-of-practice/active-duty-military/` | Live HS Military · real clicks | Form · shorten title if flagged |
| `/areas-of-practice/domestic-violence/` | Organic engaged sessions | Form · keep hire tone · HubSpot later |
| `/team/andrew-brown/` | Brand + AI citations | Single H1 · speed · no blank sections |
| College/parent NEW | Gap · 0 college URLs in Bing Pages | Create parent-first · then HubSpot native |

### KEEP · support · second wave

| URL | Note |
| --- | --- |
| Assault · menacing · theft-property | Cross-links from Weapons/CM |
| Possession vs distribution blog | Drug support · add form CTA |
| Green-card DUI · photo-radar · U-Haul blogs | Traffic magnets · add hire CTA + form · do not make Ads finals |
| El Paso / Arapahoe / Denver / Douglas / Adams practice clones on keep-list | Form + prune fluff · same body modules as parent |
| Warrants · CDL · probation | Organic proof · form later |

### PRUNE or REDIRECT · before HubSpot

| Pattern | Action |
| --- | --- |
| Thin city clones off keep-list · Fountain · Victor · Manitou · Lone Tree · Highlands Ranch · Parker · Englewood · Centennial · Aurora · Littleton unless Kate keeps a named one | Redirect to county hub or parent practice |
| Blank pages flagged by HubSpot SEO · Romina · Gabriel · Littleton clone | Fill or redirect · do not migrate empty |
| Duplicate SA story / unwanted-contact path variants | One canonical URL · 301 the rest |
| `http://pav.law/` duplicate in HS SEO | Force HTTPS only |
| free-case-consultation without HubSpot form | Add form or stop Ads · decide before migrate |
| Ghost 404 inventory ~75k | Export URL list from Coverage · mass 410/404 cleanup · sitemap only live KEEP set |
| Staging `mybluehost.me` public URLs | 301 all to matching pav.law · kill crawl of staging |

### Do not create for HubSpot

Venue microsites · Red Rocks lawyer · YouTube hub · every CO county · duplicate Andrew PLLC naming on instruments.

---

## Page pass checklist · use on every KEEP URL

1. Fate tag: KEEP / REWRITE / PRUNE / REDIRECT  
2. Primary intent one line  
3. Strip to plain outline: H1 · H2s · FAQ · CTAs · links  
4. One meta title · one meta description · og aligned  
5. HubSpot form or explicit call-only decision  
6. Related links ≥3 practice · 1 hub · 1 contact  
7. Location mentions only keep-list  
8. No Bluehost / staging / shortcode residue  
9. Image: descriptive filename · alt · width/height · compressed  
10. HubSpot module map: which sections become which modules later  
11. Mark done in this file's tracker when finished  

---

## Tracker · first batch

| URL | Fate | Status | HubSpot modules planned |
| --- | --- | --- | --- |
| `/` | REWRITE dual | Sprint 0 tech open · content later | Hero · trust · practice grid · form CTA · FAQ · rebuild twin in HubSpot same pass |
| `/contact/` | REWRITE dual | Form test open | Form · phone · map optional |
| drug-charges | REWRITE dual | Queued Sprint A/B | Parent · EventDrug · FAQ · Form |
| criminal-mischief | REWRITE dual | Queued | Hire · FAQ · Form |
| weapons-charges | REWRITE dual | Queued | Hire · FAQ · Form |
| traffic-offenses | REWRITE dual | Queued | License · FAQ · Form |
| dui-dwai | REWRITE dual | Queued · fix multi H1 | Parent · License · Cars · FAQ · Form |
| active-duty-military | REWRITE dual | Form first | Form · FAQ |
| college/parent NEW | CREATE dual | Not started · prefer HubSpot-first | ParentHero · SchoolImpact · Form · Related |
| Thin clones off keep-list | PRUNE | Not started | n/a · redirects only |

---

## Sprint sequence · cleanse-aware

0. Tech: duplicate meta · Bluehost schema → pav.law · PageSpeed blockers listed · spam query / hack residue review with Bing+GSC  
1. Coverage cleanup plan: export 404 sample · stop staging crawl · sitemap = KEEP only  
2. Contact form test · then forms on Ads practice finals  
3. Page-by-page dual pass · WordPress REWRITE for live traffic + HubSpot rebuild of the same outline in the same sprint · start with Ads finals  
4. Cross-links · deep-link Ads on WP live and HubSpot drafts  
5. College/parent create · HubSpot-first when possible  
6. Prune location laundry + redirect map for HubSpot  
7. DNS / SEO cutover when Priority 2 is ready · HubSpot already holds cleansed pages  

Proposal pricing: [PRIORITY-04-WEBSITE-SEO.md](PRIORITY-04-WEBSITE-SEO.md) · full dual-track card $27,600 · wave packs $3,600–$4,500 · forms-only $2,200–$2,800.  

---

## PageSpeed snapshot · homepage · 09/28/2026

| | Mobile | Desktop |
| --- | --- | --- |
| Performance | 33 | 71 |
| Accessibility | 75 | 77 |
| Best Practices | 96 | 96 |
| SEO | 85 | 85 |
| FCP | 6.8 s | 0.7 s |
| LCP | 17.1 s | 3.3 s |
| TBT | 1,150 ms | 210 ms |
| CLS | 0 | 0.029 |
| Field CrUX | No data | No data |

Top lab drains: render-blocking Highend/WPBakery CSS · unused JS ~376–499 KiB · unused CSS ~187 KiB · payload ~2.6–2.9 MB · HubSpot `collectedforms.js` on load. Fix entity + meta first. Heavy theme surgery is HubSpot rebuild territory unless a cheap WP defer helps Ads pages now.

---

## Still useful pulls · not blocking this compile

- Fresh GSC Performance + Pages after Sep if Kate wants Google-only hire query view without Bing spam  
- Coverage URL examples for top 404 patterns  
- Screaming Frog or HubSpot website crawl after Sprint 0  
- Re-run MentionAgent / AI-Advisors / seoscore after FAQ + schema + title fixes  

Older May Semrush and May Bing zips are baseline only. Ads Optimization Score xlsx from 09/28 is not a site report.
