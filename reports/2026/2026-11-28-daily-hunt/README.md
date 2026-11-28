# 28 November 2026 daily hunt

This run adds **665 evidence records**, covering **631 new distinct values**, with **568 additional addresses** in the selected IP inventory. [Records](records.json) · [CSV](records.csv) · [Counts](summary.json)

| Evidence class | Records |
| --- | ---: |
| deployment-leads | 602 |
| report-artifact-observables | 27 |
| sourced-iocs | 21 |
| campaign-context | 10 |
| software-fingerprints | 5 |

## Incident and artifact evidence

- Previdian documents one historical request-source IP and six forensic markers in its Germany honeypot case. One marker came from observed in-container execution. Callback markers and a recovered file name have narrower roles. The publisher assesses ARTEX attribution with moderate confidence. [Previdian original report](https://blog.previdian.com/uncovering-an-artex-linked-offensive-operation-in-the-wild/)
- The public Project Fazant report provides primary forensic evidence including a historical attacker-source IP, 19 file hashes, local artifacts and a token display name associated with a logged event. The document is dated 24 November and DIVD released it on 25 November. Merlon B.V. assesses likely ARTEX use. Normalized factual extract, modified 28 November 2026. Attribution **Merlon B.V., Project Fazant v1.5, published by DIVD**, EUPL-1.2. [Public report](https://www.divd.nl/documents/DIVD-2026-00014-forensics-report.pdf) · [License](https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12)
- GIL's public case reports contribute two file identities and 13 case-specific artifact values. Their evidence reflects operator-side reconstruction. The historical roles retain the source-specific limitations. [GIL public reports](https://gil.consulting/intel/)
- The Dutch NCSC report contributes one ARTEX software identity reference and three scoped detection references. These are publisher-derived software or hunt context. [Original NCSC advisory](https://www.ncsc.nl/nieuws/ai-gestuurde-frameworks-versnellen-en-vergroten-digitale-aanvallen)
- Abnormal adds five separately sourced sign-in observations with moderate ARTEX or AntiFox attribution. Huntback adds two historical decoy traffic sources, an exact client marker, and a separate lab-console observation in a PentAGI-linked case. Each source retains its distinct relationship and UTC dates. [Abnormal investigation](https://abnormal.ai/blog/artex-antifox-entra-application-abuse) · [Huntback PentAGI case](https://huntback.io/blog/pentagi-netscaler-lab-cve-2026-88771)

## Deployment observations

The once-daily Offensive Agency export supplied **601** new passive evidence records. The initial request returned a hostname redirect without a dataset. We completed the session using the publisher's documented canonical hostname. Records require a registered tool and a single explicit port in a publisher-confirmed match, with compatible provenance. Prior sightings remain historical. Attribution **offensive.agency, data by ONYPHE**, under CC BY 4.0. [Methodology](https://www.offensive.agency/about)

## Our findings and tool lifecycle

We independently computed two source-asset SHA-256s from pinned ARTEX and HexStrike AI trees and verified their Git blob IDs. A separately checked ARTEX favicon already exists in the catalog. This review yielded zero independently verified malicious IOCs. [Software fingerprints](software-fingerprints.csv)

ThreatBook announced withdrawal of the open-source CyberStrikeAI edition on 26 November. GitHub's upstream repository metadata returned 404 at review. The index retains v1.8.1 and its pinned revision as historical references. [Owner announcement](https://threatbook.io/press-releases/threatbook-discontinues-cyberstrikeai-open-source-version) · [Tool index](../../../tools/README.md)

The prior 35 unresolved catalog associations and 25 private provider leads retain their evidence status. No paid-provider calls or target traffic were used.
