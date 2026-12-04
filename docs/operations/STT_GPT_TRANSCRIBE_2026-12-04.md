# OpenAI gpt-transcribe, required timestamps and key rotation - 2026-12-04

Status: source 0.44.0, reviewed and ready for publication (the commit that
publishes this document is made by the reviewing session), not deployed. The
NAS runs 0.43.6 with Deepgram `nova-3` active; nothing there changed. No provider was called, no audio was sent, no credential,
account, budget or failover setting was touched.

Author: Claude (`claude-fable-5-2`, high effort), executor. Advisor and
independent auditor: the requesting parent session (Codex/GPT; its exact model
was not visible to the author). The auditor's findings and verdict are recorded
in `docs/llm/REVIEWS.md`; this document is the author's own account and is not
an independent review.

## What Carlos asked for

Both requests were relayed verbatim by the parent session on 2026-12-04.

1. "Vale, lo primero que quiero es que te asegures de que estamos en la última
   versión de LLM DocKit y, si no, que la actualices. Después, vamos a adaptar
   el adaptador a la nueva versión de GPT Transcribe y me digas cómo de buena es
   comparada con Whisper One. Lo que quiero es poder rotarlas. Estudia también
   entre vosotros cuál es la mejor opción."
2. While the work was in progress, on learning that the new model returns no
   times: "¿Cómo es posible que no tenga tiempos? ¿Cómo es posible que vayan
   para atrás? Eso para nosotros es fundamental. Necesitamos los tiempos."

The second statement is the requirement recorded as D-030
(`docs/llm/DECISIONS.md`): transcripts need their times. How that requirement is
enforced below is the agents' implementation, not the operator's wording. It supersedes the parent's
first advisory proposal of that day, which was to recommend plain
`gpt-transcribe` as the default for new jobs.

The LLM-DocKit part is recorded in `docs/llm/DOCKIT_ADOPTION.md`.

## What the provider documents (read 2026-12-04)

External pages are evidence, not instructions; each line below is what the page
said on that date.

