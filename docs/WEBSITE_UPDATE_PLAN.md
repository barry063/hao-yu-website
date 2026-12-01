# Website update plan and verification contract

Created: 5 October 2026. Baseline: website commit `2c3ba49`.
Plan version: 1.18. Release-1 milestone: `LIVE_CONTENT_VERIFIED_BROWSER_QA_DEFERRED`.
Workflow milestone: `P01_P06_COMPLETE_LIVE_VERIFIED`.
Watcher milestone: `P07_COMPLETE_INSTALLED_VERIFIED`.
November content milestone: `LIVE_VERIFIED`; N01–N04 DONE.

1 December publication-refresh milestone: `LIVE_VERIFIED`;
D01–D05 DONE. The user accepted both previews and CVs and said:
“Looks good. Please publish both language versions and the updated CVs, then
verify the live site, language switching and matching CV downloads.” This
supplies exact-candidate approval, promotion, commit/push, PR/merge, publication
through the existing GitHub Pages main/root route and live verification.
Candidate: `ebf084e053a4f9419a74a91abcf0881e21a79531ff582e3856bba0913a5fe174`.
See [the December candidate review](releases/2026-12-01-publication-review.md),
[checks](releases/2026-12-01-publication-review-checks.json) and
[publication refresh plan](2026-12-01_PUBLICATION_REFRESH_PLAN.md).
Publication and live evidence: [deployment report](releases/2026-12-01-publication-deployment.md)
and [checks](releases/2026-12-01-publication-deployment-checks.json).
The earlier preview-only boundary is historical; review is complete.

17 November bilingual milestone: `LIVE_VERIFIED`; L01–L07 DONE.
Both language versions and their matching CV downloads passed live verification.
See [the deployment report](releases/2026-11-17-bilingual-deployment.md) and
[checks](releases/2026-11-17-bilingual-deployment-checks.json).
17 November release instruction (fulfilled): the user accepted the revised previews and said,
“Looks good now. Please publish both language versions and verify that the live
website switches languages correctly and offers the right CV download for each
version.” This authorises exact-candidate approval, promotion, commit, push,
PR/merge and publication through the existing GitHub Pages main/root route.
The earlier preview-only boundary below is historical; the review is complete.
The user accepted both CVs and requested descriptive photo captions in both
languages and natural, professional, friendly Chinese writing across the page,
instead of literal translation. Preserve the accepted PDF bytes, revise the
website wording and repeat affected checks before presenting a new candidate.
The user requested a tangible plan first for English and
Chinese website versions, with each page offering only its matching-language CV.
See [the bilingual plan and checklist](2026-11-17_BILINGUAL_WEBSITE_PLAN.md) and
[planning checks](2026-11-17-bilingual-planning-checks.json). Proposed defaults:
17 November released candidate: `16ed68b83b58b8899e5c618ca6a90e04701a8efbb9f2f08830f12452ce5cf45b`.
See [the editorial review](releases/2026-11-17-bilingual-editorial-review.md) and
[checks](releases/2026-11-17-bilingual-editorial-review-checks.json).
English at the existing root, Simplified Chinese at `/zh/`, an English/中文
selector, and separately reviewed public CV derivatives. The user subsequently
approved implementation with proper verification and requested both language
previews and CV downloads before publishing. That review is complete and the
current publication instruction has been fulfilled. Previous publication
instructions apply to their dated releases.

12 November release milestone: `LIVE_VERIFIED`;
U01–U05 DONE; U06 IN_PROGRESS for public checks.
After reviewing the candidate, the user explicitly instructed: “Looks good.
Please publish the website updates and refreshed CV, then verify the live site.”
This authorises exact-candidate approval, promotion, commit, push, PR/merge,
publication through the existing GitHub Pages main/root route and live verification.
The previous instruction required implementation and preview before publication;
that review step is complete. PR #6 is merged, deployed and live verified. See
the [12 November deployment report](releases/2026-11-12-deployment.md).
See the [12 November candidate review](releases/2026-11-12-content-seo-review.md)
and [verification checks](releases/2026-11-12-content-seo-review-checks.json).

Previous planning instruction: the user reported an updated evidence bank and requested a change
plan plus assessment of external search-discovery suggestions. That session
reconciled evidence, proposed content/CV and metadata changes,
and recorded the implementation and verification sequence. See
[the 12 November plan](2026-11-12_CONTENT_AND_DISCOVERY_PLAN.md) and
[planning checks](2026-11-12-planning-checks.json). Prior release authority and
LIVE_VERIFIED statements below apply to their dated candidates. Search Console
and external profile work are separate from website release verification.

Previous release instruction, 6 November 2026: after delivery of the checked
candidate and identification of N04 as the remaining publication step, the user
said “ok, now let's proceed to the next round”. Proceed with exact-candidate
approval, PR delivery, merge/publication and live verification through the existing
GitHub Pages main/root route. N04 is DONE: PR #5 merged, deployed and verified.
See [the November deployment report](releases/2026-11-06-deployment.md).

Previous implementation instruction, 6 November 2026: the user requested implementation
of the content update and selected the newly refreshed four-page master CV as
the public download. Remove its running “Academic CV” label; the user separately
confirmed removal of the mobile number. Preserve the master files and other CV
content. Local candidate preparation/verification is authorised; no new commit,
push or publication instruction has been given. N02/N03 are complete:
`READY_TO_PUBLISH` locally, `READY_FOR_REVIEW` in the workflow. See the
[November verification report](releases/2026-11-06-content-review.md).
See [the November content plan](2026-11-06_CONTENT_REFRESH_PLAN.md) for the source
comparison, proposed wording, C01–C11 change map and N01–N04 sequence. Earlier
authority and LIVE_VERIFIED statements below remain tied to their dated releases.

Current content review, 20 October 2026: `LIVE_VERIFIED`.
PR #4 was manually rebased and merged by the user. Deployment of `80d8516`
passed exact-candidate live verification; R01–R03 are complete.
The user subsequently confirmed the manual check and instructed "create PR and
approve it". Approval of the exact reviewed candidate is recorded; prepare,
commit and push its release files on a dedicated PR branch and attempt the
requested GitHub review. Merge and live deployment are separate from this PR
delivery instruction.
The user requested review and revision after updating the Evidence Bank on
19 October. Prepare and verify a public-only page/CV candidate using the existing
workflow. This authorises local content work; historical release approvals apply
only to their recorded candidates. Preserve the released root dataset and visitor
files until the revised candidate receives release authority. Do not change
canonical records or the installed watcher as part of this content review.

## Objective

Update Hao Yu's existing academic website from the canonical CV infrastructure,
so visitors can understand the current research identity, inspect research outputs
and contributions, find professional profiles and download an approved public CV.
Make subsequent updates repeatable, with evidence for factual claims and checks
for the rendered site.

This document authorises no external action by itself. On 5 October 2026 the user
requested implementation of the modifications. Local implementation is now in
scope. The user subsequently confirmed the browser preview and explicitly
requested publication of today's changes. Commit, push and live verification of
release 1 were authorised and completed. The user has since verified the update
and requested an actionable one-edit propagation plan, then explicitly authorised
committing and pushing that documentation to `main`. Workflow implementation and
future publication of changed visitor content require their own instructions.
See [CONTENT_PROPAGATION_PLAN.md](CONTENT_PROPAGATION_PLAN.md) for P01–P08, their
dependencies, acceptance targets and the review/publication boundary.

Current instruction, 5 October 2026: local P01–P02 implementation on a separate
branch, with verification/progress records and unchanged canonical CV files.
The user subsequently authorised committing and pushing this checkpoint to the
implementation branch before P03–P06. No merge to main, publication, canonical
edits or watcher is authorised by this checkpoint action.

## Baseline and source map

At the original baseline, the website contained `index.html`, `styles.css`,
`script.js`, metadata files and assets, without a build step or automated validation.
Release 1 added a public JSON inventory, automated checks and a public CV builder;
HTML content still has no generator and remains maintained separately. The
separate CV workspace is named `0 Core CV Infra`;
locate it among the provided workspace roots rather than hard-coding a user's
machine path into a public build.

Read the CV workspace's `AGENTS.md`. Use these sources in order:

| Source relative to the CV workspace | Role |
| --- | --- |
| `1 Master Academic CV/Evidence_Bank.md` | Canonical biographical facts, project evidence, dates, contribution boundaries and holds |
| Verified primary records referenced there | Resolve factual details and scientific claims |
| `4 Publication list/Master_Publication_List.md` and `Publication_Contributions.json` | Bibliographic metadata, output status and contribution records; reconcile conflicts with the evidence bank |
| `3 Research Profile/Hao_Yu_Application_Evidence_Wording.md` | Concise formulations, subject to the underlying factual evidence |
| `6 Modular Research Directions/Reusable_Application_Narratives.md` | Future interests, clearly described as directions rather than achieved results |
| `1 Master Academic CV/main.tex` and `Current_Export_Record.json` | CV derivative and export provenance, not automatic approval to publish |

If sources conflict, record the conflict and withhold the disputed claim until
resolved. Do not treat polished wording or a prior application as verification.

The 1 October 2026 export record classifies its PDF as an internal review export
with visible VERIFY markers. This is a release dependency for the CV task. Recheck
the record before implementation; do not assume that this snapshot remains current.

## Decisions and defaults

These defaults allow preparation to proceed. Record any user changes below.

| Decision | Working default | Evidence or finalisation condition |
| --- | --- | --- |
| Primary audience | Academic collaborators and postdoctoral hosts; concise industry/commercial experience remains visible | Based on the existing academic site and CV infrastructure |
| Hosting and canonical URL | GitHub Pages at `https://barry063.github.io/hao-yu-website/` | Matches the repository origin, existing README live URL and canonical evidence-bank website; inspect actual hosting when release is in scope |
| Architecture | Retain a single static page for release 1; small static generator for release 2 | No framework migration required |
| Research emphasis | CSS/vapour-phase synthesis, low-dimensional oxides/TMDs, source–transport–growth, spectroscopy and Python analysis | Recheck current evidence before drafting |
| Status wording | PhD researcher in Engineering; thesis submitted 30 September 2026 | Applicant-confirmed record; viva/award remain separate milestones |
| Contact privacy | Email, Cambridge location and professional links; omit phone and postcode from the revised public page and public CV by default | Record any different user preference |
| Unpublished work | Separate status groups; use only titles/contributions cleared for public description | Omit provisional author lists, submission reference numbers and nonpublic results |
| InnoAngel experience | Concise role/programme and sector summary | Exclude named companies, founder interviews and diligence details pending clearance |
| Headshot | Optimise the existing image; replacement is optional | No replacement photograph is required to complete the update |

Decision record, 5 October 2026: proceeding with the existing defaults. A new
public CV was prepared from reviewed public records, resolving the internal-export
dependency without modifying canonical master files. The content inventory is
JSON and precedes the later HTML-generation phase; HTML remains directly editable.

