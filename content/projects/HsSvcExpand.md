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
