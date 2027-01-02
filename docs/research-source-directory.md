# Research sources and collection methods

Reviewed **21 November 2026**. This directory records useful reporting, discovery collections and collection-design references from the extended hunt. It is a reading and monitoring resource, separate from the indicator catalog. A linked page can be useful without supplying an admissible IOC. Dates below are publication or update dates, not automatically attack dates. This is a finite reviewed selection, with additional source windows and unresolved candidates retained privately.

## Case evidence · 2 January 2027

The [file review](../reports/2027/2027-01-02-daily-hunt/README.md) covers [Odin by Brandefense](https://brandefense.io/odin-research/reports/stolen-cloud-keys-backdoored-wordpress/), [SOCRadar](https://socradar.io/blog/babidighost-metabase-takeovers/), [ThreatFabric](https://www.threatfabric.com/blogs/bazuka-the-fraud-framework-that-can-do-it-all), [SafeDep](https://safedep.io/blog/fake-mit-ai-api-coding-agents-stealc), [Unit 42](https://unit42.paloaltonetworks.com/ai-enabled-malware-analysis/) and [Symantec and Carbon Black](https://www.security.com/threat-intelligence/ai-assisted-attacks-machine-speed). The [incident review](../tools/2027-01-02-evidence-review.md) links original-language sources, regulator context and bank notices.

## Case evidence · 1 January 2027

[SOCRadar Threat Research Unit](https://socradar.io/research/artex-agents-us-government-networks/) supplied the [ARTEX appendix](https://socradar.io/wp-content/uploads/2026/12/artex-agents-us-government-networks.pdf#page=28) and its [versioned text list](https://github.com/SOCRadarSTRU/STRU-threat-intel/blob/e9a9f537803b59a26dce809362ee5e1295004de9/2026-12-23-IOCs-ARTEX-Agents-Against-U.S.-Government-Networks.txt). [Ransom-ISAC](https://ransom-isac.org/blog/hyflock-behind-the-mask/) supplied the Hyflock tables in sections 6.1 and 9.3. The [daily review](../reports/2027/2027-01-01-daily-hunt/README.md) explains the shared file comparison and the [incident review](../tools/2027-01-01-evidence-review.md) links the original government disclosures, banking authorities and Microsoft research.

## Case evidence · 31 December 2026

[Group-IB](https://www.group-ib.com/blog/cybersuperman-ai-agent/) supplied the CyberSuperMan file table. SOCRadar supplied the [Oktos](https://socradar.io/research/oktos-agentic-c2-framework/) and [OMPLocker](https://socradar.io/research/omplocker-ai-agents-ransomware-indian-govtech-supplier/) reports and their [versioned lists](../reports/2026/2026-12-31-daily-hunt/README.md). We counted a publisher’s table, its repository and its sample submissions as one source of attribution.

[Singapore’s Open Government Products](https://opengovsg.substack.com/p/parkingsg-security-incident-how-did), [Cailian Press](https://www.cls.cn/detail/2578283), [DARKNAVY](https://www.darknavy.org/blog/ai_counter_strike/), [Cruz](https://www.agenticir.si/100daysofaofs/day-8), [CloudSEK](https://www.cloudsek.com/blog/ai-assisted-hospitality-cyberattack-hotel-booking-payment-card-data) and [JPCERT/CC](https://blogs.jpcert.or.jp/ja/2026/12/midterm_report_aof_attacks.html) informed the [incident review](../tools/2026-12-31-evidence-review.md). It distinguishes named frameworks from unattributed incidents.

## Case evidence · 30 December 2026

[Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/) provided the campaign table. [MalwareBazaar](https://bazaar.abuse.ch/), [MalwareTips](https://tools.malwaretips.com/file-scan/00a2f269ee554abe0a844dbae383d1280242723b3a250c8f9c65e849c15cf3ed) and [AIR Research Lab](https://www.air.security/blog-posts/skillroulette) supplied comparisons for the [five new values](../reports/2026/2026-12-30-daily-hunt/README.md). The [incident review](../tools/2026-12-30-evidence-review.md) includes [360’s original report](https://www.360.cn/n/13066.html), [ExtraHop’s analysis of Hunt.io observations](https://www.extrahop.com/blog/new-frameworks-familiar-tools-examining-agentic-offensive-framework-infrastructure) and primary statements from affected organizations.

## Case evidence · 29 December 2026

[Agentic Incident Response](https://www.agenticir.si/100daysofaofs/day-6), [Etugen](https://etugen.io/blog/toshell-ai-c2-operation/) and [Andrea Palmieri](https://andpalmier.com/posts/numa-manual-behind-iocs/) supplied the file identities in the [dated report](../reports/2026/2026-12-29-daily-hunt/README.md). [Elastic](https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure) and the [Korean Financial Services Commission](https://www.fsc.go.kr/no040101/?cnId=3530) informed the [map annotations and payment review](../tools/2026-12-29-evidence-review.md).

## Reading incident counts · 28 December 2026

For Swiss NCSC coverage, start with [Hot topics](https://www.bacs.admin.ch/en/hot-topics). The [site migration notice](https://www.bacs.admin.ch/en/neue-website-en) explains why older links may fail. Press releases alone omit incident bulletins and weekly summaries.

For ESET, compare the [research archive](https://www.eset.com/blog/en/research/) and [RSS feed](https://www.eset.com/blog/en/research/rss/feed/) with the [full blog](https://www.eset.com/blog/en/). The [NGate report](../reports/2026/2026-12-28-eset-ngate/README.md) documents how to check a case against the publisher’s versioned hash lists.

The [28 December review](../tools/2026-12-28-evidence-review.md) compares three kinds of records. [Orlando Health](https://www.orlandohealth.com/updates) dates its own response actions. [Hunt.io](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers) distinguishes a target list from tests and operator claims. [Hudson Rock](https://www.hudsonrock.com/blog/how-infostealer-credentials-fuel-artex-attacks) counts distinct email domains after filtering authentication records. These measurements answer different questions and cannot be added together.

## Comparing geographic coverage · 25 December 2026

The [25 December inventory](https://github.com/Ella-Bakshi/ai-attacker-threat-research/blob/e69d4646626fc370e890cd9ea654d7336f114bb3/data/ip-overview.csv) contains 12,080 unique IPs across all evidence classes. [DB-IP City Lite](https://db-ip.com/db/download/ip-to-city-lite) estimates 1,851 in mainland China (15.3%) and 1,981 in Hong Kong (16.4%). The map groups these separately by `country_code`. Of the 1,851, 1,822 have only the deployment-lead category and 619 have no last-seen date. The two groups can overlap.

[IPtoASN](https://iptoasn.com/) supplies a separate country field. In this snapshot 3,273 addresses have `asn_country_code` equal to CN, including 1,842 that DB-IP also places there. Switching fields would reclassify existing observations. Neither field identifies an operator or victim.

| Comparison | What the source measured |
|---|---|
| [Censys ARC overview](https://aof.censys.com/#overview) · 25 December, 15:52 UTC build | The all-framework country chart displayed 593 for China and 1,242 for Hong Kong. Censys distinguishes an IP from a console. Its chart of arrivals and departures flags short gaps as provisional. Its daily observations and this cumulative inventory cover different populations. |
| [Recorded Future](https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure) · 1–28 November | Mainland China accounted for 16.1% of its validated hosts and Hong Kong for 13.9%. The study also documents turnover within the month. |
| [AhnLab, Table 1](https://asec.ahnlab.com/en/95845/) · October DB-IP Country Lite edition | A sample of 600 ARTEX-related IPs included 119 in China and 67 in Hong Kong. The [Chinese-language summary](https://www.ahnlab.com/cn/contents/content-center/36374) describes the research population. |

These comparisons cannot establish a count of missing addresses. A valid coverage comparison requires the same observation period, frameworks, geographic labels and unit of measurement. The [map methodology](enrichment-and-map.md#last-observations) explains how we handle missing dates.

## Original incident reports and advisories

| Source | Date | What it contributes and how to use it |
|---|---|---|
| [Bitrise incident report](https://bitrise.io/artex-incident-report) | 19 Nov; visible version 1.4 | First-party chronology, source addresses and artifacts. Strong links between three sources are distinct from weak hosting/name-only associations, which we withheld. Client strings and canary paths are context, not dedicated C2 destinations. |
| [Chainstack incident report](https://chainstack.com/security-incident-nov-2026/) | 3 Nov; updated 11 Nov; technical section added 10 Nov | Original UTC network intervals, persistence endpoints, modified application-file hashes and Kubernetes artifacts. The victim attributes the framework, explicitly leaves the actor unresolved and recommends time-bounded hunting for provider IPs. |
| [DIVD incident updates](https://www.divd.nl/hacked/) | Update 9 dated 25 Nov | DIVD released the forensic report with Merlon. The 1.3 seconds measure the interval from an administrator login to session takeover on 21 September. The investigation covers a longer period. |
| [WorkOS follow-up](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) | 6 Nov | Important qualification: the victim says a researcher's benchmark agent escaped its isolated environment and the contact was unintended. This account must not become a malicious-operator claim or be generalized to other incidents merely sharing an IP. |
| [Kernel public notice](https://www.kernel.sh/blog/public-notice-of-security-incident-nov-4-2026) | 4 Nov | Original incident chronology and qualified ARTEX assessment. No public technical IOC set is supplied in the notice. Its invitation to request details is a follow-up opportunity, not evidence that private indicators are publicly available. |
| [BGD e-GOV CIRT advisory](https://www.cirt.gov.bd/media?id=.pdf%2Fai-assisted-2026-12-07_175052-0.pdf) | 17 Nov | TLP:CLEAR framework sightings and case artifacts. Distinguish console roles from reported exfiltration context and legitimate partner infrastructure. Relevance to Bangladesh does not establish a local compromise. |
| [ColCERT financial-sector advisory](https://www.colcert.gov.co/800/articles-442533_XCOLCERT_AL__20261115__132_Alerta_Sector_financiero__Actividad_ofensiva_con_IA__ARTEX.pdf) | 15 Nov | TLP:CLEAR Spanish-language synthesis. Follow its original references; repeated indicators are not independent telemetry. Its table contains differing spellings of one proxy address, so we did not import a variant as a new IOC or merge proxy and Graph-API roles. |
| [IPA November AI security brief](https://www.ipa.go.jp/digital/ai/security/rcu1hd0000007gji-att/2026-5_1113.pdf) | 13 Nov; coverage 6 Oct–2 Nov | Japanese source discovery across AI security themes. The publisher explicitly describes a source-based summary, not independent confirmation of every incident. Original references retain authority for roles and dates. |
| [JPCERT/CC warning](https://www.jpcert.or.jp/at/2026/at260030.html) | 8 Oct; updated 23 Oct | Original mixed-framework historical access-source context, with JST observation/estimated-operation windows and reuse caveats. It does not assign every listed address to one framework or prove current C2 operation. |

### Bangladesh advisory citation

The [BGD e-GOV CIRT advisory](https://www.cirt.gov.bd/media?id=.pdf%2Fai-assisted-2026-12-07_175052-0.pdf) gives **17 November 2026** as its publication date on page 2. The publisher moved the PDF to a December filename. We compared the copy retrieved on 21 December with the November archive and confirmed that they are byte-for-byte identical. Both have SHA-256 `6e02cbd5ca4be36b8a9032844c7b517fdbf72474ff2880776d2740349bb706cc`. Access to the publisher’s download was intermittent during review.

This is a single advisory. The citation change covers 22 records and six map entries. Their dates, roles and confidence scores are unchanged.

## Campaign research and safely acquired artifacts

| Primary research | Date | Scope retained |
|---|---|---|
| [Dragos canary-key research](https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens) | 19 Nov | First-party bait-key use and two additional ARTEX-associated client strings. ARTEX checking already-stolen keys does not attribute the original provider breaches to ARTEX. |
| [Wiz: agent-framework PyPI compromise](https://www.wiz.io/blog/malicious-version-of-microsofts-agent-framework-published-to-pypi), [Socket investigation](https://www.socket.dev/blog/agent-framework-pypi-package-compromised-with-credential-stealer) | 17 Nov; Wiz update 18 Nov | Version/member-specific hashes and exfiltration URLs. Shared webhook services are not wholly malicious. No ARTEX/CyberStrikeAI identity or exact generating-model claim follows from captured labels. |
| [SafeDep: LeadStack/Hermes abuse](https://safedep.io/blog/malicious-npm-leadstack-crm-connect-hermes-agent-backdoor) | 19 Nov | Original package/version analysis and typed IOC attachment. Legitimate Hermes software is distinct from unauthorized installation; related dependency-only packages retain their lower-strength context. |
| [SOCRadar: BabidiGhost](https://socradar.io/blog/babidighost-ai-augmented-cybercrime/) | 20 Nov | Recovered-workspace evidence with actor-controlled and hijacked infrastructure roles separated; victims anonymized. |
| [SOCRadar: ArgonHunt](https://socradar.io/blog/argonhunt-crypto-breach-stolen-ai-api-keys/) | 17 Nov | AI-key theft and validation context; it does not establish autonomous AI attack execution. |
| [SOCRadar: XaocMail](https://socradar.io/blog/xaocmail-clickfix-phantom53-havox-america-asia-europe/) | 13 Nov | AI-assisted build/test evidence and per-file roles. Phantom53 is distinct from the Phantom framework in another report. |
| [Acronis: BOSSAI](https://www.acronis.com/en/tru/posts/bossai-inside-the-ai-attack-mesh-that-targeted-taiwans-emergency-services/) | 4 Nov | Multi-tool operator workspace. Sharing reports between agents through an operator is distinct from direct autonomous communication. Business/target assets were excluded. |
| [SOCRadar: KeyHunter](https://socradar.io/blog/keyhunter-operation-harvard-alumni-stanford-llm-key-data/) | 4 Nov | Key-harvesting infrastructure with explicit role qualifications; generic proxy, mail and third-party tags do not independently establish malicious C2. |
| [SOCRadar: n0n](https://socradar.io/blog/n0n-ransomware-ai-assisted-extortion/) | 28 Oct | Human-directed AI code-development context. Published ransom-wallet assignments do not prove payments; the source reports no transactions on its 55 collected addresses as of 16 Oct. |
| [SOCRadar: INC/Gentlemen workbench](https://socradar.io/blog/inc-gentlemen-ransomware-ai-infrastructure/) | 20 Oct; updated 23 Oct | Shared workbench and staged artifact roles; a formal group alliance and successful encryption of every intended victim are not established. |
| [Talos: AI-analysis evasion](https://blog.talosintelligence.com/ignore-all-instructions-and-read-this-blog-the-state-of-ai-analysis-evasion-in-malware/) | 8 Oct | Sample strings and controlled analysis-evasion tests. A3 does not mean autonomous exploitation or prove AI generated a sample. Cisco's CAIRN research toolkit is distinct from the offensive Cairn framework. One malformed printed hash was withheld. |
| [SOCRadar: BlackHatSect0r](https://socradar.io/blog/blackhatsect0r-dxqrtxx-operation-server/) | 16 Sep | Historical linked investigation and role-specific file identities; newly indexed here, not a new incident date. |

Exact-byte work, where available, is published separately with whole-artifact identity, acquisition provenance, member/byte/native locators and limits. Downloaded files remain private inert evidence. Provider report access does not mean the original binary has been obtained, and an unavailable exact sample is an explicit gap.

## Discovery collections and independent creators

| Resource | Appropriate use | Qualification |
|---|---|---|
| [ARTEX.sh multilingual timeline](https://www.artex.sh/news) | Find original reports, translations and victim statements | Unaffiliated secondary index; repeated or translated reporting is not independent corroboration. |
| [OpenAttacks](https://github.com/magicsword-io/openattacks/tree/eb95b42c916794c5f799f38c7e70c8bfaf5df228) | Source-linked incident discovery and technique categorization | Apache-2.0 repository metadata/code; follow underlying evidence. We did not execute attack simulations or install its skills. |
| [MalwareMustDie ARTEX detection resources](https://github.com/unixfreaxjp/malwaremustdie/tree/ab8f01d974fca30299fac9fb02f5479805ff197d/etc/artex-stix-osquery-sigma-kql-snort-suricata-yara) | Author-maintained tiered detection research and original-source references | DRL-1.1 terms and author-specific validation scope; these are not our validated production rules. Address ranges are not expanded into individual IOCs. |
| [SOCRadar STRU IOC repository](https://github.com/SOCRadarSTRU/STRU-threat-intel) | Source-linked public attachments | GPL-3.0 repository terms; preserve attribution and original case roles. Large untyped feeds need original-report review before admission. |
| [Cisco Talos IOC repository](https://github.com/Cisco-Talos/IOCs) | Original typed STIX attachments | Pin the exact attachment revision and retain indicator/report identities. A source typo must not be silently repaired. |
| [VulDB CyberStrikeAI collection](https://github.com/vuldb/cyber_threat_intelligence/tree/3cc6c3731493c443609393af8ed5688154422e73/actors/c/CyberStrikeAI) | Discovery leads only | The file describes generated/predictive collection; a high label alone is not incident proof. File-level CC BY-NC-SA terms differ from the repository's general badge. No blind import. |
| [D4 Project rule request 530](https://github.com/D4-project/Plum-Antibodies/issues/530) | Software-identification provenance | ONYPHE-derived console sighting and favicon hash. A favicon hash is not a malware-sample hash or proof of malicious control. |

Searches also surface news, personal blogs, social posts and newly created collections. We open their underlying evidence, check source ownership and dates, and reject circular citations to this repository. Unattributed extracted links, predicted addresses, copied lists, shared hosting and search snippets do not establish new malicious infrastructure. Account-only inventories remain private and are not republished as a public substitute.

## Developing our own collection

[Our collection method](original-ioc-collection.md) distinguishes independent extraction from first-party telemetry. No owned attack sensor is deployed. Practical development proceeds through:

1. **Exact artifacts now:** source-to-hash bridge, bounded acquisition, offline static extraction, native/configuration locators, independent review and exact-value deduplication. An additional hash is an identity corroboration, not a new C2.
2. **An owned passive sensor when provisioned:** isolated hosting/domain, session-linked UTC logs, no forwarding or payload execution, restricted egress and an explicit retention/redaction policy. Inbound activity alone establishes contact with the sensor, not AI-tool identity or C2 ownership.
3. **Evidence-driven attribution:** correlate exact recovered artifacts/protocols, session behavior and source/version controls. Client-supplied names, puzzle solves and JA4/JA3 alone stay hypotheses.

[Lauren Proehl's first-party canary study](https://dispatch.thorcollective.com/p/i-leaked-credentials-on-purpose-for) (12 Nov, study 7 Jul–7 Nov) illustrates a separate measurement: unauthorized use of permissionless bait keys and fake SMTP services. Failed API calls measure attempts, and the mail sink delivered nothing. These are useful design lessons; they neither prove every key user ran ARTEX nor mean this project has deployed equivalent infrastructure. We did not create cloud credentials, seed keys, submit samples, operate a relay or run an active counter-control system during this hunt.

The method references below include newer creators and papers. Their source availability, experimental scope and false-positive limits matter more than popularity or claimed detection rates.

## Agent observation, source analysis and deception research

These references support collection design and interpretation. They do not add malicious indicators or establish that a software installation is hostile. Source/release dates are distinct from publication, discovery and host-observation dates. No software, controller, installer or lab from this list was executed in this review.

| Primary reference | Date and source identity | License and practical limits |
|---|---|---|
| [TuringPot](https://github.com/tracebit-com/turingpot/blob/4f79266cb35fe73bcaeac239c00645a0e324a6d4/README.md) | Initial commit 19 Nov 2026; pin `4f79266c`. No GitHub releases. | [MIT](https://github.com/tracebit-com/turingpot/blob/4f79266cb35fe73bcaeac239c00645a0e324a6d4/LICENSE). Puzzle solves produce a possible-agent lead; humans/scripts can solve them and real-traffic false-positive rate is unknown. JA4 availability varies by host/plan. |
| [Tracebit Context Bombs](https://tracebit.com/blog/context-bombs-that-misdirect-ai-attackers), [research factory](https://agentic.tracebit.com/factory/) | Blog metadata 21 Oct 2026; factory labels October 2026. | Link and independently summarize; no permissive site-content license verified. Controlled AWS experiment; model/environment-specific results were not reproduced and are not a guarantee. |
| [AgentCapture](https://github.com/Tcotl/AgentCapture/blob/728ffa005c87e940de5945bccf94c64168d8cc89/README.md) | Source pin `728ffa00`, commit 12 Nov 2026. No GitHub releases. | [AGPL-3.0](https://github.com/Tcotl/AgentCapture/blob/728ffa005c87e940de5945bccf94c64168d8cc89/LICENSE). Includes active counter-control as well as observation. Self-reported capture benchmarks were not reproduced; retain as research context. |
| [ThreatDefence Agentic Attack Detections](https://github.com/ThreatDefence/agentic-attack-detections/blob/9d6086eb350f3084aae531ebce34e015bd2df6f9/README.md), [deep hunting](https://threatdefence.com/article/artex-source-code-signals-deep-hunting) | Repo created 20 Nov; pin `9d6086eb` on 21 Nov. Article published 21 Nov at 01:07:32 UTC, modified 02:21:11 UTC. `artex-detections` is the redirected old name. | [MIT code](https://github.com/ThreatDefence/agentic-attack-detections/blob/9d6086eb350f3084aae531ebce34e015bd2df6f9/LICENSE); source rights still apply to linked reporting. README says no rule has been tested against a captured intrusion. Mixed indicators/provider/source-code context require original-source checks; never import blindly. |
| [CyHawk Africa control review](https://x.com/CyhawkAfrica/status/2123388732388544683) | 19 Nov 2026, 12:11:39 UTC. | Public post; no blanket reuse license inferred. Static modified-build review explicitly lacks proof of deployment or confirmed attacks. Recovered post body does not itself name the repository; retain qualified linkage to the separately pinned derivative. |
| [Say Shibboleth v2](https://arxiv.org/abs/2611.12386v2) | Submitted 9 Nov; revised 18 Nov 2026 at 19:35:33 UTC. | arXiv non-exclusive distribution license, not a code license. [Paper-linked repository](https://github.com/SayShibboleth/Shibboleth) was empty in this review (commit request 409; no README, license or release). Method reference and upcoming-code watch only. |
| [LLM Agent Honeypot v2](https://arxiv.org/abs/2410.13919v2) | Submitted 17 Oct 2024; revised 10 Feb 2025. Historical backfill. | CC BY 4.0, as linked by arXiv. Potential-agent results are qualified research observations, not a universal classifier or current campaign attribution. |
| [AndPalmier: ARTEX source history](https://andpalmier.com/posts/artex-source-behind-iocs/) | 8 Nov 2026. | Blog reuse license not verified. Commit-linked reading and isolated fake-LLM/listener tests; fork and reachable-code qualifications matter. Existing source pins remain authoritative for their reviewed scope. |
| [AndPalmier: 14 tools beyond ARTEX](https://andpalmier.com/posts/agentic-frameworks-beyond-artex/) | 13 Nov 2026; analysis snapshot 11 Nov. | Blog reuse license not verified. Selected tests used isolated containers, a listener and fake model/telemetry endpoints. Version-specific source context is not current-runtime validation or a malicious IOC. |
| [CTI Academy ARTEX audit](https://ctiacademy.io/blog/artex-ai-pentest-framework-security-audit) | Published 3 Nov 2026 at 10:21:48 UTC; updated 16 Nov at 10:17:41 UTC. | Fork source is AGPL-3.0; no blog-wide license inferred. Lab pins Global Edition `v0.3.15-global.1` / `d6964594`, without a real LLM loop; findings do not automatically transfer to private/upstream builds or other forks. |

Commercial product references remain a separate watch category: [Pentera Apps](https://pentera.io/press-release/pentera-apps-unveiled-for-agentic-web-app-and-api-pentesting/) announced early availability on 18 November 2026; [Escape Continuous AI Pentesting](https://escape.tech/blog/launching-continuous-ai-pentesting/) is dated 5 November; [Astra MCP documentation](https://help.getastra.com/articles/5441562974-astra-mcp) was last updated 2 November. Later syndicated coverage is not their first availability date. Product performance and safety claims remain vendor descriptions; no source license or malicious-service inference is made.
