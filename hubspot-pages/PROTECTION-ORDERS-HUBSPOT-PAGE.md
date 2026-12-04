# HubSpot Page And WordPress Revision Pack: Protection Order Defense

As of 11/20/2026. Dual-track conversion upgrade for live WordPress `/areas-of-practice/protection-orders/` today and full page build for the new Pav Law HubSpot CMS website.

Live WordPress page audited: https://pav.law/areas-of-practice/protection-orders/
Live HubSpot Portal ID: `246206963`
Live HubSpot Region: `na2`
Ads Final URL for `HS: Protection Order`: `Protection Order Defense`

Readability locks for public copy: short paragraphs of 2 to 3 sentences, plain English with no statute section numbers on the public page, no outcome promises, no fee dollar ranges, single H1, phone and Protection Order Intake Form above the fold on mobile and desktop, accused-side defense positioning throughout, and zero new WordPress plugins.

---

## Part 1: New HubSpot Protection Order Intake Form Spec

Build a dedicated short form in HubSpot so respondents served with a civil restraining order or criminal mandatory protection order convert directly on the page without bouncing to `/contact/` or losing Google Ads UTM parameters.

### Form Name And Settings

| Setting | Value |
| --- | --- |
| Form name | `Protection Order Intake Form` |
| Portal and region | Portal `246206963`, region `na2` |
| Button text | `Request Confidential Protection Order Review` |
| Inline thank-you message | `We received your confidential request. Do not contact the protected party or reply to their messages before speaking with an attorney. If your permanent hearing is coming up soon, call 719-888-7888 now.` |
| Follow-up automation | Held on [HS-PHASE-2.md](../HS-PHASE-2.md) for later HubSpot updates |

### Form Fields: Keep To 5 Visible Fields

| Order | Field Label | HubSpot Property | Required | Notes |
| --- | --- | --- | --- | --- |
| 1 | First Name | `firstname` | Yes | Standard contact field |
| 2 | Phone Number | `phone` | Yes | Mobile keypad friendly, fastest callback path |
| 3 | Email | `email` | Yes | Match key for HubSpot contact deduplication |
| 4 | Type Of Protection Order | `pl_po_order_type` or custom single-select dropdown | Yes | Title Case options: `Criminal Mandatory Protection Order`, `Temporary Civil Restraining Order`, `Permanent Protection Order Hearing`, `Alleged Protection Order Violation`, `Modify Or Dismiss An Order` |
| 5 | Court Date, County, Or Short Summary | `message` or multi-line intake note | No | Optional so urgent overnight visitors still submit |

### Hidden Pre-Set Fields On The Same Form

| Field | HubSpot Property | Hidden Value Or Behavior |
| --- | --- | --- |
| Case Type | `pl_issue_category` / `Case Type` | Hidden, pre-filled default: `PPO` or `Protection Order` matching your live HubSpot `Case Type` dropdown value |
| UTM Source | `utm_source` | Hidden, blank default so HubSpot captures `?utm_source=` from the URL |
| UTM Medium | `utm_medium` | Hidden, blank default |
| UTM Campaign | `utm_campaign` | Hidden, blank default |
| UTM Content | `utm_content` | Hidden, blank default |
| UTM Term | `utm_term` | Hidden, blank default |

### How To Build The Form In HubSpot

1. In HubSpot, open Marketing > Forms > Create form > Form editor > Start from scratch.
2. Rename the form to `Protection Order Intake Form`.
3. Add the 5 visible fields above and set `Type Of Protection Order` with the 5 Title Case dropdown options.
4. Add `Case Type` / `pl_issue_category`, toggle Make this field hidden, and set the default value to `PPO` or `Protection Order` to match your live CRM dropdown option.
5. Add the 5 hidden UTM properties if they exist on Contact, or leave them off until the later HubSpot automation pass and rely on HubSpot `Original Source` and `Conversion Page`.
6. Update the submit button label and thank-you message from the table above.
7. Click Publish, click Share, copy the new `data-form-id` UUID, and paste it into the embed snippet below.

