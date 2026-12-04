## Required timestamps and gpt-transcribe: source 0.44.0 reviewed, not installed - 2026-12-04

Last Updated: 2026-12-04 - Claude (claude-fable-5-2), executor; independent
source audit GO by the requesting parent session (Codex/GPT), which publishes.

Read docs/llm/DECISIONS.md D-030 before touching any speech-to-text adapter,
model setting or account routing: timestamps are required in every delivered
transcript (Carlos, 2026-12-04). As implemented, a model without timestamps
never receives work, this code fabricates no time, and an answer without usable
times is withheld, kept privately and not sent again. OpenAI's gpt-transcribe returns no
times; whisper-1 does and is shut down by OpenAI on 2027-02-26. Evidence,
comparison, options and design: docs/operations/STT_GPT_TRANSCRIBE_2026-12-04.md.

Source 0.44.0 implements this and is NOT installed: the NAS runs 0.43.6 with
Deepgram nova-3 active. No transcription quality was measured and no provider
was called. Next step: installation qualification with the deploy playbook.
Using gpt-transcribe stays blocked until a timing source is chosen and
validated. Current state: the first dated section of docs/llm/HANDOFF.md. LLM-DocKit is at 4.30.0 (docs/llm/DOCKIT_ADOPTION.md).

The dated sections below are history. Where they disagree with
docs/llm/HANDOFF.md, HANDOFF is right: in particular the 2026-11-12 section says
that 0.43.5 was not deployed, and 0.43.6 has been installed since 2026-11-13.

## Automatic key and account failover prepared - 2026-11-12

Last Updated: 2026-11-12 - Claude (Fable 5.2).

Carlos decided (D-029) that Media2Text must move by itself to the next key of
the same account, then to the next account, when a key is rejected or out of
credit, and must tell him every time, above all when the service changes.
Source 0.43.5 for this is prepared on task branch work/stt-failover-20261112.
It is NOT deployed (the NAS runs 0.42.2). Four independent reviews (of 0.43.0,
0.43.1, 0.43.3 and 0.43.4) said do not merge or deploy yet; 0.43.5 answers the
fourth and awaits the next review (docs/llm/REVIEWS.md). The switch is off by default. Read
docs/operations/STT_FAILOVER_2026-11-12.md before touching account routing; the
safety rule there must not be weakened.

### Open work - next concrete step

The requesting session sends branch work/stt-failover-20261112 back to Codex
for review of the current candidate, then merges and deploys it with
docs/operations/DEPLOY_PLAYBOOK.md. After that Carlos orders his accounts and
turns the switch on in Settings. The Telegram message needs separate Home Infra
and Sentinel work. Details and Trace Anchor: docs/llm/HANDOFF.md.

## Media2Text account delivery readback - 2026-10-24

Last Updated: 2026-10-24 - Codex.

The account UI is installed and usable. Reviewed native/shared reader and recovery
receipts are retained in docs/operations/STT_ACCOUNT_UI_IMPLEMENTATION_2026-10-23.md. Full owner delivery remains incomplete;
functional installation is not generalized to unresolved access/documentary gates.

### Open work - next concrete step

Installed account UI is usable. Complete the existing-password event binding and owner delivery witness after Home/Sentinel documentary holds are resolved; no audio or budget change is authorized.

### Trace Anchor

- Role: executor
- Sent: 2026-10-24 02:39:11 CEST (00:39:11 UTC)
- Subject: actual account and documentary readback; retained formal gates
- Resulting state: HEAD=f1ceaba62003e936152b081d3b27bcd7c8cc3d70; version=0.42.2; gate=pending-integration
- Repo state: published task source clean before this receipt; primaries and peers preserved
- Validation: actual browser, private recovery, native/shared history and bounded previews verified; complete owner delivery FAIL retained
- Next gate: Installed account UI is usable. Complete the existing-password event binding and owner delivery witness after Home/Sentinel documentary holds are resolved; no audio or budget change is authorized.
- Dossier: no_change after reviewed curation; P shared3/R shared9 actual readers pass; H/S shared holds retained

## Current account delivery - 2026-10-24

Media2Text 0.42.2 is installed and its real account/login/recovery checks pass. Follow docs/llm/HANDOFF.md and the operator guide; formal access metadata and reviewed documentary delivery remain open. Earlier independent priorities are unchanged.

<!-- doc-version: 0.44.0 -->

## Current continuation - approved STT account administration, 2026-10-23

Carlos approved the concrete account UI proposal with Go. Continue
`docs/operations/STT_ACCOUNT_UI_IMPLEMENTATION_2026-10-23.md` and D-028.
The candidate 0.42.0 implements encrypted accounts, write-only keys, recent
password confirmation, manual defaults and pinned URL/upload/intake/scheduler
selection. All 246 tests and backend/web production builds pass. Exact
claude-opus-5-5/high R2 returned SOURCE_GO after R1-R4 corrections; see REVIEWS.
The real component passes isolated synthetic mobile/tablet/desktop use. Actual
deployed UI, owner/consumer acceptance and private NAS restore remain pending.
Identity0.41.4/f7aedf1 and owner70e25b1e are published; the actual build
matrix passes with current guidance. The 0.42.0 functional bytes remain exact
R2 reviewed source. No product NAS deployment, secret provisioning, legacy
import or paid STT has occurred. Existing NAS0.39.3 stays available.

