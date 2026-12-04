Last Updated: 2026-12-04 - Claude (claude-fable-5-2), executor (LLM-DocKit 4.30.0 adopted in source; earlier dated sections preserved).

- Version: 0.44.0 source, independently reviewed and published at 4bc6dfd (required timestamps; see the 2026-12-04 section below); not installed, observed NAS runtime remains 0.43.6.
- LLM-DocKit (2026-12-04): at Carlos's request this checkout moved from the recorded 4.12.3 identity to 4.30.0 (25b6282) by one full sync without --force, 0 conflicts. Tooling and documentation only; nothing was built or deployed. No Git hook was installed and the opt-in pre-push gate is not adopted. Receipt: docs/llm/DOCKIT_ADOPTION.md. It is published together with 0.44.0 by the reviewing session.

Previous status line (2026-11-20, Claude Opus 5.5): version 0.43.7 source tooling update.

## Required timestamps and gpt-transcribe: source 0.44.0 reviewed and ready, not installed - 2026-12-04

Last Updated: 2026-12-04 - Claude (claude-fable-5-2, high effort), executor. The
requesting parent session (Codex/GPT, exact model not visible to the author) is
advisor and independent auditor. Its source audit is GO and its browser review
passed (docs/llm/REVIEWS.md); it makes the commit that publishes this state.

What Carlos asked (2026-12-04, relayed verbatim; quoted in
docs/operations/STT_GPT_TRANSCRIBE_2026-12-04.md): the latest LLM-DocKit first;
then adapt the adapter to OpenAI's new gpt-transcribe, be told how good it is
compared with whisper-1, be able to rotate, and have the agents study the best
option. On learning that the new model returns no times he said that times are
fundamental and that they are needed: D-030.

What the provider documents today: gpt-transcribe returns text and detected
languages only; timestamps exist only for whisper-1; whisper-1 and the gpt-4o
transcription models are shut down on 2027-02-26. So no OpenAI model with
documented timestamps outlives that date.

What Carlos can use today: exactly what he had. The NAS runs 0.43.6 with
Deepgram nova-3 active; nothing was installed, called, charged or changed
there. Nothing below is installed.

What this source does once it is installed:

- A model without timestamps (gpt-transcribe) or unknown to this version cannot
  be chosen and never receives work, by itself or through the automatic account
  change. It is refused before any provider request: at start-up, in Settings,
  in a run request, when a run or an intake is admitted, and where every
  provider is built.
- What a service returned is checked before delivery. Every spoken segment
  needs a usable start and end, and for a split recording each piece's own
  answer is checked as well as the merged result. If it fails, nothing is
  delivered, the paid answer is kept privately under the output directory of
  that installation at _untimed/<run>/<item>-<digest>.json, the item fails with
  a sentence naming that file, and the work is not sent again anywhere.
- Rotation is unchanged in its rules (D-028, D-029) and now always lands on a
  timed service: Deepgram, AssemblyAI, or OpenAI with whisper-1.
- Settings lists the OpenAI models this version knows and says in words which
  one has times, which one does not and why, and when OpenAI shuts whisper-1
  down. GET /providers carries the same.
- The documented gpt-transcribe request and answer are written down as two
  tested functions that nothing dispatches. It is a prepared foundation, not a
  migration.
- OpenAI's size limit is corrected to its advertised 25,000,000 bytes.

How good gpt-transcribe is: not measured. The provider recommends it and lists
it cheaper (0.0045 against 0.006 USD per minute); the pages give no error
figure. Its text cannot be delivered here without times. A measurement on
Carlos's recordings is proposed in the report and needs his approval and an
amount; it was not run.

Recommendation: keep Deepgram as the active service and AssemblyAI as the
alternative (the automatic change stays off until Carlos turns it on), keep
whisper-1 available until OpenAI stops it, and do not send ordinary work to
gpt-transcribe. Using its text needs a timing source that does not exist here:
that route is blocked until someone chooses and validates an aligner, which
nobody has decided to do.

Not done, and not claimed: no provider call or real audio; no quality
benchmark; no installation on the NAS; no credential, account, budget or
failover change; no alignment.

Validation. By the author, with local data only: full suite 299 passed, 0
failed, exit 0 (2026-12-04 20:48 UTC; the baseline before this work was 280);
backend build; API contract check; version, naming and version-sync checks;
session validator; idea check against the explicit baseline a147421. By the
reviewing session: web build, and the built interface in an isolated browser
with synthetic credentials (login, the model list and its reason at 1440 and
390 pixels, the refused settings change answering 400, logout).

### Open work - next concrete step

The agent qualifies and proposes the installation of 0.44.0 on the NAS with
docs/operations/DEPLOY_PLAYBOOK.md; that is a separate step with its own gates
and Carlos's go-ahead, and nothing was installed by this work. Carlos will know
it is installed when Settings lists the OpenAI models with gpt-transcribe marked
as not available. The reviewing session completed Dossier L6/shared revision 4 and actual Portal
readback; see docs/operations/STT_PUBLICATION_2026-12-04.md. Decisions left for Carlos,
without urgency: whether to measure quality on his recordings and with what
amount; whether alignment is worth researching (until then gpt-transcribe stays
unusable here); and what to do with OpenAI accounts before 2027-02-26. Earlier work keeps its own scope and priority: the
account delivery witness, the failover switch he may turn on, M1-M3 and the
long-recording economics.

### Trace Anchor

- Role: executor
- Sent: 2026-12-04 21:49:54 CET (20:49:54 UTC)
- Subject: D-030 required timestamps; model-aware OpenAI adapter; gpt-transcribe prepared and not dispatched; LLM-DocKit 4.30.0
- Resulting state: written on top of a1474214b908480cb9bcaf10af76eb9f31ac3b14 and published by the reviewing session's commit; version=0.44.0; gate=source cleared, installation not started
- Repo state: primary checkout on main; the author left the work uncommitted for the reviewing session, which publishes it
- Validation: full suite 299 of 299, backend build, API contract, version, naming, session validator and explicit idea check by the author; web build and isolated browser review by the reviewing session
- Next gate: installation qualification through docs/operations/DEPLOY_PLAYBOOK.md, with Carlos's go-ahead
- Dossier: completed L6/shared revision 4; exact remote content and actual Portal reader verified. Receipt: docs/operations/STT_PUBLICATION_2026-12-04.md. This receipt does not create another snapshot.
- Task workspaces (2026-11-20): all ten checkouts under ~/src/.worktrees/youtube2text are clean, their commits are on origin/main and their ledger records are closed (docs/llm/WORK_INDEX.md). They are retained, not deleted: retiring them (about 2.7 GB, mostly node_modules and web/.next) waits for a Home Infra custody procedure for closed, merged worktrees. The open follow-ups that the three newly closed records name stay open here: the existing-password event binding and owner delivery witness for the account UI, and Carlos turning the failover switch on plus the separate Sentinel notice.

Last Updated: 2026-11-20 - Codex (shared tooling installation; historical observations preserved).

## Automatic key and account failover: 0.43.6 deployed with the switch off; the operator may turn it on - 2026-11-13

Last Updated: 2026-11-13 - Claude (Fable 5.2).

