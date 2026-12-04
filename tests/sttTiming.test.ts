import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, truncateSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { startApiServer } from "../src/api/server.js";
import { normalizeConfigOverrides } from "../src/api/validation.js";
import { configSchema, type AppConfig } from "../src/config/schema.js";
import type { PipelineEvent } from "../src/pipeline/events.js";
import { runPipeline } from "../src/pipeline/run.js";
import { createSttSession } from "../src/pipeline/sttSession.js";
import { UNTIMED_HOLD_DIR } from "../src/pipeline/untimedHold.js";
import { definitiveRefusalOf } from "../src/transcription/errors.js";
import { createTranscriptionProvider } from "../src/transcription/factory.js";
import type { TranscriptionProvider } from "../src/transcription/index.js";
import { mergeChunkTranscripts } from "../src/transcription/merge.js";
import { getOpenAiWhisperCapabilities, OpenAiWhisperProvider, openAiRequestFields, parseOpenAiResponse } from "../src/transcription/openai/index.js";
import { findOpenAiModel, listOpenAiModelStates, openAiModelUnavailableReason } from "../src/transcription/openai/models.js";
import { listProviderCapabilities } from "../src/transcription/registry.js";
import { SttTimingError, sttTimingProblem, TranscriptTimingError, transcriptTimingProblem } from "../src/transcription/timing.js";
import type { TranscriptJson } from "../src/transcription/types.js";
import { TranscriptStore } from "../src/transcripts/store.js";
import { UsageLedger } from "../src/usage/index.js";

// Nothing in this file reaches a real speech-to-text service: every request is
// answered by a local function, and several tests prove that none is made.
const KEY = "Pq3V-synthetic-openai-timing-key-XKCD";
const options = { pollIntervalMs: 0, maxPollMinutes: 1, retries: 0, providerTimeoutMs: 1000 };

async function withFetch<T>(handler: (url: string, init?: RequestInit) => Promise<Response>, run: () => Promise<T>): Promise<T> {
  const original = globalThis.fetch;
  globalThis.fetch = (async (input: unknown, init?: RequestInit) => handler(String(input), init)) as typeof fetch;
  try { return await run(); } finally { globalThis.fetch = original; }
}
const noRequest = async (): Promise<Response> => { throw new Error("no provider request may be made"); };
function scratch() {
  const root = mkdtempSync(join(tmpdir(), "m2t-timing-"));
  const source = join(root, "source.mp3");
  writeFileSync(source, "fake-audio", "utf8");
  return { root, source, cleanup: () => rmSync(root, { recursive: true, force: true }) };
}
const whisper1 = findOpenAiModel("whisper-1")!;
const gptTranscribe = findOpenAiModel("gpt-transcribe")!;

test("model catalog: whisper-1 is the only OpenAI model ordinary work may use; gpt-transcribe has no timestamps; unknown ids fail closed", () => {
  assert.equal(openAiModelUnavailableReason("whisper-1"), undefined);
  assert.equal(openAiModelUnavailableReason("gpt-transcribe"), "no_timestamps");
  for (const id of ["gpt-4o-transcribe", "gpt-4o-mini-transcribe", "whisper-2", "", " ", undefined]) {
    assert.equal(openAiModelUnavailableReason(id), "unknown_model", String(id));
  }
  assert.deepEqual(listOpenAiModelStates(), [
    { id: "whisper-1", timestamps: "segment", available: true, unavailableReason: null, retiresOn: "2027-02-26" },
    { id: "gpt-transcribe", timestamps: "none", available: false, unavailableReason: "no_timestamps", retiresOn: null },
  ]);
  const providers = listProviderCapabilities();
  assert.deepEqual(providers.map((p) => [p.id, p.supportsTimestamps]), [["assemblyai", true], ["deepgram", true], ["openai_whisper", true]]);
  assert.deepEqual(providers.find((p) => p.id === "openai_whisper")!.models, listOpenAiModelStates());
  assert.equal(providers.find((p) => p.id === "deepgram")!.models, undefined);
});

