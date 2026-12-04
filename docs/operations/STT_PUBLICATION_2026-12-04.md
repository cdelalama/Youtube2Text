# Required timestamps: publication and Dossier receipt - 2026-12-04

This is a receipt only. It adds no product decision and does not trigger a new
Dossier snapshot. The application was not installed on the NAS.

## Published source and validation

Media2Text 0.44.0 is on origin/main at 4bc6dfdeb132206a82842cbe9e0552350a8cf348.
Plaud Mirror 0.18.3 is on its origin/main at d80316c. Both adopted LLM-DocKit
4.30.0 from 25b6282; upstream was fetched again before publication and unchanged.
The existing commit hooks passed. No safeguard was bypassed.

Media2Text: 299 tests passed, zero failed; backend and web builds, API contract,
version/naming checks, session validator and explicit idea baseline a147421
passed. Plaud: npm test, version/session checks and explicit idea baseline
5690306 passed. Upstream DocKit self-test: 160 passed in its owner repository.
The adopter self-test attempt lacked the owner-only sync harness; the correct
upstream invocation passed. Existing lifecycle/long-HANDOFF/other-worktree
warnings are preserved, not reclassified as runtime acceptance.

The GPT parent independently audited the Fable source and inspected the built
Settings interface at 1440 and 390 pixels. Synthetic local login/logout 200,
untimed-model PATCH 400, no overflow and no real provider call. The native Fable
session then inspected those actual screenshots as author, not independent code
reviewer. A follow-up mobile viewport capture after scrolling centers the whole
model list at y=444..555 in a 1000-pixel viewport, clear of the fixed bottom
navigation; the apparent full-page screenshot overlap does not prevent reading.
Code and documentation audit: GO. Details: ../llm/REVIEWS.md.

## Exact executor and review scope

Requested executor: claude-fable-5-2, high effort, native session
3dc1737f-cc59-43ed-92ba-311611ce1ac6. CLI result modelUsage and native assistant
metadata confirm that model. Auxiliary claude-haiku-5-5 metadata is retained;
it is not represented as the executor or reviewer. The independent code auditor
is Codex/GPT parent 01a2429e-7cf3-7110-8d46-501461742306; exact model metadata is
unavailable in this client's receipt.

GPT authored the separate Spanish Dossier projection. Fable reviewed that
projection independently (not its own code): first GO WITH FIXES, nine findings
addressed, then GO after reading the final JSON and actual Portal screenshot.
Its visual review covered Ahora at 1440 pixels. GPT additionally opened the
mobile reader at 390 (no overflow) and Hoja de ruta, Decisiones (D-030 visible)
and Fuentes. The prior eight milestones were preserved; no alignment project
was silently admitted or started.

Both curation rounds were accepted through installed forgeos-capture-review,
schema 2, exact session/parent/round/invocation/result/native transcripts.
Manifest hashes: round 1 34e4597fd1c7d0e6a04df5ea4e0e9fb45bb7af369495ffc1029610a27ccc9d93;
round 2 81b814548dc11fdfe5c9e0ad4d80759b4d5719cfb5f3f13ea53cd6025a2bfe9b.
The hook-status check reports unknown (no durable hook outcome), zero recorded
errors; explicit accepted captures are the evidence, not inferred hook coverage.

## Dossier delivery

The existing pinned offline 1.1.0 engine was verified and used without changing
the project declaration or admission. Source: committed DOSSIER_STATUS.md at
4bc6dfd. Native local L6:
local:32cacc85a529b46cd800e25d2021832d71aa0288948a75d7c638b06e05b1d199.
Structural/sharing validation, capture and reviewed export passed. The first
export refused an absent destination; the caller explicitly created its private
directory and repeated successfully. The offline trace has no knowledge of
shared publication; its local_unpublished label does not override this receipt.

Existing host-owned SSH binding and persistent Dossier service were used.
Candidate 46f996e096c6180cebe489bc44fece8980ac0a3f71511709a52fdd72ac8ef37d was
incorporated. Shared revision 4:
shared:856505a8e40daae2dab1f5d25ce8ab810fa9aa006871c702307deef6b0759a79.
Published 2026-12-04T20:56:44Z. Exact remote readback matches the reviewed content;
all three previous shared records are unchanged. The two November changes shown
by the reader were in local L5 but not previous shared revision 3, so their
appearance in this shared increment is expected. No original capture was edited.

[Actual reader](https://infra.lamanoriega.com/dossier/shared/youtube2text?revision=shared%3A856505a8e40daae2dab1f5d25ce8ab810fa9aa006871c702307deef6b0759a79): HTTP 200, current revision 4 of 4, headline and actionable
next step read in the real browser. Plaud Mirror had a validated no_change
assessment; its local L9 and shared revision 9 were not advanced by tooling work.

## Limits and custody

The NAS observations remain Media2Text 0.43.6 with Deepgram nova-3 active and
automatic failover off; Plaud Mirror 0.18.2. No deployment, key/account change,
paid audio call or quality benchmark occurred. GPT-Transcribe is prepared only
as a format adapter and remains blocked for ordinary work pending a validated
timing source. Installation qualification is the next separate operational step.

Nonblocking wording follow-up before a future deployment: Settings describes
alignment as the only way to time GPT text, whereas the report also allows future
provider-native timestamps. The current model has neither; this does not enable
untimed work. Portal collapses paragraph breaks in its existing reader; that is
owned by the reader project, not changed here.

Private evidence: ~/.local/state/plaud-mirror/gpt-transcribe-20261204, owner
Carlos/project agents, retention review 2027-01-03 (CUSTODY.json). Required native
review and Dossier history remain durable evidence. The two task-created DocKit
backups are retained for rollback until that retention review or the next accepted
upgrade. Test fixtures, temporary servers and executor-owned guide/cache files
were removed; no container, image, branch or worktree was created. Pre-existing
build outputs were rebuilt in place and preserved. Other worktrees and unknown
temporary objects were not removed.