The executor owns the remaining work: qualify/publish the exact existing-login
owner disposition and required Sentinel/consumer integration, finish responsive
UI and private restore proof, then deploy immutable reviewed artifacts and verify
real access/use/logout. No additional general Go or provider choice is pending.
Dossier refresh is required for the accepted feature/next-step change; shared
publication must preserve its actual reader limits and prior history. The new
Birth/auth records are an existing-project retrofit, not permission to bypass
runtime checks. Their build-only constraint does not replace the separate
operational authority and required delivery ledger.

The earlier proposal-only statements below retain their dated scope and are
superseded only by D-028. Adaptive audio preparation/reporting, the long-file
budget gate and M1/M2/M3 acceptance retain their prior owners and scope.


## Multiple provider accounts in the UI - 2026-10-23

Last Updated: 2026-10-23 - Codex.
Carlos clarified that adding tokens from his different provider accounts must
be easy inside the existing UI. The live desktop/mobile Settings page currently
has only an informational API-key panel. The proposal in
`docs/operations/STT_ACCOUNT_UI_PROPOSAL_2026-10-23.md` explains the reusable
adapters, missing private credential store/API, simple account form and explicit
account selection. No frontend/backend implementation or deployment is claimed.
The agent inspected the actual view; exact Opus 5.5/high returned CONSENSUS_GO
and SOURCE_GO for this proposal, without implementation or runtime approval.
The next technical scope would deliver account management and selection together;
credit integrations and the earlier audio/report proposal remain separately open.
Existing M1-M3 and budget gates retain their status. Dossier assessment: no_change
for this reviewed proposal. Trace: role=advisor; baseline=573cfee;
sent=2026-10-23 20:24:02 CEST (18:24:02 UTC); gate=proposal-reviewed.


## STT provider and long-audio audit - 2026-10-23

Last Updated: 2026-10-23 - Codex.
Trace: role=auditor; sent=2026-10-23 11:47:13 CEST (09:47:13 UTC);
subject=STT accounts, credits and provider-aware audio preparation;
state=audited, proposal only; HEAD baseline=9df9de1; version=0.41.3;
validation=read-only runtime/API/source checks and exact Opus 5.5/high;
next=finish account balance evidence, then select any technical change;
Dossier=no_change (existing M2 limits retained).

[Audit and proposal](docs/operations/STT_PROVIDER_AUDIT_2026-10-23.md) records
credential custody, unknown provider balances, the unavailable OpenAI path,
byte-only splitting, the AssemblyAI upload-cap mismatch and merge/retry risks.
The cloud consoles permit remote management when Carlos has the account login
and required billing permissions. To finish the numeric balance check, Carlos
signs into the existing Deepgram/AssemblyAI accounts and opens Billing; the
executor currently has neither billing API access nor an authenticated browser
session. A balance must identify its project and observation time. Secret values
stay in Doppler. Edits take effect only after a scoped container recreation.
The agent owns technical execution once Carlos selects that scope. No account,
key, budget, replay, runtime deployment or paid transcription was changed here.

The long-recording request remains blocked by the existing economic policy;
completed results have a separate private export. The proposed planner/report
and optional per-item exception are not implemented or accepted policy. M1
actual-device acceptance, M2 daily reliability, M3 and connection work retain
current priorities. This documentation task does not close those product gates.


Publication receipt: audit and task records are published at 172f878. Idea
continuity CI39935749137 passed. General CI39935749214 stopped at the web
dependency audit (Next.js critical advisory); its lockfile is byte-identical to
the starting baseline. Subsequent test/build steps were skipped. This audit
claims local documentation checks and independent source review, not a green
application CI or runtime remediation. The existing application release/security
follow-up remains open; no dependency bytes were changed here.

## Dedicated Dossier delivery - 2026-10-07

Last Updated: 2026-10-07 - Codex.
Media2Text now has its own Dossier in Portal, linked from its existing service
card. Published integration guidance, owner admission/plan, native L1/shared S1,
all five Spanish sections at 390/840/1440 pixels, exact history, role denials and
isolated same-NAS recovery are verified. Existing readers, histories, service
identities and application runtime are preserved. Source is 0.41.3; runtime is
0.39.3. D-027 and docs/operations/DOSSIER_ADOPTION_2026-10-07.md retain evidence.
This supersedes earlier legacy-unresolved wording for this dedicated adoption.

Carlos's next product step is still the M1 reading test on computer and Android:
recognize, read, search a phrase and reopen offline. The existing private Spanish
M1 guide names the prepared package. The agent owns technical failures and keeps
M2 reliability/note updates, M3 Cortex and earlier connections independently open.
No new provider spend, replay, scheduler or application deployment occurred.
The final meaningful Dossier/Home refresh and independent delivery readback are
being closed; receipt-only updates then assess no_change.

Final receipt (2026-10-07T22:56:02Z): reviewed Media S2 and Home S18 are published,
readable and restored with exact history; scoped DELIVERY_GO. The dedicated
Dossier task is closed. Closing receipts assess no_change; M1/M2 and the full
application delivery gate remain open. See docs/operations/DOSSIER_ADOPTION_2026-10-07.md.

## Idea continuity adoption - 2026-10-07

