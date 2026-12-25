# Chinese-language reporting and project provenance

Reviewed 25 December 2026 · [Incident records](../reports/2026/2026-12-25-chinese-language-review/README.md) · [Project registry](tool-registry.json)

**One hospital investigation contributed new incident evidence.** Other publications helped distinguish use from installation, controlled evaluation and product coverage. The review covered the 32 labels displayed in [Censys ARC](https://aof.censys.com/#overview) at the 25 December 15:52 UTC build. No address came from the dashboard. Chinese-language reporting can cover incidents anywhere in the world.

## What changed in the registry

The registry grew from **70 to 80 project identities**. We checked the GitHub repository ID, fork relationship, default branch revision and the project's own documentation. The [CSV](tool-registry.csv) and [JSON](tool-registry.json) include the pinned documentation for each entry. Confidence is high in the project names and publishers. Identifying a particular installation would require separate evidence.

| Registry entry | Identity check |
|---|---|
| Z3r0 | The older owner URL and current GitHub entry resolve to the same repository ID, 1222133394. GitHub marked the repository archived at review. |
| Muteki | The maintainer uses both 無敵 and Project Muteki. A variant name in a benchmark has a narrower meaning. |
| Pojun | The project uses 破军 and Pojun together. The current public revision does not identify TrendAI’s investigated build. |
| Sophon | The Chinese introduction identifies an authorized security testing workbench. Unrelated enterprise analytics platforms were excluded. |
| Ars0n Framework v2 | The title explicitly identifies the second generation. |
| DesRedTeam | The reviewed documentation identifies version 3.0. The hospital investigation leaves its version unknown. |
| RedWitness | The maintainer describes an AI application security project. Copies with the same name were excluded. |
| Vulnerator AI | The project uses the AI suffix. The name alone cannot link it to older reporting utilities. |
| Vigolium | The principal project and separately maintained integrations have distinct identities. |
| Zen-AI-Pentest | The project overview supplies the name. Published packages alone cannot prove repository ownership. |

The pre-existing **Viper (FunnyWolf)** record remains a single entry. We withheld two unresolved one-to-one mappings. Public project identities, observations and confirmed malicious roles are separate questions.

## Incident evidence and its limits

| Source and date | Reading of the evidence |
|---|---|
| [QiAnXin RedDrip, 27 October](https://ti.qianxin.com/blog/articles/in-depth-forensics-of-a-four-hour-attack-chain-and-two-independent-nodes-cn), sections 06–08 · [credited republication](https://www.secrss.com/articles/95077) | In a 17 October hospital intrusion, combined telemetry led investigators to assess AI participation with high confidence. The report associates DesRedTeam with the case. It leaves the model, degree of human involvement and build unresolved. Two other investigations do not establish a common operator. |
| [TrendAI Taiwan, 10 December](https://www.trendaisecurity.com/zh-tw/resources-insights/research/tracking-artex-targeting-japan), summary and Case 2 | The second investigation describes a transition from POJUN to HYSEC ARTEX. The evidence does not attribute the first case to POJUN or establish that the payment service in the second was compromised. The [English edition](https://www.trendaisecurity.com/en-us/resources-insights/research/tracking-artex-targeting-japan) covers the same research. |
| [TWCERT/CC, 29 October](https://www.twcert.org.tw/tw/cp-104-11352-8c3dc-1.html), opening paragraphs | The advisory distinguishes a specific ARTEX investigation from the wider group of Korean financial-sector disclosures. Attribution across the entire group remains open. |
| [Tencent Cloud, 26 June](https://developer.cloud.tencent.cn/article/2698973), introduction · [TrendAI Taiwan, 2 December](https://www.trendaisecurity.com/zh-tw/resources-insights/research/inside-a-modified-cyberstrikeai-44-ai-agents-and-expanded-attack-capabilities), summary | Tencent names CyberStrike-AI. TrendAI studies an unofficial variant. Neither justifies transferring findings to the separately named CyberStrike project. |
| [iThome, 12 November](https://www.ithome.com.tw/news/180465), [18 November](https://www.ithome.com.tw/news/180563) and [23 November](https://www.ithome.com.tw/news/180697) | The accounts of AntiFox, a PentAGI derivative and Cairn respectively credit Arctic Wolf, Google and Amazon. Each was counted with its originating investigation. |
| [CyCraft, 13 October](https://www.cycraft.com/post/uat10147-20261013), DeepAudit paragraph · [Talos original, 20 August](https://blog.talosintelligence.com/uat-10147-chinese-speaking-adversary-integrates-agentic-ai-into-post-compromise-operations/) | The researchers describe DeepAudit installation and apparent intent. They did not observe exploitation based on its results. |
| [QiAnXin, 4 November](https://www.secrss.com/articles/95334), section 04 · [Check Point, 3 November](https://research.checkpoint.com/2026/free-the-model-sell-the-gateway-prompt-adware-hidden-in-jailbreak-bundles/) | VulnClaw appeared in the environment. The reporting does not establish its use against victims. |
| [Chinese summary, 4 December](https://cn-sec.com/archives/5637690.html) · [Google, 17 November](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold) | The Agent Zero reference concerns experimentation. No incident or operator attribution follows from the name. |

## What other publications establish

- [AWS’s Chinese announcement, 14 December](https://aws.amazon.com/cn/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks/) lists protection coverage including RedAmon, ScopeWeaver, Strix, HexStrike, Xalgorix, CyberStrike and CyberStrike AI. The spelling RedCell alone cannot bind the notice to a particular repository. [Acronis, 21 December](https://www.acronis.com/en/tru/posts/cinnabar-starling-an-ai-augmented-intrusion-campaign-targeting-us-policy-organizations/) distinguishes Xalgorix presence from observed CyberStrike AI use.
- [Chinese coverage of the Recorded Future study, 2 December](https://pinnews.com.tw/archives/148055) gives AutoCVE aggregate context. [The underlying research](https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure) measures observed panels. The [4 February 2024 Viper account](https://www.secrss.com/articles/63503) also describes historical infrastructure.
- [AIDA and Strix, 9 November](https://www.secrss.com/index.php/articles/95504) appear in a controlled study. [Decepticon](https://www.maliradar.cn/repo/BitterSecurity/Decepticon) and [AIxVuln, 14 February](https://cn-sec.com/archives/5019189.html) appear in project coverage. None of these items adds an incident.
- Searches covered both simplified and traditional Chinese, original advisories, credited translations and trade reporting. Some names surfaced only in product material. Search indexing, inaccessible pages and closed channels limit coverage. We excluded uncertain identities and undisclosed systems.

Dates above are publication dates in 2026 unless otherwise stated. Every new incident record points to the original investigation. Translations, copies and benchmark results contributed zero additional incident records.
