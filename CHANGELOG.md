# Changelog

All notable changes to Media2Text/youtube2text are documented here. This file
is tracked by `docs/version-sync-manifest.yml` and updated via
`scripts/bump-version.sh`.
For the detailed, append-only session log see `docs/llm/HISTORY.md`.

## [0.44.0] - 2026-12-04

Transcripts need their times (Carlos, 2026-12-04, D-030). Reviewed source, not
deployed; no provider was called and no credential or runtime changed. Design,
evidence and the model comparison: `docs/operations/STT_GPT_TRANSCRIBE_2026-12-04.md`.

### Added

- The OpenAI adapter knows its models (`src/transcription/openai/models.ts`): `whisper-1` (segment timestamps; OpenAI announced its shutdown for 2027-02-26) and `gpt-transcribe` (text and detected languages only, no timestamps). `GET /providers` reports `supportsTimestamps` and, for OpenAI, the state of each known model; Settings shows it read-only.
- A model without timestamps, or one this version does not know, is refused before any provider request: at configuration load (whichever provider is active, because an automatic account change keeps the model), in `PATCH /settings` (400 `stt_model_without_timestamps` / `stt_model_unknown`, nothing stored), in run overrides (400), at run and intake admission (409) and in the provider factory, which every automatic account change also goes through.
- What a service actually returned is judged before anything is saved: every spoken segment needs a finite, non-negative start and an end not before it, and for a split recording each piece's own answer is judged as well as the merged result. An answer that fails is never delivered: no transcript files, no Transcript Store record, no Transcript Ready event. The paid answer is kept owner-only under `output/_untimed/<run>/<item>.json` (a reserved directory the library API never serves), the item fails with a fixed text naming that file, and the work is not sent again to any key, account or service.
- The documented `gpt-transcribe` request and answer are described by two pure, tested functions (`openAiRequestFields`, `parseOpenAiResponse`). No ordinary or automatic path can dispatch that model; this is a prepared foundation for a later, separately approved timing-alignment stage, not a migration.

### Changed

- `openaiWhisperModel` used to accept any string. Only `whisper-1` worked with this adapter; any other value is now refused at load instead of failing at the provider. The default stays `whisper-1`, the provider id stays `openai_whisper`, and persisted selections and the active Deepgram configuration are untouched.
- An answer with text but missing or unusable times used to be stored as a completed transcript without saying so; it now fails the item as described above. This applies to all three services.

### Fixed

- OpenAI's advertised size limit is 25 MB (25,000,000 bytes); the adapter declared 25 MiB (26,214,400), so a file between the two was sent whole although it could exceed that limit. It is now split first.

## [0.43.8] - 2026-12-04

Intermediate tooling snapshot of the same working tree as 0.44.0; it was never
committed or published on its own.

### Changed

- Adopt LLM-DocKit 4.30.0 by a full template sync (recorded identity was 4.12.3 with later selective updates): publication closeout, agent roles, leave-no-residue, failure learning, workspace ownership and Orca/Trace rendering guidance; the bounded Stop gate, trace check and trace renderer; refreshed version-bump, version-check, validator and idea helper. The opt-in default-branch pre-push gate arrives as source only: no Git hook is installed and no project gate is adopted. Tooling and documentation only; the application runtime is unchanged.

## [0.43.7] - 2026-11-20

### Changed

- Adopt reviewed disposable-runtime lifecycle and advisory receipt validation; runtime unchanged.

## [0.43.6] - 2026-11-13

### Fixed

- The banner's read of pending failover notices can no longer be pushed past the web proxy's limits by the number of notices. `GET /provider-accounts?view=notices` now carries at most the 50 newest pending notices (`NOTICES_VIEW_LIMIT`) and `total`, the count of all of them; before, it carried every pending notice, and with more than 500, or an answer over 262,144 characters, the proxy refused it and the console kept showing what it last knew without saying so. First follow-up of the fifth independent review (docs/llm/REVIEWS.md).
- A banner read that fails is said on the banner. From the second failed read in a row every screen shows "Estado sin comprobar" with a sentence that what is shown may be out of date; one applied answer clears it, and an answer dropped because the screen changed meanwhile does not.

### Changed

- The web proxy of the notices view reads `total` (a whole number of any size, never less than the notices carried) and still accepts the view of an API from 0.43.0 to 0.43.5, which has no `total`: its list is its own total. The banner's "there are N more" uses the total.
- `openapi.yaml`: `FailoverNoticesView` requires `total` and bounds `notices` to 50 items.
- Operator guide: what "Estado sin comprobar" means and where every pending notice is listed.

