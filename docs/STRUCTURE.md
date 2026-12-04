Operator guide: docs/operations/STT_ACCOUNTS_OPERATOR_GUIDE_2026-10-24.md explains actual account use, custody, existing access and remaining formal metadata.

# Repository Structure Guide

This document describes the current repository layout for Media2Text. The
repository/runtime name remains `youtube2text` by design.

## Top-Level Layout

`
youtube2text/
+- README.md
+- LLM_START_HERE.md
+- INTEGRATION.md
+- HOW_TO_USE.md
+- infra.contract.yml # Project-owned Home Infra Protocol contract
+- docs/
+- fixtures/        # committed consumer evidence
+- src/
+- scripts/
+- tests/
+- output/          # generated
+- audio/           # generated
+- web/             # Next.js admin UI
+- .github/
+- ...
`

## Directory Descriptions

| Path | Purpose | Notes |
|------|---------|-------|
| docs/ | Central documentation, policies, and runbooks | Required |
| docs/MEDIA_PIPELINE_CROSS_PROJECT_ROADMAP.md | Cross-project ownership, sequencing, gates, and session dispatch prompts | Planning |
| docs/llm/ | LLM-specific handoff/history/decisions | Required |
| docs/operations/ | Runbooks and operational procedures | Recommended |
| infra.contract.yml | Home Infra Protocol project/job ownership and status declaration | Required for portal registration |
| fixtures/ | Sanitized, byte-stable consumer evidence with integrity manifests | Tracked |
| src/ | Application source code | Required |
| scripts/ | Utility scripts (dev, release, ops) | Optional |
| tests/ | Automated tests | Recommended |
| output/ | Pipeline results by channel/video | Generated |
| audio/ | Downloaded audio artifacts | Generated |
| web/ | Next.js admin UI (Phase 1) | Optional |
| .github/ | Issue/PR templates and workflows | Optional |

## `src/` Modules (current)

- `src/cli/` - CLI entrypoints and orchestration.
- `src/api/` - HTTP API runner (SSE, runs persistence, auth, webhooks, scheduler, watchlist, retention, rate limiting, metrics, uploads).
- `src/config/` - configuration loading from `.env`, optional `config.yaml`/`runs.yaml`, and non-secret defaults from `output/_settings.json`.
- `src/youtube/` - enumeration/metadata/download wrappers around `yt-dlp`.
- `src/transcription/` - provider interface plus AssemblyAI, Deepgram, and OpenAI Whisper implementations.
- `src/formatters/` - derived artifacts (`.txt`, `.md`, `.jsonl`, optional `.csv`).
- `src/storage/` - output layout, idempotency checks, processed-index scan, and persistence helpers.
- `src/pipeline/` - the orchestrated pipeline (events, planning, run execution, JSONL event emitter).
- `src/transcripts/` - canonical serialization, hashing, legacy v1 reads, and
  provenance-complete immutable Transcript Store v2 records.
- `src/jobs/` - bounded SQLite intake/lease/idempotency/outbox state plus
  transcript lifecycle projections, artifact workers, and delivery workers.
- `src/utils/` - filesystem/exec/logging helpers (incl. audio splitting).
- `docs/contracts/` - Media2Text-owned schemas/lifecycle plus byte-pinned
  producer compatibility profiles. The Plaud Mirror profile copy includes its
  producer manifest and `pin.json`; changes require a reviewed producer SHA.

## Naming Conventions

- Canonical identifiers: YouTube `channel_id` and `video_id`.
- Outputs live under `output/<channel_title_slug>__<channel_id>/`.
- File basenames are configurable (see `Y2T_FILENAME_STYLE` in README).
- Generated directories (`output/`, `audio/`) should not be committed.
- Environment variables are uppercase with underscores (e.g., `ASSEMBLYAI_API_KEY`).

## Onboarding Notes

1. Read `README.md` for usage and configuration.
2. If integrating: read `INTEGRATION.md`.
2. Review `docs/PROJECT_CONTEXT.md` and `docs/ARCHITECTURE.md` for roadmap.
3. Read `docs/llm/README.md` and then `docs/llm/HANDOFF.md` before coding.

## M0 offline reading