test("configuration: a model without timestamps is refused at load, whichever provider is active, and the default stays whisper-1", () => {
  const base = { sttProvider: "deepgram", deepgramApiKey: "test" } as const;
  assert.equal(configSchema.parse(base).openaiWhisperModel, "whisper-1");
  assert.equal(configSchema.parse({ ...base, openaiWhisperModel: "whisper-1" }).sttProvider, "deepgram");
  for (const model of ["gpt-transcribe", "gpt-4o-transcribe", "something-else"]) {
    const parsed = configSchema.safeParse({ ...base, openaiWhisperModel: model });
    assert.equal(parsed.success, false, model);
    const issue = parsed.error!.issues.find((item) => item.path.join(".") === "openaiWhisperModel");
    assert.ok(issue, "the issue names the setting");
    assert.match(issue!.message, /Nothing was sent\. Use whisper-1, Deepgram or AssemblyAI\.$/);
    assert.equal(issue!.message.includes(model), false, "the text is fixed and never repeats the configured value");
  }
  // The private registry does not relax it.
  assert.equal(configSchema.safeParse({ credentialRegistryEnabled: true, openaiWhisperModel: "gpt-transcribe" }).success, false);
  assert.equal(sttTimingProblem({ openaiWhisperModel: "gpt-transcribe" })?.code, "stt_model_without_timestamps");
  assert.equal(sttTimingProblem({ openaiWhisperModel: "nope" })?.code, "stt_model_unknown");
  assert.equal(sttTimingProblem({ openaiWhisperModel: "" })?.code, "stt_model_unknown", "a present, empty value is judged as written");
  assert.equal(sttTimingProblem({}), undefined, "an absent value is the default, whisper-1");
});

test("run overrides: an untimed or unknown OpenAI model in a request is a validation error; whisper-1 passes", () => {
  assert.deepEqual(normalizeConfigOverrides({ openaiWhisperModel: "whisper-1" }), { value: { openaiWhisperModel: "whisper-1" }, errors: [] });
  // The API answers 400 whenever `errors` is not empty; the value is then never used.
  const untimed = normalizeConfigOverrides({ openaiWhisperModel: "gpt-transcribe" });
  assert.deepEqual(untimed.errors, ["openaiWhisperModel must be a model with timestamps (this one returns none)"]);
  assert.equal(normalizeConfigOverrides({ openaiWhisperModel: "mystery" }).errors.length, 1);
});

test("factory and session: no provider is built for an untimed OpenAI model, for any active provider, before any request", async () => {
  const s = scratch();
  try {
    const timed = configSchema.parse({ sttProvider: "deepgram", deepgramApiKey: "test", openaiApiKey: KEY });
    // A configuration that slipped past validation (for instance a hand-edited settings file).
    for (const sttProvider of ["deepgram", "assemblyai", "openai_whisper"] as const) {
      const config: AppConfig = { ...timed, assemblyAiApiKey: "test", sttProvider, openaiWhisperModel: "gpt-transcribe" };
      await withFetch(noRequest, async () => {
        assert.throws(() => createTranscriptionProvider(config), SttTimingError, sttProvider);
        assert.throws(() => createSttSession({ config, providerFactory: createTranscriptionProvider, isCancelled: () => false }), SttTimingError);
      });
    }
    assert.equal(createTranscriptionProvider({ ...timed, sttProvider: "openai_whisper" }).name, "openai_whisper");
  } finally { s.cleanup(); }
});

test("adapter: gpt-transcribe and unknown models are refused before the audio is read or anything is sent, and never as a provider refusal", async () => {
  for (const model of ["gpt-transcribe", "gpt-4o-transcribe", ""]) {
    const provider = new OpenAiWhisperProvider(KEY, model, undefined, 1000);
    const error = await withFetch(noRequest, async () => {
      // The path does not exist: the refusal comes before the file is opened.
      try { await provider.transcribe("/nonexistent/never-read.mp3", options); } catch (caught) { return caught as Error; }
      throw new Error("expected a refusal");
    });
    assert.ok(error instanceof SttTimingError, model);
    assert.equal(definitiveRefusalOf(error), undefined, "a local refusal can never start an automatic account change");
    assert.equal(error.message.includes(KEY), false);
    assert.equal(error.message.includes(KEY.slice(-4)), false);
  }
});

