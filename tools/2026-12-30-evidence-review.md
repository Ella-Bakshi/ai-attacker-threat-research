# Incident review · 30 December 2026

[New file and host evidence](../reports/2026/2026-12-30-daily-hunt/README.md) · [Previous review](2026-12-29-evidence-review.md) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

## Correction to the 360 payment investigation

We recovered [360’s full corporate publication](https://www.360.cn/n/13066.html), dated 29 December. The earlier [research index](https://ti.360.com/) listed the investigation on 27 December. The full text changes how we interpret the figures in our [29 December note](2026-12-29-evidence-review.md).

| Evidence locator | What it establishes |
| --- | --- |
| 事件概述 and 攻击平台画像 | 360 says its analysis of the program and database identified a modified ARTEX platform. No exact upstream revision was established. |
| 受害规模 | At evidence collection, more than 100 tasks covered over 700 corporate root domains. By publication, the task count exceeded 150. Domains, tasks and companies are different units. |
| 事件概述 and 受害规模 | About **67%** of tasks carried a name referring to cashing out. The [chair’s briefing](https://www.thepaper.cn/newsDetail_forward_34808952) also described task names, at **60%**. [Yicai](https://www.yicai.com/news/103509435.html) summarized the objective. Our earlier table treated these as separate measures. The original wording does not support that distinction. |
| 攻击节奏, examples A and B | 360 describes two settlements on 23 December for A. For B it quotes an automated report of a CNY 0.10 test. The sources provide no independent bank confirmation tying those examples to named complaints. |

Neither percentage measures successful transfers. The reports give no common denominator or timestamp that would explain the difference. We have no evidence linking these cases to a mapped address.

On 30 December the [Payment & Clearing Association of China, via Xinhua](https://www3.xinhuanet.com/20261230/631a535505c641c585c10fcc10da0d67/c.html), paragraphs 1–2, said its preliminary review found scattered attacks mainly on enterprise finance systems. Payment institutions do not participate in the direct enterprise-to-bank channel it described. Reporting that a business uses a payment provider does not demonstrate a breach of that provider.

## File and incident evidence

* **CyberStrikeAI.** The Linux beacon MD5 in [Kaspersky’s 2 November report](https://securelist.com/tr/cyberstrikeai-attacks/121715/), *Indicators of compromise*, matches the [MalwareBazaar database entry](https://bazaar.abuse.ch/sample/1c6498f081ff7a5ef0e851d2c106668aef53e1384b8d0c52fa667e53a5664c33/). Its SHA-1 and SHA-256 also match our existing [Triage reference](https://tria.ge/261027-qmb8eaes6q). This comparison corroborates one existing file identity. We could not reopen Triage in this pass and used the catalog for that side of the comparison. No new victim, observation date or independent file acquisition follows from the match.
* **Earlier CyberStrikeAI files.** We searched for the exact hashes in [the 17-file review](../reports/2026/2026-12-28-cyberstrikeai/README.md) and [the four subsequent files](../reports/2026/2026-12-29-daily-hunt/README.md). No additional independent file evidence emerged for those sets.
* **Hermes Agent.** [Renzon Cruz, 29 December](https://www.agenticir.si/100daysofaofs/day-7), *What I’m looking at* and *Did it work?*, describes 71 sessions and 12,562 messages from 21 November to 17 December. The 438 web addresses checked cannot be counted as compromised stores. The material did not establish authorization or theft of customer records.
* **PentestCode.** The [five Windows observables](../reports/2026/2026-12-30-daily-hunt/README.md) are from Censys’s download replacement investigation. The shared file alias and the reusable host artifacts illustrate why filename-only matches can overstate attribution.
* **Cross-framework comparisons.** [ExtraHop Threat Labs, 23 December](https://www.extrahop.com/blog/new-frameworks-familiar-tools-examining-agentic-offensive-framework-infrastructure), *Examining the Infrastructure Behind Agentic Frameworks*, examined Hunt.io observations from 31 October through 30 November. The researchers excluded 228 of 984 systems as a cluster. Of those, 224 had both CyberStrikeAI and PentAGI labels. Of the remaining 756, 237 had recognizable tools. In *Potential CyberStrikeAI Beacon Payloads*, the authors describe filenames on 21 systems without analyzing those files. We imported no listing data.

## What public statements confirm

| Region and source | Finding | Limit |
| --- | --- | --- |
| India · [Axis Bank exchange filing, 27 December](https://nsearchives.nseindia.com/corporate/AXISBANK1_27122026224335_SEIntimation_CyberSecurityIncidentSigned.pdf), p. 1, and [ThaiCERT, 29 December](https://www.thaicert.or.th/2026/12/29/ภาคการเงินเผชิญภัยคุกค/), financial roundup | Axis reported a security incident. Its preliminary assessment said banking and payments continued. | The filing names no tool. ThaiCERT explicitly left an ARTEX connection unconfirmed. |
| Singapore · [Maybank, 27 December](https://www.maybank2u.com.sg/en/personal/about_us/important-notices/2026/update-temporary-unavailability-maybank2u-online-banking.page), opening and customer count, and [MAS and CSA, 30 December](https://www.mas.gov.sg/news/media-releases/2026/mas-and-csa-work-with-financial-institutions-to-reinforce-cyber-defences), opening and paragraphs 2–3 | Maybank detected unusual activity on 24 December. About 1,160 customers were affected, including 138 with unauthorized transfers totaling S$227,000. The authorities confirmed reimbursement. | The smaller group is included in the larger group. The agencies’ discussion of AI-assisted testing concerns future defenses. |
| South Korea · [Financial Security Institute, 16 December](https://www.fsec.or.kr/bbs/detail?bbsNo=12161&menuNo=69), §1, and [29 December](https://www.fsec.or.kr/bbs/detail?bbsNo=12168&menuNo=69), assessment summary | The program covered 380 eligible firms. The separate assessment covered 19 institutions and 23 services. | These figures cannot be added to incident totals or assigned to any of the nine mapped proxies. |
| Spain · [Interior Ministry, 30 December](https://www.interior.gob.es/opencms/es/detalle/articulo/COMUNICADO-DGT-CIBERINCIDENCIA/), opening, and [Guardia Civil](https://web.guardiacivil.es/es/destacados/noticias/Detenido-en-Barcelona-el-presunto-autor-del-ciberataque-que-ha-afectado-a-los-servicios-de-la-DGT/), investigation findings | Authorities detected the traffic agency incident on 18 December. Investigators reported indications of an AI tool. | The notice provides no framework identity. |
| Australia · [ASD, 3 December](https://www.cyber.gov.au/advisory/recent-experiences-of-ai-enabled-offensive-security-tools), first incident example, and [Home Affairs, 17 December](https://minister.homeaffairs.gov.au/TonyBurke/Pages/press-conference-17122026.aspx), opening remarks | ASD describes two connected organizations affected before detection within 20 minutes. The minister separately discussed [Australia Post](https://auspost.com.au/cybersecurityincident) and [Woolworths](https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/ASX-annoucement-Woolworths-Group-provides-further-update-on-criminal-cyber-incidents.html). | The minister qualified ARTEX as a global trend. These sources do not identify the organizations in ASD’s example or assign ARTEX to either company. |
| United States · [Orlando Health, 30 December](https://www.orlandohealth.com/updates), first two bullets | The organization reported complete patient census reconciliation and planned to start restoring Epic on 31 December. | The scheduled restart did not establish full recovery. |

## Coverage and map

The recurring screen covered 330 article and index URLs across 132 hosts. It returned 256 readable page summaries or metadata records and 10 feeds. The remaining 64 included thin pages, redirects, access limits and timeouts. Separate targeted searches and document checks supplemented that screen. Counts measure coverage of this source list only.

We updated notes on nine South Korean finance records and two CyberStrikeAI education records. The 12,081 selected addresses, their observation dates and their evidence scores are unchanged. We kept unconfirmed associations and private exports out of the publication.
