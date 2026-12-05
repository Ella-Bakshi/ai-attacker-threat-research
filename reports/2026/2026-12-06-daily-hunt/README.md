# 6 December 2026 · Global threat research

This review adds **127 evidence records** across **127 newly cataloged values**, including **103 newly selected IP addresses**.

## FBI historical infrastructure

The [5 December FBI IC3 public service announcement](https://www.ic3.gov/PSA/2026/PSA261205) lists 102 IPv4 addresses associated with historical AI-enabled attacks involving ARTEX and other frameworks. We matched every entry to the [companion STIX bundle linked from the PSA index](https://www.ic3.gov/PSA/2026/I-120326-PSA_stix_bundle.json). The HTML and STIX share one publisher and one evidence lineage. The STIX report is internally dated 3 December, and the final HTML advisory is dated 5 December. Every entry receives evidence score **55** for the FBI-reported historical role.

The FBI publication provides a campaign-level lower bound of October 2026. Individual addresses have no specific ports, attack dates, C2 designations, tool assignments or named victim links in the evidence. The bundle's indicator validity dates are distinct from observations. The advisory also gives an example ARTEX-related User-Agent string. It is retained as an example only and is outside the catalog delta.

## Strix and Cairn payment-processor campaign

[SOCRadar's original report](https://socradar.io/blog/ai-agents-compromised-payment-processors-737793-cards/) was published on 30 November and updated on 4 December. Appendix B supplies 19 exact observables across two IPs, four IP/port endpoints, two public SSH key fingerprints and eleven campaign file hashes. One bare Cairn IP has an explicit source-reported historical C2 role at score **70**. Its separate port records preserve the reported exfiltration and callback roles. The existing port-8000 deployment observation has separate provenance. SOCRadar assesses the Cairn workers' role in the thefts at medium confidence. The documented 17–25 November Strix assessment window stays at campaign scope.

## Neural Override sample identities

[Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/) provides six SHA-256 hashes for a separate Windows RAT family. Five match [Unit 42's September note](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-09-15-Neural-Override-AI-Orchestrated-RAT.txt). The December report adds the Windows executable identity and renumbers the older rollback build. The earliest build predates the AI integration. These hashes identify publisher-analyzed samples. Unit 42 did not recover the external industrial-control module or document an industrial-control intrusion in this analysis.

## Coverage and our own work

[Silent Push](https://www.silentpush.com/blog/agentic-offensive-frameworks/) published aggregate CyberStrikeAI deployment counts and reserved its address-level research for customers. [Recorded Future](https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure) documented November deployment turnover in aggregate. [Sri Lanka CERT](https://www.cert.gov.lk/alerts/CERT-NCSOC-0237.htm) pointed to the November FBI FLASH already in the catalog, and [CERT-EU](https://www.cert.europa.eu/publications/threat-intelligence/cb26-12/) summarized previously sourced incidents. Eight tracked upstream projects were checked for release and tag changes. No newer release or tag was verified.

The [Offensive Agency](https://www.offensive.agency/) snapshot changed versus 4 December. Its date fields describe the host rather than individual services. The SGITF snapshot and ThreatDefence source revisions were unchanged. Unresolved provider-only leads remain private. Today's independent work checked source literals, STIX relationships and sample lineage. It yielded zero independently derived malicious IOCs. Enrichment used local IPtoASN and DB-IP datasets. No candidate infrastructure was contacted.