test("adapter: whisper-1 sends the same request as before and returns provider segment times in milliseconds", async () => {
  const s = scratch();
  try {
    const sent: Array<{ url: string; fields: Record<string, string[]>; authorization: string | null }> = [];
    const answer = { text: "hola mundo", language: "spanish", duration: 2.5,
      segments: [{ id: 0, start: 0, end: 1.2, text: " hola" }, { id: 1, start: 1.2, end: 2.5, text: " mundo" }] };
    const provider = new OpenAiWhisperProvider(KEY, "whisper-1", undefined, 1000);
    const transcript = await withFetch(async (url, init) => {
      const form = init!.body as FormData;
      const fields: Record<string, string[]> = {};
      for (const [name, value] of form.entries()) if (typeof value === "string") (fields[name] ??= []).push(value);
      sent.push({ url, fields, authorization: new Headers(init!.headers).get("authorization") });
      return Response.json(answer);
    }, () => provider.transcribe(s.source, { ...options, languageCode: "es_ES" }));

    assert.equal(sent.length, 1);
    assert.equal(sent[0]!.url, "https://api.openai.com/v1/audio/transcriptions");
    assert.deepEqual(sent[0]!.fields, { model: ["whisper-1"], response_format: ["verbose_json"], language: ["es"] });
    assert.equal(sent[0]!.authorization, `Bearer ${KEY}`);
    assert.deepEqual(transcript.utterances, [{ start: 0, end: 1200, text: "hola" }, { start: 1200, end: 2500, text: "mundo" }]);
    assert.equal(transcript.text, "hola mundo");
    assert.equal(transcript.language_code, "spanish");
    assert.equal(transcript.provider, "openai_whisper");
    assert.equal(transcriptTimingProblem(transcript), undefined);
    // No speaker, confidence or duration is invented, and the key is nowhere in the result.
    for (const u of transcript.utterances!) assert.deepEqual(Object.keys(u).sort(), ["end", "start", "text"]);
    assert.equal("duration" in transcript, false); assert.equal("language_confidence" in transcript, false);
    assert.equal(JSON.stringify(transcript).includes(KEY.slice(-4)), false);

    // Automatic language detection sends no language field at all.
    sent.length = 0;
    await withFetch(async (_url, init) => {
      sent.push({ url: "", fields: Object.fromEntries([...(init!.body as FormData).entries()].filter(([, v]) => typeof v === "string").map(([k, v]) => [k, [v as string]])), authorization: null });
      return Response.json(answer);
    }, () => provider.transcribe(s.source, { ...options, languageDetection: true, languageCode: "es" }));
    assert.deepEqual(Object.keys(sent[0]!.fields).sort(), ["model", "response_format"]);
  } finally { s.cleanup(); }
});

test("gpt-transcribe contract (description only, never dispatched): languages[] replaces language, and the answer has no time to offer", () => {
  assert.deepEqual(openAiRequestFields(gptTranscribe, { languageCode: "es_ES" }),
    [["model", "gpt-transcribe"], ["response_format", "json"], ["languages[]", "es"]]);
  const auto = openAiRequestFields(gptTranscribe, { languageCode: "es", languageDetection: true });
  assert.deepEqual(auto, [["model", "gpt-transcribe"], ["response_format", "json"]]);
  for (const fields of [openAiRequestFields(gptTranscribe, { languageCode: "es" }), auto]) {
    assert.equal(fields.some(([name]) => name === "language"), false, "the singular field is never sent to this model");
    assert.equal(fields.some(([name]) => name.startsWith("timestamp")), false);
  }
  assert.deepEqual(openAiRequestFields(whisper1, { languageCode: "es" }),
    [["model", "whisper-1"], ["response_format", "verbose_json"], ["language", "es"]]);

  const parsed = parseOpenAiResponse(gptTranscribe, { text: " Bonjour, hola. ", languages: [{ code: "fr" }, { code: "es" }] }, { languageCode: "en" });
  assert.equal(parsed.text, "Bonjour, hola.");
  assert.deepEqual(parsed.utterances, [], "no segment is fabricated for a model that returns none");
  assert.equal(parsed.languageCode, "fr");
  assert.deepEqual(parsed.detectedLanguages, ["fr", "es"], "every reported language is kept, in the model's order");
  // `languages: []` is "no reliable detection": the operator's hint is not reported as a detection.
  for (const languages of [[], undefined, [{ code: "" }], [{ code: 7 }]] as const) {
    const none = parseOpenAiResponse(gptTranscribe, { text: "hola", languages: languages as never }, { languageCode: "es" });
    assert.equal(none.languageCode, undefined);
    assert.deepEqual(none.detectedLanguages, []);
  }
  // Even if a future answer carried segments, this codec does not read times it was not documented to return.
  const withSegments = parseOpenAiResponse(gptTranscribe, { text: "hola", segments: [{ start: 0, end: 1, text: "hola" }] }, {});
  assert.deepEqual(withSegments.utterances, []);
  const asTranscript: TranscriptJson = { id: "x", status: "completed", text: parsed.text, utterances: parsed.utterances };
  assert.deepEqual(transcriptTimingProblem(asTranscript), { reason: "text_without_segments", spokenSegments: 0, invalidSegments: 0 });
});