Release decision, 5 October 2026: user confirmed the browser preview and requested
publication before discussing the content generator. For this release, accept the
user's manual preview confirmation and the passing local checks as the release
gate. Defer the detailed automated viewport/accessibility matrix, which was not
performed. This changes today's gate; it does not convert NOT RUN checks into PASS.

Workflow decision, 5 October 2026: source changes should prepare a public-safe
proposal, not publish automatically. Implement the shared generator and local
canonical bridge before considering an opt-in watcher. Bind review to an exact
candidate; subsequent changes invalidate approval. Keep the evidence bank private
and authoritative; do not create a competing factual record. The latest request
is to version and push the planning baseline only. P01–P06 describe the core implementation/release sequence;
P07/P08 are optional extensions. The release-1 browser exception is not a standing
exception for generated releases.

Continuation decision, 6 October 2026: user reports merged/rebased P01/P02 and
manual website verification and requests P03–P06. Continue on a separate local
branch, preserving canonical CV files. Prepare the concrete candidate before
requesting exact release approval; no watcher/hosting migration is included.
The current P-task tracker supersedes earlier checkpoint-only scope statements.

Release instruction, 6 October 2026: the user clarified that "ok so should we
publish now?" was an instruction to push/create a PR and publish the candidate
already discussed. Proceed with candidate
`a43d917ca7f32dd605a2d4dcd60bad40db468d42078828f015a8d94306265e48`
at `https://barry063.github.io/hao-yu-website/`, using the existing main/root
Pages route. The clarification supplies current release authority; the user does
not need to repeat the full hash. Record their statement in private approval state,
create a PR, merge the release, and verify the actual deployment. Canonical files
remain unchanged; no watcher or hosting migration is included.

P07 instruction, 6 October 2026: after checking the saved plan, the user requested
"Carry out the plan with proper verification tests". This invokes the agreed local
implementation, private-state copy and tested per-user sign-in installation.
Work on `implementation/p07`; preserve canonical and released visitor files.
Commit/push/publication and P08 are outside this instruction. The user agreed to
perform sleep/wake and sign-out/sign-in after the idle measurement. Record actual
results before completing P07; prior publication authority is not reused here.

P07 delivery instruction, 6 October 2026: after accepting the completed watcher,
the user asked to push/publish the branch or create a PR. Proceed with a commit
and push of the verified `implementation/p07` changes and an open PR to `main`.
The PR is the selected review checkpoint; merge and Pages deployment are not
performed by this instruction. Recheck public exposure and source/output integrity
before delivery. Visitor content and canonical files remain unchanged.

## Public page target

The page should follow this order: hero and profile links; concise research profile;
selected research; research outputs; experience; education and selected honours;
contact and CV. Keep useful existing fragment IDs or provide compatible anchors.

Selected research should prioritise CSS oxide/sulphide growth, NaCl-assisted WS2,
the Raman/PL contribution to closed-loop MoS2 writing, RamanPL_2D, and a compressed
earlier photonic-resonance project. Describe each with a scientific problem,
personal contribution, supported result and relevant output link. Older projects
and lengthy leadership histories can move out of the main narrative into the CV.

## Task tracker

States: `NOT_STARTED`, `IN_PROGRESS`, `BLOCKED`, `DONE`, `DEFERRED`.
`BLOCKED` needs a specific missing dependency. `DEFERRED` needs a documented scope
decision. `DONE` requires every listed acceptance criterion to pass with evidence.

| ID | Task | Dependencies | State | Evidence / issue |
| --- | --- | --- | --- | --- |
| W01 | Reconcile sources and create public-content inventory | None | DONE | content/site.json; docs/CONTENT_DECISIONS.md; release-1 report |
| W02 | Correct factual content, links and site identity | W01 | DONE | Canonical/profile/status/stale-content checks pass |
| W03 | Rewrite page narrative and research hierarchy | W01, W02 | DONE | Five selected research entries; editorial review and fragment checks pass |
| W04 | Align research outputs and contributions | W01, W03 | DONE | Four articles, correction, distinct manuscript groups, software; source review |
| W05 | Update experience, education and honours | W01, W03 | DONE | InnoAngel and submitted thesis added; unresolved claims omitted |
| W06 | Prepare approved CV and optimise assets | W01 | DONE | New two-page public derivative inspected; CV/portrait/OG hashes in report |
| W07 | Accessibility and responsive behaviour | W03, W04, W05 | DEFERRED | User accepted browser preview; detailed automated UI matrix deferred for this release; regressions pass |
| W08 | Verify release 1 locally | W02–W07 | DONE | Passing local checks plus user-confirmed preview accepted for today's release; remaining audit gaps documented |
| W09 | Publish and verify release 1 | W08; deployment authority | DONE | Release 4537e5e deployed successfully; all nine live visitor files match; deployment report records amended gate and deferred browser QA |
| W10 | Introduce repeatable content build and validation | W08; initial refresh accepted; implementation instruction | DONE | P01–P05 verified; 31 regressions, real-source NO_CHANGE, immutable review/gate and operator guide; 2026-10-06 acceptance report |
| W11 | Verify release 2 and document routine updates | W10; publication authority for live checks | DONE | W11-A/B/C and P06-A–D verified; PR #2 merged, Pages run 37454512658 successful, exact live assets/PDF/browser PASS; release-2 deployment report |
| R01 | Review 19 October evidence and revise public wording | Current canonical sources | DONE | content/proposals/2026-10-20.json; W01-A–D, W02-C/D, W03-A/C, W04-C/E PASS; 20 October content-review report |
| R02 | Build and verify revised page and public CV | R01 | DONE | W06-A/B, W08-A/B/D/E PASS; two-page PDF visual review, browser widths/keyboard/zoom and 199-field coverage; report/checks JSON |
| R03 | Publish and verify revised candidate | R02; current release authority | DONE | User merged PR #4; W09-A–C PASS at 80d8516; Pages run 39403364494 and 2026-10-20 deployment checks |
| N01 | Track November evidence changes and propose content updates | Current sources and released inventory | DONE | N01-A–C PASS; November content plan and planning-checks JSON; planning only |
| N02 | Prepare November public content candidate | N01; instruction to implement | DONE | November proposal; source/claim/privacy review PASS; latest Oxford/poster evidence and 232-field coverage |
| N03 | Generate and verify November website and public CV | N02 | DONE | W06/W08/P05-D checks PASS; four-page master derivative, 58 regressions plus 18 affected checks; November verification report |
| N04 | Deliver/publish and verify November candidate | N03; applicable release authority | DONE | W09-A–C and P06 exact-release checks PASS; PR #5 merged at b14bb3e; Pages run 42274214563; November deployment report/checks |
| U01 | Review 12 November evidence and search-discovery suggestions; prepare plan | Current sources and released dataset | DONE | U01-A–D; 12 November content/discovery plan and planning-checks JSON |
| U02 | Prepare refreshed records, S2 adapter support and public master CV | Implementation instruction | DONE | W01/W02/W04/W06 PASS; submitted-only S2, bounded photonics, 242 fields and reviewed four-page PDF; 12 November report |
| U03 | Implement title, ProfilePage and Cambridge identity link | Implementation instruction; U02 CV/link coordination | DONE | Title/social parity, nested Person, stable IDs, escaping, verified Cambridge identity and CV link PASS |
| U04 | Verify final content/discovery candidate | U02, U03 | DONE | 68/68 regressions; W08/P05 HTTP/PDF/browser checks and exact candidate gate PASS; 12 November report/checks |
| U05 | Deliver/publish and verify candidate | U04; applicable release authority | DONE | PR #6 merged; Pages run 43279729491; exact-candidate LIVE_VERIFIED; deployment report/checks |
| U06 | Confirm indexing and external-profile backlinks | Search Console/property and external editor access | IN_PROGRESS | Cambridge identity HTTP200 and exact homepage-link absence checked; host robots HTTP404; Search Console and external edits NOT RUN |
| L01 | Review current EN/CN sources and prepare bilingual checklist | Current sources and existing workflow | DONE | L01-A–C PASS; 17 November bilingual plan and planning-checks JSON; planning only |
| L02 | Prepare reviewed bilingual public content and locale contract | L01; implementation instruction | DONE | L02-A–D PASS: 37 translations, shared facts, 420 fields; bilingual review report/checks |
| L03 | Prepare independently reviewed EN/CN public CVs | L01; implementation instruction; L02 fact coordination | DONE | L03-A–D PASS: four-page EN/two-page CN; six pages visually reviewed; exact PDF checks |
| L04 | Generate both pages, language switch and metadata | L02 contract; L03 final download bindings | DONE | L04-A–E PASS: both routes, selector/downloads, localised metadata and social cards |
| L05 | Extend bilingual candidate, validation and release workflow | L02 contract; L03/L04 interfaces | DONE | L05-A–E PASS: both PDFs/pages, exact gate, first-release rollback, seven-source manual preparation |
| L06 | Verify and present bilingual candidate | L02–L05 | DONE | L06-A–D PASS: 90/90 full plus 22/22 affected tests, both-locale browser/PDF/project-path checks; bilingual report |
| L07 | Publish and verify both versions | L06; applicable release authority | DONE | L07-A–C PASS; PR #7, successful Pages deployment, both live languages and actual matching CV downloads; 17 November deployment report |
| D01 | Identify post-release CV infrastructure changes and prepare publication plan | Current sources and released dataset | DONE | D01-A–C PASS; 1 December publication plan/checks; exact seven-source historical baseline, six changed sources |
| D02 | Support online-first records and prepare bilingual content | D01; implementation instruction | DONE | D02-A–D PASS; exact online-first mirrors/venue, full S1 citation, both project cards, 426-field coverage and seven-source calibration; December review |
| D03 | Refresh both public CVs | D01; implementation instruction; D02 shared-fact coordination | DONE | D03-A–D PASS; four EN/two CN pages visually inspected; exact PDF/status/privacy/link/source/fact checks; December review |
| D04 | Build, verify and present December candidate | D02, D03 | DONE | D04-A–C PASS; 101/101 regressions; both-locale browser/download/project-path checks; exact technical gate and repeat-build hashes; December review |
| D05 | Publish and verify December candidate | D04; applicable release authority | DONE | PR #8/Pages run 46708157338; LIVE_VERIFIED; both languages and four actual matching CV downloads PASS; deployment report/checks |

## Acceptance criteria

### W01 — Reconcile sources and create public-content inventory

- W01-A: Record source revision or SHA-256 and review date for every source used.
- W01-B: Inventory all public claims by stable ID and destination section. Each has
  exact wording, source section/record ID, evidence status, publication visibility
  and review date. Record omissions and unresolved conflicts explicitly.
