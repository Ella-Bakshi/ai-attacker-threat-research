# AI Attacker Threat Research

Research into the abuse of AI offensive frameworks and AI-assisted malware development, with sources, dates, scoped confidence and reproducible static evidence. Evidence reviewed **2 January 2027**.

## IP overview and map

[**Live interactive map**](https://ella-bakshi.github.io/ai-attacker-threat-research/) · [**Main IP CSV**](data/ip-overview.csv) · [JSON](data/ip-overview.json) · [Enrichment and automatic updates](docs/enrichment-and-map.md)

The main CSV contains IP, source-observation timestamp, ASN, hosting/network organization, location and a documented confidence score. The map separates passive deployment leads, campaign infrastructure and our derivations. Hosting geography is separate from India targeting; scores express evidence strength, not a maliciousness probability. The [coverage snapshot](data/enrichment/summary.json) records matched and unmatched enrichment.

[![IP infrastructure map](maps/world.svg)](https://ella-bakshi.github.io/ai-attacker-threat-research/)

**This is a research inventory, not an automatic block list.** Review the [evidence classes and reliability limits](docs/indicator-reliability.md) before enforcement.

The map counts unique IP addresses across evidence classes. The current catalog has **23,296 canonical source records**. The master has **24,524 distinct type/value pairs**, including **3,728 master-only historical values**. These counts include hashes, domains, paths, patterns and multiple source memberships for one IP. They cannot establish how many agents are active or how many attacks succeeded.

The [2 January file review](reports/2027/2027-01-02-daily-hunt/README.md) adds **76 distinct SHA-256 hashes** and new sources for ten existing hashes. Its 86 records include 29 supporting files. The two PHP files in an ARTEX archive and an administrative script in a CyberStrikeAI backup do not identify framework binaries.

The [incident review](tools/2027-01-02-evidence-review.md) explains why two South Korean case counts must stay separate. The map still contains **12,081 unique IPs**, with clarified notes on nine existing entries.

## Tool index

We added ToShell to the registry after matching the project identity credited in Etugen’s investigation. The [29 December review](tools/2026-12-29-evidence-review.md) also covers ARTEX, CyberStrikeAI, PentAGI and PentestCode. The three Numa manuals remain document evidence without an assigned upstream project.

The [28 December incident review](tools/2026-12-28-evidence-review.md) distinguishes a blocked payment attempt and a report of suspicious transfers in China from 360’s investigation. All 17 CyberStrikeAI hashes match the published articles. We could not independently hash the incident files. We added notes to **51 existing map IPs** across three reviews. The map counts each address once, even when several reports discuss it.

The [26 December follow-up](tools/2026-12-26-chinese-language-followup.md) covers a mainland Chinese honeypot observation, Taiwanese incident reports and two distinct clinical investigations. The map adds case notes to nine existing entries across three investigations.

[Chinese-language review](tools/2026-12-25-chinese-language-review.md) covers 32 public labels. Ten project identities were added. The [hospital case](reports/2026/2026-12-25-chinese-language-review/README.md) contributes one historical IP, eight file digests and ten contextual filenames. The map now covers **12,081 unique IPs**.

[**81 project identities and resources**](tools/README.md) · [2 January incident review](tools/2027-01-02-evidence-review.md). The registry separates release history, observed use and unresolved attribution. [Source identification hypotheses](tools/source-identification-hypotheses.json) remain separate from the incident catalog.

## Our findings

Our [25 December review](tools/2026-12-25-evidence-review.md) reconciles Microsoft’s ARTEX chart with the operator’s approximate total and checks the timing of a separate CyberStrikeAI case. In the travel investigation, two agency contacts accounted for 27 of the 111 reported rows.

Our [22 December comparison](tools/2026-12-22-evidence-review.md) found that Microsoft’s two CyberStrikeAI reports describe one ISP incident. Of the 30 entries in its 21 December technique mapping, 17 concern linked activity and 13 describe capabilities. Microsoft could not determine which actions went through the framework.

Our [21 December comparison](reports/2026/2026-12-21-daily-hunt/README.md) matched four Blackpoint file hashes to Microsoft’s earlier list. Two probe files were new to this catalog. We also checked HarfangLab’s five appendix entries against its article and kept them under a single publisher.

Our [18 December comparison](reports/2026/2026-12-18-daily-hunt/README.md#two-publications-about-the-deutz-updater) reconciled 19 file hashes with 14 filenames in Microsoft’s updater investigation. Four names cover multiple variants. Five file paths reported earlier by Field Effect share filenames with Microsoft’s list.

Our [13 December comparison](reports/2026/2026-12-13-daily-hunt/README.md#what-the-nemesiis-counts-measure) found likely overlap between two accounts of government-sector activity. In a second operation, [527 hosts were a subset of 532](reports/2026/2026-12-13-daily-hunt/README.md#why-532-and-527-describe-overlapping-groups). These counts describe affected systems. The reported size of the ARTEX node population remains unverified.

On 28 November, we independently verified two new pinned ARTEX and HexStrike AI asset fingerprints. [28 November hunt](reports/2026/2026-11-28-daily-hunt/README.md).

On 26 November, we independently verified seven pinned PentAGI and AutoCVE assets. [26 November hunt](reports/2026/2026-11-26-daily-hunt/README.md).

On 25 November, we independently computed five static software fingerprints. The same review adds 25 publisher-reported observations with separate roles and source locators. [25 November hunt](reports/2026/2026-11-25-daily-hunt/README.md).

On 24 November, we independently verified three upstream software assets. The same review adds 13 source-reported observations and 3 selected map IPs. [24 November hunt](reports/2026/2026-11-24-daily-hunt/README.md).

On 22 November, we independently verified 8 software artifact fingerprints. The same review adds 22 source-reported memberships and 11 historical IPs to the inventory. The 35 unresolved relationships and 25 private leads retain their previous status. [22 November hunt](reports/2026/2026-11-22-daily-hunt/README.md).

Earlier on 21 November: [21 November extended global hunt and exact ARTEX backdoor evidence](reports/2026/2026-11-21-daily-hunt/README.md) adds 559 memberships: 82 own artifact derivations and 477 external memberships, representing 500 new type/value pairs. We acquired the exact trojanized ARTEX binary and independently verified its native backdoor path. Nine npm archives and ten campaign scripts yield separate own findings; the map adds 62 role-qualified addresses across evidence classes. All 25 private Censys leads and 35 unresolved relationships remain separate. [Expanded sources and collection methods](docs/research-source-directory.md).

Earlier on 19 November: [19 November exact public beacon recovery and source hunt](reports/2026/2026-11-19-payload-hunt/README.md) adds 125 memberships: 19 own derivations and 106 external memberships. Two acquired CyberStrikeAI-lineage ELF files yield native-backed configuration, including one new configured IP at score 60; campaign attribution and current operation remain unknown. The map adds five addresses across separate evidence classes. All 25 private Censys leads and 35 canonical relationship questions remain unresolved.

Earlier on 19 November: [19 November deeper native, public-artifact and original-source hunt](reports/2026/2026-11-19-deeper-hunt/README.md) adds 181 memberships: four own observations and 177 external memberships. The map adds 117 addresses across historical context, software leads and shared services. All 25 private Censys leads and 35 canonical relationship questions remain unresolved. No new exact requested campaign-malware bytes or independently verified malicious C2 IP was obtained.

Earlier on 19 November: [19 November Censys cross-check and artifact identities](reports/2026/2026-11-19-censys-crosscheck/README.md) adds 24 memberships: ten own software/source observations and 14 external memberships, including seven new map IPs. No new independently verified malicious C2 IP was found. Of 100 private ARTEX title leads, 75 already have public-list support and 25 stay private without an admissible public bridge. The 35 unresolved relationships remain separate.

Earlier on 19 November: [19 November source and exact-artifact review](reports/2026/2026-11-19-daily-hunt/README.md) adds 228 memberships and 212 distinct values across separate evidence classes. It includes three role-qualified historical/exposure IPs and exact supporting-component/controller-reference analysis. The 184 published operator hashes and nine favicon hashes remain software references. Censys's public labels were documented earlier in November; this pass adds published query references and historical evidence. All 35 unresolved relationships remain separate.

Earlier on 16 November: [an exact publisher-displayed CyberStrikeAI support-script representation](research/analyst-derived/2026-11-16-cyberstrikeai-publisher-script/README.md) corroborates four existing values after matching all three publisher hashes. The [focused deeper pass](reports/2026/2026-11-16-deeper-artifact-hunt/README.md) adds 12 values through 15 external memberships, including three historical web attack-source IPs without ARTEX/CyberStrikeAI attribution. All 35 unresolved relationships remain separate. No new beacon/controller binary or independently verified malicious C2 IP was acquired.

Earlier on 16 November: [two new exact public artifacts](research/analyst-derived/2026-11-16-exact-public-artifacts/README.md), a NIK C2 implant and modified extension.js, yield 19 independently derived memberships: 13 new values and six corroborations. [16 November review](reports/2026/2026-11-16-daily-hunt/README.md) adds 40 distinct values overall, with zero new IP values; 35 unresolved questions remain separate. [Global Edition source references](research/software-fingerprints/2026-11-16-artex-global-source/README.md) and four pinned CyberStrikeAI/HexStrike strings are qualified software research. No new exact ARTEX/CyberStrikeAI campaign sample or independently verified malicious C2 IP was obtained.

Earlier on 15 November: [native Linux routes](research/analyst-derived/2026-11-15-linux-native-routes/README.md) and [Windows persistence corroborations](research/analyst-derived/2026-11-15-cyberstrikeai-windows-native/README.md): two new static URL prefixes, two existing-value corroborations and one separate experimental lineage rule. [Exact-artifact and identity review](reports/2026/2026-11-15-exact-artifact-review/README.md) resolves four hash identities; 35 questions remain separate. No new sample bytes or malicious C2 IPs were obtained.

Earlier on 15 November: [four CyberStrikeAI public-analysis URL observations](research/analyst-derived/2026-11-15-cyberstrikeai-provider-artifacts/README.md), selected from exact provider JSON with score 20. These are separate from local sample-byte/native findings; two additional provider crosshashes remain externally sourced. [Deeper review](reports/2026/2026-11-15-deeper-hunt/README.md): one of 40 unresolved identities supported, 39 remain separate.

Earlier on 15 November: [two historical CyberStrikeAI-lineage Linux payloads](research/analyst-derived/2026-11-15-historical-cyberstrikeai/historical-payload-analysis.md) yield seven independently derived values: four crosshashes, one configured endpoint and two URL paths. Exact native evidence is separate from campaign attribution.

Also on 15 November: [Windows CyberStrikeAI-lineage artifact evidence](research/analyst-derived/2026-11-15-cyberstrikeai-windows/cyberstrikeai-peak-review.md): three locally computed hashes for one sample and seven existing configuration observables corroborated in native code. No new IP or verified malicious-campaign IOC.

Also on 15 November: [a second complete VoidLink variant](research/analyst-derived/2026-11-15-voidlink/README.md), with native default-port evidence and exact hash identities.

Earlier on 13 November: [VoidLink sample defaults and native evidence](research/analyst-derived/2026-11-13-voidlink/README.md), separately scoped from the historical 342-record collection.

The original collection contains **342 derived or verified records**, including byte/native-backed configuration from an acquired CyberStrikeAI-lineage beacon and ten additional conditional host/protocol patterns. Later artifact supplements are linked separately above. These records include software/reference fingerprints; they are not all confirmed malicious IOCs, and no global novelty is claimed.

- [Our derived observations](research/analyst-derived/all-derived-observables.csv)
- [Acquired beacon analysis and evidence](research/analyst-derived/2026-11-10-cyberstrikeai-elf/README.md)
- [Detection rules](detections/README.md): 13 YARA candidates and one explicitly experimental Sigma rule

The sample's exact operator, named campaign, India targeting and current live C2 remain unknown. Static capability does not prove execution on a victim.

Additional independently verified India-campaign observations are in [our separate static analysis](india/additional-ai-campaigns/2026-11-10-independent-static-analysis/README.md) and [own-observation CSV](india/additional-ai-campaigns/analyst-derived.csv): **5 records**, with vendor-reported campaign context and our byte/method evidence kept distinct.

The [independent enrichment supplement](independent-enrichment/README.md) adds **16 separately scoped records** from public sandbox, certificate and historical scan artifacts: six derived facts, two TLS fingerprints, two unverified sibling domains and six shared-CDN contexts. It corroborates 80 check-in attempts to an existing configured IP; it does not add a verified India-specific C2. [Own observations CSV](independent-enrichment/observations.csv).

We also performed [two first-party endpoint observations](research/first-party/README.md): one root GET per existing seed, with DNS/TLS/HTTP evidence. HTTP 521 and 404 are point-in-time responses, not functioning-C2 proof. These measurements remain separate from provider data and the incident lists. [How our collection works](docs/our-enrichment-workflow.md) · [Hunt's public methods and supported private exports](docs/hunt-and-independent-methods.md).

[ARTEX reachability and fork qualifications](tools/artex-source-review.md) refine our static enrichment markers and a historical authentication realm; source presence is separate from observed traffic.

## Sourced IOCs

The [25 December report](reports/2026/2026-12-25-daily-hunt/README.md) adds 15 filenames from Lupovis and seven User-Agent strings from Reco. The 22 values are contextual. One observation may reflect authorized testing. The review adds no map addresses.

The [22 December report](reports/2026/2026-12-22-daily-hunt/README.md) adds **20 contextual host artifacts** from [Lupovis](https://www.lupovis.io/blog/ai-agent-lost-foothold-ransomware-cron). These names and paths require corroboration. No new addresses or confirmed command servers were added.

The [21 December review](reports/2026/2026-12-21-daily-hunt/README.md) adds **16 incident indicators** and **35 contextual artifacts** from five publishers. Seven addresses are new to the map and two gain additional evidence. That review brought the map to **12,080 unique IPs**. None of these additions establishes a new command server.

The [18 December review](reports/2026/2026-12-18-daily-hunt/README.md) adds **28 file hashes**, **11 historical traffic sources** confirmed by Apify and **53 contextual records**. The map then covered **12,073 unique IPs**. Apify cautions that traffic may have passed through proxies or compromised hosts. We identified no new command servers.

The [13 December review](reports/2026/2026-12-13-daily-hunt/README.md) adds four incident indicators and four contextual artifacts. One previously passive address now has victim-side incident evidence. Both reviewed addresses were already on the map.

On 21 November, the follow-up added 17 source records from the AWS Cairn investigation and two Symantec reports. The two AWS addresses have unspecified network roles. [Public-source follow-up](reports/2026/2026-11-21-followup/README.md).

The original main-record cohorts contain **18 ARTEX-associated** and **9 CyberStrikeAI-associated** records. Later case-qualified source additions are retained in the incident exports and dated reports. The CyberStrikeAI export also includes eight externally reported crosshash identities for four known samples. All three formerly algorithm-unverified CyberStrikeAI/script hashes now have explicit publisher digest bridges. The supporting PowerShell script and its crosshashes remain in supporting tools; the [current untyped-hash export](frameworks/CyberStrikeAI/unverified-file-hash-leads.csv) is empty; all nine historical source values remain in the dated source report and canonical catalog. The [15 November review](reports/2026/2026-11-15-peak-review/README.md) preserves the literal values and publisher roles while narrowing these classifications. Every record retains role, source, dates, confidence scope and verification status. Supporting tools, software fingerprints, passive sightings and unresolved claims remain separate.

- [ARTEX incident indicators](frameworks/ARTEX/README.md)
- [CyberStrikeAI incident indicators](frameworks/CyberStrikeAI/README.md)
- [Research appendices](research/README.md)
- The [compact research catalog](data/catalog.csv) tracks source records. The [master union](data/ALL-FOUND-master.csv) contains 24,524 distinct type/value pairs across evidence classes.

## India-related evidence

[OMPLocker](reports/2026/2026-12-31-daily-hunt/README.md) affected an Indian government technology supplier. [SOCRadar](https://socradar.io/research/omplocker-ai-agents-ransomware-indian-govtech-supplier/) assesses AI involvement with moderate confidence. The 26 file and host values belong to the wider investigation. We found no link to ARTEX or CyberStrikeAI.

[Delhi Police](https://delhipolice.gov.in/Images/newpressrelease/29927_13%2012%2026%20IFSO%20NBFC%20%20CYBER%20FRAUDSTERS.pdf) cites a CSIRT-Fin link between attacker infrastructure and CyberStrikeAI. The [25 December assessment](india/README.md) explains why the reported association cannot be extended to every case or payment.

[CERT-In’s 20 November advisory](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0062&pageid=PUBVLNOTES02) separates payment fraud from agentic intrusions across sectors. Our [22 December assessment](india/README.md) keeps campaign attribution limited to the cases the agency describes.

[Flare’s 17 December investigation](https://flare.io/learn/resources/blog/lola-ai-agent-storm-3358-artex-driven-bank-intrusions) describes attacks on lenders in India. The operator notes alone cannot verify payments or connect an individual address to an Indian victim. [Scope and timeline](india/README.md).

[CrowdStrike’s 10 December report](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) names Indian mining organizations among VAPOR PANDA’s targets. [TrendAI’s separate investigation](https://www.trendaisecurity.com/en-us/resources-insights/research/tracking-artex-targeting-japan) found records from an Indian gift-card provider. Neither finding identifies an individual India-specific endpoint. [Review and limitations](reports/2026/2026-12-13-daily-hunt/README.md#india-and-regional-reporting).

“Targeting India” refers to the victims or campaign target selection, regardless of infrastructure hosting country. The [dedicated C2 infrastructure view](india/C2-INFRASTRUCTURE.md) contains **18 source-reported C2 records**, with [delivery infrastructure](india/delivery-infrastructure-targeting-india.csv) and [backup configuration resources](india/c2-configuration-resources-targeting-india.csv) kept separate. Campaign-level targeting evidence is sufficient for these scoped associations; a named individual victim is not required for each endpoint.

CERT-In confirms CRAFTY FALCON targeting Indian BFSI organizations and names ARTEX/CyberStrikeAI among the tools, but keeps the detailed IOC set restricted. **No publicly verified exact ARTEX/CyberStrikeAI IOC specific to the Indian campaign was established in this collection.** We do not substitute Korea/FortiGate addresses or generic software sightings for that set.

- [India assessment and primary sources](india/README.md)
- [Nine multi-country context observables](india/campaign-scope-observables.csv): the operator's target prompts included India; this does not prove an Indian compromise
- [Eight India-focused behavioral hunt hypotheses](india/behavioral-hunts.csv): guidance, not static IOCs or validated production rules

The separate [India AI campaign supplement](india/additional-ai-campaigns/README.md) adds **171 externally sourced IOC records** from APT36 vibeware, Sheet Attack and Gopher Strike, plus **5 independently verified/derived observations**. These campaigns have primary-source India targeting evidence and vendor-assessed AI involvement; no ARTEX/CyberStrikeAI link is established. [Sourced IOCs](india/additional-ai-campaigns/sourced-iocs.csv), [our observations](india/additional-ai-campaigns/analyst-derived.csv), [report artifacts](india/additional-ai-campaigns/report-artifacts.csv), and [supporting context](india/additional-ai-campaigns/supporting-context.csv) remain separate.

## Sources & Credits

- **Incident research** includes Hunt.io, Cisco Talos, Microsoft, Google Threat Intelligence, and other original publishers cited in the records. [Hunt.io public investigation](https://hunt.io/blog/artex-south-korea-bank-infrastructure) · [Hunt.io review](reports/2026/2026-11-29-hunt-provider-review/README.md) · [Research source directory](docs/research-source-directory.md)
- **Public deployment evidence** includes Offensive Agency and SGITF, both using ONYPHE data, ThreatDefence’s public Shodan-based inventory, ScanMalware’s historical scans, and Censys public research. [Provider review](reports/2026/2026-11-25-provider-review/README.md) · [Public verification](reports/2026/2026-11-29-hunt-public-verification/README.md) · [Censys cross-check](reports/2026/2026-11-19-censys-crosscheck/README.md)
- **Map data** uses IPtoASN, IP Geolocation by DB-IP, and Natural Earth geometry via AshKyd. [Data and license credits](docs/enrichment-and-map.md#data-sources-and-location-checks) · [Map geometry credit](maps/assets/BOUNDARY-NOTE.md)

The [catalog](data/catalog.csv) links each record to its evidence source. Account-only exports and review notes stay private. [Attribution and reuse notice](NOTICE.md)

## Browse dated reports

### 2027-01-02

- [File evidence from six publishers](reports/2027/2027-01-02-daily-hunt/README.md) covering 57 case files and 29 supporting files.
- [Incident counts and attribution](tools/2027-01-02-evidence-review.md) in Asia and Europe.

### 2027-01-01

- [ARTEX and Hyflock](reports/2027/2027-01-01-daily-hunt/README.md) with 50 source records covering 48 new values and two previously recorded values.
- [Banking reports and framework attribution](tools/2027-01-01-evidence-review.md) in Europe and Asia.

### 2026-12-31

- [File and host evidence](reports/2026/2026-12-31-daily-hunt/README.md) from Group-IB and SOCRadar, including 128 new values and one additional source.
- [Parking.sg, payment incidents and the limits of historical observations](tools/2026-12-31-evidence-review.md)

### 2026-12-30

- [PentestCode campaign file and host evidence](reports/2026/2026-12-30-daily-hunt/README.md)
- [360 original report, CyberStrikeAI file comparison and international incident updates](tools/2026-12-30-evidence-review.md)

### 2026-12-29

- [Eleven file hashes](reports/2026/2026-12-29-daily-hunt/README.md) from CyberStrikeAI, ToShell and Numa reporting.
- [China payment reports, Elastic, Korea and other case updates](tools/2026-12-29-evidence-review.md) with source and attribution limits.

### 2026-12-28

- [Renzon Cruz’s CyberStrikeAI investigation](reports/2026/2026-12-28-cyberstrikeai/README.md) adds ten installation file hashes and seven file hashes attributed to agent activity.
- [Group-IB’s CyberSuperMan investigation](reports/2026/2026-12-28-group-ib/README.md) adds four SHA-256 values for prepared archives.
- [ESET’s April NGate file hashes](reports/2026/2026-12-28-eset-ngate/README.md) adds three SHA-256 and three MD5 values from a single publisher update.
- [Victim updates, campaign counts and attribution limits](tools/2026-12-28-evidence-review.md) updates four tool entries and explains 15 investigations and surveys on the map.

### 2026-12-26
- [Chinese-language incident follow-up and publisher attribution](tools/2026-12-26-chinese-language-followup.md) updates six registry entries. No new indicators were admitted.

### 2026-12-25
- [Chinese-language coverage and the DesRedTeam hospital investigation](reports/2026/2026-12-25-chinese-language-review/README.md) adds 19 source-attributed records.

- [ARTEX travel artifacts, SaaS telemetry and CyberStrikeAI case timelines](reports/2026/2026-12-25-daily-hunt/README.md) adds 22 contextual records.

### 2026-12-22

- [ARTEX workspace evidence and CyberStrikeAI incident attribution](reports/2026/2026-12-22-daily-hunt/README.md) adds 20 contextual records and explains the limits of the reported ransomware attempt.

### 2026-12-21

- [Hex, HarfangLab, the DEUTZ updater and AWS application evidence](reports/2026/2026-12-21-daily-hunt/README.md) adds 51 records and 36 new distinct values.

### 2026-12-18

- [Apify, the DEUTZ updater, CyberStrikeAI and corrections to earlier reporting](reports/2026/2026-12-18-daily-hunt/README.md) adds 92 source records and 85 new distinct values.

### 2026-12-13

- [ARTEX incident evidence and framework review](reports/2026/2026-12-13-daily-hunt/README.md) adds eight records covering six new values and reviews 70 project identities.

### 2026-12-11

- [Global threat research](reports/2026/2026-12-11-daily-hunt/README.md) adds 258 scoped records and indexes ten more projects.
- [RedAmon and NemesIIS follow-up](reports/2026/2026-12-11-redamon-followup/README.md) adds 8 records and updates framework and incident context.
- [NemesIIS endpoint evidence review](reports/2026/2026-12-11-nemesiis-endpoint-review/README.md) adds a dated staging endpoint and documents the limits of public ARTEX attribution.
- [Public-source corroboration](reports/2026/2026-12-11-public-corroboration/README.md) adds 332 dated deployment and incident-evidence records.

### 2026-12-08

- [Global threat research](reports/2026/2026-12-08-daily-hunt/README.md) adds 24 source-linked records and reviews two upstream releases.
- [Exact service follow-up](reports/2026/2026-12-08-exact-service-followup/README.md) adds 19 dated historical deployment observations.
- [Public source recheck](reports/2026/2026-12-08-public-source-recheck/README.md) adds 95 dated historical deployment observations.
- [Publisher and archive supplement](reports/2026/2026-12-08-publisher-archive-supplement/README.md) adds 248 dated historical deployment observations.
- [Deep source review](reports/2026/2026-12-08-deep-source-review/README.md) adds 45 records across historical deployments and incident reporting, and updates the PentAGI release reference.

### 2026-12-07

- [Archive and provider review](reports/2026/2026-12-07-archive-and-provider-review/README.md) adds 2 dated historical deployment observations.

### 2026-12-06

- [Global threat research](reports/2026/2026-12-06-daily-hunt/README.md) adds 127 source-linked records.
- [Dated deployment follow-up](reports/2026/2026-12-06-dated-deployment-followup/README.md) adds 11 passive observations.
- [Public service evidence follow-up](reports/2026/2026-12-06-public-service-evidence-followup/README.md) adds 72 dated passive observations.
- [Historical service recheck](reports/2026/2026-12-06-historical-service-recheck/README.md) adds 55 dated passive observations.
- [Dated public-profile follow-up](reports/2026/2026-12-06-dated-public-profile-followup/README.md) adds 63 passive observations.
- [Original service verification](reports/2026/2026-12-06-original-service-verification/README.md) adds 70 dated passive observations.
- [Public archive review](reports/2026/2026-12-06-public-archive-review/README.md) adds 43 dated passive observations.
- [Historical service records](reports/2026/2026-12-06-service-record-backfill/README.md) adds 43 dated passive observations.
- [Dated service source review](reports/2026/2026-12-06-dated-service-source-review/README.md) adds 87 dated passive observations.
- [Archive pagination review](reports/2026/2026-12-06-archive-pagination-review/README.md) adds 18 dated passive observations and one campaign-linked console.
- [Console archive evidence review](reports/2026/2026-12-06-console-archive-evidence-review/README.md) adds 9 dated passive deployment observations.
- [Later source and archive review](reports/2026/2026-12-06-phase-2-evidence-review/README.md) adds 23 records across passive deployment evidence and reported campaign observations.
- [Named console history review](reports/2026/2026-12-06-named-console-history-review/README.md) adds one dated ARTEX deployment observation.
- [Independent service source review](reports/2026/2026-12-06-independent-service-source-review/README.md) adds eight dated ARTEX deployment observations and one dated CyberStrikeAI deployment observation.
- [Archive and tag table review](reports/2026/2026-12-06-archive-and-tag-table-review/README.md) adds 3 dated ARTEX deployment observations.
- [Original service history review](reports/2026/2026-12-06-original-service-history-review/README.md) adds 12 dated historical deployment observations.
- [Archived frontend evidence review](reports/2026/2026-12-06-archived-frontend-evidence-review/README.md) adds 5 dated historical deployment observations.
- [Archive variant follow-up](reports/2026/2026-12-06-archive-variant-followup/README.md) adds 5 dated historical deployment observations.

### 2026-12-04

- [Global threat research](reports/2026/2026-12-04-daily-hunt/README.md) adds 25 source-linked records.
- [Dated endpoint follow-up](reports/2026/2026-12-04-dated-endpoint-followup/README.md) adds 3 source-linked observations.

### 2026-12-03

- [Global threat research](reports/2026/2026-12-03-daily-hunt/README.md) adds 51 source-linked records.

### 2026-12-02

- [Global threat research](reports/2026/2026-12-02-daily-hunt/README.md) adds 187 source-linked records.

### 2026-11-30

- [Dated public hostname observations](reports/2026/2026-11-30-dated-hostname-observations/README.md) records two archived service identities at a previously mapped address.
- [Global public-source review](reports/2026/2026-11-30-daily-hunt/README.md) adds 119 source-linked observations and references.

### 2026-11-29

- [Dated public service records](reports/2026/2026-11-29-dated-service-archives/README.md) adds 29 historical passive deployments.
- [Global public-source review](reports/2026/2026-11-29-daily-hunt/README.md) adds 136 source-linked records across campaign context and passive deployment.
- [Public verification of remaining services](reports/2026/2026-11-29-hunt-public-verification/README.md) adds 163 historical passive software observations.
- [Public verification of service observations](reports/2026/2026-11-29-hunt-event-comparison/README.md) adds 46 dated console observations from the public ThreatDefence inventory.
- [Hunt.io service history and public research review](reports/2026/2026-11-29-hunt-provider-review/README.md) adds ARTEX evidence alongside separate TencShell, Hermes/Hades and PaperCut observations.

### 2026-11-28

- [Submitted address source review](reports/2026/2026-11-28-source-followup/README.md) adds three ARTEX-related addresses with passive evidence and source attribution.
- [Primary incident, provider and artifact review](reports/2026/2026-11-28-daily-hunt/README.md) adds Previdian and DIVD incident observations, GIL case artifacts, and two independent software fingerprints. The tool registry records the CyberStrikeAI open-source withdrawal.

### 2026-11-26

- [Public-source, deployment and artifact hunt](reports/2026/2026-11-26-daily-hunt/README.md) adds ARTEX case evidence, historical C2 in a separate agent-assisted case, exposure leads, and seven independent software fingerprints.

### 2026-11-25

- [Provider deployment review](reports/2026/2026-11-25-provider-review/README.md) adds source-qualified passive observations from Offensive Agency and publicly cited CyberStrikeAI console matches. Data attribution is Offensive Agency and ONYPHE under CC BY 4.0.

- [Public-source and artifact hunt](reports/2026/2026-11-25-daily-hunt/README.md) adds ARTEX-linked model artifacts, separate historical CyberStrikeAI co-hosting observations, and five independent software fingerprints.

### 2026-11-24

- [ZQAgent follow-up and first-party sensor selection](reports/2026/2026-11-24-followup/README.md) adds six original-report records and one selected historical IP.
- [Public-source and artifact hunt](reports/2026/2026-11-24-daily-hunt/README.md) adds 16 records, with Wiz incident roles and three independent asset identities.

### 2026-11-22

- [Submitted evidence reconciliation](reports/2026/2026-11-22-grok-review/README.md) adds 35 records, independently verifies eight software fingerprints, and corrects one master attribution. The selected IP count is unchanged.
- [Global source and public artifact hunt](reports/2026/2026-11-22-daily-hunt/README.md) adds 30 records and 11 historical map addresses, with 8 independently verified software fingerprints.

### 2026-11-21

- [External review reconciliation](reports/2026/2026-11-21-peer-review/README.md) adds 19 source records, including three Sapper software identifiers, and dates two existing map entries.
- [Public-source follow-up](reports/2026/2026-11-21-followup/README.md) adds 17 source records and 6 IPs to the inventory.
- [Extended global hunt and exact ARTEX backdoor evidence](reports/2026/2026-11-21-daily-hunt/README.md): 559 memberships, 82 own derivations, 62 new map addresses and 14 newly indexed tools; unresolved findings remain separate.
- [Research sources and collection methods](docs/research-source-directory.md).

### 2026-11-19

- [Exact public beacon recovery and source hunt](reports/2026/2026-11-19-payload-hunt/README.md): two acquired CyberStrikeAI-lineage samples, 19 own derivations, 106 external memberships and five new map addresses; unresolved findings remain separate.
- [Deeper native and original-source hunt](reports/2026/2026-11-19-deeper-hunt/README.md): 181 memberships, four own observations and 117 new map addresses across separate evidence classes; unresolved findings remain separate.
- [Censys cross-check and software artifact identities](reports/2026/2026-11-19-censys-crosscheck/README.md): 24 memberships, 15 new values, seven new map IPs and ten own software/source observations; uncertain leads stay separate.
- [Public labels, new primary reporting and exact artifacts](reports/2026/2026-11-19-daily-hunt/README.md): 228 memberships, 212 new values and three role-qualified IPs; software fingerprints and 35 unresolved relationships remain separate.

### 2026-11-16

- [Deeper artifact and source review](reports/2026/2026-11-16-deeper-artifact-hunt/README.md): four own existing-value corroborations, 15 external memberships, 12 new values and three historical attack-source IPs; all 35 unresolved findings remain separate.
- [Source aggregation and new artifact analysis](reports/2026/2026-11-16-daily-hunt/README.md): 50 memberships, 40 new values, 10 corroborations and two newly acquired exact artifacts; no new IP value. Evidence classes and 35 unresolved questions remain separate.
- [ARTEX Global Edition source review](research/software-fingerprints/2026-11-16-artex-global-source/README.md) and [CTI Academy context](reports/2026/2026-11-16-daily-hunt/cti-academy-review.md).
- [Tool registry](tools/README.md): LuaN1aoAgent added, 43 identities total.

### 2026-11-15

- [Exact artifacts and publisher identities](reports/2026/2026-11-15-exact-artifact-review/README.md): four of 39 identities supported, 35 role/relationship questions remain separate; four own native observations and one detector hypothesis, eight external crosshashes, 32 aggregation memberships and one external ARTEX software fingerprint.

- [Deeper source and public-artifact hunt](reports/2026/2026-11-15-deeper-hunt/README.md): all 40 unresolved findings revisited; one digest identity resolved, 39 remain separate. Four own public-analysis static URL observations and 74 external source memberships, including historical NIK C2/VOLTA/UAT-10147 and JPCERT context.

- [Evidence resolution and new artifact findings](reports/2026/2026-11-15-evidence-resolution/README.md): all 73 findings revisited; 33 narrow evidence claims supported, 40 source/relationship questions unresolved as of that pass. That pass retained seven experimental operational detection hypotheses.
- [Expanded public-source review](reports/2026/2026-11-15-expanded-source-review/README.md): 31 Talos campaign-associated indicators, 293 historical software/context endpoints and seven prototype identities, with sources, dates and scoped confidence.
- [Original-source verification and unresolved findings](reports/2026/2026-11-15-source-review/README.md): historical snapshot covering 12,299 canonical records and 3,740 master-only values; its 73-row unresolved list is preserved as of that pass.
- [PEAK artifact hunt and reliability review](reports/2026/2026-11-15-peak-review/README.md): ten own static observations and three external provider identities, four new hash values, plus role/algorithm qualifications.
- [Daily source and independent artifact review](reports/2026/2026-11-15-daily-review/README.md): 2,681 evidence records, 591 new type/value entries; Talos deployment leads and FBI corroborations remain separate from campaign indicators.
- [New VoidLink variant evidence](research/analyst-derived/2026-11-15-voidlink/README.md): three hash identities for one artifact and known-IP/8080 corroboration.
- [Tool index](tools/README.md): nine additions across the day and five earlier release updates, 42 identities total.

### 2026-11-13

- [Expanded horizon: framework abuse and AI-related malware](reports/2026/2026-11-13-expanded-horizon/README.md): 145 reviewed records across distinct evidence classes; [eight-group malware index](research/ai-related-malware/README.md).

- [Global source review](reports/2026/2026-11-13-global-review/README.md): 86 source records, 81 values new to the master, seven new overview IPs; evidence classes remain separate.
- [Tool index](tools/README.md): ten new identities, 33 total, plus a qualified release update.

### 2026-11-12

- [Global aggregation and independent collection](reports/2026/2026-11-12-global-aggregation/README.md): 47 historical source additions, including 12 IPs; independent collection development runs alongside aggregation.
- [Tool index expansion](tools/README.md): 15 newly indexed candidates, 23 unified identities, and two independent source identification hypotheses.
- [How we collect our own indicators](docs/original-ioc-collection.md).

### 2026-11-11

- [Global AI tooling and campaign research](reports/2026/2026-11-11-global-ai-tooling/README.md): 44 additions, including nine own source fingerprints and ten new IPs; sourced IOCs, service leads and context remain separate.

- [Our analysis — public artifacts and certificate relationships](independent-enrichment/README.md).
- [Our measurements — bounded DNS, TLS and HTTP seed observations](research/first-party/README.md).
- [Fresh India-targeting source review](india/2026-11-11-source-review.md).

### 2026-11-10

- [Our analysis — India campaign sample identity and static behavior](india/additional-ai-campaigns/2026-11-10-independent-static-analysis/README.md).

### 2026-11-09

- [Datadog — ARTEX activity in AWS](reports/2026/2026-11-09-datadog/README.md) — 20 report-associated observables.

### 2026-11-06

- [Microsoft — Storm-3358](reports/2026/2026-11-06-artex-storm-3358/README.md) — 7 report-associated observables.

### 2026-11-05

- [Check Point — operator-side artifacts](reports/2026/2026-11-05-deep-checkpoint/README.md) — 3 report-associated observables.
- [Microsoft — exposed secrets](reports/2026/2026-11-05-artex-exposed-secrets/README.md) — 4 report-associated observables.

### 2026-11-04

- [BadByte — trojanized ARTEX distribution](reports/2026/2026-11-04-artex-trojanized-distribution/README.md) — 12 report-associated observables.
- [Hunt.io — ARTEX infrastructure](reports/2026/2026-11-04-deep-huntio/README.md) — 39 report-associated observables.
- [S-RM — incident-response cases](reports/2026/2026-11-04-deep-srm/README.md) — 3 report-associated observables.
- [Huntback — ARTEX fork research](reports/2026/2026-11-04-huntback/README.md) — 1 report-associated observable.

### 2026-11-02

- [Kaspersky — CyberStrikeAI beacons](reports/2026/2026-11-02-cyberstrikeai-beacon-campaign/README.md) — 24 report-associated observables.

### 2026-10-31

- [Google Threat Intelligence Group — agentic frameworks](reports/2026/2026-10-31-google/README.md) — 1 report-associated observable.

### 2026-10-30

- [Unit42 — ARTEX-derived activity](reports/2026/2026-10-30-unit42-artex-derived-activity/README.md) — 12 report-associated observables.

### 2026-10-29

- [CrowdStrike — VAPOR PANDA](reports/2026/2026-10-29-vapor-panda-artex/README.md) — 11 report-associated observables.

### 2026-10-22

- [Wiz — Storm-0940](reports/2026/2026-10-22-wiz/README.md) — 2 report-associated observables.

### 2026-10-21

- [Microsoft — Storm-0940 and ConnectWise](reports/2026/2026-10-21-storm-0940-connectwise/README.md) — 6 report-associated observables.
- [Zscaler — multi-country operator workspaces](reports/2026/2026-10-21-artex-multi-country-workspaces/README.md) — 9 report-associated observables.

### 2026-10-15

- [AhnLab — ARTEX infrastructure](reports/2026/2026-10-15-deep-ahnlab4/README.md) — 9 report-associated observables.

### 2026-10-07

- [CrowdStrike — Korean financial sector](reports/2026/2026-10-07-artex-korean-finance/README.md) — 12 report-associated observables.

### 2026-10-03

- [PLURA — ARTEX research](reports/2026/2026-10-03-deep-plura/README.md) — 5 report-associated observables.

### 2026-03-05

- [Bitdefender — APT36 vibeware targeting India](india/additional-ai-campaigns/2026-03-05-apt36-vibeware/README.md).

### 2026-03-02

- [Team Cymru — CyberStrikeAI infrastructure](reports/2026/2026-03-02-cyberstrikeai-fortigate-context/README.md) — 1 report-associated observable.

### 2026-02-20

- [AWS — FortiGate campaign context](reports/2026/2026-02-20-aws-fortigate-campaign-context/README.md) — 2 report-associated observables.


### 2026-01-27

- [Zscaler — Sheet Attack targeting Indian government](india/additional-ai-campaigns/2026-01-27-sheet-attack/README.md).

### 2026-01-26

- [Zscaler — Gopher Strike targeting Indian government](india/additional-ai-campaigns/2026-01-26-gopher-strike/README.md).
