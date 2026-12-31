# 31 December 2026 · File and host evidence

[Records CSV](records.csv) · [Full JSON](records.json) · [Case artifacts](report-artifact-observables.csv) · [Supporting tools](supporting-tools.csv) · [Incident review](../../../tools/2026-12-31-evidence-review.md)

Three investigations added **128 distinct values**. One existing file hash gained another source, bringing the total to **129 new records**. The new values comprise 117 SHA-256 digests, one MD5 digest and ten host artifacts. The map still contains 12,081 addresses.

| Investigation | New values | New source for an existing value | Scope |
| --- | ---: | ---: | --- |
| [CyberSuperMan](https://www.group-ib.com/blog/cybersuperman-ai-agent/) | 97 | 1 | Group-IB’s file appendix |
| [OMPLocker](https://socradar.io/research/omplocker-ai-agents-ransomware-indian-govtech-supplier/) | 26 | 0 | An Indian government technology supplier |
| [Oktos](https://socradar.io/research/oktos-agentic-c2-framework/) | 5 | 0 | Downloaders, agents and a supporting file |

## CyberSuperMan

[Group-IB, 10 December](https://www.group-ib.com/blog/cybersuperman-ai-agent/), *File Hashes*. We compared the original HTML table with an indexed copy of the same article. The two readings agree on all **113 filename and SHA-256 pairs**. We already had 15 with this source, including the six archives described in the [28 December review](../2026-12-28-group-ib/README.md).

Row 7, labelled `gp.exe`, matches a digest already recorded under two other sources. We retained the original roles and added a Group-IB membership. Matching file content cannot identify a common operator. Rows 107 and 108 each describe a range of names against a single digest. We counted each digest once.

Seven of the new records are in the supporting tools file. The other 91 are report artifacts. Group-IB discussed ARTEX and CyberStrikeAI in the same investigation. The appendix does not assign every file to one framework or show that every file reached a victim.

## OMPLocker and India

[SOCRadar Threat Research Unit, 25 December](https://socradar.io/research/omplocker-ai-agents-ransomware-indian-govtech-supplier/), *Indicators to Hunt For* and *Who Was Affected?*, and the [publisher’s versioned list](https://github.com/SOCRadarSTRU/STRU-threat-intel/blob/2dcc340f1eaa8e219e6f1a85b57ce09753afae68/2026-12-25-IOCs-OMPLocker-AI-Agents-Behind-a-Ransomware-Attack-on-an-Indian-GovTech-Supplier.txt#L16-L31).

* The list contains 15 SHA-256 digests and one MD5. Four of the 16 also appear in the article with a specific role. We preserved those four identities once each. The other 12 are publisher-listed files without an assigned function.
* The article supplies three note names, two User-Agent strings, two identity-provider object names and three container names. The broad encrypted-file pattern was too generic for inclusion.
* The public [Windows](https://bazaar.abuse.ch/sample/8c7fe98c93fb852cdc041f4ef0e127b41315cfec7b7d6ebd28cd92e2fd624510/) and [stealer](https://bazaar.abuse.ch/sample/2cb3d631fc860f3269ece6116ee3c078dfa8a749d858cde2be832b799d929027/) entries credit SOCRadar. Their dates record repository submissions. They do not independently confirm the attack.

The India association is limited to the supplier campaign. The publisher assesses the extent of AI involvement with moderate confidence. We found no basis to attribute these artifacts to ARTEX or CyberStrikeAI.

## Oktos

[SOCRadar, 16 December, revised 28 December](https://socradar.io/research/oktos-agentic-c2-framework/), *Host Indicators*, rows 1–5, and [the pinned list](https://github.com/SOCRadarSTRU/STRU-threat-intel/blob/966201f1e5cb3c12ade6a45c7066978fa990fa30/2026-12-16-IOCs-Oktos%3A-An-Agentic-C2-Framework-for-Post-Exploitation.txt#L15-L19) agree on all five digests. Two identify reported downloaders. Two identify the Linux and Windows agents. The fifth is a supporting VShell file. We did not apply an individual victim, date or version to the entire table.

## Reading the records

Data row numbers start at 1 after the header. The JSON also records the printed Group-IB hash, row number including the header, publisher file references and available secondary metadata. We use high confidence for an exact match to the published literal. The project scores are 55 for historical case context and 20 for supporting tools.

All additions are externally reported. We did not acquire or hash the binaries. Individual victim observation times remain blank. Use a file match with local telemetry and verify the role before acting, especially for dual-use software, filenames and client labels.