### Ready-To-Paste HubSpot Embed Code

Replace `PASTE-NEW-PO-FORM-ID-HERE` with the published UUID from HubSpot. This matches the exact working script pattern already live on `pav.law/contact/`.

```html
<div id="po-case-form" class="pav-po-form-card">
  <h3>Request A Confidential Protection Order Review</h3>
  <p>Served with a restraining order or criminal no-contact order? Call <a href="tel:+17198887888">719-888-7888</a> or submit the private form below.</p>
  <script src="https://js-na2.hsforms.net/forms/embed/246206963.js" defer></script>
  <div class="hs-form-frame" data-region="na2" data-form-id="PASTE-NEW-PO-FORM-ID-HERE" data-portal-id="246206963"></div>
</div>
```

---

## Part 2: Conversion Audit Of Live WordPress Protection Orders Page

Audited directly from live `https://pav.law/areas-of-practice/protection-orders/` on 11/20/2026.

| Finding On Live Page | Why It Costs Conversions | WordPress Fix Today | New HubSpot Site Fix |
| --- | --- | --- | --- |
| Zero forms on the page | Overnight, work-hours, and discreet visitors cannot submit without leaving the page | Embed `Protection Order Intake Form` above the fold using a native WordPress Custom HTML block | Native HubSpot form module in hero split |
| Live H2 section `Helping Petitioners Request Civil Protection Orders` plus petitioner mention in meta description | Pav Law Google Ads target the accused respondent side; petitioner copy attracts unqualified filing calls and dilutes defense authority | Remove or move the `Helping Petitioners` block off this paid landing page and update Yoast meta description to accused-side defense | Dedicated accused-side defense page only, zero petitioner pitch |
| Header and sidebar buttons append `?utm_source=header` and `?utm_source=sidebar` to `/contact/` | Overwrites incoming Google Ads UTMs whenever a visitor clicks out to the form | Point mid-page buttons to `#po-case-form` and keep visitors on the page | Native on-page form and clean UTM-preserving header links |
| Zero mention of 4.9 Google rating or 145+ client reviews | Paid visitors served with an order look for fast credibility before calling | Add a short 4.9-star / 145+ review trust strip directly under the H1 | Dedicated Reviews and Trust module |
| Title tag includes scales emoji `⚖️` and mixes petitioner language | Looks informal in legal search results and weakens accused-side relevance | Update Title and Meta in Yoast SEO box on the page | Clean HubSpot Page SEO Title and Meta |
| Broken nav link `/?page_id=6814` on Client Reviews | Sends trust-checking leads to a broken URL | Fix in Appearance > Menus when updating site nav | Clean HubSpot global header menu |
| No sticky mobile Call + Form bar | Mobile readers scroll through 14 H2 sections without a persistent tap-to-call bar | Add shared CSS mobile bar under Appearance > Customize > Additional CSS, shared with the DV page | Global HubSpot theme mobile sticky footer bar |
| 14 long H2 sections before the final CTA | Dense essay layout buries the 14-day permanent hearing clock and immediate action steps | Trim into shorter scan sections and put the form and urgent warning box at the top | Modular HubSpot layout with scannable cards and FAQ accordion |
| Bluehost staging domain residue in schema and page markup | Hurts local SEO trust and entity clarity | Leave full schema cleanup for HubSpot cutover | Clean `https://pav.law` Organization, LegalService, and FAQPage schema |

---

## Part 3: How To Make These Updates In WordPress Without New Plugins

Unlike the Domestic Violence page which uses WPBakery, live `/areas-of-practice/protection-orders/` is built with the standard WordPress Block Editor. Use only verified WordPress admin menus already on your site and add zero new plugins.

### Step 1: Open The Page In WordPress Block Editor