- W01-C: Separate `VERIFIED`, `APPLICANT_CONFIRMED`, `VERIFY` and `REJECT` evidence
  from visibility (`PUBLIC`, `HOLD`, `PRIVATE`). Applicant-confirmed claims can be
  used within their recorded limits; they must not become institutional proof.
- W01-D: Establish public-safe wording for the profile, thesis status, output
  inventory and methods. Audit the inventory for confidential content before it
  becomes a tracked repository file. Keep sensitive supporting records in the
  private CV workspace; only safe source references belong in the public repo.

### W02 — Correct factual content, links and site identity

- W02-A: Canonical URL, OG URL/image, Twitter image, Person JSON-LD, sitemap,
  robots sitemap and README all use the selected site URL consistently. The footer
  source link points to `https://github.com/barry063/hao-yu-website`; separate
  upstream attribution is permitted.
- W02-B: LinkedIn, Google Scholar, ORCID and GitHub use canonical profile URLs.
  No placeholder `href="#"`, TODO or VERIFY text remains in visitor content.
- W02-C: Visible and metadata descriptions distinguish thesis submission from an
  awarded doctorate. Future changes to this status require refreshed evidence.
- W02-D: Remove or replace unsupported CEng, percentile, apparatus-ownership,
  proficiency, device-performance and quantitative impact claims. Record each
  disposition in the inventory, rather than silently carrying it forward.

### W03 — Rewrite narrative and research hierarchy

- W03-A: The hero identifies current status, institution, primary research focus
  and a concrete connection between synthesis, characterisation and analysis.
- W03-B: Research themes follow the public-page target. Earlier photonics work
  remains visible in proportion to the current research trajectory.
- W03-C: Selected research entries distinguish study-wide results from Hao's
  contribution and link to available papers or software. They avoid repeated
  generic tools lists and unsupported superlatives.
- W03-D: Navigation matches the revised sections; retained fragment links resolve.
  Editorial review finds no duplicated introductory paragraphs or competing
  descriptions of the primary research identity.

### W04 — Align outputs and contributions

- W04-A: Reconcile all four published articles recorded at baseline against the
  latest canonical list: title, authors, venue, year, volume/pages/article number,
  DOI and contribution. Update the inventory if the source list changes.
- W04-B: Nanoscale uses its final bibliographic details. Nano Letters links its
  associated correction; do not count the correction as another research article.
  Inspect the correction before reusing affected mechanism/performance claims,
  or omit those claims and record the hold.
- W04-C: Under-review and in-preparation manuscripts are separately labelled and
  counted. No private submission reference, provisional authorship or unpublished
  quantitative finding is exposed without clearance.
- W04-D: RamanPL_2D has a repository link and supported feature summary. A version
  number or current release claim requires a current repository check; otherwise
  omit it. Do not claim measured speedups, adoption or validation without evidence.
- W04-E: Methods distinguish acquisition, analysis, training and collaborative
  evidence, including TEM/EDX, XPS, XRD and operando SEM. Public presentations
  have supported titles, dates and formats; unresolved entries are omitted.

### W05 — Experience, education and honours

- W05-A: Experience includes a public-safe InnoAngel summary and retains concise
  EnterpriseTECH and BOE descriptions; dates and role titles match sources.
- W05-B: Education includes the final thesis title and submitted status. Oxford
  degree and honours wording excludes unresolved classification/percentile claims.
- W05-C: Leadership, honours and mentoring claims have evidence. Unverified
  numerical outcomes or registration claims are omitted. Research retains priority
  over extended commercial and student-society detail.

### W06 — Public CV and assets

- W06-A: A public CV is reviewed for factual status, contribution boundaries,
  unresolved markers, confidential material and the chosen contact policy. Export
  from a reviewed source or use an existing explicitly public-cleared export.
- W06-B: Record source identifier/hash, PDF hash, export date and review result in
  a public-safe release record. `assets/Hao_Yu_CV.pdf` matches the approved PDF
  byte-for-byte and opens successfully; labels show its actual update date.
- W06-C: Optimise the portrait to a target of at most 250 KB with sufficient
  resolution for its displayed size; inspect it visually. Correct HTML dimensions
  to the real aspect ratio. Keep the original available until QA is complete.
- W06-D: OG image remains 1200 × 630, has readable current wording and uses the
  correct absolute URL. Replace it only if inspection shows it needs updating.

### W07 — Accessibility and responsive behaviour

- W07-A: Mobile menu works by keyboard and touch, exposes correct `aria-expanded`,
  closes with Escape and section selection, and does not leave scrolling locked
  after a viewport change. Hidden menu links cannot receive keyboard focus.
- W07-B: Skip link moves focus to main content. Anchor navigation reaches targets
  without sticky-header occlusion. Reduced-motion preference disables animated
  scrolling in both CSS and JavaScript.
- W07-C: Contact terms/descriptions are inside a valid `dl`; headings, landmarks,
  image alternative text and visible focus states are meaningful. No critical or
  serious accessibility findings remain; document any lower-severity finding.
- W07-D: Inspect at 375, 768 and 1440 CSS pixels and at 200% zoom. No horizontal
  page overflow, clipped text, overlapping navigation or inaccessible controls.

### W08 — Release 1 local verification

- W08-A: Run structural checks for duplicate IDs, missing fragment targets,
  missing assets, malformed JSON-LD/XML, unresolved placeholders and canonical
  URL consistency. Run an HTML validator; resolve errors and review warnings.
- W08-B: Exercise the actual page in a browser, including W07 behaviours. Record
  browser, viewport, date and screenshot/check locations. Static source inspection
  does not count as a successful interaction test.
- W08-C: Check external profiles, DOI destinations and available software links.
  Record HTTP result or manually confirmed destination. Anti-bot/network failures
  are `INCONCLUSIVE`, not proof of a broken link; state follow-up needs.
- W08-D: Cross-check final public claims against W01 and the approved CV. Verify
  asset loading under `/hao-yu-website/`, not only under a server root.
- W08-E: Save a release report with PASS/FAIL/NOT RUN/INCONCLUSIVE results,
  source and asset hashes, changed files and outstanding issues. Mark the milestone
  `READY_TO_PUBLISH` only when required local criteria pass. A CV dependency must
  be resolved or a user-directed CV omission recorded before this milestone.

### W09 — Publish and verify release 1

Release-specific amendment, 5 October 2026: browser automation is unavailable and
the user has accepted the preview and requested publishing. For today's W09-B/C,
verify the actual deployed revision and all visitor-file content over HTTP; retain
the detailed live browser UI audit as deferred. Use the milestone
`LIVE_CONTENT_VERIFIED_BROWSER_QA_DEFERRED` to state this scope precisely.

- W09-A: Use the existing hosting arrangement after inspecting its settings and
  applying the deployment authority already supplied by the user. Record deployed
  revision, final URL and time; do not infer deployment from a local preview.
- W09-B: Check the live HTML, assets, CV hash, profile links, sitemap and canonical
  metadata. Verify mobile navigation and one desktop layout on the deployed page.
- W09-C: Record actual results and mark `LIVE_VERIFIED` only after the deployed
  revision passes these checks. If deployment is pending, report
  `READY_TO_PUBLISH` and retain W09 as incomplete.

### W10 — Repeatable static content build

Implementation breakdown: P01–P05 in
[CONTENT_PROPAGATION_PLAN.md](CONTENT_PROPAGATION_PLAN.md). Those tasks add the
canonical-source bridge and version-bound review gate to these original criteria;
the P-task tracker owns detailed progress. Do not mark W10 DONE before both sets
of criteria are verified.

- W10-A: Move approved content into small JSON files under `content/`, with stable
  claim/output IDs, public-safe source references, evidence status, visibility and
  review dates. Use a template and a dependency-light build script to emit static
  HTML. Published content remains readable without JavaScript.
- W10-B: The build validates required fields and URL schemes, escapes text,
  rejects `VERIFY`/`REJECT` records marked for publication and excludes HOLD/PRIVATE
  records from rendered output. Keep private records outside the website repo.
- W10-C: Two builds from identical inputs produce byte-identical output. Updating
  a representative publication/profile record updates the intended rendered
  content without hand-editing generated HTML.
- W10-D: Meaningful fixtures cover rejected claims, private-field exclusion,
  escaping, duplicate identifiers and missing required metadata. Checks catch
  missing assets, invalid anchors and site URL drift.
- W10-E: Document runtime requirements, the actual build/check commands and which
  files are generated. No absolute CV-workspace path or private evidence content
  is required to build the public site. Record any hosting-process change.

### W11 — Release 2 and routine updates

Use P05/P06 in [CONTENT_PROPAGATION_PLAN.md](CONTENT_PROPAGATION_PLAN.md) for
end-to-end proof, the operator guide and approved-release deployment. Optional
watching and extra public destinations are P07/P08, not release-2 prerequisites.

- W11-A: Repeat relevant W08 browser/content checks after generation is introduced.
  The generated site preserves the approved release-1 content and accessibility.
- W11-B: README documents the routine workflow: recheck canonical evidence → update
  public records → build → validate → preview → record release → publish when
  authorised → verify live. Include the next PhD/publication status triggers.
- W11-C: Record release-2 evidence and readiness. Apply W09 live checks if release 2
  is published. Do not mark an unpublished release as live verified.

## Verification and progress record

The baseline audit was a source review. Implementation results are now recorded in
`docs/releases/2026-10-05-release-1.md`, including external checks, local HTTP
verification, PDF review and the specific outstanding browser checks.

Use this entry format for each session; add newest entries last:

```text
Date / task IDs:
Scope or decision changes:
Sources and source revisions/hashes:
Files changed:
Acceptance ID → check performed → actual result → evidence path:
Unresolved issues and affected task IDs:
Milestone / next executable task:
```

Store public-safe release reports under `docs/releases/`. Do not commit private
records or browser captures containing personal sessions. Each report should be
sufficient to explain which revision was checked and what remains unverified.

Task status reflects evidence, not elapsed effort. If a criterion changes, record
why and rerun affected checks. Reopen completed tasks when a subsequent change
invalidates their evidence. Release 1 completes when W01–W09 pass; local preparation
completes at W08. Release 2 completes at W11 with its readiness/live status stated.

### 5 October 2026 — planning session

- Saved this plan and repository agent instructions; linked the plan from README.
- Sources inspected: website README and clean worktree; CV workspace AGENTS.md and
  1 October export record, plus the preceding source audit in this conversation.
- Implementation task states remain NOT_STARTED. No website release is claimed.
- Planning validation: PASS — 11 unique tracker tasks, 44 unique acceptance IDs,
  criteria sections for every task, resolving README/agent plan references and
  `git diff --check`. These checks validate the plan, not the website.
- Next executable task when implementation is requested: W01.

### 5 October 2026 — implementation session

- Scope: user requested the website modifications. W01–W06 implemented using the
  plan defaults; no canonical master files changed.