## [0.43.5] - 2026-11-12

Answers the fourth independent review (of 0.43.4: do not merge yet, two release
blockers and two follow-ups). Still source on task branch
`work/stt-failover-20261112`; not deployed; review pending. See
`docs/llm/REVIEWS.md`.

### Behaviour changes that apply even with the automatic switch off

In addition to the list under 0.43.4:

- A provider error never repeats a string the provider sent. The optional part
  in square brackets is now a label from a fixed list of this code base
  (`[ASR_PAYMENT_REQUIRED]`, `[rate_limit_exceeded]`, ...); a provider code that
  is not in the list reads `[other]`.
- The AssemblyAI job identifier no longer appears in any log line or error. The
  log line is `Transcription started: AssemblyAI accepted the job`; a job that
  ends in error reads `AssemblyAI error: transcription-failed; the accepted job
  ended in error at the provider`.
- The public status route reports `degraded` while the selected account cannot
  take work (disabled, current key revoked, or another service), also with no
  notice pending. The default response shape is unchanged.
- A change on the accounts screen whose answer is lost is not sent again: the
  stored state is read back and shown, with a message that says so.

### Added

- `view: "notices"` marks the answer of `GET /provider-accounts?view=notices`.
- `selection_unavailable` in the opt-in `stt_account_failover` status check.
- Operator guide (Spanish): what to check before turning the switch on.

### Changed

- Provider error labels come from fixed lists (`DEEPGRAM_ERROR_LABELS`,
  `OPENAI_ERROR_LABELS`, `fixedLabel` in `src/transcription/errors.ts`). The
  `acceptProviderToken` filter and the `token` field of `ProviderError` are
  removed; the typed field is now `label`.
- `runAccountAction` has a new outcome, `uncertain`, and treats a lost answer
  or a 5xx as "may be stored": read back, then tell the banner.

### Fixed

- Disclosure: a provider string shaped like an identifier could still carry a
  key as a separated fragment (`AB-CD`) or dotted, and reach errors, logs and
  events. No provider string reaches them now.
- Mixed rollout: the web proxy of the notices view passed on whatever the API
  answered. An API older than 0.43.0 ignores the query and answers the account
  listing, which would have reached the banner on every screen. The proxy now
  accepts only an answer marked as the notices view, rebuilds it from the
  allowed fields and refuses anything else with a fixed error.
- An enabled switch could show as off until the next refresh when the answer
  to the change was lost after the server had stored it.
- The public status said `ok` while admission refused new work because the
  selected account was unavailable.

## [0.43.4] - 2026-11-12

Answers the third independent review (of 0.43.3: do not merge yet). Still source
on task branch `work/stt-failover-20261112`; not deployed; review pending. See
`docs/llm/REVIEWS.md`.

### Behaviour changes that apply even with the automatic switch off

Installing this release changes no routing until the switch is turned on, but
it does change the following, whatever the switch says:

- Every speech-to-text provider error now reads with fixed parts only, for
  example `Deepgram error: server-error (HTTP 503)` or `OpenAI Whisper error:
  rate-limit (HTTP 429) [rate_limit_exceeded]`. The provider's own response
  text is no longer included anywhere: not in job errors, logs, run records,
  events or API responses. This covers timeouts and network failures
  (`Deepgram error: timeout`, `AssemblyAI error: network`), an AssemblyAI job
  that ends in error (`AssemblyAI error: transcription-failed [<job id>]`) and
  its polling time-out. Anything that matched on the old texts must be updated.
- A key that a provider definitively refuses, or that fails an access check, is
  marked "rejected" or "out of credit" on the accounts screen and stays marked
  until the operator clears it. With the switch off the mark is information
  only: the key is still used.
- The console re-reads account state and notices every 20 seconds while it is
  visible, and shows a band on every screen when a notice is pending or when
  new jobs are being refused because the selected account is disabled or its
  current key is revoked. The "New jobs" line states that reason.
- `GET /provider-accounts` refuses any query other than exactly `view=notices`
  with 400.
- The legacy key pool no longer logs the first characters of a key.
- The private credentials database gains the tables `failover_order`,
  `key_order`, `key_marks`, `failover_events` and `failover_notices`. 0.42.2
  ignores them, so rolling back is safe.

### Added

