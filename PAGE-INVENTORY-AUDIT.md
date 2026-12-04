# Pav Law page inventory audit

Date: 09/28/2026 · evidence refresh 10/01/2026  
Sources: Bing Performance 09/28 · GA4 organic 08/13 · IndexNow · HubSpot SEO 09/28 current · Jun 25 archived · Referring domains · Priority 4 · [HUBSPOT-CONTENT-CLEANSE](HUBSPOT-CONTENT-CLEANSE.md) · [seo-evidence/](seo-evidence/README.md) · AdEnhance lanes  
Live Yoast sitemap earlier today: ~143 pages + 33 posts. Export graph is larger because of ghosts.

Related: [PRIORITY-04-WEBSITE-SEO.md](PRIORITY-04-WEBSITE-SEO.md) · [HUBSPOT-CONTENT-CLEANSE.md](HUBSPOT-CONTENT-CLEANSE.md) · [WEBSITE-EXPANSION-PAGE-AUDIT.md](WEBSITE-EXPANSION-PAGE-AUDIT.md)

---

## Audit verdict


| Bucket                | Count in export graph | Why and impact                                                                                                                                                                                                                                                                                                                             |
| --------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Plugin / ghost junk   | ~468                  | These URLs are theme and plugin leftovers such as `/item/#####`, Elementskit megamenu, shop stubs, and query junk. They should be deleted or returned as gone, kept out of sitemaps, and never rebuilt on HubSpot. Impact: a much smaller crawl for Google and Bing, faster pages, and a HubSpot site that is not loaded with dead weight. |
| Taxonomy              | ~35                   | Category, tag, author, and team-category archives are not hire pages. Mark them noindex, drop them from the sitemap, and do not migrate them. Impact: search engines spend less time on thin archive URLs and more on pages that can convert.                                                                                              |
| Real content URLs     | ~294                  | This is the pool of real pages and posts after junk is removed. Each row below assigns a fate so Pav Law knows what to keep, improve, or cut. Impact: a clear inventory instead of migrating the whole WordPress graph by default.                                                                                                         |
| UPDATE dual-track now | ~12–15 core           | These are the hire and Ads landings that already carry paid or strong organic demand. Cleanse them on WordPress and rebuild the same outlines on HubSpot in one pass. Impact: better conversion and SEO on the URLs that waste media when they are weak, and HubSpot drafts ready for cutover without a second full rewrite.               |
| KEEP-LIGHT            | ~196                  | These pages already earn traffic or sit on the geo keep-list, but they are not first-wave dual rebuilds. Keep them live, add light CTAs or forms later, and do not spend dual-track budget on them yet. Impact: protect organic magnets and county hubs while budget stays on the UPDATE set.                                              |
| PRUNE content         | ~63                   | Thin city clones, empty county fillers, and dead stubs dilute the site. Redirect useful ones to a county hub or parent practice page, and remove the rest. Impact: cleaner search results, fewer competing URLs, and less content HubSpot must host or maintain.                                                                           |
| FIX-OR-DROP           | 1                     | `/free-case-consultation/` either gets a HubSpot form and stays in the paid path, or Ads stop sending traffic there. Do not rebuild a formless twin. Impact: every paid click lands on a page that can capture a lead or hand off to a tracked call.                                                                                       |


Traffic is concentrated on home · photo-radar blog · Andrew · contact · U-Haul · rename · Casey · green-card DUI blog. Ads expansion practice parents drug · CM · weapons have impressions and almost no organic clicks. They stay UPDATE because of paid plan, not organic proof.

Speed win: removing plugin ghosts + city clones + taxonomy from crawl and from the theme menu shrinks what HubSpot must ever host. Do not port `/item/` or Elementskit.

---

## What is getting traffic · top organic

Bing organic clicks · GA4 sessions from latest exports where available.