Last Updated: 2026-10-07 - Codex.
Carlos authorized durable idea continuity across the eight reviewed projects.
Read `docs/llm/IDEA_INDEX.json` before relevant brainstorming and
`docs/llm/IDEA_CONTINUITY_2026-10-07.md` for scope, validation and delivery.
Requests/suggestions retain origins, owners and recall triggers; existing
decision registers keep sole lifecycle authority. The first historical batch is
bounded and remaining coverage stays explicit. Product priorities and runtime
remain as recorded below. Independent exact Opus 5.5/high SOURCE_GO and final eight-project checks pass.
Source publication and DEV installation are verified. The scoped Dossier/recovery
delivery receipt is at the top of `docs/llm/HANDOFF.md`; source-only legacy owners
remain explicit. Exact Opus 5.5/high delivery review is GO; existing priorities stay.

## M1 preparation - 2026-10-07

Last Updated: 2026-10-07 - Codex.
Carlos authorized M1 preparation with exact Opus consensus and independent audit.
Fresh read-only evidence proves a post-M0 recording (October 2, 14:39 Madrid,
6m11s) already completed through Plaud and Media2Text. Reuse its verified note:
incremental transcription cost USD 0. The separate one-note package and Spanish
LEEME are delivered to the private NAS folder and byte-verified. Exact Opus
consensus is GO with R1-R4 applied; independent SOURCE_GO/RENDER_GO/DELIVERED_GO
are recorded. Portal 0.34.2 serves verified L8/S8 with seven old revisions preserved. Package: Media2Text-private/M1-20261007/Prueba-M1-20261007.zip.
M0 remains done; M1 is in progress, not accepted on the two devices yet.
Carlos now opens the new note on computer and Android and confirms recognition,
reading, phrase search and offline use on both devices. The agent owns delivery
and documentation. M2 then owns daily reliability and note-update delivery;
M3, base phases and connection waves retain their separate obligations.

The already enabled Plaud path automatically processes new recordings; today's
preparation neither enabled it nor called a provider. A new requested paid test
needs prior recording/specification and cost approval; that is not a global
approval interlock on the existing automatic path. Do not ask Carlos to make
another recording before that scope is explicit. Current 30-day internal ledger:
USD 21.050780 of 25, 2,288.1286 of 3,000 minutes, zero unresolved reservations.
The chosen result has one completed October 2 reservation estimated USD 0.056970;
this is not a vendor invoice. No cap, provider, runtime or frozen contract changed.
See docs/operations/M1_READING_TEST.es.md. Older dated observations below are retained history.


## Operator clarity and roadmap continuity - 2026-10-01

Last Updated: 2026-10-01 - Codex.
Carlos requires actionable operator status across projects. The managed
operator-clarity rule is selectively adopted; author/reviewer must inspect
current usefulness, one named next action, observable completion and the fate
of earlier work after priority changes. Existing priorities and runtime gates
remain. Source and installed-policy review are tracked in REVIEWS.md.

M0 accepted by Carlos on 2026-10-01: notes work on computer and Android, in
response to the explicit reading/search/offline question. Receipt:
docs/operations/M0_ACCEPTANCE_2026-10-01.md. Next agent action: check the
connection and current cost limits before preparing one new-recording M1 test.
M0 is complete; M1-M3 are proposed next. Base phases and connection work remain
retained obligations, not completed or newly activated parallel execution.

# LLM Start Guide - Media2Text

- Last Updated: 2026-09-23 - Codex (DocKit fleet update).
- Tooling update: see `docs/llm/DOCKIT_ADOPTION.md`; historical project status below is preserved.

## Read This First (Mandatory)

Welcome to Media2Text. Review the rules below and share this file with every LLM agent before contributing. The technical runtime/repo remains `youtube2text`; see docs/llm/DECISIONS.md D-018 before changing names. The canonical, version-managed rules live in the DOCKIT-TEMPLATE blocks at the end of this file; do not edit them outside those blocks.

Recommended reading order:
0. `~/src/home-infra/docs/` (network, servers, services, conventions -- shared across all projects)
1. This file (rules, workflows, and current expectations)
2. docs/PROJECT_CONTEXT.md (vision, architecture, current state)
3. docs/VERSIONING_RULES.md (version management policy)
4. docs/llm/README.md (LLM docs index)
5. docs/llm/HANDOFF.md (current work state and priorities)

## Critical Rules (Non-Negotiable)

<!-- DOCKIT-TEMPLATE:START leave-no-residue -->
### Leave no residue

A task is not done while something it created only in order to do the work
still exists. Authority: Carlos, 2026-11-26; `docs/LEAVE_NO_RESIDUE.md`.

1. Residue is what a task makes on the way and nobody will use afterwards: test
   and qualification containers, images built or pulled for a test, scratch and
   staging folders, temporary files, restore rehearsals, the task's own copies
   taken before a change, task branches and worktrees, superseded drafts, raw
   logs and transport archives.
2. Know what removes a disposable thing before creating it. Prefer forms that
   remove themselves (`--rm`, a self-deleting temporary directory, a stream).
3. Nothing that runs repeatedly may create and destroy a resource per request,
   poll or read. Use a long-lived process, a native tool or a cache.
