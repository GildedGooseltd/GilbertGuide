# HubSpot Setup


| Field          | Value                          |
| -------------- | ------------------------------ |
| Priority group | 2                              |
| Fee            | 0                              |
| Status         | Planning                       |
| Category       | CRM                            |
| Campaign type  | Company Infrastructure         |
| Featured image | assets/hubspot-setup-tile.png  |


---

## Project Overview

## HubSpot Application

- No HubSpot build in scope


---

—— Unpublished below ——

## Project Plan

Tile shows Planning only for now. No Guide summary or overview popup until scoped.

Parent scope for Priority 2 HubSpot work. Child sells stay on HsVoip, LsaCall, HsMktExpand, MyCaseClr, HsSvcExpand, and HsWebRebuild. Detail: [PRIORITY-02-HUBSPOT-SETUP.md](../../PRIORITY-02-HUBSPOT-SETUP.md). Tracking SOP: [HS-LEAD-TRACK.md](../../../HS-LEAD-TRACK.md).

### Intake tickets · Help Desk · forms · 10/21/2026–10/22/2026

- Prospects ticket pipeline stages: New · Screening · Consult set · Waiting on prospect · Retained · Declined · Closed
- Cases deal pipeline: Open · Closed · create Deal when ticket hits Retained
- Tickets = prospects · Deals = hired cases
- Help Desk form channel → Prospects · New · route Romina + backup · not Casey · not Customer Agent on hire forms
- Form confirm email to submitter · form notify + ticket assign to Romina · contact create on submit
- Ticket Category = ticket type: Billing · Callback · Existing client · New inquiry · Spam · leave practice off Category
- Charge type / Practice field separate · locked groups A–Z: Assault / Menacing · Child abuse · Criminal mischief · Domestic Violence / DV · Drug charges · DUI / DWAI · Fraud / forgery · Homicide · Probation / parole revocation · Protection order · Sealing / appeal · Sex Assault / Sex Offense · Theft / Property · Traffic · Weapons · no generic Other · Traffic separate from DUI / DWAI
- NTGUILT Auto Inquiry form name for ntguilt.com auto / traffic forms

### Forum / Q&A customer find · HubSpot track · 10/22/2026

- Lead sources to add: Justia Answers · Quora · Reddit · keep Justia for directory / CH-DIRS · do not dump forum clicks into Website form
- HubSpot Campaign: Forum outreach
- UTM on every outbound link: `utm_source` = reddit | quora | justia · `utm_medium` = community · `utm_campaign` = forum-outreach · `utm_content` = topic or thread slug
- Form workflow maps community UTMs → `pl_lead_source` · ticket Category New inquiry
- Phone-only converts: How did you hear options for Reddit · Quora · Justia Answers
- Ops: useful answers + soft CTA + tracked link · follow each platform’s rules · Reddit strictest
- Owns attribution build: [HsMktExpand.md](HsMktExpand.md) · channel plan: [MARKETING-PLAN.md](../../../../../../ntguilt/content/MARKETING-PLAN.md)

### Billing, HubSpot Payments, Confido Legal, And E-Signature Cutover, 11/11/2026

Goal is to retire MyCase at the start of 2027 and run invoicing, payment plans, financing, and Fee Agreements from HubSpot.

- Operating Account Payments: Use HubSpot Payments, not external Stripe. No paid Revenue Hub seat is needed for Invoices, Payment Links, or Subscriptions. Platform fee is 0 percent in Year 1 and 0.5 percent after, cards are 2.9 percent flat, ACH is 0.8 percent capped at $10, and Affirm and Klarna are 5.99 percent on one-time Invoices and Payment Links. Connect HubSpot Payments only to the firm operating account. Payouts and fee reporting stay inside HubSpot and sync to QuickBooks Online through HubSpot workflows.
- COLTAF Trust Account Retainers: Use Confido Legal connected to HubSpot Deals via Zapier. Confido deposits 100 percent of the gross payment into COLTAF and debits all card fees and chargebacks from the operating account once a month. Zapier actions `paymentLinkCreate`, `paymentLinkUpdate`, `subscriptionCreate`, and trigger `newTransaction` generate the link onto a Deal property and mark the Deal paid when the client completes checkout.
- Fee Agreement E-Signature: Built-in HubSpot Quote e-signatures powered by Dropbox Sign work for now using 1 or 2 seats for whoever configures the quotes, while Andrew and Casey can still send or countersign from standard Core seats. Upgrade to Portant at $42 per month workspace-wide or PandaDoc later only if monthly volume outgrows the pooled HubSpot limit.
- Accounting Evaluation, AP Vs. QuickBooks Online Vs. Xero: Pav Law currently uses AP rather than QuickBooks. Retiring a 6-seat MyCase Pro and MyCase Accounting stack removes $834 to $954 per month in seat fees. Moving to QuickBooks Online at $38 to $85 per month plus TrustBooks at $49 per month totals $87 to $134 per month, saves $8,400 to $9,840 per year, and provides native 1-click sync with both HubSpot Payments and Confido Legal. Xero Growing at $59 per month for unlimited users plus TrustBooks at $49 per month totals $108 per month and saves $8,712 to $10,152 per year.
- Packaging: Pilot test runs alongside [HsWebRebuild.md](HsWebRebuild.md). Full billing and e-signature cutover is a $3,500 Phase 2 proposal, or a $3,200 to $3,800 band, alongside the rest of the Phase 2 stack: [HsSvcExpand.md](HsSvcExpand.md) at $4,200, [LsaCall.md](LsaCall.md) at $1,500, [HsMktExpand.md](HsMktExpand.md) at $2,200, [MyCaseClr.md](MyCaseClr.md) at $1,500, [HsPipe.md](HsPipe.md) at $1,800, and [HsEmailSetup.md](HsEmailSetup.md) at $3,500.

Draft overview when ready to publish:

Get value from HubSpot spend. Connect CRM, ads data, call intake, and phones so new matters enter in one place. Replace spreadsheet intake with HubSpot tickets and logged calls. Track which channels produce the best matters, including forum Q&A. Keep a clean path to move work off MyCase over time.

Draft HubSpot Application when ready:

- CRM · contacts, stages, and lead-source properties for Search, LSA, Yelp, referral, website, Reddit, Quora, and Justia Answers
- Service Hub · tickets and logged calls for intake
- Marketing Hub · ads connections, Forum outreach campaign, and reporting that stay current
- Phones · softphone and routing when the VoIP line is ready