1. Log in to `https://pav.law/wp-admin/`.
2. In the left menu, click Pages > All Pages.
3. Search for `Protection Orders` and click Edit.

### Step 2: Add The Hero Trust Line And HubSpot Form Above The Fold

1. Click right below the opening H1 and short intro paragraph, then click the blue `+` Add Block button.
2. Choose `Custom HTML` from the block picker.
3. Paste the `Ready-To-Paste HubSpot Embed Code` from Part 1 with your published `Protection Order Intake Form` UUID.
4. Click Preview on that Custom HTML block to confirm the form renders cleanly.

### Step 3: Remove Petitioner Copy And Point Mid-Page Buttons To The On-Page Form

1. Scroll to the `Helping Petitioners Request Civil Protection Orders` heading block and its bullet list block. Click the three-dot block menu and remove those blocks from this paid defense landing page so the page speaks exclusively to people defending against or modifying a protection order.
2. Click each mid-page button block that currently links to `/contact/` or `/contact/?utm_source=...` and change the button link URL to `#po-case-form`.
3. Confirm the phone link reads `tel:+17198887888` so mobile taps dial immediately.

### Step 4: Clean Up The Title Tag And Meta Description In Yoast SEO

1. Scroll below the Block Editor content area to the Yoast SEO panel.
2. Replace the SEO Title with: `Colorado Protection Order Defense Lawyer | Pav Law`
3. Replace the Meta Description with: `Served with a Colorado restraining order or criminal no-contact order? Defend your rights before your permanent hearing. Call Pav Law at 719-888-7888.`
4. Click Update in the top right corner of WordPress.

### Step 5: Add Clean Form Card Styling And Shared Mobile Sticky Bar

If you already added the mobile sticky bar CSS from [DOMESTIC-VIOLENCE-HUBSPOT-PAGE.md](DOMESTIC-VIOLENCE-HUBSPOT-PAGE.md), you only need to add `.pav-po-form-card` styling alongside `.pav-dv-form-card` in Appearance > Customize > Additional CSS, then add one Custom HTML block at the bottom of the Protection Orders page for the sticky bar links.

1. In WordPress admin left menu, click Appearance > Customize > Additional CSS.
2. Paste this CSS and click Publish:

```css
.pav-po-form-card {
  background: #f8f9fc;
  border: 2px solid #1e3a8a;
  border-radius: 10px;
  padding: 20px;
  margin: 18px 0 24px;
}
.pav-po-form-card h3 {
  margin-top: 0;
  color: #1e3a8a;
}
.pav-mobile-sticky-bar {
  display: none;
}
@media (max-width: 768px) {
  .pav-mobile-sticky-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 9999;
    display: flex;
    gap: 8px;
    padding: 10px 12px;
    background: #1e3a8a;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
  }
  .pav-mobile-sticky-bar a {
    flex: 1;
    text-align: center;
    padding: 12px 10px;
    border-radius: 6px;
    font-weight: 700;
    text-decoration: none;
    font-size: 15px;
  }
  .pav-sticky-call {
    background: #ffffff;
    color: #1e3a8a;
  }
  .pav-sticky-form {
    background: #c45c26;
    color: #ffffff;
  }
  body {
    padding-bottom: 68px;
  }
}
```

3. At the bottom of the Protection Orders page, add one `Custom HTML` block containing:

```html
<div class="pav-mobile-sticky-bar">
  <a class="pav-sticky-call" href="tel:+17198887888">Call 719-888-7888</a>
  <a class="pav-sticky-form" href="#po-case-form">24/7 Case Form</a>
</div>
```

### Step 6: Required UTM Test Gate Before Turning On `HS: Protection Order`

1. Open an incognito browser window and visit:
   `https://pav.law/areas-of-practice/protection-orders/?utm_source=google&utm_medium=cpc&utm_campaign=hs_protection_order_test`
