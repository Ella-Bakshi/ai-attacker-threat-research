# 6 December 2026 · Later source and archive review

This review adds **23 evidence records** across **23 newly cataloged values**, including **15 newly selected IP addresses**.

| Evidence class | Records | What the source establishes |
| --- | ---: | --- |
| ARTEX passive deployment leads | 8 | Exact console IP and TCP port observed on 6 December 2026 UTC |
| CyberStrikeAI passive deployment leads | 6 | Exact console IP and TCP port observed on 6 December 2026 UTC |
| Cairn sourced incident indicators | 6 | One operator host, two probing sources and three domains used for disposable email accounts |
| Cairn campaign context | 3 | One potentially shared cloud egress address and two source addresses associated with account activity |

Each passive deployment record uses the archive’s completed primary browser observation, with exact requested and effective IP and TCP port, a matching page title and a documented favicon. These records carry **evidence score 20** for historical software exposure. The evidence leaves operator identity, authorization, malicious C2 and present-day operation unestablished. [ARTEX archive method](https://scanmalware.com/blog/agentic-hacking-frameworks/) · [CyberStrikeAI archive](https://scanmalware.com/hunts/71db1321-fbcf-44e6-8462-6ede2c0e22dd) · [Reuse terms](https://scanmalware.com/terms/#7-scan-results-and-our-content)

Perplexity’s original incident report links the Cairn campaign to observed application traffic and recovered campaign workspaces. The reported activity window was **24 October to 8 November 2026 UTC**. The report dates discovery of the operator host to **4 November UTC**. It places the Cairn control plane elsewhere and supplies no ports or individual observation windows for the listed indicators. The nine source records carry **evidence score 55** for their documented historical roles. The Arkose dossier describes related telemetry without identifying which specific addresses overlap. [Perplexity incident report](https://www.perplexity.ai/en-GB/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) · [Arkose Cairn dossier](https://www.arkoselabs.com/cairn-threat-dossier)

[All records](records.csv) · [Evidence and source locators](records.json) · [Passive deployment leads](deployment-leads.csv) · [Sourced incident indicators](sourced-iocs.csv) · [Campaign context](campaign-context.csv) · [Public map](https://ella-bakshi.github.io/ai-attacker-threat-research/)