- "Selected account unavailable" is its own state, distinct from the existing
  configuration, with its reason shown in Spanish on the settings line and in
  the band.

### Changed

- Provider errors are typed (`ProviderError`: provider, HTTP status, category,
  at most one validated machine token). `sanitizeProviderErrorText` is removed;
  no provider text is forwarded.
- Selecting an account tells the band only after the whole operation, including
  when the provider could not be activated.
- The web side of the notices-only read is one unit,
  `web/lib/failoverNoticesProxy.ts`.

### Fixed

- A selected account that could not take work was shown as "existing
  configuration" in the band while new jobs were actually refused.

## [0.43.3] - 2026-11-12

Test-only follow-up to 0.43.2; no product code changed. Still source on task
branch `work/stt-failover-20261112`; not deployed; review pending.

### Added

- The disclosure test now also covers the switch-off path, where a provider
  refusal becomes the job error itself and reaches logs, events and run records.

### Changed

### Fixed

## [0.43.2] - 2026-11-12

Answers the second independent review (of 0.43.1: do not merge yet). Still
source on task branch `work/stt-failover-20261112`; not deployed; a third review
is pending. See `docs/llm/REVIEWS.md`.

### Added

- A notices-only read (`GET /provider-accounts?view=notices`) for the banner
  shown on every screen: pending notices and current routing, with no account
  listing and no key suffix of the existing configuration.

### Changed

- Key hints (last four characters) appear only on the authenticated accounts
  screen and inside its failover notice. Refusal and failover errors are built
  from fixed provider, status and reason codes and no longer carry provider
  text; provider text kept in older errors has every key fragment of four or
  more characters redacted.
- "Out of credit" and "rejected" are two independent marks on a key. Only "mark
  as available" clears "out of credit"; an accepted access check clears only
  "rejected".
- The destination of every move is chosen at that moment, on current health,
  order and the keys the recording was already refused with; a recording that
  ends on the same key as a sibling gets its own audit event and notice.
- Notices describe the event in the past tense; current routing is shown apart.
  The stopped-recording notice and error say that transcribing it again repeats
  the parts already done and that those can be charged again.

### Fixed

- A periodic refresh that started before a change could replace the newer
  screen state (the switch showing off after it was turned on).
- A key re-enabled while a recording was running could be offered back to the
  recording it had refused, leaving a healthy key untried.
- A test helper captured standard output and could hide a test result.

## [0.43.1] - 2026-11-12

Answers the independent review of 0.43.0 (do not merge yet: one blocker, six
should-fix). Still source on task branch `work/stt-failover-20261112`; not
deployed; re-review pending. See `docs/llm/REVIEWS.md`.

### Added

- A distinct "recording stopped" notice and audit event for a partly
  transcribed recording whose next candidate is another service.
- The console banner now shows on every screen including Settings; the console
  and the open Settings screen re-read notices and key state every 20 seconds.
- A status-only log line for refusal-looking provider answers that match no
  documented shape.

### Changed

- Key health is latched: only the operator's reset, or his successful access
  check for a rejected key, clears a mark. A completed transcription no longer
  clears it.
- Every automatic change produces a pending notice; a dismissed notice no
  longer silences a later identical change.
- Whether a recording may move is decided before any pin is rewritten.
- Provider shapes limited to documented ones: OpenAI 402 and non-region 403,
  AssemblyAI 402 and older credit wordings, and the AssemblyAI negative-balance
  answer outside the create call no longer move work.

### Fixed

- Blocker: each attempt's availability guard and local revocation now follow
  that attempt's own key, not the run's current key, when another recording of
  the same run has moved the run.
- The fixed limit of 25 attempts could stop before recording a refusal; the loop
  is now bounded by the keys and records every definitive refusal.

## [0.43.0] - 2026-11-12

Source prepared on task branch `work/stt-failover-20261112`; not deployed.
Decision D-029. Details: `docs/operations/STT_FAILOVER_2026-11-12.md`.

### Added

- Automatic key and account failover for saved transcription accounts. One
  switch in Settings, off by default, plus an operator-ordered list of accounts
  (it can mix services) and an order for each account's keys.
- Key health per key (ok, rejected, out of credit or quota), set only from a
  definitive provider answer, shown with the time since when. "Mark as
  available" re-enables a key.
- A notice in the web UI for every automatic change, kept until dismissed and
  shown as a banner on every screen. It names the account and key (last four
  characters) that stopped, the reason and what took over, and states in plain
  words when the transcription service changed and that quality may differ.