| Path                                                                                  | Bing clicks | GA sessions | Action                                    |
| ------------------------------------------------------------------------------------- | ----------- | ----------- | ----------------------------------------- |
| `/`                                                                                   | 3,503       | 33,196      | UPDATE now                                |
| `/denver-ramping-up-photo-radar-enforcement-what-colorado-drivers-should-know/`       | 633         | 789         | KEEP-LIGHT · CTA only                     |
| `/team/andrew-brown/`                                                                 | 284         | 308         | UPDATE now                                |
| `/contact/`                                                                           | 166         | 3,373       | UPDATE now                                |
| `/can-i-be-arrested-for-returning-a-u-haul-vehicle-late/`                             | 118         | 153         | KEEP-LIGHT · CTA only                     |
| `/andrew-brown-law-is-now-pav-law/`                                                   | 111         | 137         | KEEP-LIGHT                                |
| `/can-a-dui-or-dwai-conviction-affect-your-green-card-status/`                        | 95          | 139         | KEEP-LIGHT · CTA only                     |
| `/team/casey-dinaro/`                                                                 | 91          | 91          | KEEP-LIGHT                                |
| `/ppir-program-suspended/`                                                            | 41          | 62          | KEEP-LIGHT · CTA only                     |
| `/dont-let-a-dv-conviction-ruin-your-career/`                                         | 10          | 495         | KEEP-LIGHT · CTA only                     |
| `/areas-of-practice/domestic-violence/`                                               | 2           | 15,232      | UPDATE now                                |
| `/areas-of-practice/warrants/`                                                        | 32          | 49          | KEEP-LIGHT                                |
| `/deferred-judgments-colorado/`                                                       | 29          | 44          | KEEP-LIGHT · CTA only                     |
| El Paso warrants county                                                               | 31          | 40          | KEEP-LIGHT                                |
| `/areas-of-practice/`                                                                 | 7           | 314         | KEEP-LIGHT                                |
| `/areas-of-practice/dui-dwai/`                                                        | 4           | 826         | UPDATE now                                |
| `/areas-of-practice/active-duty-military/`                                            | 13          | 42          | UPDATE now                                |
| `/areas-of-practice/protection-orders/`                                               | 5           | 877         | KEEP-LIGHT · CTA                          |
| `/areas-of-practice/misdemeanor-charges/`                                             | 23          | 34          | KEEP-LIGHT · CTA                          |
| `/areas-of-practice/assault/`                                                         | 3           | 77          | KEEP-LIGHT · CTA                          |
| `/areas-of-practice/sex-crimes/sexual-assault/`                                       | 1           | 98          | KEEP-LIGHT · CTA                          |
| `/areas-of-practice/sexual-assault/andrews-story-of-being-falsely-accused-of-sexual-assault/` | 6    | 96          | KEEP-LIGHT · CTA                          |
| `/areas-of-practice/felony-charges/`                                                  | 2           | 39          | KEEP-LIGHT · CTA                          |
| `/areas-of-practice/traffic-offenses/`                                                | 1           | 46          | UPDATE for paid / expansion               |
| `/areas-of-practice/drug-charges/`                                                    | 0           | 25          | UPDATE for paid / expansion               |
| `/areas-of-practice/weapons-charges/`                                                 | 0           | 8           | UPDATE for paid / expansion               |
| `/areas-of-practice/criminal-mischief/`                                               | 0           | 7           | UPDATE for paid / expansion               |
| `/understanding-protection-orders-in-colorado-types-process-and-how-pav-law-can-help` | 0           | 183         | UPDATE · rewrite to convert · high Bing impr |
| `/colorado-dui-vs-dwai-what-is-the-difference`                                        | 0           | 26          | MERGE into DUI parent                     |
| `/colorado-misdemeanor-charges`                                                       | 0           | 28          | MERGE into practice misdemeanor           |
| `/sealing-criminal-records-in-colorado`                                               | 0           | 9           | LATER                                     |
| `/areas-of-practice/robbery/`                                                         | 0           | 6           | NO · do not keep in focus                 |
| `/felony-charges-colorado/`                                                           | 0           | 16          | NO · do not keep in focus                 |
| `/website-disclaimer/`                                                                | 0           | 9           | REQUIRED · keep one legal page            |
| `/5-miranda-myths-every-colorado-resident-should-know/`                               | 0           | 10          | NO · do not keep in focus                 |
| `/what-is-the-legal-limit-in-colorado/`                                               | 0           | 5           | NO · do not keep in focus                 |
| `/free-case-consultation/`                                                            | 0           | 9           | FIX-OR-DROP · form or stop Ads            |


## HOLD decisions


| # | Decision | Path                                                                                         | Note                                              |
| - | -------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 1 | update   | `/understanding-protection-orders-in-colorado-types-process-and-how-pav-law-can-help`        | Rewrite so impressions turn into clicks and leads |
| 2 | merge    | `/colorado-dui-vs-dwai-what-is-the-difference`                                               | Fold into `/areas-of-practice/dui-dwai/`          |
| 3 | merge    | `/colorado-misdemeanor-charges`                                                              | Fold into practice misdemeanor                    |
| 4 | later    | `/sealing-criminal-records-in-colorado`                                                      | Possible magnet · low engaged · revisit later     |
| 5 | no       | `/areas-of-practice/robbery` · felony-charges-in-colorado · colorado-warrants duplicate path | Thin practice · no Ads lane · do not migrate      |
| 6 | required | Website disclaimer                                                                           | Keep one legal page · not a marketing dual rebuild |
| 7 | no       | Miranda myths · legal limit blogs                                                            | Low · optional · do not migrate                   |


---

## KEEP-LIGHT