test("timing judgement: every spoken segment needs a finite, non-negative start and an end not before it; silence is allowed", () => {
  const t = (utterances: TranscriptJson["utterances"], text?: string): TranscriptJson => ({ id: "t", status: "completed", text, utterances });
  assert.equal(transcriptTimingProblem(t([{ start: 0, end: 0, text: "a" }, { start: 10, end: 20, text: "b" }], "a b")), undefined);
  // Silence: no text and no spoken segment, with or without empty segments.
  assert.equal(transcriptTimingProblem(t([])), undefined);
  assert.equal(transcriptTimingProblem(t(undefined, "   ")), undefined);
  assert.equal(transcriptTimingProblem(t([{ text: "  " }, { start: Number.NaN, end: 1, text: "" }])), undefined);
  // Text with nothing timed.
  assert.deepEqual(transcriptTimingProblem(t(undefined, "hola")), { reason: "text_without_segments", spokenSegments: 0, invalidSegments: 0 });
  assert.equal(transcriptTimingProblem(t([{ start: 0, end: 5, text: "" }], "hola"))?.reason, "text_without_segments");
  // One bad segment among good ones is enough.
  const good = { start: 0, end: 1000, text: "ok" };
  const bad: Array<Record<string, unknown>> = [
    { text: "no times" }, { start: 5, text: "no end" }, { end: 5, text: "no start" },
    { start: Number.NaN, end: 5, text: "nan" }, { start: 0, end: Number.POSITIVE_INFINITY, text: "infinite" },
    { start: -1, end: 5, text: "negative" }, { start: 9, end: 5, text: "reversed" }, { start: "0", end: "5", text: "strings" },
    { start: null, end: null, text: "nulls" },
  ];
  for (const segment of bad) {
    assert.deepEqual(transcriptTimingProblem(t([good, segment as never, good], "x")),
      { reason: "invalid_segment_times", spokenSegments: 3, invalidSegments: 1 }, JSON.stringify(segment));
  }
  const error = new TranscriptTimingError({ reason: "invalid_segment_times", spokenSegments: 3, invalidSegments: 2 }, "_untimed/run/item.json");
  assert.equal(definitiveRefusalOf(error), undefined, "it is not a provider refusal");
  assert.match(error.message, /^Transcript withheld: 2 of 3 spoken segments have no usable start and end time, and timestamps are required\. /);
  assert.match(error.message, /kept privately at _untimed\/run\/item\.json and was not delivered\. It was not sent again to any key, account or service\.$/);
  assert.match(new TranscriptTimingError({ reason: "text_without_segments", spokenSegments: 0, invalidSegments: 0 }, undefined).message,
    /could not be kept privately and was not delivered/);
});

