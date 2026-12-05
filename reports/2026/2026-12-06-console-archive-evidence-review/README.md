# 6 December 2026 · Console archive evidence review

This review adds **9 evidence records** across **9 newly cataloged values**, including **7 newly selected IP addresses**.

| Software | Exact IP and TCP port pairs | Observation dates (UTC) |
| --- | ---: | --- |
| ARTEX family | 7 | 16–25 November 2026 |
| PentAGI | 2 | 23 November 2026 |

Six ARTEX-family captures paired the recorded IP, port and completed primary page with a script served by the same origin. The script matched the publisher-documented structural fingerprint of the ARTEX login module. This supports identification of the frontend component. One further ARTEX record uses a named virtual host. It retains the hostname, the archive-recorded primary IP and port, and the matching title and favicon. [ScanMalware research](https://scanmalware.com/blog/agentic-hacking-frameworks/) · [Original ARTEX archive](https://scanmalware.com/hunts/22d4142c-3110-42e5-9dc5-1d1c30ce6587)

The two PentAGI observations identify separate HTTPS ports on one address. Each original capture records a successful document transaction from the requested IP and port and includes the PentAGI certificate issuer and matching favicon. The dated records use the original transactions and certificate metadata. The archive displays secondary-network titles separately. [PentAGI archive and marker provenance](https://scanmalware.com/hunts/31900be0-7921-4e51-86b2-eac59bcc3c89)

All nine observations are **passive deployment leads at evidence score 20**. Operator identity, authorization, a malicious C2 role, and current operation remain unestablished. This review found zero qualifying CyberStrikeAI services. ScanMalware supplied the original historical evidence. [Archive API documentation](https://scanmalware.com/api-docs) · [Research reuse terms](https://scanmalware.com/terms/#7-scan-results-and-our-content)

[Records CSV](records.csv) · [Source locators and evidence](records.json) · [Passive deployment leads](deployment-leads.csv) · [Public map](https://ella-bakshi.github.io/ai-attacker-threat-research/)
