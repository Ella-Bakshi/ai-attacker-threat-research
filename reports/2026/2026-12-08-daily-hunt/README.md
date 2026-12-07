# 8 December 2026 · Global threat research

This review adds **24 source-linked records**, **24 distinct values** and **19 selected map IPs**.

## Historical software exposure

Sixteen original Offensive Agency service records give an exact IP, port, named product, and service observation day. Fourteen are ARTEX, one is CyberStrikeAI, and one is PentAGI. Their observation dates are 6–7 December 2026. The provider supplies calendar days without clock times or timezones. These records carry medium confidence and a score of 20 for historical software exposure. The observations establish neither campaign involvement nor a malicious C2 role. [Offensive Agency methodology and licence, with ONYPHE data credit](https://www.offensive.agency/about#licence)

## Source-reported campaign evidence

Eight facts from CloudSEK's 29 November report cover a separate Rhysida ransomware affiliate that used OpenCode. They include a reported C2 receiver, network infrastructure and two valid file hashes. A payload-configured address has a separate role from the reported receiver. The exact observation dates are unavailable. CloudSEK reports India among the campaign-affected countries without assigning any of these records to an individual victim or country. [CloudSEK TRIAD report](https://www.cloudsek.com/blog/rhysida-ransomware-ai-assisted-cyberattacks)

## Software release review

The [tool registry](../../../tools/README.md) updates Shannon to v3.7.0 and AntiFox to v2.1.0. It also dates the older BaaRai ARTEX v0.7.0 review as historical. Release metadata describes software provenance and is separate from campaign evidence. [Shannon release](https://github.com/KeygraphHQ/shannon/releases/tag/v3.7.0) · [AntiFox release](https://github.com/AntiFox-AI/antifox/releases/tag/v2.1.0) · [BaaRai ARTEX v0.7.1](https://github.com/BaaRai/ARTEX/releases/tag/v0.7.1)

## Related public reporting

- Huntress published ARTEX incident observations useful for host-log correlation. Its publication is linked for those details. [Huntress incident report](https://www.huntress.com/blog/detecting-artex-intrusions)
- Atos reported distinct ARTEX-related activity in Paraguay, Brazil and Argentina. The public summary describes the investigation. [Atos public summary](https://www.atos.ai/en/news-insights/blog/TRC-artex-operational-exposure-multi-target-campaign-across-latin-america)
- SafeDep published a separate StealC investigation involving fake AI tooling. The related software impersonation and delivery evidence remains scoped to that campaign. [SafeDep report](https://safedep.io/blog/fake-mit-ai-api-coding-agents-stealc)
- Cognition announced a commercial service for authorized security assessments. This is product context. [Cognition announcement](https://devin.ai/blog/red-teaming)

[Full records](records.json) · [Compact CSV](records.csv) · [Deployment leads](deployment-leads.csv) · [Sourced IOCs](sourced-iocs.csv) · [Campaign context](campaign-context.csv)
