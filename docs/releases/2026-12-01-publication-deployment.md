# December publication deployment

Date: 1 December 2026. State: `LIVE_VERIFIED`. D01–D05 complete.

The user reviewed both language previews and updated public CVs, then explicitly
requested publication and live site, language-switch and matching-download checks.
That decision was recorded against candidate
`ebf084e053a4f9419a74a91abcf0881e21a79531ff582e3856bba0913a5fe174`.
The approved files were promoted without rebuilding, with their matching
426-field ownership register. Private rollback dry-run: `ROLLBACK_CHECKED`.

[PR #8](https://github.com/barry063/hao-yu-website/pull/8) merged exact head
`a71f654b23e5f6b8934d8a513456898ef0584c03` into
`32b31743da695e2a95286d316d6471031fde2b7d`.
[Pages run 46708157338](https://github.com/barry063/hao-yu-website/actions/runs/46708157338)
completed successfully on the existing main/root hosting route. Connector write
access was unavailable; the authorised CLI fallback used the configured Git
credential only in process memory.

## Live results

| Check | Actual result |
| --- | --- |
| Deployed revision, Pages settings and candidate | PASS; checked before and after browser verification |
| Committed dataset and thirteen visitor outputs | PASS; twelve served resources plus committed `.nojekyll` |
| Both ordinary page URLs | HTTP 200; exact deployed HTML bytes match |
| English/Chinese at 375, 768 and 1440 px | PASS; keyboard, skip link, mobile menu, focus, section anchors, language switching, refresh and browser history |
| Both languages at native 200% zoom | PASS; no horizontal overflow |
| Reduced motion and JavaScript disabled | PASS in both languages |
| Four actual CV button downloads | PASS; English and Chinese at desktop/mobile widths, correct filenames and exact reviewed PDF hashes |
| Direct ordinary PDF URLs | HTTP 200, PDF content type and exact reviewed bytes |
| Switching at the CV section | PASS in both directions; destination retains the section and offers its matching CV |
| Live screenshots | PASS; both languages, hero/publications/MoS₂/CV sections at desktop/mobile widths |
| JavaScript errors | None in the actual-download runs |

Live English: <https://barry063.github.io/hao-yu-website/>.
Live Chinese: <https://barry063.github.io/hao-yu-website/zh/>.

| Public download | Pages | SHA-256 |
| --- | --- | --- |
| [English CV](https://barry063.github.io/hao-yu-website/assets/Hao_Yu_CV.pdf) | 4 | `bcfa64686d35d3d8c10dac3c707aeb1c9ae9250d29a53d51c5cf661fe71e6c80` |
| [Chinese CV](https://barry063.github.io/hao-yu-website/assets/Hao_Yu_CV_CN.pdf) | 2 | `4d1c3760f7255f0cad89e73fbbe9b3f7176428593b4878829adf9b3001c239e1` |

## Verification and resolved attempts

- `npm run check`: both HTML pages, content/metadata/XML and seven navigation
  tests PASS. `npm run test:propagation`: 102/102 PASS, zero failures/skips.
  The first promoted-root run found five historical unpublished-S1 fixture
  assumptions. Test-only corrections use frozen unpublished data for acceptance
  transitions and add a regression rejecting published DOI loss. Independent
  fixture review and candidate-byte comparison PASS.
- `node tmp/qa/2026-12-01-release/verify-live.mjs`: `LIVE_VERIFIED` for the
  deployment above, including the full bilingual browser matrix. The app browser
  connection was unavailable; the existing isolated Chrome 158 workflow passed.
- `node tmp/qa/2026-12-01-release/live-downloads.mjs`: four actual downloads
  PASS. The initial raw candidate HTML comparison exposed Git's CRLF-to-LF
  conversion. The final check compares live bytes exactly to committed HTML and
  proves that committed HTML differs from the approved candidate only by this
  text conversion. PDF checks always compare exact raw bytes.
- Ten canonical source/export fingerprints remain unchanged. Seven sources,
  49 build/runtime inputs and thirteen outputs were checked before promotion;
  the reviewed dataset/register pair and public exposure checks passed.
- Fresh DOI request resolves to the ACS publisher article URL, which returns
  HTTP 403. Publisher retrieval remains `INCONCLUSIVE`; this is not a verified
  publisher-page content check. Bibliography remains grounded in the reviewed
  canonical evidence. Full accessibility audit: `NOT RUN`.

Public machine evidence:
[deployment checks](2026-12-01-publication-deployment-checks.json).
Detailed logs, screenshots, actual-download PDFs and the final documentation
revision check are in ignored `tmp/qa/2026-12-01-release/`; approval, rollback and
publication state remain private. No private evidence bank was committed.

A documentation-only follow-up records this successful content deployment and
receives a final Pages/candidate check. No release task remains. U06 external
indexing/profile access, W07/P08 and watcher migration remain separate; the
installed watcher and canonical sources are unchanged.
