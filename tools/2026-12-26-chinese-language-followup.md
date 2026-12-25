# Chinese-language incident follow-up

26 December 2026 · [Registry](tool-registry.json) · [Previous review](2026-12-25-chinese-language-review.md) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

We reviewed Chinese-language reporting for the 32 labels in the [25 December Censys overview](https://aof.censys.com/#overview). Four registry entries now have additional source notes. Two existing map entries carry a clarification about the same payment investigation. **No new indicators or IPs met the publication threshold.** The map retains the original observation dates and evidence scores.

## What the investigations establish

### Strix and Cairn in the payment investigation

[Chinese coverage by iThome on 3 December](https://www.ithome.com.tw/news/180991) describes the investigation [SOCRadar published on 30 November](https://socradar.io/research/ai-agents-compromised-payment-processors-737793-cards/). The two accounts trace back to one set of evidence.

| Question | Evidence | Confidence and limit |
| --- | --- | --- |
| What did Strix do? | SOCRadar found 28 assessments covering 26 affiliate and payment providers between 17 and 25 November 2026. | High for the logged assessment count. The logs do not establish 26 breaches. |
| Which framework handled the bulk card theft? | The researchers attributed the extraction and transfer to Cairn using evidence from worker environments. | SOCRadar rates this attribution **medium**. The investigators lacked Cairn controller logs. |
| What dates apply to the mapped addresses? | The dates describe the assessment campaign. SOCRadar’s page metadata records an edit on 17 December. | Neither the campaign window nor the edit dates an individual service observation. |

The [6 December collection](../reports/2026/2026-12-06-daily-hunt/README.md) already includes 19 records from this source. The map links the case note to the two existing address records by their source citation and record IDs. Other evidence about those addresses retains its own scope.

### ARTEX and the 91APP investigation

91APP’s [22 October statement](https://91app.com/91app-202610-security-incident/) and [29 October follow-up](https://91app.com/blog/91app-202610-security-incident-2/) document the same intrusion into an order database. In the second statement, the paragraph under 第二個承諾 identifies ARTEX and places containment on **14 October 2026**. Confidence is high in the company’s reported attribution and containment date. The affected population is an exposure estimate. It cannot establish how many individual records left the system.

[Taiwan’s Administration for Cyber Security, 11 November](https://moda.gov.tw/ACS/press/news/press/21422), describes ARTEX among several incidents in its preliminary findings. Its aggregate counts span multiple cases. We did not assign them to 91APP or to a single framework.

### South Korean financial firms

[TWCERT/CC’s 29 October bulletin](https://www.twcert.org.tw/newepaper/cp-146-11353-8cca9-3.html) separates [CrowdStrike’s ARTEX investigation](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/) from the wider sector count. The bulletin mentions both 14 and 16 October. The [Financial Services Commission’s original release](https://www.fsc.go.kr/no010101/87927) is dated **14 October**. It confirms incidents at 16 firms and says investigators were still examining whether the same actor was responsible. We retain the regulator’s date and treat 16 as sector context only.

### CyberStrikeAI and the Japan investigation

[TrendAI Taiwan, 27 October](https://www.trendaisecurity.com/zh-tw/resources-insights/research/not-only-artex-the-different-levels-ai-is-used-in-attacks-targeting-japan), reports at least 19 organizations targeted in Case A, including at least 16 in Japan. Only a small subset showed deeper activity. Confidence is high in these reported lower bounds. The [English edition](https://www.trendaisecurity.com/en-us/resources-insights/research/not-only-artex-the-different-levels-ai-is-used-in-attacks-targeting-japan) describes the same investigation. The two editions count once.

## Publisher attribution

The [Night-sec organization](https://github.com/Yean-Sec) and two dated, signed Chinese-language notices support a shared publisher for the **StrikeAgent** name. The [15 September notice](https://zone.ci/secarticles/wx/575759.html) names Coder-Flash and the [20 September notice](https://zone.ci/secarticles/wx/576423.html) names AtkBrain-Flash. Both credit 夜安团队SEC. The linked copies appeared on 19 and 22 September respectively. The dates on the bylines precede the repost dates.

Confidence is high in the shared branding. The editions have distinct repository identities. [Tencent’s evaluation](https://tsecbench.zc.tencent.com/agent/37931) identifies a specific edition in a controlled setting. We require edition-specific evidence before assigning a repository to an incident or counting a deployment. The publisher credit adds no project to the registry.

## How we counted the reporting

We searched Simplified and Traditional Chinese terminology for incident response, investigations and victim disclosures. We compared dates, affected organizations and the named investigator before counting sources. For example, [360 Netlab’s 11 December digest](https://blog.netlab.360.com/aian-quan-zhuan-ti-zhou-bao-20261211/) summarizes investigations by other publishers. [The 2 December industry briefing](https://www.informationsecurity.com.tw/article/article_detail.aspx?aid=13583) describes a change across several frameworks. Neither provides a new per-framework victim count.

Language, hosting country and victim location are separate attributes. Publication dates, corrections and reposts cannot establish that a particular service was active on that date. This review covers the public sources we could inspect.