test("chunk merge: provider times survive with their offsets; untimed pieces cannot be merged into a timed transcript", () => {
  const piece = (segments: Array<{ start: number; end: number; text: string }>) =>
    ({ id: "p", status: "completed", provider: "openai_whisper", ...parseOpenAiResponse(whisper1, { segments }, {}) }) as unknown as TranscriptJson;
  const merged = mergeChunkTranscripts([
    { startSeconds: 0, overlapSeconds: 0, transcript: piece([{ start: 0, end: 4, text: "uno" }, { start: 4, end: 9.5, text: "dos" }]) },
    { startSeconds: 8, overlapSeconds: 2, transcript: piece([{ start: 0, end: 1.5, text: "dos" }, { start: 1.5, end: 3, text: "tres" }, { start: 3, end: 6, text: "cuatro" }]) },
  ]);
  // The second piece starts at 8 s with 2 s of overlap: a segment that ends inside the overlap is dropped, one that
  // straddles it starts at the boundary, and every kept time is the provider's own plus the piece offset.
  assert.deepEqual(merged.utterances, [
    { start: 0, end: 4000, text: "uno" }, { start: 4000, end: 9500, text: "dos" },
    { start: 10000, end: 11000, text: "tres" }, { start: 11000, end: 14000, text: "cuatro" },
  ]);
  assert.equal(transcriptTimingProblem(merged), undefined);
  assert.equal(merged.provider, "openai_whisper");

  const untimed = (text: string): TranscriptJson => ({ id: "u", status: "completed", text, utterances: [] });
  const mergedUntimed = mergeChunkTranscripts([
    { startSeconds: 0, overlapSeconds: 0, transcript: untimed("uno dos") }, { startSeconds: 8, overlapSeconds: 2, transcript: untimed("dos tres") }]);
  assert.equal(mergedUntimed.text, "uno dos dos tres", "text-only pieces cannot even be de-duplicated at the overlap");
  assert.equal(transcriptTimingProblem(mergedUntimed)?.reason, "text_without_segments");
  // One untimed piece among timed ones is caught too: its words are kept nowhere in the timed result.
  const mixed = mergeChunkTranscripts([
    { startSeconds: 0, overlapSeconds: 0, transcript: piece([{ start: 0, end: 4, text: "uno" }]) },
    { startSeconds: 8, overlapSeconds: 0, transcript: { id: "m", status: "completed", text: "sin tiempos", utterances: [{ text: "sin tiempos" }] } }]);
  assert.deepEqual(transcriptTimingProblem(mixed), { reason: "invalid_segment_times", spokenSegments: 2, invalidSegments: 1 });
});

async function runOnce(answer: () => TranscriptJson, split = false) {
  const s = scratch();
  const config = configSchema.parse({ sttProvider: "deepgram", deepgramApiKey: KEY, outputDir: join(s.root, "output"),
    audioDir: join(s.root, "audio"), commentsEnabled: false, assemblyAiCreditsCheck: "none" });
  const ledger = new UsageLedger(config.outputDir, { policy: { enforcement: "enforce", maxItemMinutes: 0, maxRunMinutes: 0,
    maxSourceMinutes24h: 0, maxTotalMinutes30d: 0, maxTotalUsd30d: 0, ratesUsdPerHour: { assemblyai: 1, deepgram: 1, openai_whisper: 1 } } });
  const events: PipelineEvent[] = [];
  let calls = 0;
  const provider: TranscriptionProvider = { name: "deepgram",
    getCapabilities: () => ({ supportsDiarization: true, ...(split ? { maxAudioBytes: 4 } : {}) }),
    transcribe: async () => { calls += 1; return answer(); } };
  await runPipeline({ kind: "audio", audioId: "audio-1", audioPath: s.source, title: "Timing test" }, config, {
    runId: "run-timing-1", emitter: { emit: (event) => { events.push(event); } },
    deps: { createTranscriptionProvider: () => provider, getAudioDurationSeconds: async () => 120, usageLedger: ledger,
      splitAudioByLimit: async (path: string) => ({ cleanup: async () => undefined,
        chunks: [{ path, startSeconds: 0, overlapSeconds: 0 }, { path, startSeconds: 60, overlapSeconds: 0 }] }) } });
  const walk = (dir: string): string[] => !existsSync(dir) ? [] : readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]);
  const files = walk(config.outputDir);
  return { ...s, config, ledger, events, calls: () => calls, files,
    held: files.filter((file) => file.includes(`${UNTIMED_HOLD_DIR}/`)),
    delivered: files.filter((file) => !file.includes("/_") && /\.(json|txt|md|jsonl|csv)$/.test(file) && !file.endsWith("_errors.jsonl")),
    errors: events.flatMap((event) => event.type === "video:error" ? [event.error] : []),
    transcripts: () => new TranscriptStore(config.outputDir).listAll() };
}

