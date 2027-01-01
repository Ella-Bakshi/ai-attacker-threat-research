# Maintaining the IP overview and map

For our artifact collection, independent analysis and two direct measurements, see [our enrichment workflow](our-enrichment-workflow.md). This page documents the metadata/map automation; those are distinct layers.

The main file is [data/ip-overview.csv](../data/ip-overview.csv). Its first five columns are **ip, timestamp, asn, hosting, location**. [JSON](../data/ip-overview.json) preserves lists and types; [source snapshots](../data/enrichment/sources.json) preserve dataset URLs, hashes, retrieval times and data-effective headers. [Coverage](../data/enrichment/summary.json) reports matched and unmatched values.

The [live map](https://ella-bakshi.github.io/ai-attacker-threat-research/) and [standalone map](../maps/index.html) include every selected IP, with filters for evidence class, framework, India campaign scope, C2 and our derivations. Domain-only C2 remains in the [separate C2 list](../india/C2-INFRASTRUCTURE.md); no current DNS result is silently converted into a historical campaign IP.

The map counts selected **unique IP addresses**. Canonical records count source memberships and observations, including hashes, domains, paths and patterns; several records can describe one IP. The master deduplicates exact type/value pairs and also retains separately labeled master-only historical values. These totals measure different things. A review can resolve a hash identity or change an address's evidence classification without changing the map's IP total.

## Last observations

This panel covers the whole snapshot, even when a map filter is active. Each IP contributes once, using its latest valid calendar day in `last_seen_values`. The 30-day window includes the UTC build date and the preceding 29 days. A source may omit its timezone, so the panel keeps the calendar date as printed. Earlier observations and addresses without a usable date have separate counts. Malformed and future dates are excluded.

This is a measure of evidence age. A report may describe a historical event, a host or a specific service. The latest date for an IP cannot establish that every associated service was present that day. Silence from a source cannot establish a shutdown. Publication dates, enrichment times and build times never substitute for missing evidence.

## Automatic service

The [refresh workflow](../.github/workflows/refresh-ip-map.yml) runs when the IP CSV or its configured source/rendering inputs change on `main`, or through **Actions → Refresh IP overview and publish map → Run workflow**. A build job with read-only repository access downloads open snapshots, fills ASN and location fields, and renders HTML/SVG. A separate job commits only the generated inventory and map files; the deployment job publishes the map to GitHub Pages. No Censys, Shodan or IPinfo key is required. Indicator IPs are not contacted.

To add an IP, append a row to the CSV. You may leave ASN, hosting and location blank; enrichment fills those output fields. Preserve the header. For example, the shape of a minimal import is:

```csv
ip,timestamp,asn,hosting,location
YOUR_PUBLIC_IP,YOUR_OBSERVATION_TIMESTAMP,,,
```

Replace both placeholders with real evidence. The literal placeholders are not accepted as addresses. Use an ISO timestamp with an explicit offset when you know one; otherwise preserve the source precision and explain it. Blank observation time means unknown. `enriched_at_utc` is a separate lookup time and never substitutes for an attack observation.

Each refresh recomputes source-derived timestamps from the catalog. A timestamp supplied or edited in the CSV retains its contributor-supplied basis. The CSV escapes formula-leading text for spreadsheets and keeps numeric coordinates numeric. The JSON preserves the source values and types.

New CSV-only addresses enter as **unreviewed, confidence 0** with no inferred campaign or India association. An analyst may supply optional `manual_score` and `manual_confidence_basis` columns after review; the score is labeled contributor review and requires a written evidence basis. Update the underlying source-attributed catalog to establish a verified campaign relationship.

The CSV is authoritative for the routine refresh: removing a row removes it from the next map. To add newly researched catalog addresses in bulk while preserving existing CSV rows, run the seed command below. The seed also includes historical IP literals found only in the full master, separately labeled `master-only-passive-lead`, with score 10; it does not promote shared CDN addresses or old software sightings to C2.

Repository updates use the commit job's scoped GitHub token. The build checks out the triggering commit with read-only repository access. The deployment job publishes a fixed list of map files and has separate Pages permissions. If `main` moves before the generated-file commit, that run stops and the previous deployment stays available. A later matching push or manual refresh can publish the newer revision.

## When an update becomes visible

Changes become public after they are committed/pushed to the watched paths on `main`; editing a local CSV alone does not publish them. Four successful runs sampled on 15 November 2026 took **50–77 seconds** from workflow creation to completed deployment. Their generated-file commit finished after **35–56 seconds**. These are observed timings, not a service guarantee. See the [latest measured example](https://github.com/Ella-Bakshi/ai-attacker-threat-research/actions/runs/43735022834).

| Output | Update point |
|---|---|
| Source CSV/JSON committed by the researcher | Available when the GitHub commit is accepted |
| Generated enriched CSV/JSON and `maps/world.svg` preview | When committed directly with the research, or after the build and isolated generated-file commit succeed for a CSV-only change |
| Interactive map / website | After the Pages deployment succeeds; reload an already open tab |
| Screenshot already posted in chat | A fixed capture; it changes only when a new screenshot is taken |

Allow about **1–3 minutes** for an ordinary successful run, with longer queues/downloads possible. [GitHub documents up to 10 minutes](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) for Pages changes to publish. A README/browser image may retain an older cached copy independently; GitHub documents [image-cache troubleshooting](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-anonymized-urls). There is no fixed image-cache expiry promised here. Check the Actions run and the current file/deployment before concluding a refresh failed.

The live page embeds its dataset and does not poll for later changes. A successful rebuild does not alter an already loaded page until it is reloaded. Workflow failure leaves the previous deployment available.

## Run it yourself

From the repository folder, with Python 3.12 or newer:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-enrichment.txt
python -B scripts/download_enrichment_data.py --db-dir work/enrichment-data
python -B scripts/refresh_ip_overview.py --db-dir work/enrichment-data
python -B scripts/render_ip_map.py --root .
```

For a first catalog-derived inventory, add `--seed-from-catalog` to the refresh command. To import a separate five-column CSV, add `--input-csv path/to/input.csv`; the output remains `data/ip-overview.csv` and JSON. `download_enrichment_data.py --reuse` verifies and reuses an existing snapshot; `--month YYYY-MM` selects a documented DB-IP release. Download failures stop the job instead of substituting fabricated metadata.

The maps need no runtime API calls. Open `maps/index.html` directly, or serve the folder with `python -m http.server 8000 --directory maps`. The CSV and geometry are embedded in the generated page. The SVG preview is static; filtering is available on the HTML map.

At the start of a month, the automatic download first requests the current UTC month's DB-IP City Lite file. If that file returns HTTP 404, it tries the preceding month once. The source URL, file name and snapshot describe the edition actually used. Use `--month YYYY-MM` to require an exact edition. Errors on explicit downloads and other HTTP failures stop the refresh.

## What the fields mean

| Field | Meaning |
|---|---|
| `timestamp`, `timestamp_basis` | A source observation or contributor timestamp, with its stated basis. Timezone/precision is not invented. |
| `first_seen_values`, `last_seen_values` | Original source/index dates retained as lists. A provider sighting is not proof of an attack. |
| `enriched_at_utc` | Time the local snapshot lookups were performed. |
| `asn`, `asn_org`, `asn_range_start/end` | Matched inclusive network range and AS description from IPtoASN. Unrouted or unmatched ASN remains blank. |
| `hosting`, `hosting_basis` | AS network organization used as a transparent hosting/network label. It does not identify a reseller, tenant or threat operator. |
| `location`, `latitude`, `longitude`, `geo_status` | Approximate DB-IP Lite location at its snapshot. Unknown coordinates stay blank/null. |
| `country_code`, `asn_country_code` | Different provider concepts: estimated IP location versus country attached to an ASN mapping. Neither establishes targeting. |
| `record_ids`, `source_urls` | Links back to the source-attributed catalog. `MASTER-…` IDs identify deterministic type/value rows in the historical master. |
| `india_campaign_c2_supported` | C2 role and India campaign evidence exist on the same source record. Cross-record role unions cannot manufacture this relationship. |
| `self_derived` | Includes analyst derivation/verification in the source records. It does not mean newly discovered malicious infrastructure. |

## Confidence rubric

Scores are **ordinal evidence-strength labels from 0 to 100, not calibrated probabilities of maliciousness**. Geography, ASN, company name and ping response never increase a score. The strongest applicable documented evidence is shown, with the supporting record IDs; other source roles remain visible.

| Score | Default evidence tier |
|---:|---|
| 0 | Unreviewed CSV input, legitimate shared service or explicitly nonindicative context |
| 10 | Unresolved attribution or a historical master-only passive lead |
| 20 | Passive software/deployment candidate or reference fingerprint |
| 55 | Source-reported historical campaign infrastructure/context |
| 60 | Our exact sample configuration, inspected statically; live operation unverified |
| 70 | Primary source reports the incident or campaign C2 role; present-day activity unverified |

Manual reviewed scores are separately labeled and require a written basis. A rebuild changes enrichment metadata, not the underlying threat assessment merely because an IP now belongs to another network.

A source record can carry a lower `evidence_score_ceiling` with an explicit `evidence_score_ceiling_basis` when its evidence is weaker than the category default. For example, a host-aggregate certificate-name-only lead is capped at10. This field cannot raise a score, override an unresolved-state cap or lower a separate stronger membership for the same IP. Missing, invalid or unexplained ceilings are ignored.

## Data sources and location checks

- [IPtoASN](https://iptoasn.com/): open bulk range-to-AS mappings, licensed [PDDL 1.0](https://opendatacommons.org/licenses/pddl/1-0/). The website describes hourly updates; the actual retrieved file's `Last-Modified` header is retained rather than assuming the dump is current to the lookup second.
- [IP Geolocation by DB-IP](https://db-ip.com): [City Lite](https://db-ip.com/db/download/ip-to-city-lite), monthly, reduced coverage/accuracy, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This repository publishes a transformed matched subset and English labels, with attribution. Approximate hosting locations are not victim locations or attack-time locations.
- [Finite IPinfo cross-checks](../data/enrichment/ipinfo-cross-checks.json): read-only profile review, including existing provider measurements on two reported C2 addresses. No new measurement was initiated. Provider measurement dates and review times remain separate; they do not confirm that a historical C2 address is still malicious.
- [Boundary provenance and limitations](../maps/assets/BOUNDARY-NOTE.md): Natural Earth India point of view, preserved in a pinned local asset. Country/territory labels from IP data are not a blanket statement of diplomatic recognition. The asset is not Survey of India certification.

For optional IPinfo automation, its [official Lite API documentation](https://ipinfo.io/developers/lite-api) describes basic ASN and country/continent data; Lite does not provide city coordinates or logged-in ProbeNet evidence. Use your own token in a local environment variable or GitHub Actions secret and check your plan's use/redistribution terms. Browser sign-in is not an API token and is never scraped by this pipeline. This repository's default bulk pipeline works without that optional service.

## Source-review fields

The overview carries `source_review_states`, supported/unverified record IDs, unresolved scopes and the latest source-review timestamp. Use More filters → Source review to separate original source/artifact proof, retained historical provider observations and unresolved memberships. Mixed memberships remain visible. A new manual IP without reviewed source metadata is unresolved. Review timestamps are separate from observation and enrichment dates.

A manual score can lower the evidence score. It cannot raise an IP above the score supported by reviewed records; requests above that ceiling are retained in the CSV but capped in the generated result. Add reviewed source evidence to justify an increase. Unsourced/manual-only and nonindicative context remain score0.
