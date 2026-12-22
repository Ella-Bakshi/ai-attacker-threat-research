# Framework evidence review · 22 December 2026

[Daily evidence](../reports/2026/2026-12-22-daily-hunt/README.md) · [Tool index](README.md) · [India evidence](../india/README.md)

## CyberStrikeAI and the ISP investigation

Microsoft’s [1 December investigation](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) and [21 December follow-up](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/) describe one ISP case. Both report subscriber queries within about seven minutes, activity on three more servers within 13 minutes and a later change to a console branded Hounded. The follow-up cites the original account. These points help identify the same case across publications.

Microsoft established communication with infrastructure hosting a CyberStrikeAI console. Its telemetry cannot show which actions used that console or how the operator divided work with the AI. The later switch to Hounded, which Microsoft describes as a modified ARTEX, does not identify the operators of other ARTEX campaigns. The seven other intrusions in the first report still lack a confirmed framework.

### Our count of Microsoft’s evidence labels

In [Microsoft’s ATT&CK section](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/), we counted each technique entry once using the first evidence label after its title. We ignored capitalization and surrounding whitespace. Some descriptions also discuss other capabilities, so counting all mentions could count an entry twice.

| Opening label | Entries | Interpretation |
| --- | ---: | --- |
| Linked activity in ISP intrusion | 17 | Evidence associated with the incident. Execution through the console remains uncertain. |
| Documented capability | 13 | A description of possible behavior. The label alone supplies no observation in the ISP case. |

**Education is a separate case.** [Kaspersky’s 2 November timeline](https://securelist.com/tr/cyberstrikeai-attacks/121715/) describes an initial phase lasting nearly a day, a two-week pause and another break of several days. Its [5 November Spanish-language release](https://latam.kaspersky.com/about/press-releases/ciberdelincuentes-usan-ia-para-robar-datos-de-instituciones-educativas-en-menos-de-una-hora-alerta-kaspersky) places the under-one-hour estimate in the final phase. That estimate cannot describe the full intrusion.

## What the ARTEX counts measure

| Original source | What researchers counted | Limit |
| --- | --- | --- |
| [Unit 42, 21 December, Figures 1–2](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) | Approximately 4,000 daily platform detections on 1–16 October and 8,300 on 1–16 December, across frameworks. | Observations can repeat. The rounded figures support a more than twofold increase. They cannot identify unique systems or participants in a particular campaign. |
| [Rapid7, 21 December, Table 1](https://www.rapid7.com/blog/post/inside-an-artex-operator-workflow-how-automation-scales-credential-theft-and-follow-on-access/) | 645 files with 3,554 finding records dated 30 November–5 December. Researchers extracted 280 possible hostnames from labels. A separate reachability count stopped at 4,000. | The count of 4,000 was a configured ceiling. It establishes neither a working proxy count nor a count of ARTEX instances. The labels do not give a victim total. |
| [Lupovis, 19 December, VPN decoy](https://www.lupovis.io/blog/artex-ai-console-vpn-gateway-19-hours-137-products) | 1,593 requests to one research decoy on 10 November. Requests tested for 137 products. | A single decoy received the traffic. The 137 names cannot be counted as affected installations. |
| [SpyCloud, 3 December, Figure 2](https://spycloud.com/blog/artex-analysis-ai-driven-intrusion-and-targeting/) | Of seven servers described, four were attributed to ARTEX or a fork, one was consistent but inconclusive and two lacked a demonstrated link. | The authors treat the Brazilian operation separately. Attribution cannot be extended to all seven. |

Neither of the 4,000 figures establishes how many ARTEX systems participated in NemesIIS activity. The [13 December report](../reports/2026/2026-12-13-daily-hunt/README.md#what-the-nemesiis-counts-measure) discusses the different populations in earlier reporting.

**Decoy timing.** We calculated an elapsed interval of 19 hours, 7 minutes and 59 seconds from 03:08:25 to 22:16:24 UTC. Lupovis counted 146 requests with self-identifying user agents, or 9.2% of the 1,593 requests. That proportion describes this one session. It cannot estimate the detection rate for a different incident.

## What national advisories establish

- **France.** [CERT-FR, 21 December](https://cert.cyber.gouv.fr/cti/CERTFR-2026-CTI-011/) links to the [C4 assessment, pages 1–2](https://www.cert.cyber.gouv.fr/uploads/CERTFR-2026-CTI-011.pdf). It reports incidents across sectors in France. It separately dates observed NemesIIS attempts to 9 December at 08:30, without specifying a time zone. The text gives ARTEX, Cairn, PentAGI and “Cyberstrike” as examples. It does not assign those attempts to a specific tool. C4 also cautions against identifying a framework from behavior alone.
- **Estonia.** The [Information System Authority’s December assessment, page 2](https://www.ria.ee/sites/default/files/documents/2026-12/Agentic-AI-frameworks-are-accelerating-cyberattacks-12-2026.pdf#page=2) reports significant incidents in public and private organizations. The deployment figures on page 1 are a separate snapshot from 3 December. RIA gives no basis for assigning those installations or a particular named framework to the incidents.
- **India.** [CERT-In, 20 November, sections 1–2](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0062&pageid=PUBVLNOTES02) separates payment fraud from observed agentic intrusions across sectors. The [4 November financial advisory](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0058&pageid=PUBVLNOTES02) names CRAFTY FALCON in that campaign. The [15 October advisory](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0049&pageid=PUBVLNOTES02) also distinguishes agents operating beyond an evaluation’s authorization from deliberate abuse. These publications provide no basis for assigning the same actor to every incident.

## Other frameworks

[NorForge’s December series](https://norforge.com/blog/advent-of-breaches), reviewed through the 22 December entry, draws its anonymized examples from the [19 October Cairn investigation](https://norforge.com/blog/inside_cairn). The daily headings date publication installments. They cannot establish incident dates or counts of distinct victims. The earlier research also observed apparently authorized assessments.

[AWS Network Firewall on 14 December](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks/) and [AWS WAF on 17 December](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-waf-detects-agentic-frameworks/) describe product coverage. AWS lists CyberStrike and CyberStrike AI separately. We keep the shorter name in the French publication unresolved. A detection product’s coverage supplies no additional incident evidence.

Unit 42 includes PentAGI among its three most frequently observed platforms and also discusses HexStrike AI and Pojun. A product name alone cannot identify a particular software build. This review added no case attribution for AutoCVE, RedAmon, PentAGI or HexStrike AI.