- Version: 0.43.6 on main and deployed to the NAS on 2026-11-13 (00:58 UTC) from 82b52168c2c70cd1253481322392d2958ac13abf. Images: registry.lamanoriega.com/youtube2text-api:0.43.6@sha256:fb1227c78b737651f79e9177233acf28a334990370b5f4c15fe23b646e3245bf and youtube2text-web:0.43.6@sha256:c0bb6db0381a28d38fd451925b43e84858b72bd1f820c1ea08afe493f522a80a. Previous: 0.43.5 (rollback: scripts/deploy-nas.sh --rollback 0.43.5). It fixes the first follow-up of the fifth review (the band's read is bounded at the API to the 50 newest pending notices plus their total, and a read that keeps failing is said on the band); two independent passes by Codex, the second with verdict GO (docs/llm/REVIEWS.md).
- Deployment of 0.43.6: every gate of scripts/deploy-nas.sh passed on that commit (280 of 280 tests, 4 of 4 verifier tests, builds, version, naming and API contract checks, yt-dlp pin) and its verification passed (health 0.43.6, missing key refused, public status served, usage enforcement on with 19.52 of 25 USD used in 30 days, scheduler disabled, web root protected, operator login and authenticated BFF). Read back without credentials: the stored switch is off (no failover_enabled row), no failover event or notice, one stored account; the running API answers the notices view with exactly notices, routing, total and view (total 0, routing off, state legacy: no saved account is selected) and refuses any other query; anonymous BFF and notices view 401; web on 127.0.0.1:3000 with HOSTNAME=127.0.0.1; port-3000 redirects 308; the Cortex read key still lists transcripts and is refused elsewhere. A first run of the gates had stopped at the version test because this file and docs/PROJECT_CONTEXT.md still named 0.43.5 as the source version (fixed in 82b5216, nothing built or installed by that run).
- Earlier: 0.43.5 was deployed to the NAS on 2026-11-12 (20:40 UTC) from 6bab5a283ab8aed7558816790dea405583a4a068, after Carlos's go-ahead ("Haz todo"). Images: registry.lamanoriega.com/youtube2text-api:0.43.5@sha256:e442245a0f8b845e28ce204fe91bb2e4ceb8ad98fe802610dadd58fdf6dab74f and youtube2text-web:0.43.5@sha256:2919026ac111f073a7f0dc7fb3dbf05f7c6ce926b87b1168ce050b8aec4fe99c. Previous: 0.42.2 (rollback: scripts/deploy-nas.sh --rollback 0.42.2).

Carlos decided on 2026-11-12 (D-029) that Media2Text must move by itself when a
key is rejected or out of credit: first to the next key of the same account,
then to the next account, which may be another service, and must tell him every
time, above all when the service changes, because quality can change. His words
are quoted in docs/operations/STT_FAILOVER_2026-11-12.md. This supersedes only the
D-028 exclusion of automatic account failover.

What Carlos can use today: the installed 0.43.6. In Settings > Cuentas de
transcripcion the switch for the automatic change is off, so jobs go where they
went before. Nothing stands between him and the switch any more: the
correction the reviewer asked for is installed. Before he turns it on he has to
select a saved account, because right now new work uses the existing (legacy)
configuration, which takes no part in automatic changes; then he adds his
accounts to the list, orders them and turns the switch on.

Review state. Codex (a different model family) reviewed 0.43.0, 0.43.1, 0.43.3
and 0.43.4 through the requesting Cortex session; each verdict was do not merge
or deploy yet. The fourth pass marked resolved the unavailable-selection state,
the refresh after a complete selection and the proxy evidence, and left two
release blockers and two follow-ups, which 0.43.5 answers:

1. No string supplied by a provider reaches an error, a log, a run record or an
   event. A recognised provider code becomes a label from a fixed list in
   src/transcription/errors.ts; any other code reads "other"; upstream job
   identifiers stay inside the adapter.
2. The web proxy of the banner's read no longer passes on what the API sent. It
   accepts only an answer marked view "notices", rebuilds it from the allowed
   fields and refuses anything else, so a new web in front of an older API
   cannot show account data on other screens.
3. A change on the accounts screen whose answer is lost is not sent again; the
   stored state is read back and the banner is told.
4. The public status reports degraded while the selected account cannot take
   work, with a fixed sentence and the same default shape.

Findings and fixes are in docs/llm/REVIEWS.md.

Fifth pass (Codex gpt-6-astra, session 01a1d0dc-defc-71e2-8829-bfc9f0e9e58c, on
0.43.5): the four points are resolved and both release blockers are closed.
Merge and deployment with the switch off are acceptable, provided the checks
pass on the exact final revision and the read-back after deployment shows the
stored switch off. Three medium follow-ups are tracked; the first one (pending
notices past the view's limits stop the banner from updating, silently) must be
fixed before Carlos turns the switch on. The other two: an uncertain provider
activation shown as a definite failure, and a failed status read that leaves
the aggregate health green.

What the release adds once installed, all inside Settings > Transcription
accounts: one switch (off by default), an ordered list of the accounts allowed
to take over, the order of each account's keys, the marks of every key with the
time since when, a notice for every automatic change kept until dismissed and
shown on every screen, and a plain sentence when the service changed. Work
moves only when the provider definitively refused the request before accepting
the audio, in a shape that provider documents; anything else fails the job as
before. Usage caps are unchanged. Transcript Ready v1 is unchanged.

Changes that apply even with the switch off (the reviewer accepts them; they
are listed in CHANGELOG 0.43.4 and 0.43.5 and in the operator guide): provider
errors read with fixed parts and no provider string, and no upstream job
identifier; refused keys are marked on the screen; the console re-reads every
20 seconds and shows a band when a notice is pending or new jobs are refused;
the accounts route refuses unknown queries; the public status degrades while
the selected account cannot take work.

Before the switch is turned on (reviewer's conditions, stated in Spanish in the
operator guide): a saved account is selected and the fallback order has been
reviewed, because the existing (legacy) configuration takes no part.

Deployment record (2026-11-12, by the requesting Cortex session, Claude
claude-fable-5-2): scripts/deploy-nas.sh 0.43.5. Its gates passed on 6bab5a2
(279 of 279 tests, 4 of 4 verifier tests, backend and web builds, version,
naming and API contract checks, yt-dlp pin); the build then ran with
--skip-checks on the same commit, because the first full run had been wrapped
in the DEV job manager and blocked itself at the image build (see HISTORY).
The script's verification passed: API health 0.43.5, missing key refused,
public status served, usage enforcement on (cap 25 USD, 18.59 used in 30 days),
scheduler disabled, web root protected, operator login and authenticated BFF.
Read back afterwards without any credential: the private database has the new
tables (failover_events, failover_notices, failover_order, key_marks,
key_order), no failover_enabled row (the switch is off), no failover event or
notice, one saved account; anonymous requests to the BFF, to the notices view
and to the API accounts route are refused; the web process listens on
127.0.0.1:3000 only and the Buzz and Media2Text redirects on port 3000 answer
308. A copy of the private database from before the deployment is on the NAS
at .deploy-backups/pre-0.43.5-credentials-20261112T195301Z (owner only).

Secrets for Cortex's event route (2026-11-12, about 22:30 Europe/Madrid, on
Carlos's authorization "Si a las dos cosas" to the Cortex executor): Doppler
youtube2text/prd gained Y2T_CORTEX_TRANSCRIPT_READ_KEY,
Y2T_TRANSCRIPT_READY_SECRET and Y2T_TRANSCRIPT_READY_KEY_ID. The two secrets
were generated on dev-vm and written straight to Doppler; no value was printed
or stored elsewhere. On Carlos's further go-ahead ("Sí, a todo.") the service
was restarted through start.sh at 22:39 UTC so that the running 0.43.5 loads
them; only the API container was recreated. Verified from dev-vm: the read key
lists transcripts (200) and is refused (401) by runs, cost, settings, intakes,
accounts, POST /runs and PATCH /settings; a request without a key is refused;
health, the loopback bind of the web process and the public status are
unchanged. Cortex then pulled the 39 transcripts it did not have (195 listed,
155 known, 1 excluded by Cortex). Carlos chose that Cortex reads the key from
this project at each run instead of holding a copy.
Y2T_TRANSCRIPT_READY_URL stays unset, so no event is delivered; setting it
still needs the consumer's receiver and the ratified contract version and
commits (docs/operations/DEPLOY_PLAYBOOK.md, verification checklist).

Not done: a browser exercise of the new screen; the three follow-ups of the
fifth review; the immediate phone message, which needs separate Home Infra and
Sentinel work and Carlos's choice to receive it; publication of the refreshed
Dossier (L4, captured locally) to the shared reader. Home Infra's reconciliation script was not run after this deployment:
the product start script already applies the owner's loopback overlay, and the
script would have replaced the live edge configuration with a source that
lacks a route now in use (reported to Home Infra). No paid transcription,
budget increase or secret change occurred.

### Open work - next concrete step

Carlos, when he wants: open Settings > Cuentas de transcripcion at
https://y2t.lamanoriega.com/?screen=settings, select a saved account, add his
accounts to the list, order them and turn on the switch; he should see the
switch stay on and the list in his order. Agent, without urgency
(docs/llm/REVIEWS.md): two failed band reads finishing in reverse order count
as one; an uncertain provider activation shown as failed; a failed status read
leaving the aggregate green; publication of the refreshed Dossier to the shared
reader. Earlier work keeps its own scope and priority: the account delivery
witness, M1-M3 and the long-recording economics.

### Trace Anchor

- Role: executor
- Sent: 2026-11-13 02:00:38 CET (01:00:38 UTC)
- Subject: D-029 automatic key and account failover; 0.43.6 deployed to the NAS with the switch off
- Resulting state: main at the deployed source 82b5216 plus documentation; version=0.43.6; gate=cleared for the operator to turn the switch on
- Repo state: primary checkout on main, equal to origin/main; task branch work/stt-notice-limit-20261113 merged
- Validation: release gates on 82b5216 (280 of 280 tests, 4 of 4 verifier tests, builds, contract checks); scripts/deploy-nas.sh verification passed; read-back of the stored switch (off), of the running API's notices view (with total), anonymous refusals, loopback bind and the Cortex read key
- Next gate: Carlos selects a saved account and turns the switch on when he wants
- Dossier: native local capture L5 (observed 2026-11-13T01:05:41Z, Spanish, local:e75d10ee7643626e644d5dab0230cd8f77f3c32d029c8ea39d5f40d1229ddd9a) from the curated source at 98bc78c: 0.43.6 installed, the switch may be turned on, a saved account must be selected first. Reviewed by Codex gpt-6-astra at effort max (session 01a1d26d-5d49-7d01-befb-3c0eeee5a481, GO WITH FIXES, three wording findings applied and not reviewed again); export verified by trace; read back through Portal's temporary local reader (five records, new headline, page 200). Not shared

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

## Account interface installed and tested - 2026-10-24

Last Updated: 2026-10-24 - Codex.

- Version: 0.42.2 deployed from 8c3f0a542691144a80c0c1819dbf4d350b36f43f.

Settings > Transcription accounts now supports named accounts for Deepgram,
AssemblyAI and OpenAI, masked write-only keys, rotation, local revocation and
explicit selection. Saving does not submit audio or select the account.
The actual390/1440browser flow passes creation/reload/rename/rotation/revocation/
disable, same-origin denial, real five-minute expiry, reauthentication and logout.
Exact Opus R10 returns FUNCTIONAL_UI_GO; both guide corrections are fulfilled
by the actual recovery receipt and the explicit12-hour stateless-cookie scope.
The retained installation-test account is disabled, never selected/probed/imported.

Both runtime images match the reviewed source. API-only master/private mount,
separate proof secret,0700directory/0600database and edge/peer restrictions pass.
A coherent stopped-writer copy restores in a network-isolated container, decrypts
with the matching master across reopen and rejects another master. Recovery is
same-NAS only. Two prior verifier failures restored0.39.3 exactly;0.42.2 fixes
startup waiting and canonical redirects. No paid STT or budget increase occurred.

### Open work - next concrete step

Read docs/operations/STT_ACCOUNTS_OPERATOR_GUIDE_2026-10-24.md.
The executor completes reviewed source/curation publication and actual reader/history/restore checks. The existing password activity marker remains unresolved; no password reset is inferred. Existing Home reader 503 and Sentinel standard backup refusal remain separate. Carlos can use the existing application access; no extra general Go is pending. Earlier M1-M3, long-recording economics and adaptive audio/report work retain their scope and priority.

### Trace Anchor

- Role: executor
- Sent: 2026-10-24 02:03:05 CEST (00:03:05 UTC)
- Subject: Media2Text account UI installed and actual custody/use verified
- Resulting state: HEAD=8c3f0a542691144a80c0c1819dbf4d350b36f43f; version=0.42.2; gate=documentary-closeout; functional slice verified
- Repo state: managed task from published baseline; primary and peer work preserved
- Validation: real browser and private recovery pass; source/consumer evidence retained
- Next gate: executor completes reviewed documentary delivery; operator supplies only nonsecret credential-event time if available
- Dossier: refresh_required; previous native/shared history retained; new reader revision pending


## Deployment verification correction - 2026-10-24

Last Updated: 2026-10-24 - Codex.

- Version: 0.42.2 candidate; production restored and verified at 0.39.3.

Two guarded deployments of published 0.42.1 were restored after verifier failures:
the first queried the public web route before readiness; the second rejected the
valid absolute canonical login redirect. Both attempts and exact restored runtime
file hashes are retained. The private bootstrap secrets and empty encrypted store
remain preserved; no provider call or account fixture was created.

The patch waits for the public sanitized status, bounds HTTP requests and accepts
only an exact canonical-origin /login redirect, relative or absolute. Four focused
regressions cover successful startup retries, bounded failure and redirect guards.
The executor reviews and publishes this correction, builds new immutable images,
then uses a fresh non-overlapping attended window. Actual browser account use,
private restore, owner/consumer receipts and Dossier delivery remain pending.
Sentinel readiness d621285 is qualified through real maintenance expiry; its main
facade remains b53257f. Existing accounts/login, spending limits and M1-M3 remain.

### Trace Anchor

- Role: executor
- Sent: 2026-10-24 01:27:04 CEST (23:27:04 UTC)
- Subject: permanent correction of deployment readiness and canonical redirect checks
- Resulting state: HEAD=5beeafd632c60e336f34648c6100f84920171ae8; version=0.42.2; gate=source-review; production restored
- Repo state: managed task with scoped local correction; published previous release and recovery evidence retained
- Validation: focused regressions pass; 248 application tests, backend build, contract, audits, DocKit and exact Opus R9 SOURCE_GO pass; immutable images and actual delivery pending
- Next gate: executor completes exact independent review and guarded release
- Dossier: refresh_required; retained local L2; current reader refresh pending

## Account release dependency correction - 2026-10-23

Last Updated: 2026-10-23 - Codex.

- Version: 0.42.2 candidate; published account source3aa63de is0.42.0 and the usable NAS console remains0.39.3.

Published 0.42.0 is superseded for release by candidate 0.42.1 after a fresh Zod HIGH advisory. Fixed Zod 4.6.7 preserves explicit-only overrides and bounds invalid arrays. All 248 tests, focused regression checks, typecheck, backend/web builds, API contract and both dependency audits pass. Exact Opus R5/R7 returned SOURCE_GO for core and deployment tooling. The NAS Compose qualification and six private release tests pass. Sentinel b53257f is active; Hermes 60 views, owner runtime admission and actual Portal mobile/desktop surveillance readback pass. No product containers or bootstrap secrets changed yet. Existing login remains available.

### Open work - next concrete step

The executor publishes the qualified source and immutable images and the existing private credential/deployment/browser/consumer plan in `docs/operations/STT_ACCOUNT_UI_IMPLEMENTATION_2026-10-23.md`. Keep the5-hour recording economically blocked and reuse the prior2-hour transcript; no paid STT or budget increase. Earlier M1-M3 and adaptive audio/report work retain their owners and priority. Carlos has no setup command. Operator credential-version and reviewed Dossier readback remain separate gates.

### Trace Anchor

- Role: executor
- Sent: 2026-10-24 00:39:26 CEST (22:39:26 UTC)
- Subject: bounded dependency correction before account deployment
- Resulting state: HEAD=3aa63de69f156141de249ab3906c9f79b0cc93a8; version=0.42.1; gate=source-publication; product runtime unchanged
- Repo state: managed task checkout with local correction; primary and reviewed recovery stash retained
- Validation: 248 tests, builds, audits, exact Opus R5/R7 and six release tests pass
- Next gate: executor qualifies focused review and actual deployment/access/recovery
- Dossier: refresh_required; previous native/shared history retained; new reader revision unavailable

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

### Open work - next concrete step

The executor owns the remaining work: qualify/publish the exact existing-login
owner disposition and required Sentinel/consumer integration, qualify the deployed responsive
UI and private NAS restore, then deploy immutable reviewed artifacts and verify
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

[Audit and proposal](../operations/STT_PROVIDER_AUDIT_2026-10-23.md) records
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

## Idea continuity delivery receipt - 2026-10-07

This receipt supersedes preparation/publication-pending wording in earlier revisions.
Feature source cd00559e72d059e7e4ad0c1f56fbcbf487427765 and witness f4666ee47e48f1f192730bf867126ac0c5f8fe83 are published.
No native/shared Dossier declaration or admission was introduced. Existing legacy integration remains explicitly unresolved; this owner delivery is source-only.

All four refreshed shared histories match exactly (DocKit S5, Home S16, Portal S4,
Plaud S9). All eight existing shared readers remain available; the other four
projects and every prior record are unchanged. Five Spanish views pass fifty
desktop/mobile section checks, including local Forge L6. Five Dossier histories
restore in isolation. 7 captured advisory/review rounds (49 files) also restore
from the private NAS copy with exact per-file and strict-manifest verification.
These are same-NAS recovery observations, not physical independence.

DEV global guidance and the pinned capture hook are installed; actual hook
capture passes with zero new recorded errors. Historical hook errors remain
unclassified. Seven clean primaries advance; dirty ForgeOS Live Now is preserved.
The new continuity CI passes in all eight repositories. Media2Text's two current
version prose fields are corrected; complete CI37643367525 passes. Portal's
general dependency audit still fails on unchanged dependency bytes; its owner
retains that separate application-release gate. No product runtime was deployed.

Home publication exceeded the standard client's 25-second acknowledgment deadline.
Direct status/read proved the exact publication and preserved history; no mutation
retry or duplicate was made. Shared backup used a bounded task read-only transport.
Plaud S9 exceeds the unchanged standard backup endpoint's 2MB pilot cap. A bounded
project-only read-only custody archive under the publisher flock restored exactly,
including every historical read; the installed transport/cap remains owner work.
No source allowlist, registry admission, security role or disclosure scope changed.

Independent actual-view/delivery review: exact Opus 5.5/high DELIVERY_GO,
session 3677ad88-e970-484d-aafb-648aeca229e5; actual model and native round retained.
This task closes only the implemented rule, scoped first recovery batch and bounded
delivery. All 18 initial index entries retain their original dispositions; recording
finance/Tesis requests does not implement them. The batch cursor/unknown corpus,
Windows/fleet, physical independence and existing product gates remain open.
Dossier assessment: no_change for these closing receipts; current approved captures
already represent the meaningful continuity adoption. No recursive snapshot.

Next: Apply the continuity rule in ordinary sessions and recover the next declared historical batch when relevant. Retain this checkout and private evidence; existing product priorities, physical recovery and Windows/fleet acceptance remain separately owned.

## Idea continuity publication witness - 2026-10-07

Source cd00559e72d059e7e4ad0c1f56fbcbf487427765 (version 0.41.2) is published. The new idea-continuity
CI passes in all eight adopters. DEV guidance is installed for Codex, Claude and
the source root; the reviewed ForgeOS capture helper is installed at its pinned
version. A real completed advisor session was captured through the configured
hook and verified. Its new-error count is zero; the retained legacy error log
remains unclassified. Exact Opus 5.5/high returned CONSENSUS_GO and independent
SOURCE_GO. Sixteen idea tests, fourteen capture tests and ninety-six DocKit
regression tests pass. Coverage is the declared initial batch, not all history.

Seven clean primary checkouts were fast-forwarded; the dirty ForgeOS Live Now
primary is preserved. Windows/fleet installation and physically independent
recovery are not established. Required existing Dossier refresh/readback and the
bounded review-corpus restore are still being completed by this agent. Existing
product priorities and acceptance remain unchanged.

The first source CI exposed two stale current-version prose fields in HANDOFF
and PROJECT_CONTEXT; the closure candidate corrects them to 0.41.2. The other
227 application tests passed. The existing versionCheck module validates the
corrected candidate; the next published CI must confirm the complete run.

## Idea continuity adoption - 2026-10-07

Last Updated: 2026-10-07 - Codex.
Carlos authorized durable idea continuity across the eight reviewed projects.
Read `docs/llm/IDEA_INDEX.json` before relevant brainstorming and
`docs/llm/IDEA_CONTINUITY_2026-10-07.md` for scope, validation and delivery.
Requests/suggestions retain origins, owners and recall triggers; existing
decision registers keep sole lifecycle authority. The first historical batch is
bounded and remaining coverage stays explicit. Product priorities and runtime
remain as recorded below. Independent exact Opus 5.5/high SOURCE_GO and final eight-project checks pass.
Source publication and required Dossier readback remain separate delivery steps.

## M1 preparation - 2026-10-07

Source-only CI correction, October 7: 0.41.1 updates only web's transitive
`source-map-js` lock from 1.2.1 to patched 1.2.2 (GHSA-68fv-2mgg-jv7q), plus
version/release metadata. CI 37610980289 exposed the existing vulnerable lock
before tests. NAS remains 0.39.3; this does not upgrade production or change the
M1 package/acceptance. The old yt-dlp upstream watch failure (37337169199,
2026.7.4 -> 2026.8.19) remains a separately owned tested-upgrade follow-up.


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

Source follow-up: the shared clarity correction is published and reviewed with exact Opus 5.5/high. The managed task is closed; ordinary project priorities and real-device acceptance stay as recorded. The rule is installed in Codex, Claude and source-root instructions on this host with exact before/after byte receipts.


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

# LLM Work Handoff

This file is the current operational snapshot. Historical detail belongs in
`HISTORY.md`, `HANDOFF_ARCHIVE.md`, `DECISIONS.md`, and the cross-project
roadmap.

- Last Updated: 2026-10-01 - Codex (M0 operator acceptance).

## M0 preparation (September 30) and acceptance (October 1)

- Compatible dependency lock updates close the existing CI audit findings;
  Next.js remains on major 15. This source preparation does not patch NAS runtime.
- Source 0.41.0 prepares a private, offline Markdown reader projection, owned
  here. Carlos now confirms notes work on both devices in response to the
  explicit reading/search/offline question. M0 is accepted; see
  docs/operations/M0_ACCEPTANCE_2026-10-01.md.
- Current web reading/download passed 1440/390 viewport checks; anonymous
  library returned 401. Search, stable note links, provenance exclusion and
  truthful recording dates remain gaps in that legacy web view.
- Fresh read-only snapshot has 76 v1 records, 75 trusted source identities and
  one excluded historical derivative mismatch. No transcript was reprocessed.
- The source exporter, tests and managed task record carry the preparation;
  source publication and device acceptance are separate. NAS remains 0.39.3
  with September 19 start times. No deployment, replay, Cortex delivery or
  provider spend is authorized by this entry.
- Immediate order: M0 accepted; agent prepares one M1 new-recording test after
  fresh economic headroom, M2 daily reliability, M3 Cortex. Complete bilateral
  provisioning is not a prerequisite; its old version suggestions are historical.
- Prior dated sections below preserve their observations and gates, not current
  source versions, inventory counts or a request to repeat final-freeze dispatch.

## NAS Ingress Isolation - 2026-07-30

- D-025 records that `https://y2t.lamanoriega.com` is the only supported
  production operator origin. The deployed web backend remains on internal
  port 3000 but now binds only to `127.0.0.1` through a Home Infra-owned
  Compose overlay.
- The prior `0.0.0.0:3000` host-network bind let an HTTP request for
  `buzz.lamanoriega.com:3000` reach the Media2Text login. Home Infra owns the
  correction: Caddy binds the LAN address on port 3000 only for exact-host
  redirects to canonical HTTPS, while Media2Text remains loopback-only.
- After every Media2Text NAS deploy or rollback, immediately run
  `home-infra/scripts/reconcile-buzz-ingress.sh`; the current product deploy
  assets can otherwise recreate the all-interface bind.
- This slice changes documentation and platform ingress only. Media2Text
  source remains 0.40.1, NAS remains 0.39.3, and no frozen contract artifact,
  product code, scheduler, provider call, profile, Plaud replay, or Cortex
  delivery changed.

## Connections Program Ratification - 2026-07-20

- D-024 records the receiver-owned half of the operator-ratified bilateral
  connection model. The Plaud content wire contract remains frozen and Cortex
  remains a separate downstream hop.
- Media2Text's first real provisioning slice must replace environment-as-live-
  authority with an encrypted mutable runtime profile store and authenticated
  admin API/UI. `Y2T_TRANSCRIPTION_INTAKE_PROFILES_JSON` becomes a seed used
  only when that store is empty. A Doppler-writing CLI is not the primary UX.
- V1 uses a Plaud request bundle carrying the artifact bearer and a Media2Text
  grant bundle carrying the intake bearer plus status HMAC secret. Both are
  sensitive. Import enforces expiry, consumed-id rejection, request binding,
  and exact contract hashes. Operator custody is the V1 trust bootstrap; no
  signing PKI or false offline single-use guarantee is claimed.
- An honest `0.41.x` runtime-store/admin slice and `0.42.x` bundle slice are
  pre-authorized as a roadmap split, not as implementation or deployment GO.
- Plaud Mirror's `docs/design/CONNECTIONS_OPERATOR_EXPERIENCE.md` is the
  canonical full brief. This repo owns D-024 and its roadmap consequences rather
  than copying that document. Home Infra stays observation-only and ForgeOS
  may discover the owning artifacts.
- Wave 1 changed documentation only. NAS remains 0.39.3; source remains 0.40.1;
  no profile, secret, provider call, Cortex delivery, replay, scheduler, or
  deployment was changed.

## Final-Freeze Reconciliation - 2026-07-20

- Media2Text `0.40.1` producer acknowledgement commit
  `b90ebf74dad9e07e8a7727946cdf4d3da5da8016` is clean, published, and preserves
  all five operator-ratified contract artifacts byte-for-byte.
- Cortex commit `6aa96e53fa857e629c679c9d9db9860ae1e92df5` (`Freeze ratified
  Media2Text 0.40.1 pin`) is clean and published. Cortex durably records the
  exact pin as consumer-accepted, operator-ratified, producer-acknowledged, and
  final-frozen.
- This closes the horizontal final-freeze gate and supersedes the pending
  dispatch instructions in the dated 2026-07-19 Ratification Checkpoint and
  2026-07-18 Restart Checkpoint below. Preserve those checkpoints as execution
  history; do not send the acknowledgement prompt to Cortex again.
- Final freeze is not runtime authority. Media2Text remains deployed at 0.39.3,
  and Cortex delivery, deployment of 0.40.1, credentials, pending obligations,
  source-data processing, replay/backfill, provider spend, scheduler activation,
  and Plaud source-lifecycle changes remain disabled or separately gated.
- The next product-facing program is the now-ratified connections roadmap. Only
  its documentation baseline is authorized; runtime implementation retains a
  separate gate and must not present disabled behavior as live or change the
  frozen wire contract implicitly.

## Ratification Checkpoint - 2026-07-19

- The operator ratified the exact Transcript Ready v1 replacement pin produced
  by Media2Text `0.40.1` commit
  `fa20597200a82056da2dfd113216146d74f4a5c1` and independently ACCEPTED by
  Cortex consumer commit `73a3d11fa5a6046d97b3f09e54202016f9816c46`.
- The ratified five-artifact set is:
  - `docs/contracts/README.md`: `58b5ee254c9757e2f115a46df8e10eedb9384f537952130e11ab0a2842914076`
  - `docs/contracts/transcript-store.v1.schema.json`: `225fd511e2b1aa2abf7437bbd98bdb73f305aa84d25bdf6469889ff9774fd52d`
  - `docs/contracts/transcript-store.v2.schema.json`: `303e31cc279182b91564ba1528410457725556b538b32670304f83553523e543`
  - `docs/contracts/transcript-ready.v1.schema.json`: `2112c0e24573fcb0b03385793921e8698aa6ce0d07a462a26b1e7cbd10c75021`
  - `openapi.yaml`: `07f553ba6874172899bf8ebfc761c69553c8161a3284ed4d19eb33b93dd2f279`
- Read-only verification proved that current Media2Text HEAD preserves all five
  files byte-for-byte from `fa205972`; the working-tree SHA-256 values match the
  ratified set. Cortex independently passed the producer's focused 4/4 tests
  and a 24-case matrix in which only the two coherent event variants validate.
- This documentation slice is Media2Text's durable acknowledgement. Return its
  published commit to Cortex so Cortex can mark the pin operator-ratified and
  final-frozen in its own durable record.
- Ratification is not runtime authority. Do not deploy 0.40.1, configure
  `Y2T_TRANSCRIPT_READY_URL` or credentials, deliver pending obligations,
  process source data, replay/backfill, incur provider spend, or change the
  Plaud-to-Media2Text source-lifecycle contract under this acknowledgement.
- Known frozen-document debt: `docs/contracts/README.md` still describes the
  Plaud compatibility profile's live verification as pending. Preserve those
  ratified bytes; correct the prose only in a future contract version followed
  by a new consumer review and pin.

## Restart Checkpoint - 2026-07-18

- Safe source checkpoint: `main` and `origin/main` were clean and equal at
  `fa20597200a82056da2dfd113216146d74f4a5c1`, Media2Text `0.40.1`, immediately
  before the operator's planned machine shutdown.
- Runtime was deliberately not changed: NAS remains on `0.39.3` from `3cf1539`.
  Cortex delivery URL/credentials, scheduler, Plaud replay, pending-event
  emission, and provider spend remain disabled or unapproved.
- Horizontal gate: Cortex commit `ace98a4` is historical acceptance evidence
  for 0.40.0 only. Cortex must re-review 0.40.1 and publish a replacement
  consumer pin before this contract can be used live. Cortex Slice 4 may proceed
  independently; no Media2Text action depends on it.
- Latest sanitized live observation at `2026-07-18T13:21:02.691Z` remained
  truthful `degraded/warning`: 3 intake jobs require review, 0 Transcript Ready
  deliveries completed / 4 pending, and 21 source-status deliveries completed /
  0 pending.
- Resume sequence: read the mandatory onboarding chain, run `git fetch origin`,
  verify `HEAD == origin/main` and a clean worktree, then inspect Cortex's
  re-review response. If Cortex accepts, record its exact consumer SHA and pin;
  otherwise address only its concrete contract findings. Do not deploy or
  activate delivery as part of the pin-recording step.
- Frozen 0.40.1 review inputs:
  - `docs/contracts/README.md`: `58b5ee254c9757e2f115a46df8e10eedb9384f537952130e11ab0a2842914076`
  - `docs/contracts/transcript-store.v1.schema.json`: `225fd511e2b1aa2abf7437bbd98bdb73f305aa84d25bdf6469889ff9774fd52d`
  - `docs/contracts/transcript-store.v2.schema.json`: `303e31cc279182b91564ba1528410457725556b538b32670304f83553523e543`
  - `docs/contracts/transcript-ready.v1.schema.json`: `2112c0e24573fcb0b03385793921e8698aa6ce0d07a462a26b1e7cbd10c75021`
  - `openapi.yaml`: `07f553ba6874172899bf8ebfc761c69553c8161a3284ed4d19eb33b93dd2f279`

## Open work

- Operator issued GO for the complete roadmap in
  `docs/MEDIA_PIPELINE_CROSS_PROJECT_ROADMAP.md`.
- Release `0.38.0` introduced Media Contracts v1 on the Media2Text side:
  immutable Transcript Store records and representation snapshots, exact-byte
  integrity endpoints, provenance, bounded SQLite intake/lease/idempotency and
  outbox state, least-privilege intake auth, verified cross-host artifact
  fetch, legacy audio compatibility adapters, per-item HMAC delivery, and a
  sanitized Home Infra status producer.
- D-020 is the responsibility boundary: sources own original media;
  Media2Text owns intake/transcription/materialization/delivery obligations;
  Cortex owns semantic ingestion and retrieval.
- Internal `Media Intake v1` is implemented. Plaud Mirror's external
  Transcription Intake v1 Compatibility Profile is operator-ratified, copied
  byte-for-byte, and pinned to producer `0.14.1` commit
  `d393a0cefa17dfc4788294ef9bb5e5a89ed0f6b4`; D-021 records the adapter
  boundary. Transcript Ready v1 at Media2Text `fa205972` has Cortex consumer
  ACCEPT at `73a3d11`, exact operator ratification, Media2Text acknowledgement
  at `b90ebf7`, and Cortex final-freeze at `6aa96e5`. Separately authorized live
  use remains pending.
- The outbox persists every new item even when
  `Y2T_TRANSCRIPT_READY_URL` is unset. Pull reconciliation is available at
  `/v1/transcripts`.
- Patch `0.38.1` adds the project-owned Home Infra Protocol 0.9.0 contract and
  the canonical-host public status route required for truthful Portal
  registration.
- Patch `0.38.2` commits one byte-for-byte real legacy JSONL fixture for Cortex
  V1 at `fixtures/cortex-v1/ngAasdHcHxo/`. Its manifest records only provenance
  demonstrated by the existing sidecar, canonical response, run, and events;
  provider, engine, model version, and producer commit remain null with reasons.
  The fixture is offline evidence only and does not implement or activate live
  delivery, a Cortex webhook, or a frozen Transcript Ready contract.
- 2026-07-16 audit APPROVED commit `c982ced` (0.38.2): fixture bytes verified
  SHA-identical to the still-existing on-disk source artifact, manifest unknowns
  honest, validation genuine and CI-wired, scope confined to this repo.
  Observation (non-blocking): the canonical response contains AssemblyAI-specific
  keys, so provider is inferable; a `providerInferredFrom` note would help Cortex.
- The 2026-07-16 advisory phrase "ratified receiver-owned wire contract" was
  not an operator decision and is superseded. The operator subsequently
  authorized the producer compatibility profile and cross-repo execution.
- Release `0.39.0` implements the additive Plaud facade: producer-scoped bearer
  auth, collection-aware identity, separate artifact bearer fetch, durable
  monotonic HMAC status callbacks, pull reconciliation, and a contract hash
  pin. It does not enable Cortex delivery or bulk replay.
- The first production Plaud intake proved durable admission and exact
  authenticated artifact transfer, then failed before the provider call. The
  canary found two Media2Text defects: FFmpeg tools were probed with
  `--version` instead of `-version`, and status signatures included the
  transcript-store JSONL newline even though the wire contract requires compact
  JSON. Patch `0.39.1` fixes both and adds regression coverage. Deepgram was not
  called and the failed canary incurred no provider cost.
- Media2Text `0.39.1` and Plaud Mirror `0.14.2` now complete a real MP3 canary
  end to end. Intake `int_ead2ce026db741f6ed92c567ce6921d7fb9ed00be1a6ce529334d31e92ce9a91`
  produced transcript
  `trn_2f8ade4348ff1d915d302ccde5347d7ca8ceaaece28ec7bed4863301fbb3d5b7`;
  Plaud persists the distinct source and transcript-record SHA-256 values and
  released its pinned source lease after the terminal callback was replayed.
- A separate OGG canary reached Deepgram but was rejected because the Plaud
  container included an additional private stream. Patch `0.39.2` maps only
  the first audio stream into a deterministic provider-only MP3 derivative,
  preserves the hash-verified source bytes, and fails before provider execution
  if normalization cannot complete.
- The first `0.39.2` normalized OGG canary completed transcription as intake
  `int_8598602b836995413d2f70654d9401eecce6785fe3628d6fd003fa5609e2bd31`,
  but verification found that Transcript Store recorded the derivative MP3
  hash as the source revision instead of Plaud's admitted OGG hash. Patch
  `0.39.3` separates provider audio from the admitted source artifact, re-hashes
  and fail-closes against the admitted revision, and records the original MIME
  type/duration. The immutable `0.39.2` canary record is retained as evidence
  and must not be presented as correct provenance.
- Patch `0.39.3` is deployed from `3cf1539`. A new real OGG canary completed as
  Plaud recording `082298d30b32dfcfaa3fab312d9a36b7`,
  intake `int_9a0a5b350c75e276d92eb7f464d7844dc5ede57d4daf0a60e77ba99211f25226`
  and transcript
  `trn_02c5b5125b083ddcd0c08988dba7a377a90b07fbcd9a37822ea7deb3c40fe457`.
  Run `34db3827-83da-4e6b-9988-be74acf2008b` preserved the 32,768-byte,
  seven-second source MIME `audio/ogg` and source SHA-256
  `0f52872594aa61a3c4b522ad245d100ec7f95231750cdd98d9aa740bd8a778a9`,
  and distinct transcript-record SHA-256
  `d032644835480bfe174cd56940d3060341b91a269eca29a00fbd3849c087ec99`.
  Plaud received terminal status and released the source lease. The immutable
  provenance-incorrect 0.39.2 record remains retained as explicit audit
  evidence and is not presented as correct.
- The current Plaud backlog scope is 622 recordings and 608.0074 hours. USD
  335.62 is Plaud's local estimate using its configured Deepgram rate as of
  2026-07-18, not a Media2Text quote. This exceeds Media2Text's 30-day hard
  limits and requires a fresh receiver quotation plus a separate operator
  spend decision before bulk replay.
- 2026-07-17 audit APPROVED the b423d21..9d234fa slice: contract pin verified
  byte-for-byte against plaud-mirror `d393a0ce` (five schema SHA-256 matches),
  203/203 tests and all validators reproduced green, defect fixes confirmed in
  code, sibling repo states and catalog image 0.39.3 confirmed, live public
  status truthful. Observation: live counts have moved past the recorded
  evidence (3 intake jobs in review and 4 pending transcript obligations vs the
  documented 2 and 3) — post-deploy live Plaud activity; the next session should
  identify the third failed intake before treating retained failures as fully
  documented.
- Release `0.40.0` addresses Cortex's REQUEST CHANGES without enabling delivery:
  Plaud `createdAt` now reaches provenance-complete Transcript Store v2 records;
  v1 bytes remain untouched; SQLite projects retranscription/source revision,
  current/superseded/withdrawn state; pull reconciliation follows opaque cursors
  beyond 500; Cortex has a two-route read-only bearer; and HMAC delivery names
  its key id with a 300-second replay window and active/previous rotation rules.
  At that release point, Transcript Ready v1 and Store v2 remained drafts
  pending Cortex re-review. The source-lifecycle inbound wire contract is
  explicitly not implemented, Cortex delivery remains unset, and no Plaud
  backlog item was replayed.
- 2026-07-18 audit APPROVED commit `7cd5fe7` (0.40.0): all five published
  contract hashes recomputed identical, 208/208 tests reproduced, Cortex read
  key verified scoped to exactly the two GET transcript routes with timing-safe
  comparison and forced distinctness from operator/intake keys, outbox migration
  proven data-preserving by a real old-schema test, withdrawal verified
  source-event-keyed with no inbound HTTP route (correctly deferred), v1 schema
  change is metadata-only (`implemented-legacy`), CI green, NAS untouched at
  0.39.3. Not reproduced locally: Docker smoke. At audit time the live third
  failed intake from 2026-07-17 remained unidentified.
- Cortex accepted and pinned 0.40.0 at consumer commit `ace98a4`, then its
  post-ratification adversarial review found that the Transcript Ready schema
  allowed event/lifecycle contradictions that the producer does not emit.
  Patch `0.40.1` makes `transcript.ready` exclusively `current/true` without
  `sourceLifecycle`, makes `transcript.withdrawn` exclusively
  `withdrawn/false` with `sourceLifecycle` required, and proves crossed variants
  fail actual Draft 2020-12 validation. Mutable review/freeze state now lives in
  external producer/consumer commit and hash pins rather than schema bytes.
  The 0.40.0 consumer pin remains historical evidence and must be replaced
  before live use. Delivery, deployment, replay, and spend remain untouched.
  Validation: 210/210 tests, focused post-Ajv-update contract tests 4/4, TypeScript
  and Next.js production builds, OpenAPI lint/type regeneration without drift,
  Docker smoke, Cortex fixture integrity, version/naming sync, DocKit 10/10,
  diff check, and npm audit with zero vulnerabilities.

## Current Status

- Last Updated: 2026-11-20 - Codex (shared tooling only).

Shared tooling maintenance (2026-11-20): adopted reviewed LLM-DocKit aa04548 disposable-runtime lifecycle and advisory receipt checks. Undeclared runtime coverage is unproven. No application runtime or roadmap acceptance changed. See docs/RUNTIME_LIFECYCLE.md.

- Last Updated: 2026-10-01 - Codex (M0 operator acceptance).
- Source tooling: DocKit 4.16.3 adopted; see `docs/llm/DOCKIT_ADOPTION.md`.
  Existing project work and runtime acceptance remain authoritative below.


- Version: 0.42.0 candidate in source; NAS remains on 0.39.3 from `3cf1539`. The M0 offline
  tooling is separate from the unchanged NAS service; Cortex delivery remains off.
- Transcript Ready v1 is operator-ratified at the exact Media2Text `fa205972`
  five-artifact pin after Cortex consumer ACCEPT `73a3d11`. Media2Text recorded
  producer acknowledgement at `b90ebf7`, and Cortex recorded the pin
  final-frozen at `6aa96e5`. No runtime authority follows.
- Current NAS runtime: `0.39.3`, healthy and authenticated. The Plaud facade is
  reachable only on its three exact TLS machine routes; generic operator paths
  remain behind the web session boundary. The web backend is platform-isolated
  on `127.0.0.1:3000`; raw NAS port 3000 is not a supported product origin.
- Home Infra/Infra Portal: service identity is `Media2Text`, technical id is
  `y2t`, project id is `youtube2text`, and the catalog reports image 0.39.3
  with application auth satisfied. Home Infra 0.7.11 release `6055b63` is
  synchronized; Infra Portal 0.20.3 provenance reports Plaud contract source
  `781825e`, Media2Text contract source `9c4efeb`, and no warnings. Runtime
  truth remains separately pinned to Plaud `e0aec3f` and Media2Text `3cf1539`.
  The project contract and sanitized pipeline job remain registered.
- Live pipeline status remains truthfully `degraded/warning`: the latest audit
  observed three failed intake jobs retained for review and four Transcript
  Ready obligations pending because Cortex delivery is intentionally disabled.
  A subsequent cross-project review identified the set as two retained
  historical canaries plus the 211.51-minute item blocked by the 180-minute
  economic policy; the policy block did not invoke the provider. Do not reuse
  the older 2/3 counts as current truth.
- Scheduler remains OFF. No YouTube channels are configured in the watchlist.
- Production Deepgram and AssemblyAI credentials were verified during the
  `0.37.x` safety rollout. The OpenAI credential returns 401 and remains an
  explicit external rotation gate; Deepgram is the production provider.
- Visible brand: Media2Text. Technical runtime/repo/env contract remains
  `youtube2text` + `Y2T_` per D-018.

## Previous Trace Anchor - initial verification

- Role: executor
- Sent: 2026-10-07 12:45:42 CEST (10:45:42 UTC)
- Subject: prepare a verified post-M0 note with zero incremental transcription cost.
- Resulting state: version=0.41.0; M1 in progress; independent audit and Dossier pending.
- Repo state: isolated work/m1-preparation-20261007, task-scoped documentation changes.
- Validation: fresh read-only identity and economics; coherent 104-record collector; 75 old hashes preserved; repeat export identical; one-note ZIP NAS readback.
- Next gate: agent completes independent audit and Dossier, then Carlos reads the October 2 note on computer and Android.
- Dossier: existing Plaud L7/S7 retained; meaningful M1 refresh required, not yet published.

## Next Gates

0. M0 is accepted. Deliver the reviewed post-M0 one-note M1 package, then Carlos
   verifies it on computer and Android; see docs/operations/M1_READING_TEST.es.md.
   Older gates below remain independently scoped.

1. ~~Publish/deploy `0.39.3` and prove one provenance-correct OGG canary.~~ Done
   2026-07-17; source, provider derivative, transcript, callback, pull, and lease
   boundaries pass.
2. Bulk replay remains blocked for 622 items / 608.0074 hours. USD 335.62 is a
   Plaud-local estimate using its configured Deepgram rate as of 2026-07-18,
   not a Media2Text quotation. Produce a fresh receiver-owned quote before
   separate operator spend approval; then use bounded batches of 1, 5, and 25
   and respect live hard caps.
3. ~~Reconcile deployed Media2Text/Plaud versions, truthful degraded state,
   route provenance, and source commits through Home Infra/Infra Portal.~~ Done
   through synchronized Home Infra 0.7.11 and Portal 0.20.3.
4. ~~Send the committed 0.40.1 contract hashes and producer SHA to Cortex for a
   bounded re-review that replaces the historical 0.40.0 pin at `ace98a4`.~~
   Done: Cortex consumer ACCEPT is `73a3d11`, the operator ratified the exact
   pin, Media2Text published acknowledgement `b90ebf7`, and Cortex recorded the
   final freeze at `6aa96e5`. Do not dispatch this gate again; keep live delivery
   disabled pending separate authority.
5. D-024 runtime-profile/bundle design and implementation remain independently
   scoped, without reserved version numbers (see D-026).
6. Configure exact YouTube channel URLs disabled first, preview duration/cost,
   obtain operator cost approval, then canary at concurrency 1.

## Do Not Touch

- Cross-repo edits require explicit operator scope. The 2026-07-20 Wave 1
  documentation session had that scope; future implementation sessions return
  to repo-local ownership unless the operator explicitly broadens them.
- Do not globally rename `youtube2text` to `media2text` or introduce
  `MEDIA2TEXT_`/`M2T_` env prefixes.
- Do not rename Docker images, Doppler project/config, NAS paths,
  `y2t.lamanoriega.com`, or root package without a separate approved migration.
- Do not delete or rewrite existing transcript artifacts. Coordination-state
  retention never deletes Transcript Store or legacy presentation files.
- Do not enable scheduler, bulk historical replay, or Cortex delivery before
  the applicable contract and cost gates pass. The authorized Plaud canary is
  complete; further replay is a separate spend decision.
- Keep `.dockit-config.yml` `history_format: no-dash` and the D-018 naming check.

## Validation

```bash
npm test
npm run transcript:fixture:check
npm run build
npm run build:web
npm run api:contract:check
npm run version:check
npm run naming:check
scripts/check-version-sync.sh
scripts/dockit-validate-session.sh --human
npm run test:docker-smoke
```

Deployment must use `scripts/deploy-nas.sh`; direct NAS Compose invocation is
not the canonical path. Private host, credential, and rollback details remain
in Home Infra documentation. Immediately follow a successful deploy or
rollback with `home-infra/scripts/reconcile-buzz-ingress.sh` until the product
deploy absorbs D-025's loopback bind.

## M1 delivered Trace - 2026-10-07

- Role: executor
- Sent: 2026-10-07 13:11:48 CEST (11:11:48 UTC)
- Subject: M1 private note preparation and L8/S8 delivered; actual-device acceptance pending
- Resulting state: version=0.41.1; gate=next-slice; preparation delivered, M1 still in progress.
- Repo state: managed task branch; receipt-only closure being published after reviewed source.
- Validation: exact Opus consensus and independent SOURCE_GO/RENDER_GO/DELIVERED_GO; identity/export/package/reader/restore/runtime checks PASS; Media patch CI 37612260162 PASS.
- Dossier: local L8 `local:03f81e818bf3dbec371530449d03610ab1f79ee21c93603cdd73159dc43a6903`; shared S8 `shared:2ed0e6383ccfd69d0196c2a3f786ca12d4fee829adab14deb8a3a276e9cf9afa`; exact reader https://infra.lamanoriega.com/dossier/shared/plaud-mirror?revision=shared%3A2ed0e6383ccfd69d0196c2a3f786ca12d4fee829adab14deb8a3a276e9cf9afa; HTTP 200 and real browser checked.
- Next gate: Carlos recognizes, reads, searches and opens the new note offline on both computer and Android. Then M2 reliability; existing upstream-watch/physical-recovery gates remain separate.

Continuity source receipt (2026-10-07 14:55:57 UTC): independent SOURCE_GO; explicit baseline and pinned helper verified. Required Dossier delivery remains open in the owning continuity note.

## Trace Anchor

- Role: executor; sent: 2026-10-07T22:56:02Z.
- State verified: scoped dedicated Dossier delivery complete; source publication/readback follows this receipt.
- Validation: exact reviewed snapshots, nine readers, current/history, Spanish views and same-NAS restores.
- Next: Carlos M1 device test; agent M2 reliability and separate application release gate.
- Dossier: no_change; no new meaningful decision beyond the already reviewed delivery.

<!-- FORGEOS-PROJECT-BIRTH:START -->
### ForgeOS Project Birth

- Origin: ForgeOS via `safe-existing-project-adoption`.
- Lifecycle: `build_authorized`; build authorized: `true`.
- Authorization evidence: `docs/brainstorms/project-birth-source.md`.
- Local birth brief: `docs/brainstorms/project-birth.md`.
- Next gate: `implementation_gate` at `docs/operations/STT_ACCOUNT_UI_IMPLEMENTATION_2026-10-23.md`.
- Prohibited now: deployment, secrets in Git, real production data in Git.
- Project-specific learning stays in this repository; reusable framework learning returns to ForgeOS.
- Canonical tool: /home/cdelalama/src/.worktrees/forgeos/operator-access-handoff-20261021/scripts/project-birth-contract.py
- Exact check command:

```sh
/home/cdelalama/src/.worktrees/forgeos/operator-access-handoff-20261021/scripts/project-birth-contract.py check --project-root "$PWD"
```
<!-- FORGEOS-PROJECT-BIRTH:END -->

<!-- FORGEOS-AUTH-PLAN:START -->
### ForgeOS Authentication Plan

- Public placement mode: `application`.
- Project-local implementation owner: `manual`.
- Application stack: `not declared`.
- Login method: `local_credentials` (federated means OAuth 2.0/OIDC).
- Planning state: `declaration_only`.
- Project Birth lifecycle observed: `build_authorized` at transition #0.
- Public contract reference: `home-infra-protocol@1c29249`.
- No runtime protection is claimed by this plan.
- This is declaration and implementation planning, not proof that anonymous access is blocked.
- Exact check command:

```sh
/home/cdelalama/src/.worktrees/forgeos/operator-access-handoff-20261021/scripts/project-auth-plan.py check --project-root "$PWD"
```
<!-- FORGEOS-AUTH-PLAN:END -->
