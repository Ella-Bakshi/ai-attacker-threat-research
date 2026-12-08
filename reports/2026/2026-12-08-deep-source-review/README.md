# 8 December 2026 · Deep source review

This review adds **45 source-linked records**, **45 distinct values** and **38 unique IPs** to the map.

## Historical deployment observations

ScanMalware’s December 8 UTC archive supports **36 ARTEX and 4 CyberStrikeAI** observations with exact IPs, TCP ports and archive completion dates. We cross-checked 172 original captures from eight index pages. Eleven ARTEX observations qualified after a second check of the publisher’s archived fingerprint metadata, timestamps and same-origin evidence. The evidence carries medium confidence and score 20 for historical software exposure. It leaves operator identity, authorization, current availability and malicious C2 use undetermined. [ScanMalware methodology](https://scanmalware.com/blog/agentic-hacking-frameworks/) · [ScanMalware research-use terms](https://scanmalware.com/terms/#7-scan-results-and-our-content)

A separate Offensive Agency profile documents an ARTEX console on the exact TLS service at `84.32.70[.]155:443` on December 1, at day-level precision. NHN Cloud independently lists the address for communication-history review in its incident notice. The overlap supports an address-level association only. [Offensive Agency service record](https://www.offensive.agency/api/v1/hosts/84.32.70.155) · [Offensive Agency, data by ONYPHE](https://www.offensive.agency/about#licence) · [NHN Cloud notice](https://www.nhncloud.com/kr/support/notice/10363)

## Incident reporting

NHN Cloud’s December 6 notice identifies two addresses for customers to check in their logs. The notice supplies no per-address observation time, port or command-and-control role. NHN PAYCO’s December 8 notice documents a separate customer-impact timeline. The notices leave ARTEX use, AI assistance and any address-specific PAYCO activity undetermined. [NHN Cloud incident notice](https://www.nhncloud.com/kr/support/notice/10363) · [NHN PAYCO customer notice](https://oc.payco.com/payco/hc/notice/5631/)

CrowdStrike’s December 7 Apereo CAS investigation supplies one historical C2 address and one recovered binary SHA-256. The report describes established contact over TCP 8443 on October 4 UTC. Whether the repeated connection attempt on October 5 succeeded remains unclear. These two records belong to a separate LLM-assisted incident for which the publisher names no attack framework. [CrowdStrike’s original research, Table 3 and Case 1](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/)

## Upstream and source checks

PentAGI released MIT-licensed Community Edition v2.3.0 on December 8 at 04:02 UTC. The announcement also describes the separately licensed Enterprise 3.0. The earlier registry pin continues to identify the source used for historical artifact review. [Official release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) · [Pinned Community license](https://github.com/vxcontrol/pentagi/blob/bfe9bf15a5748c71d265cad6c1ef8eab293ce98b/LICENSE)

Rechecks of AhnLab, Microsoft and JPCERT/CC confirmed that the selected original literals are still published. Their role or framework attribution remains unresolved. Microsoft’s hunting query and IOC table still differ on the final octet of one address. The FBI repeats the IOC table value and attributes it to Microsoft. [AhnLab original](https://asec.ahnlab.com/en/95845/) · [Microsoft Storm-3358 research](https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/)

SGITF’s CSV download returned HTTP 504 on the late retry. This pass found zero new independently confirmed malicious ARTEX or CyberStrikeAI C2 indicators. All tool and incident associations are scoped per record. [SGITF feed page](https://sgitf.org/agents/feeds)

[Historical deployment leads CSV](deployment-leads.csv) · [Incident context CSV](campaign-context.csv) · [Campaign IOCs CSV](sourced-iocs.csv) · [All reviewed records](records.json)
