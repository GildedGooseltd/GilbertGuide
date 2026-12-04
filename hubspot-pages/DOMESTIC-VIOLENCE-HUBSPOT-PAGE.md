# HubSpot Page And WordPress Revision Pack: Domestic Violence Defense

As of 11/20/2026. Dual-track conversion upgrade for live WordPress `/areas-of-practice/domestic-violence/` today and full page build for the new Pav Law HubSpot CMS website.

Live WordPress page audited: https://pav.law/areas-of-practice/domestic-violence/
Live HubSpot Portal ID: `246206963`
Live HubSpot Region: `na2`
Ads Final URL for `HS: DV Defense`: `DV Charge Defense`, `False Accusation DV`, and `Family & Jail Arrest DV`

Readability locks for public copy: short paragraphs of 2 to 3 sentences, plain English with no statute section numbers on the public page, no outcome promises, no fee dollar ranges, single H1, phone and DV Intake Form above the fold on mobile and desktop, and zero new WordPress plugins.

---

## Part 1: New HubSpot DV Intake Form Spec

Status 11/20/2026: Kate built the new DV form in HubSpot. Form ID is locked below. Next: paste the Ready-To-Paste block into one Elementor HTML widget under the H1 on the live DV page.

Dedicated short form so domestic violence visitors and family payers do not bounce to `/contact/` and do not lose Google Ads UTM parameters.

### Form Name And Settings

| Setting | Value |
| --- | --- |
| Form name | `DV Intake Form` |
| Portal and region | Portal `246206963`, region `na2` |
| Status | Built in HubSpot · 11/20/2026 · form ID `a7992d82-4d34-4029-8259-c367c38f12b3` |
| Button text | `Request Confidential DV Case Review` |
| Inline thank-you message | `We received your confidential request. Do not speak to police or contact the protected party before speaking with an attorney. If someone is in jail or has court tomorrow, call 719-888-7888 now.` |
| Follow-up automation | Held on [HS-PHASE-2.md](../HS-PHASE-2.md) for later HubSpot updates |

### Form Fields: Keep To 5 Visible Fields

| Order | Field Label | HubSpot Property | Required | Notes |
| --- | --- | --- | --- | --- |
| 1 | First Name | `firstname` | Yes | Standard contact field |
| 2 | Phone Number | `phone` | Yes | Mobile keypad friendly, fastest callback path |
| 3 | Email | `email` | Yes | Match key for HubSpot contact deduplication |
| 4 | Who Needs Defense? | `pl_caller_relationship` or custom single-select dropdown | Yes | Title Case options: `Myself`, `My Spouse Or Partner`, `My Son Or Daughter`, `Another Family Member Or Friend` |
| 5 | What Happened And Is Anyone In Jail Or Facing Court Soon? | `message` or multi-line intake note | No | Optional so panicked overnight visitors still submit |

### Hidden Pre-Set Fields On The Same Form

| Field | HubSpot Property | Hidden Value Or Behavior |
| --- | --- | --- |
| Case Type | `pl_issue_category` / `Case Type` | Hidden, pre-filled default: `Domestic Violence / DV` |
| UTM Source | `utm_source` | Hidden, blank default so HubSpot captures `?utm_source=` from the URL |
| UTM Medium | `utm_medium` | Hidden, blank default |
| UTM Campaign | `utm_campaign` | Hidden, blank default |
| UTM Content | `utm_content` | Hidden, blank default |
| UTM Term | `utm_term` | Hidden, blank default |

### How To Build The Form In HubSpot

1. In HubSpot, open Marketing > Forms > Create form > Form editor > Start from scratch.
2. Rename the form to `DV Intake Form`.
3. Add the 5 visible fields above and set `Who Needs Defense?` with the 4 Title Case dropdown options.
4. Add `Case Type` / `pl_issue_category`, toggle Make this field hidden, and set the default value to `Domestic Violence / DV`.
5. Add the 5 hidden UTM properties if they exist on Contact, or leave them off until the later HubSpot automation pass and rely on HubSpot `Original Source` and `Conversion Page`.
6. Update the submit button label and thank-you message from the table above.
7. Click Publish, click Share, copy the new `data-form-id` UUID, and paste it into the embed snippet below.

