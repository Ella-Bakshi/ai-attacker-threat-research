# Incident review for 28 December 2026

[Tool registry](tool-registry.json) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/) · [Previous review](2026-12-26-chinese-language-followup.md)

Orlando Health named ARTEX in its own incident updates. A separate researcher published two accounts of the same CyberStrikeAI case. We also traced a December Strix finding to the Japanese original. **No new IPs or indicators were added.** The map now explains the limits of four earlier investigations on 29 existing entries.

## What the latest reports establish

| Publication | What the evidence supports | Confidence and limits |
| --- | --- | --- |
| [Orlando Health, Cyber Event Updates](https://www.orlandohealth.com/updates), 24–27 December, and the FAQ under *What happened?* | The health system took selected systems offline on the evening of 20 December. It named ARTEX on 24 December. On 26 December it believed the incident was contained and sought outside confirmation. On 27 December it described work to restore Epic. | High confidence in the organization's statements. The shutdown dates a protective action. The updates reviewed do not establish the initial intrusion date, completed recovery or data theft. |
| [Renzon Cruz, 26 December](https://agenticir.si/100daysofaofs/day-4) and [27 December](https://agenticir.si/100daysofaofs/day-5), *What I’m working from* and Case 1 | The second article expands the first CyberStrikeAI investigation. Cruz reports that copying stopped at 55%. The earliest and latest recovered human messages were at 05:38 UTC on 21 December and 01:41 UTC on 23 December. Summary counters extend to 26 December. | Moderate confidence in the reconstructed period given the incomplete copy. We counted one investigation. The counters cannot date missing messages or establish how many victims were affected. |
| [BI.ZONE, 25 December](https://bi.zone/news/eksperty-raskryli-osobennosti-kiberatak-s-primeneniem-ii-na-rossiyskie-kompanii/), opening and SOC account | The Russian provider reports December attempts across nine sectors and identifies ARTEX in the activity it observed. | High confidence in the reported attempts. Nine is a sector count. The report does not establish nine breaches. |
| [Hudson Rock, 25 December](https://www.hudsonrock.com/blog/how-infostealer-credentials-fuel-artex-attacks), *Successful logins across hundreds of email domains* | The researchers counted **344 distinct email domains** in results that showed successful authentication. They excluded common providers and counted each remaining domain once. | High confidence in the published counting method. This figure cannot be used as a count of breached organizations, individual accounts or mailboxes read. |

### Singapore

[Channel NewsAsia](https://www.channelnewsasia.com/singapore/data-breaches-singapore-involved-ai-enabled-tools-including-aofs-spf-csa-6738081) and [The Straits Times](https://www.straitstimes.com/singapore/recent-data-breaches-involved-use-of-ai-agentic-offensive-frameworks-such-as-artex-police-csa) reported the same 27 December statement from the Singapore Police Force and Cyber Security Agency. The authorities named ARTEX in connection with a group of incidents. They also gave examples of other frameworks. We found no basis in that statement to assign a particular framework to an individual organization. Confidence is moderate because the account rests on reporting of one statement. The two articles count once.

## What the earlier reports actually counted

### Defense and aerospace targets

The [21 December Hunt.io investigation](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers) describes the operator's own summary immediately before Figure 29. It narrows the list at each stage.

| Stage | Organizations | Interpretation |
| --- | ---: | --- |
| Listed in scope | 130 | Named as intended targets |
| Tested | 42 | Marked as tested in the operator's records |
| Findings claimed | 26 | The operator reported findings, which do not establish successful access |

Hunt.io’s fourth key takeaway questions the supporting evidence for two of the strongest claims. [iThome’s Chinese-language coverage](https://www.ithome.com.tw/news/181637) draws on this same research. Confidence is high in the transcription of the counts. We did not count the claims as breaches or combine these figures with the separate activity described elsewhere in the article.

### Japan

[JPCERT/CC’s Japanese report of 14 December](https://blogs.jpcert.or.jp/ja/2026/12/ai_using_nemesiis.html) and its [22 December English edition](https://blogs.jpcert.or.jp/en/2026/12/ai_using_nemesiis.html) describe **one case on 10 December**. The paragraph above Table 1 identifies Strix on the system from which the attack originated. The researchers reconstructed the timeline using file timestamps and explicitly leave actual use of individual files open. Confidence is high for reported software presence in this case. Attribution to Strix cannot be extended to other activity in the same report.

### Limits of provider visibility

[OpenAI’s 21 December letter, page 3](https://cdn.openai.com/pdf/364a0908-ffef-4282-8d0e-c5cc2d499fe9/20261221-letter-re-artex.pdf#page=3), under *U.S.-targeted attacks* and *Investigative visibility*, describes what its investigators could establish for the U.S. incidents they reviewed. They found no evidence linking OpenAI models to those cases. That finding is limited to the reviewed cases and the provider's visibility. It does not resolve model attribution in other incidents.

## How this changes the map

The new case notes attach only where an existing record ID and its original source URL both match. They add no connections between addresses. All dates, roles and evidence scores remain unchanged.

| Existing entries | Source review | Why it matters |
| ---: | --- | --- |
| 15 | [Group-IB, 10 December, Victimology](https://www.group-ib.com/blog/cybersuperman-ai-agent/) | Six countries occur in the evidence. The researchers confirmed compromise at one organization. Some addresses have only deployment evidence. |
| 2 | [Microsoft, 1 December](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) and [21 December](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/) | Both accounts discuss an ISP investigation. Microsoft linked infrastructure to CyberStrikeAI but could not attribute individual actions to it. The seven similar intrusions in the first report lack a confirmed console link. |
| 9 | [CrowdStrike, 7 October](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/) and [South Korean regulator, 14 October](https://www.fsc.go.kr/no010101/87927) | These records have a proxy role in the financial investigation. The sector-wide total of 16 firms cannot be assigned to those proxies or to a single operator. |
| 3 | [JPCERT/CC, 15 October](https://blogs.jpcert.or.jp/ja/2026/10/web_api_attacks.html), [English Appendix B](https://blogs.jpcert.or.jp/en/2026/10/web_api_attacks.html) and the [23 October advisory update](https://www.jpcert.or.jp/at/2026/at260030.html) | The broader advisory names multiple frameworks. Appendix B does not establish a particular framework for each address. |

## Coverage

We revisited public sources from 9 to 28 December, with earlier cases checked for attribution and dates. The automated pass considered 328 public article and index URLs across 131 hostnames. It obtained page metadata or feed entries for 263 URLs. The rest included redirects, access restrictions, timeouts and pages with too little readable text. These are retrieval counts. The case summaries above rely on the cited text.

Public search results, translations and article indexes helped locate originals. We counted a publication and its translation once. We excluded private exports, uncertain framework assignments and unsupported service-status claims. This is a bounded review of publicly available reporting.
