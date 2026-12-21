# 21 December 2026 · Incident evidence and attribution

Five publishers supplied **51 records**. We found **36 new values** and **15 additional source links** for values already in the catalog. Seven addresses enter the [map](https://ella-bakshi.github.io/ai-attacker-threat-research/) and two existing addresses gain evidence. None of these observations establishes a new command server.

[16 incident indicators](sourced-iocs.csv) · [35 contextual artifacts](report-host-network-artifacts.csv) · [All records](records.csv) · [Evidence and dates](records.json) · [Framework review](../../../tools/2026-12-21-evidence-review.md)

| Original source | Published in December | Incident | Context | New values | Additional sources |
| --- | --- | ---: | ---: | ---: | ---: |
| [Blackpoint Cyber](https://blackpointcyber.com/blog/zzstealer-abusing-the-software-supply-chain-for-credential-theft/) | 7 | 6 | 0 | 2 | 4 |
| [SecurityScorecard](https://securityscorecard.com/resources/research/nemesiis-cve-2026-142748-what-attackers-did-after-the-exploit-worked/) | 16 | 1 | 0 | 0 | 1 |
| [Hex](https://hex.tech/blog/agentic-security-attacks-third-party-breaches/) | 17 | 5 | 8 | 11 | 2 |
| [HarfangLab](https://harfanglab.io/insidethelab/same-techniques-new-tempo-lessons-from-ai-driven-intrusions/) | 18 | 4 | 2 | 6 | 0 |
| [AWS CIRT](https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/) | 18 | 0 | 25 | 17 | 8 |
| **Total** | | **16** | **35** | **36** | **15** |

## What the addresses mean

**Hex.** We reviewed all 382 rows of the [victim’s CSV](https://cdn.sanity.io/files/e92memrj/production/0cd8edaa698f4f2c577c50681b44a3d8b2ff88b7.csv). Five addresses in waves A and D have an explicit ARTEX marker in the row description and fall outside the monitor and context-only groups. We used the individual UTC dates in rows 5, 209 and 241–243. Row 241 was already represented by a passive lead. A request marker cannot establish that a sender hosted a console or that an associated tool controlled it. We excluded the residential cluster, VPN exits, relay pools, broad network labels and rows linked only by wave membership.

Four user agents, one JA4 value and three request markers provide context for application logs. The CSV gives broad tooling dates even where the text describes a shorter burst. We preserve that distinction. The publisher’s response recommendations do not carry over to this inventory.

**HarfangLab.** All five values and roles in the [pinned appendix](https://github.com/HarfangLab/iocs/blob/98b981d39355aafb74d6510648131f3bcb1b0d59/TRR261202/trr261202_iocs.csv) match the [report](https://harfanglab.io/insidethelab/same-techniques-new-tempo-lessons-from-ai-driven-intrusions/). They are two formats of the same evidence. Case 3 concerned a source of traffic on an intranet and customer portal. Case 4 involved a reverse-shell listener, a download address, a domain and a script URL template. The template and a separate output marker are contextual. The publisher dated the incidents to 26 October and 10–11 November but gave month precision for the individual indicators. We left exact item dates blank. Researchers could not identify the framework in any of the four Linux incidents.

**SecurityScorecard.** One address appears in three distinct observations across two publications. SecurityScorecard describes a software sighting on 3 December. [eSentire](https://www.esentire.com/blog/iis-it-over-yet-tracking-nemesiis-exploitation-and-post-compromise-activity) records traffic on 10 December. [SecurityScorecard](https://securityscorecard.com/resources/research/nemesiis-cve-2026-142748-what-attackers-did-after-the-exploit-worked/) recorded a request on 14 December at its own sensor. We added that event only. The map’s main timestamp still shows 10 December because it prefers observations with an explicit time zone. Expand **Dates & observation scope** to see 14 December under **Source last seen**. These dates do not establish continuous activity, common control or successful compromise. [Darktrace](https://www.darktrace.com/blog/nemesiis-cve-2026-142748-exploitation-investigation-and-defensive-priorities) also cautions against attributing its own incident to ARTEX. A count of installations over an earlier period cannot establish the size of a coordinated December operation.

## File and application evidence

[Blackpoint Cyber](https://blackpointcyber.com/blog/zzstealer-abusing-the-software-supply-chain-for-credential-theft/) responded to the DEUTZ SerDia updater incident on 3 December. We compared all six SHA-256 values with the [18 December review](../2026-12-18-daily-hunt/README.md). Four matched [Microsoft’s list](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/) exactly. Two were new probe marker files. We preserved Blackpoint’s file roles and left framework attribution open. These comparisons used published digests. We did not examine the files.

[AWS CIRT](https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/) describes 13 resource names, ten literal HTTP user agents and two variable templates. The HTTP examples belong in application and front-end logs. Operators can change the names, and unrelated software can supply similar strings. AWS gave no event date for individual examples.

## Additional reporting and limits

- [Microsoft Defender](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/protect-against-agentic-offensive-frameworks-with-microsoft-defender-and-microso/4583399) attributes an enterprise incident earlier in December to ARTEX. Its figures describe accounts contained, attempts blocked and affected devices. They cannot be added together as a count of attackers.
- [Lupovis](https://www.lupovis.io/blog/forty-ai-agents-food-multinational-operator-files-teardown) ties HexStrike AI to a food-sector case through operator working files. The [framework review](../../../tools/2026-12-21-evidence-review.md) also covers the narrower claims about Cairn, Ling and Hermes Agent.
- [Flare](https://flare.io/learn/resources/blog/lola-ai-agent-storm-3358-artex-driven-bank-intrusions) separates a recovered session history from financial claims in operator notes. See [India-related evidence](../../../india/README.md) for the timing and limits.
- The [joint European statement](https://www.enisa.europa.eu/news/joint-statement-on-the-increased-level-of-cyber-threat-activities-across-the-union) confirms responses in multiple member states. The [Dutch regulator](https://www.autoriteitpersoonsgegevens.nl/actueel/ap-veel-meer-datalekken-door-cyberaanvallen) reports a large breach notified in November. Neither gives enough evidence to name a specific framework in that breach.
- [Hanpass](https://www.hanpass.com/en/news/71) describes a 1 November incident without identifying the software. [Transluce](https://transluce.org/investigations/department-of-labor-compromise) sees stronger evidence for AI involvement at two private companies than in the US Department of Labor incident. We left the latter unattributed.
- [Cisco Talos](https://blog.talosintelligence.com/countering-ai-with-ai-reconstructing-uat-10147s-observed-operational-attack-chain/) reconstructs a previously reported UAT-10147 operation. Its assessment of assistance on a subset of files cannot be extended to every file or victim.

No additional CyberStrikeAI incident satisfied the source criteria in this review. The existing 35 unresolved entries retain their status. We found **zero new independently verified malicious command servers**. Source comparisons are our work. The underlying incident observations belong to the named publishers. The map uses evidence strength for a historical role, with a maximum of 55 for the new traffic evidence. A score does not estimate present risk or justify automatic blocking.