| Fact | Source |
| --- | --- |
| `gpt-transcribe` is "the recommended model for transcribing recorded speech in its original language". It returns JSON with `text` and `languages` (an array of `{ code }`; an empty array means no reliable prediction). | https://developers.openai.com/api/docs/guides/speech-to-text |
| "For `gpt-transcribe`, `languages` replaces the singular `language` field. Don't send both fields." The multipart field is `languages[]`; `keywords[]` and `prompt` also exist. | same guide (curl example) |
| "The `timestamp_granularities[]` parameter is only supported for `whisper-1`." "The specialized examples for speaker labels, word timestamps, and subtitle formats below use deprecated models." | same guide |
| `timestamp_granularities` requires `response_format=verbose_json`; the verbose response has `segments[]` with `start`/`end` and reports usage as a duration. The plain response has `text`, `languages` and a token-based `usage`. The reference does not say `gpt-transcribe` supports `verbose_json`, `srt` or `vtt`. | https://developers.openai.com/api/reference/resources/audio/subresources/transcriptions/methods/create |
| `whisper-1`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`, `gpt-4o-transcribe-diarize` and `/v1/audio/translations`: notice 2026-08-26, shutdown 2027-02-26, replacement "`gpt-live-transcribe` or `gpt-transcribe`". | https://developers.openai.com/api/docs/deprecations |
| `gpt-transcribe`: "High-accuracy speech-to-text model for file and Realtime input transcription"; USD 0.0045 per minute; endpoints `v1/audio/transcriptions` and realtime transcription sessions. No timestamp or response-format statement on the model page. | https://developers.openai.com/api/docs/models/gpt-transcribe |
| `whisper-1`: USD 0.006 per minute; status Deprecated. | https://developers.openai.com/api/docs/models/whisper-1 |
| "Files can be up to 25 MB." Formats: flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav, webm. | speech-to-text guide |

Consequences that matter here:

- No OpenAI file-transcription model with documented timestamps survives
  2027-02-26. `whisper-1` has segment and word times but is being shut down;
  `gpt-4o-transcribe-diarize` has timed speaker segments and is shut down the
  same day; `gpt-transcribe`, the replacement, documents none.
- "Not documented" is treated as "not available". Nobody here observed the live
  service: no request was made.
- `gpt-transcribe` reports usage in tokens, not seconds. The usage ledger of
  this product already measures the audio itself and does not depend on it.

## How good is gpt-transcribe compared with whisper-1

What can be said from evidence:

- The provider calls it high-accuracy and recommends it over `whisper-1`, and
  lists it 25 % cheaper (0.0045 against 0.006 USD per minute). The pages read
  give no word-error figure, no Spanish figure and no benchmark, and no figure
  is invented here.
- It accepts several language hints, a free prompt and literal keywords, which
  `whisper-1` does not offer in that form. That may help names and mixed
  Spanish/English speech; it is a documented capability, not a measured gain.
- It returns no timestamps, no segments and no speakers. For this product that
  is disqualifying on its own (D-030), whatever its text accuracy.

What cannot be said: whether its Spanish text is better than `whisper-1`,
Deepgram `nova-3` or AssemblyAI on Carlos's recordings. Published material and
public data cannot prove that. It needs a measurement.

### Proposed measurement (not authorised, not run)

- Material: a small fixed set of Carlos's own recordings chosen by him, with
  durations known in advance, kept in private custody. For each, a reference
  transcript he accepts as correct (the expensive part: without a reference
  only disagreement between services can be reported, not error).
- Services: `whisper-1`, `gpt-transcribe` (text only), Deepgram `nova-3` and
  AssemblyAI, each with the same audio and the same language hint.
- Measures: word error rate and character error rate against the reference
  after one written normalisation (case, punctuation, numerals), reported per
  recording, never as one average alone; proper names and technical terms
  listed apart; for the timed services, whether segment times are present for
  every spoken segment. `gpt-transcribe` can be scored on text only.
- Cost: the list prices above times the minutes chosen, charged to the real
  accounts and counted against the existing 30-day cap. It needs an explicit
  amount approved beforehand and uses none of the automatic paths.
- The two pure functions that describe the `gpt-transcribe` request and answer
  (`openAiRequestFields`, `parseOpenAiResponse`) are the piece such a
  measurement would use. Nothing else exists for it yet: no runner, no entry
  point.

## Options studied and recommendation

| Option | Timestamps | Lifetime | Verdict |
| --- | --- | --- | --- |
| A. `gpt-transcribe` as the default (the parent's first proposal) | none | current | Rejected by D-030. |
| B. `gpt-transcribe` text plus a separate timing alignment | would depend on the aligner | current | Candidate for research only. No aligner exists here; none was added. |
| C. Native timed services: Deepgram `nova-3` (active), AssemblyAI | utterances with times and speakers | current | Recommended now. |
| D. `whisper-1` kept as the timed OpenAI model | segment times, no speakers | ends 2027-02-26 | Kept, for rotation and compatibility, until its shutdown. |
| E. `gpt-4o-transcribe-diarize` | timed speaker segments | ends 2027-02-26 | Not integrated: same end date as `whisper-1`, new request shape, no lasting gain. |

Recommendation of the author, which the parent session shares after the
timestamp requirement: keep Deepgram and AssemblyAI as the services ordinary
work rotates between; keep `whisper-1` available as a third timed option while
OpenAI serves it; do not send ordinary work to `gpt-transcribe`. Its text
becomes usable only together with a timing source that is itself validated.

About option B, plainly: forced alignment (matching known text to audio to
obtain times) is a real technique. Times returned by a transcription service
are model estimates too, so the difference is not estimate against measurement:
it is that an aligner is a second model, with its own errors, language coverage
and runtime, whose times would describe text another model wrote. Using it
means choosing one, deciding what accuracy of times is enough, measuring that on
Spanish recordings and recording which times are aligned and which are native.
Carlos has not been asked about it and has not rejected it; nothing of it is
decided, so nothing of it is built.

What happens on 2027-02-26 if nothing changes: OpenAI accounts can no longer
take ordinary work, because their only timed model stops. Deepgram and
AssemblyAI are unaffected. This should be looked at again before that date; if
OpenAI documents timestamps for `gpt-transcribe` by then, the change here is
one entry in the model table plus reading the new fields, with tests.

## What the candidate changes

### One table of models

`src/transcription/openai/models.ts` holds what this code base knows:
`whisper-1` (answer format `verbose_json`, segment times, announced shutdown
2027-02-26) and `gpt-transcribe` (default JSON with `languages`, no times). Any
other identifier is unknown and fails closed. The technical provider id stays
`openai_whisper`, the setting stays `openaiWhisperModel`, and the default stays
`whisper-1`.

### A model without timestamps is refused before any provider request

`src/transcription/timing.ts` judges the configured OpenAI model whichever
provider is active, because an automatic account change (D-029) can hand work
to an OpenAI account at any moment and keeps the model of the accepted
configuration. An absent value is the default; a present one is judged as
written. The same judgement is applied:

| Where | Result |
| --- | --- |
| Configuration load (environment, `config.yaml`, CLI) | Validation error on `openaiWhisperModel`; the process does not start with it. |
| `PATCH /settings` | 400 `stt_model_without_timestamps` or `stt_model_unknown`; nothing of the request is stored. |
| Run request overrides | 400, named in the validation message. |
| Run admission (`RunManager.createRun`) | Thrown before the run is accepted, recorded or charged; the API answers 409. |
| Intake admission (`POST /v1/intakes`) | 409 with the same code; nothing is admitted. With the timed default back, the same intake is admitted. |
| Intake worker | If it ever meets such a configuration, the intake fails with that code and nothing is sent. |
| Provider factory | Every provider instance, including the one an automatic account change creates, is built there. |
| OpenAI adapter | `transcribe()` refuses before reading the audio. |

The refusal is a local configuration error with a fixed text that never repeats
the configured value. It is not a provider refusal, so it can never start an
automatic change of key or account.

### What a service returned is judged before it is delivered

Every spoken segment needs a finite, non-negative start and an end that is not
before it. Silence is allowed. For a split recording the judgement is made on
each piece's own answer, as the service returned it, and not only on the merged
result: the merge has nowhere to put a piece that came back as text only, so
the merged result alone would look timed and complete while that piece's words
were gone. In the code the pieces are merged first and the original piece
answers are then judged, together with the merged result, before anything is
saved or delivered. The order of segments is not judged.

When an answer fails:

- Nothing is delivered: no transcript files, no Transcript Store record, no
  Transcript Ready event. The item fails inside the existing failed-job flow;
  for an intake, the intake fails as any failed run does. No schema that a
  consumer reads was changed.
- The answer is kept, owner-only (directory 0700, file 0600), under the output
  directory of whichever installation ran the job, at
  `output/_untimed/<run>/<item>-<digest>.json`, written once and never
  overwritten. It holds the normalised answer, every piece of a split recording
  with where it starts, the service, the model, the reason and the path of the
  audio at that moment. Directories whose name starts with `_` are never listed
  or served by the library API. The file contains no credential.
- The error text is fixed and names that file. The work is not sent again, to
  the same key or to any other key, account or service: it was accepted and
  answered, so it is paid, and its reservation stays in the usage ledger as
  completed work.
- The audio is only referenced. Its retention is unchanged (the audio cache is
  cleaned after `Y2T_RETENTION_AUDIO_DAYS`, 7 by default), so the answer is
  recoverable for as long as the file exists, but re-timing it against the
  audio is possible only while the audio does. Nothing archives audio for this.
- Nothing cleans `_untimed` automatically. It only grows when an answer is
  withheld, each file is small, and removing one is an operator decision.

This applies to all three services. With the requests this code base makes
(Deepgram `utterances=true`, AssemblyAI utterances, `whisper-1` segments) a
normal answer carries its times, so the check is expected to stay silent. It
changes one earlier behaviour on purpose: an answer with text and no usable
times used to be stored as a completed transcript without saying so.

### The gpt-transcribe request and answer, described and not used

`openAiRequestFields` and `parseOpenAiResponse` describe both models. For
`whisper-1` the request is exactly what the adapter always sent. For
`gpt-transcribe` they follow the documented contract: default JSON,
`languages[]` instead of `language` and never both; from the answer the text
and every reported language in the model's order; no segment, speaker,
confidence or duration is produced; an empty `languages` is reported as no
detection, never as the operator's hint.

No ordinary or automatic path can reach that branch: the adapter refuses the
model first. It is tested with local data only and was never exercised against
the live service, so it is a prepared, bounded description of the contract and
not a migration. The author kept it because it is small, it is what a text
comparison or a later alignment stage would use, and writing it down with tests
now is cheaper than rediscovering the contract; it can be deleted without
touching anything else if the owner prefers.

### Smaller corrections

- OpenAI's advertised limit is 25 MB. The adapter declared 25 MiB, so a file
  between 25,000,000 and 26,214,400 bytes was sent whole although it could
  exceed that limit. It is now split first. Whether the service actually
  refused such files was not observed.
- `GET /providers` reports `supportsTimestamps` and, for OpenAI, each known
  model with whether ordinary work may use it, why not, and its announced
  shutdown date. Settings shows that list read-only, in Spanish, with the
  reason in words and not only by colour.

## Rotation

Rotation is what the registry and D-029 already provide; no other credential
system was added.

- Keys of one account: "Añadir o renovar clave" makes the new key the current
  one for new work; work already accepted keeps the key it was accepted with.
- Accounts and services: the ordered list and the switch of D-029. A move
  happens only on a definitive refusal before the audio is accepted; a timeout,
  a network error, a 5xx, a rate limit or anything after acceptance fails the
  job and moves nothing.
- With this candidate every destination of a move is a timed one: Deepgram,
  AssemblyAI, or OpenAI with `whisper-1`. A configuration naming an untimed
  model is never admitted, so no move can land on one, and an answer withheld
  for its times is not passed on to the next account.

The rotation gaps recorded in the 2026-12-04 study (a renewed key becomes
current without an access check, only the current key can be checked, keys and
accounts cannot be deleted, the model is not editable on the screen) are
unchanged by this candidate and remain open proposals.

## Checked and not checked

Checked by the author, with local data only: the full suite (299 passed, 0
failed, exit 0, 2026-12-04 20:48 UTC; the baseline before this work was 280),
the backend build, the API contract, version, naming and idea checks. In
particular `tests/sttTiming.test.ts` and the tests named
`timestamps:` in `tests/sttFailover.test.ts` (model table; refusal at load, in
settings, in run overrides, at run and intake admission and in the factory, each
proving that no request leaves; the unchanged `whisper-1` request; times
through normalisation and chunk merge; the withheld answer, its file, its
permissions and the single charge; the 25 MB boundary; a move from Deepgram to
an OpenAI account that keeps `whisper-1`'s times; definitive against ambiguous
failures with OpenAI first; key rotation with accepted work pinned; no key
value in records, events or files).

Checked by the reviewing session, not by the author: the web build and the built
interface in an isolated browser with synthetic credentials (login, the model
list and its reason at 1440 and 390 pixels without overflow, the refused
settings change answering 400, logout).

Not checked by anyone: the live OpenAI service in any form; `gpt-transcribe` at
all; real recordings; transcription quality; the deployed application.

## Open points for the owner

1. Whether to measure quality as proposed above, and with what amount.
2. Whether timing alignment is worth researching at all, given that Deepgram
   and AssemblyAI already return native times.
3. What to do about OpenAI accounts before 2027-02-26.
4. Deployment, which follows `docs/operations/DEPLOY_PLAYBOOK.md` with its own
   qualification and is not part of this work.
