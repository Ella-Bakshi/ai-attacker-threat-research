# Incident review for 28 December 2026

> **30 December update.** [360’s full article](https://www.360.cn/n/13066.html) describes the 67% figure as the share of tasks with a cash-out name. [Read the correction and the payment association’s clarification](2026-12-30-evidence-review.md).

[Tool registry](tool-registry.json) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/) · [Previous review](2026-12-26-chinese-language-followup.md)

**The map still contains 12,081 unique IPs.** On 28 December we annotated **51 existing addresses** in three reviews covering 29, 17 and five addresses. We also added [17 CyberStrikeAI file hashes](../reports/2026/2026-12-28-cyberstrikeai/README.md), [six ESET file hashes](../reports/2026/2026-12-28-eset-ngate/README.md) and [four Group-IB archive hashes](../reports/2026/2026-12-28-group-ib/README.md) to the catalog. The most recent new map IP came from the 25 December hospital investigation. All evidence scores remain unchanged.

## China’s ERP and payment incidents

The reports count tasks, domains and payment providers. Their figures overlap and cannot be added together.

| Source | What it establishes | Limit |
| --- | --- | --- |
| [360 Threat Intelligence Center, research index](https://ti.360.com/), 27 December | The index lists the ERP payment-fraud investigation *ERP“打金”攻击全链路起底，360如何以AI对抗AI* under 360威胁情报中心. | We verified the publication listing only. The full original article was unavailable for review. |
| [Chinese financial coverage of 360’s findings](https://m.10jqka.com.cn/20261228/c683316830.shtml), 28 December, and [the Traditional Chinese account](https://tw.tradingview.com/news/gelonghui%3A95ac02972acdf%3A0/), paragraph on the task list | The accounts describe more than 100 tasks covering more than 700 corporate domains. | Both describe the same analysis. A task can cover several domains, and an organization can own many domains. Neither number measures successful intrusions. |
| [Caixin, 26 December](https://finance.caixin.com/2026-12-26/102519369.html), public opening, and [National Business Daily, 27 December](https://www.nbd.com.cn/articles/2026-12-27/4688388.html), provider interviews | Caixin’s industry sources described settlement accounts connected to more than 50 payment providers. Several providers separately confirmed attacks to National Business Daily. One said its safeguards protected funds and information. | The interviews confirm attacks without independently validating the total. The available evidence does not establish which tool caused particular losses. |

[Yicai, 28 December](https://www.yicai.com/news/103509435.html) and its [syndicated edition](https://finance.eastmoney.com/a/202612283965512731.html) report that about 67% of the tasks had a cash-out objective. That percentage describes intent. It cannot tell us how many transfers succeeded. We count the two editions once.

### What independent sources add

The [Bank of Hangzhou customer notice](https://www.hzbank.com.cn/hzyh/2026-12/27/article_2026122711095292126.html) of 27 December describes unauthorized withdrawals from business accounts in China. Point 3 recommends a manual check of payees and amounts for direct payment orders. The bank does not name a framework, identify the operator or link those withdrawals to the task list.

On 28 December, [Jiemian](https://m.jiemian.com/article/15495588.html) quoted a payment professional who estimated around ten providers in this wave. Its reference to more than 50 comes from Caixin. The two accounts use different descriptions of exposure and provide no common list of victims. [Caijing magazine’s reporting](https://finance.eastmoney.com/a/202612283965491044.html) also records a provider’s denial of involvement and losses. We cannot establish a total from these interviews.

[Yicai](https://www.yicai.com/news/103509435.html) attributes the description of a modified ARTEX platform to 360. The [Sina-hosted announcement](https://finance.sina.com.cn/tech/roll/2026-12-28/doc-inkfrzym5229638.shtml) carries a disclosure identifying it as corporate promotional material. Multiple copies of that account give us no independent evidence of a link between a tool and a specific payment. We verified the listing and these secondary accounts, but could not review the full original 360 report.

### Payment attempts, transfers and attribution

The [360 research index](https://ti.360.com/) lists two different publications on 27 December. Its Threat Intelligence Center covered ERP payment fraud. Its Vulnerability Research Institute issued a separate Kingdee alert. The shared date does not establish a common cause.

| Source | What we could establish | What remains unknown |
| --- | --- | --- |
| [21st Century Business Herald, 27 December](https://m.21jingji.com/article/20261227/herald/bacd3361f0dd072e6789feb3a86f4c42.html), opening and payment provider interview | The reporters located the incidents they described on the corporate ERP and office software side of the bank connection. One provider said transaction checks stopped an attempt and denied a loss. | The account does not establish compromise of a bank’s core systems or identify the operator. |
| [CNCERT Shandong, 27 December, republished by Security Insider](https://www.secrss.com/articles/97009), risk assessment and reference note | Exposure depends on the deployment, access controls and bank checks. The advisory limits its cited 23 December vendor notice to that vendor’s customers. | The notice cannot establish exposure for other platforms or attribute any individual transfer. |
| [China Newsweek, 28 December, via Phoenix](https://news.ifeng.com/c/8zDlzg5hIy7), opening quotation from Ürümqi police, also [carried by Sina](https://news.sina.cn/gn/2026-12-28/detail-inkfshhf4617103.d.html?vt=4) | A company reported unusual outbound transfers between 18:00 on 22 December and 11:00 on 23 December. The police account appeared on 27 December. | The quotation gives no time zone. The period describes reported transfers. The suspected cause remains unconfirmed. Both editions reproduce one article. |

These sources distinguish an attempted payment from reported transfers. No original evidence reviewed connects either account to a specific task in 360’s analysis. We assigned no framework, victim count or new map address to these reports.

## What the latest reports establish

| Publication | What the evidence supports | Confidence and limits |
| --- | --- | --- |
| [Orlando Health, Cyber Event Updates](https://www.orlandohealth.com/updates), 24–27 December, and the FAQ under *What happened?* | The health system took selected systems offline on the evening of 20 December. It named ARTEX on 24 December. On 26 December it believed the incident was contained and sought outside confirmation. On 27 December it described work to restore Epic. | High confidence in the organization's statements. The shutdown dates a protective action. The updates reviewed do not establish the initial intrusion date, completed recovery or data theft. |
| [Renzon Cruz, 26 December](https://agenticir.si/100daysofaofs/day-4) and [27 December](https://agenticir.si/100daysofaofs/day-5), *What I’m working from* and Case 1 | The second article expands the first CyberStrikeAI investigation. Cruz reports that copying stopped at 55%. The earliest and latest recovered human messages were at 05:38 UTC on 21 December and 01:41 UTC on 23 December. Summary counters extend to 26 December. | Moderate confidence in the reconstructed period given the incomplete copy. We counted one investigation. The counters cannot date missing messages or establish how many victims were affected. |
| [BI.ZONE, 25 December](https://bi.zone/news/eksperty-raskryli-osobennosti-kiberatak-s-primeneniem-ii-na-rossiyskie-kompanii/), opening and SOC account | The Russian provider reports December attempts across nine sectors and identifies ARTEX in the activity it observed. | High confidence in the reported attempts. Nine is a sector count. The report does not establish nine breaches. |
| [Hudson Rock, 25 December](https://www.hudsonrock.com/blog/how-infostealer-credentials-fuel-artex-attacks), *Successful logins across hundreds of email domains* | The researchers counted **344 distinct email domains** in results that showed successful authentication. They excluded common providers and counted each remaining domain once. | High confidence in the published counting method. This figure cannot be used as a count of breached organizations, individual accounts or mailboxes read. |

### CyberStrikeAI file evidence

[Cruz’s first article](https://www.agenticir.si/100daysofaofs/day-4) identifies a modified v1.7.24 installation. Its *IOCs* section and the [follow-up](https://www.agenticir.si/100daysofaofs/day-5) give [17 file hashes](../reports/2026/2026-12-28-cyberstrikeai/README.md). Ten describe installation files and seven describe files Cruz attributes to agent activity.

We matched every published filename and digest. None matched the 1,314 files in our preserved upstream snapshot or the local reference executable. This comparison used a different revision. The actual case files remain unavailable for independent hashing. The records keep their original scores and publisher attribution. The file evidence does not establish a completed payment or a link to the ERP incidents above.

### Singapore

The [joint advisory from Singapore’s police and cybersecurity agency](https://www.police.gov.sg/media-hub/news/2026/12/20261227_joint_advisory_by_the_singapore_police_force_spf_and_the_cyber_security_agency_of_singapore_csa_on_investigations_into_the_cyberattacks_in_singapore_including_the_use_of_agentic_offensive_frameworks_such_as_artex) of 27 December specifically names ARTEX in its discussion of recent incidents. Confidence is high in the authorities’ statement at that level. It does not assign a tool to each affected organization or provide case-specific indicators. [Channel NewsAsia](https://www.channelnewsasia.com/singapore/data-breaches-singapore-involved-ai-enabled-tools-including-aofs-spf-csa-6738081) and [The Straits Times](https://www.straitstimes.com/singapore/recent-data-breaches-involved-use-of-ai-agentic-offensive-frameworks-such-as-artex-police-csa) cover that same advisory.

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

## What the original sources add

* **ARTEX attribution varies by investigation.** [PLANET IC](https://www.planet-ic.de/status/angriff2026/) identified ARTEX in its 10 December forensic update about the 21 November incident. At that point it had no concrete evidence of personal data leaving its systems. [Huntress](https://www.huntress.com/blog/detecting-artex-intrusions) assessed likely links in at least four incidents since 15 November. [Taiwan’s Administration for Cyber Security](https://moda.gov.tw/ACS/press/news/press/21422) included ARTEX examples in a preliminary assessment on 11 November. Its sector totals cover a broader set of incidents.
* **Cross-sector reporting has limits.** [CERT-In’s 20 November advisory](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0062&pageid=PUBVLNOTES02) explicitly separates its AI investigations from the payment incidents it discusses. [Haryana’s circular, Annex A](https://csharyana.gov.in/wp-content/uploads/2026/12/cyber41226.pdf#page=7) reproduces that advisory. [Switzerland’s NCSC](https://www.bacs.admin.ch/en/26-ki-agenten-1-en) confirmed AI-assisted incidents on 24 November. Its separate figures on publicly accessible tools cannot identify the tool used in a particular case.
* **Similar subjects can describe different cases.** Global Intelligence Laboratory’s 15 November notices cover [ERP](https://gil.consulting/intel/reports/ai-agent-erp-active-directory-intrusion), [database](https://gil.consulting/intel/reports/ai-agent-sql-server-intrusion), [tracking application](https://gil.consulting/intel/reports/ai-agent-iis-web-shell-intrusion) and [fleet network](https://gil.consulting/intel/reports/ai-agent-socks-tunnel-fleet-tracking) investigations. The publisher describes operator-side evidence in sections 1–2. These notices cannot establish a connection to the December payment incidents. Its [16 November gateway report](https://gil.consulting/intel/reports/metapi-llm-gateway-backdoor) rates evidence of operator AI assistance at medium confidence.

## How this changes the map

The new case notes attach only where an existing record ID and its original source URL both match. They add no connections between addresses. All dates, roles and evidence scores remain unchanged.

| Existing entries | Source review | Why it matters |
| ---: | --- | --- |
| 15 | [Group-IB, 10 December, Victimology](https://www.group-ib.com/blog/cybersuperman-ai-agent/) | Six countries occur in the evidence. The researchers confirmed compromise at one organization. Some addresses have only deployment evidence. |
| 2 | [Microsoft, 1 December](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) and [21 December](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/) | Both accounts discuss an ISP investigation. Microsoft linked infrastructure to CyberStrikeAI but could not attribute individual actions to it. The seven similar intrusions in the first report lack a confirmed console link. |
| 9 | [CrowdStrike, 7 October](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/) and [South Korean regulator, 14 October](https://www.fsc.go.kr/no010101/87927) | These records have a proxy role in the financial investigation. The sector-wide total of 16 firms cannot be assigned to those proxies or to a single operator. |
| 3 | [JPCERT/CC, 15 October](https://blogs.jpcert.or.jp/ja/2026/10/web_api_attacks.html), [English Appendix B](https://blogs.jpcert.or.jp/en/2026/10/web_api_attacks.html) and the [23 October advisory update](https://www.jpcert.or.jp/at/2026/at260030.html) | The broader advisory names multiple frameworks. Appendix B does not establish a particular framework for each address. |

### Follow-up on 17 more existing addresses

The table has 18 address mentions across nine sources. One shared web-hosting address occurs in both ESET reports. Its map entry shows both notes, with no inference that the campaigns had the same operator.

| Addresses | Source and locator | Interpretation |
| ---: | --- | --- |
| 1 | [Blackpoint, 9 December](https://blackpointcyber.com/blog/nemesiis-exploitation-attempts-and-asp-net-machine-key-target/), suspected ARTEX activity, indexed publisher text | The authors call the connection preliminary. The network role has a separate confidence assessment. |
| 1 | [CloudSEK, 11 November](https://www.cloudsek.com/jp/blog/off-the-rails-inside-an-exposed-silent-lynx-server), agent configuration table and attribution | “Strix” was a local name for Hermes Agent. The tooling match has higher confidence than the geographic assessment. |
| 5 | [CloudSEK, 29 November](https://www.cloudsek.com/blog/rhysida-ransomware-ai-assisted-cyberattacks), OpenCode section and assessment | High confidence that one affiliate used the coding agent for parts of its work. The report assigns several different roles to the addresses. |
| 2 | [N-able, 9 December](https://www.n-able.com/es/blog/nemesiis-what-were-seeing-in-the-wild-what-we-did-and-are-doing-about-it), customer observations and updates | The investigation window began on 9 December. We kept the [17 December case](https://www.n-able.com/blog/a-nemesiis-attack-chain-that-removes-security-tools) separate. |
| 2 | [NHN Cloud, 6 December](https://www.nhncloud.com/kr/support/notice/10363), revised sections 2 and 4 | Some customers later confirmed personal data exposure. NHN asks customers to review communication history. The notice does not identify a framework or link either address to a specific loss. |
| 1 | [SentinelLABS, updated 6 March](https://www.sentinelone.com/labs/prompts-as-code-embedded-keys-the-hunt-for-llm-enabled-malware/), LAMEHUG section | The sample contains a fixed destination. Its configuration alone cannot establish a successful transfer. |
| 1 | [Spectrum, 18 November](https://www.spectrum.security/blog/offensive-ai-tools-in-the-wild), census and caveats | The survey counted 2,335 services across 2,022 addresses. Legitimate installations and decoys can appear in those totals. |
| 2 | [ESET, 21 April](https://www.welivesecurity.com/en/eset-research/new-ngate-variant-hides-in-a-trojanized-nfc-payment-app/), distribution and analysis | The altered app circulated outside Google Play. ESET inferred possible AI coding assistance. The delivery site and control server have distinct roles. |
| 3 | [ESET, 19 February](https://www.welivesecurity.com/en/eset-research/promptspy-ushers-in-era-android-threats-using-genai/), key points and sample history | ESET had samples and possible distribution evidence. It had yet to see the dropper or payload in its own telemetry at publication. |

### Five additional addresses with case notes

| Existing addresses | Sources | Meaning |
| ---: | --- | --- |
| 3 | [CrowdStrike, 29 October](https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/) and [10 December](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) | The first VAPOR PANDA report confirmed activity after compromise at nine organizations and attempts against at least 12 others. The later ARTEX report counted roughly 290 targets across nearly 60 countries and territories. It gives no basis for counting 290 breaches. |
| 2 | [Kaspersky, 2 November](https://securelist.com/tr/cyberstrikeai-attacks/121715/), campaign overview, education case and indicator list | Kaspersky linked CyberStrikeAI to attacks affecting education in Africa and Latin America. It described one incident in detail. A sample build date cannot determine the length of an intrusion. |

The three file digests in CrowdStrike’s October article and all seven MD5 values in Kaspersky’s report were already present. We kept those records and their original dates. The [four additional archive hashes](../reports/2026/2026-12-28-group-ib/README.md) belong to Group-IB’s separate investigation. We have no evidence connecting those files to a particular mapped address.

## Reviewing the two replacement archives

We checked the available publisher indexes from **9 through 28 December**, including the first earlier entries at the boundary. We could account for the publications visible in this window. We cannot establish that either replacement reproduces every older item.

* **Swiss NCSC.** The [20 August migration notice](https://www.bacs.admin.ch/en/neue-website-en) explains the changed addresses and temporary redirects. [Hot topics](https://www.bacs.admin.ch/en/hot-topics) lists seven items in the window. We compared them with the [press archive](https://www.bacs.admin.ch/en/press-releases), [weekly reviews](https://www.bacs.admin.ch/en/the-weeks-in-review) and [incident notices](https://www.bacs.admin.ch/en/current-incidents). The [16 December update](https://www.bacs.admin.ch/en/26-ki-agenten-2-en) counts 101 mandatory reports in the first two weeks. The [24 December bulletin](https://www.bacs.admin.ch/en/26-bedrohung-festtage-en) counts 149 for December to date. These totals overlap and cover all reportable activity. The [technical report, page 3](https://www.bacs.admin.ch/dam/en/sd-web/ZISQRQyrpXjS/20261216_Bericht_Cyberbedrohung-KI-EN.pdf#page=3) names several tools as examples without identifying them for each Swiss incident.
* **ESET.** All four articles in the [research archive](https://www.eset.com/blog/en/research/) for this period matched the [research feed](https://www.eset.com/blog/en/research/rss/feed/) by URL and date. The [main blog](https://www.eset.com/blog/en/) and [second page](https://www.eset.com/blog/en/?page=2) showed 15 distinct posts, including those four. The [10 December forecast](https://www.eset.com/blog/en/research/predictions-2027/) cites earlier reporting about ARTEX. We counted no new incident from the forecast.

The feed also contained the earlier [PromptLock](https://www.eset.com/blog/en/research/first-known-ai-powered-ransomware-uncovered-eset-research/), [PromptSpy](https://www.eset.com/blog/en/research/promptspy-ushers-in-era-android-threats-using-genai/) and [NGate](https://www.eset.com/blog/en/research/new-ngate-variant-hides-in-a-trojanized-nfc-payment-app/) reports. We checked their 19 SHA-1 values against the catalog. The NGate article links to the repository where we found the six additional digests. The original WeLiveSecurity citations remain in the historical records.

## Coverage

We revisited public sources from 9 to 28 December, with earlier cases checked for attribution and dates. The automated pass considered 328 public article and index URLs across 131 hostnames. It obtained page metadata or feed entries for 263 URLs. The rest included redirects, access restrictions, timeouts and pages with too little readable text. These are retrieval counts. The case summaries above rely on the cited text.

The first follow-up recovered 24 of the 65 gaps. Of the remaining 41, we read 35 at the original or canonical publisher location. Two were available as indexed publisher text and two through an official PDF or another publisher locale. For the last two we used the current [Swiss press archive](https://www.bacs.admin.ch/en/press-releases) and [ESET research feed](https://www.eset.com/blog/en/research/rss/feed/). Their historical coverage may differ. The 360 article was a separate inquiry.

We counted a publication and its translation once. Reading an index does not imply reviewing every linked article. We excluded private exports, uncertain framework assignments and unsupported service-status claims.
