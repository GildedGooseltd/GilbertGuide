# GA4 scrubbed reporting · Pav Law - GA4 · 10/01/2026

Range 01/01/2026–10/01/2026. Property `Pav Law - GA4`.

Reporting rule for this pull and all analysis from it:

1. Drop country rows Türkiye and India. That is the hack spike.
2. Drop channel rows Referral and Cross-network. Spam inflation on this property.
3. Do not use Key events or `ads_conversion_Submit_lead_form_1` totals from this property. Fake conversion inflation.
4. Prefer phone_click · form_start · form_submit for capture signals.
5. Prefer United States country row when you need a single clean volume floor.

Raw Downloads CSVs stay on disk for audit. Do not paste unscrubbed site totals into Guide · Priority 4 · or client-facing analysis.

---

## Scrubbed site volume

| Metric | Scrubbed value | Method |
| --- | ---: | --- |
| Active users | 27,393 | All countries minus Türkiye + India |
| New users | 27,064 | Same |
| Engaged sessions | 34,229 | Same |
| United States active users | 22,209 | Country row only · clean floor |
| United States engaged sessions | 28,956 | Country row only |

Removed from reporting: Türkiye 25,712 active users · India 328. About 49% of raw active users on this property.

## Scrubbed channels · sessions

| Channel | Sessions | Engaged sessions |
| --- | ---: | ---: |
| Direct | 8,044 | 7,962 |
| Organic Search | 4,401 | 4,228 |
| Paid Search | 3,238 | 3,181 |
| Organic Social | 58 | 57 |
| Paid Other | 24 | 24 |
| Unassigned | 66 | 5 |
| Organic Shopping | 7 | 7 |
| Organic Video | 5 | 5 |
| AI Assistant | 2 | 2 |
| Scrubbed channel total | 15,845 | 15,471 |

Excluded from reporting: Referral 28,566 · Cross-network 16,354.

## Organic Social · after scrub

Organic Social stays 58 sessions YTD through 10/01. Social hosts are not the Türkiye hack.

### Period breakdown · approximate

No calendar-month Organic Social export was in Downloads. Differenced from dated YTD Traffic acquisition pulls. Full table: [organic-social-period-breakdown.md](organic-social-period-breakdown.md) · [HTML](organic-social-monthly-approx.html) · [CSV](organic-social-period-breakdown.csv).

| Period | Organic Social sessions |
| --- | ---: |
| 01/01/2026 – 07/11/2026 | 32 |
| 07/12/2026 – 08/13/2026 | 3 |
| 08/14/2026 – 10/01/2026 | 23 |
| YTD through 10/01/2026 | 58 |

Most of the year’s Organic Social landed after 08/13/2026. Still ~0.4% of scrubbed channel sessions. Clean `pav.law` property: 18 through 07/17 · 20 through 08/13.

| Source / medium | Sessions YTD |
| --- | ---: |
| facebook.com / referral | 19 |
| m.facebook.com / referral | 18 |
| youtube.com / referral | 5 |
| l.instagram.com / referral | 3 |
| linkedin.com / referral | 2 |
| ig / social | 1 |
| l.facebook.com / referral | 1 |
| Platform sum | 49 |

## Capture events · use these only

| Event | Count | Users |
| --- | ---: | ---: |
| phone_click | 114 | 92 |
| form_start | 27 | 24 |
| form_submit | 20 | 17 |

Do not report `ads_conversion_Submit_lead_form_1` 6,500 or channel Key events from this property.

## Top landings · still useful for SEO priority

Same landing export · treat as directional for page keep/update · not as scrubbed country math:

`/` · `/areas-of-practice/domestic-violence` · `/contact` · protection-orders · dui-dwai · photo-radar blog.

## Files

| File | Role |
| --- | --- |
| [SCRUBBED-REPORTING.md](SCRUBBED-REPORTING.md) | This note · source of truth for analysis |
| [scrubbed-country-totals.csv](scrubbed-country-totals.csv) | Country rows with Türkiye + India removed |
| [scrubbed-channels.csv](scrubbed-channels.csv) | Channels with Referral + Cross-network removed |
| traffic-acquisition-session-channel.csv | Raw channel export · audit only |
| demographic-country.csv | Raw country export · audit only |
| SOCIAL-AND-CHANNEL-SUMMARY.md | Points here · do not use for totals |
