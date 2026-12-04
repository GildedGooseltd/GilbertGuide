# Website audit · expansion lanes · HubSpot forms & tracking

Audit date: 09/28/2026  
Live crawl: `pav.law` sitemap + key practice pages.  
Purpose: before content pass · which pages to update per Ads target · where forms/tracking are missing.

Related: [CONTENT-EXPANSION-QUALITY-CALLS.md](../../../ntguilt/campaigns/editor-import-09-28-2026-2305/CONTENT-EXPANSION-QUALITY-CALLS.md) · [HUBSPOT-CONTENT-CLEANSE.md](HUBSPOT-CONTENT-CLEANSE.md) · [seo-evidence/](seo-evidence/README.md) · [PRIORITY-04 Wave A · before 10/12](PRIORITY-04-WEBSITE-SEO.md) · AdEnhance · Priority 2 HubSpot setup.

HubSpot long-term: every page edit follows the cleanse checklist so content transfers as modules, not a WordPress pile.

Before 10/12/2026: finish Priority 4 Wave A on every Ads final in this audit · Google Automated Promotions control · one approved offer block · no retail coupons.

---

## Executive verdict

| Finding | Detail |
| --- | --- |
| Practice pages exist for most lanes | Criminal mischief · weapons · drugs · traffic · DUI · military · assault · menacing · theft/property already live |
| Biggest page gap | No student / college / parent practice or landing page · College Towns ads mostly hit `/contact/` or DUI/drug pages |
| Biggest HubSpot gap | HubSpot **form embed found only on `/contact/`** · practice pages rely on `tel:` links · no on-page form |
| Tracking base exists | GTM `GTM-N9JCCC5D` · HubSpot WordPress plugin analytics · ads tags present sitewide |
| Dual intake risk | `/contact/` also embeds MyCase contact iframe beside HubSpot form |
| College geos missing on site | No Boulder · Larimer · Weld · Jefferson · Mesa · Pueblo service-area hubs · only Adams · Arapahoe · Denver · Douglas · El Paso · Teller |

Do not invent new practice pages where strong ones exist. Update copy + add HubSpot forms first. New pages only for College/parent and missing college-corridor service areas.

---

## Map · Ads target → live pages

### Update these first · already match Ads finals / lanes

