# 13 December 2026 · ARTEX incident evidence and framework review

The [eight records](records.json) add six distinct values. The [map](https://ella-bakshi.github.io/ai-attacker-threat-research/) still covers **12,062 unique IP addresses**. Both addresses in this review were already present. New evidence changes the interpretation of one of them.

[Four source-reported IOCs](sourced-iocs.csv) · [Four contextual artifacts](report-host-network-artifacts.csv) · [All records in CSV](records.csv) · [All 70 project identities reviewed](../../../tools/2026-12-13-evidence-review.md)

## What changed on the map

| Observation | Evidence before and after | Limit |
| --- | --- | --- |
| Source of an inbound connection in a confirmed ARTEX intrusion | **20 → 55**. A historical deployment observation now has victim-side evidence from 10 December at 04:07:09 UTC. | The receiving IIS service owns the port in the timeline. We recorded the source address alone. |
| FleetAgent V8 command infrastructure | **70 → 70**. eSentire adds a second case source to earlier reporting. | This is the post-compromise role. The time of kit retrieval does not establish a command session. |

The scores measure the strength of historical evidence. Current operation, ownership and the impact of blocking an address require separate assessment.

[eSentire’s 10 December report, Table 1 and indicator appendix](https://www.esentire.com/blog/iis-it-over-yet-tracking-nemesiis-exploitation-and-post-compromise-activity) also identifies two files by SHA-256. We matched the labeled file references above the table to the two appendix hashes. The executable digest already appears in the catalog. The DLL digest, two observed file paths and a scheduled task name are new. The incident source also gains its first standalone IPv4 entry alongside the existing service record. The table groups the writes into a single interval, so the records give the day and preserve the interval in the date notes. The genuine application beside the DLL is excluded.

[CrowdStrike’s 10 December malware table](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) supplies the sixth new value, a filename for a staged BLOODALCHEMY loader. A name match alone cannot verify the file or show it ran. This adds no independently acquired payload or sample hash.

## What the NemesIIS counts measure

| Original account | Observation and counting unit | Confidence and boundary |
| --- | --- | --- |
| [Binary Defense, ARTEX in the mass exploitation](https://binarydefense.com/resources/blog/nemesiis-cve-2026-142748-remote-code-execution-in-classic-asp-net-on-iis) | Reports more than 4,000 ARTEX nodes. | The public article gives no roster, deduplication method or exact measurement interval. No individual membership established. |
| [eSentire, scanning from known infrastructure](https://www.esentire.com/blog/iis-it-over-yet-tracking-nemesiis-exploitation-and-post-compromise-activity) | One observed source attempted 27 servers across 15 customers over roughly four hours early on 10 December. Two customers had confirmed intrusions with the same kit. | High confidence in the reported case scope. No basis for extrapolating a success rate or node population. |
| [Microsoft, 11 December, Figure 2 and servers A–D](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) | Four example servers. Server A includes 21 minutes of subsequent ARTEX activity. | Relative timing in an incident timeline, with no estimate of the number of operators. |
| [Infrawatch, 11 December, Tables 1–2 and Figure 3](https://infrawatch.com/blog/artex-us-government-servers-nemesiis) | Operator records from 9 December 13:24 to 10 December 02:09 UTC indicate successful checks on 81 US government servers across 65 entities. | Infrawatch attributes the evidence to ARTEX or a derivative. The checks came from the operator’s records. |
| [SOCRadar, 12 December update and targeting section](https://socradar.io/blog/us-government-exploitation-nemesiis-cve-2026-142748/) | Records through 11 December show web shells on 92 hosts across 78 organizations. The broader count for code execution covers 96 organizations. | The updated counts supersede the initial 83 hosts at 65 organizations. Attribution for this particular operator remains uncertain. |

**Our comparison.** Infrawatch and SOCRadar both identify 9 December at 13:24 UTC as the first log time and 3726 as the first task number. This suggests overlap with moderate confidence. The publishers use different time windows and success criteria. We kept their numbers separate. SOCRadar’s observations on other servers cannot settle the identity of this operator. None of these case counts independently verifies the 4,000+ figure.

### Why 532 and 527 describe overlapping groups

Two 12 December reports describe a second operation. [SOCRadar, mass run and operator timeline](https://socradar.io/blog/global-nemesiis-pandemic/) and [Hudson Rock, campaign at a glance](https://www.hudsonrock.com/blog/inside-a-second-nemesiis-attack-operation-527-compromised-hosts-across-273-organizations) give the same three counts for 10 December. That agreement suggests substantial overlap. We have not compared the underlying workspaces.

| What the operator recorded | Count |
| --- | ---: |
| Initial target entries | 25,405 |
| Application endpoints marked successful | 594 |
| Distinct host identifiers for those endpoints | 532 |
| Hosts in that group with a recorded Windows execution identity, according to Hudson Rock | 527 |

The last row is a subset of the previous one. These are operator records about targeted systems. They cannot establish how many ARTEX instances participated. SOCRadar found ARTEX work on the same server between 27 November and 9 December. The hands-on intrusions took place outside those task folders. Who wrote the scripts remains unresolved.

### What the revised indicator lists support

| Publisher | Comparison of dated files | Decision |
| --- | --- | --- |
| Sophos | [Earlier file](https://github.com/sophoslabs/IoCs/blob/8231b8b7d6ea19483528b0b176a7733818e87e1f/NemesIIS_IOCs_Dec2026.csv) and [11 December revision](https://github.com/sophoslabs/IoCs/blob/90fa8b34351881764ed3fe5c3557f3a609efd8da/NemesIIS_IOCs_Dec2026.csv) contain 152 and 475 indicator rows after excluding the description. The revision has 474 distinct rows because lines 188 and 403 repeat the same entry. | Neither version assigns individual rows to ARTEX. We did not import the wider exploitation list. |
| Bitdefender | [Earlier file](https://github.com/bitdefender/malware-ioc/blob/c229a8ea946ca6de421b0e87ee33478a0ffa15b3/2026_12-nemesiis-iocs.csv) and [12 December revision, line 70](https://github.com/bitdefender/malware-ioc/blob/668047fd8d5ceb00cd0ebe80836e91cccc41fb48/2026_12-nemesiis-iocs.csv#L70) contain 75 and 99 indicator rows after excluding the source citation. The revision explicitly cautions against blocking on the output label. | The existing record `DEC11-30528143555C7A3A` remains a clue for investigation. |

[Acronis, 10 December](https://www.acronis.com/en/tru/posts/nemesiis-48-hours-in-who-is-exploiting-cve-2026-142748-and-what-they-want/) could not connect the `ARTEX-P5-` label to the framework beyond the shared name. [Field Effect, 9 December](https://fieldeffect.com/blog/mass-exploitation-nemesiis-cve-2026-142748) likewise left the implementation and operator unresolved. An address, a port and a date must describe the same service under the same software identity before we add a dated service observation. This follow-up verified no additional service records.

## India and regional reporting

[CrowdStrike, Target Footprint](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) includes Indian critical-minerals and rare-earth mining organizations among VAPOR PANDA’s targets. The estimate of about 290 organizations across nearly 60 countries and territories counts targets. The 9,068 agent sessions and at least 357,953 model calls measure work performed. The report provides no link between this review’s individual artifacts and an Indian compromise.

[TrendAI, 10 December, Cases 1 and 2](https://www.trendaisecurity.com/en-us/resources-insights/research/tracking-artex-targeting-japan) found data from an Indian gift-card provider in the first case. The extracted list was accessed on 23 November, with no timezone given. The investigators did not establish how the list was acquired. In the separate second case, logs describe POJUN and its derivative HYSEC ARTEX during 16–27 November. We retained both names at case level. A link between these agents and the first case’s Indian data remains unproven.

## Earlier reports checked against original disclosures

| Source | What can be supported |
| --- | --- |
| [GMO Cybersecurity, 19 October, updated 21 October](https://gmo-cybersecurity.com/blog/20261019/) | The research team observed roughly 20 Japanese companies targeted, nine in one industry. Eight had made public breach disclosures. The developer’s nationality gives no reliable attribution to an operator. |
| [91APP, 22 October](https://ir.91app.com/tw/news_detail.php?id=160) and [29 October update](https://ir.91app.com/en/announce_detail.php?id=373) | The company reports ARTEX traces and unauthorized access to one order database from 3 October at 11:00 until containment on 14 October at 23:00, timezone unspecified. Up to 1,329 brands and 4,798,255 consumers reflect a maximum potential scope. The order dates reaching back to April 2025 concern the records in that database. |
| [MIHONG incident notice, investigation and FAQ](https://www.mihong.com.tw/zt/mihong/webpage/securityinfo/) and [Taiwan Administration for Cyber Security, 11 November](https://web.moda.gov.tw/ACS/press/news/press/21422) | MIHONG reports ARTEX traces and unresolved impact. The national aggregate includes multiple incidents and only preliminary AI assessments. Its total cannot be assigned to ARTEX or added to the company counts. |
| [Railway, 10 November, incident overview](https://blog.railway.com/p/incident-report-october-security-incident) and [Triple Whale, 3 December, investigation update](https://www.triplewhale.com/blog/security-incident-update) | Railway reports a resemblance to ARTEX. Triple Whale explicitly names ARTEX, with detection on 31 October and containment on 1 November. The company discovered additional CRM exposure on 2 December. That is a discovery date. |
| [Microsoft, 1 December, seven other intrusions](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) | The ISP case has a CyberStrikeAI link. Similar behavior in seven additional cases leaves the tool and operator unresolved. |

[JPCERT/CC’s 10 December report, Figures 5 and 6](https://blogs.jpcert.or.jp/ja/2026/12/midterm_report_aof_attacks.html) illustrates the risk of assigning a framework to every address involved in an incident. The researchers observed the software on one server. Their separate proxy example had no corresponding software observation.

## Review scope

This pass used public incident reports, company notices, release metadata and historical source comparisons. [Offensive Agency](https://www.offensive.agency/about) and [SGITF](https://sgitf.org/agents/feeds) both credit ONYPHE. Their shared upstream cannot supply two independent confirmations. No new deployment inventory or private provider data was imported. The 35 existing unresolved records retain their status.

The eight additions are publisher-sourced. Our contribution is the comparison of case windows, source roles and file references. We obtained no new independently verified malicious IOC. The public review covers selected reports available by 13 December IST. It does not claim complete coverage of any publisher.