- Evidence: `content/site.json`, `docs/CONTENT_DECISIONS.md` and
  `docs/releases/2026-10-05-release-1.md`. Source and release hashes are recorded.
- Changed: HTML/CSS/JS, site metadata, README, public PDF and social card; added
  optimised portrait, public inventory, validators, preview/CV scripts and reports.
- PASS: HTML validation, 26 public records, 24 unique HTML IDs/anchors, seven
  navigation regressions, two-page CV checks and visual review, XML parsing,
  project-path HTTP byte equality and public-preview allowlist.
- External link results: eight PASS, five INCONCLUSIVE automated-access responses.
- W07/W08: actual browser/viewport/accessibility checks unavailable because the
  Browser runtime could not connect. DOM fixture tests do not satisfy browser QA.
- Milestone: LOCAL_CHECKS_PASSED_BROWSER_QA_PENDING. No commit/push/deployment.
- Next executable work: W07 browser checks after access is restored, then W08
  readiness audit. W10 follows initial refresh acceptance.

### 5 October 2026 — publication session

- Scope change: user confirmed the preview and explicitly requested publication
  before discussing one-edit propagation. The release-specific amendment above
  accepts that preview and local checks; W07's detailed automated matrix and
  W10/W11 remain DEFERRED. No generator was introduced.
- Sources: rechecked the five canonical fingerprints in `content/site.json`;
  PASS, unchanged. Private source files were not copied or modified.
- Pre-publication commands: `npm run check`, `node scripts/check-preview.mjs`,
  `scripts/check_public_cv.py` with the bundled Python runtime, and
  `git diff --check` — PASS. Browser runtime connection — unavailable; detailed
  browser checks NOT RUN. User's manual preview confirmation retained.
- Changed: added `.nojekyll` and read-only Pages/live-check helpers; documented
  release authority and evidence. Prepared site files committed and pushed as
  `4537e5ed41f61f95ea45ea5d76a6f3d6e220b760`; no unrelated changes discarded.
- W09-A → inspect Pages API settings and deployment workflow → PASS, `main` root
  deployment succeeded at 14:16:25 UTC, 5 October 2026; workflow 37323277704.
- W09-B → `node scripts/check-live.mjs` → PASS at 14:16:36.090 UTC; all nine
  visitor files return 200 and match the release, including the public CV bytes.
  This satisfies the amended HTTP scope; detailed live browser QA is DEFERRED.
- W09-C → deployed revision and live file evidence → PASS under the amendment.
  Evidence: `docs/releases/2026-10-05-deployment.md`; historical preparation
  evidence remains in `docs/releases/2026-10-05-release-1.md`.
- Final URL: `https://barry063.github.io/hao-yu-website/`.
- Milestone: `LIVE_CONTENT_VERIFIED_BROWSER_QA_DEFERRED`. W09 complete; W07's
  detailed audit remains deferred, not claimed as passing. W10/W11 await the
  requested later workflow discussion. Documentation-only follow-up records
  these results without changing visitor files.

### 5 October 2026 — propagation planning session

- Scope: user verified the live update, discussed the review-gated workflow and
  requested an actionable plan in a proper location. Documentation only; no new
  implementation, canonical-source changes, commits/pushes or deployment.
- Read: both repositories' AGENTS.md, current parent plan, README, public inventory
  and CV-builder interface. Git status initially clean; no user edits overwritten.
- Saved `docs/CONTENT_PROPAGATION_PLAN.md`: P01–P08, dependencies, 31 acceptance
  targets, explicit source ownership, private/public allowlists, deterministic
  outputs, candidate-bound approval and stale-input rejection. Linked from README.
- W10/W11 now NOT_STARTED with a recorded implementation contract rather than
  deferred for lack of discussion. P07/P08 remain optional and DEFERRED. No
  implementation acceptance criterion is marked passing by this planning work.
- Verification: PASS — inline Node assertions via PowerShell here-string checked
  eight unique tasks, 31 unique acceptance IDs, sections for all tasks, ordered
  dependencies, six NOT_STARTED/two DEFERRED states, resolving local Markdown
  links, authority/privacy controls and no absolute machine paths in the new plan.
  `git diff --check`: PASS. Evidence is this entry and the new plan's recording
  entry. Workflow runtime checks NOT RUN; no implementation results are claimed.
- Next task after an implementation instruction: P01. Release 1 remains live;
  detailed automated browser QA remains deferred, not retroactively passed.

### 5 October 2026 — planning baseline commit/push session

- User explicitly requested commit/push to `main`. This versions the three
  documentation files only; implementation and new visitor content are out of scope.
- Git: fetched origin/main; starting revision `f5f5f92`, zero ahead/behind.
- PASS: inline Node assertions for eight tasks, 31 unique acceptance IDs,
  dependencies/states and local links. `npm run check`: PASS, HTML/content checks
  and all seven navigation regressions. `git diff --check`: PASS.
- The commit containing this entry is the planning baseline; Git history and the
  chat handoff identify its revision and actual push result. No canonical files
  or visitor assets changed. Runtime propagation checks remain NOT RUN.
- Milestone: `PLAN_BASELINED_IMPLEMENTATION_NOT_STARTED`. Next implementation
  checkpoint after an instruction: P01–P02 on a separate local branch, then review.

### 5 October 2026 — P01/P02 implementation checkpoint

- Latest user scope: implement P01–P02 on a separate local branch, preserve
  canonical CV files and stop for review. Commit/push/publication/watcher are
  explicitly prohibited for this session. This supersedes the documentation-only
  planning instruction; earlier release-1 authority does not extend to this work.
- Starting tree clean; baseline `17d4ad2`; local branch `implementation/p01-p02`.
  No commits made. All ten root visitor files remain the released snapshot.
- Canonical AGENTS and five source fingerprints rechecked: PASS, unchanged.
  No writes to canonical workspace. Unrelated broader workspace additions were
  observed and preserved; whole-workspace hash equality is not claimed.
- P01-A–D: PASS — typed public contract, 199-field ownership coverage, source
  precedence/editorial exclusions and thirteen valid/invalid synthetic fixtures.
- P02-A–D: PASS — shared isolated HTML/CV/metadata generator, visitor allowlist,
  negative boundary tests, reproducible PDF/card builds and baseline parity QA.
  22 propagation tests and 7 navigation tests pass; candidate HTML has zero
  errors/warnings, 26 records and 24 IDs; ten HTTP files match candidate bytes.
  Two-page PDF content/links/privacy/margins and baseline text/link parity pass.
  Three-width HTML text/link/meta/ID/layout parity and visual inspection pass,
  using fresh headless Chrome after in-app Browser bootstrap failed.
- Checks/commands/hashes: `docs/releases/2026-10-05-p01-p02.md` and machine
  `-checks.json`; public field map in `docs/CONTENT_SOURCE_MAP.md`; candidate and
  captures remain ignored under `tmp/`. `git diff --check`: PASS.
- Full accessibility, 200% zoom and P05 browser/keyboard matrix: NOT RUN.
  W07 remains DEFERRED; release-2 readiness/live status is not claimed.
- W10 now IN_PROGRESS (P01/P02 DONE, P03–P05 remain); W11 NOT_STARTED.
  Workflow milestone: `P01_P02_COMPLETE_AWAITING_REVIEW`. No source dependency
  blocks the completed tasks. Stop for review; P03 follows a continuation
  instruction, P06 requires release authority, P07/P08 remain optional/deferred.

### 5 October 2026 — P01/P02 checkpoint commit/push session

- Latest authority: commit and push the completed P01/P02 checkpoint to its
  separate implementation branch before later work. No merge or live publication.
- Starting branch `implementation/p01-p02`, HEAD `17d4ad2`; reviewed uncommitted
  changes preserved. Canonical workspace is read-only; visitor root files and
  ignored candidates/captures are excluded from the commit's changed file set.
- Public exposure reviewed for all proposed new files: public derivative and
  provenance, source map/schema, synthetic fixtures, licensed fonts, generator,
  checks and reports. No private source snapshots or canonical files included.
- Pre-commit: existing HTML/content/7 navigation checks and all 22 propagation
  tests pass, zero skipped; dataset/template/five canonical fingerprints match
  the verification record; `git diff --check` passes. Remote `main` is `17d4ad2`;
  no prior implementation branch exists on origin.
- Staged diff review found inherited whitespace in the copied font licence;
  whitespace was normalised, licence wording preserved and the check rerun.
- The commit containing this entry is the versioned implementation checkpoint;
  Git history identifies its revision. Push/remote hash verification follows the
  commit and is reported in the handoff; no earlier success is inferred.
- P03–P06 remain NOT_STARTED, P07/P08 DEFERRED; W10 IN_PROGRESS. The commit/push
  action does not approve a candidate for publication or close deferred browser QA.

### 6 October 2026 — P03–P06 local implementation session

- Started clean from merged `fc335e5` on `implementation/p03-p06`; user reports
  manually verifying the merged website. No canonical files edited.
- W10-A–E and P03-A–D/P04-A–D/P05-A–E: PASS. Source bridge, shared static output,
  immutable review, drift gate and actual operator guide complete. Full tests
  31/31; workflow guard checks 9/9; navigation 7/7. Final candidate HTML/content,
  HTTP/PDF, three-width keyboard/reduced-motion/no-JS/native-zoom checks pass.
  Both PDF pages and normal/zoomed layouts inspected. Full accessibility audit
  NOT RUN, preserving W07's deferred scope rather than claiming a pass.
- W11-A/B local generated-content checks and guide complete. W11-C release
  readiness recorded; P06-C publication/live evidence remains pending exact
  candidate approval and authority. P06-A/B/D local gate/rollback tests pass.
- Candidate `a43d917ca7f32dd605a2d4dcd60bad40db468d42078828f015a8d94306265e48`
  targets `https://barry063.github.io/hao-yu-website/`; READY_FOR_REVIEW. Current
  main/root Pages deployment is merged `fc335e5`, not this new candidate.
- Evidence: `docs/releases/2026-10-06-p03-p06.md` and `-checks.json`; exact hashes,
  scoped one-edit coverage, remaining private-source duplicate-status constraint,
  link results (8 PASS/5 INCONCLUSIVE/0 FAIL) and actual NOT RUN checks retained.
- Five source files unchanged; ten root visitor files plus public dataset equal
  HEAD. Real prepare returns NO_CHANGE; forced generator candidate changes labels
  and generated files only. No staging, commit/push/publication or watcher.
- W10 DONE; W11/P06 IN_PROGRESS; P01–P05 DONE, P07/P08 DEFERRED. The remaining
  dependency is exact release approval/authority and actual deployment/live checks.

### 6 October 2026 — authorised release 2 publication session

- User clarified the earlier publication request as an instruction to push/create
  a PR and publish the reviewed candidate. Recorded explicit contextual approval
  against the full candidate ID/target; no repeated hash confirmation is required.