4. Remove only what this task created and is authorized to remove, and verify
   that it is gone. A copy the task took before a change goes when the change is
   verified, unless the project's rollback or retention rule keeps it.
5. Anything kept is written down: what, why, who owns it and until when.
6. Custody, backup, rollback and history obligations prevail over this rule.
   Never delete or shrink evidence, backups, data volumes, other sessions' work,
   user data or objects of unknown origin in order to tidy up: report them. An
   unreferenced volume may hold data.
7. Closeout states what the task created, what it removed and what it kept under
   point 5. "Created nothing disposable" is a valid statement.

Applied by `docs/RUNTIME_LIFECYCLE.md` (runtime) and the `workspace-ownership`
section (workspaces). `workspace-leftovers` warns on backup/temporary files.
<!-- DOCKIT-TEMPLATE:END leave-no-residue -->

### Language Policy
- All code and documentation: English (update if your project needs a different language)
- Conversation with the user: Spanish
- Comments in code: English
- File names: English

### Documentation Update Rules
- Update docs/llm/HANDOFF.md every time you make a change.
- Append an entry to docs/llm/HISTORY.md in every session.
- HISTORY format: YYYY-MM-DD - <LLM_NAME> - <Brief summary> - Files: [list] - Version impact: [yes/no + details]

### Commit Message Policy
- Every response that includes code or documentation changes must end with suggested commit information:
  - **Title:** under 72 characters
  - **Description:** under 200 characters, focused on user impact and why the change matters
- Format:
  `
  ## Commit Info
  **Title:** <concise title>
  **Description:** <short explanation of what changed and why>
  `

### Version Management
- Check VERSION declarations in scripts or modules before editing.
- Do not bump versions without consulting docs/VERSIONING_RULES.md.
- Synchronize version numbers across related files when changes span multiple scripts.

### Environment Files (If Applicable)
- It is OK to update `.env.example` to reflect supported configuration (never commit real credentials).
- Never commit real credentials in `.env` or elsewhere.
- If a new variable is needed, document it in README and `docs/llm/HANDOFF.md`.

## Current Focus (Snapshot)

Source of truth: docs/llm/HANDOFF.md. Last Updated: 2026-12-04.
Source 0.44.0 (independently reviewed, not installed) makes timestamps a
requirement, D-030: models without them are
refused and untimed answers are withheld; gpt-transcribe is prepared and not
dispatched. LLM-DocKit 4.30.0 is adopted in the same tree.
Media2Text 0.43.6 is installed since 2026-11-13 with automatic key and account
failover (D-029) available and switched off; Deepgram nova-3 is active.
The account interface (0.42.2) has actual account/login/recovery proof.
The reviewed shared reader, full history and same-NAS restore are verified.
The exact formal access witness and owner/shared holds remain; Carlos can use
Settings through his existing access.
The Spanish operator guide is docs/operations/STT_ACCOUNTS_OPERATOR_GUIDE_2026-10-24.md.

M0 personal reading/search/offline acceptance is retained. M1 new recording,
M2 reliability and M3 Cortex keep their separate gates and priorities.
D-024 bilateral provisioning remains accepted backlog, independently gated.
D-025 ingress reconciliation remains required after future deploy/rollback.
The historical0.40.1 Transcript Ready pin is final-frozen; do not dispatch
that gate again. No paid STT, budget increase or scheduler activation occurred.

## Getting Started Checklist
- [ ] Read this entire file and update placeholders
- [ ] Review docs/PROJECT_CONTEXT.md
- [ ] Review docs/VERSIONING_RULES.md
- [ ] Read the current docs/llm/HANDOFF.md
- [ ] Confirm scope with the user
- [ ] Complete the work
- [ ] Update docs/llm/HANDOFF.md
- [ ] Add an entry to docs/llm/HISTORY.md

## Quick Navigation
- Project Overview: docs/PROJECT_CONTEXT.md
- Version Rules: docs/VERSIONING_RULES.md
- LLM Docs Index: docs/llm/README.md
- Current Work State: docs/llm/HANDOFF.md
- Change History: docs/llm/HISTORY.md
- Decision Rationale: docs/llm/DECISIONS.md
- Runbooks: docs/operations/

## LLM-to-LLM Communication
When handing off to another LLM:
1. Update docs/llm/HANDOFF.md with the current state and next steps.
2. Append an entry to docs/llm/HISTORY.md following the required format.
3. Ensure the snapshot in this file matches the latest status.

## Do Not Touch Zones
Use the Do Not Touch section in docs/llm/HANDOFF.md to flag any files or areas that must remain unchanged without explicit approval from the user.

---

Every change must be documented. If you are unsure about a rule, ask the user before proceeding.

<!-- DOCKIT-TEMPLATE:START operator-clarity -->
### Operator clarity and roadmap continuity

- Write all operator-facing status, roadmaps, Dossiers, reports and questions
  for someone returning without the chat. Use the configured product language.
- Explain the useful outcome, what works today, what remains, and one immediate
  next step: who acts, where, what they do, and the result they should see.
  Read recorded operator/device preferences before asking for missing details.
- Define completion with an observable user example. Unexplained phrases such
  as "private transfer", "acceptance verified", "gate" or "canary" are not
  actionable instructions. Keep technical evidence available separately.
