# Framework evidence review · 25 December 2026

[Daily records](../reports/2026/2026-12-25-daily-hunt/README.md) · [Tool index](README.md) · [India evidence](../india/README.md)

## Two different financial cases

[Microsoft’s 23 December investigation](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) describes separate ARTEX and CyberStrikeAI observations. It gives no reason to merge the victims, operators or activity windows.

**ARTEX.** Microsoft found exposed financial data and confirmed the types of information involved. It referred the case to law enforcement. The statement that about 19.25 million database rows were exported from six tables in nine minutes came from an operator’s task summary. Microsoft does not give a count of distinct people or establish that all referenced documents were downloaded.

**Our check of [Figure 1](https://www.microsoft.com/en-us/security/blog/wp-content/uploads/2026/12/image-39.webp).** The chart labels four tables with 9.4 million, 7.9 million, 1.7 million and 250,000 rows. Those rounded labels alone sum to 19.25 million, the approximate total reported for six tables. The chart lacks enough precision to calculate the other two table sizes. Subtracting the labels and declaring the two remaining tables empty would be unwarranted.

**CyberStrikeAI.** In the section on model usage, Microsoft describes 25 financial-sector hostnames targeted during five days. Its cost estimate covers model inference. No count of distinct institutions or successful intrusions follows from the hostname count. This case also provides no new observation date for the [ISP incident](2026-12-22-evidence-review.md#cyberstrikeai-and-the-isp-investigation).

## Three time windows we checked

| Source | What the times establish | What remains open |
| --- | --- | --- |
| [Group-IB, 10 December, timeline](https://www.group-ib.com/blog/cybersuperman-ai-agent/) | The CyberStrikeAI workspace opened on 31 October at 19:03 UTC. The service returned an unavailable response on 3 November at 01:10 UTC. The elapsed time was 54 hours 7 minutes. Checks continued until 08:08 UTC, another 6 hours 58 minutes. | The last period records monitoring after the outage. It cannot extend the verified access window. |
| [Microsoft, 22 December, campaign timeline](https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/) | The Storm-3429 timeline gives 19 December at 22:16 UTC and 20 December at 01:40 UTC, an interval of 3 hours 24 minutes. Microsoft separately describes about 7½ hours of activity. | The two durations cannot be reconciled from the text. We left the end of the broader wave unresolved. Microsoft assesses that an agentic framework was involved without naming one. |
| [Kaspersky, 2 November](https://www.kaspersky.com/about/press-releases/kaspersky-uncovers-ai-driven-attacks-on-educational-organizations-in-latin-america-and-africa) and [technical timeline](https://securelist.com/tr/cyberstrikeai-attacks/121715/) | A reconstructed education incident included a two-week pause. The interval from CyberStrikeAI implant deployment to domain administrator compromise was three to four days. The final phase took at most an hour. | These durations apply to different phases. They supply no first or last observation date for individual artifacts in the catalog. |

The [Group-IB methodology](https://www.group-ib.com/media-center/press-releases/ai-agent-financial-data-breach/) also separates evidence concerning three financially motivated groups. Six banks and nine payment companies had evidence of compromise of their own systems. Four organizations had partial access reported, five appeared in operator files without independent confirmation, and two were reached through partners. These categories sum to 26. Only 15 fall in the first category. The total cannot be attributed to CyberStrikeAI alone.

## Campaigns, infrastructure and victims

- **Government activity.** [SOCRadar, 23 December, Key Takeaways](https://socradar.io/research/artex-agents-us-government-networks/) describes 51 US government organizations probed or attacked in its first three campaigns. The authors distinguish one compromise, two unauthorized access cases and two confirmed exposures. The separately reported 20 portals in the NemesIIS section may overlap and use a different unit.
- **Hosting geography.** [Microsoft, 21 December, Figure 1](https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/) counted 12,551 potentially ARTEX-related hosts in 71 countries from 1 October through 21 December. This project maps 12,080 selected addresses across multiple frameworks, time periods and evidence classes. The difference between the totals cannot measure coverage or missing addresses.
- **Shared tooling.** [GIL’s public case report](https://gil.consulting/intel/reports/ai-agent-stored-xss-hosting-provider) discusses ARTEX and CyberStrikeAI in one cloud-provider investigation. Six repository names in workspace folders led to an assessment of probable source-code theft. They do not verify the folders’ contents. GIL recorded no confirmed server session. The [publication index](https://gil.consulting/intel/) dates public release to 20 November. The report gives 15 November for private notification and relative days for activity.
- **Incident response.** [Cloudflare, 22 December](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/) reports growth in incident response calls since 1 December. The [Swiss NCSC, 24 December](https://www.bacs.admin.ch/en/26-bedrohung-festtage-en) reports 149 mandatory notifications in December to that point. Neither count measures confirmed ARTEX compromises.

## Cairn and PentAGI

[Unit 42, 12 November, Confirmed Outcomes](https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/) distinguishes 25 Cairn operations against at least 19 organizations from the 10 organizations where investigators found evidence of unauthorized access or data retrieval. These are three different counts.

[NorForge’s completed December series](https://norforge.com/blog/advent-of-breaches) has 24 daily entries. The 24 December entry describes two cases. Its hospital example mentions a pre-existing compromise and notification of authorities. Recovery remains unconfirmed. NorForge draws these cases from its [19 October investigation](https://norforge.com/blog/inside_cairn). Publication days cannot stand in for incident dates or unique victims.

[Arctic Wolf, 2 December, discussion below Figure 1](https://arcticwolf.com/resources/blog/agentic-intrusions-in-the-wild/) linked one PentAGI host to observations across hundreds of organizations within 15 minutes or less. This measures reach. The report does not establish successful entry at each organization.

We found no new primary case attribution for AutoCVE, HexStrike AI or RedAmon in the material reviewed. [Czech NÚKIB’s December assessment, page 2](https://nukib.gov.cz/download/publikace/analyzy/Rizika-autonomni-AI-analyza.pdf) lists CyberStrikeAI and PentAGI as examples. Its [21 December notice](https://nukib.gov.cz/cs/infoservis/aktuality/2501-nukib-upozornuje-na-dalsi-vyvoj-hrozeb-spojenych-s-vyuzivanim-umele-inteligence-pri-kybernetickych-utocich/) gives no basis for attributing a particular local incident to either example.
