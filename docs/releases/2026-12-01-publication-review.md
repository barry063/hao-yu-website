# December publication refresh — candidate review

Date: 1 December 2026. D02–D04 DONE. Local milestone: `READY_TO_PUBLISH`.
Workflow state: `READY_FOR_REVIEW`. Publication and live verification: `NOT RUN`.

The user requested implementation with proper verification and both language
versions/CV downloads shown before publication. This candidate is prepared on
local branch `content/publication-refresh-2026-12-01`, from `5526853`. Existing
planning changes were preserved. No real promotion, approval, commit, push or
deployment was performed.

Exact candidate:
`ebf084e053a4f9419a74a91abcf0881e21a79531ff582e3856bba0913a5fe174`.

## Review links

| Language | Local website preview | Reviewed public PDF |
| --- | --- | --- |
| English | [English page](http://127.0.0.1:4173/hao-yu-website/) | [Four-page English CV](../../build-resources/public-cv/2026-12-01/Hao_Yu_CV.pdf) |
| 简体中文 | [中文页面](http://127.0.0.1:4173/hao-yu-website/zh/) | [两页中文简历](../../build-resources/public-cv/2026-12-01/Hao_Yu_CV_CN.pdf) |

The preview server exposes the exact candidate's visitor files. Its local links
depend on that server remaining available; the two PDF files are also retained
as separately reviewed public resources. Local operator/runtime records and
screenshots are in ignored `tmp/qa/2026-12-01-publication/` storage.

## Delivered changes

- S1 is first among five published articles, with the current title, all ten
  authors, ACS Nano, year 2026 and DOI 10.1021/acsnano.6c13090. Its stable ID is
  retained and it appears once in each language's output list.
- Both MoS₂ project cards now describe the published collaboration and link to
  its DOI. Personal Raman/PL contribution and collaborator boundaries remain
  unchanged. Only S1 and PROJECT-MOS2 required new Chinese translation review.
- Both public CVs are dated 1 December. The English derivative remains four
  pages; the independently selected Chinese derivative remains two pages.
  Existing public privacy, formatting and audience choices were preserved.
- S2 remains submitted and P1 remains in preparation. Thesis submission remains
  distinct from degree award. Exact online-publication date and final pagination
  are omitted because they remain unverified in the canonical records.
- The adapter accepts the exact Published online mirror and an explicitly
  declared online-first publication without final pagination. It still rejects
  unknown/conflicting statuses, missing citation identity and partial metadata.
  Test fixtures and legacy assertions now accommodate this publication state.

The proposal/register pair covers 426 fields. Seven current sources reproduce
the reviewed proposal exactly. The released dataset/register, fifteen protected
root files and ten canonical source/export fingerprints remain unchanged.
The candidate binds 49 inputs and thirteen visitor files. Only five visitor
outputs differ from the released site: both HTML pages, both PDFs and sitemap.

## Acceptance evidence

| Acceptance | Checks and actual result | Evidence |
| --- | --- | --- |
| D02-A | Seven new online-first adapter tests plus existing adapter cases: 13/13 PASS. Valid online-first/paginated cases and invalid identity/status/pagination/editorial changes tested | `online-publication.test.mjs`, adapter log and final full-suite log |
| D02-B–D | Current-source/calibration equality, schema, 426-field ownership, S1 order/count/citation, other records unchanged, two renewed translation bindings and public-only proposal PASS | Dated proposal/register; content/proposal checks; three new publication-refresh tests |
| D03-A–D | All four English and two Chinese PDF pages rendered and visually inspected; final builds have zero warnings; fonts embedded; text/status/links/privacy/bounds and both exact candidate validators PASS | Dated public PDFs; per-language QA and descriptors; immutable candidate checks |
| D04-A | Full propagation suite 101/101 PASS, zero skips; both-page HTML/content/XML and navigation/project-path HTTP checks PASS; repeated actual candidate build has thirteen identical hashes | `propagation.log`, candidate review and `integrity.json` |
| D04-B | Both locales at 375/768/1440 px and native 200% zoom; keyboard/skip/menu/focus, fragments, language switching/history, reduced motion and no JS PASS. Desktop/mobile actual CV download clicks (four) and direct download hashes PASS | Candidate browser evidence; final preview checks; inspected screenshots |
| D04-C | Exact technical gate with `requireApproval:false`, source/input/runtime/policy/baseline preservation, public exposure and whitespace checks PASS. No approval record exists | Integrity/checks record; final diff review |

See [the machine-readable evidence](2026-12-01-publication-review-checks.json).
Every final PDF page was inspected, along with desktop/mobile and 200% zoom
screenshots in each language. S1's long author list and citation wrap cleanly;
the published heading shows five, without overlap or horizontal clipping.

## Commands and resolved environment issues

The main commands were run with the local runtime configuration recorded in the
ignored QA directory:

```text
node --test --test-concurrency=1 tests/propagation/adapters.test.mjs tests/propagation/online-publication.test.mjs
npm run test:propagation
npm --silent run workflow -- calibrate --source-root <canonical-root> --state-root <separate-private-state> --data content/proposals/2026-12-01.json --refresh-reviewed-calibration
npm --silent run workflow -- prepare --source-root <canonical-root> --state-root <separate-private-state> --release-date 2026-12-01
node tmp/qa/2026-12-01-publication/preview-review.mjs
node tmp/qa/2026-12-01-publication/final-integrity.mjs
node scripts/check-links.mjs <candidate-visitor> <candidate-data>
git diff --check
```

Initial preparation correctly stopped when bundled Pillow 13.0.0 differed from
the project's required 12.3.0. Installed the existing pinned version in an
isolated ignored dependency directory; no shared dependency or project pin was
changed. Initial sandboxed HTTP validation also stopped with loopback EACCES.
The same local checks passed under the automatically approved runtime permission.
The app browser connection could not initialise; the existing isolated Chrome
158.0.8127.38 workflow ran successfully. No user browser profile was used.

External links: eight PASS, six INCONCLUSIVE, zero confirmed failures. The new
DOI resolves to the ACS article destination, but ACS returns HTTP 403 to the
automated client. Other inconclusive results are publisher HTTP 403 and LinkedIn
HTTP 999 responses. These are not claimed as successful page-content checks or
new bibliographic verification. Full accessibility audit and live-site checks
remain `NOT RUN`.

## Handoff

D01–D04 are complete. D05 awaits the user's review and publication instruction
for this exact candidate. No technical candidate dependency remains. Keep the
separate private operator state and published baseline for that release; use
its locator/runtime files in ignored QA storage. Promote the matching ownership
register separately when the dataset is promoted. Recheck sources and the gate
before publication; any input change requires a fresh candidate/review.

U06 indexing/profile work, W07/P08 and installed-watcher migration remain
separate from this content release.