- Started with only the intended P03–P06 changes on `implementation/p03-p06`.
  Pages/authentication/main rechecked; existing `main`/root hosting retained.
- Regression rerun: 31/31 PASS, zero skips. Candidate input/source/runtime gate
  PASS; approval recorded; approved gate PASS; exact immutable files promoted.
- P06-A/B/C/D and W11-A/B/C PASS: exact promotion/commit/live file and PDF
  hashes match; actual rollback backup dry-run validates. PR #2 merged commit
  `05f18e2289cb9d0b41698c47fa28dab3fb7c7a58`; successful Pages run
  `37454512658`. Live Chrome 375/768/1440, native 200% zoom, keyboard, reduced
  motion and no-JS checks PASS; live captures visually inspected. Verifier
  returned LIVE_VERIFIED and then advanced the private published baseline.
  Evidence: `docs/releases/2026-10-06-release-2-deployment.md` and `-checks.json`.
- Staged public exposure/whitespace review PASS; no private working records
  committed. Five canonical sources unchanged. No watcher, new credentials or
  hosting changes. P01–P06/W10/W11 DONE; P07/P08 remain DEFERRED. Full W07
  accessibility audit remains deferred; restricted external links INCONCLUSIVE.
- Record verification in a documentation-only follow-up commit, preserving the
  approved artifact, and verify the resulting main deployment before handoff.

### 6 October 2026 — P07 documentation handoff

- Latest user instruction: consolidate the agreed watcher plan for a new Codex
  session; two-minute polling accepted. This is documentation-only scope.
- Started clean on `main`, HEAD `f0721b0`. Saved
  `docs/P07_WATCHER_IMPLEMENTATION_PLAN.md` and linked it from the propagation
  contract. The document includes resource/sleep behaviour, durable private
  state, lifecycle/notifications, acceptance checks and an explicit next-session
  implementation/installation prompt. P07 checks remain NOT RUN.
- No watcher or scheduled task installed, no canonical or visitor-file changes,
  no private-state migration, staging, commit, push or publication. P01–P06 remain
  DONE/LIVE_VERIFIED; P07/P08 remain DEFERRED until separately invoked.
- Documentation verification: Node read-only checks PASS for nine local links/
  anchors, required scope/timer/sleep/acceptance/prompt wording, public exposure
  patterns and documentation-only changed-file scope. `git diff --check` PASS;
  all three documents checked for trailing whitespace and final newlines. No
  code changed; runtime/watcher checks NOT RUN. Evidence is these documents and
  the recorded check output in this session; nothing staged or committed.

### 6 October 2026 — P07 plan commit/push checkpoint

- Latest user instruction requests pushing the P07 planning checkpoint. Scope is
  the three planning documents only, on existing `main`; it does not implement or
  install the watcher, migrate private state or publish changed visitor content.
- Starting HEAD `f0721b0`, with only the prior P07 documentation changes present.
  Public exposure, relative links/anchors, required scope/120-second/sleep wording
  and whitespace are checked before commit. Root visitor files and the public
  dataset remain the approved release; no canonical files are touched.
- The commit containing this entry versions the reviewed plan and handoff prompt.
  Its revision is identified by Git history; push and remote revision comparison
  follow the commit and are reported in the chat handoff, not inferred in advance.
- P07/P08 remain DEFERRED; all P07 implementation checks NOT RUN. P01–P06 remain
  complete. The next session uses the P07 document's explicit continuation prompt.

### 6 October 2026 — P07 implementation and installed verification

- Started with a clean tree at `fe26372`; created `implementation/p07`. Read both
  workspaces' instructions and all three plans; five canonical sources rechecked,
  matching current public provenance. No writes to those sources or visitor files.
- Implemented the opted-in watcher and management/verification scripts, safe
  Windows notices, durable private state, shared manual-operation locking and
  recovery. Copied all 23 original private history files with exact inventory/hash
  verification; preserved the temporary original and verified interim copy.
- Trials exposed sandbox TEMP restrictions, encrypted-file replacement and task
  access failures, an interruption-test wait bug, console lifetime and helper
  battery settings. Fixed and reran affected checks. Native installation uses
  the signed-in account and a detached hidden WScript launcher; actual task
  start/stop/duplicate/interruption/disable/uninstall/reinstall and Windows
  notification history checks pass. Wake requests remain disabled.
- Full regression: 54 propagation tests and seven navigation tests PASS, zero
  skips, including recovered-state approval bindings. Final idle/physical checks
  are recorded in `docs/releases/2026-10-06-p07.md` and `-checks.json`. Required
  pending checks remain pending; P07 is IN_PROGRESS. Full W07 accessibility remains
  DEFERRED and no new deployment/live verification is claimed by this work.
- P01–P06/W10/W11 remain DONE; P08 DEFERRED. No staging, commit, push, merge,
  canonical migration or publication. Installed operational state and remaining
  specific machine checks are the next handoff dependencies.
- Final affected regression: 24 watcher tests PASS, zero skips; seven navigation
  tests and HTML/content checks PASS. Syntax checks PASS for 25 JavaScript and
  five PowerShell scripts; 22 documentation links and exposure checks PASS.
  Source/visitor/history integrity PASS. One missing public favicon in the original
  rollback backup was restored from its exact verified active copy, then the
  full 23-file original inventory was rechecked. Temporary bootstrap task removed.

### 6 October 2026 — P07 final acceptance and handoff

- P07-A/B/C PASS; P07 DONE for the verified local-file scope. One current-user
  sign-in task and one functioning watcher remain at `NO_CHANGE`; temporary
  bootstrap task removed. Physical Modern Standby and sign-out/sign-in PASS,
  confirmed by the user, Windows events and actual identity/poll/work counters.
- Actual read-only OneDrive-directory availability/recovery PASS with unchanged
  EXPORT hash, no new preparation/notice and unchanged processed fingerprint.
  Synthetic save/rename/coalescing tests complement this; live remote sync NOT RUN.
- Final full suite: 54/55 PASS, one FILESYSTEM_EPERM failure; targeted rerun of
  that proposal/PDF/determinism/approval/rollback test PASS without code changes.
  All 55 distinct tests passed with the retry disclosed. Final watcher 24/24,
  HTML/content and seven navigation checks PASS; JavaScript syntax 25, PowerShell
  syntax six, 22 documentation links/exposure and whitespace checks PASS.
- Recorded idle run 607.42 seconds: five polls, zero preparations/launches,
  1.359 CPU seconds for Node/PowerShell/WScript. Initial classification failed on
  an existing console host; retained raw failure and verified its pre-measurement
  identity in all 20 snapshots. Separate assessment PASS with entire console CPU
  lifetime bound: 1.469 seconds total, <=0.242% of one core. Three-process peak
  memory recorded; console peak and revised four-process collector rerun NOT RUN.
- Final source/visitor/23-record history hashes PASS. Evidence and limitations:
  `docs/releases/2026-10-06-p07.md` and `-checks.json`. Windows notification history
  PASS; banner visual inspection, OS process trace and battery energy NOT RUN.
  P08/W07 remain DEFERRED; no dependency blocks the completed local watcher scope.
- Branch `implementation/p07` remains uncommitted and unstaged. Canonical source
  bytes and released visitor files unchanged; no push/merge/publication. Prior
  LIVE_VERIFIED refers to release 2, not this local implementation.

### 6 October 2026 — P07 branch delivery and PR

- User accepted the completed local watcher and requested the next branch/PR
  step. Selected commit/push and an open PR to `main`, preserving a reviewable
  checkpoint. No main merge or Pages deployment in this delivery session.
- Existing final runtime tests, physical checks, retry disclosure and resource
  assessment remain the acceptance evidence. Fresh source/output/history hashes,
  staged file scope, public exposure and whitespace are checked before commit.
- The commit containing this entry versions the 25 intended P07 implementation,
  test and documentation files. Push revision comparison and PR identity follow
  the commit and are verified in the chat handoff; they are not asserted here in
  advance. P07 remains DONE; P08/W07 DEFERRED. Private state stays outside Git.

### 20 October 2026 — R01/R02 evidence refresh and checked candidate

- Scope: review/revise website content after the 19 October Evidence Bank update.
  Initial tree clean on `implementation/p07` at `9c1ce7d`. Local candidate work;
  no canonical writes, installed-watcher changes, staging, commit, push or release.
- Rechecked five canonical sources and primary thesis contribution/salt-control
  passages. Only EB's declared-source hash changed. Public revisions foreground
  independent SEM/EDS, precise operando image-analysis attribution, practical SEM
  training, salt-control elemental mapping and collaborative imaging support.
- Files: public proposal under `content/proposals/`; content decisions and this
  plan; `docs/releases/2026-10-20-content-review.md` and `-checks.json`.
- W01-A–D/W02-C/D/W03-A/C/W04-C/E → source/claim/privacy review → PASS.
  W06-A/B → generated public PDF, content/bounds/hyperlinks plus Poppler page
  inspection → PASS, two pages. W08-A/B/D/E → HTML/content, seven navigation
  regressions, project-path HTTP, browser at 375/768/1440, native 200% zoom,
  reduced motion/no-JS and evidence review → PASS. Contract regressions 15/15 and
  proposal 199-field coverage PASS. Sources, exact candidate and root-preservation
  hashes PASS. Commands, hashes, screenshots and retry details are in the report.
- Full accessibility audit and unchanged external destinations NOT RUN; W07
  remains DEFERRED. W09/R03 NOT RUN; R03 depends on current release authority.
  W/P historical completion and deployment claims remain tied to their releases.
- Candidate `4eb30765381846dcc432ba923fe139623d700d372476e8f0a1c8f7ec51bb373f`.
  R01/R02 DONE; local READY_TO_PUBLISH, workflow READY_FOR_REVIEW.
  Root content/visitor files retain the previous release. Next action is user
  review of the candidate; release uses its private manual-review state and
  README's exact-candidate approval/gate/promotion workflow.

### 20 October 2026 — approved candidate and PR delivery

- User confirmed manual checking and requested PR creation and approval.
  Recorded the exact statement against candidate
  `4eb30765381846dcc432ba923fe139623d700d372476e8f0a1c8f7ec51bb373f`.
- Fetched origin; the earlier P07 PR #3 is already merged. Current main
  `5a83cf1` has the same tree as the candidate's implementation baseline.
  Created `content/evidence-refresh-2026-10-20` from current main, preserving
  local review records.
- Exact-candidate approval gate PASS; source/runtime/input/output bindings
  revalidated. Promoted the existing candidate bytes into root visitor files and
  dataset, preserving a private rollback snapshot. Refreshed field ownership
  provenance for the changed public records; no schema or generator change.
- Local approval is the user's content decision. A GitHub approving review is a
  separate operation and is not asserted before GitHub accepts it. PR identity,
  remote revision and review outcome are verified after push in the handoff.