### HubSpot Form Display Settings

That line is inside the HubSpot form asset, not the WordPress HTML. Replacing the Elementor code will not remove it.

In HubSpot → Marketing → Forms → open `DV Intake Form` → Edit:

1. In the form preview, click the blue text that says `We'd love to hear from you! Please fill out the form and we'll get back to you as soon as possible.`
2. That block is a Heading or Rich text element. Delete it. If there is a trash icon or Delete in the left panel, use that. Fields only should remain: name, phone, email, and the other intake fields.
3. Keep button text: `Request Confidential DV Case Review`
4. Click Publish / Update in the top right of the form editor.
5. Hard-refresh `https://pav.law/areas-of-practice/domestic-violence/` with a cache bypass. The welcome line should be gone.

### Why The Form Box Was Empty

Live page check 11/20/2026: the hero had the `hs-form-frame` div, but Elementor stripped every `<script>` tag from the HTML widget. With no HubSpot script on the page, the form never mounts in Firefox or Chrome. Contact works because its script sits outside Elementor. Same pattern as `/contact/`: frame div in the page + `https://js-na2.hsforms.net/forms/embed/246206963.js` loaded outside Elementor.

### Form Fix Only · Elementor Custom Code

WPCode is not installed on pav.law. Do not look for it. Elementor HTML strips `<script>` tags. Contact keeps scripts because that page uses WPBakery Raw HTML. This DV page uses Elementor, so load the HubSpot script from Elementor Pro Custom Code.

1. Exit Elementor, or open a new tab to `https://pav.law/wp-admin/`
2. Left black menu → **Elementor** → **Custom Code**
3. Add New. Title: `HubSpot Forms Embed Script`
4. Location: **Body End**
5. Paste:

```html
<script src="https://js-na2.hsforms.net/forms/embed/246206963.js" defer></script>
```

6. Conditions: Entire Site, or only Domestic Violence. Publish / Activate.
7. Hard-refresh the live DV page in Firefox. The right box should fill.

Keep this in the Elementor HTML hero. No script tags inside that widget:

```html
<div id="dv-case-form" class="pav-dv-form-card">
  <div class="hs-form-frame" data-region="na2" data-form-id="a7992d82-4d34-4029-8259-c367c38f12b3" data-portal-id="246206963"></div>
</div>
```

### Left Box · What Belongs Above The Fold

Hero left is hire intent only. Long statute and FAQ copy stays in the page body below.

| Priority | Keep In Left Box | Why |
| --- | --- | --- |
| 1 | H1: Colorado Domestic Violence Defense Lawyer | Primary hire keyword + Colorado geo |
| 2 | Stakes at arrest: protection order, bond, firearms | Creates urgency before the first hearing |
| 3 | No-drop | Stops the “they will drop it” delay that kills early retainers |
| 4 | False or one-sided allegations | High-intent accused search path |
| 5 | First 48 hours | Clear next step; matches arrest-night and next-morning searches |
| 6 | Family can retain for someone in jail | Often the person holding the phone |
| 7 | Springs / El Paso / Front Range in the open line | Local relevance without a geo bullet list |

Cut from the left box: long enhancer essays, military as its own bullet, related-link stacks, review stars, duplicate body FAQs. Military and protection-order detail stay as one Related line and in sections below.

Working links for this publish: [DV-PAGE-UPDATE-LINKS.md](DV-PAGE-UPDATE-LINKS.md)

### Publish Now · H1 + Yoast Title

Live still shows H1 `Domestic Violence Defense` and the emoji SERP title. Fix both.

1. Elementor → open the hero Custom HTML → find the `<h1>` line → replace with:

```html
<h1>Colorado Domestic Violence Defense Lawyer</h1>
```

Or paste the full Ready-To-Paste Hero block below. Apply → Update.

2. Exit Elementor. Pages → Domestic Violence → Edit with WordPress. In Yoast SEO:

