# Four additional archive hashes from the CyberSuperMan investigation

[All records](records.csv) · [JSON](records.json) · [Summary](summary.json) · [Incident review](../../../tools/2026-12-28-evidence-review.md)

**Reviewed 28 December 2026** · [Group-IB Threat Intelligence, 10 December 2026](https://www.group-ib.com/blog/cybersuperman-ai-agent/)

Group-IB described six ZIP files prepared for a Central Asian lender. We matched the filenames in the table after Figure 16 to the publisher’s *File Hashes* table. Two hashes were already in the catalog under `DEC11-E03E2B383D3C8BD4` and `DEC11-31B2B3C71C0FFD89`. The four below complete that set.

| Archive | SHA-256 | Row including the header |
| --- | --- | ---: |
| `zz27556b.zip` | `0cdf27aeef9800395e0ae407d0ea4234b59e8367283e5c5e47d30e0f10d5ea25` | 15 |
| `zz27556root.zip` | `4de1e61dea7186d9ff77b67e3a5f5751205e20930a3118f750157b4804906596` | 17 |
| `zz27556big.zip` | `c8d3a8b1b2b2025179942636d0f6e74e8215ea320143cf86faf2f7a744649fd1` | 18 |
| `zz27556many.zip` | `621d1c22c57b722cddf8e1836f2e621c15a43902f26d4b8082543d5bb2a56726` | 19 |

**Confidence is high for each filename and published digest.** These are external report artifacts under `MixedAIFrameworks` with an evidence score of 55 for campaign context. We did not obtain or hash the files ourselves. The publication date is the date of the article. The report gives no observation time for each file.

The report does not establish that these four archives reached or ran at the intended organization. It also does not identify ARTEX or CyberStrikeAI as the creator of these files. Group-IB confirmed a compromise in a separate case in the same investigation. No new address, victim or command-and-control association follows from these hashes.
