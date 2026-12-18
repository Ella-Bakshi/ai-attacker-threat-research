# 18 December 2026 · Incident evidence and corrections

This review adds **92 source records** covering **85 new values**. The [map](https://ella-bakshi.github.io/ai-attacker-threat-research/) gains **11 historical traffic sources** from one victim disclosure. We confirmed no new command servers.

[39 incident indicators](sourced-iocs.csv) · [53 contextual artifacts](report-host-network-artifacts.csv) · [All records in CSV](records.csv) · [Full evidence in JSON](records.json) · [Framework review](../../../tools/2026-12-18-evidence-review.md)

| What we added | Incident indicators | Contextual records | Scope |
| --- | ---: | ---: | --- |
| Apify | 11 | 3 | Traffic sources, one request header and two application labels |
| Microsoft and Field Effect | 19 | 23 | DEUTZ case file hashes, names and local paths |
| SOCRadar and N-able | 9 | 1 | Second NemesIIS operation files and a separate observation of a status label |
| SafeDep | 0 | 10 | Workflow definitions and output names |
| Modat with CERT.PT and Symantec | 0 | 6 | CyberStrikeAI workspace evidence, task names and a marker template |
| Zafran | 0 | 4 | Three filenames and a certificate digest |
| Unit 42 and ReliaQuest | 0 | 6 | User agent references with different levels of specificity |

## Why the map gained 11 addresses

[Apify’s 14 December report](https://blog.apify.com/apify-security-incident-november-2026/) describes unauthorized access on **9–10 November UTC**. The company identified ARTEX on 16 November using three signals, including a header on 68 rejected logins and application labels in five log entries. Its corrections rule out the earlier laptop explanation and acknowledge changes to some customer accounts.

We reconciled the text with the table under *Attacker IP addresses*. Of 12 rows, 11 carry the confirmed label. Only those 11 enter the map. Each receives **55** for victim-reported incident traffic. The addresses could represent proxies or compromised machines. The report supplies no service port or individual observation time. Those fields stay empty. The incident window is recorded separately in the JSON.

## Two publications about the DEUTZ updater

[Field Effect, 4 December](https://fieldeffect.com/blog/credential-stealing-vbs-malware-deutz) detected the activity on 3 December. [Microsoft, 14 December](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/) traces the first beacon installations to 2 December at 19:00 UTC and wider delivery to 3 December at 01:00 UTC. Microsoft assesses automation by an agentic framework and expresses lower confidence about an ARTEX derivative. The records stay under **OtherAIThreatResearch**. Neither the vendor’s legitimate updater nor its whole domain is a blocking recommendation.

**Our comparison.** All 19 hash and filename pairs in Microsoft’s file table agree with its detection query. They cover 14 different names. Four names refer to multiple hashes. The two sections are one source. Five script paths in Field Effect’s report end in filenames in Microsoft’s table, and the publishers agree on the staging directory. A matching path cannot establish which variant ran.

The seven named deliveries span **1 hour, 43 minutes and 17 seconds** on 3 December, from 01:34:06 to 03:17:23 UTC. We attached each first-delivery timestamp to its script name. Assigning one name’s time to multiple different digests would overstate the evidence. Microsoft’s Figure 1 also distinguishes a configured upload from a confirmed transfer.

## CyberStrikeAI

[Modat and CERT.PT, 14 December](https://modat.io/blog/when-the-attacker-is-an-ai-agent/) describe activity from **25 September through 8 October** in Portugal. Workspace paths and the recorded conversation identify the framework. CERT.PT matched 170,328 decrypted records to a victim database. A hosting provider confirmed a privileged session and use of a backup restore function. Investigators examined five organizations, with different levels of corroboration. They did not confirm domain-wide control. We retained two operator-side paths and no victim identifiers.

[Symantec’s 15 December summary](https://www.security.com/threat-intelligence/ai-assisted-attacks-machine-speed) rounds a Taiwan incident to about nine minutes. The [white paper, page 20](https://www.security.com/sites/default/files/2026-12/2026_12_Whitepaper_AI-Assisted_Attacks.pdf#page=20) reports about 480 distinct commands in **9½ minutes** and a median gap of one second. Those are two accounts of the same case. The paper links a marker to that case and a separate hosting incident. Its [appendix on page 46](https://www.security.com/sites/default/files/2026-12/2026_12_Whitepaper_AI-Assisted_Attacks.pdf#page=46) lists three scheduled task names without tying each to a particular victim. We retained those as context.

## ARTEX case evidence

| Source | What the evidence supports | Attribution limit |
| --- | --- | --- |
| [PLANET IC, 10 December update](https://www.planet-ic.de/status/) | The German provider identified ARTEX in a November intrusion. | Its [regulator’s earlier notice](https://www.datenschutz-mv.de/datenschutz/publikationen/Planet-IC/) relays information from the provider. It provides no independent tool attribution. |
| [cyber_Folks, 15 December](https://cyberfolks.pl/blog/komunikat-cyberbezpieczenstwo/) | A Polish provider reported unauthorized access to one hosting server overnight on 12–13 December. It says the traces point to ARTEX. | A likely interest in software activation codes does not identify the operator. |
| [Unit 42, 15 December](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/8af701485cac7fe05e324da68cb44bef57441338/2026-12-15-ARTEX-use-in-CL-CRI-1331-activity.txt) | The Inception investigation found ARTEX evidence. We kept three contextual headers and excluded the generic client-library header. | Unit 42 leaves open whether Inception or an associate operated the tool. [ReliaQuest’s 9 December analysis](https://reliaquest.com/threat-research/threat-report/why-ai-pen-testing-tool-artex-leaves-a-huntable-naming-pattern/) also distinguishes software references from observed requests. |
| [SafeDep, 16 December](https://safedep.io/blog/artex-in-the-wild) | The report traces workflow changes in two repositories to an ARTEX workspace on 16 December. It documents one successful run. | Execution in the second repository remains unknown. Commit identities do not identify the operator. |
| [Acquia, 16 December](https://www.acquia.com/blog/preliminary-incident-report-security-incident-november-2026) | Acquia detected activity late on 21 November and describes ARTEX-like behavior based on names and timing. | The company’s wording does not establish an exact build. |
| [Zafran, 17 December](https://www.zafran.io/resources/ai-agents-breached-federal-agencies) | Operator evidence from 27 November to 14 December indicates footholds at four US federal agencies, a research platform and an association. | The certificate issue date belongs to the certificate. It cannot date an intrusion. |
| [Okta, 17 December](https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/) | Okta describes O-UNC-103 targeting US semiconductor and media organizations with several frameworks, including ARTEX. | Okta reports overlap with VAPOR PANDA. We kept the clusters distinct and excluded customer-only indicators. |

## What changed in the NemesIIS assessment

[SOCRadar’s 15 December update](https://socradar.io/blog/global-nemesiis-campaign-cve-2026-142748/), on a page revised 16 December, reports a second server running POJUN, an ARTEX derivative. The researchers assess the server’s role with moderate confidence. Their records show activity on **52 hosts across 26 organizations** and overlap with the [earlier 532-host group](../2026-12-13-daily-hunt/README.md#why-532-and-527-describe-overlapping-groups). Adding the two totals would count some systems twice. We retained nine case file hashes in the broader operation and excluded the general-purpose tunneling tool. Those hashes do not establish who wrote the files or which framework ran them.

[N-able, 17 December](https://www.n-able.com/blog/a-nemesiis-attack-chain-that-removes-security-tools) corroborates the previously recorded output label. [Field Effect’s follow-up](https://fieldeffect.com/blog/nemesiis-how-the-campaign-evolved) also cautions against assigning the wider exploitation wave to a particular framework. The label alone remains insufficient for attribution. [Vectra](https://www.vectra.ai/blog/nemesiis-artex-ran-full-attack-chains-hours-after-the-first-exploit) traces the estimate of over 4,000 ARTEX nodes back to [Binary Defense](https://binarydefense.com/resources/blog/nemesiis-cve-2026-142748-remote-code-execution-in-classic-asp-net-on-iis). No independent count or membership list was established.

We compared the [11 December Sophos annex](https://github.com/sophoslabs/IoCs/blob/90fa8b34351881764ed3fe5c3557f3a609efd8da/NemesIIS_IOCs_Dec2026.csv) with its [14 December revision](https://github.com/sophoslabs/IoCs/blob/1ee04312944bb97be6e991126f1966302471159e/NemesIIS_IOCs_Dec2026.csv). After excluding the header and description, the revision has 526 rows and 524 distinct rows. All 474 earlier distinct rows remain. None of the 50 additional distinct rows carries an explicit ARTEX label. We excluded them.

## Scope and use

We reviewed original incident disclosures, public indicator tables, release metadata and corrections through 18 December IST, with earlier reports included for context. [Portugal’s CNCS, 14 December](https://www.cncs.gov.pt/docs/orientacao-tecnica-cncs-artex.pdf#page=1) reports roughly 40 ARTEX-associated incidents through the first week of December. This national total cannot be assigned to the separate CyberStrikeAI case.

The indicators come from publishers. Our work reconciles sources, dates, variant counts and evidence roles. We did not acquire new malware samples, verify a new malicious IOC independently or import private provider exports. The 35 previously unresolved catalog records remain separate. This is a selection of accessible evidence. Consult the [confidence methodology](../../../docs/methodology.md) before using the records.