SEO title:

```text
Colorado Domestic Violence Defense Lawyer | Pav Law
```

Meta description:

```text
Arrested or accused of domestic violence in Colorado? Pav Law defends clients across Colorado Springs, Denver, and the Front Range. Call 719-888-7888 or submit our 24/7 confidential form.
```

Update. Do not type body copy in that empty editor.

### Ready-To-Paste Hero · Left SEO Copy + Right Form Frame

Paste this as one Elementor HTML widget at the top of the page. Hide or delete the old top H1 / intro widgets so you do not get two H1s. Leave the long existing sections below this hero alone for now.

Form ID locked 11/20/2026. No script tags in this block. Elementor will strip them.

```html
<section class="pav-dv-hero" aria-label="Domestic violence defense">
  <div class="pav-dv-hero-grid">
    <div class="pav-dv-hero-copy">
      <h1>Colorado Domestic Violence Defense Lawyer</h1>
      <p>Arrested or charged with domestic violence in Colorado Springs, El Paso County, Denver, or another Front Range court? A mandatory protection order, bond conditions, and firearm limits can start at the first advisement. Pav Law defends misdemeanor and felony DV cases across Colorado.</p>
      <p>Colorado treats domestic violence as a sentence enhancer on an underlying charge. Prosecutors still follow a no-drop approach. The case does not end just because the other person wants it dropped.</p>
      <ul class="pav-dv-hero-points">
        <li>Mandatory protection order, bond, and firearm limits at the first hearing</li>
        <li>No-drop prosecution even when a spouse or partner asks to dismiss</li>
        <li>False, one-sided, or exaggerated allegations after fights, breakups, or custody disputes</li>
        <li>First 48 hours: no new police statements, follow the order, call before advisement</li>
      </ul>
      <p class="pav-dv-hero-family">Parents, spouses, and family can retain Pav Law for someone in jail.</p>
      <p class="pav-dv-hero-related">Related: <a href="https://pav.law/areas-of-practice/protection-orders/">protection orders</a>, <a href="https://pav.law/areas-of-practice/assault/">assault</a>, <a href="https://pav.law/areas-of-practice/active-duty-military/">military</a></p>
    </div>
    <div id="dv-case-form" class="pav-dv-form-card">
      <div class="hs-form-frame" data-region="na2" data-form-id="a7992d82-4d34-4029-8259-c367c38f12b3" data-portal-id="246206963"></div>
    </div>
  </div>
</section>
```

### Elementor Custom Code · HubSpot Script

Same steps as Form Fix Only above. Left menu → Elementor → Custom Code → Body End → paste the HubSpot script → Publish.

---

## Part 2: Conversion Audit Of Live WordPress Page

| Live Issue Found On 11/20/2026 | Conversion Impact | Fix Today In WordPress | Fix In New HubSpot Website |
| --- | --- | --- | --- |
| Zero `<form>` tags on the page | High bounce rate from 24/7 holiday ads promising a confidential form | Embed `DV Intake Form` in one Elementor HTML widget under the H1. Do not rebuild the page. | Native HubSpot Form module above the fold in Hero split |
| Header and sidebar buttons use `?utm_source=header` and `?utm_source=sidebar`, and mid-page buttons strip UTMs to bare `/contact/` | Wipes out `utm_source=google` attribution whenever an ad clicker hits a CTA button | Point all on-page CTA buttons on this page to `#dv-case-form` instead of `/contact/` | Native page form with zero outbound `/contact/` detours |
| Zero mention of 4.9 stars and 145 Google reviews; nav `Client Reviews` points to `/?page_id=6814` | Weak immediate trust on high-anxiety arrest searches | Add a 1-line trust bar directly under the H1 | Reusable Reviews And Trust Bar module with clean `/reviews/` link |
| Zero mention that parents, spouses, or family members can retain Pav Law for someone in jail | Misses the exact person holding the phone and card on arrest night | Add the Family And Spouse Payer Box beside the form | Dedicated Family Payer callout card module |
| Title tag includes emoji `Charged with Domestic Violence: Protect Your Future ⚖️ Pav Law` | Truncates in Google SERPs and looks dated | Update Yoast SEO Title to `Colorado Domestic Violence Defense Lawyer | Pav Law` | Clean HubSpot page title under 60 characters |
| No sticky mobile call and form bar | Mobile readers lose the call button while scrolling 11 sections | Add 1 lightweight Raw HTML bar plus CSS in Appearance > Customize > Additional CSS | Built into HubSpot global mobile footer bar |
| No plain-English Colorado No-Drop Policy section or First 48 Hours FAQ | Misses high-intent next-morning searches from partners and defendants | Add 2 concise Q&A blocks before the bottom CTA | Full FAQ Accordion module with FAQPage schema after domain entity fix |
| Bluehost temporary/schema URL residue and heavy builder markup | Slower mobile load and weak entity graph | One HTML widget triage only; do not add WP plugins; full rewrite stays on HubSpot | Clean HubSpot CMS theme replaces WordPress completely |

