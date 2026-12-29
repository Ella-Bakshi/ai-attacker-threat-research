# File evidence · 29 December 2026

[CSV](records.csv) · [JSON](records.json) · [Summary](summary.json) · [Case and source review](../../../tools/2026-12-29-evidence-review.md)

**Eleven new SHA-256 values from three publications.** We checked every filename and digest against the original tables. None was already in the catalog or the master list. We did not have the incident files or manuals for independent hashing.

| Evidence | Values | What a match can establish |
| --- | ---: | --- |
| [Reported artifacts](report-artifact-observables.csv) | 8 | One Linux test build, four files from the ToShell case and three reference documents |
| [Supporting files](supporting-tools.csv) | 3 | File identity in the CyberStrikeAI report. Check the local purpose before acting. |

## CyberStrikeAI · a separate installation

[Renzon Cruz, 28 December, Part 3](https://www.agenticir.si/100daysofaofs/day-6), opening, *What I’m looking at* and *Indicators*, rows 1–4.

Cruz reports a second installation running version 1.8.1. The [17 hashes published in Parts 1 and 2](../2026-12-28-cyberstrikeai/README.md) remain unchanged. The author could not link the operators. We kept the investigations separate.

| Published file | SHA-256 | Role |
| --- | --- | --- |
| `implant_test` | `101a80b57fe7d4d74059208caa67bc5d344a9574b7643e16b27b031815c8b85f` | Linux test build of the CyberStrikeAI implant, as identified by Cruz. |
| `chisel` | `0af2513466c6dd76854c3b3aab95b44e0e1550a9a63b16d284180e1dca2b992c` | Chisel 1.10.1, a dual-use utility listed separately from the implant. |
| `pwnkit.so` | `d90565128615d73d6075314713c78bdb6c43b12faf357cd14923eb3ab67e764f` | Linux support file identified as a payload in the publisher’s table. |
| `cve-2021-4034` | `eac55ec25aaa11f4c6c9229d5be3ff990e9049dd41ad2d54ddc97a2b959321ae` | Separate Linux support file in the publisher’s table. |

Cruz recovered the Linux files on the operator side. The investigation relied on saved output and lacked victim endpoint records. The author could not substantiate the retest labels in the material. The Windows programs discussed in the article have no published digest in this table. The Chisel hash can also occur in legitimate use.

## ToShell · September investigation

[Etugen, 22 September, *File hashes (SHA-256)*](https://etugen.io/blog/toshell-ai-c2-operation/), rows 1–4.

| Published file | SHA-256 | Role |
| --- | --- | --- |
| `toshell.db` | `5e07dcea47eafe79f34bc370722ee0e32db6c816ffb40c34639a51886b169e68` | Database from the reported ToShell installation. The digest identifies this instance only. |
| `shellcode.bin` | `7205c403a80920c3ee7be4eef75459ece655c3ea17e065c8fa5f90bde7610dae` | Binary file listed in the ToShell investigation. |
| `payload_8090` | `90fbcdf81b69670abefd31371045f7ea3990349bb3c36244e2e7579493e7fa08` | Payload file listed in the ToShell investigation. |
| `payload_8090_new` | `3c2f958dc06da0d2c11f2df1494dca0a4bbf8346927c9f935f311ad7e4bf548d` | A second payload file with a distinct filename and digest in the same investigation. |

Etugen identifies the installation as ToShell Team Server v1.3.1. The database hash applies to a particular copy. The other three hashes identify files named in the case. No inference about where a file ran or who used it follows from this table.

## Numa · reference documents

[Andrea Palmieri, 28 December, *What I received*](https://andpalmier.com/posts/numa-manual-behind-iocs/), table of manual hashes, rows 1–3.

| Published file | SHA-256 | Role |
| --- | --- | --- |
| `RULES.md` | `c4143b52d69c0470eee904d50f02d3fcfc83ce5921f8b489aac72b41b862131c` | Document digest for RULES.md in the material reviewed by Palmieri. |
| `PLAYBOOK-USER.md` | `53048475fa939c19254192a5502c513741f67a6de4fbe0405f014724a1381547` | Document digest for PLAYBOOK-USER.md in the material reviewed by Palmieri. |
| `CLASSES.md` | `dee466f5aca99c5d065148a1f8bfd2ded3e2f359e7d9259f8bdd63f290244eab` | Document digest for CLASSES.md in the material reviewed by Palmieri. |

The author distinguishes Numa from NumaSec. We retained the reported name for document attribution only. The document hashes give no evidence that software ran on a device. We assigned no upstream repository.

## Confidence and dates

Confidence is high for the published filename and digest pairs. All eleven records remain externally sourced. Seven have a score of 55 for historical case context. The dual-use utility and the three manuals have a score of 20 for reference identity. The scores do not estimate maliciousness.

[CIRCL hashlookup](https://www.circl.lu/services/hashlookup/) returned no matching record for the eleven hashes at review time. Its collection is incomplete. A missing entry carries no verdict.

We kept observation dates blank because the tables do not provide individual sightings. The dates above refer to publication. No mapped IP, C2 role or victim count was added from these hashes.
