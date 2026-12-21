# Framework evidence review · 21 December 2026

We checked the [70 project identities](tool-registry.json) against their public release listings. Seven stable versions changed. One historical prerelease was still displayed as current in the data files. Release dates describe software availability. They cannot identify which build was used in an incident.

## What the case evidence supports

| Framework | Source and scope |
| --- | --- |
| ARTEX | [Microsoft](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/protect-against-agentic-offensive-frameworks-with-microsoft-defender-and-microso/4583399) attributes a December enterprise incident to ARTEX. [AWS CIRT](https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/) gives examples for log review. [Hex](https://hex.tech/blog/agentic-security-attacks-third-party-breaches/) reports request markers, with separate UTC dates in its [CSV](https://cdn.sanity.io/files/e92memrj/production/0cd8edaa698f4f2c577c50681b44a3d8b2ff88b7.csv). A marker cannot establish what software an address hosts. |
| HexStrike AI | [Lupovis](https://www.lupovis.io/blog/forty-ai-agents-food-multinational-operator-files-teardown) describes 649 working files in a food-sector investigation. Workspace and tool references support a framework association. The session on 2 October and the report on 19 December are distinct events. Investigators could not name the AI model. |
| Hermes Agent | [Flare](https://flare.io/learn/resources/blog/lola-ai-agent-storm-3358-artex-driven-bank-intrusions) calls one installation LOLA and also describes ARTEX use. The name is the researcher’s nickname. The report gives no basis for assigning every action to ARTEX. |
| Cairn | [Gambit](https://gambit.security/blog-posts/ai-cyberattacks-autonomous-agents) reports artifacts in a Taiwan investigation in mid-June. Authorized testing remains possible. The report cannot establish state sponsorship. |

[Gambit](https://gambit.security/blog-posts/ai-cyberattacks-autonomous-agents) describes Ling as a renamed ARTEX in the Railway investigation. [Railway](https://blog.railway.com/p/incident-report-october-security-incident) attributes the comparison to Wiz and describes similarity. We retain both assessments and leave the exact code relationship unresolved.

## Stable release changes

| Project | Previous | Current | Published in UTC |
| --- | --- | --- | --- |
| DeepAudit | v4.0.4 | [v4.0.5](https://github.com/lintsinghua/DeepAudit/releases/tag/v4.0.5) | 2026-12-19 14:10:00 |
| Hermes Agent | v1.0.7 | [v1.0.8](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.8) | 2026-12-20 08:07:16 |
| Xalgorix | v4.6.237 | [v4.6.242](https://github.com/xalgorix/xalgorix/releases/tag/v4.6.242) | 2026-12-21 13:14:36 |
| AntiFox | v2.2.0 | [v2.3.0](https://github.com/AntiFox-AI/antifox/releases/tag/v2.3.0) | 2026-12-19 18:02:36 |
| Zazy Pentest Plugin for Claude | v1.1.0 | [v1.2.0](https://github.com/AnandJogawade/Zazy-Pentest-Plugin-for-Claude/releases/tag/v1.2.0) | 2026-12-20 20:09:41 |
| clai | v5.15.1 | [v5.16.1](https://github.com/pentoshi007/clai/releases/tag/v5.16.1) | 2026-12-20 12:09:43 |
| REDCELL | v0.14.0 | [v0.20.0](https://github.com/martian56/redcell/releases/tag/v0.20.0) | 2026-12-21 09:30:01 |

## Other listings

**46 references reviewed without a new stable version** — ARTEX, PentAGI, AutoCVE, Strix, PentestGPT, ARL community backup, ARL-Next, Scope Sentry, Nemo, XingRin, LunaFox, OpenEASD, AIxVuln, AI-Infra-Guard, Cairn, Shannon, Agent Zero, RedAmon, Decepticon, Cybermes, AIRecon, RAPTOR, CyberStrike, ScopeWeaver, Fennec, PenPard, AIDA, Pentest Swarm AI, sapper-v2, Bulwark, 0security, DarkMoon, LuaN1aoAgent, Antares, BugTraceAI, Pentest Anything, ARES (Mafifrizi), Ares (Dreadnode), PentestCode, T3MP3ST, Pensar Apex, cyber-harness, PentesterFlow, Oktos (XRED.TEAM), Viper (FunnyWolf), VulnClaw.

[CyberStrike](https://github.com/CyberStrikeus/CyberStrike/releases/latest) designates v2.0.0 as stable. The [historical beta page](https://github.com/CyberStrikeus/CyberStrike/releases/tag/v2.0.1-beta.3) responded but the corresponding API lookup returned 404. We aligned the current JSON and CSV fields with the stable version shown in the index and preserved the beta in the release history. CyberStrike and CyberStrikeAI have separate project identities. Pensar Apex retains its stable release while canary builds continue. LunaFox retains its prerelease.

**15 listings with no published release** — HexStrike AI, CAI, AutoHunter (Chris-biu), PentestAgent, HalberdStrike, PentestAgent (research implementation), VulnBot, AutoPentester, MAPTA, AutoPentest (wooluo), BreachWeave, AgntX-Hunter, Elenxa, Kestrel Agent, clpzcode.

**Two unavailable listings** — CyberStrikeAI and Spider returned 404. [ThreatBook’s notice](https://threatbook.io/press-releases/threatbook-discontinues-cyberstrikeai-open-source-version) addresses CyberStrikeAI. We have no corresponding explanation for Spider. Missing metadata cannot establish whether any installation is operating.
