# 3 December 2026 · Global threat research

This review adds **51 evidence records** across **49 newly cataloged values**, including **7 newly selected IP addresses**.

## Campaign evidence and defensive observables

- **Sophos CTU** documented two historical operator hosts in an ARTEX campaign concentrated in the financial sector. The three exact service records cover two model gateways and one exposed staging directory. Three digests identify the same staged AdaptixC2 file. The observed campaign window ran from 9 October to 11 November. The service records retain unknown per-service calendar dates. [Original investigation and Table 3](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign#countermeasures-and-indicators)
- **Arctic Wolf Labs** added six new source addresses and corroborated a previously cataloged PentAGI source address. These reflect historical scan-origin or source-activity telemetry. The report also supplies five ARTEX host artifacts and 16 published user-agent observations or fingerprints, including a separate source membership for a known ARTEX user agent. Per-value calendar dates and source ports are unspecified. [Original indicator table](https://arcticwolf.com/resources/blog/agentic-intrusions-in-the-wild/)
- **CloudSEK** published an Ed25519 key blob associated with React2Keys SSH persistence. Its AI-assisted credential-theft case has no established ARTEX or CyberStrikeAI relationship. [Original incident report](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft)
- **Ohey** reported exact SHA-256 digests for a Coruna dispatcher and a separate Coruna stage. The indicators concern a historical mobile exploit-kit case. File identities are publisher-reported. [Original file table](https://ohey.ca/research/coruna-darksword-philippine-casino-network/#file-hashes-sha-256)
- **eSentire** supplied seven exact User-Agent strings and two substring selectors. The strings are low-specificity correlation context and use score 0. [Original advisory and observations](https://www.esentire.com/security-advisories/increase-in-artex-and-other-autonomous-penetration-testing-framework-usage)

## Independently computed fingerprints

- Computed SHA-256 over the exact pinned RedAmon Compose manifest bytes for v8.0.0 and v8.0.3. Recomputed the Git blob identity for each file and checked a different digest at the prior v7.9.0 release. These are static software references. [v8.0.0 manifest](https://github.com/samugit83/redamon/blob/e384d6a9425bb55890639b45f7d95e5a3ac69f80/docker-compose.yml) · [v8.0.3 manifest](https://github.com/samugit83/redamon/blob/03c570a3907f4dae37e2e679bdd3c6504da4c1e9/docker-compose.yml)
- Validated the Ed25519 wire structure and derived the OpenSSH SHA-256 fingerprint of the React2Keys public key. This is an independent transformation of the published key and shares the publisher's incident attribution. [CloudSEK persistence evidence](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft)

## Project and source review

RedAmon v8.0.0 is the latest stable GitHub Release. v8.0.3 is a later annotated source tag. The registry records Arctic Wolf's framework-level RedAmon observation and GTIG's historical Strix observation. Both leave exact deployed versions unspecified. [RedAmon release](https://github.com/samugit83/redamon/releases/tag/v8.0.0) · [RedAmon source tag](https://github.com/samugit83/redamon/tree/v8.0.3) · [Arctic Wolf](https://arcticwolf.com/resources/blog/agentic-intrusions-in-the-wild/) · [GTIG](https://cloud.google.com/blog/topics/threat-intelligence/ai-vulnerability-exploitation-initial-access)

Endor Labs identifies BaaRai ARTEX v0.7.1 as the fixed version for GHSA-9fqx-7xv3-gj58. The disclosure is a version-safety reference. CERT-EU's Vigilo is adjacent defensive tooling. [Endor Labs disclosure index](https://www.endorlabs.com/research/vulnerability-reporting-transparency) · [CERT-EU Vigilo](https://cert.europa.eu/blog/vigilo-open-source)

Portugal's SIS reported malicious use of AI attack tools against Portuguese victims and identified ARTEX as a prominent example. Canada supplied aggregate exposure context. The Italian feed, Swiss distribution and Recorded Future case material lacked accessible, attributable exact public values in this review. ThreatFox's `offensive-agency` tags identify the shared source for those observations. [Portugal SIS](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/) · [Canadian Centre for Cyber Security](https://www.cyber.gc.ca/en/news-events/cyber-threat-actors-increasingly-use-automated-ai-enabled-tools-cyber-attacks) · [ThreatFox](https://threatfox.abuse.ch/browse/)

No new independently verified malicious C2 or India-specific targeting was established. This release preserves the 35 previously unverified canonical relationships.

[Evidence records CSV](records.csv) · [Full record JSON](records.json) · [Summary](summary.json)
