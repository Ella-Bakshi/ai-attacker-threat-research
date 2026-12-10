# 11 December 2026 · Global threat research

This review adds **258 source-linked records**, **204 distinct values**, and **161 unique map IPs**. We also indexed **10 framework identities**.

### Historical providers

The reviewed provider records include **126 Offensive Agency**, **6 SGITF** and **76 ScanMalware** memberships. Offensive Agency and SGITF share ONYPHE data. Where both show the same exact family, IP, port and day, the alternate view is captured as supporting evidence. These records carry score 20 for historical software exposure. [Offensive Agency and ONYPHE attribution](https://www.offensive.agency/about#licence) · [SGITF and ONYPHE attribution](https://sgitf.org/agents/feeds) · [ScanMalware research method](https://scanmalware.com/blog/agentic-hacking-frameworks/)

### Original investigations

**Group-IB’s CyberSuperMan case.** Group-IB documented one confirmed South American lender intrusion and associated ARTEX and CyberStrikeAI infrastructure. The report distinguishes the historical Chisel control tunnel, application consoles, toolkit directories and other listener roles. Its South Asian payout-console evidence establishes preparation. The investigation did not confirm a payout or identify an individual victim in that part of the operation. Two console-port references for the primary tool host differ between the prose and appendix. Those references remain outside the admitted console records. [Group-IB investigation](https://www.group-ib.com/blog/cybersuperman-ai-agent/)

**Cairn case evidence.** Zscaler describes a September–November campaign involving Cairn and separately names infrastructure used by SNOWLIGHT and VSHELL. Those network records carry the specific role of the reported supporting component. Sophos independently reported a September Azure case where the evidence suggests Cairn was likely used and records a CyberStrikeAI service sighting from historical data. Neither service label establishes a native C2 relationship. [Zscaler ThreatLabz investigation](https://www.zscaler.com/blogs/security-research/china-nexus-threat-actor-weaponizes-cairn-large-scale-ai-assisted-attack) · [Sophos CTU investigation](https://www.sophos.com/en-us/blog/agentic-ai-framework-drives-web-application-attack)

**CLPZ source and incident markers.** We independently reproduced one conditional User-Agent from a pinned clpzcode source revision and credited ThreatDefence’s earlier identification. Its exact form depends on the configured provider and absence of an optional suffix. Six separately sourced markers describe the CLPZ-labelled operator kit that ThreatDefence reported in one case. The case evidence leaves the generating source tree unestablished. [Pinned source](https://github.com/clpzbug/clpzcode/blob/5721e23570758764f1ccb87dccf91a372bb39408/src/utils/http.ts#L33-L63) · [ThreatDefence case evidence](https://github.com/ThreatDefence/agentic-attack-detections/blob/13dfbbe79d23c7532a2faa6e3760b784d8d2b201/frameworks/clpz/README.md)

**Bitdefender’s NemesIIS investigation** supports one ARTEX-specific case marker. The publisher’s broader collection covers multiple tools and operators, so the case marker retains its source-specific scope. [Bitdefender investigation](https://www.bitdefender.com/en-us/blog/businessinsights/nemesiis-ai-agents-join-edge-exploitation-playbook-in-four-hours)

### Source and registry updates

MyCERT’s December 10 advisory aggregates original case and detection reporting. CISA’s December 8 revision adds references to newer published evidence. Atos’s public summary adds regional campaign context. Its linked full report carries a TLP:GREEN label, so the public review cites the unrestricted summary. [MyCERT advisory](https://www.mycert.org.my/portal/advisories?id=7e2f5eb2-ecde-46e5-9760-a5fe94502e42) · [CISA update](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks) · [Atos public analysis](https://www.atos.ai/en/news-insights/blog/TRC-artex-operational-exposure-multi-target-campaign-across-latin-america)

The framework index adds upstream ownership, current release or source-tag evidence, license qualifications, language, maintainer-described capabilities and available abuse context. The entries include the ARTEX derivative Elenxa, the Hermes/Qwerty derivative Kestrel Agent and six other assessment projects, plus clpzcode and the XRED.TEAM Oktos identity. [Framework horizon review](../../../tools/2026-12-11-framework-horizon.md)

[All reviewed records](records.json)

[Campaign context CSV](campaign-context.csv) · [Deployment leads CSV](deployment-leads.csv) · [Report artifact observables CSV](report-artifact-observables.csv) · [Report host network artifacts CSV](report-host-network-artifacts.csv) · [Software fingerprints CSV](software-fingerprints.csv) · [Sourced iocs CSV](sourced-iocs.csv)