test("pipeline: a timed answer is delivered with the provider's own times", async () => {
  const run = await runOnce(() => ({ id: "ok", status: "completed", text: "hola mundo", provider: "deepgram",
    utterances: [{ speaker: 0, start: 500, end: 1500, text: "hola" }, { speaker: 1, start: 1500, end: 2600, text: "mundo" }] }));
  try {
    assert.deepEqual(run.errors, []);
    assert.equal(run.held.length, 0);
    assert.equal((await run.transcripts()).length, 1);
    const json = run.delivered.find((file) => file.endsWith(".json") && !file.endsWith(".meta.json"))!;
    assert.deepEqual((JSON.parse(readFileSync(json, "utf8")) as TranscriptJson).utterances,
      [{ speaker: 0, start: 500, end: 1500, text: "hola" }, { speaker: 1, start: 1500, end: 2600, text: "mundo" }]);
  } finally { run.cleanup(); }
});

test("pipeline: an answer with missing or partial times is never delivered; it is kept privately, charged once and not sent again", async () => {
  const cases: Array<{ label: string; answer: TranscriptJson; reason: string }> = [
    { label: "text only", answer: { id: "paid-1", status: "completed", text: "texto pagado sin tiempos", provider: "deepgram" }, reason: "text_without_segments" },
    { label: "partial", answer: { id: "paid-2", status: "completed", text: "uno dos", provider: "deepgram",
      utterances: [{ start: 0, end: 900, text: "uno" }, { start: 900, text: "dos" }] }, reason: "invalid_segment_times" },
  ];
  for (const item of cases) {
    const run = await runOnce(() => item.answer);
    try {
      assert.equal(run.calls(), 1, `${item.label}: the provider is asked once and never again`);
      assert.equal(run.errors.length, 1);
      assert.match(run.errors[0]!, /^Transcript withheld: /);
      assert.match(run.errors[0]!, /It was not sent again to any key, account or service\.$/);
      assert.equal(run.errors[0]!.includes(KEY.slice(-4)), false);

      // Nothing reaches a consumer: no transcript files, no Transcript Store record.
      assert.deepEqual(run.delivered, [], `${item.label}: no transcript artifact is written`);
      assert.equal((await run.transcripts()).length, 0);
      assert.equal(run.events.some((event) => event.type === "video:done"), false);

      // The paid answer is whole, in the reserved private area, owner-only, and the error says where.
      assert.equal(run.held.length, 1);
      const relative = run.held[0]!.slice(run.config.outputDir.length + 1);
      assert.match(relative, /^_untimed\/run-timing-1\/audio-1-[0-9a-f]{12}\.json$/);
      assert.ok(run.errors[0]!.includes(`kept privately at ${relative} `));
      assert.equal(statSync(run.held[0]!).mode & 0o077, 0, "owner-only file");
      assert.equal(statSync(join(run.config.outputDir, UNTIMED_HOLD_DIR, "run-timing-1")).mode & 0o077, 0, "owner-only directory");
      const hold = JSON.parse(readFileSync(run.held[0]!, "utf8"));
      assert.equal(hold.schema, "media2text.untimed-hold.v1");
      assert.deepEqual(hold.transcript, item.answer, "the provider answer is kept exactly");
      assert.equal(hold.problem.reason, item.reason);
      assert.equal(hold.provider, "deepgram"); assert.equal(hold.model, "nova-3");
      assert.equal(hold.runId, "run-timing-1"); assert.equal(hold.itemId, "audio-1");
      assert.ok(String(hold.audioPath).startsWith(run.config.audioDir), "it names the audio the pipeline used");
      assert.equal(existsSync(hold.audioPath), true, "that audio is still there");
      assert.equal(readFileSync(run.held[0]!, "utf8").includes(KEY), false, "no credential is stored with it");
      assert.equal(existsSync(run.source), true, "the audio is not touched");

      // The work was accepted and answered, so it stays in the ledger as completed work: one reservation, not failed.
      const usage = await run.ledger.snapshot();
      assert.equal(usage.last30d.reservations, 1); assert.equal(usage.failedReservations, 0);
      assert.equal(usage.last30d.audioMinutes, 2);
    } finally { run.cleanup(); }
  }
});