| Ads target | Best live URL | Status | Content update need | Form need |
| --- | --- | --- | --- | --- |
| Criminal Mischief AG | [/areas-of-practice/criminal-mischief/](https://pav.law/areas-of-practice/criminal-mischief/) | Live | Hire CTA · record/fee stakes · cut soft prank vibe if present | Add HubSpot form · practice=CM |
| Weapons AG | [/areas-of-practice/weapons-charges/](https://pav.law/areas-of-practice/weapons-charges/) | Live | Firearm violence defense · no CCW class hero | Add form · practice=Weapons |
| Drugs / Marijuana AGs | [/areas-of-practice/drug-charges/](https://pav.law/areas-of-practice/drug-charges/) | Live · mentions marijuana · student/college wording present | Parent block · concert/party arrest hire · possession vs distribution CTA | Add form · practice=Drugs |
| College DUI · DUI Pav | [/areas-of-practice/dui-dwai/](https://pav.law/areas-of-practice/dui-dwai/) | Live | Parent/student section · cannabis DWAI · morning-after | Add form · practice=DUI |
| Traffic / Reckless | [/areas-of-practice/traffic-offenses/](https://pav.law/areas-of-practice/traffic-offenses/) | Live · mentions concert in crawl sample | Reckless / serious ticket hire · not soft pay-ticket | Add form · practice=Traffic |
| License / Revocation | No dedicated page found | Gap | Prefer module on traffic-offenses and/or dui-dwai · DUR / DOR | Forms on parent pages |
| Vehicular Assault | No dedicated page found | Gap | Module on dui-dwai and/or assault · crash→charge | Forms on parent pages |
| Military | [/areas-of-practice/active-duty-military/](https://pav.law/areas-of-practice/active-duty-military/) | Live | Leave unless Ads finals change | Add form · practice=Military |
| General CD / contact finals | [/contact/](https://pav.law/contact/) | Live · **only page with HubSpot form id** `d0cb0897-38b3-44e2-bc6b-9495342e8c3f` | Hidden fields for campaign/AG · keep branded 719-888-7888 | Split or clone forms by lane · keep MyCase iframe decision explicit |

### Supporting pages · update second

| URL | Use for |
| --- | --- |
| [/areas-of-practice/assault/](https://pav.law/areas-of-practice/assault/) | Weapons-adjacent · fight after show · not primary Weapons URL |
| [/areas-of-practice/menacing/](https://pav.law/areas-of-practice/menacing/) | Menacing with a weapon support |
| [/areas-of-practice/theft-property-crimes/](https://pav.law/areas-of-practice/theft-property-crimes/) | CM adjacent property damage · firm EV excludes Theft mix but page exists |
| [/drug-possession-vs-distribution-charges-in-colorado-whats-the-difference/](https://pav.law/drug-possession-vs-distribution-charges-in-colorado-whats-the-difference/) | Blog support · add form CTA + UTM · link from drug-charges |
| [/areas-of-practice/dui-dwai/el-paso-teller-duis/](https://pav.law/areas-of-practice/dui-dwai/el-paso-teller-duis/) | Springs DUI depth |
| El Paso county practice clones e.g. [drug-offenses-el-paso](https://pav.law/service-areas/el-paso-county/drug-offenses-el-paso/) · [weapons-charges-el-paso](https://pav.law/service-areas/el-paso-county/weapons-charges-el-paso/) · [traffic-offenses-el-paso](https://pav.law/service-areas/el-paso-county/traffic-offenses-el-paso/) | Local proof · same form pattern · Springs heavy lanes |
| Adams / Arapahoe / Denver / Douglas practice clones for drug · DUI · weapons · traffic · theft | Front Range spill · form + UTM each |

### Create or major new · College Towns gap

| Need | Recommendation |
| --- | --- |
| Student / parent criminal defense landing | New page e.g. `/areas-of-practice/college-student-defense/` or `/parents-of-students/` · parent-first underage · links to drug-charges · dui-dwai · contact |
| College corridor geos | Service-area hubs missing for Boulder · Larimer · Weld · Jefferson · Mesa · Pueblo · or one “College towns we serve” module on the new page listing Presence cities without thin county clones first |
| Concert / rave | Do **not** create `/red-rocks-lawyer/` · add section on drug-charges + optional short blog · hire only |

### Weak / decide later

| URL | Note |
| --- | --- |
| [/free-case-consultation/](https://pav.law/free-case-consultation/) | Same hero tone as contact · **Google Calendar appointment** embed · **no HubSpot form** in crawl · either add HS form or 301/redirect paid traffic to `/contact/` with UTMs |
| [/areas-of-practice/](https://pav.law/areas-of-practice/) | Hub index · add College card when page exists · form optional |
| [/service-areas/](https://pav.law/service-areas/) | Empty-feeling H1 in crawl · expand college corridors when ready |

---

## HubSpot forms & tracking · current state

### What is already on

| Layer | Evidence |
| --- | --- |
| GTM | `GTM-N9JCCC5D` on audited pages |
| HubSpot WP plugin analytics | Comment / hs-script footprint sitewide |
| Google ads / gtag | Present on practice pages |
| HubSpot form embed | `/contact/` only · `hs-form-frame` · form id `d0cb0897-38b3-44e2-bc6b-9495342e8c3f` · region `na2` |
| Phone CTAs | Multiple `tel:` links on practice pages · branded line pattern |
| MyCase | Contact page iframe `pav-law1.mycase.com/contact_us/...` |

### What is missing for expansion quality

| Gap | Why it matters |
| --- | --- |
| No HubSpot form on drug · CM · weapons · traffic · DUI · military pages | Ads send hire traffic to pages that only offer call · missed form leads · weak HubSpot attribution |
| One generic contact form | Cannot tag practice · parent vs student · College vs NT · concert vs campus without hidden fields or cloned forms |
| free-case-consultation off HubSpot form path | Breaks “forms everywhere” and staff competition on HubSpot numbers |
| No lane-specific HubSpot numbers on site CTAs | Kate plan: new employee HubSpot numbers · competition · B2 routing · site still pushes generic tel |
| College ads → `/contact/` | No parent/student page context · higher junk / wrong expectation risk |
| Service-area college counties absent | Content/geo story weaker than Ads Presence list |
| License / vehicular lack dedicated URLs | DUI Pav AGs need on-page modules so finals are not generic only |

---

## Recommended HubSpot build · forms everywhere

Do not invent 40 unique forms. Use a small kit with hidden fields.

### Form kit

| Form | Where it goes | Hidden / visible fields |
| --- | --- | --- |
| Master Contact | `/contact/` · keep | Lead source · UTM source/medium/campaign/content · landing URL · page name |
| Practice Intake · clone or same form + hidden `practice_area` | Every practice page in the update table | practice_area · campaign · ad_group · parent_or_student |
| Parent / Student Intake | New college/parent page | parent_or_student=parent default · campus_corridor |
| After-hours / callback | Optional sticky module sitewide | same UTM set |

### Tracking everywhere checklist

1. HubSpot form on every Ads final URL before scaling that lane  
2. Hidden UTM capture on all forms · match Editor `utm_campaign` / `utm_content` already in RSA CSVs  
3. HubSpot tracking number per intake queue · new employee · competition · swap `tel:` on high-priority pages when numbers exist  
4. GTM events: form submit · tel click · by `practice_area`  
5. One source of truth: prefer HubSpot form over MyCase iframe for new paid traffic · or document why both stay  
6. Tag submitted contacts for CM · College · Weapons · Drugs · DUI Pav so signed-case scoreboard works  
7. free-case-consultation → HubSpot form or stop sending Ads there  

Aligns with Priority 2: HsVoip numbers · HsMktExpand source properties · AdEnhance forms on paid landings · Jack routing.

---

## Content pass order · after this audit

Full sprint outline now lives on Priority 4 and HsWebRebuild Project Plan:

- [PRIORITY-04-WEBSITE-SEO.md](PRIORITY-04-WEBSITE-SEO.md)
- [HsWebRebuild.md](content/projects/HsWebRebuild.md) · unpublished Project Plan · sprints A–E

Short order:

1. Add HubSpot Practice Intake form + UTM hiddens to: drug-charges · criminal-mischief · weapons-charges · traffic-offenses · dui-dwai  
2. Rewrite/add sections: parent · concert/party hire on drug-charges · parent/student on dui-dwai · hire clarity on CM/weapons/traffic · contextual cross-links per plan  
3. New College / parent page · wire College Towns finals that currently use `/contact/` where fit  
4. Modules for license/DUR and vehicular/crash on traffic + dui-dwai  
5. free-case-consultation HubSpot alignment  
6. College-corridor service-area or hub module · not 6 thin county trees on day one  
7. County clones · form embed pass in batches · El Paso first  

---

## Ads final URL cheat sheet · after web updates

| AG | Today | Better after pass |
| --- | --- | --- |
| CM | contact or none | criminal-mischief |
| Weapons | contact | weapons-charges |
| Drugs College / NT | drug-charges | drug-charges + form |
| College Criminal | contact | new college/parent page |
| College DUI | dui-dwai | dui-dwai + parent module |
| College Drugs parent RSA | drug-charges | drug-charges parent section + form |
| Traffic / License / Vehicular | dui-dwai | traffic-offenses and/or dui-dwai modules |

Do not change Editor finals until the page+form is live.

---

## Sources

- Live `page-sitemap.xml` · 143 pages · crawled 09/28/2026  
- HTML signals: hs-form-frame · GTM-N9JCCC5D · HubSpot WP plugin · MyCase iframe · Google Calendar on free-case-consultation  
- Kate locks: signed cases · fewer junk · answered calls · HubSpot numbers · parent underage · no YouTube  
- Pack finals in 2155/2255/2305/2315 RSA CSVs