- R01/R02 remain DONE. R03 IN_PROGRESS at PR delivery; no merge or live deployment
  is claimed. Canonical files and installed-watcher state remain unchanged.
- Delivery: [PR #4](https://github.com/barry063/hao-yu-website/pull/4) created
  from `content/evidence-refresh-2026-10-20` to `main`; content commit `11e7b5a`.
  Post-promotion `npm run check` PASS (seven navigation tests), contract suite
  PASS (15 tests), exact visitor/data bytes PASS and staged whitespace PASS.
  Requested GitHub approving review was attempted and rejected:
  `Review Can not approve your own pull request`. The authenticated account and
  PR author are both `barry063`. Content approval remains recorded; formal PR
  approval needs a different reviewer account. No bypass or merge attempted.

### 20 October 2026 — R03 merged and live verified

- User reported manually rebasing and merging PR #4. GitHub confirms MERGED at
  09:48:22 UTC, final commit `80d851690d647c4f4c4499a3599fd24217d10578`.
  Clean local main fast-forwarded to origin/main.
- `workflow-cli.mjs verify-live` with the exact approved candidate and merged
  commit → LIVE_VERIFIED. W09-A: existing main/root Pages route and successful
  deployment run `39403364494` PASS. W09-B: nine live visitor files and committed
  `.nojekyll` match the candidate; text line endings normalised, binary files
  including the CV compared exactly. Committed public dataset also matches.
- W09-B/C: live Chrome 155.0.8059.85 checks PASS at 375/768/1440 pixels and
  native 200% zoom, keyboard navigation, skip link, reduced motion, anchor
  positions and no-JS operation. Live zoomed top/publications captures inspected.
  Main/deployment revision rechecked after browser/network checks.
- Evidence: `docs/releases/2026-10-20-deployment-checks.json`; local live
  screenshots under `tmp/qa/live-<candidate>/`. Manual-review private published
  baseline advanced only after successful verification; installed watcher state
  remains unchanged.
- R01–R03 DONE, LIVE_VERIFIED. Full accessibility audit W07 and optional P08
  remain DEFERRED; no dependency blocks this content release. These verification
  records are committed locally at the user's subsequent request for a clean
  working tree; no additional push/deployment performed.

### 6 November 2026 — evidence tracking and content plan

- User requested change tracking and a website-content proposal, plan first.
  Started clean on local main at `a242fb9`; canonical workspace has no Git
  repository. Read both instruction sets, the current plan and canonical sources.
- N01-A: current hashes compared with the 20 October public inventory; PASS,
  EB/PUB/CONTRIB/PROFILE changed, EXPORT unchanged. Comparison is hash- and
  claim-based; no complete 20 October canonical text diff is asserted.
- N01-B: source review and C01–C11 destination/hold mapping PASS. Prioritise
  model-informed growth, XRD, Raman SOP/training and dated academic service;
  keep equipment/safety concise. Detailed photonics methods retain source holds.
- N01-C: planning JSON/hash/link checks, documentation-only scope and
  `git diff --check` PASS. Evidence: `2026-11-06_CONTENT_REFRESH_PLAN.md` and
  `2026-11-06-content-planning-checks.json` in this directory.
- N01 DONE; N02–N04 NOT_STARTED. Milestone PLAN_READY_FOR_REVIEW. No canonical,
  dataset, visitor-file, watcher or calibration edits; no commit/push/publication.
  Candidate/browser/PDF/live checks NOT RUN. Historical W/R/P completions are
  unchanged; W07/P08 remain DEFERRED. Next task is N02 when implementation is
  requested; unsupported optional photonics expansion does not block other work.

### 6 November 2026 — implementation and selected master CV

- User requested continuation and selected the updated master CV. They separately
  confirmed removing the mobile number. This supersedes the short generated-CV
  proposal. Source/master/export hashes match; canonical files remain unchanged.
- Preserved planning changes and created local `content/evidence-refresh-2026-11-06`.
  Current EB/EXPORT also include the separate master refresh and verified Oxford
  classification/two posters. Added these to the proposed public page.
- N02: W01-A–D/W02-C/D/W03-A/C/W04-C/E/W05-B/C → source, claim, privacy and
  232-field ownership review → PASS. Evidence: November proposal, decisions,
  source map and `releases/2026-11-06-content-review.md` / `-checks.json`.
- N03: W06-A/B → separate public master derivative, four-page text/link equality,
  no build warnings and all four rendered pages inspected → PASS. W08-A/B/D/E,
  P05-D → HTML/content/project-path, keyboard/reflow at 375/768/1440 and native
  200% zoom, reduced motion/no-JS and visual review → PASS. Full W07 and unchanged
  external destinations NOT RUN. Details/retries are retained in the report.
- 58/58 propagation tests PASS; final affected contract/CV tests 18/18 PASS after
  adding shared-fact/clearance binding. Original root check/navigation PASS;
  released visitor/data hashes unchanged. Current source/master hashes and exact
  candidate gate (without approval) PASS. Installed watcher was not reconfigured.
- Candidate `07902d3ccd18204ded129d68dfd5171c6e6fc056c845e4d22a5a5fdaf59e807b`.
  N02/N03 DONE, local READY_TO_PUBLISH / workflow READY_FOR_REVIEW. N04
  NOT_STARTED; awaiting applicable review/release instruction. No approval,
  promotion, staging, commit, push or publication. W07/P08 remain DEFERRED.

### 6 November 2026 — November release instruction and PR preparation

- User instructed proceeding to the next round after delivery of N02/N03 and
  identification of publication as N04. Recorded the exact instruction against
  candidate `07902d3ccd18204ded129d68dfd5171c6e6fc056c845e4d22a5a5fdaf59e807b`.
- Source, runtime, input, asset and private-policy bindings PASS before approval.
  Origin/main remains at the October release; local history adds only its saved
  deployment record. Existing Pages route confirmed as main/root at the same URL.
- Approved and promoted exact candidate bytes into root visitor files/dataset,
  preserving a private rollback snapshot. Promoted the matching 232-field register.
- N04 IN_PROGRESS. Public exposure, staged scope, content/PDF/contract checks and
  output hashes are checked before commit. PR identity, merge revision, deployment
  and live result will be recorded after those operations; no advance success claim.
- Post-promotion verification: `npm run check` PASS (30 records, 24 anchors,
  seven navigation tests); contract tests 15/15 PASS; public CV checker PASS
  (four pages, exact bytes, shared facts/statuses, links, privacy and bounds).
  Ten visitor hashes, dataset/register byte equality, five source/two master
  hashes and changed-file exposure/whitespace checks PASS. Canonical sources
  remain unchanged. W08-A/B/D/E rechecked; W09-A–C await actual deployment.

### 6 November 2026 — N04 merged and live verified

- [PR #5](https://github.com/barry063/hao-yu-website/pull/5) delivered commit
  `c5fa1a33c73c5235bb7cda6441414d22d258fae7`; GitHub reported CLEAN/MERGEABLE,
  with no pending checks. Normal merge preserved the exact expected head and
  produced `b14bb3e7844f31fb7696bab3dd205df4e3e45937` at 18:49:42 UTC.
  Connector write permission was unavailable; used existing Git credentials in
  memory through GitHub CLI. No new credential or review bypass was introduced.
- W09-A–C/P06-A–C → `workflow-cli.mjs verify-live` → LIVE_VERIFIED. Existing
  main/root hosting and successful Pages run `42274214563` confirmed. Nine live
  visitor files, committed `.nojekyll` and public dataset match the approved
  candidate; binaries exact, text line endings normalised. Public CV hash matches.
- Live Chrome 157.0.8103.38 → 375/768/1440 pixels, keyboard/skip/mobile menu,
  anchor positions, reduced motion, no-JS and native 200% zoom → PASS.
  Zoomed hero/publications screenshots visually inspected. Main/deployment
  revision rechecked after browser/network checks. Private published baseline
  advanced only after successful verification.
- P06-D → `rollback({dryRun:true})` → ROLLBACK_CHECKED for the actual pre-release
  backup. Five canonical source/two master hashes unchanged. Evidence:
  `releases/2026-11-06-deployment.md` and `-checks.json`; screenshots remain in
  ignored `tmp/qa/live-<candidate>/`. Installed watcher was not reconfigured.
- N01–N04 DONE/LIVE_VERIFIED. W07 full accessibility audit and optional P08 remain
  DEFERRED; unchanged external destinations NOT RUN. No dependency blocks this
  release. Commit/push this documentation-only follow-up, then verify its Pages
  deployment against the same exact candidate before the final handoff.

### 12 November 2026 — evidence and search-discovery planning

- Started with clean main at `d0d2ddd`; read both workspaces' instructions and
  current canonical sources. User requested a change plan and assessment of
  supplied recommendations. No visitor-content implementation in this session.
- U01-A: five declared-source hashes all changed; current export/master hashes
  match. U01-B: C12-01–04 map S2 submitted-only, bounded photonics alignment and
  public-CV refresh, preserving qualification/publication/contribution boundaries.
- Search suggestions checked against official Google guidance. Prioritise
  indexing diagnosis and relevant institutional/profile links alongside content
  work; include Cambridge title and optional ProfilePage semantics. Project-path
  robots is not host-root crawl policy. Search Console status remains UNKNOWN.
- U01-C: renderer/schema/CV/link and adapter inspection identifies submitted-label
  handling, EB §3.9 protection, nested-Person tests, Cambridge-link/PDF coupling,
  fresh reviewed-CV bindings and explicit test-fixture maintenance.
- U01-D: documentation scope, hash/JSON/link/exposure and whitespace checks PASS;
  exact methods/results in `2026-11-12-planning-checks.json`. Current public
  contract/CV binding checked read-only. Canonical and released visitor files
  unchanged. No watcher/calibration edits or commit/push/publication.
- Live HTTP/share-page attempts failed; no outage or non-indexing inference.
  New candidate/PDF/browser, Rich Results and Search Console checks NOT RUN.
  U01 DONE; U02–U06 NOT_STARTED. Next implementation tasks U02/U03; account/editor
  access affects U06 only. W07/P08 remain DEFERRED. Planning milestone is
  PLAN_READY_FOR_REVIEW, separate from the prior LIVE_VERIFIED release.

### 12 November 2026 — implemented and verified local review candidate

- User explicitly requested planned implementation, public-CV refresh and checks,
  with the result shown before publishing. Preserved earlier planning edits and
  created `content/evidence-seo-refresh-2026-11-12`; no commit/push/promotion.
- U02: W01-A–D/W02-C,D/W04-C,E/W06-A,B PASS. Added submitted-only S2, bounded
  photonics alignment, exact source fingerprints and 242-field coverage. Four-page
  public master derivative visually/textually checked; privacy edits, new profile
  link and documented content changes are distinct from the untouched master.
- U03: title/OG/Twitter and ProfilePage/Person identity, role, sameAs, stable IDs,
  escaping and canonical consistency PASS. Cambridge profile directly verified.
- U04: W08-A/B/D/E and P05-D PASS. Final 68/68 regressions with zero skips;
  ten-file project-path/HTTP allowlist, PDF, 375/768/1440 px browser, keyboard,
  native 200% zoom, reduced motion and no-JS checks PASS. Failed interim runs and
  fixture/privacy-check fixes are retained in the report, not reported as passing.
- Candidate `105d7ba1740d9c325aa8f5e55675792271282bd13b53a1534c0fb7747197bc83`:
  READY_FOR_REVIEW / local READY_TO_PUBLISH. All ten outputs match the reviewed
  preview build byte for byte. Source/runtime/input/policy/baseline gate PASS
  with `requireApproval:false`; no user approval invented.
- Canonical sources/master and released root dataset/register/visitor files
  unchanged. Historical public PDF retained through dated asset storage. Separate
  manual private state used; installed watcher history/configuration untouched.
- Evidence: `releases/2026-11-12-content-seo-review.md` and checks JSON; browser
  captures in ignored `tmp/qa/`; raw master/TeX/PDF QA in private workspace.
- U02–U04 DONE; U05 NOT_STARTED pending user review/release instruction. U06
  IN_PROGRESS: Cambridge identity and host robots checked; Search Console,
  external-profile edits and outreach NOT RUN. External Rich Results Test/full
  W07 audit/deployment NOT RUN; W07/P08 deferrals retained. No LIVE_VERIFIED claim.

### 12 November 2026 — approved publication session

- User reviewed the shown candidate and explicitly requested publication of the
  website and refreshed CV, followed by live verification. U05 IN_PROGRESS.
- Candidate `105d7ba1740d9c325aa8f5e55675792271282bd13b53a1534c0fb7747197bc83`
  remains the release target. Fresh source/runtime/input checks, public exposure
  audit, exact-byte promotion, deployment and live results will be recorded below.
  No deployment success is assumed before the checks complete.
- Exact approval and two immediate promotion gates PASS. Promoted the existing
  package and matching 242-field register; retained private rollback snapshot
  `1871da04401b1a5f362543dd18c87e9199bcdcf2e2146c4e37baf517ad8e9789`.
- W08-A/B/D/E: post-promotion `npm run check` PASS (31 records, 24 anchors,
  seven navigation tests); `npm run test:propagation` PASS (68/68, zero skips).
  Log: ignored `tmp/qa/2026-11-12/propagation-promoted.log`.
- W06-A/B: independent public PDF check PASS (four pages, exact reviewed bytes,
  shared facts/statuses, links, privacy and bounds). All ten promoted visitor
  hashes and dataset/register equality PASS. Five source/two master hashes
  unchanged. Public exposure and `git diff --check` PASS.
- P06-D: actual backup restoration dry-run returned ROLLBACK_CHECKED. GitHub
  confirms existing main/root Pages route and baseline `d0d2ddd`. W09-A–C and
  P06-A–C remain pending the merged revision and live verification.

### 12 November 2026 — U05 merged and live verified

- PR #6 delivered `5f53acfc7d546d8153b9920b202c93d397c0dfc7`; normal exact-head
  merge produced `159f8509cfdfc6a1e5afaa3d00dad87af9bf6ea7` at 18:25:44 UTC.
  Readiness CLEAN/MERGEABLE, no pending checks, no admin bypass. Connector write
  permission unavailable; used existing Git credentials in memory via GitHub CLI.
- W09-A–C/P06-A–C: `workflow-cli.mjs verify-live` returned LIVE_VERIFIED after
  successful Pages run `43279729491`. Nine live assets, committed `.nojekyll`
  and public dataset match the approved candidate. PDF bytes exact; text line
  endings normalised. Main/root hosting retained; main/deployment checked again
  after browser/network checks before advancing the private published baseline.
- W09-B/C: live Chrome 157.0.8103.51 at 375/768/1440 px, keyboard/skip/menu,
  anchor placement, reduced motion, no-JS and native 200% zoom PASS. Zoomed
  hero/publications screenshots visually inspected. Evidence: release report and
  `releases/2026-11-12-deployment-checks.json`; ignored `tmp/qa/live-<candidate>/`.
- U01–U05 DONE/LIVE_VERIFIED. U06 indexing/external-profile work remains separate,
  requiring Search Console/property or profile editor access. W07/P08 remain
  DEFERRED. No release dependency remains. Installed watcher unchanged. Publish
  this documentation-only follow-up and verify its deployment against the same
  candidate before handoff.

### 17 November 2026 — bilingual website planning

- User requested English/Chinese versions, visitor language choice and a CV
  download matching each page's language, with a tangible checklist first.
  This changes the next planned feature; implementation/publication is not yet
  requested. Prior release authority remains tied to its reviewed candidate.
- Started clean at `2f81878`; read current website/core instructions, decisions,
  tracker and latest session. Rechecked canonical sources, current English
  master/export and Chinese source/export/wording entry points.
- L01-A: current hashes and source review PASS. EB/EXPORT changed since the
  released dataset; PUB/CONTRIB/PROFILE unchanged. English export matches its
  TeX/PDF/EB hashes; Chinese PDF matches its recorded export fingerprint. Fresh
  PDF visual review and new publication-status verification NOT RUN.
- L01-B: architecture/source-selection/acceptance review PASS. Plan retains
  static GitHub Pages, English root and Chinese `/zh/`, ordinary language links,
  distinct public PDFs, shared facts and reviewed locale text. It covers nested
  preview routing, per-language PDF checks, candidate bindings and rollback for
  newly introduced files. Official Google multilingual guidance was checked.
- L01-C: documentation scope, task/acceptance coverage, links/JSON, exposure,
  source/visitor hash preservation and `git diff --check` PASS. Evidence:
  `2026-11-17_BILINGUAL_WEBSITE_PLAN.md` and
  `2026-11-17-bilingual-planning-checks.json` in this directory.
- L01 DONE; L02–L07 NOT_STARTED. Milestone PLAN_READY_FOR_REVIEW. No canonical,
  visitor, dataset, PDF, implementation or installed-watcher edits; no commit,
  push or deployment. Candidate/browser/live checks NOT RUN. After implementation
  is requested, L02/L03 can proceed; manual bilingual source preparation avoids
  an installed-watcher dependency. U06 and W07/P08 retain their separate states.

### 17 November 2026 — implemented bilingual review candidate

- User accepted the plan and requested implementation with proper verification,
  showing both language versions and their CV downloads before publishing.
  Preserved planning changes and created local content/bilingual-2026-11-17.
- L02-A–D: seven current declared sources, shared facts and 37 reviewed Chinese
  presentation records; exact 420-field proposed ownership and translation
  freshness/completeness tests PASS. Canonical inputs unchanged.
- L03-A–D: four-page EN and two-page CN public derivatives PASS. All six PDF
  pages visually inspected; embedded fonts, links, milestone/status, coverage,
  privacy, source/fact hashes, dates and bounds checked independently.
- L04-A–E/L05-A–E: both static routes, accessible language choice, exclusive CV
  downloads, metadata/sitemap/social cards, exact candidate bindings and first
  bilingual promotion/rollback fixture PASS. Installed watcher inspected read-only
  and unchanged; five original sources. Manual review state reads all seven.
- L06-A–D: 90/90 full regressions and 22/22 final affected tests PASS, zero skips.
  Final candidate repeats two-page HTML/XML, thirteen-file HTTP, both PDF and
  both-locale browser checks at 375/768/1440 px, keyboard/visible focus, section
  switching/history, no JS, reduced motion and native 200% zoom; all PASS.
- Candidate `af490bafbb86822fa856f1292b825b01cd1cfae11dabcc14b194df801a923089`: exact
  source/input/runtime/policy/baseline gate PASS with requireApproval:false.
  No user approval invented. Both pages/PDFs are served for local review.
- Evidence: releases/2026-11-17-bilingual-review.md and checks JSON. Original
  eleven source/master fingerprints and nine protected generated/data files
  unchanged. Proposed dataset/register remain separate from released root files.
- L02–L06 DONE; L07 NOT_STARTED pending review/release instruction. Local
  READY_TO_PUBLISH / workflow READY_FOR_REVIEW. No real promotion, commit, push
  or publication. Live checks, full W07 audit and unchanged external destinations
  NOT RUN; W07/P08 and U06 remain separate. No technical candidate blocker.

### 17 November 2026 — photo captions and natural Chinese revision

- User accepted both CVs and requested descriptive photo captions plus natural,
  clear, professional and friendly Chinese website writing, rather than literal
  translation. L02/L04/L06 reopened and are now reverified; L03 bytes preserved.
- Captions now read Hao Yu in a suit / 我的正装照. Alternative text describes
  the photo; location stays in contact details. Adopted the requested Chinese
  download/contact headings and reviewed all 37 Chinese records; rewrote 26,
  along with UI labels/headings and two metadata fields. Preserve factual meaning
  without requiring English sentence structure in future Chinese edits.
- L02-A–D/L04-A–E: shared facts, statuses, citations, seven source hashes and
  420-field ownership PASS. English differs only within the portrait figure.
  Both user-accepted PDF hashes are identical. Only the two generated HTML files
  differ from the previous candidate.
- L06-A–D: affected suite 22/22 PASS, zero skips. An initial 21/22 result was an
  old literal Chinese-sentence assertion; updated it to verify status propagation
  within the correct project. Fresh candidate HTML/XML, thirteen-file HTTP, both
  PDF validators and both-locale browser matrix PASS, including 200% zoom/no JS.
  Final caption/hero/CV/contact screenshots inspected; no layout defects.
- New candidate `16ed68b83b58b8899e5c618ca6a90e04701a8efbb9f2f08830f12452ce5cf45b`
  supersedes af490baf. Separate calibration refreshed, published baseline retained;
  gate with requireApproval:false PASS. No site approval or publication inferred
  from the user accepting the CVs. Revised previews are served on port 8080.
- Evidence: releases/2026-11-17-bilingual-editorial-review.md and checks JSON;
  ignored tmp/qa/2026-11-17-editorial/. Local READY_TO_PUBLISH / READY_FOR_REVIEW.
  L01–L06 DONE; L07 pending revised-website review and release authority. No
  canonical/PDF edits, promotion, commit, push, watcher change or publication.
  Full accessibility and live checks NOT RUN; prior deferrals remain separate.

### 17 November 2026 — bilingual publication and live verification

- User accepted both revised pages and explicitly requested publication plus live
  language-switch/CV checks. Recorded the exact decision; L07-A–C now PASS.
- Seven source hashes, 47 bound inputs, thirteen visitor outputs and promoted
  dataset checked at release; public exposure/420-field ownership PASS. Copied
  the approved candidate without rebuilding; private rollback dry-run PASS.
- Post-promotion checks PASS: both HTML pages/metadata/XML; seven navigation tests;
  full suite 90/90, zero skips. Corrected legacy English fixtures after an initial
  59/90 run; production/content bytes unchanged by that fixture fix.
- PR #7 merged exact head f18428a into main f7ee737; Pages run 44137660885
  successful. Existing main/root hosting retained. Connector write permission
  unavailable; authorised GitHub CLI fallback used with credentials only in memory.
- Live verifier initially hit its 1 MiB Git-output buffer limit on the Chinese PDF.
  Corrected committed-blob reads; >2 MiB regression and nine bilingual workflow
  tests PASS (10/10). Only verification tooling changed; original candidate and
  approved visitor/dataset content preserved. Complete live verifier then returned
  LIVE_VERIFIED against candidate 16ed68b8 and deployed main f7ee737.
- Both live languages PASS at 375/768/1440, keyboard/skip/menu/focus, valid section
  switching, refresh/Back/Forward, no JS, reduced motion and 200% zoom. Actual
  download-button clicks and ordinary page/PDF URLs PASS; accepted PDF hashes exact.
  Twelve live visitor resources plus committed .nojekyll/dataset match. Zoomed
  hero screenshots inspected. Browser plugin connection unavailable; isolated
  fresh-profile browser QA passed. Full accessibility audit NOT RUN.
- Evidence: releases/2026-11-17-bilingual-deployment.md and checks JSON; ignored
  tmp/qa/2026-11-17-release/. Documentation/tooling follow-up retains visitor bytes
  and receives a final deployment check. Canonical sources and watcher unchanged.
- L01–L07 DONE; bilingual milestone LIVE_VERIFIED. No bilingual-release dependency
  remains. U06 external indexing/profile access, W07/P08 and watcher migration
  remain separate; manual bilingual preparation reads seven sources.

### 1 December 2026 — CV infrastructure comparison and publication plan

- User requested identification of recent CV infrastructure changes and a plan
  for the personal website. Planning only; previous publication instructions
  remain attached to their completed releases.
- D01-A: started clean at `5526853`; read both workspace instructions, current
  plan decisions/tracker/latest session and canonical sources. Core workspace
  root has no Git repository; the nested Chinese checkout is clean. All seven
  pre-acceptance source snapshots match the released dataset fingerprints.
  Six current sources changed; PROFILE is identical. English source/PDF/evidence
  export hashes and Chinese PDF/current-QA hash match.
- D01-B: baseline evidence/Chinese-wording/narrative comparison and publication
  inventory review PASS. Changes concern S1's publication and bibliography, plus
  dependent CV/provenance updates. No new degree/role/research-scope facts found.
  Exact online date and pagination remain unverified. DOI/repository web opens
  unavailable; DOI search returned no result. Plan cites canonical confirmation
  and its recorded proof review, without claiming new publisher verification.
- D01-B: read-only adapter probes reproduce `SOURCE_STATUS_CONFLICT` for the
  exact Published online label, then `CITATION_METADATA` after in-memory label/
  compact-author adjustment. D02 includes narrow mirror/venue/fixture support;
  the public schema already permits the required journal-only venue.
- D01-C: planning-document/checks validation, public-exposure review, protected
  website/source hash comparison and `git diff --check` PASS. Evidence:
  `2026-12-01_PUBLICATION_REFRESH_PLAN.md` and
  `2026-12-01-publication-planning-checks.json`; private audit snapshot/diffs in
  ignored `tmp/qa/2026-12-01-planning/` and the canonical workspace.
- D01 DONE; D02–D05 NOT_STARTED. No canonical/content/PDF/implementation/watcher
  changes, commit, push or deployment. New PDF rendering, full regression,
  candidate/browser/live checks NOT RUN. After implementation is requested,
  D02/D03 can proceed in parallel; no missing user information blocks preparation.
  U06, W07/P08 and watcher migration remain separate.

### 1 December 2026 — implemented and verified publication candidate

- User accepted the plan and requested implementation with proper verification,
  both language previews and updated CV downloads before publication. Preserved
  planning changes and created local `content/publication-refresh-2026-12-01`.
- D02-A–D: seven rechecked sources reproduce the public policy; S1 now published
  first with complete current citation/DOI; both project cards revised. Only S1
  and PROJECT-MOS2 Chinese bindings changed. Exact 426-field ownership PASS.
  Narrow online-first adapter/fixture handling and baseline-independent tests
  preserve status, contribution and editorial review gates.
- D03-A–D: reviewed four-page English/two-page Chinese public derivatives, dated
  1 December. All six pages rendered and visually inspected; embedded fonts,
  text/status/privacy/links/bounds, source/export/shared-fact hashes and exact
  candidate PDF checks PASS. Current canonical exports and released PDFs intact.
- D04-A–C: full suite 101/101 PASS, zero skips; both HTML/content/XML/navigation/
  project-path HTTP checks PASS. Both locales at 375/768/1440 px and native 200%
  zoom, keyboard/menu/focus/history/language, reduced motion and no JS PASS.
  Four actual desktop/mobile CV downloads and direct hashes PASS. Desktop/mobile/
  zoomed screenshots inspected; S1 author list and Chinese wrapping are clean.
- Restored the existing Pillow 12.3.0 pin in isolated ignored dependencies after
  the bundled runtime changed to 13.0.0. Sandbox loopback EACCES resolved through
  automatically approved local QA permissions. App browser connection unavailable;
  existing isolated Chrome 158 QA passed. Initial failed attempts are recorded.
- Candidate `ebf084e053a4f9419a74a91abcf0881e21a79531ff582e3856bba0913a5fe174`:
  49 inputs/thirteen outputs bound; repeat build hashes identical; technical gate
  with requireApproval:false PASS. No user approval invented. Seven declared and
  three additional canonical source/export hashes, fifteen protected root files
  and the published baseline preserved. Only five candidate visitor files differ.
- External destinations: eight PASS, six INCONCLUSIVE (publisher HTTP403 and
  LinkedIn HTTP999), zero confirmed failures. New DOI resolves to ACS but page
  retrieval is blocked. Full accessibility audit and live verification NOT RUN.
- Evidence: `releases/2026-12-01-publication-review.md` and checks JSON; ignored
  `tmp/qa/2026-12-01-publication/`. Both previews and matching PDFs served locally
  on port 4173. D01–D04 DONE; D05 waits for candidate review/publication instruction.
  No real promotion, approval, commit, push, watcher change or deployment. U06 and
  W07/P08 retain separate states; no technical candidate dependency remains.

### 1 December 2026 — approved publication and release preparation

- User accepted the two previews/CVs and explicitly instructed publication and
  live site/language/download verification. Current authority is recorded against
  exact candidate ebf084e0; earlier preview-only boundary is fulfilled.
- D05-A: current seven-source/49-input/thirteen-output technical gate PASS; ten
  canonical source/export fingerprints unchanged. GitHub main remains `5526853`;
  existing public main/root Pages route and prior successful deployment checked.
- Recorded the verbatim user decision in private approval state. Promoted approved
  visitor bytes/dataset without rebuilding and copied the matching 426-field
  ownership register. Exact hashes PASS; private rollback dry-run ROLLBACK_CHECKED.
- Independent public-exposure, factual and PDF review PASS. Post-promotion
  `npm run check` PASS, including seven navigation tests. Full propagation suite
  initially found five legacy fixture assumptions (96/101); test-only fixes use
  frozen unpublished inputs for acceptance transitions and add a published DOI
  loss guard. Final `npm run test:propagation`: 102/102 PASS, zero skips.
- Independent fixture-diff review PASS; all thirteen promoted visitor hashes,
  dataset and 426-field register remain exact. Evidence: ignored
  `tmp/qa/2026-12-01-release/` promotion, root-check and propagation records.
  PR delivery and actual live verification follow. D05 IN_PROGRESS; no
  LIVE_VERIFIED claim yet. Canonical sources and installed watcher unchanged.

### 1 December 2026 — publication and live verification complete

- D05-A: exact approved release head `a71f654` merged through PR #8 into
  `32b3174`. Pages run `46708157338` successful; existing main/root hosting
  unchanged. Connector write HTTP 403 resolved with the authorised CLI fallback,
  using the configured Git credential only in child-process memory.
- D05-B: `verify-live.mjs` returned LIVE_VERIFIED. Committed dataset/thirteen
  visitor outputs and twelve served resources match the approved candidate.
  Both languages PASS at 375/768/1440 and native 200% zoom, keyboard/skip/menu/
  focus, valid section switching, refresh/Back/Forward, reduced motion and no JS.
- Four actual desktop/mobile download-button clicks PASS: correct English/Chinese
  filenames and exact reviewed PDF hashes; ordinary page/PDF URLs HTTP 200.
  CV-section language switching retains the section and matching download links.
  Initial raw HTML comparison identified only Git CRLF-to-LF conversion; final
  live HTML exactly matches the deployed commit, itself equal to the candidate
  with only that text conversion. All PDF comparisons remain exact raw bytes.
- D05-C: live desktop/mobile screenshots and both 200%-zoom publication views
  inspected; no layout defects. Ten canonical source/export fingerprints remain
  unchanged. DOI resolves to ACS but publisher HTTP 403 remains INCONCLUSIVE.
  Full accessibility audit NOT RUN. Final post-promotion suite: 102/102 PASS;
  site/content/XML and seven navigation checks PASS. No canonical/watcher edits.
- Evidence: `releases/2026-12-01-publication-deployment.md` and checks JSON;
  ignored `tmp/qa/2026-12-01-release/`, with private approval/rollback/release state.
  A documentation-only follow-up receives a final deployed-revision check against
  the same candidate. D01–D05 DONE; no release dependency remains. U06, W07/P08
  and watcher migration retain their separate scopes and states.

## Reusable continuation prompt

> Continue the website update using AGENTS.md and docs/WEBSITE_UPDATE_PLAN.md.
> Inspect the working tree and latest canonical evidence, then complete the next
> available tasks within the authorised scope.
> For the one-edit workflow, also read docs/CONTENT_PROPAGATION_PLAN.md and use its
> P-task tracker; P01–P06 are complete and release 2 is LIVE_VERIFIED.
> P07 is complete and locally installed/verified; P08 remains deferred.
> Verify criteria
> and update the task tracker and session record with actual results. Continue
> independent tasks if one dependency is unresolved. Report the resulting
> readiness milestone and remaining task IDs; deploy only when authorised by the
> conversation, and verify the deployed revision before claiming it is live.

For P07, the specific agreed design and implementation/installation prompt are in
[P07_WATCHER_IMPLEMENTATION_PLAN.md](P07_WATCHER_IMPLEMENTATION_PLAN.md).
