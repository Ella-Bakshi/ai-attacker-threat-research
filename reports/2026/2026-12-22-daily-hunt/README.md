# 22 December 2026 · ARTEX and CyberStrikeAI evidence review

[Lupovis](https://www.lupovis.io/blog/ai-agent-lost-foothold-ransomware-cron) reported 20 distinct host artifacts in an operator workspace it associated with ARTEX. We added them as **context for incident review**. None establishes that a device ran ARTEX, that ransomware reached a victim or that a named file is malicious on its own.

[Host artifacts](report-host-network-artifacts.csv) · [Full record details](records.json) · [Case and advisory review](../../../tools/2026-12-22-evidence-review.md) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

| Change | Count |
| --- | ---: |
| Contextual records from one publisher | 20 |
| Distinct values new to the master | 20 |
| New incident indicators or independently verified malicious artifacts | 0 |
| New map addresses or address observation dates | 0 |

## What the operator logs establish

In its [19 December report, Figure 3 and surrounding text](https://www.lupovis.io/blog/ai-agent-lost-foothold-ransomware-cron), Lupovis ties the workspace to ARTEX through operator labels and other case material. Its investigators had access to the operator’s records. They could not observe the outcome inside the affected organization.

| Date in December 2026, UTC | Evidence |
| --- | --- |
| 11 at 04:38 | The console first recorded the entry host. |
| 13 at 07:21:46 | Last check-in from that host in the logs the researchers obtained. |
| 15 at 07:00:57 | The operator’s log records a launch attempt after three rehearsals. |
| 16 at 16:30 | Available logs end without another check-in. |

We calculated **47 hours, 39 minutes and 11 seconds** between the last check-in and the launch attempt. Successful encryption remains unconfirmed. That interval also cannot rule out harm through another channel.

## How we counted the artifacts

We compared the original [Indicators appendix](https://www.lupovis.io/blog/ai-agent-lost-foothold-ransomware-cron) with a separate text rendering of the same publication. The 19 full digest entries refer to 15 distinct file labels. Four entries share one filename and two share another. We counted each label once. A separate entry gives two more library names. The last three records describe a directory, a scheduled task and a Group Policy object.

| Type | Records |
| --- | ---: |
| Filenames | 16 |
| Paths, including one relative path | 2 |
| Scheduled task | 1 |
| Group Policy object | 1 |

**High confidence applies to the reported spelling and role.** The values have low specificity on their own. A name may also occur in legitimate software. Review it alongside relevant host history before drawing conclusions. We left item-level dates empty because the report dates the collection and the incident, without giving individual observation windows for these names.

We excluded a short digest prefix and the 19 full digest strings from the hash catalog. The appendix does not specify their algorithm. Length alone cannot establish it. We did not acquire file samples or verify their contents.

## What changed for CyberStrikeAI

[Microsoft’s 21 December follow-up](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/) revisits the [ISP intrusion first described on 1 December](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/). Our [five existing records](../2026-12-02-daily-hunt/README.md#incident-and-forensic-evidence) retain their original roles. The compromised hosts communicated with infrastructure that hosted a CyberStrikeAI console. Microsoft could not determine which actions went through the framework.

We counted the first evidence label in each of the report’s 30 ATT&CK entries. **17 refer to activity linked to the ISP intrusion and 13 describe documented capabilities.** The 17 entries do not measure autonomous actions. The [framework review](../../../tools/2026-12-22-evidence-review.md) explains the count and separates additional cases.

The catalog now contains **22,947 records** and the master contains **24,188 distinct values**. The map continues to cover **12,080 unique addresses**. This review changes no address scores or campaign labels.
