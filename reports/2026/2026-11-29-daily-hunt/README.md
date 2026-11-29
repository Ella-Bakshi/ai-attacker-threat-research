# 29 November 2026 · Global public-source review

This report adds **136 evidence records**, **134 new catalog values** and **124 selected IPs**. The additions include 132 passive deployment observations and 3 publisher-reported campaign context records plus one workspace artifact. No new malicious command-and-control role was established.

## Original reporting

- **ARTEX in Vietnam.** Huntback linked an operator workspace to targeting of Vietnamese mobile games. It dates planner logs to 10–22 November. Those dates describe the contents of the workspace. [Original report](https://huntback.io/blog/artex-vietnam-mobile-games-wallets)
- **CyberStrikeAI and Indian lenders.** Huntback reported a workspace focused on India's lenders and payment services, with diagnostic logs dated 12–14 November. Its report distinguishes the workspace evidence from CERT-In's Crafty Falcon campaign. The host and the workspace-root artifact are retained as separate records. [Original report](https://huntback.io/blog/cyberstrikeai-india-lenders-core-banking-memory-dump)
- **PentAGI-associated lab.** Huntback reported a dated directory observation on an already cataloged host associated with PentAGI. The service port belongs to the published directory, with first logged use on 21 November at 04:43:22 UTC. [Original report](https://huntback.io/blog/pentagi-netscaler-lab-cve-2026-88771)

## Passive deployment evidence

The current Offensive Agency snapshot supports 93 historical deployment records across ARTEX, CyberStrikeAI, Cairn, AutoCVE, PentAGI and RedAmon. The publication retains the provider's single explicit port and host-level dates. Exact service dates are unknown. Attribution **offensive.agency, data by ONYPHE**, under CC BY 4.0. [Provider methodology](https://www.offensive.agency/about) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

A historical backfill of ThreatDefence's pinned November 26 inventory adds four AutoCVE and 28 HexStrike AI records. AutoCVE has a branded page title. HexStrike AI has a documented product classification, with a generic page title that provides no additional corroboration. The publisher dates apply to the listed services. Attribution © 2026 ThreatDefence Pty Ltd and contributors, with Shodan identified as the observation source. [Pinned inventory](https://github.com/ThreatDefence/agentic-attack-detections/blob/e737b21045e9f6b4dcaac4c3a881c11646c568e8/exposure/consoles.csv) · [MIT license](https://github.com/ThreatDefence/agentic-attack-detections/blob/e737b21045e9f6b4dcaac4c3a881c11646c568e8/LICENSE)

Seven more rows in that inventory name branded consoles on five ARTEX, one CyberStrikeAI, and one PentAGI service. Each observation cites the exact source row and its date.

The public SGITF and Offensive Agency inventories share ONYPHE provenance. Restricted exports and leads without sufficient public evidence remain private.

[Records](records.csv) · [Passive leads](deployment-leads.csv) · [Campaign context](campaign-context.csv)
