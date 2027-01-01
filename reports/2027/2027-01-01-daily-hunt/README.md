# 1 January 2027 · ARTEX and Hyflock

[CSV](records.csv) · [Full records and source locations](records.json) · [Report artifacts](report-artifact-observables.csv) · [Supporting tools](supporting-tools.csv) · [Incident review](../../../tools/2027-01-01-evidence-review.md)

**48 new values** entered the catalog. They comprise 37 SHA-256 digests and 11 text values. Two existing values gained another source. The reports appeared in December 2026. January 1 is the review date.

| Investigation | Source records added | New distinct values | Existing value with new evidence |
| --- | ---: | ---: | --- |
| [ARTEX, US government and supplier activity](https://socradar.io/research/artex-agents-us-government-networks/) | 22 | 21 | One filename |
| [CyberStrikeAI in the Hyflock investigation](https://ransom-isac.org/blog/hyflock-behind-the-mask/) | 28 | 27 | One supporting tool digest |
| **Total** | **50** | **48** | **2** |

## ARTEX

[SOCRadar Threat Research Unit, 23 December, p. 28](https://socradar.io/wp-content/uploads/2026/12/artex-agents-us-government-networks.pdf#page=28) and the [versioned list, lines 13–34](https://github.com/SOCRadarSTRU/STRU-threat-intel/blob/e9a9f537803b59a26dce809362ee5e1295004de9/2026-12-23-IOCs-ARTEX-Agents-Against-U.S.-Government-Networks.txt#L13-L34) provide different levels of detail. The report gives the role of each file. The list makes it possible to check digests split across lines in the PDF. Both are from the same publisher.

All ten SHA-256 values matched in the same order after joining wrapped text in two PDF readings. Row 1 identifies a modified ARTEX server in the first campaign. Rows 2–3 identify additions to a fork. The remaining seven files include task clients, integration modules and scripts. These hashes cannot identify every ARTEX build.

Rows 11–14 contain 12 text values. The catalog distinguishes five filenames, two filename patterns, three output markers, one User-Agent and one User-Agent substring. For the second client identifier we recorded only the token common to both editions. One filename was already present from [Zafran](https://www.zafran.io/resources/ai-agents-breached-federal-agencies). Matching a filename does not establish matching file content.

## CyberStrikeAI and Hyflock

[Ransom-ISAC, 30 December, sections 4.1–4.2](https://ransom-isac.org/blog/hyflock-behind-the-mask/#4-1-the-evidence-that-links-the-server-to-the-platform) links 26 scripts to one CyberStrikeAI project. The authors could not establish which model made decisions or how much the operator delegated. The following two tables have a different scope from that count of scripts.

| Original table | What the hashes describe | Count |
| --- | --- | ---: |
| [Section 6.1](https://ransom-isac.org/blog/hyflock-behind-the-mask/#6-1-the-playbooks) | Operator documents | 3 |
| [Section 9.3](https://ransom-isac.org/blog/hyflock-behind-the-mask/#9-3-indicators), rows 1–6, 9–18, 23–25 | Case files including two encryptors, installers and a ransom note | 19 |
| Section 9.3, rows 7–8 and 19–22 | Third-party drivers and shared tools | 6 |

The original HTML and its indexed rendering agree on all 28 digests. These values describe files in the investigation. They do not identify the CyberStrikeAI controller.

**Our comparison.** The digest in section 9.3, row 20 matches [Group-IB’s file table](https://www.group-ib.com/blog/cybersuperman-ai-agent/), row 7, where the label is `gp.exe`. Ransom-ISAC lists two names for the same tool. This is the fourth source record for that file in our catalog. The match connects file content across reports. It supplies no evidence that the operators, victims or mapped addresses are related.

## Confidence and limits

All 50 records come from external reporting. High confidence applies to the published file digest and its stated role. The text indicators have medium confidence because they can recur in unrelated activity. The scores are 55 for case context and 20 for shared tools. We did not acquire or hash incident binaries. We left per-file observation times unknown.

The review added no network addresses and made no changes to IP evidence scores. The [map](https://ella-bakshi.github.io/ai-attacker-threat-research/) carries a shared-file caution on 15 existing Group-IB entries. No address gained Hyflock attribution.

See [source credit and reuse terms](../../../NOTICE.md). The full JSON uses one-based data rows inside each named table, excluding headers. The PDF row numbers include the ten SHA-256 rows before the four text rows.
