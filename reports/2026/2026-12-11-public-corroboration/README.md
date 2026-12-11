# 11 December 2026 · Public-source corroboration

This review adds **332 source-linked records**, **272 distinct values** and **222 map IPs**.

The dated historical software observations cover 247 ARTEX, 61 CyberStrikeAI, 6 PentAGI.

## Dated deployment evidence

The source records identify the original software label, exact IP and TCP port, and service-observation day. Offensive Agency and SGITF share ONYPHE evidence. When both views document the same family, exact service and day, the record retains an alternate citation. ScanMalware capture dates refer to completed archives. The associated confidence covers historical software exposure. Operator identity, authorization, current availability and malicious activity require separate evidence. [Offensive Agency licensing and ONYPHE attribution](https://www.offensive.agency/about#licence) · [SGITF attribution](https://sgitf.org/agents/feeds) · [ScanMalware research methodology](https://scanmalware.com/blog/agentic-hacking-frameworks/)

## NemesIIS incident evidence

Acronis TRU’s original public v2 annex explicitly lists **`179.43.175[.]22:443`** as historical FleetAgent V8 command and download infrastructure during its December 10 UTC wave. It reports the same implant hash as Cynet. This supplies original numeric port evidence beyond the previously published bare IP and scheme-derived port lead. The source gives no individual socket timestamp or ARTEX ingress attribution. N-able separately identifies three exact December 9 staging and miner-delivery endpoints in its MDR cases. Artemis corroborates the intended staging destination on TCP 5999 and reports at least one blocked attempt. [Acronis TRU advisory, pp. 5, 7, 11–13](https://staticfiles.acronis.com/downloads/f4ac6eeae76bb39628ca00a8a0aa0c42) · [Cynet analysis](https://www.cynet.com/blog/beyond-recon-what-cynet-telemetry-reveals-about-nemesiis-cve-2026-142748-ransomware-staging-artex-fleet-and-active-post-exploitation/) · [N-able original evidence](https://www.n-able.com/es/blog/nemesiis-what-were-seeing-in-the-wild-what-we-did-and-are-doing-about-it) · [Artemis original case](https://artemissecurity.com/blog/nemesiis-from-iis-execution-to-credential-access)

HoneyLabs’ December 9 case documents a separate CyberStrikeAI-associated payload branch, based on a build identifier in a recovered sample and the publisher’s incident timeline. The public report leaves the numerical ingress ports and framework responsible for the exploit request undetermined. This review verified zero exact ARTEX initial-exploitation tuples or individual members of Binary Defense’s reported 4,000+ cohort. [HoneyLabs timeline](https://honeylabs.net/blog/nemesiis-cve-2026-142748-iis-aspnet) · [HoneyLabs sample identification](https://infosec.exchange/@HoneyLabs/117761211060750161) · [Prior NemesIIS scope review](../2026-12-11-nemesiis-endpoint-review/README.md)

## Separate AI-assisted cases

Microsoft’s December 8 ClickFix investigation documents abuse of legitimate OpenCode software on victim systems. The selected evidence distinguishes the browser extension’s WebSocket command channel, other campaign domains, and captured file identities. The publication timestamp is known. Per-indicator observation dates remain unspecified. [Microsoft original case and indicator table](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)

Solar incident responders published a separate September payment-platform case with four exact source addresses and differentiated activity. Where the timeline establishes exact times, the record converts Beijing local time to UTC. The publisher assesses possible agent assistance from behavior and leaves the tool identity unresolved. The Jenkins decoy report provides further source context. Its shared range and generic User-Agents remain outside the released IOC set. [Solar original investigation](https://xz.aliyun.com/news/93625) · [AI Honeypot Jenkins case](https://ai-honeypot.reworr.com/detections/2026-12-08-finland-jenkins)

The BaaRai maintainer advisory and corresponding CVE assignment identify ARTEX versions **v0.6.0 through the versions before v0.7.0** as affected, with the fix in **v0.7.0**. Release provenance and historical frontend evidence have separate scopes. [Maintainer advisory](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9v26-q86m-gcj3) · [CVE assignment](https://github.com/advisories/GHSA-xhch-x3f5-5v8v) · [Upstream fix release](https://github.com/BaaRai/ARTEX/releases/tag/v0.7.0)

[All original record details](records.json)

[Campaign context CSV](campaign-context.csv) · [Deployment leads CSV](deployment-leads.csv) · [Report host network artifacts CSV](report-host-network-artifacts.csv) · [Sourced iocs CSV](sourced-iocs.csv)
