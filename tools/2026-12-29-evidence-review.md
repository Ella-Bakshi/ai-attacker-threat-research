# Incident review · 29 December 2026

> **30 December update.** [360’s full article](https://www.360.cn/n/13066.html) describes the 67% figure as the share of tasks with a cash-out name. [Read the correction and the payment association’s clarification](2026-12-30-evidence-review.md).

[File evidence](../reports/2026/2026-12-29-daily-hunt/README.md) · [Previous review](2026-12-28-evidence-review.md) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

The [map](https://ella-bakshi.github.io/ai-attacker-threat-research/) still covers **12,081 unique addresses**. Today’s eleven new values are file hashes. We added case notes to three existing entries and updated nine more. The underlying roles, observation dates and scores are unchanged.

## China’s ERP and payment incidents

### What 360 counted

| Report | Measurement | Interpretation |
| --- | --- | --- |
| [Yicai, 28 December](https://www.yicai.com/news/103509435.html), discussion of 360’s analysis | Yicai described a cash-out objective for about 67% of tasks. The original report measures names. | Task name |
| [Cailian Press, carried by The Paper, 29 December](https://www.thepaper.cn/newsDetail_forward_34808952), opening account of 360’s media briefing | Chair Zhou Hongyi said 60% of tasks carried a cash-out label. | Task name |

The sources do not show that they used the same task population or classification method. Neither percentage measures successful payments. We found the [27 December research listing](https://ti.360.com/) and the subsequent briefing. We located the full corporate article on 30 December. Its modified ARTEX platform remains separate from individual police complaints.

### What changed since the last review

* [21st Century Business Herald, 29 December](https://m.21jingji.com/article/20261229/herald/4591725091d5e805078bc8e21aba9ae1.html), opening interview and section on manual review, reports that police opened an investigation into the previously disclosed Ürümqi transfers of 22–23 December. The article also describes bank checks on transactions. We counted this as follow-up reporting on the same complaint.
* [Jiemian](https://www.jiemian.com/article/15500942.html) and [Beijing News](https://www.bjnews.com.cn/detail/1798530458129643.html) carried the same national police warning on 29 December. It describes losses of corporate funds. The payment association later clarified that the reports do not establish a payment provider breach. We treated the two articles as one warning.
* [The Paper, 28 December](https://m.thepaper.cn/newsDetail_forward_34803029), opening account of a Shanghai police warning, reports more than 400 transfers and more than CNY 18 million in losses at one company. It provides no basis for adding that amount to other estimates or identifying the company’s location from the issuing authority.
* [Cailian Press, 28 December](https://www.cls.cn/detail/2574861), bank interviews, says the interviewees had heard of no similar incident after 24 December. This limits what they could confirm. It does not date the end of the campaign.

We found no evidence connecting the payment cases to a particular operator in 360’s research, to the CyberStrikeAI cases below or to an address in this inventory.

## Two map updates

### Elastic’s AWS investigation · three existing addresses

[Elastic’s 13 November investigation](https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-cloudtrail-intrusion) and [28 December follow-up](https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure), opening and final assessment, cover one case. Only one of the three related systems appeared in Elastic’s AWS records. The two other addresses retain their historical deployment classification. The reported presence of ARTEX and PentAGI alongside CyberStrikeAI does not establish that all three tools participated.

| Existing map record | What the sources support |
| --- | --- |
| `DAILY15-E8A6842D2EC6` | Activity in the investigated AWS environment |
| `DAILY15-08F92F8F878C` and `DAILY15-1CF3EA68921F` | Historical associations outside the observed AWS activity |

### South Korean financial sector · nine existing addresses

The [14 October regulator account](https://www.fsc.go.kr/no010101/87927) identified 16 firms. The [Financial Services Commission’s 6 November update](https://www.fsc.go.kr/no040101/?cnId=3530), infographic on reports received from 30 September through 3 November, counts **40 reports from 37 firms**. The reporting windows overlap. These sector totals cannot be assigned to a particular proxy in [CrowdStrike’s investigation](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/), a single operator or a single framework.

## Case updates and limits

| Publisher and locator | Evidence and limits |
| --- | --- |
| [Orlando Health, 28 December](https://www.orlandohealth.com/updates), IT update | Five hospitals completed patient census reconciliation and six more were progressing. This was a step toward restoring limited Epic access. The update does not confirm full service restoration. |
| [Group-IB, 28 December](https://www.group-ib.com/blog/caravancrawler-ai-agents-uzbekistan/), opening, Figure 1 and framework assessment | The authors matched the Uzbekistan engagement records to PentestCode. The agents recorded access to 37 systems, one of which was a honeypot. The number does not establish 37 victim organizations or an exact software revision. |
| [Etugen, 25 December](https://etugen.io/blog/artex-autonomous-swarm-financial-igaming/), executive summary, campaign timeline and second wave | The investigators counted 19 ARTEX expeditions and 41 tasks. These are units of activity. The evidence did not establish completed withdrawal redirection. |
| [Cruz, 28 December](https://www.agenticir.si/100daysofaofs/day-6), introduction and Indicators | The separate v1.8.1 installation adds four Linux file identities. No independent files emerged to verify the earlier 17 digests. The [publisher’s evidence dataset](https://www.agenticir.si/artifacts/air-ds-2026-001) covers a different simulation. |
| [Palmieri, 28 December](https://andpalmier.com/posts/numa-manual-behind-iocs/), What I received | Three digests identify manuals. The report explicitly distinguishes the Numa label from NumaSec. |

## Interpreting global comparisons

The [Canadian Centre for Cyber Security](https://www.cyber.gc.ca/en/news-events/cyber-threat-actors-increasingly-use-automated-ai-enabled-tools-cyber-attacks), in *The threat to Canadian organizations*, associated about 46% of the infrastructure it observed globally with ARTEX, 28% with CyberStrikeAI and 14% with PentAGI. The denominator is the Centre’s own observed infrastructure. These are neither victim shares nor percentages that can be applied to this map.

We screened 330 public article and index URLs from 132 publisher hosts. We obtained readable page metadata or feed entries for 254. Other requests included thin pages, redirects, access restrictions and timeouts. We checked selected originals separately, including three distinct CERT-In advisories. These are coverage figures only. The cited articles support the case findings. We excluded uncertain associations and private exports.