- `scripts/snapshot-markdown-input.mjs`: bounded read-only v1 evidence collection.
- `scripts/export-markdown-vault.mjs`: verified private Markdown projection.
- `tests/markdownVault.test.mjs`: integrity, exclusion, conflict and custody guards.
- `docs/operations/M0_MARKDOWN_READING.md`: ownership, transfer and acceptance.
- `docs/llm/WORK_INDEX.md` and `docs/llm/work/`: parent-owned task dispositions.

- `docs/operations/M0_ACCEPTANCE_2026-10-01.md`: Carlos's acceptance of M0 on computer and Android, next M1 preflight and the retained Dossier publication gate.

M1 preparation: `docs/operations/M1_READING_TEST.es.md`; task custody: `docs/llm/work/m1-preparation-20261007.json`.

## Idea continuity

- `docs/IDEA_CONTINUITY.md`: shared capture, recall and closeout rules.
- `docs/llm/IDEA_INDEX.json`: project-owned references, untracked ideas and bounded coverage batches.
- `scripts/dockit-ideas.py`: pinned structural and baseline validation.

## Required timestamps (2026-12-04, D-030)

- `src/transcription/openai/models.ts`: what this code base knows about OpenAI's transcription models (timestamps, announced shutdown).
- `src/transcription/timing.ts`: refusal of a model without timestamps before any request, and the judgement of the times a service returned.
- `src/pipeline/untimedHold.ts`: keeps a withheld, paid answer owner-only under `output/_untimed/`.
- `tests/sttTiming.test.ts`: the tests of the three files above and of their API surface.
- `docs/operations/STT_GPT_TRANSCRIBE_2026-12-04.md`: evidence, comparison, options and design.

## LLM-DocKit 4.30.0 additions (2026-12-04)

- `docs/PUBLICATION_CLOSEOUT.md`, `scripts/dockit-publication.py`: publication closeout rule and its check.
- `docs/AGENT_ROLES.md`, `docs/LEAVE_NO_RESIDUE.md`, `docs/FAILURE_LEARNING.md`, `scripts/dockit-learning.py`, `scripts/dockit-leftovers.py`: shared role, residue, failure-learning and leftover-workspace guidance and checks.
- `scripts/dockit-session-gate.sh`, `scripts/dockit-stop.py`, `scripts/dockit-trace-check.py`, `scripts/dockit-trace-render.py`, `scripts/dockit-trace-cobalt.html`, `docs/integrations/ORCA.md`: session gate and Trace helpers.
- `docs/PRE_PUSH_GATES.md`, `scripts/pre-push-hook.sh`, `scripts/dockit-install-pre-push-hook.sh`: upstream opt-in default-branch pre-push gate; sources only, not installed or adopted here.

## Media2Text Dossier integration (2026-10-07)

`AGENTS.md`, `CLAUDE.md`, `.claude/checklists/homelab-project.md` provide local
integration guidance. `.forgeos/dossier.json` declares only
`docs/operations/DOSSIER_STATUS.md`. The adoption receipt is
`docs/operations/DOSSIER_ADOPTION_2026-10-07.md`.

- `.forgeos/integration-plan.json`: owner-derived Portal/Dossier obligations.
- `docs/operations/DOSSIER.md`: project-native Dossier operating entrypoint.

## Automatic account failover (0.43.5 candidate)

- `src/transcription/errors.ts`: typed provider errors built from fixed parts and
  the fixed label lists; adapters classify; no provider string leaves them.
- `src/credentials/store.ts`: switch, ordered list, key health, audit events, notices.
- `src/pipeline/sttSession.ts`: one pin per recording and `transcribePiece`, the
  only place where work may move; `src/pipeline/run.ts` plans each recording on it.
- `web/lib/failoverNotices.ts`: notice wording (past tense) and current routing text.
- `web/lib/snapshotGate.ts`: keeps an older screen read from replacing a newer change.
- `web/lib/failoverNoticesProxy.ts`: the whole web side of the notices-only read,
  including the check that the API's answer really is that view.
- `web/lib/accountAction.ts`: one operator action from start to finish, also when
  its answer is lost.
- `tests/sttFailover.test.ts`: safety rule, order, caps, notices, disclosure and status shape.
- `docs/operations/STT_FAILOVER_2026-11-12.md`: decision record, error shapes, limits.