- Audit events for every automatic move, with no secret values.
- Typed definitive-refusal errors in the Deepgram, OpenAI and AssemblyAI
  adapters.
- Opt-in `stt_account_failover` check on the public status route with
  `?include=stt_account_failover` (`pending_notices`, `service_changed`,
  `blocked`).

### Changed

- Work moves to another key or account only when the provider definitively
  refused the request before accepting the audio. Timeouts, network errors,
  5xx, rate limits and anything after acceptance fail the job as before.
- The transcript record names the service that actually produced it after a
  cross-service move. Transcript Ready v1 is unchanged.
- The default status response keeps its exact three-check shape; a pending
  automatic change degrades its aggregate condition and summary.
- Existing usage caps apply to the service that ends up doing the work.

### Fixed

- The legacy key pool no longer logs the first characters of a key when it
  cools a key down; it logs the key's position in the pool.

## [0.42.2]

- Wait for public web readiness during deployment; accept relative and absolute
  canonical login redirects while rejecting foreign origins and lookalike paths.
- Bound deployment HTTP requests and retain automatic rollback on real failures.
 - 2026-10-23

### Added

### Changed

### Fixed

## [0.42.1] - 2026-10-23

- Update Zod to4.6.7, preserve explicit run overrides and bound invalid video collections before element validation. CLI and YAML video ID lists now share the API limit of5000 entries.

### Added

### Changed

### Fixed

## [0.42.0] - 2026-10-23

### Added

### Changed

### Fixed

## [0.41.4] - 2026-10-23

### Changed
- Publish existing-project identity, existing-password access declaration and the owner-derived integration plan before the separately reviewed account feature release.
- Refresh pristine standard Protocol instructions and reviewed metadata checks for document version markers and exact authority filenames. No application behavior or runtime change.


## [0.41.3] - 2026-10-07

### Added

- Adopt the published homelab integration guidance, owner-derived plan and narrowly curated dedicated Media2Text Dossier.

### Changed

- Version the new Dossier configuration as source 0.41.3; the active NAS application remains 0.39.3.

### Fixed

- Keep the naming guard strict for environment variables while accepting the exact frozen owner admission document reference.
- Resolve missing project-local integration instructions while preserving product and device acceptance gates.

## [0.41.2] - 2026-10-07

### Changed
- Preserve project ideas through a pinned continuity index, session/CI checks and bounded historical recovery without changing product priorities.

### Added

### Changed

### Fixed

## [0.41.1] - 2026-10-07

### Fixed

- Update the existing web transitive `source-map-js` lock from 1.2.1 to 1.2.2
  for GHSA-68fv-2mgg-jv7q, restoring the dependency audit without weakening CI.
  Application code and API schemas are unchanged; source version metadata is
  synchronized. NAS 0.39.3 is not deployed or restarted by this source patch.

### Changed

- Document verified zero-spend M1 note reuse, the private two-device reading
  instructions and the explicitly retained M2 reliability obligations.

## [0.41.0] - 2026-09-30

### Added

- Offline verified Markdown vault export for existing Plaud transcripts, with
  Spanish reading/index content, separate source-admission validation, exclusion
  policy, edit-conflict protection and deterministic manifests.
- Read-only bounded snapshot collector and regression coverage. No NAS runtime
  deployment, new transcription or automatic device synchronization.

### Changed

- Prioritize M0 desktop/mobile reading and retain M1-M3 and device acceptance gates.
- Correct current source-version prose while preserving historical contract pins.

### Fixed

- Refresh compatible dependency locks to resolve existing npm audit findings
  before source publication; the NAS runtime is not upgraded by this change.

## [0.40.3] - 2026-09-23

### Changed
- Updated DocKit delivery checks and Opus 5.5 review policy; no runtime deployment.




## [0.40.2] - 2026-09-12

### Added
- Added the centrally managed Fable-preferred, exact-Opus fallback review
  policy.

### Changed
- Preserved Media2Text code, deployed runtime, frozen artifacts, delivery,
  replay, spend, and full-template provenance.

### Fixed
- None.

## [0.40.1] - 2026-07-18

### Added

- Add Draft 2020-12 contract validation tests for valid and contradictory
  Transcript Ready event variants.

### Changed

- Track mutable consumer review and freeze state through external commit and
  SHA-256 pins instead of embedding it in immutable schema bytes.

### Fixed

