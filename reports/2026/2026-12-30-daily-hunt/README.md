# 30 December 2026 · Software download replacements

[Records CSV](records.csv) · [JSON](records.json) · [Case review](../../../tools/2026-12-30-evidence-review.md) · [Map](https://ella-bakshi.github.io/ai-attacker-threat-research/)

[Censys, 22 December](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/) reports that an operator used PentestCode to replace downloads on gaming and software sites. We added **three SHA-256 values and two Windows artifacts** from the appendix. These identify material associated with that campaign. They do not identify a PentestCode installation or establish execution on a particular device.

## File identities

The row numbers follow *Appendix → Payload files*. Censys displays 22 December on the article. Its publication metadata gives 23 December UTC. The catalog uses the displayed date.

| Row and reported role | SHA-256 | Public comparison |
| --- | --- | --- |
| 1 · `setup-instaler.exe`, loader | `246359a93a19e01aa6e340a8de4aa7991a92a38b7218824d8c975a28f2cfd211` | [MalwareBazaar](https://bazaar.abuse.ch/sample/246359a93a19e01aa6e340a8de4aa7991a92a38b7218824d8c975a28f2cfd211/) matches the digest, 15,150,080 bytes and the alternate name `Installer-setup.exe`. |
| 2 · `RuntimeBroker.exe`, installed bot | `989b42a71e0c0f89a5cfe84918886491036f8edbfb54b9a461e118cc70c6f520` | [MalwareBazaar](https://bazaar.abuse.ch/sample/989b42a71e0c0f89a5cfe84918886491036f8edbfb54b9a461e118cc70c6f520/) matches the digest, 589,824 bytes and name. The name is also used by Windows. |
| 3 · `setup-file.exe`, second executable | `00a2f269ee554abe0a844dbae383d1280242723b3a250c8f9c65e849c15cf3ed` | [MalwareTips](https://tools.malwaretips.com/file-scan/00a2f269ee554abe0a844dbae383d1280242723b3a250c8f9c65e849c15cf3ed), *File fingerprint*, matches the digest. It shows `thumbprv.exe` and a rounded size of 13.6 MB. Censys gives 13,590,016 bytes. |

Two different executables share the alias `Installer-setup.exe` in the Censys table. Comparing the digests keeps those records separate. The report describes the behavior of the first loader. We have not assigned it to the third file.

The Censys UTC timeline gives first VirusTotal receipts for the loader at 21:14 on 21 December and the bot at 04:27 on 22 December. MalwareBazaar’s first sightings were 21:28:47 and 08:34:19 UTC on the respective dates. These are separate submission histories. We left victim observation times blank.

## Host evidence

| Row in Censys *Host indicators* | Windows observable | Role |
| --- | --- | --- |
| 1 | `C:\ProgramData\Windows\Microsoft\RuntimeBroker.exe` | Bot installation path |
| 3 | `Global\RuntimeBrokerAds` | Bot mutex |

[AIR Research Lab, 25 December](https://www.air.security/blog-posts/skillroulette), *The Last Month*, paragraph following the build comparison, reports both values across multiple builds. The overlap supports reuse. Neither value alone establishes an operator or a framework.

**Review scope.** All five values were absent from the prior master. We have high confidence in the published literals. Each carries the project’s historical campaign score of 55. The secondary records support file identity or reuse only. We did not acquire or hash the binaries. Review matches with local file and process evidence before taking action.