- Explain priority changes with previous/new order, date, reason and authority;
  show what happens to the earlier unfinished work. Separate work lines and
  real dependencies. Array order does not establish progress or prerequisites.
- Preserve IDs, historical evidence, pending obligations and proposed/accepted
  boundaries. Prepared, published, deployed and personally tried remain distinct.
- Before delivery, author and independent reviewer read the actual operator
  view: what is usable, who does what next, what finishes it, and why the route
  changed. Correct ambiguity before claiming delivery. Schema PASS is not proof
  of comprehension. Follow LLM-DocKit docs/OPERATOR_CLARITY.md for examples.
- When meaningful operator state changes in a Dossier-enabled project, the
  executing agent must assess refresh versus no_change before task closeout.
  Milestone acceptance, decisions, priorities and next actions require refresh.
  Complete already-authorized capture, sharing review, publication and real
  reader readback without another reminder. No new project admission or wider
  source disclosure is implied. Report an actual blocker and retain the draft;
  do not call the Dossier current while it is stale. Receipt-only commits do
  not trigger another capture. See the closeout section in OPERATOR_CLARITY.md.
- Deliver every report, study, comparison or long explanation meant for the
  operator as a readable HTML page with a link that opens on a phone. Claude
  publishes it with its Artifact tool and gives the link; an agent without such
  a tool gives an equivalent HTTPS link or hands publication to one that has it.
  A Markdown file or a local path alone is never the delivery. Keep the chat
  summary short and put the link in it. See OPERATOR_CLARITY.md.
<!-- DOCKIT-TEMPLATE:END operator-clarity -->

<!-- DOCKIT-TEMPLATE:START idea-continuity -->
### Preserve and recall project ideas

Before brainstorming or resuming work, read `docs/llm/IDEA_INDEX.json` when
adopted, its relevant owner registers, and retained work. Follow
`docs/IDEA_CONTINUITY.md`. Preserve material requests, suggestions, constraints
and unresolved questions with attribution, stable identity, owner and recall
trigger. Reuse existing D/ADR/UP authority; the recall index never sets priority.
Before closing, compare the session's ideas with recorded dispositions and
reconcile newly closed tasks. Documented does not mean implemented. Author and
reviewer check semantic coverage; the validator only checks the declared corpus.
Run the idea check against the explicit reviewed start revision before publishing.
Retain unknown coverage and the historical-backfill cursor; never claim all chats
were captured. Complete the existing Dossier refresh/no_change assessment.
<!-- DOCKIT-TEMPLATE:END idea-continuity -->