- Couple `transcript.ready` to `current/true` without `sourceLifecycle`, and
  `transcript.withdrawn` to `withdrawn/false` with required source lifecycle
  evidence. Valid producer events are unchanged; contradictory payloads now
  fail schema validation.

## [0.40.0] - 2026-07-17

### Added

- Add Transcript Store v2 with typed source recording time and exact provider,
  model-version, run, source-artifact, and representation provenance.
- Add cursor-complete transcript reconciliation, revision/current/tombstone
  projections, and a least-privilege Cortex transcript reader credential.

### Changed

- Revise Transcript Ready v1 after Cortex review with retranscription,
  supersession, source-owned withdrawal, HMAC replay-window, and key-rotation
  semantics. Delivery remains disabled pending consumer re-review.

### Fixed

- Preserve Plaud `createdAt` through admission and transcription instead of
  dropping it and exposing only Media2Text processing time.

## [0.39.3] - 2026-07-17

### Fixed

- Keep the admitted source artifact and the provider-normalized audio as
  separate pipeline concepts. Transcript Store now hashes the immutable source,
  verifies it against the admitted `artifactRevision`, and records the source
  MIME type and duration instead of attributing a derived MP3 to Plaud.

## [0.39.2] - 2026-07-17

### Changed

- Preserve the verified Plaud source artifact while preparing a deterministic
  provider-only derivative for formats that require normalization.

### Fixed

- Normalize `audio/ogg` intake artifacts to a single-audio-stream 64 kbps MP3
  before transcription. Plaud OGG files can contain an additional private
  stream that Deepgram rejects as corrupt or unsupported; normalization now
  fails before provider execution and economic reservation if FFmpeg cannot
  produce a valid derivative.

## [0.39.1] - 2026-07-17

### Added

### Changed

### Fixed
- Probe FFmpeg tools with their supported `-version` flag so managed Docker
  intakes can validate duration instead of falsely reporting that `ffprobe` is
  missing.
- Sign and send callback bodies as compact canonical JSON without the
  transcript-store JSONL newline, matching the pinned Plaud Mirror wire
  contract and preventing valid status events from being rejected with 401.

## [0.39.0] - 2026-07-17

### Added
- Added an authenticated compatibility facade for the commit-pinned Plaud
  Mirror Transcription Intake v1 profile, including capabilities, durable
  admission, producer-scoped status pull, authenticated artifact fetch, and a
  durable HMAC-signed status callback outbox.
- Added a byte-for-byte contract pin for Plaud Mirror `0.14.1` commit
  `d393a0cefa17dfc4788294ef9bb5e5a89ed0f6b4` and automated hash validation.

### Changed
- Collection identity is now part of intake deduplication, so equal item IDs in
  separate source collections cannot collide.
- The internal `media2text.intake.v1` domain remains stable; the external Plaud
  profile is translated at the API boundary rather than leaking producer
  concepts into the job engine.

### Fixed
- Producer status transitions are persisted in monotonic order before delivery,
  survive restarts, and expose dead deliveries through sanitized pipeline
  health.

## [0.38.2] - 2026-07-15

### Added
- Added a committed, byte-for-byte JSONL fixture from the real public YouTube
  video `ngAasdHcHxo`, with a sanitized evidence manifest that records the
  demonstrated language, model, run, timestamps, hashes, and explicit reasons
  for unknown legacy provenance.
- Added `transcript:fixture:check` and test-suite coverage for fixture SHA-256,
  byte count, UTF-8 decoding, JSONL parsing, source identity, and required
  unknown-field explanations.

### Changed
- Cortex V1 can consume a stable legacy evidence sample without live delivery,
  a webhook, a frozen Transcript Ready contract, or changes to stored runtime
  transcripts.

### Fixed

## [0.38.1] - 2026-07-15

### Added
- Added the project-owned `infra.contract.yml` for Home Infra Protocol 0.9.0,
  declaring the event-driven media synchronization job, runtime ownership,
  safety controls, runbooks, and secret references without secret values.
- Added a public, sanitized web route at
  `/api/status/media-pipeline` so Infra Portal can consume the protocol status
  through the canonical Media2Text hostname.

### Changed

### Fixed

## [0.38.0] - 2026-07-15

### Added
- Added immutable, content-addressed Transcript Store v1 records with embedded
  provider payload, provenance, immutable representation snapshots, exact-byte
  read APIs, and a verified real-fixture export command.
