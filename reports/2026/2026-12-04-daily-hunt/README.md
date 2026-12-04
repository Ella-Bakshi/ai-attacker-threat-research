# 4 December 2026 · Global threat research

This review adds **25 evidence records** across **24 newly cataloged values**, including **3 newly selected IP addresses**.

## TZRat case evidence

ESET Research reported two Android spyware sample identities, historical administration-panel infrastructure and host artifacts. Its linked IOC annex supplies MD5, SHA-1 and SHA-256 values. We pinned the annex to the publisher's commit and checked each list against its Git blob identity. The SHA-1 values match the article's named sample rows. The other hash lists identify the sample set without asserting per-file cross-hash pairings. [ESET investigation](https://www.eset.com/blog/en/research/silent-takeover-new-android-malware-secretly-streams-screens/) · [Pinned ESET annex](https://github.com/eset/malware-ioc/tree/1889c1d8eecdf4cf2b4e936a380d5d8ceceda281/tzrat)

The configured registration hostname retains ESET's C2 role. The other published domains and three selected literal IPs retain historical administration-panel roles. First-seen dates describe the publisher's panel observations. The Network table groups six hostnames in one row, so its group date stays in the source locator for those names. Five Cloudflare addresses stayed out of this release. ESET explicitly describes server-side AI assistance as an unproven hypothesis and the DarkSword infrastructure overlap as inconclusive. No ARTEX, CyberStrikeAI or India-targeting relationship was established. [ESET Network table and analysis](https://www.eset.com/blog/en/research/silent-takeover-new-android-malware-secretly-streams-screens/#iocs)

## Independent ARTEX software fingerprints

- Recomputed the SHA-256 of the retained official v0.7.1 CycloneDX SBOM and matched it to the publisher's digest. The record identifies the exact release document. [BaaRai v0.7.1 release](https://github.com/BaaRai/ARTEX/releases/tag/v0.7.1)
- Recomputed the SHA-256 and Git blob identity of the v0.7.1 favicon from the pinned source. The bytes match an earlier ARTEX revision, so this asset provides lineage evidence at both revisions. [Earlier reference](https://github.com/BaaRai/ARTEX/blob/81eab87d166dddfc0d8be2707eadec788b61be0d/web/src/app/favicon.ico) · [v0.7.1 reference](https://github.com/BaaRai/ARTEX/blob/6479ed70f339057118e32b93df238850eed658b7/web/src/app/favicon.ico)

## Public reporting and coverage

CYJAX reported 4,986 exposed hosts in its 16 November–2 December window. Intezer's 25 November retrospective counted 8,427 ARTEX-associated addresses in its crawl history. These studies use different populations, collection methods and windows. The Intezer article describes one long-lived console without an exact port or incident role for that example. [CYJAX exposure study](https://www.cyjax.com/resources/blog/agentic-ai-offensive-tools-cyjax-finds-4-986-exposed-hosts-across-60-countries) · [Intezer original](https://intezer.com/blog/artex-self-sealing-security)

The 2 December Unit 42 testimony supplies aggregate campaign observations. The Cloud Security Alliance research note synthesizes published findings and distinguishes passive deception on owned infrastructure from active counter-exploitation. Neither supplies a new attributable incident observable for this release. [Written testimony](https://oversight.house.gov/wp-content/uploads/2026/12/Rubin-Written-Testimony.pdf) · [CSA note](https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/12/CSA_research_note_artex_counter_exploitation_deception_20261202-csa-styled.pdf)

No new independently observed malicious C2 or ARTEX/CyberStrikeAI incident endpoint was established. The 35 previously unverified canonical relationships retain their current status.

[Evidence records CSV](records.csv) · [Full record JSON](records.json) · [Summary](summary.json)