<!-- DOCKIT-TEMPLATE:START doc-update-rules -->
### Documentation Update Rules
- Update docs/llm/HANDOFF.md every time you make a change.
- Append an entry to docs/llm/HISTORY.md in every session.
- HISTORY format defaults to `any`: either `- YYYY-MM-DD - <LLM_NAME> - ...` or `YYYY-MM-DD - <LLM_NAME> - ...` is accepted. Set top-level `history_format: dash` or `history_format: no-dash` in `.dockit-config.yml` when a project wants strict enforcement.
- Projects with a phase-based roadmap can opt into semantic phase drift checks with `.dockit-config.yml` `orientation_drift.enabled: true`; this fails when entry docs describe a completed roadmap phase as "next".
- Put long-form rationale in docs/llm/DECISIONS.md and link to it from HANDOFF.
- Prefer ASCII-only in docs/llm/* to avoid Windows encoding issues.
<!-- DOCKIT-TEMPLATE:END doc-update-rules -->

<!-- DOCKIT-TEMPLATE:START doc-sync-rules -->
### Documentation Sync Rules
- Keep this file's "Current Focus" section synchronized with docs/llm/HANDOFF.md "Current Status".
- Keep docs/STRUCTURE.md synchronized with the actual repository file tree.
- Keep docs/PROJECT_CONTEXT.md synchronized with architectural reality.
- Version markers (`<!-- doc-version: X.Y.Z -->`) in documentation files are managed by `scripts/bump-version.sh`. See `docs/version-sync-manifest.yml` for the full list of tracked files.
<!-- DOCKIT-TEMPLATE:END doc-sync-rules -->

<!-- DOCKIT-TEMPLATE:START commit-policy -->
### Publish work before declaring completion

Follow `docs/PUBLICATION_CLOSEOUT.md`. Finished authorized source changes are
validated, reviewed, committed and published in the same session through the
owner's ordinary workflow. Do not stop at a suggested commit message or leave
work uncommitted/unpushed without a concrete blocker and retained handoff.
A local commit or a task-branch push is not default-branch completion. Preserve
concurrent work, secrets, signing/review safeguards and history; never force-push
or publish outside existing authority. Reconcile a refused ordinary push and
retry. After publication, run `scripts/dockit-publication.py --require-published`
once, then retire task resources through the owner tool and verify absence.
Offline `publication-state` warns during work; the live final gate must pass
before declaring publication complete. Report actual commit and publication,
checks and retained exceptions rather than only suggesting what to commit.
<!-- DOCKIT-TEMPLATE:END commit-policy -->

<!-- DOCKIT-TEMPLATE:START version-management -->
### Version Management
- Every commit that changes served/product code, API, runtime config, deploy files, or validation tooling MUST include a version bump. Repo docs/README-only edits do not require a bump by themselves.
- For version bumps, run `scripts/bump-version.sh <new_version>`; do not edit version strings manually.
- The bump script reads `docs/version-sync-manifest.yml` to update all tracked files atomically.
- Validate sync with `scripts/check-version-sync.sh` (also available as pre-commit hook).
- Do not bump versions without consulting docs/VERSIONING_RULES.md for impact level (patch/minor/major).
- Do NOT batch multiple code commits without versioning. No exceptions.
<!-- DOCKIT-TEMPLATE:END version-management -->

<!-- DOCKIT-TEMPLATE:START env-policy -->
### Environment Files (If Applicable)
- Do not edit generated .env.example files directly.
- Never change or remove existing credentials in .env or equivalent secret stores.
- If a new variable is needed, document it in the relevant README and ask the user to add it manually.
<!-- DOCKIT-TEMPLATE:END env-policy -->

<!-- DOCKIT-TEMPLATE:START checklist -->
## Getting Started Checklist
- [ ] Read this entire file and update placeholders
- [ ] Review docs/PROJECT_CONTEXT.md
- [ ] Review docs/VERSIONING_RULES.md
- [ ] Read the current docs/llm/HANDOFF.md
- [ ] Install pre-commit hook: `cp scripts/pre-commit-hook.sh .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit`
- [ ] Run `scripts/check-version-sync.sh` to verify version markers
- [ ] Confirm scope with the user
- [ ] Complete the work
- [ ] Update docs/llm/HANDOFF.md
- [ ] Add an entry to docs/llm/HISTORY.md
<!-- DOCKIT-TEMPLATE:END checklist -->

<!-- DOCKIT-TEMPLATE:START llm-communication -->
## LLM-to-LLM Communication
When handing off to another LLM:
1. Update docs/llm/HANDOFF.md with the current state and next steps.
2. Append an entry to docs/llm/HISTORY.md following the required format.
3. Ensure the snapshot in this file matches the latest status.
<!-- DOCKIT-TEMPLATE:END llm-communication -->

<!-- DOCKIT-TEMPLATE:START trace-protocol -->
## Trace Protocol

Every substantive assistant turn in a DocKit-governed session must begin with
a compact `Trace` header, then continue with the normal explanation in prose.
This includes execution, audit, design opinions, recommendations,
brainstorming, clarifying questions, status reports, and go/no-go calls.

A turn is substantive if the operator might need to find it when returning to
a multi-window workflow: it contains a decision, opinion, recommendation,
status, audit, action, or clarifying question. Non-substantive turns such as a
pure acknowledgement under 50 characters do not require Trace, but emitting
Trace is always safe. The header is for orientation; it does not replace the
message.

Required chat header fields:
- `Role`: `executor`, `auditor`, or `advisor`
- `Sent`: `YYYY-MM-DD HH:MM:SS <local-tz> (HH:MM:SS UTC)`. The order and
  precision are mandatory: local time first, UTC second in parentheses, seconds
  included on both sides.
- `Subject`: current task, question, recommendation, or commit hash/title being implemented or audited
- `Resulting state`: what this message leaves true after it is sent
- `Repo state`: local branch vs origin and worktree status verified now
- `Validation`: checks run and result
- `Next gate`: who/what should act next

Time verification:
- Verify `Sent` before writing it; do not infer or mentally convert the time.
- If shell access is available, run both:
  ```sh
  date -u '+%Y-%m-%d %H:%M:%S UTC'
  TZ=Europe/Madrid date '+%Y-%m-%d %H:%M:%S %Z'
  ```
- Replace `Europe/Madrid` with `trace_protocol.local_timezone` from
  `.dockit-config.yml` when the project sets one.
- If the agent cannot verify the clock, write:
  `Sent: unverified client time YYYY-MM-DD HH:MM:SS <claimed-tz>`.
- Prefer generating the close-out scaffold immediately before sending it:
  ```sh
  scripts/dockit-trace-status.sh --format auto --role executor --subject "<commit/task>" \
    --validation "<checks>" --next "<next gate>"
  ```
  This prints current HEAD, local/upstream state, worktree cleanliness, version,
  and verified local/UTC time from git/date instead of relying on memory. In
  Orca, place the returned `::orca-visual` directive on its own line in the
  substantive reply, outside code fences; add `--language es` for Spanish
  operators. Do not select `--format text` merely to copy an example.

Recommended `Resulting state` shape:

```text
Resulting state: HEAD=<hash|unchanged (hash)>; version=<version|none>; gate=<opened|cleared|blocked|superseded|next-slice>; <short note>
```

Examples:

```text
Resulting state: HEAD=01f90bb; version=4.9.1; gate=cleared; supersedes audit of d6fc816
Resulting state: HEAD=unchanged (01f90bb); version=none; gate=cleared; ready for next slice
Resulting state: HEAD=unchanged (d6fc816); version=none; gate=blocked; requires executor patch v4.9.1
```

Use clear prose after the header. Explain what changed, why it matters, what
was verified, and what risk remains.

When reading an older Trace block, do not treat its `Repo state` as current
without checking the tree again. If the `Sent` time is more than a few minutes
old, or another LLM/operator may have acted since it was written, verify
`git status`, `git log -1`, and the current clock before acting on the report.

When `trace_protocol.enabled: true` is set in `.dockit-config.yml`, the durable
half is enforced by `scripts/dockit-validate-session.sh --check trace-protocol`:
- `docs/llm/HANDOFF.md` must contain a `## Trace Anchor` section.
- HANDOFF Trace Anchor commit times may use `YYYY-MM-DD HH:MM:SS UTC` or
  `YYYY-MM-DD HH:MM UTC`.
- A committed HANDOFF Trace Anchor is a durable repo-side anchor, not a
  guaranteed live HEAD pointer. Prefer neutral labels such as `Subject:` or
  `Trace target:`. Projects can set
  `trace_protocol.reject_current_anchor_label: true` to fail anchors labelled
  `Current target:` or `Current audit target:`.
- `docs/llm/HISTORY.md` entries dated on or after `trace_protocol.since` that
  reference backtick-quoted commit hashes must end with an inline footer:
  `Trace: role=executor|auditor|advisor; commits=hash1,hash2; state=...; validation=...; next=...`
- `commits=` contains only commits from the current repository. When the same
  HISTORY entry names a backtick-quoted commit from another repository, insert
  `external=repo@hash[,repo@hash];` immediately after `commits=...;`. The exact
  external hash must also appear in backticks in the entry. Example:
  `Trace: role=executor; commits=abc1234; external=forgeos@def5678; state=...; validation=...; next=...`

Projects can set the local timezone used in `Sent` with:

```yaml
trace_protocol:
  local_timezone: Europe/Madrid
```

Projects that do not use Trace-oriented LLM windows can disable the chat-side
convention with:

```yaml
trace_protocol:
  enabled: false
```

### Capability-based presentation

Use `scripts/dockit-trace-status.sh` to collect one snapshot. `--format auto`
(the default) emits a static HTML card when the client provides the writable
`ORCA_CHAT_SCRATCH_DIR` capability; show the returned `::orca-visual` directive.
Use `--language es` for Spanish operator views. When Orca supplies that
capability, HTML is the required operator-facing Trace presentation: verify
the collector returned `::orca-visual` and place it on its own line outside
code fences. Use `--format text` only when the receiver (human or agent)
cannot see Orca visuals or the operator explicitly requests text. If `auto`
returns text despite the capability, send that text and state the rendering
failure. Without the capability, `auto` returns text.
`docs/integrations/ORCA.md` defines the adapter.
No container, polling or network is needed. Delivered HTML is retained chat
history with a fresh filename, not disposable scratch. HANDOFF/HISTORY stay
textual; neither presentation replaces review provenance or freshness checks.

<!-- DOCKIT-TEMPLATE:END trace-protocol -->

<!-- DOCKIT-TEMPLATE:START do-not-touch -->
## Do Not Touch Zones
Use the Do Not Touch section in docs/llm/HANDOFF.md to flag any files or areas that must remain unchanged without explicit approval from the user.
<!-- DOCKIT-TEMPLATE:END do-not-touch -->

<!-- DOCKIT-TEMPLATE:START independent-review-policy -->
### Independent Review Policy

The operator-wide Claude default is Opus 5.5, exact model
`claude-opus-5-5`, with high effort. This applies to Claude advisory/coauthor
work and independent source review unless the operator explicitly selects a
different model for the task. The operator's 2026-09-23 decision supersedes the
previous inherited Fable-first / quota-only Opus fallback preference.

1. Select the exact model explicitly for non-interactive review; do not use a
   floating `opus`, `best` or `default` alias as audit provenance.
2. Record effective model, effort, command, candidate revision/tree and validation
   packet in `docs/llm/REVIEWS.md` when present, otherwise the audited revision's
   HISTORY entry. Verify returned model metadata; a self-reported model name in
   the answer is not evidence. Do not silently substitute Fable, older Opus,
   Sonnet, Haiku or another model. If the selected model is unavailable or the
   provider changes it, preserve the packet and keep the required review gate
   open; continue only authorized work that does not depend on that verdict.
3. When durable Trace is enabled, keep non-commit object IDs such as tree hashes
   as plain text in HISTORY and HANDOFF Trace Anchors. Backtick-quoted hashes are
   reserved for commit provenance and must resolve as commits. Never remove
   backticks from a commit to bypass validation; classify a cross-repository
   commit with the Trace `external=repo@hash` field instead.

The auditor is independent and read-only: it reads primary files and evidence,
does not edit the candidate, and returns evidence-backed findings. The executor
must verify each finding, reconcile disagreements with the same auditor session
where practical, and preserve explicit unresolved disagreement for the operator.
A review verdict does not authorize build, deployment, runtime, secrets,
infrastructure, lifecycle or acceptance changes.

This synchronized section changes the model preference, not other project review
requirements. Explicit task-specific operator choices remain authoritative. A documented
operator-approved project model exception remains an exception until explicitly
superseded; exclusion alone is not approval of a different model. Other project
review constraints remain in force. Projects that exclude this section through
`.dockit-config.yml` must keep the exception and its authority visible.
The source policy belongs to LLM-DocKit; Claude Code's user `model` setting is a
separate runtime default and does not prove that project copies were synchronized.

Roles are model-independent: see `docs/AGENT_ROLES.md`. Separate role, family,
actual/requested model, client, account alias, session and task. Two accounts of
the same family do not satisfy a required cross-family independent review.
ForgeOS owns runtime assignment/routing; projects own scope and acceptance.
Unknown effective model metadata remains unknown, never inferred from an alias.

<!-- DOCKIT-TEMPLATE:END independent-review-policy -->

<!-- DOCKIT-TEMPLATE:START runtime-lifecycle -->
### Retire disposable test runtime

Follow docs/RUNTIME_LIFECYCLE.md whenever a task creates disposable runtime.
Preserve durable evidence outside the container, then retire its exact ID and
verify disappearance before declaring success. Persist creation intent and run ID;
reconcile interrupted attempts before retrying. A failed cleanup stops that
producer. Respect host creation holds and allocation checks before engine writes.
Debug holds require an owner, reason, finite lease and next action. Record one
sanitized receipt per run in docs/llm/runtime; none is task-specific with a reason,
never inferred from missing records. Use scripts/dockit-runtime.py --strict for
runtime closeout. Do not delete unknown objects, data volumes, images or historical
snapshots by age. DocKit checks declarations; host reconciliation finds undeclared
objects. Installing this rule does not install a garbage collector.
Validation commands also own their children and scratch files. Avoid per-edit
history scans. Verify retirement on success, failure and cancellation and
reconcile an interrupted run before retrying. Follow docs/RUNTIME_LIFECYCLE.md.
<!-- DOCKIT-TEMPLATE:END runtime-lifecycle -->

<!-- DOCKIT-TEMPLATE:START failure-learning -->
### Learn from corrections

When Carlos or another operator points out a recurring factual or operational
error, fix the active task and follow `docs/FAILURE_LEARNING.md`. Record an
attributed case in `docs/llm/FAILURE_LEARNING.json`, trace the mistaken source
and current authority, add a concrete prevention artifact, and verify the
actual affected client or service. Do not close a case on documentation alone.
Run `scripts/dockit-validate-session.sh --check failure-learning` after adoption.
The check sees only declared cases; author and reviewer still reconcile the
conversation and the actual operator view.
<!-- DOCKIT-TEMPLATE:END failure-learning -->

<!-- DOCKIT-TEMPLATE:START workspace-ownership -->
### Parent-owned task workspaces that clean up behind themselves

The source root contains admitted primary projects. Tasks, experiments, reviews,
disk investigations and delivery branches belong to an existing project; their
folder names never make them independent projects. A new top-level project needs
an explicit operator purpose and `devenv admission add PROJECT` after validating
its canonical repository. Visibility is independent from lifecycle and sessions.

Work directly on the default branch in the project's primary checkout. Create a
task workspace only when another session or its uncommitted state occupies that
checkout: `task-workspace create --project OWNER --task ID --purpose "Specific
result" --reason "Why the primary cannot be used"` (add `--detach` where the
project publishes directly to main, such as Home Infra). Worktrees live under the
host's hidden worktree root; host-local locations stay out of portable records.
Read `docs/llm/WORK_INDEX.md` when present and `task-workspace status --project .`.

Closing a task workspace happens in the same session: publish to the default
branch, record the closed disposition (export/verify records where the project
keeps them), then run `task-workspace retire --project OWNER --task ID`. It
removes the checkout, its local branch and its merged origin branch only after
verifying a clean, published, unlocked and unused checkout whose ignored files
are regenerable caches. `task-workspace retire-branches` removes merged branches
left without a checkout. A task is not finished while a workspace, branch,
container, temporary directory or test service it created still exists, unless
its record names an owner, reason and deadline for keeping it. The
`workspace-leftovers` validator check fails on closed, unretired workspaces.

Retirement never covers unpublished, dirty, active, locked or custody-ambiguous
work: archive ignored evidence first and preserve unknown objects. Disposable
runtimes follow `docs/RUNTIME_LIFECYCLE.md`. Do not create task-named siblings
under the source root or auto-admit directories. The PATH guard protects
supported CLI workflows; direct Git binaries and other clients can bypass it.
<!-- DOCKIT-TEMPLATE:END workspace-ownership -->

<!-- DOCKIT-TEMPLATE:START footer -->
---

Every change must be documented. If you are unsure about a rule, ask the user before proceeding.
<!-- DOCKIT-TEMPLATE:END footer -->


<!-- DOCKIT-TEMPLATE:START delivery-evidence -->
## Optional Delivery Controls

For repeated delivery/infrastructure attempts, adopt `docs/DELIVERY_CONTRACT.md`
in the actual project mutation command. The project runs the real prerequisite
probe, records its observation, and calls `scripts/dockit-delivery-record.sh begin`
immediately before mutation; it records outcome and recovery afterward.

Copying scripts or a passing session validator is not integration. Require the
project's rerunnable negative test to demonstrate zero mutation calls for a failed
prerequisite, plus a current candidate-bound integration receipt. The journal
preserves attempt/review counts across sessions and versions. Repeating a failed
causal state or exhausting a budget requires bounded reassessment, never automatic
approval. Existing independent review and operational authority still apply.
Recovery must remain available independently of ordinary delivery checks.

Keep source publication, deployment and actual user acceptance separate. A short
HANDOFF names the observed result, current blocker and next concrete step.
<!-- DOCKIT-TEMPLATE:END delivery-evidence -->