- Added durable Media Intake v1 coordination using SQLite for intake jobs,
  leases, attempts, idempotency, and a deterministic per-item completion
  outbox. Remote artifact fetches require an exact origin allowlist and verify
  declared size plus SHA-256 before transcription.
- Added least-privilege `X-Media2Text-Intake-Key` authentication, sanitized
  `GET /status/media-pipeline`, draft Media Intake/Transcript Ready schemas,
  and D-020 ownership/delivery semantics.

### Changed
- `POST /audio` and audio-backed `POST /runs` now act as compatibility adapters
  to the same intake state machine used by `/v1/intakes`.
- Successful `video:done` events and `run.videoResults[]` include immutable
  transcript identity and record hash. Every completion persists one durable
  `transcript.ready` obligation before the done event.
- Node.js 24 is now the minimum runtime because coordination state uses the
  built-in SQLite API. Terminal job/outbox state has a 365-day default
  retention horizon; transcript artifacts are never pruned by it.

### Fixed
- Transcript integrity hashes now identify the exact bytes returned by the
  individual transcript endpoint, and immutable records no longer point only
  at legacy presentation paths that a forced reprocess can overwrite.

## [0.37.3] - 2026-07-15

### Added

### Changed

### Fixed
- NAS deployment now forces the legacy SCP transport supported by QNAP instead
  of assuming that its SSH server provides an SFTP subsystem.

## [0.37.2] - 2026-07-15

### Added

### Changed

### Fixed
- Web session verification now rejects non-canonical Base64URL payload and
  signature encodings, removing token-representation ambiguity.

## [0.37.1] - 2026-07-15

### Added

### Changed
- Updated the official GitHub `checkout` and `setup-node` actions to v7 so CI
  runs natively on the supported Node 24 action runtime.

### Fixed

## [0.37.0] - 2026-07-15

### Added
- Added a persistent provider-boundary usage ledger with hard caps by item,
  run, source/24h, total minutes/30d, and estimated USD/30d.
- Added authenticated `GET /metrics/cost`, Prometheus usage gauges, plan-time
  duration/cost estimates, and live operator-console budget visibility.
- Added GitHub Actions CI for tests, builds, version/naming/API contracts, plus
  Dependabot and a weekly stable yt-dlp upstream watch.
- Added versioned NAS compose/start/stop assets, registry-based deployment and
  rollback automation, and an authenticated post-deploy verifier.

### Changed
- Provider credentials and economic policy can no longer be overridden by run
  payloads. Provider key pools remain available through env/Doppler for staged
  rotation and failover.
- The API and web runtime images now run as the unprivileged `node` user; the
  web image moves to Node 24 and yt-dlp is pinned to stable `2026.7.4`.
- Updated the web runtime to Next.js 15.5.20 with patched PostCSS 8.5.19, and
  updated the API YAML parser and Redocly contract CLI, leaving the engine and
  web dependency audits free of known vulnerabilities.
- YouTube catalog entries carry duration when yt-dlp provides it, allowing
  preflight estimates to be complete without downloading audio.

### Fixed
- Runs blocked by an economic limit now finish as `run:error` and stop queued
  work before any denied provider call is made.
- Runtime manifests and standalone assets are owned by the unprivileged `node`
  user, so health/version reporting remains readable after dropping root.
- Empty optional numeric environment variables remain unset instead of being
  interpreted as zero, preserving documented values such as `Y2T_MAX_AUDIO_MB=`.
- The production web healthcheck now probes `/login`, which remains HTTP 200
  after application authentication redirects `/`.

## [0.36.12] - 2026-07-14

### Added
- Added application authentication for the Next.js operator console using a
  signed, `HttpOnly`, `SameSite=Strict` session cookie, login throttling, and
  same-origin checks for state-changing BFF requests.
- Added `Y2T_WEB_AUTH_SECRET`, `Y2T_WEB_AUTH_PASSPHRASE`, and
  `Y2T_WEB_AUTH_SESSION_HOURS` deployment settings.

### Changed
- **Breaking correction:** `GET /runs/{runId}/artifacts` now returns only
  artifacts produced by that run. It no longer leaks every artifact currently
  stored for the run's channel.
- AssemblyAI retries are split into upload, create, and polling phases. A
  potentially billable create request is not repeated, while polling can retry
  without uploading or creating the transcription again.
- Scheduler entries skipped because run capacity is full remain immediately
  eligible for the next scheduler pass instead of being deferred for a full
  interval.