test("pipeline: a split recording whose merged result has an untimed piece is withheld whole, after every piece was charged once", async () => {
  let piece = 0;
  const run = await runOnce(() => {
    piece += 1;
    return piece === 1
      ? { id: "p1", status: "completed", text: "uno", utterances: [{ start: 0, end: 800, text: "uno" }] }
      : { id: "p2", status: "completed", text: "dos sin tiempos" };
  }, true);
  try {
    assert.equal(run.calls(), 2);
    assert.match(run.errors[0] ?? "", /^Transcript withheld: /);
    assert.deepEqual(run.delivered, []);
    assert.equal(run.held.length, 1);
    const hold = JSON.parse(readFileSync(run.held[0]!, "utf8"));
    // The merge has nowhere to put a piece without segments, so the merged result alone would look timed and
    // complete. Each piece is judged on its own, and every piece's paid answer is kept with where it starts.
    assert.deepEqual(hold.transcript.utterances, [{ start: 0, end: 800, text: "uno" }]);
    assert.deepEqual(hold.problem, { reason: "text_without_segments", spokenSegments: 0, invalidSegments: 0 });
    assert.deepEqual(hold.pieces.map((entry: { startSeconds: number; transcript: TranscriptJson }) => [entry.startSeconds, entry.transcript.text]),
      [[0, "uno"], [60, "dos sin tiempos"]]);
    const usage = await run.ledger.snapshot();
    assert.equal(usage.last30d.reservations, 2); assert.equal(usage.failedReservations, 0);
  } finally { run.cleanup(); }
});

test("OpenAI size limit: exactly 25,000,000 bytes goes whole; one byte more, or the old binary 25 MiB, is split first", async () => {
  assert.equal(getOpenAiWhisperCapabilities().maxAudioBytes, 25_000_000);
  for (const [bytes, expectedSplits] of [[25_000_000, 0], [25_000_001, 1], [25 * 1024 * 1024, 1]] as const) {
    const s = scratch();
    try {
      truncateSync(s.source, bytes); // sparse: the size is what the pipeline reads
      const config = configSchema.parse({ sttProvider: "openai_whisper", openaiApiKey: KEY, outputDir: join(s.root, "output"),
        audioDir: join(s.root, "audio"), commentsEnabled: false, assemblyAiCreditsCheck: "none" });
      let splits = 0; let calls = 0;
      const provider: TranscriptionProvider = { name: "openai_whisper", getCapabilities: () => getOpenAiWhisperCapabilities(),
        transcribe: async () => { calls += 1; return { id: "x", status: "completed", text: "ok", utterances: [{ start: 0, end: 500, text: "ok" }] }; } };
      await runPipeline({ kind: "audio", audioId: "audio-1", audioPath: s.source, title: "Limit" }, config, {
        deps: { createTranscriptionProvider: () => provider, getAudioDurationSeconds: async () => 60,
          usageLedger: new UsageLedger(config.outputDir),
          splitAudioByLimit: async (path: string, limit: number) => { splits += 1; assert.equal(limit, 25_000_000);
            return { cleanup: async () => undefined, chunks: [{ path, startSeconds: 0, overlapSeconds: 0 }, { path, startSeconds: 30, overlapSeconds: 0 }] }; } } });
      assert.equal(splits, expectedSplits, `${bytes} bytes`);
      assert.equal(calls, expectedSplits === 0 ? 1 : 2, `${bytes} bytes`);
    } finally { s.cleanup(); }
  }
});

