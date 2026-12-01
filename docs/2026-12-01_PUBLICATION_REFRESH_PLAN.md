# December publication refresh plan

Date: 1 December 2026. Milestone: `LIVE_VERIFIED`.
D01–D05 DONE. The user accepted both previews and public CVs and explicitly
instructed publication and live language/download verification; all are complete.
See [the candidate review](releases/2026-12-01-publication-review.md) and
[checks](releases/2026-12-01-publication-review-checks.json), followed by the
[deployment report](releases/2026-12-01-publication-deployment.md) and
[live checks](releases/2026-12-01-publication-deployment-checks.json).
Baseline: website commit `5526853f75aa022eaddca3912aad72ab44b8510e`,
with the bilingual content released on 17 November.

The user accepted this plan and requested implementation with proper verification,
both language previews and both updated public CV downloads before publishing.
That review is complete. The current instruction authorises exact-candidate
approval, promotion, commit/push, PR/merge, publication and live verification. Earlier release instructions belong to their
dated candidates. Retain the existing English root, Chinese
`/zh/` page, static generator, design and matching-language CV downloads.

## Findings and proposed changes

Six of the seven declared source fingerprints have changed: EB, PUB, CONTRIB,
EXPORT, CN_CV and CN_WORDING. PROFILE is unchanged. All seven preserved source
snapshots from before the 20 November acceptance update match the website's
17 November fingerprints, providing a reliable comparison baseline.

The substantive change is one paper's progression: S1 was under review at the
website release, recorded as accepted on 20 November, and confirmed published
online on 1 December. The latest status supersedes both earlier website and
intermediate acceptance wording. The dated confirmations are not asserted to be
the journal's exact acceptance or publication dates.

| ID / priority | Current website | Current evidence | Proposed website change |
| --- | --- | --- | --- |
| C01 / required | S1 in the under-review group | EB §§3.5,5.1; PUB/CONTRIB S1: published online in ACS Nano (2026) | Retain S1, set PUBLISHED, place first in the published list, and remove its under-review placement. Count it once. |
| C02 / required | S1 has no year, author list, journal citation or link | Final proof title and ten-author sequence recorded in canonical sources; DOI 10.1021/acsnano.6c13090 | Add the current title, full authors, journal, 2026 and DOI. Use Jack A. Alexander-Webber's current spelling; prepare compact CV author wording. |
| C03 / required | MoS₂ project refers to a co-authored manuscript; Chinese says 审稿中 | Same Raman/PL contribution, now linked to a published output | Revise both project status sentences and output descriptions; add a DOI link. Preserve project dates and personal/collaborator contribution boundaries. |
| C04 / required | English public CV dated 17 November | Current English master/export dated 1 December; recorded four pages; source/PDF/evidence hashes match | Prepare a refreshed public derivative with S1 in published papers and the corrected citation. Preserve established public formatting and content selection. |
| C05 / required | Chinese public CV dated 17 November | Current Chinese source/export includes published S1; recorded two pages; PDF hash matches its current QA record | Prepare a separate refreshed public Chinese derivative. Preserve natural Chinese wording and its reviewed selection; do not substitute the application PDF directly. |
| C06 / required | Old source, translation and PDF review bindings | Six declared inputs and both CV exports changed | Refresh ownership/provenance, affected translation fingerprints, both CV fact/source hashes and manual seven-source calibration. Build one new bilingual candidate. |

Proposed full citation:

