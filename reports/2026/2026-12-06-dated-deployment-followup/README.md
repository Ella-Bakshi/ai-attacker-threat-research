# 6 December 2026 · Dated deployment follow-up

This review adds **11 evidence records** across **11 newly cataloged values**, including **6 newly selected IP addresses**.

## Source-verified deployment observations

| Software | Exact IP and port pairs | Source and date scope |
| --- | ---: | --- |
| ARTEX | 6 | ThreatDefence records a favicon match and branded title at the same service on 21–25 November 2026. |
| CyberStrikeAI | 3 | Offensive Agency reports the branded console and a matching software product at each exact service on 3–4 December 2026. |
| Strix | 2 | ThreatDefence records the Strix Results viewer title on 19 and 22 November 2026. Both endpoints share one IP. |

The [ThreatDefence exposure snapshot](https://github.com/ThreatDefence/agentic-attack-detections/blob/e737b21045e9f6b4dcaac4c3a881c11646c568e8/exposure/consoles.csv) is published by ThreatDefence Pty Ltd and contributors under the [MIT License](https://github.com/ThreatDefence/agentic-attack-detections/blob/e737b21045e9f6b4dcaac4c3a881c11646c568e8/LICENSE). Its [field definitions](https://github.com/ThreatDefence/agentic-attack-detections/blob/e737b21045e9f6b4dcaac4c3a881c11646c568e8/exposure/README.md) identify the date as Shodan's last sighting for each service. The [pinned Strix viewer source](https://github.com/usestrix/strix/blob/685bbc8138d35fc9fe378ac37ec0d9198b9c46a3/strix/interface/viewer/static/index.html#L8) verifies the title as a software marker. The Strix observations establish the displayed title, with no verified controller or exposed results data.

The CyberStrikeAI service dates come directly from the exact provider rows. Credit **offensive.agency, data by ONYPHE**. The published records normalize the date and retain attribution under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Provider methodology and reuse terms](https://www.offensive.agency/about)

Each record has evidence score **20** for historical passive software evidence. The dates have day precision. Timezone and earlier service dates remain unknown. Authorization, current operation, campaign linkage and malicious C2 remain unestablished.

## Review boundaries

The review compared public original incident reports and dated service artifacts against existing records. Uncertain titles, conflicting products, host-only dates, port mismatches and archives with limited reuse stay private. The publication contains only the qualifying public publisher observations.