test("API: providers say which models have timestamps; settings, runs and intakes refuse an untimed model before any provider request", async () => {
  const s = scratch(); const previous = { ...process.env };
  Object.assign(process.env, { Y2T_INTAKE_API_KEY: "synthetic-intake-key-33333333333333333", Y2T_INTAKE_WORKER_ENABLED: "false" });
  const config = configSchema.parse({ sttProvider: "deepgram", deepgramApiKey: KEY, openaiApiKey: KEY,
    outputDir: join(s.root, "output"), audioDir: join(s.root, "audio") });
  const { server } = await startApiServer(config, { host: "127.0.0.1", port: 0, maxBufferedEventsPerRun: 10, persistRuns: false,
    deps: { planRun: async () => ({}) } as never });
  if (!server.listening) await new Promise<void>((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  const headers = { "x-api-key": process.env.Y2T_API_KEY!, "content-type": "application/json" };
  // Only loopback requests to this test server are allowed through; anything else would be a provider call.
  const realFetch = globalThis.fetch;
  const guarded = (async (input: unknown, init?: RequestInit) => {
    if (!String(input).startsWith(base)) throw new Error(`unexpected outbound request to ${String(input)}`);
    return realFetch(input as string, init);
  }) as typeof fetch;
  globalThis.fetch = guarded;
  try {
    const providers = await (await fetch(`${base}/providers`, { headers })).json() as { providers: Array<Record<string, unknown>> };
    assert.deepEqual(providers.providers.map((p) => [p.id, p.supportsTimestamps]), [["assemblyai", true], ["deepgram", true], ["openai_whisper", true]]);
    assert.deepEqual(providers.providers.find((p) => p.id === "openai_whisper")!.models, listOpenAiModelStates());

    const patch = (settings: object) => fetch(`${base}/settings`, { method: "PATCH", headers, body: JSON.stringify({ settings }) });
    const refused = await patch({ openaiWhisperModel: "gpt-transcribe", sttProvider: "openai_whisper" });
    assert.equal(refused.status, 400);
    const refusal = await refused.json() as { error: string; message: string };
    assert.equal(refusal.error, "stt_model_without_timestamps");
    assert.match(refusal.message, /returns no timestamps, and timestamps are required\. Nothing was sent\./);
    assert.equal((await (await patch({ openaiWhisperModel: "made-up" })).json() as { error: string }).error, "stt_model_unknown");
    const after = await (await fetch(`${base}/settings`, { headers })).json() as { settings: Record<string, unknown>; effective: Record<string, unknown> };
    assert.deepEqual(after.settings, {}, "nothing of the refused request was stored, not even its valid part");
    assert.equal(after.effective.openaiWhisperModel, "whisper-1"); assert.equal(after.effective.sttProvider, "deepgram");
    assert.equal((await patch({ openaiWhisperModel: "whisper-1" })).status, 200);
    assert.equal((await patch({ openaiWhisperModel: null })).status, 200, "clearing the setting returns to the default");

    // A run request cannot bring the model in either.
    const override = await fetch(`${base}/runs`, { method: "POST", headers,
      body: JSON.stringify({ url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", config: { openaiWhisperModel: "gpt-transcribe" } }) });
    assert.equal(override.status, 400);
    assert.match((await override.json() as { message: string }).message, /openaiWhisperModel must be a model with timestamps/);

    // A settings file edited by hand is the one way left to an untimed effective configuration: nothing is admitted.
    mkdirSync(config.outputDir, { recursive: true });
    writeFileSync(join(config.outputDir, "_settings.json"),
      JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), settings: { openaiWhisperModel: "gpt-transcribe" } }));
    const run = await fetch(`${base}/runs`, { method: "POST", headers, body: JSON.stringify({ url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }) });
    assert.equal(run.status, 409);
    assert.equal((await run.json() as { error: string }).error, "stt_model_without_timestamps");
    assert.deepEqual((await (await fetch(`${base}/runs`, { headers })).json() as { runs: unknown[] }).runs, [], "no run was accepted");
    const intake = { schemaVersion: "media2text.intake.v1", eventId: "timing-event", idempotencyKey: "timing-id",
      source: { authority: "plaud-mirror", itemId: "synthetic-timing-item", artifactRevision: `sha256:${"d".repeat(64)}` },
      artifact: { url: "https://source.example/synthetic.wav", contentType: "audio/wav", sha256: "d".repeat(64), bytes: 10 } };
    const admit = () => fetch(`${base}/v1/intakes`, { method: "POST", body: JSON.stringify(intake),
      headers: { "content-type": "application/json", "x-media2text-intake-key": process.env.Y2T_INTAKE_API_KEY! } });
    const denied = await admit();
    assert.equal(denied.status, 409, await denied.clone().text());
    assert.equal((await denied.json() as { error: string }).error, "stt_model_without_timestamps");
    // With the timed default back, the same intake is admitted: the refusal consumed nothing.
    rmSync(join(config.outputDir, "_settings.json"));
    assert.equal((await admit()).status, 202);
  } finally {
    globalThis.fetch = realFetch;
    await new Promise<void>((resolve) => server.close(() => resolve()));
    for (const key of Object.keys(process.env)) if (!(key in previous)) delete process.env[key];
    Object.assign(process.env, previous); s.cleanup();
  }
});
