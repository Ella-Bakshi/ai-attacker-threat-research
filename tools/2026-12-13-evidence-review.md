# Framework evidence review · 13 December 2026

We compared the public release listings for [all 70 entries](tool-registry.json) with the 11 December snapshot. We reviewed dated incident reporting separately. A new release by itself changes neither the attribution of past activity nor the map score of any address.

## What changed in the evidence

| Identity | What the source supports | Limit |
| --- | --- | --- |
| PentestGPT | [Talos, 20 August, Fig. 12](https://blog.talosintelligence.com/uat-10147-chinese-speaking-adversary-integrates-agentic-ai-into-post-compromise-operations/) documents use during a website compromise. [CrowdStrike, 21 October, Threat Actor 1](https://www.crowdstrike.com/en-us/blog/crowdstrike-uncovers-new-agentic-ai-campaigns/) describes a separate rebuilt derivative. | No exact upstream build in either account. |
| DeepAudit | [Talos, Fig. 11](https://blog.talosintelligence.com/uat-10147-chinese-speaking-adversary-integrates-agentic-ai-into-post-compromise-operations/) found the software installed on a management server. | The investigators did not see a victim compromise arising from its findings. |
| PentestCode | [Okta, executive summary and model preferences](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/) links the project directly. [GIL, 20 November](https://gil.consulting/intel/reports/ai-agent-operator-europe-profile) discusses an operator’s records. | Operator use is supported. A specific released build and per-tool victim count remain unknown. Okta displays 1 December while its structured publication field reads 30 November UTC. |
| CyberStrike | [Acronis, 4 November, following Fig. 14](https://www.acronis.com/en/tru/posts/bossai-inside-the-ai-attack-mesh-that-targeted-taiwans-emergency-services/) describes use within BOSSAI. | Session outputs could not be checked. Keep CyberStrikeAI separate. |
| HexStrike AI and Oktos | [Acronis, Figs. 15 and 20](https://www.acronis.com/en/tru/posts/bossai-inside-the-ai-attack-mesh-that-targeted-taiwans-emergency-services/) reports configuration of HexStrike AI and a service named Oktos. | The latter is name-level evidence. Neither observation identifies the software responsible for a specific compromise. |
| Cairn | [ONYPHE, 11 December, methodology](https://blog.onyphe.io/en/ai-agents-targeting-crypto-platforms-anatomy-of-an-exposed-operation/) examined six projects exported on 17 November from at least fourteen visible in the workspace. | Projects can share work. The six examined did not establish a successful funds transfer. A project, an instruction and a completed attack are different units. |
| CyberStrikeAI | [Microsoft, 1 December](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) links its ISP case to the framework. | Seven similar intrusions lacked a confirmed framework. [Silent Push’s estimate of about 45 deployments](https://www.silentpush.com/blog/agentic-offensive-frameworks/) and its [802 search results](https://www.silentpush.com/blog/tracking-cyberstrikeai-consoles/) measure different things. |
| ARTEX and derivatives | [TrendAI, 10 December, Case 2](https://www.trendaisecurity.com/en-us/resources-insights/research/tracking-artex-targeting-japan) describes POJUN as derived from ARTEX and HYSEC ARTEX as derived from POJUN. [CyCraft](https://www.cycraft.com/news/artex-20261210) also describes controlled ARTEX use in an authorized assessment service. | These names remain in the case notes pending upstream identity evidence. No new registry identities or service classifications follow from the names. |
| RedAmon and PentAGI | [Arctic Wolf](https://arcticwolf.com/resources/blog/agentic-intrusions-in-the-wild/) names both in connection with malicious activity. | No new tool-specific incident record met the evidence threshold in this review. AutoCVE also retains its prior assessment. |

## How we assessed attribution

**CyberStrikeAI.** [TrendAI, 2 December, introduction and conclusion](https://www.trendaisecurity.com/en-us/resources-insights/research/inside-a-modified-cyberstrikeai-44-ai-agents-and-expanded-attack-capabilities) counted 44 kinds of specialist agents in one modified package found in October. The researchers suggest the name NetScope based on text in the package. The count describes software roles. It gives no count of operators, installations or affected systems. We kept the proposed name specific to this case.

**PentAGI and HexStrike AI.** [GTIG and Mandiant’s October report](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks/) identifies HexStrike in incident response work. [GTIG’s November tracker](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold) separately describes experimentation with HexStrike AI and CyberStrikeAI. It also documents a customized PentAGI derivative in use from late August to early October. The November account does not retract the October findings. The November tracker gives 16 November in UTC and 17 November in India.

**Names and source independence.** [The CSIRT Italia bulletin republished by Tuscany on 23 November](https://csirt.regione.toscana.it/impiego-di-agenti-di-ia-in-campagne-di-compromissione-automatizzate-bl01-261123-csirt-ita/) names CyberStrikeAI in its text and CyberStrike in a linked warning title. The two registry entries remain separate. We could not establish the developer of the Red Team Mode extension for DeepSeek Harness named in the bulletin. [Talos in November](https://blog.talosintelligence.com/artex-and-beyond/) refers back to [its August discussion of Hephaestus](https://blog.talosintelligence.com/keep-going-bro-youve-got-this-a-data-driven-look-at-how-adversaries-are-weaponizing-ai/) and the [Oasis Security case](https://oasis-security.io/blog/hephaestus-automated-attack-framework-targeting-government-and-educational-institutions-in-indonesia). We count this as one reporting chain and retain Hephaestus as a case name.

**AutoCVE and Scope Sentry.** [Recorded Future, Figure 1](https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure) reports the share of observed hosts associated with each panel during 1–28 November. Hosts could appear under several labels. The shares cannot establish malicious use of a particular installation.

## Release metadata

Ten stable records and one prerelease changed. Dates below describe GitHub publication in UTC. Historical source pins and prior release evidence remain available in the registry. We compared the GitHub release page with the release API for changed stable records. For LunaFox, the public release list identifies the newer alpha as a prerelease.

RedAmon illustrates why we distinguish these dates. The latest stable release we verified was [v8.0.0 on 28 November](https://github.com/samugit83/redamon/releases/tag/v8.0.0). The [v8.0.4 source tag](https://github.com/samugit83/redamon/releases/tag/v8.0.4) dates to 9 December. An [11 December commit mentioning 8.0.6](https://github.com/samugit83/redamon/commit/29bce24f474244bea5dab0208ac6082fb9249302) does not by itself establish a published release.

| Project | Previous reference | Reviewed reference | Published UTC |
| --- | --- | --- | --- |
| Strix | v1.8.0 | [v1.8.1](https://github.com/usestrix/strix/releases/tag/v1.8.1) | 2026-12-11 |
| ARL-Next | v1.5.1 | [v1.5.4](https://github.com/owl234/ARL-Next/releases/tag/v1.5.4) | 2026-12-09 |
| LunaFox | v0.0.1-alpha.240 | [v0.0.1-alpha.244](https://github.com/yyhuni/lunafox/releases/tag/v0.0.1-alpha.244) (prerelease) | 2026-12-05 |
| OpenEASD | v3.0.1 | [v3.0.2](https://github.com/cybersecify/OpenEASD/releases/tag/v3.0.2) | 2026-12-12 |
| DeepAudit | v3.0.4 | [v4.0.3](https://github.com/lintsinghua/DeepAudit/releases/tag/v4.0.3) | 2026-12-03 |
| AI-Infra-Guard | v4.6.11 | [v4.6.14](https://github.com/Tencent/AI-Infra-Guard/releases/tag/v4.6.14) | 2026-12-10 |
| Hermes Agent | v0.23.3 | [v1.0.2](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.2) | 2026-12-11 |
| Xalgorix | v4.6.228 | [v4.6.229](https://github.com/xalgorix/xalgorix/releases/tag/v4.6.229) | 2026-12-12 |
| ScopeWeaver | v0.9.1 | [v0.9.6](https://github.com/cskwork/scopeweaver/releases/tag/v0.9.6) | 2026-11-18 |
| PentestCode | v0.2.7 | [v0.2.8](https://github.com/s0ld13rr/pentestcode/releases/tag/v0.2.8) | 2026-12-01 |
| clai | v5.12.2 | [v5.12.3](https://github.com/pentoshi007/clai/releases/tag/v5.12.3) | 2026-12-11 |

### All other entries

**42 retained references** — ARTEX, PentAGI, AutoCVE, PentestGPT, ARL community backup, Scope Sentry, Nemo, XingRin, AIxVuln, Cairn, Shannon, Agent Zero, RedAmon, Decepticon, Cybermes, AIRecon, RAPTOR, CyberStrike, AntiFox, Fennec, PenPard, AIDA, Pentest Swarm AI, sapper-v2, Bulwark, 0security, DarkMoon, LuaN1aoAgent, Antares, BugTraceAI, Pentest Anything, Zazy Pentest Plugin for Claude, ARES (Mafifrizi), Ares (Dreadnode), T3MP3ST, Pensar Apex, REDCELL, cyber-harness, PentesterFlow, Oktos (XRED.TEAM), Viper (FunnyWolf), VulnClaw.

CyberStrike retains the newer prerelease entry. GitHub designates v2.0.0 as its stable release. Pensar Apex retains its stable release despite more recent canary builds. The review concerns release objects. Source tags can follow a separate timeline.

**15 listings without published releases** — HexStrike AI, CAI, AutoHunter (Chris-biu), PentestAgent, HalberdStrike, PentestAgent (research implementation), VulnBot, AutoPentester, MAPTA, AutoPentest (wooluo), BreachWeave, AgntX-Hunter, Elenxa, Kestrel Agent, clpzcode.

**Two unavailable release listings** — CyberStrikeAI and Spider. [ThreatBook’s 26 November announcement](https://threatbook.io/press-releases/threatbook-discontinues-cyberstrikeai-open-source-version) covers the open-source edition of CyberStrikeAI. Spider’s listing also returned HTTP 404. Its cause is unknown. We retained both historical identities.

The release check covers every registry entry. The incident review used grouped searches and direct reading of selected primary sources. Silence in this review supplies no assurance about a project’s safety or use.