> Jinfeng Yang, Ryo Mizuta, Ye Fan, Hao Yu, Greg Chu, Sicheng Li, Shaoliang Guan,
> Xiaofan Lin, Jack A. Alexander-Webber and Stephan Hofmann. “Closed-Loop Crystal
> Layer Writing of Atomically Thin Semiconductor.” ACS Nano (2026).
> [DOI: 10.1021/acsnano.6c13090](https://doi.org/10.1021/acsnano.6c13090).

Suggested project sentences, subject to implementation review:

- English: “This collaborative study is published in ACS Nano (2026).”
- Chinese: “相关合作成果已发表于 ACS Nano（2026年）。”

The project continues to explain Hao's Raman/PL measurements and analysis;
publication does not change responsibility for the growth platform or other
collaborators' measurements. Bibliographic titles and author names retain their
authoritative form in both languages.

The complete inventory becomes five published journal articles, one submitted
tutorial (S2), one first-author manuscript in preparation (P1), and the existing
software entry. No accepted-only paper remains. The associated Nano Letters
correction is not another article. This is a consistency check; the page need
not acquire a new numerical publication-count claim.

## Scope and evidence limits

The baseline comparison found no new degree, employment, research-capability or
scientific-direction facts. PROFILE is byte-identical; the reusable narrative
changes only its date/current S1 status reference. Keep the thesis-submitted,
degree-pending wording, existing research positioning, other output statuses,
portrait captions, language navigation and audience-specific CV choices.

Publication status rests on the canonical applicant confirmation; title, authors
and DOI follow its recorded proof check. Fresh DOI and Cambridge-repository web
opens were unavailable, and a DOI search returned no result in this session.
Exact online-publication date and volume/issue/pages therefore remain unverified.
Journal, year and DOI provide a usable citation without those fields. A later
successful primary-source check may add them; it is not a reason to retain the
superseded under-review status. Do not use 1 December as an exact publication date.

Keep raw proof files, canonical evidence, source diffs, application versions,
private contact details and internal chronology reconciliation in private storage.
Both public PDFs continue to omit telephone numbers and postcodes. Refreshing
source hashes is not public clearance for newly encountered material.

U06 external-profile/indexing work, W07's full accessibility audit, P08 and
installed-watcher migration retain their existing separate states. Manual
bilingual source preparation is available; this refresh needs no watcher change.

## Implementation dependency found during planning

The current adapter cannot yet accept this legitimate online-first citation:

1. `mirrorStatus()` in `scripts/canonical-adapters.mjs` does not recognise the
   evidence bank's exact “Published online” label. A read-only current-source
   calibration probe returns `SOURCE_STATUS_CONFLICT`.
2. After normalising only that label in memory and supplying S1's required
   compact author wording, the same probe returns `CITATION_METADATA` because
   `venue()` requires volume and pages for every published paper.
3. `tests/propagation/workflow-fixture.mjs` also parses published venues using a
   volume/pages-only expression and must support the same online-first case.

Add narrow support for the explicit published-online state and an online-first
venue with verified journal/year/DOI and a complete author list. Preserve rejection
of unknown statuses, contradictory mirrors and unjustified missing metadata.
The public schema already accepts a non-empty journal venue; a schema expansion
or new publication ID is not currently indicated. Retain manual review of the
changed source wording and Chinese derivatives.

## Task checklist and acceptance contract

| Task | Dependencies | State | Deliverable |
| --- | --- | --- | --- |
| D01 — Identify changes and prepare plan | Current canonical sources and released dataset | DONE | This plan, planning checks and master-plan session record |
| D02 — Support online-first records and prepare bilingual content | D01; instruction to implement | DONE | Adapter/fixture support; dated public proposal and ownership register |
| D03 — Refresh both public CVs | D01; instruction to implement; shared facts coordinated with D02 | DONE | Independently reviewed English and Chinese public PDFs and provenance |
| D04 — Build, verify and present candidate | D02, D03 | DONE | Both previews/CVs, verification report and exact candidate hash |
| D05 — Publish and verify live | D04; publication instruction for the reviewed candidate | DONE | PR #8/Pages run 46708157338; LIVE_VERIFIED; both languages and four actual matching CV downloads PASS; deployment report/checks |

### D01 — Evidence comparison and planning

- [x] **D01-A:** Inspect both workspace instructions, clean website status,
  existing decisions/tracker/latest session, seven current sources and both CV
  export entry points; establish an exact historical source baseline.
- [x] **D01-B:** Identify substantive changes, unchanged claims, metadata limits,
  public exposure constraints, affected content and technical dependencies.
- [x] **D01-C:** Validate plan/checks references, task/acceptance coverage and
  documentation-only changes; recheck canonical and protected website hashes.

Evidence: [planning checks](2026-12-01-publication-planning-checks.json).
Fresh PDF rendering, candidate generation, full regression and browser/live
verification are `NOT RUN` for this planning task.

### D02 — Online-first support and bilingual public proposal

- [x] **D02-A:** Recheck canonical evidence; add narrow adapter/fixture handling
  for “Published online” and citations without final pagination. Test valid
  online-first input plus missing required identity fields, unknown statuses and
  contradictory source statuses; keep existing paginated-publication checks.
- [x] **D02-B:** Create a dated proposal/register pair; update C01–C03 and source
  fingerprints. S1 has full authors, year, journal, DOI, `cv_authors` and revised
  EB §5.1 provenance. List S1 first; verify five published articles and one S1.
- [x] **D02-C:** Revise affected English/Chinese S1 and PROJECT-MOS2 wording and
  DOI labels. Refresh affected translation hashes after factual review; unchanged
  translations remain valid. Check all source/translation ownership fields.
- [x] **D02-D:** Verify contribution boundaries, other output statuses and
  qualification events remain consistent; review public exposure. Use separate
  reviewed calibration with all seven sources, preserving the published baseline
  and installed watcher. Do not bypass stale-source or stale-translation holds.

### D03 — Two public CV derivatives

- [x] **D03-A:** Build English and Chinese public derivatives from current
  sources in ignored/private preparation space. Preserve established selection,
  phone/postcode omissions, English running-label removal and per-language
  website links. Canonical sources/application archives remain untouched.
- [x] **D03-B:** Check both PDFs for S1's published grouping, title, DOI and
  personal contribution; retain S2 as submitted and P1 as in preparation wherever
  selected. Reject stale S1 accepted/under-review wording in either language.
- [x] **D03-C:** Visually inspect every page and verify text extraction, fonts,
  glyphs, links, bounds, metadata and privacy. Current source exports report four
  English/two Chinese pages; record actual public page counts after rebuilding.
  Use Poppler for Chinese extraction, accounting for the recorded font-map limit.
- [x] **D03-D:** Record actual derivative dates and independent source/PDF/export
  hashes, refresh both shared-fact bindings and coverage, and bind exact bytes to
  the existing `assets/Hao_Yu_CV.pdf` and `assets/Hao_Yu_CV_CN.pdf` URLs.

### D04 — Candidate verification and review

- [x] **D04-A:** Generate both pages from the proposal; verify schema/ownership,
  deterministic builds, citation grouping/order, HTML/JSON-LD/XML, fragments,
  links and privacy. Run affected regression cases and the full propagation and
  navigation checks. New facts/PDFs must invalidate old candidate approval.
- [x] **D04-B:** Serve both pages under `/hao-yu-website/`; test ordinary page
  URLs, all assets and actual language-matched CV downloads against reviewed
  hashes. Check both languages at 375/768/1440 CSS pixels and 200% zoom, including
  keyboard/skip/menu, language switching, refresh/history, no JS and reduced
  motion. Inspect the longer S1 author list and Chinese wrapping.
- [x] **D04-C:** Recheck source/input fingerprints and public-file exposure;
  present both previews and both public PDFs with the change/verification report.
  Mark `READY_TO_PUBLISH` only after required local checks pass; record unavailable
  checks as `NOT RUN`. A ready local candidate is not `LIVE_VERIFIED`.

### D05 — Publication and live verification

- [x] **D05-A:** On applicable release instruction, approve the exact reviewed
  candidate, recheck inputs/hosting and deliver through the existing GitHub Pages
  main/root route using the established promotion/PR/deployment workflow. Promote
  the matching reviewed ownership register separately and validate the pair;
  the `promote` command copies visitor files and dataset, not that register.
- [x] **D05-B:** Verify the deployed revision, both pages, language switch,
  metadata/assets and actual PDF download hashes; check the new DOI destination
  separately and record retrieval limits honestly.
- [x] **D05-C:** Record actual deployment evidence and remaining work; mark
  `LIVE_VERIFIED` only after the required live checks pass.

## Integration and verification map

Content work belongs in a new dated proposal under `content/proposals/`, with
its matching ownership register. Release preparation promotes `content/site.json`
and separately copies its register to `schemas/field-ownership.json`; generated `index.html` and `zh/index.html`
are not edited independently. Review `presentation.cv_document`,
`presentation.cv_document_zh`, S1/PROJECT-MOS2 and their locale records together.
Only sanitised public PDFs enter dated `build-resources/public-cv/` storage.
Add a dated mapping entry to `docs/CONTENT_SOURCE_MAP.md`; preserve its earlier
coverage counts and descriptions as historical records.

Use the manual `calibrate` / `prepare` route documented in [README](../README.md)
and [the propagation plan](CONTENT_PROPAGATION_PLAN.md), with isolated review
state outside both repositories, separate from installed-watcher state, and all
seven declared sources. Verify that the root dataset is the last published
inventory before initialising state. Calibrate from the reviewed current proposal;
new state independently seeds its published baseline from that root dataset,
while refresh preserves an existing published baseline. Do not try to calibrate
the old released source fingerprints against changed current inputs. Validate
the proposed ownership register separately; it is not a CLI argument.

The following templates describe the implemented workflow. Exact commands,
results and runtime details are in the candidate review:

```powershell
npm --silent run workflow -- calibrate --source-root "<canonical-root>" --state-root "<private-state>" --data "<reviewed-proposal.json>" --refresh-reviewed-calibration
npm --silent run workflow -- prepare --source-root "<canonical-root>" --state-root "<private-state>" --release-date YYYY-MM-DD
node --test --test-concurrency=1 tests/propagation/adapters.test.mjs tests/propagation/localisation.test.mjs tests/propagation/bilingual-cv.test.mjs
npm run test:propagation
```

`prepare` already runs candidate HTML/content/navigation/project-path HTTP,
both-PDF and both-locale browser checks. Inspect its results and screenshots;
rerun affected checks after changes or failures, without duplicating unchanged
passing runs. `npm run check` checks promoted root files; candidate validation
must use the actual candidate directory/data via `check-candidate.mjs`. Perform
external link checks separately; blocked destinations remain inconclusive.
Use the available approved browser route and visually inspect every PDF page.
For technical readiness before user approval, use the existing exported
`gate({...options, requireApproval:false})` check; the CLI has no corresponding
flag and its `gate` command requires approval. Do not invent an approval record.
Use `verify-live` only after an authorised deployment. Record exact commands,
counts and evidence then; historical passing counts do not verify this release.

D02–D04 are complete with acceptance evidence in the candidate review. D05-A–C
are complete: PR #8, successful Pages run 46708157338, full live bilingual browser
matrix and four actual matching CV downloads PASS. Post-promotion regression
suite 102/102 PASS, zero skips. Exact commands, hashes, limitations and evidence
are in the deployment report/checks; no release dependency remains. Exact online
date and pagination remain omitted.
