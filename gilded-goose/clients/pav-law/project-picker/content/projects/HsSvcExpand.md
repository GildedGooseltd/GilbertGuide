# HubSpot Client Intake

| Field             | Value            |
| ----------------- | ---------------- |
| Priority          | 11               |
| Fee               | 4200             |
| Status            | wip |
| Campaign type     | Client Intake    |
| Parent            | HsWebRebuild     |

---

## Project Overview

One HubSpot client-intake build so phones, Service Hub queues, and Affirm financing emails work together instead of three separate sells.

Expand Service Hub Pav already owns for shared inbox · knowledge base · SLAs · chatbot. Shared inbox / help desk for email · chat · social in one queue. Knowledge base FAQs that feed the chatbot and cut repeat questions. Internal attorney setup articles · directory profile + FAQ paste · [enablement/hubspot-kb/README.md](../../../enablement/hubspot-kb/README.md) · publish to HubSpot KB category Attorney setup · team only. SLAs for speed-to-lead and callback timers. Customer agent and after-hours chat stay on this intake project. Intake tickets for new cases and project assignments stay coordinated with DigProf LSA call process. CSAT / NPS stay on Email Nurture Setup.

Phones and VoIP: dedicated lines for call types such as Spanish and current clients. Public branding stays on 719-888-7888 only. Automated call logging, tracking, and reporting. Start by transferring one line into HubSpot · setup docs · short onboarding deck. Website forms open a Help Desk ticket for Romina. The same-day callback task still notifies intake. Casey keeps LSA call entry.

Affirm financing email: monthly how-it-works send for open-balance and payment-plan clients without promising approval. CTA to Romina or intake for Affirm checkout when merchant is live. Extra Affirm sends in November and December for financing info and collections during the slower season.

## HubSpot Application

- Service Hub · Shared inbox · knowledge · SLAs · chatbot for intake and after-hours triage
- Calling · Logged calls · missed-call tasks · same-day callback ownership when lines are in HubSpot
- Marketing Hub · Affirm how-it-works and Nov–Dec financing / collections sends to open-balance lists
- CRM · Open-balance and payment-plan segments for Affirm · website form tickets route to Romina

---

—— Unpublished below ——

## Project Plan

### Affirm And HubSpot Payments Setup, 11/11/2026

- Use HubSpot Payments, not a separate external Stripe account, for earned operating-account invoices and one-time payment links.
- In HubSpot under Settings, Tools, Revenue, Payments, connect only the firm operating bank account and leave Affirm and Klarna enabled as default checkout methods on one-time Invoices and Payment Links.
- No paid Revenue Hub subscription is required for Invoices, Payment Links, Subscriptions, or HubSpot Payments. Toggle Invoices and Payment Links permissions on for Romina and intake under Settings, Users and Teams.
- COLTAF trust retainers never run through HubSpot Payments. Trust retainers and split trust and operating links run through Confido Legal and Zapier so 100 percent of the gross retainer lands in COLTAF and all processing fees come out of the operating account at month-end.
- Monthly Affirm how-it-works emails and November and December collections sends link open-balance operating clients to their HubSpot Invoice or Payment Link with Affirm enabled.

### Collections Nurture · Improve The Beginning, 12/04/2026

- Improve the front of the HubSpot collections nurture so it starts from invoice due date, not only when a file is already 30+ days past due on the Micro / Short / Full ladder.
- Standard AR and many law-firm SOPs count from invoice due date. Those calendars stretch 60 to 90 days before agency: courtesy email, day-15 notice, day-30 call, day-45 to 60 partner escalation, day-90 decision.
- Build those soft early touches in Marketing Hub for open-balance operating invoices: courtesy near due date, day-15 notice, day-30 call task with pay link and Affirm when eligible, day-45 to 60 named escalation. Keep tone helpful through day 15. Firm and options-focused by day 30. No agency threat in early nurture.
- At 30+ days past due with no contact, enroll the firm ladder in [COLLECTIONS-FLOW-THRESHOLDS.md](../../../enablement/COLLECTIONS-FLOW-THRESHOLDS.md). Soft due-date nurture and the agency-path ladder must not fire as duplicate noise on the same day.
- Stop the campaign on pay in full, Affirm application confirmation, signed written plan, or attorney billing dispute hold.
- Wire each send to the contact’s HubSpot Invoice or Payment Link with Affirm enabled on earned operating balances only. Never COLTAF trust retainers.
- Workflow emails and demand letters send on an automated HubSpot schedule. Show email batch on the contact record with `collections_batch` so staff see R1 / M1 / S1 / F1 / L1 without opening a separate list.
- Call and SMS steps stay human tasks. Full-path certified mail stays a staff task on the January demand mail wave.
- Physical mail when a mailing address is on file: December 2026 Affirm information, January 2027 demand letter, February 2027 final collection / agency if still silent.
- Detail and draft day table: [COLLECTIONS-FLOW-THRESHOLDS.md](../../../enablement/COLLECTIONS-FLOW-THRESHOLDS.md) section Improve · beginning of collections nurture. Email admin twin: [HsEmailSetup.md](HsEmailSetup.md).