2. Submit 1 test entry in `Protection Order Intake Form` using a non-client test email.
3. Open HubSpot CRM > Contacts, confirm the test contact appears with `Case Type` pre-filled and the conversion URL containing `utm_source=google`, then delete the test contact.
4. Once that test row lands cleanly, turn `HS: Protection Order` on alongside `HS: DV Defense`.

---

## Part 4: Drafted Content Revisions For Copy-Paste

These sections work immediately on WordPress today and carry straight into the new HubSpot CMS page.

### Hero Section And Trust Strip

H1:
Colorado Protection Order Defense Lawyer

Lead Copy:
Served with a temporary restraining order or hit with a mandatory criminal no-contact order in Colorado? A protection order can lock you out of your home, bar contact with your children, strip your firearm rights, and show up on background checks before you ever get your side heard. Pav Law defends respondents across Colorado Springs, Denver, Arapahoe, Jefferson, Douglas, Adams, Boulder, Pueblo, and Teller counties.

Direct Call Line:
Speak Directly With Our Defense Team: 719-888-7888

Trust Strip:
4.9-Star Rating From 145+ Client Reviews | Criminal And Civil Protection Order Defense | Trial-Ready Colorado Defense Attorneys | Confidential 24/7 Case Review

### Urgent Warning Box: The Permanent Hearing Clock

H2:
What To Do Immediately After Being Served

Copy:
Civil temporary protection orders usually move to a permanent hearing within 14 days, and criminal mandatory protection orders take effect the moment you are booked or advised in court. Once a civil order becomes permanent in Colorado, it can stay on your record indefinitely and is far harder to undo later.

Three immediate rules protect your defense right now:

- Zero contact means zero contact. Do not call, text, email, reply to messages, or ask a friend or family member to pass along a message, even if the other person contacts you first.
- Save every text, call log, voicemail, email, photo, and witness name before messages disappear or get taken out of context.
- Call a defense attorney before your first court date or permanent hearing so we can subpoena records, prepare witnesses, and build your hearing strategy in time.

### Criminal Vs Civil Protection Orders In Colorado

H2:
Criminal Mandatory Orders Versus Civil Restraining Orders

Copy:
Colorado courts issue two very different kinds of protection orders, and each follows its own rules and timeline. Knowing which order you are facing determines how we challenge or modify it.

- Criminal Mandatory Protection Orders: Automatically entered by the judge in almost every domestic violence or assault arrest, even if the other person asked for no order. These orders remain active while the criminal case is open unless the court grants a formal motion to modify them.
- Temporary And Permanent Civil Protection Orders: Filed in county or district court outside of a criminal arrest, often granted the same day based on one side's paperwork alone. The judge then sets a short hearing to decide whether to dismiss the order or make it permanent.

### Firearms, Career, Home Access, And Security Clearances

H2:
What Is At Stake If A Protection Order Becomes Permanent

Copy:
A protection order is not just a piece of paper. Beyond losing access to your own residence and parenting time, a permanent civil order or domestic-related criminal order triggers mandatory firearm relinquishment under state and federal rules and appears on employment, housing, and licensing background checks.

For active-duty military personnel, federal employees, healthcare workers, law enforcement, and licensed professionals across the Front Range, an unchecked protection order can threaten your career and security clearance. Preparing a real evidentiary defense before the permanent hearing protects both your record and your livelihood.

### Modifying An Order Or Defending An Alleged Violation

H2:
Modifying Existing Orders And Defending Alleged Violations

Copy:
If a criminal protection order blocks you from returning home or coordinating childcare, we can petition the court for a targeted modification once conditions allow. Never assume a verbal agreement with the protected party changes the court order, as only a judge can modify it in writing.

If police accuse you of violating a protection order through a text, missed call, accidental run-in, or third-party contact, prosecutors often file a separate criminal charge that can lead to mandatory arrest and new bond restrictions. Our defense team examines notice, intent, digital timestamps, and whether contact was initiated by the other party.