---

## Part 3: How To Make Today's Updates In WordPress Without New Plugins

Kate lock 11/20/2026: live `/areas-of-practice/domestic-violence/` body is owned by Elementor. Edit with WordPress opens an empty editor. Do not rebuild the page in Elementor. Do not use WPBakery for this drop. Do not install new plugins. Do not look for Theme File Editor.

Triage path: one hero HTML block with left SEO copy and right form only. Leave the long current content below. Edit with Elementor → replace the top heading/intro with the hero HTML → Update. Full rewrite stays for HubSpot.

### Step A: Hero · Left SEO Copy + Right Form · Do This First

1. In HubSpot Forms, open `DV Intake Form` and delete the Heading / Rich text that says `We'd love to hear from you`. Publish. Fields only.
2. Left menu → Elementor → Custom Code → paste the HubSpot Forms Embed Script from Part 1 → Body End → Publish.
3. Pages → Domestic Violence → Edit with Elementor.
4. Hide or delete the old top H1 / intro widgets so they do not duplicate.
5. Replace the current hero HTML widget with the Ready-To-Paste Hero block from Part 1. No script tags inside Elementor.
6. Click Update in Elementor. Keep the same URL. Leave the long content below.
7. Appearance → Customize → Additional CSS → paste the Hero CSS below → Publish.
8. Hard-refresh in Firefox and Chrome. Confirm the form fields appear in the right box.

#### Hero CSS · Paste With The Form