### Fixed
- Fixed OpenAI Whisper construction so `providerTimeoutMs` is no longer
  interpreted as the audio-size limit, which previously reduced the effective
  limit to roughly 117 KB with the default timeout.
- Fixed AssemblyAI `creditsCheck=abort` so low, unavailable, unsupported, or
  failed balance checks abort the run instead of being caught and downgraded to
  a warning.
- Fixed the web BFF trust boundary: unauthenticated requests are rejected
  before the server injects the private backend `Y2T_API_KEY`.

## [0.36.11] - 2026-07-04

### Added
- Added a Next.js `/api/health` proxy so the Media2Text console can display
  the live engine version reported by the API.

### Changed
- Shared the video candidate selection logic between plan preview and pipeline
  execution. Runs still re-select from the current catalog when they start, but
  now use the same date/video-id/processed filtering as `/runs/plan`.
- The operator console now displays the live `/health` or `/metrics` version
  instead of a hardcoded app version.

### Fixed
- Fixed `beforeDate` run execution parity: `POST /runs` no longer processes
  videos outside the upper date bound that `POST /runs/plan` excludes.
- Persisted `queued` or `running` API runs are now marked `error` with an
  `interrupted` reason on server startup, preventing zombie active runs after a
  crash, SIGKILL, or OOM restart.

## [0.36.10] - 2026-06-22

### Changed

- Synced LLM-DocKit tooling to template v4.12.3. Trace governance now treats
  `advisor` as a first-class role alongside `executor` and `auditor`, and the
  bootstrap message clarifies session-start vs stale-read re-verification
  behavior.
- Bumped source/package/OpenAPI version markers to 0.36.10 for the tooling
  sync. No Media2Text runtime, API, Docker, or served UI behavior changed in
  this patch; NAS production remains on runtime 0.36.8.

## [0.36.9] - 2026-06-20

### Added

- `docs/integrations/CODEX.md` documents the LLM-DocKit Codex CLI
  SessionStart integration for this repository.
- `scripts/dockit-install-codex-hook.sh` and `scripts/dockit-trace-status.sh`
  are now available from the synced DocKit substrate.

### Changed

- Synced LLM-DocKit tooling to template v4.12.1, including validator,
  test-validator, hook, and manifest updates.
- Bumped source/package/OpenAPI version markers to 0.36.9 for the tooling
  sync. No Media2Text runtime behavior changed in this patch.

### Fixed

- Adopted the upstream DocKit sync fix that normalizes copied template
  `doc-version` markers to the downstream project version before validation.

## [0.36.8] - 2026-06-20

### Added
- Added explicit scheduler auto-start state in the operator console: when NAS
  reports `Y2T_SCHEDULER_ENABLED=false`, Status and Automations show that
  watchlist/scheduler capabilities exist but periodic production auto-start is
  disarmed.

### Changed

### Fixed

## [0.36.7] - 2026-06-19

### Added

### Changed

### Fixed
- Fixed the recent activity table headers on the `Status` screen so English
  mode renders `SOURCE`, `TYPE`, `WHEN`, and `STATUS` instead of Spanish labels.

## [0.36.6] - 2026-06-19

### Added
- Added a dedicated `Estado` / `Status` screen and navigation item before
  `Nueva captura` / `New capture` across desktop, mobile, and foldable layouts.

### Changed
- Split the previous combined status-and-capture surface: `Estado` now contains
  the system banner, metrics, honesty note, recent activity table, and NEXT
  banner, while `Nueva captura` contains only the link/audio composer.
- The mobile tab bar now exposes both `Estado` and `Nueva captura` as separate
  destinations.
- Cost surfaces keep the `ESTIMADO` label but no longer show hardcoded fake
  currency/minute values before `/metrics/cost` exists.

### Fixed

## [0.36.5] - 2026-06-19

### Added
- Rebuilt the web admin as the Media2Text operator console, including the
  capture, library, transcript, activity, cost, errors, sources, automations,
  API/output, and settings surfaces from the supplied redesign.
- Added direct web support for audio uploads through `POST /audio` followed by
  `audioId` run creation.
- Added visible roadmap state badges (`LIVE`, `PARCIAL`, `ESTIMADO`,
  `TODAVIA NO IMPLEMENTADO`) so future capabilities are shown without
  presenting them as live backend data.
- Added speaker-map UI in transcript view: STT speaker labels are shown as real
  data, while human speaker renaming is marked as not implemented.
