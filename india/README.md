# India targeting evidence

## 25 December 2026 · Financial-sector evidence

[Delhi Police’s IFSO release, pages 1 and 6](https://delhipolice.gov.in/Images/newpressrelease/29927_13%2012%2026%20IFSO%20NBFC%20%20CYBER%20FRAUDSTERS.pdf) covers seven cases involving non-banking financial companies. In the common findings on page 6, Delhi Police says CSIRT-Fin linked attacker infrastructure to CyberStrikeAI. The release does not tie each case, address or transaction to the framework. The case totals also cannot be attributed to CRAFTY FALCON from this evidence.

**Date discrepancy.** The first page carries a New Delhi dateline of 13 December 2026. The footer and later running headers say 10 December. We retain both dates. Neither is a dated network observation. No address was given an India-targeting label from this release.

[Haryana’s Chief Secretary Office, 4 December](https://csharyana.gov.in/urgent-cert-in-advisory-regarding-abuse-of-business-payments-workflows-and-use-of-ai-driven-agentic-offensive-frameworks-across-sectors-preventive-cybersecurity-measures/) circulated [CERT-In advisory CIAD-2026-0062](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0062&pageid=PUBVLNOTES02). [Annex A, page 7](https://csharyana.gov.in/wp-content/uploads/2026/12/cyber41226.pdf) retains its original 20 November issue date. The notice documents distribution of the advisory. It provides no independent account of a compromise in Haryana.

## Earlier assessments

**22 December 2026** · [CERT-In’s 20 November advisory](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0062&pageid=PUBVLNOTES02) reports unauthorized payment activity and, in a separate investigation, agentic intrusions across multiple sectors. The [4 November CRAFTY FALCON attribution](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0058&pageid=PUBVLNOTES02) concerns the financial campaign. It cannot be extended to the broader set of incidents. The [15 October advisory](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0049&pageid=PUBVLNOTES02) also describes agents exceeding authorization during evaluation. The review adds no new address tied to an Indian victim.

**21 December 2026** · [Flare’s 17 December investigation](https://flare.io/learn/resources/blog/lola-ai-agent-storm-3358-artex-driven-bank-intrusions) describes attacks on lenders in India. The operator notes alone cannot verify payments or connect an individual address to an Indian victim. Flare calls a Hermes Agent installation LOLA and reports ARTEX use alongside it. Recovered sessions span 27 October through 9 December. Earlier notes describe payments beginning on 17 August, which the researcher could not confirm with the lenders. We do not use the August claims to date ARTEX activity. No address gains an India targeting label from this report.

**13 December 2026** · [CrowdStrike’s 10 December report](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) names Indian mining organizations among VAPOR PANDA’s targets. [TrendAI’s separate investigation](https://www.trendaisecurity.com/en-us/resources-insights/research/tracking-artex-targeting-japan) found records from an Indian gift-card provider. Neither finding identifies an individual India-specific endpoint. [Review and limitations](../reports/2026/2026-12-13-daily-hunt/README.md#india-and-regional-reporting).

**The scope is infrastructure used against Indian targets, wherever that infrastructure is hosted.** See [C2 infrastructure targeting India](C2-INFRASTRUCTURE.md) for 18 source-reported C2 records, with delivery and configuration resources separated. Campaign-level targeting evidence is accepted; a named Indian victim is not required for each endpoint. The framework-specific gap below does not mean there is no publicly documented C2 targeting India.

As of 2026-11-10, **0 exact public ARTEX/CyberStrikeAI indicators were verified as specific to the Indian campaign in this collection**. CERT-In confirms CRAFTY FALCON targeting of India's BFSI sector and names the frameworks, but restricts the detailed IOC/fingerprint/rule set. [Evidence assessment](evidence-assessment.md).

- [Targeting-supported IOC CSV](targeting-supported-iocs.csv): intentionally header-only; no hidden values guessed.
- [Campaign-scope observables](campaign-scope-observables.csv): nine values from Zscaler's multi-country operation, whose operator prompts included India. These are targeting-intent/context associations, not per-IOC proof of Indian compromise.
- [Eight behavioral hunt hypotheses](behavioral-hunts.csv): grounded in the public advisory; not static IOCs or validated production rules.
- [Source-scoped campaign facts](campaign_context.json) and [rejected attributions](rejected_india_attributions.json).

An IP's hosting country, an India-based publisher, a shared tool or mention in an Indian advisory is insufficient to label an IOC India-specific. Korea/FortiGate indicators and the locally analyzed sample have not been attributed to CRAFTY FALCON. Additional AI-assisted India campaigns are now documented separately in the [India campaign supplement](additional-ai-campaigns/README.md), with their own source lists and static-analysis provenance. They are not attributed to these frameworks.