```css
.pav-dv-hero {
  margin: 0 0 28px;
  width: 100%;
}
.pav-dv-hero-grid {
  display: grid !important;
  grid-template-columns: 1fr 1fr;
  align-items: stretch;
  gap: 24px;
  width: 100%;
}
.pav-dv-hero-copy,
.pav-dv-form-card {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 100%;
  margin: 0;
}
.pav-dv-hero-copy {
  background: #fffcf7;
  border: 2px solid #1e3a8a;
  border-radius: 8px;
  padding: 20px;
  font-family: "Noto Sans", sans-serif;
}
.pav-dv-hero-copy h1 {
  margin: 0 0 12px;
  color: #1e3a8a;
  font-size: 1.75rem;
  line-height: 1.2;
  font-family: "Noto Sans", sans-serif;
}
.pav-dv-hero-copy p {
  margin: 0 0 12px;
  line-height: 1.5;
}
.pav-dv-hero-points {
  margin: 0 0 12px;
  padding-left: 1.2rem;
  line-height: 1.45;
  flex: 1 1 auto;
}
.pav-dv-hero-points li {
  margin-bottom: 8px;
}
.pav-dv-hero-family {
  margin: 0 0 8px !important;
  font-weight: 600;
}
.pav-dv-hero-related {
  margin: 0 !important;
  font-size: 0.95rem;
}
.pav-dv-hero-copy a {
  color: #1e3a8a;
  text-decoration: underline;
}
.pav-dv-form-card {
  background: #f8f9fc;
  border: 2px solid #1e3a8a;
  border-radius: 8px;
  padding: 20px;
  font-family: "Noto Sans", sans-serif;
}
.pav-dv-form-card,
.pav-dv-form-card .hs-form,
.pav-dv-form-card .hs-form-field,
.pav-dv-form-card .hs-form-field label,
.pav-dv-form-card .hs-form-required,
.pav-dv-form-card .hs-input,
.pav-dv-form-card input,
.pav-dv-form-card select,
.pav-dv-form-card textarea,
.pav-dv-form-card .hs-button,
.pav-dv-form-card .hs-submit,
.pav-dv-form-card .hs-button-wrapper input,
.pav-dv-form-card .inputs-list label {
  font-family: "Noto Sans", sans-serif !important;
}
.pav-dv-form-card .hs-form-field label,
.pav-dv-form-card .hs-input,
.pav-dv-form-card input,
.pav-dv-form-card select,
.pav-dv-form-card textarea {
  font-size: 16px !important;
  line-height: 1.45 !important;
  color: #333 !important;
}
.pav-dv-form-card .hs-form-frame,
.pav-dv-form-card form,
.pav-dv-form-card .hs-form {
  width: 100% !important;
  max-width: 100% !important;
  flex: 1 1 auto;
  box-sizing: border-box;
}
.pav-dv-form-card .hs-form-field,
.pav-dv-form-card .hs-input,
.pav-dv-form-card input[type="text"],
.pav-dv-form-card input[type="email"],
.pav-dv-form-card input[type="tel"],
.pav-dv-form-card .input {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box;
}
.pav-dv-form-card .hs-fieldtype-intl-phone,
.pav-dv-form-card .hs-fieldtype-intl-phone .input,
.pav-dv-form-card .hs-fieldtype-intl-phone input {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box;
  font-family: "Noto Sans", sans-serif !important;
}
.pav-dv-form-card .hs-richtext,
.pav-dv-form-card .hs-form-title,
.pav-dv-form-card h3,
.pav-dv-form-card > p,
.pav-dv-form-card .hs-form > .hs-richtext:first-child {
  display: none !important;
}
@media (max-width: 900px) {
  .pav-dv-hero-grid {
    grid-template-columns: 1fr;
  }
}
```

### Step A2: CTAs After The Form Is Live

1. Back in Elementor on the same page, click any on-page button that still goes to `/contact/` and change the link to `#dv-case-form`.
2. Optional: add a Text widget for the 4.9-star trust line and Family And Spouse Payer Box from Part 4 next to or under the form.
3. Click Update.

### Step A3: Yoast Title And Meta

1. Leave Elementor. Open the same page with the normal Edit link only long enough to reach Yoast under the empty body.
2. SEO title: `Colorado Domestic Violence Defense Lawyer | Pav Law`
3. Meta description: `Arrested or accused of domestic violence in Colorado? Pav Law defends clients across Colorado Springs, Denver, and the Front Range. Call 719-888-7888 or submit our 24/7 confidential form.`
4. Click Update. Do not add page body content in that empty WordPress editor.

### Step B: Add Lightweight Sticky Mobile Call And Form Bar

1. Back in Elementor on the same page, drag a second HTML widget to the bottom of the page and paste:

```html
<div class="pav-mobile-sticky-bar" role="region" aria-label="Quick Contact">
  <a class="pav-sticky-call" href="tel:+17198887888">Call 719-888-7888</a>
  <a class="pav-sticky-form" href="#dv-case-form">24/7 Case Form</a>
</div>
```

2. In WordPress Admin left menu, open Appearance > Customize > Additional CSS, paste the CSS below at the bottom, and click Publish:

