# 25 December 2026 · What the latest incident reports establish

We added **22 contextual observations** from two publishers. [Lupovis](https://www.lupovis.io/blog/ai-agent-hong-kong-travellers-unflown-call-list) reported 15 complete filenames that met our inclusion criteria. [Reco](https://www.reco.ai/blog/hunting-artex-what-reco-found) documented seven exact User-Agent strings. All 22 are new to the catalog. None establishes a compromise on its own.

[Readable CSV](report-host-network-artifacts.csv) · [Records with source locators and limitations](records.json) · [Framework review](../../../tools/2026-12-25-evidence-review.md) · [India evidence](../../../india/README.md) · [Live map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

| Source and publication date | Evidence | Records | Date scope |
| --- | --- | ---: | --- |
| [Lupovis, 23 December](https://www.lupovis.io/blog/ai-agent-hong-kong-travellers-unflown-call-list) | Travel investigation, reported filenames | 15 | Activity on 18–21 December. Individual observation dates unknown. |
| [Reco, 22 December, sections 3.1 and 4.2](https://www.reco.ai/blog/hunting-artex-what-reco-found) | Okta User-Agent | 1 | Retained events on 26 September |
| [Reco, sections 3.2 and 4.2](https://www.reco.ai/blog/hunting-artex-what-reco-found) | Two literal placeholders sent as headers | 2 | Joint event group on 11 November. Individual timestamps unknown. |
| [Reco, sections 3.3 and 4.2](https://www.reco.ai/blog/hunting-artex-what-reco-found) | One ARTEX string and three ScopeWeaver variants | 4 | Guest requests on 14 November |

**Confidence applies to the published values and their roles.** A filename may occur in unrelated software. A client can choose its own headers. Review these observations with host history, authentication outcomes and authorized testing records. They are unsuitable for automatic blocking.

## The travel list counted rows

[Lupovis, Figures 3–4 and Step 1](https://www.lupovis.io/blog/ai-agent-hong-kong-travellers-unflown-call-list) describes one part of a four-system investigation. Its starting point was 27,940 passenger rows from 4,335 bookings. The researchers describe filtering those rows to 13,899 involving Hong Kong, then 637 with a future Hong Kong travel segment.

The final list held 111 rows. Of these, 84 had the traveler’s own number. Two group bookings supplied agency contacts for another 27. Our check gives **84 + 27 = 111**. Agency contacts account for about 24.3% of the final rows. A passenger could appear on multiple bookings. The total cannot establish 111 unique phone numbers, people called or fraud victims.

We transcribed complete filenames from the publisher’s appendix. We excluded wildcard patterns, unresolved agency names, standalone extensions and a generic manifest name. We neither accessed the underlying travel records nor obtained any files from the operator.

## What the SaaS logs show

- **26 September.** Reco retained 275 matching Okta events. It classified 273 as blocked or flagged requests and two as sign-in events. The retained evidence showed no successful sign-in. The earlier two-day estimate includes 23 September, which fell outside retention.
- **9–11 November.** The gap from 9 November at 14:29 UTC to 11 November at 02:04 UTC was **35 hours 35 minutes**. Reco saw different sources at the two times. Timing alone cannot identify a single operator.
- **14 November.** On a public Salesforce site, 41 requests carried one ARTEX header and 11 carried three ScopeWeaver variants. All 52 requests were anonymous. Reco considered an authorized test plausible.

The same [Reco study, section 3.4](https://www.reco.ai/blog/hunting-artex-what-reco-found) found both unattributed traffic and authenticated user activity behind one address. Reco withheld that address. Its example illustrates the risk of treating shared infrastructure as dedicated attacker infrastructure.

## What changed in the catalog

The two publishers supply all 22 new records. Our work reconciles counts and dates. We added **zero independently verified malicious indicators**, **zero new map addresses** and **zero IP observation dates**.

The updated catalog has **22,969 evidence records** and **24,210 distinct master values**. The map still covers **12,080 unique addresses**. Existing evidence scores and address roles are unchanged.

We also revisited [the 19 December Lupovis report](https://www.lupovis.io/blog/ai-agent-lost-foothold-ransomware-cron). Its 19 complete digest strings match our earlier reading. The text still gives no algorithm for them. We kept the digests out of the hash catalog. The researchers also lack victim-side confirmation of encryption.
