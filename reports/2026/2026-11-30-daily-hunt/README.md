# 30 November 2026 · Global public-source review

This review adds **119 evidence records**, **119 distinct catalog values**, and **65 selected IPs**. All additions have a documented public source and role. Publisher-reported campaign C2, when present, remains historical.

## Historical software deployments

The 54 deployment records preserve exact IP-and-port pairs. Offensive Agency provides 45 source memberships, including three exact dated service observations on 29 November. The other 42 carry publisher host-date bounds. Ten records have exact archived ScanMalware observations, including two that also have Offensive Agency evidence. SGITF provides one exact AntiFox TLS service observation dated 26 November. ScanMalware supplies archived observations only. Offensive Agency and SGITF both rely on ONYPHE data and can overlap. These records describe historical software exposure. Ownership, authorization, current operation, incident ties and victim geography remain unestablished. [Offensive Agency API](https://www.offensive.agency/api) · [SGITF feeds](https://sgitf.org/agents/feeds) · [ScanMalware terms](https://scanmalware.com/terms)

## Incident reporting

- **Traccia** reported the signup display name `Artex Probe` in its 25 November incident. The underlying tool and actor remain unconfirmed. **Okta and Permiso** described a shared disposable mailbox domain observed in signup telemetry. Its record is shared-service context. [Traccia incident report](https://traccia.ai/blog/artex-probe-incident-report/) · [Okta and Permiso research](https://www.okta.com/blog/threat-intelligence/ai-agents-prefer-specific-disposable-email-services-during-ident/)
- **Beazley Security Labs** documented three case-specific operator and harness-support addresses from its September LARA investigation. The source gives no per-address port or observation time. [LARA forensic analysis](https://labs.beazley.security/articles/lara-what-an-ai-attack-harness-wrote-down)
- **SOCRadar** reported three historical C2 roles in two separate cases. Its LostTrust report identifies a custom control-plane host observed answering on 21 November without a published port. Its BabidiGhost report identifies a configured cron callback and a separate command endpoint. Their per-service observation times are unknown. Other case records preserve operator, compromised-host, recovered configuration and artifact roles. This review found no new incident C2 evidence attributed to ARTEX, CyberStrikeAI, PentAGI, AutoCVE or HexStrike AI. [LostTrust](https://socradar.io/blog/losttrust-revival-eclipse-ransomware-targets-us/) · [BabidiGhost](https://socradar.io/blog/babidighost-metabase-takeovers/)

## Software and release evidence

We independently computed five executable-member SHA-256 values from the official BaaRai ARTEX v0.7.0 release archives and rechecked the five publisher-listed archive checksums. These are exact release fingerprints. Exaforce contributes four software observations tied to the fork it examined. The tool registry adds new default-branch observations for ARTEX, Strix and DarkMoon and records the AGPL-3.0 license at DarkMoon v1.7.0 alongside the earlier inspected GPL-3.0 revision. [ARTEX release](https://github.com/BaaRai/ARTEX/releases/tag/v0.7.0) · [Exaforce source analysis](https://www.exaforce.com/blogs/inside-artex-technical-teardown) · [DarkMoon release](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)

## Coverage limits

The public review covered recent research and selected historical sources. Microsoft’s ARTEX demonstration reuses public examples and supplied no new incident indicators. The linked Italian CSIRT publisher feeds returned HTTP 403. This review found zero new independently verified malicious C2s. [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/) · [CSIRT Toscana republication](https://csirt.regione.toscana.it/impiego-di-agenti-di-ia-in-campagne-di-compromissione-automatizzate-bl01-261123-csirt-ita/)

[All records](records.csv) · [Historical deployments](deployment-leads.csv) · [Source-reported IOCs](sourced-iocs.csv) · [Software fingerprints](software-fingerprints.csv)
