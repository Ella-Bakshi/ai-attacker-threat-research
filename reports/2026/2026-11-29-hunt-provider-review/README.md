# 29 November 2026 · Hunt.io service history and public research review

Hunt.io’s authenticated archive returned dated port records for four of seven submitted endpoints. The records lack enough public corroboration for admission. Separate review of Hunt.io’s original published research adds 14 records, 13 distinct type/value pairs and four mapped IPs.

## ARTEX

Hunt.io’s 4 November investigation identifies historical ARTEX login interfaces at `38[.]244[.]50[.]120:443` and `38[.]244[.]50[.]120:8090`. They are passive deployment observations. The report’s port 443 certificate supports that endpoint specifically. The report also corroborates the historical rotating proxy at `154[.]201[.]79[.]246:443`, and documents `artex_probe_11876.txt` as an artifact filename. The proxy already has another source in the repository. Exact per-service observation times remain unknown for these additions. [Hunt.io ARTEX investigation](https://hunt.io/blog/artex-south-korea-bank-infrastructure)

## Separate AI-assisted TencShell case

Hunt.io’s 14 July report documents operator sessions involving Claude Code and DeepSeek. Its IOC tables identify four malware-delivery endpoints and two different SHA-256 sample values. The same SHA-256 was reported at three of the four endpoints and is counted once. The article gives 8–12 June as a session window. Individual endpoint observation times are unknown. ARTEX and CyberStrikeAI attribution is unestablished. [Hunt.io TencShell investigation](https://hunt.io/blog/chinese-operators-claude-deepseek-government-intrusion)

## Hermes/Hades and PaperCut

The Hermes/Hades report identifies two configured Hades sample callbacks and a staging endpoint captured on 10 July. The PaperCut report supplies a reverse-bridge observation on 1 September. Both dated observations apply to the specific service described. These records add new evidence to addresses already in the map. [Hermes/Hades report](https://hunt.io/blog/thailand-ministry-finance-targeted-with-hermes-ai-agent) · [PaperCut report](https://hunt.io/blog/papercut-attacker-ai-toolkit-exploit-code-second-rce)

## Public reporting and review limits

The 25 November Hunt.io report documents AI coding-client artifacts from one collection. The published evidence leaves AI involvement in specific intrusions unestablished, so its incident indicators stay outside this review. The SecFlow and Hermes cases were checked against existing source memberships. [25 November investigation](https://hunt.io/blog/open-directory-us-hospital-manufacturer-law-firms) · [Hunt.io research index](https://hunt.io/blog)

[Records (CSV)](records.csv) · [Records (JSON)](records.json) · [Passive leads](deployment-leads.csv) · [Campaign context](campaign-context.csv) · [Published incident indicators](sourced-iocs.csv) · [Filename observations](report-artifact-observables.csv) · [Configured endpoints](report-host-network-artifacts.csv)
