# Incident review · 1 January 2027

[File evidence](../reports/2027/2027-01-01-daily-hunt/README.md) · [Previous review](2026-12-31-evidence-review.md) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

## When a report names a framework

**Singapore.** The [27 December police and Cyber Security Agency advisory](https://www.police.gov.sg/media-hub/news/2026/12/20261227_joint_advisory_by_the_singapore_police_force_spf_and_the_cyber_security_agency_of_singapore_csa_on_investigations_into_the_cyberattacks_in_singapore_including_the_use_of_agentic_offensive_frameworks_such_as_artex) lists ARTEX, CyberStrikeAI and Cairn as examples under *Agentic Offensive Frameworks used in Cyberattacks*. Its investigation findings single out ARTEX. The [CNA explanation](https://www.channelnewsasia.com/singapore/agentic-offensive-frameworks-ai-hack-cyberattack-6740691) groups the three together. We found no case-specific evidence in the advisory to assign the incidents to the other two frameworks.

**CyberStrikeAI.** [Microsoft, 23 December](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/), in the section estimating model inference costs, counted **25 distinct hostnames** across financial institutions. It estimated **US$30** for model inference over five days. Neither the number of distinct institutions nor the number of breaches follows from those hostnames. The [29 December headline](https://pinnews.com.tw/archives/183126) uses institutions as its unit. We retained Microsoft's original unit.

**Hyflock.** [Ransom-ISAC, 30 December](https://ransom-isac.org/blog/hyflock-behind-the-mask/#4-2-signs-of-an-ai-operator) identifies the project platform. The researchers did not have prompts, model details or a decision log to establish autonomy. We kept the six supporting components separate in the [dated evidence](../reports/2027/2027-01-01-daily-hunt/README.md).

## Banking reports use different units

| Source and date | What was counted | What remains unknown |
| --- | --- | --- |
| [SOCRadar, 29 December](https://socradar.io/blog/2026-cyberattacks-on-banks/), opening and *How We Counted* | 232 reported incidents affecting banks and credit unions across 52 countries from 30 October to 28 December. A supplier event could contribute one count per named institution. | The authors could not establish how many involved AI. The total cannot serve as a count of independent intrusions. |
| [Hong Kong Monetary Authority, 30 December](https://www.hkma.gov.hk/eng/news-and-media/insight/2026/12/20261230/), paragraph 4 | Around a dozen notifications since the mid-December review began. Roughly 80% concerned attacks that targeted bank systems first. | A notification alone identifies neither a compromised bank nor the use of a specific agent. |
| [Dutch NCSC, 29 December](https://www.ncsc.nl/nieuws/in-het-nieuws-verstoring-digitale-diensten-nederlandse-banken) and [30 December](https://www.ncsc.nl/nieuws/cyberdreiging-voor-nederlandse-financiele-sector) | Banks experienced service interruptions from 28 December. Separately, the NCSC described mostly exploratory activity in the sector and named ARTEX as an example. | [De Nederlandsche Bank, 31 December, 16:00 update](https://www.dnb.nl/algemeen-nieuws/nieuws-2026/dnb-werkt-nauw-samen-met-betrokken-partijen-bij-cyberincidenten/) had established no common cause. The reports do not tie each interruption to ARTEX. |

The Hong Kong authority separately describes two cases where monitoring detected unauthorized transactions, with reversal or recovery action taken, and one loss after a corporate customer’s own system was breached. Starting recovery does not establish full repayment.

## Original-language checks

**China.** [Zhejiang’s 30 December republication](https://www.zjwx.gov.cn/wlaq/art/2026/art_6a8702f9fea04bcc8ff9d1cbdfb675a2.html) attributes its warning to the Ministry of Public Security’s Criminal Investigation Bureau. The first two paragraphs describe multiple institutions, fraudulent payment instructions and enterprise software. They give no total. We could not use this text to independently confirm [Yicai’s count](https://www.yicai.com/news/103509435.html) or assign the cases to a particular agent. The warning is another publication of material considered in the [29 December review](2026-12-29-evidence-review.md).

**Taiwan.** The [Ministry of Digital Affairs, 29 December, updated 30 December](https://moda.gov.tw/press/press-releases/21940), paragraphs 3–6, says registration records for **458,986 households** may have been read or downloaded through MyData. That is a count of households potentially affected. The ministry assessed AI involvement without identifying a specific framework. The [Executive Yuan, 31 December](https://www.ey.gov.tw/Page/9277F759E41CCD91/58a12669-14a5-4ff4-afac-9edda9b431d8), second follow-up requirement, directed individual notification. It did not say that notification was complete.