**Traffic magnets:** photo-radar · U-Haul · green-card DUI · rename · PPIR · deferred judgments · express consent · DV career blog · possession-vs-distribution · DUI law changes 2026

**Organic practice proof:** warrants · CDL · misdemeanor · probation · protection orders · sex-crimes hub · mail-fraud · practice index · reviews

**Keep-list county hubs and practice clones that already show Bing/GA engagement:** El Paso · Arapahoe · Douglas · Adams · Teller 

---

## PRUNE · remove or 301 · do not migrate to HubSpot

### A · Plugin / ghost junk · ~468 URLs

Patterns: `/item/#####` · `/elementskit-content/...` · `/shop/...` · `/v=...` · `/contents/event/...` · megamenu dynamic content.

Action: trash in WP if still published · 410 or 404 · remove from menus · never IndexNow · never HubSpot. Biggest crawl and speed drag after theme CSS/JS.

### B · Taxonomy · ~35

`/category/` · `/tag/` · `/author/` · `/team_categories/` · `/team_member_category/`

Action: noindex · exclude from sitemap · do not migrate.

### C · City clones · zero useful organic · 301 to county hub or parent practice


| Path                                                        | Redirect target idea                            |
| ----------------------------------------------------------- | ----------------------------------------------- |
| Arapahoe Aurora / Centennial / Englewood / Littleton lawyer | `/service-areas/arapahoe-county/`               |
| Douglas Highlands Ranch / Lone Tree                         | `/service-areas/douglas-county/`                |
| El Paso Fountain / Security-Widefield                       | `/service-areas/el-paso-county/` or Springs hub |
| Teller Woodland Park                                        | `/service-areas/teller-county/`                 |


Also prune thin felony/misdemeanor/white-collar county fillers with no traffic. Keep warrants / DUI / drug / traffic / DV / protection clones on keep-list counties when they show engagement.

### D · Dead stubs / duplicates

`/contact-2` · `/contact-old` · `/home` · `/areas-of-practice-old` · `/blog-3` · `/blog-4` · `/client-reviews` · orphan city URLs at root · `/fountain-criminal-defense-lawyer` · `/aurora-criminal-defense-lawyer` · shop/reserve/toyu junk

### E · FIX-OR-DROP

`/free-case-consultation/` · add HubSpot form or stop sending Ads · do not dual-build a formless twin.

---

## Crosswalk · plans vs traffic


| Plan source              | Says                                                                  | Audit result                                                            |
| ------------------------ | --------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Priority 4 Ads finals    | Update drug · CM · weapons · traffic · DUI · military · contact       | Confirmed UPDATE · organic weak except DUI/military light               |
| Priority 4 geo keep-list | El Paso Denver Arapahoe Jefferson Douglas Boulder Pueblo Adams Teller | Keep hubs · prune city clones · Jefferson/Boulder/Pueblo thin in export |
| AdEnhance / cleanse      | College/parent new · no venue microsites                              | Still missing · CREATE                                                  |
| PageSpeed / AEO          | Homepage heavy · FAQ · title                                          | Homepage UPDATE first                                                   |
| Coverage collapse        | ~170 indexed vs ghosts                                                | Align sitemap to KEEP+UPDATE only                                       |
| Dual-track pricing       | WP + HubSpot per page                                                 | Only UPDATE + CREATE in first waves · not all KEEP-LIGHT                |


---

---

## HubSpot SEO refresh

File: [seo-evidence/hubspot-seo-recommendations-export-pav-law-2026-09-28.csv](seo-evidence/hubspot-seo-recommendations-export-pav-law-2026-09-28.csv) · 407 rows · 223 HIGH · replaces Jun 25 for site work. Index: [seo-evidence/README.md](seo-evidence/README.md).


| Theme                                     | Count                                        | Implication                                                                                                   |
| ----------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| LCP · TBT · uncrawlable anchors           | 53 each                                      | Theme/plugin weight · same on Ads finals and city clones · prune clones · rebuild KEEP on HubSpot light theme |
| Brand mention density · brand in headings | 51 · 49                                      | LOW priority copy nits · do on dual UPDATE pages only                                                         |
| Server response time                      | 20                                           | Hosting/Bluehost · improves with HubSpot cutover                                                              |
| Blank pages                               | 3                                            | Romina · Gabriel · colorado-warrants duplicate path · fill or PRUNE                                           |
| Multi / single H1                         | Andrew · Casey · America · service-areas hub | Fix on UPDATE/KEEP-LIGHT team + hubs                                                                          |
| [http://pav.law/](http://pav.law/)        | 1                                            | Force HTTPS                                                                                                   |


Ads finals still HIGH for speed: drug · weapons · traffic · dui · military · contact. Aligns with dual-track UPDATE list.

NTGUILT export same day: 30 rows · duplicate meta · missing Website/Organization schema · `/test` junk · separate site.

---

