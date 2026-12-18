# Framework evidence review · 18 December 2026

The [registry](tool-registry.json) still covers **70 identities**. We checked the release listings for all 70. Nine stable references changed. We retained 44 other references, found 15 listings with no published release and could not access two listings. A release date tells us when the maintainer published a version. It cannot identify the build used in a past intrusion.

## What incident responders saw

- [Microsoft DART, 14 December](https://techcommunity.microsoft.com/blog/microsoft-defender-experts/containment-and-recovery-operation-guidance-in-the-fight-against-agentic-intrusi/4582026) names ARTEX, AntiFox, HexStrike and CAIRN in its incident response work. Its discussion of rapid access covers multiple cases. We assign no individual timeline to those tools.
- [CERT-EU, 16 December](https://cert.europa.eu/blog/close-the-doors-before-the-break) reports a rise in incidents involving AI across Union entities since October. The article’s examples of available software cannot be mapped to individual incidents. The [Swiss NCSC, 16 December, section 2](https://www.bacs.admin.ch/dam/en/sd-web/ZISQRQyrpXjS/20261216_Bericht_Cyberbedrohung-KI-EN.pdf#page=3) likewise describes a class of threats and gives examples.
- [Palo Alto Networks, 17 December](https://www.paloaltonetworks.com/blog/security-operations/artex-breached-divd-in-1-3-seconds-cortex-stopped-the-same-ai-swarm-at-stage-1/) discusses an incident at DIVD and a separate controlled exercise. We excluded the exercise from incident counts. [NorForge, 14 December](https://norforge.com/blog/camouflaged-artex) found 70 task records in a modified ARTEX workspace and 27 target URLs in another archive. Neither quantity measures the number of victims.
- [Microsoft’s December 15 update](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) and [ESET, 16 December](https://www.eset.com/blog/en/research/iis-servers-siege-week-nemesiis-exploitation/) describe a self-propagating worm. The name **NemesIIS Autohunt** supplies no link to the registry entry **AutoHunter**. ESET’s more than 26 million blocked attempts over 9–15 December include repeated attempts.
- [Modat and CERT.PT](https://modat.io/blog/when-the-attacker-is-an-ai-agent/) and [Symantec](https://www.security.com/threat-intelligence/ai-assisted-attacks-machine-speed) add evidence for CyberStrikeAI. [The daily report](../reports/2026/2026-12-18-daily-hunt/README.md) explains which observations came from an operator’s records and which were corroborated by responders.

## Release references updated

The public listing and release API agreed on the tag and time in each row. The prior references remain in the registry history. The review did not change historical source pins or reassess the software’s behavior.

| Project | Previous | Verified stable release | Published in UTC |
| --- | --- | --- | --- |
| ARTEX | v0.7.1 | [v0.7.2](https://github.com/BaaRai/ARTEX/releases/tag/v0.7.2) | 2026-12-14 16:45:04 |
| ARL-Next | v1.5.4 | [v1.6.1](https://github.com/owl234/ARL-Next/releases/tag/v1.6.1) | 2026-12-18 11:48:54 |
| DeepAudit | v4.0.3 | [v4.0.4](https://github.com/lintsinghua/DeepAudit/releases/tag/v4.0.4) | 2026-12-14 18:07:28 |
| Hermes Agent | v1.0.2 | [v1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.7) | 2026-12-18 07:05:25 |
| Xalgorix | v4.6.229 | [v4.6.237](https://github.com/xalgorix/xalgorix/releases/tag/v4.6.237) | 2026-12-17 19:21:13 |
| AntiFox | v2.1.0 | [v2.2.0](https://github.com/AntiFox-AI/antifox/releases/tag/v2.2.0) | 2026-12-13 09:22:30 |
| AIDA | v1.1.0 | [v1.2.0](https://github.com/Vasco0x4/AIDA/releases/tag/v1.2.0) | 2026-12-16 22:57:59 |
| clai | v5.12.3 | [v5.15.1](https://github.com/pentoshi007/clai/releases/tag/v5.15.1) | 2026-12-18 11:08:53 |
| REDCELL | v0.13.3 | [v0.14.0](https://github.com/martian56/redcell/releases/tag/v0.14.0) | 2026-12-18 16:09:48 |

## Other listings

**44 references retained** — PentAGI, AutoCVE, Strix, PentestGPT, ARL community backup, Scope Sentry, Nemo, XingRin, LunaFox, OpenEASD, AIxVuln, AI-Infra-Guard, Cairn, Shannon, Agent Zero, RedAmon, Decepticon, Cybermes, AIRecon, RAPTOR, CyberStrike, ScopeWeaver, Fennec, PenPard, Pentest Swarm AI, sapper-v2, Bulwark, 0security, DarkMoon, LuaN1aoAgent, Antares, BugTraceAI, Pentest Anything, Zazy Pentest Plugin for Claude, ARES (Mafifrizi), Ares (Dreadnode), PentestCode, T3MP3ST, Pensar Apex, cyber-harness, PentesterFlow, Oktos (XRED.TEAM), Viper (FunnyWolf), VulnClaw.

[CyberStrike](https://github.com/CyberStrikeus/CyberStrike/releases/latest) identifies v2.0.0 as stable. The [previously observed beta page](https://github.com/CyberStrikeus/CyberStrike/releases/tag/v2.0.1-beta.3) returned HTTP 200 while the matching release API returned 404. We preserved the beta as a historical observation. Pensar Apex retains its stable release despite newer canaries. LunaFox retains its earlier prerelease.

**15 listings without releases** — HexStrike AI, CAI, AutoHunter (Chris-biu), PentestAgent, HalberdStrike, PentestAgent (research implementation), VulnBot, AutoPentester, MAPTA, AutoPentest (wooluo), BreachWeave, AgntX-Hunter, Elenxa, Kestrel Agent, clpzcode.

**Two unavailable listings** — CyberStrikeAI and Spider returned HTTP 404. [ThreatBook’s November notice](https://threatbook.io/press-releases/threatbook-discontinues-cyberstrikeai-open-source-version) concerns CyberStrikeAI. We have no corresponding explanation for Spider. A missing release listing cannot establish whether an installation is in use.