```css
.pav-dv-form-card {
  background: #f8f9fc;
  border: 2px solid #1e3a8a;
  border-radius: 8px;
  padding: 20px;
}
.pav-dv-trust-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 14px 0;
  padding: 10px 14px;
  background: #eef2ff;
  border-left: 4px solid #1e3a8a;
  font-size: 15px;
}
.pav-dv-family-box {
  margin: 16px 0;
  padding: 14px 16px;
  background: #fffcf7;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
.pav-mobile-sticky-bar {
  display: none;
}
@media (max-width: 768px) {
  .pav-mobile-sticky-bar {
    display: flex;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 9999;
    background: #1e3a8a;
    padding: 10px 12px;
    gap: 10px;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
  }
  .pav-mobile-sticky-bar a {
    flex: 1;
    text-align: center;
    padding: 12px 8px;
    border-radius: 5px;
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

### Step C: Pre-Launch UTM Verification Gate

1. Open `https://pav.law/areas-of-practice/domestic-violence/?utm_source=google&utm_medium=cpc&utm_campaign=hs_dv_defense&utm_content=dv_test` in an incognito browser on desktop and mobile.
2. Confirm the H1, 4.9-star trust line, `719-888-7888` tap-to-call link, Family Payer box, and `DV Intake Form` all load cleanly without horizontal scroll.
3. Submit one test inquiry and verify the test contact lands in HubSpot CRM with `Case Type = Domestic Violence / DV` and Google Ads UTM tracking intact before unpausing `HS: DV Defense`.

---

## Part 4: Draft Content Revision Updates

Use Sections 1 through 3 in WordPress today before launch. Use the full outline below when rebuilding `/areas-of-practice/domestic-violence/` on the new Pav Law HubSpot website.

### 1. Above-The-Fold Hero · Two Columns

Layout: left column = H1, short description, SEO points, trust line. Right column = HubSpot form only. No form header. No `We'd love to hear from you`. Keep existing long sections below the hero.

Use the Ready-To-Paste Hero HTML in Part 1. Phone stays in the site header already on the page. Do not duplicate a call pitch inside the form card.

### 2. Family, Spouse, And Parent Payer Callout Box

H3:
Calling For A Husband, Son, Partner, Or Loved One In Jail?

Body:
When someone is arrested on a domestic violence allegation in Colorado, they are typically held without bond until a judge sets conditions at advisement. Parents, spouses, and family members can contact and retain Pav Law directly on behalf of someone in custody. Tell us the county jail and upcoming advisement time so our attorneys can step in early, address bond and mandatory protection order terms, and protect your loved one's rights from the first hearing.

### 3. Colorado No-Drop Policy And First 48 Hours Section

H2:
Can The Alleged Victim Drop Domestic Violence Charges In Colorado?

Body:
No. Colorado prosecutors follow a strict no-drop approach in domestic violence cases. Even when a spouse or partner tells police it was a misunderstanding or wants the case dismissed, only the prosecutor can move to dismiss charges, and the judge must approve. Waiting for the case to go away on its own often leaves a mandatory no-contact order in place and gives the prosecution time to build a case from body-camera video and 911 audio.

H2:
What Helps Most In The First 48 Hours After A DV Arrest

- Do not give follow-up statements to detectives or officers without defense counsel present.
- Follow every term of the mandatory protection order strictly, including no texts, calls, or messages through friends, because an accidental reply can create a separate criminal violation.
- Preserve text messages, voicemails, call logs, photos, and witness names while timelines are fresh.
- Contact a Colorado domestic violence defense lawyer before the first bond advisement or protection order hearing so your attorney can seek lawful modifications to return home or arrange child contact where appropriate.

### 4. False And Exaggerated Domestic Violence Accusations

H2:
Defending False Or One-Sided Domestic Violence Allegations

Body:
Colorado's mandatory arrest framework pushes officers to make an arrest whenever they believe probable cause exists, often after a brief late-night argument or during a heated breakup or custody dispute. When only one side is recorded at the scene, an innocent person can wake up barred from their own home and children. Pav Law scrutinizes body-camera footage, 911 recordings, inconsistent statements, medical records, and message history to expose weak or fabricated allegations early.

### 5. Mandatory Protection Orders, Bond, And Firearm Restrictions

H2:
Mandatory Protection Orders And Collateral Risks

Body:
Every Colorado domestic violence case triggers an automatic criminal protection order at the outset of the case. That order can bar you from your home, restrict contact with your spouse or children, require firearm surrender, and threaten professional licenses or security clearances. Our team pushes for reasonable bond terms and lawful protection order modifications as early as the court allows while building a trial-ready defense on the underlying charge.

