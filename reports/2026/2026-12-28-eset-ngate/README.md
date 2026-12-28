# ESET’s April NGate file hashes

**Reviewed 28 December 2026.** We added three SHA-256 and three MD5 values from ESET’s published sample lists. The catalog already contained the three SHA-1 values from the same update. The six additions describe a known set of Android samples. They add no IPs or victim observations.

[CSV](records.csv) · [Full records and source locations](records.json) · [Review totals](summary.json) · [Incident review](../../../tools/2026-12-28-evidence-review.md)

## Six new catalog entries

| Type | Digest | ESET source |
| --- | --- | --- |
| SHA-256 | `6e3eea7fb31b8e81026021307247f6eecc5b7f97f35e900796f4786746cde3b8` | [samples.sha256, line 7](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/samples.sha256#L7) |
| SHA-256 | `8c93845d33f36a96a72deb5d0a07a9be93589461dd3bce8c87293d82d18459af` | [samples.sha256, line 8](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/samples.sha256#L8) |
| SHA-256 | `f636a7a0c57061536c0c7ad6f02d9e3b1b1b91189b9bb8e6fc763d31e940c2b5` | [samples.sha256, line 9](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/samples.sha256#L9) |
| MD5 | `d142bb04f32a50db476b63bbe1ac2ee7` | [samples.md5, line 7](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/samples.md5#L7) |
| MD5 | `29809efa7370aa8679d3c60b9a8c7d49` | [samples.md5, line 8](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/samples.md5#L8) |
| MD5 | `b708da25eaeb2e6981a11ee75f5d0f56` | [samples.md5, line 9](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/samples.md5#L9) |

## How we verified the association

1. We compared ESET’s [17 April update](https://github.com/eset/malware-ioc/commit/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27) with its parent. It added three values to each of the MD5, SHA-1 and SHA-256 lists. Each list grew from six lines to nine.
2. The [three SHA-1 entries](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/samples.sha1#L7-L9) match the [new case section](https://github.com/eset/malware-ioc/blob/d31a59a6e82fa4ad0c5a0611b76297a93ccffb27/ngate/README.adoc#L3-L14) and the IoCs table in [ESET’s 21 April article](https://www.eset.com/blog/en/research/new-ngate-variant-hides-in-a-trojanized-nfc-payment-app/). The article links back to the NGate collection.
3. We checked that all nine digests remained in [the 22 April revision](https://github.com/eset/malware-ioc/tree/32eb0b68d34f8219448197a9892849ac59b3c173/ngate). We excluded the separate campaign added in that revision.

**Confidence is high for the published digest values.** The association applies to the April sample set. We did not pair hashes across algorithms by line number or compute them from sample files. The dates above refer to publication history. First and last observation dates are unknown.

ESET reported modified copies of HandyPay distributed outside Google Play. Its assessment of AI assistance in development rests on indirect evidence. These records do not implicate the legitimate application, ARTEX or CyberStrikeAI. Use SHA-256 where available and corroborate MD5 matches before taking action.

Source credit goes to ESET Research under the [BSD two-clause notice](../../../NOTICE.md).