- Added project-level `PRODUCT.md` and `DESIGN.md` context for future UI work.

### Changed
- Replaced the older multi-page admin shell with a single Media2Text console
  and redirected legacy web pages to the new shell.
- The Next.js proxy now forwards binary/multipart bodies and returns a stable
  JSON 502 when the API backend is unreachable.

### Fixed
- Avoided duplicated speaker labels such as `Speaker Speaker 0` when providers
  already return speaker-prefixed values.
- Added a `.gitignore` exception so the `web/app/api/audio` proxy route is not
  hidden by the generated `audio/` output ignore rule.

## [0.36.4] - 2026-06-19

### Added
- Docker smoke now verifies yt-dlp EJS readiness: `yt-dlp` is executable,
  Node.js is new enough for EJS, `yt_dlp_ejs` is installed, and
  `/etc/yt-dlp.conf` enables the Node runtime.

### Changed
- The API Docker image now builds on Node.js 24 and installs
  `yt-dlp[default]` so the matching `yt-dlp-ejs` challenge solver package is
  bundled for modern YouTube extraction.
- Docker configures yt-dlp internally with `--js-runtimes node` instead of
  reintroducing user-configurable yt-dlp flags.
- `docs/SCRIBERR_COMPARISON.md` is now tracked as a feature-mining reference
  and refreshed for the Media2Text/youtube2text naming split.

### Fixed
- Fixed the remaining yt-dlp EJS setup gap for the managed Docker/NAS runtime:
  plan/run paths now execute in an image with EJS components and a supported
  JavaScript runtime available.
- EJS setup failures are classified as non-retryable dependency errors with an
  actionable installation hint instead of generic retryable unknown failures.

## [0.36.3] - 2026-06-19

### Added
- `.dockit-config.yml` now sets `history_format: no-dash` so the upstream
  DocKit validator preserves this repository's strict HISTORY contract.

### Changed
- Adopted LLM-DocKit v4.9.6 guardrails for configurable HISTORY validation and
  structured JSON/YAML/package-lock version marker handling.

### Fixed
- Superseded the local D-019 DocKit validator fork with upstream behavior:
  unknown marker types now fail, package-lock versions are checked structurally,
  and strict no-dash HISTORY enforcement is configured rather than patched.
- Retained the project-specific pre-commit naming guard required by D-018 after
  the upstream DocKit hook sync.

## [0.36.2] - 2026-06-19

### Added
- `.dockit-config.yml` to preserve local DocKit section ownership and set the
  Trace timezone for future sessions.

### Changed
- Trace onboarding now requires second-level timestamp precision and explicit
  stale-Trace re-verification.
- Version-sync manifest keeps project-specific package/OpenAPI targets in a
  preserved section after DocKit sync.

### Fixed
- Reconciled a DocKit sync regression before commit: package/OpenAPI/lockfile
  version markers are checked again, D-019 HISTORY format enforcement remains
  active, and `scripts/check-version-sync.sh` is back to 11 targets with no
  unknown-marker false-green.

## [0.36.1] - 2026-06-18

### Added
- Media2Text visible-brand overlay for README, web metadata/header, and OpenAPI
  title/description.
- Naming contract guardrail (`npm run naming:check`) to keep `youtube2text` and
  `Y2T_` as intentional technical identifiers.
- D-019 records the local DocKit validator fork for HISTORY no-dash/newest-first
  enforcement.

### Changed
- Version governance now distinguishes repo-docs-only edits from
  served/runtime/API/tooling changes that require a product version bump.
- Version sync now includes `package-lock.json`.
- Naming contract checks now scan tracked and untracked non-ignored files.

### Fixed
- Prevented future drift between the Media2Text brand and the youtube2text
  runtime contract by recording D-018 and wiring a narrow automated check.

## [0.36.0] - 2026-02-21

### Added
- Pipeline Integration API for external orchestration: `beforeDate` filter on
  `POST /runs/plan` and `POST /runs`, `videoIds` param for exact ID processing,
  `GET /catalog` read-only catalog access, and `videoResults` per-video outcome
  tracking in `RunRecord` (flows to webhook payload).
- NAS production deployment (tagged images, Doppler `prd` config, auth enforced).

### Changed
- Adopted LLM-DocKit version-sync tooling (`VERSION`, version-sync manifest,
  session validator, pre-commit hook) alongside the existing
  `npm run version:check` workflow.

### Fixed
- (none)
