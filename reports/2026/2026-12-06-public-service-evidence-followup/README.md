# 6 December 2026 · Public service evidence follow-up

This review adds **72 evidence records** across **72 newly cataloged values**, including **50 newly selected IP addresses**.

## Verified historical services

| Observed software | Exact IP and port pairs | Service last-seen dates |
| --- | ---: | --- |
| CyberStrikeAI | 33 | 29 November–5 December 2026 |
| ARTEX | 14 | 27 November–5 December 2026 |
| ScopeWeaver | 3 | 1 and 5 December 2026 |
| PentAGI | 21 | 30 November–5 December 2026 |
| RedAmon | 1 | 3 December 2026 |

Each record comes from a public [Offensive Agency service profile](https://www.offensive.agency/api#hosts) and carries the exact IP, port, service last-seen day, observed brand and source locator. All records score **20** for historical passive software evidence. The publisher gives day precision without a timezone. The service date does not separately date each title, product or certificate retained in the record. Credit **offensive.agency, data by ONYPHE**. We normalized the values and retained attribution under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Publisher methods and reuse terms](https://www.offensive.agency/about)

Four CyberStrikeAI services also carry a HexStrike tag in the original service row. They qualified with an explicit CyberStrikeAI title and product, matching TLS certificate subject and issuer, and a confirmed family assignment for the same port. The competing tag remains visible in the record limits. The observations support the branded response at that service. The source does not establish exclusive software identity or control.

ScopeWeaver observations use their own label. The publisher returned the ScopeWeaver title alongside ARTEX product evidence at the same service, and [Accenture’s original research](https://accenture.github.io/cyber-intelligence/artex-intrusion/#overview) documents the ARTEX lineage. The source does not tie these three services to Accenture’s incident.

## Evidence scope

The review used saved provider inventories, original public service records and historical reports. Cases with ambiguous titles, competing labels without stronger corroboration, different ports or only host-level dates stayed private. Archived scans and nonredistributable source material were considered privately. This release adds no confirmed C2 roles or blocklist entries.
