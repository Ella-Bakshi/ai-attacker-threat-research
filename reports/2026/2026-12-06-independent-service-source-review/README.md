# 6 December 2026 · Independent service source review

This review adds **9 new evidence records** and **7 new map addresses**.

## Historical deployment observations

- **ARTEX.** Eight public browser captures recorded the exact IP and TCP port between 2 and 4 December 2026 UTC. Each returned the documented ARTEX variant title and favicon and served a same-origin script with the documented ARTEX login module’s structural fingerprint. The record locators link each original capture and give its completion time. [ScanMalware methodology](https://scanmalware.com/blog/agentic-hacking-frameworks/) · [SOCRadar variant analysis](https://socradar.io/blog/artex-ai-pentest-consoles-us/#h-variants-forks-and-rebrands)
- **CyberStrikeAI.** Offensive Agency’s ONYPHE-backed host profile identifies the exact TCP/80 service by its branded title, product, and service classification. The profile reports **5 December 2026** as the service’s last-seen day and supplies no clock time or timezone. The branded response and an Nginx redirect appear in the same service row. [Offensive Agency API documentation](https://www.offensive.agency/api) · [Attribution and licence](https://www.offensive.agency/about#licence)

Each record has **medium confidence** and an evidence-strength score of **20** for historical software exposure. The evidence leaves operator identity, authorization, current operation, and any malicious C2 role unestablished.

The [source records](records.json) contain the exact values, dates, source links, and evidence locators. The [CSV](deployment-leads.csv) provides a flat view.