### 6. Answer-First FAQ Bank For AEO And HubSpot FAQ Module

Q: Can I hire and pay for a domestic violence lawyer for my husband, son, or family member in jail?
A: Yes. Parents, spouses, and family members routinely hire and pay for defense counsel on behalf of someone arrested in Colorado. While attorney-client privilege belongs to the accused client, Pav Law works directly with family members on retainer logistics and fast action ahead of the first advisement hearing.

Q: Why was my loved one arrested when nobody wanted to press charges?
A: Colorado law requires police to arrest when officers believe probable cause exists that a domestic violence offense occurred. Officers cannot walk away simply because the other person asks them not to make an arrest, and prosecutors decide whether to pursue the case afterward.

Q: Will a domestic violence charge stay on my record forever?
A: A domestic violence conviction cannot be sealed in Colorado, which is why fighting for dismissal, a non-DV resolution, or an acquittal matters from day one. Dismissed cases can generally be sealed once the case closes.

Q: Can the judge allow me to return home or see my children while the case is pending?
A: In many cases, defense counsel can ask the court to modify a mandatory protection order to allow peaceful contact, a civil standby to retrieve belongings, or structured parenting communication. Never attempt contact before the judge signs a modification order.

Q: Do you defend domestic violence cases outside Colorado Springs?
A: Yes. Pav Law defends misdemeanor and felony domestic violence charges across El Paso County, Denver, Arapahoe, Jefferson, Douglas, Adams, Pueblo, Teller, Boulder, and mountain courts including Summit and Eagle counties.

---

## Part 5: New HubSpot Website Build Notes And Module Map

When migrating `/areas-of-practice/domestic-violence/` to Pav Law's new HubSpot CMS site:

| Section Order | HubSpot Module | Notes |
| --- | --- | --- |
| 1 | Hero Split + `DV Intake Form` | Left: H1, description, SEO points, trust line. Right: form only, no HubSpot welcome title. Keep deeper sections below |
| 2 | Family And Spouse Payer Callout | Highlights third-party retainer and El Paso County / Front Range jail advisement help |
| 3 | Video Module | Short 60 to 90 second Andrew Brown video explaining Colorado mandatory arrest, no-drop policy, and first 48 hours; host in HubSpot Files with captions and transcript |
| 4 | Scan Cards: Immediate Consequences | Mandatory protection order, home removal, bond, firearm surrender, record impact |
| 5 | Content Block: No-Drop Policy And First 48 Hours | Plain-English guidance matching search queries from both defendants and spouses |
| 6 | Content Block: False Accusations And Defense Strategy | Evidence review, body-cam, 911 audio, inconsistent statements, trial readiness |
| 7 | FAQ Accordion Module | 5 AEO Q&As from Part 4; enable FAQPage schema only after Bluehost entity graph is replaced by `https://pav.law` |
| 8 | Related Practice Links | Clean absolute links to [Protection Orders](https://pav.law/areas-of-practice/protection-orders/), [Assault And Violent Crimes](https://pav.law/areas-of-practice/assault/), [Felony Charges](https://pav.law/areas-of-practice/felony-charges/), [Active Duty Military](https://pav.law/areas-of-practice/active-duty-military/), and [Contact Pav Law](https://pav.law/contact/) |
| 9 | Global Mobile Sticky Bar | Native HubSpot theme mobile footer with `Call 719-888-7888` and jump-to-form button |

Redirect and SEO migration notes:

- Keep the exact slug `/areas-of-practice/domestic-violence/` on HubSpot CMS so no 301 chain breaks active `HS: DV Defense` ads.
- Fix the broken nav `Client Reviews` link (`/?page_id=6814`) to a clean reviews page slug on HubSpot.
- Keep `https://pav.law/dont-let-a-dv-conviction-ruin-your-career/` as a KEEP-LIGHT blog magnet linking back into `/areas-of-practice/domestic-violence/` with a clear hire CTA.
