# Incident review · 31 December 2026

[File and host evidence](../reports/2026/2026-12-31-daily-hunt/README.md) · [Previous review](2026-12-30-evidence-review.md) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

## Singapore’s Parking.sg incident

Singapore’s [Open Government Products postmortem](https://opengovsg.substack.com/p/parkingsg-security-incident-how-did), published 15 December, explicitly names **ARTEX** in Annex A under *Tool*. It reports **47,820 parking sessions involving 38,679 vehicle numbers**. Both are counts of records. Neither identifies the number of people affected.

The timeline and the [public incident notice](https://ask.gov.sg/parkingsg/questions/f5xntzbeejaqqt7oajqgqltm) describe different milestones on 12 December. Times below are Singapore local time as reported.

| Time | Milestone | Elapsed since first access |
| --- | --- | ---: |
| 19:47 | First unauthorized access | 0 minutes |
| 19:49 | Monitoring alert | 2 minutes |
| 20:04 | On-call engineer recognized unauthorized activity | 17 minutes |
| 20:07 | Initial containment | 20 minutes |
| 20:53 | Fix deployed across all servers | 66 minutes |

The two-minute figure measures time to alert. The public notice describes the later human confirmation. The postmortem says the downloaded list contained no payment references. It supplies no exact agent revision or dated address suitable for this map.

## India and China payment reporting

**India.** [SOCRadar’s OMPLocker report](https://socradar.io/research/omplocker-ai-agents-ransomware-indian-govtech-supplier/), *How Did the OMPLocker Attack Unfold?* and *Who Was Affected?*, describes a campaign from 11 to 17 November against one government technology supplier. Seven public entities experienced downstream effects. The report does not show seven separate intrusions into government networks. Its assessment of agent involvement is moderate. The 26 file and host values have campaign-level India context only.

**China.** [Cailian Press, 31 December](https://www.cls.cn/detail/2578283), opening summary and closing interview, reports warnings to payment companies in several regions. One cross-border provider reported attacks. An eastern China respondent reported no financial losses in its cross-border business to date. The accounts cannot be assumed to describe one firm. [IT Home](https://www.ithome.com/1/050/384.htm) and [Yicai](https://www.yicai.com/brief/103515523.html) relayed the same warning on enterprise payment instructions. We counted it once. We could not independently review the originating notice.

**Attribution remains separate.** [DARKNAVY, 30 December](https://www.darknavy.org/blog/ai_counter_strike/), *Attack Cost vs. Damage Caused* and *Geographic Footprint*, reports 137 targets in 53 countries and regions. Its 13 loss cases, 43 compromises and 36 exposures total 92 affected targets. Another 45 were unaffected. Notifications included affiliates, so the number notified has a different denominator. The authors withheld the framework identity. We could not connect these targets to the [360 investigation](2026-12-30-evidence-review.md), the Indian supplier or any particular mapped address.

## Framework attribution and visibility

* [Cruz, 30 December](https://www.agenticir.si/100daysofaofs/day-8), sections on PentAGI and Shannon, follows the same Hermes Agent case as Day 7. PentAGI started briefly. The evidence shows no completed PentAGI assessment and no Shannon scan. We did not count a second incident.
* [CloudSEK, 11 December](https://www.cloudsek.com/blog/ai-assisted-hospitality-cyberattack-hotel-booking-payment-card-data), *AI-Assisted Offensive Operations*, describes Strix and an ARTEX interface in the hospitality investigation. Their presence does not assign individual actions to either framework.
* [Group-IB, 10 December](https://www.group-ib.com/blog/cybersuperman-ai-agent/), *Victimology* and *File Hashes*, distinguishes one confirmed compromise from its broader observations. We updated 15 existing map entries with that limit and the [completed hash comparison](../reports/2026/2026-12-31-daily-hunt/README.md).
* [JPCERT/CC, 10 December Japanese edition](https://blogs.jpcert.or.jp/ja/2026/12/midterm_report_aof_attacks.html), discussion before Figures 5 and 6, places suspected activity around 29 October and the earliest indexed ARTEX observation on 30 October. Supporting files were visible only through 2 November. The [English edition](https://blogs.jpcert.or.jp/en/2026/12/midterm_report_aof_attacks_en.html) describes the visibility problem. We clarified three existing entries without assigning a new date, tool or current state.

## Why the map count stayed at 12,081

The map counts distinct selected IP addresses. New file evidence, repeated mentions and better case descriptions affect the catalog or the text of individual entries. Today’s **18 updated map notes** change no address scores or observation dates. A missing provider observation alone cannot establish that a service was shut down.

The daily screen covered **389 public URLs on 150 hosts**, including 88 publication indexes and feeds. It returned 293 readable page metadata records and 14 feeds. The other 82 included thin pages, unavailable indexes, redirects, size limits and timeouts. The screen identifies documents for review. Only the cited records support the findings.