### Five Answer-First FAQs For Visitors And Search

H2:
Frequently Asked Questions About Colorado Protection Orders

H3:
Can the other person invite me over or drop the protection order on their own?
No. Only the judge can modify or dismiss a Colorado protection order. Even if the protected party texts you first or invites you back to the home, responding or showing up can still result in your immediate arrest for violating the order.

H3:
How fast does a permanent protection order hearing happen in Colorado?
After a judge grants a temporary civil protection order, the permanent hearing is typically scheduled within about 14 days. That short window makes it critical to preserve messages, identify witnesses, and hire counsel immediately rather than waiting until the week of court.

H3:
Will a temporary restraining order force me to surrender my firearms?
Many domestic-related criminal protection orders and permanent civil protection orders require prompt firearm and ammunition relinquishment with proof filed to the court. An attorney can explain your exact compliance obligations and deadline so an administrative mistake does not create a new charge.

H3:
What happens if I miss my permanent protection order hearing?
If you fail to appear after being served, the judge will typically grant a permanent protection order by default without hearing your side of the story. Showing up prepared with an attorney is your best opportunity to challenge unsupported claims before an order becomes permanent.

H3:
Can a Colorado protection order be modified to allow parenting communication or home access?
Yes, in many cases an attorney can request a court hearing to modify specific terms, such as allowing peaceful communication for childcare or structured property retrieval. The request must go through the court and remain strictly within existing order terms until the judge signs the change.

---

## Part 5: New HubSpot Website Module Blueprint

Keep the exact same URL slug `/areas-of-practice/protection-orders/` on the new HubSpot CMS website so zero redirect equity is lost and Google Ads Final URLs never break.

| Module Order | HubSpot Theme Module | Purpose And Content |
| --- | --- | --- |
| 1 | Hero Split With Native Form | Left: Single H1, accused-side intro, tap-to-call `719-888-7888`, 4.9/145 trust bar. Right: native `Protection Order Intake Form` module |
| 2 | Urgent Callout Band | `What To Do Immediately After Being Served` covering zero contact, evidence preservation, and the 14-day permanent hearing clock |
| 3 | Attorney Video Module | Short 60 to 90 second Andrew Brown video on fighting temporary and permanent protection orders in Colorado, hosted in HubSpot Files with full captions and transcript |
| 4 | Two-Column Comparison Cards | Criminal Mandatory Protection Orders vs Civil Restraining Orders in plain English |
| 5 | Stakes And Career Block | Home access, firearm relinquishment, background checks, military and security clearance impact |
| 6 | Modifications And Violations Block | How formal court modifications work and defending alleged violation charges |
| 7 | Reviews And Local Courts Strip | Verified Pav Law Google reviews plus Front Range keep-list counties only: El Paso, Denver, Arapahoe, Jefferson, Douglas, Adams, Boulder, Pueblo, Teller |
| 8 | FAQ Accordion With FAQPage Schema | The 5 answer-first FAQs from Part 4, turning on FAQPage schema after the Bluehost entity fix on HubSpot cutover |
| 9 | Related Practice Links | Clean absolute links to `/areas-of-practice/domestic-violence/`, `/areas-of-practice/assault/`, `/areas-of-practice/felony-charges/`, `/areas-of-practice/military-defense/`, and `/service-areas/el-paso-county/` |
| 10 | Global Mobile Sticky Bar | Theme-level sticky `Call 719-888-7888` and `24/7 Case Form` anchor bar |

### HubSpot CMS Features To Enable On Cutover

- Smart content on the Hero subhead only when `utm_campaign=hs_protection_order` to match the searcher's urgent hearing intent without altering organic SEO body copy.
- A/B test on the hero form headline and submit button text after the page collects steady paid traffic.
- Native HubSpot CTA and form submission tracking tied directly to `Case Type` and Google Ads UTM parameters.
