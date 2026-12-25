# Hospital incident evidence and Chinese-language review

25 December 2026 · [Project review](../../../tools/2026-12-25-chinese-language-review.md) · [Complete CSV](records.csv) · [JSON](records.json)

[QiAnXin’s RedDrip team](https://ti.qianxin.com/blog/articles/in-depth-forensics-of-a-four-hour-attack-chain-and-two-independent-nodes-cn) reported a hospital intrusion on 27 October. Section 08 dates its incident table to **17 October 2026**. We checked every included value against that table and the [credited republication](https://www.secrss.com/articles/95077). Both pages describe a single investigation.

| Evidence | New values | What the source supports |
|---|---:|---|
| [Historical callback destination](sourced-iocs.csv) | 1 | Direct callback in the hospital case. The authors later described the node as offline. The map score of 70 applies only to its historical role. |
| [File digests](sourced-iocs.csv) | 8 | One SHA-256, five MD5 and two SHA-1 values. The final two refer to different architectures. We did not acquire or hash the samples. |
| [Filenames](report-host-network-artifacts.csv) | 10 | Host context requiring corroboration with other evidence. |

The authors associate the DesRedTeam family with the incident using historical observations and endpoint telemetry. They did not establish a specific build, a model or fully autonomous operation. The two separate investigations discussed in section 07 have no established common operator with the hospital case. We excluded their undisclosed systems.

These **19 new source records** add **19 distinct values** and **one historical IP** to the inventory. The dated fields cover the incident table's observation day, with timezone unknown. The report gives no basis for present-day blocking or geographic attribution. No independent malicious indicator is claimed.
