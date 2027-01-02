# 2 January 2027 · File evidence from six publishers

[All records](records.csv) · [JSON with source locators](records.json) · [Case files](report-artifact-observables.csv) · [Supporting tools](supporting-tools.csv) · [Incident review](../../../tools/2027-01-02-evidence-review.md)

**76 new SHA-256 values** entered the catalog. Ten existing values gained a source. All 86 records come from public reports. We checked the published hashes and file labels without acquiring the case binaries. No new network addresses qualified for the map.

## What each source adds

| Publisher and original publication date | Evidence and location | New hashes | Existing hashes with another source |
| --- | --- | ---: | ---: |
| [Odin by Brandefense, 21 Nov](https://brandefense.io/odin-research/reports/stolen-cloud-keys-backdoored-wordpress/) | WordPress investigation, file table rows 3–4. Two PHP web shells in an ARTEX-associated archive. | 2 | 0 |
| [Odin by Brandefense, 21 Nov](https://brandefense.io/odin-research/reports/autonomous-ai-offense-and-llm-gateway-attacks/) | Operator workspace, file table row 3. Recovery script in a CyberStrikeAI backup. | 1 | 0 |
| [SOCRadar, 27 Nov](https://socradar.io/blog/babidighost-metabase-takeovers/) | BabidiGhost, file hashes 1–4. Four utilities in the collection associated with Hermes Agent. | 4 | 0 |
| [SOCRadar, 12 Dec](https://socradar.io/blog/global-nemesiis-campaign-cve-2026-142748/) | NemesIIS, final file row. Network utility found on a staging server. | 1 | 0 |
| [ThreatFabric, 18 Nov](https://www.threatfabric.com/blogs/bazuka-the-fraud-framework-that-can-do-it-all) | Bazuka, Appendix → Modules. The catalog already covered the dropper, downloader and core. | 23 | 0 |
| [SafeDep, 6 Dec](https://safedep.io/blog/fake-mit-ai-api-coding-agents-stealc) | Indicators, first four SHA-256 rows. Files from a counterfeit service that abused coding clients to deliver StealC. | 4 | 0 |
| [Unit 42, 25 Aug](https://unit42.paloaltonetworks.com/ai-enabled-malware-analysis/) | Table 2, rows 2–9. Additional endpoint evidence for eight FunkSec hashes. | 0 | 8 |
| [Symantec and Carbon Black, 15 Dec](https://www.security.com/threat-intelligence/ai-assisted-attacks-machine-speed) | [Machine Speed, pp. 42–50](https://www.security.com/sites/default/files/2026-12/2026_12_Whitepaper_AI-Assisted_Attacks.pdf#page=42). Selected files from six investigations. | 41 | 2 |
| **Total** | **86 source records** | **76** | **10** |

Dates in the table are publication dates in 2026. No file has been assigned a victim observation time from a publication date. The 57 case records and 29 supporting-tool records carry separate labels.

## Reading the evidence

The two PHP files identify material found in the ARTEX archive. Neither identifies the framework executable. A CyberStrikeAI backup can contain ordinary administrative software. SOCRadar's files similarly establish what researchers found in the collection. They cannot show which utility a person or agent ran.

ThreatFabric places the AI assistance in Bazuka’s control panel. A module hash identifies one Android component. SafeDep describes a different scenario in which a counterfeit service abused genuine coding clients. The service used MIT’s name without establishing any connection to the institution.

Unit 42 lists eight FunkSec file hashes but discusses seven variants. We count eight source records and make no inference about the number of infections.

## How we reviewed Machine Speed

We checked the [publisher PDF](https://www.security.com/sites/default/files/2026-12/2026_12_Whitepaper_AI-Assisted_Attacks.pdf) with two text readers and followed the headings across page breaks. The page number and digest position in each record distinguish tables that share a page.

| Case | Appendix page | Case records | Supporting files |
| --- | ---: | ---: | ---: |
| US retailer | 42 | 0 | 4 |
| WallStreet ransomware | 44 | 4 | 14 |
| South Asian hosting and IT services | 45, upper table | 1 | 0 |
| Costa Rican betting platform | 45, lower table | 2 | 5 |
| Sacdaiku | 49 | 7 | 0 |
| Asian defense ministry | 50 | 6 | 0 |

Two utilities in the Costa Rica table already appeared in unrelated reporting. A shared file cannot establish common control. For WallStreet, the authors’ AI assessment concerns scripting. For the defense ministry, they describe signs of assistance. Neither finding identifies a specific AI framework. We left out legitimate signed files, generic suspicious-file labels, research examples and entries with unclear roles.

**Confidence applies to the exact hash and the publisher’s description.** Use a local match to review the file’s origin, time and surrounding events. The historical case score of 55 and supporting software score of 20 measure the strength of that evidence. Neither is a probability of maliciousness or a recommendation to block.
