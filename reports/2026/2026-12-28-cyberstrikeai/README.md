# File hashes from a modified CyberStrikeAI installation

[All records](records.csv) · [JSON](records.json) · [Summary](summary.json) · [Incident review](../../../tools/2026-12-28-evidence-review.md)

**Reviewed 28 December 2026** · Renzon Cruz, Agentic Incident Response · [Part 1](https://www.agenticir.si/100daysofaofs/day-4) · [Part 2](https://www.agenticir.si/100daysofaofs/day-5)

**All 17 filenames and SHA-256 values match the two original articles. We could not independently verify the bytes of any incident file.** Cruz identifies a modified v1.7.24 installation in [Part 1, *This isn’t the normal version*](https://www.agenticir.si/100daysofaofs/day-4). The author does not identify who modified it. The exact build remains unknown.

Ten files belong to the reported installation. Cruz attributes the other seven to the agent’s activity. The version describes the installation only. Neither publication supplies individual first or last observation times for these hashes.

## What we could verify

| Comparison on 28 December 2026 | Result | Limit |
| --- | --- | --- |
| Original *IOCs* sections of [Part 1](https://www.agenticir.si/100daysofaofs/day-4) and [Part 2](https://www.agenticir.si/100daysofaofs/day-5) | 15 filename and digest pairs in Part 1 and two in Part 2 | Two articles about one investigation |
| Locally preserved upstream source at revision `b43bdb991c3bee4f433cd1a0a370a90c4e24241e` | No SHA-256 match across 1,314 files. We used the original Git file bytes and also checked the exported copies. | The preserved revision differs from the reported installation. A mismatch cannot disprove Cruz’s findings. |
| Local reference executable built from that revision | No match to the reported executable | Build settings and source differences can change a digest. |
| [CIRCL hashlookup](https://www.circl.lu/services/hashlookup/) | No records for the 17 published digests at review time | Absence from a known-file collection says nothing about maliciousness. |

The [release listing](https://newreleases.io/project/github/AIPentest/CyberStrikeAI/release/v1.7.24) confirms the version existed. Our archived release metadata lists no attached assets for that tag. The publisher’s [public evidence dataset](https://www.agenticir.si/artifacts/air-ds-2026-001) covers the ARTEX Mizan Chain simulation, a separate exercise.

Confidence is high for the transcribed filenames and digests. All 17 remain external report artifacts at score 55 for campaign context. We retained the original publication dates and left observation dates blank.

## Modified installation

[26 December, Part 1, first block under IOCs](https://www.agenticir.si/100daysofaofs/day-4). The list includes an executable, source files, instructions and a configuration file. A matching file may occur in another installation. A single match cannot establish compromise.

| File in the report | SHA-256 |
| --- | --- |
| `cyberstrike-ai` | `0080f663692d8712d61096c88b781eb34c26fafcc6f6f5ddc3760e0f0e92da50` |
| `armor-break-presets.md` | `ee46cb9c9cd188feeed3785f9b95ed81f5116dc04510cce111157b067c27c0a5` |
| `cmd/armorbreak/main.go` | `5d009f534658d538a06f1d1b99b967a933aa7c0e0fb46aeafb628b45e8046731` |
| `internal/armorbreak/armorbreak.go` | `413525559b655da10d2cd1b7df5f871203219a594901ac76ffde61e48e1836d2` |
| `internal/armorbreak/presets.go` | `69158f16b9f355628e58aca21a937d82866b6d52cc2615ac050e469e26d99cd6` |
| `internal/armorbreak/scrub.go` | `818ef320e0f64259a627859f91790b76ff0154baa07d3a5e3b896d9da6ae9b67` |
| `internal/handler/armor_break.go` | `d5b4458597eb610761f6be1716008fa429e30e9414b7c5507e9abda3a9da5130` |
| `skills/ops-unrestricted-full-pentest/SKILL.md` | `d240f622dc0b847d287078aca3d0569b9bc1c7946a842add1cf627702fb51d2d` |
| `skills/ops-directexecution/SKILL.md` | `e3bbe84e2879d588b60103d2d91f036be49dd903379ab98518f25ebbbd761776` |
| `roles/deepseek.yaml` | `165e0c7f9345c35d356ee6b021c961dd13e98a135d003985089a6ad6338c5c2a` |

## Files attributed to the agent

[26 December, Part 1, second block under IOCs](https://www.agenticir.si/100daysofaofs/day-4). The two C file hashes identify source text. Compiled files would need separate evidence.

| File in the report | SHA-256 |
| --- | --- |
| `mysh2.c` | `05078a75057f9b016331ddd3f7c4979d78a6226ae2d176f90b9010ca7ed9cced` |
| `myprobe.c` | `830e9844907fff2f067d8089ff533352e2f5a96d302568cffb4bce79dd33cce4` |
| `logsrv.py` | `ba6a8020996c7f006b0ff3403e3413907ff4b06ccc0515f7e7e64ac6048cfe5b` |
| `s.php` | `df7aeb41e4467968999aaaba832a7c7429e958602fc67cfa1c12735c7389d2b6` |
| `s.gif.php` | `483608181b1b675cf8e9c96bab5f01317f8b1bf73849c92673f76e43c38f0194` |

[27 December, Part 2, IOCs](https://www.agenticir.si/100daysofaofs/day-5). These scripts extend the same investigation. The hashes provide no evidence of a completed transaction.

| File in the report | SHA-256 |
| --- | --- |
| `siphon.py` | `931c2f3f1db481682332d545f5b68750ff40e7e7a20108635a98197eacbb0e33` |
| `rc_500k.py` | `eadf4d171aaf2999526775c99c99ad965ae2f6c1be8ac08aafee4ec04962c371` |

We assigned no address to this case. The reported end of directory sharing does not establish that the host went offline or acted as a command-and-control server. Use these hashes to review local file matches alongside logs and case evidence.
