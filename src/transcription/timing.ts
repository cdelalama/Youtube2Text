import { DEFAULT_OPENAI_MODEL, openAiModelUnavailableReason, type OpenAiModelUnavailableReason } from "./openai/models.js";
import type { TranscriptJson } from "./types.js";

// Timestamps are a hard requirement (Carlos, 2026-12-04). Deepgram and
// AssemblyAI return timed utterances for every request this code base makes
// (`utterances=true`; `speaker_labels`). OpenAI depends on the model, so the
// configured model decides whether the provider may take ordinary work.

export type SttTimingProblem = {
  code: "stt_model_without_timestamps" | "stt_model_unknown";
  provider: "openai_whisper";
  reason: OpenAiModelUnavailableReason;
};

/** Thrown before any provider request; it is never a provider refusal. */
export class SttTimingError extends Error {
  name = "SttTimingError";
  readonly code: SttTimingProblem["code"];
  constructor(readonly problem: SttTimingProblem) {
    super(sttTimingProblemText(problem));
    this.code = problem.code;
  }
}

/** Fixed text: it never repeats the configured value. */
export function sttTimingProblemText(problem: SttTimingProblem): string {
  return problem.reason === "no_timestamps"
    ? "The configured OpenAI transcription model returns no timestamps, and timestamps are required. " +
        "Nothing was sent. Use whisper-1, Deepgram or AssemblyAI."
    : "The configured OpenAI transcription model is not one this version knows, so its timestamps cannot be " +
        "guaranteed. Nothing was sent. Use whisper-1, Deepgram or AssemblyAI.";
}

/**
 * The OpenAI model is judged whichever provider is active: an automatic account
 * change (D-029) may hand work to an OpenAI account at any moment, and it keeps
 * the model of the accepted configuration.
 */
export function sttTimingProblem(config: { openaiWhisperModel?: string }): SttTimingProblem | undefined {
  // An absent value is the schema default, as it always was. A present value,
  // even an empty one, is judged as written.
  const reason = openAiModelUnavailableReason(config.openaiWhisperModel ?? DEFAULT_OPENAI_MODEL);
  if (!reason) return undefined;
  return {
    code: reason === "no_timestamps" ? "stt_model_without_timestamps" : "stt_model_unknown",
    provider: "openai_whisper",
    reason,
  };
}

export function assertTimedSttConfig(config: { openaiWhisperModel?: string }): void {
  const problem = sttTimingProblem(config);
  if (problem) throw new SttTimingError(problem);
}

export type TranscriptTimingProblem = {
  /** No spoken segment at all although there is text, or segments whose times are not usable. */
  reason: "text_without_segments" | "invalid_segment_times";
  spokenSegments: number;
  invalidSegments: number;
};

function hasValidTimes(utterance: { start?: unknown; end?: unknown }): boolean {
  const { start, end } = utterance;
  return typeof start === "number" && Number.isFinite(start) && start >= 0
    && typeof end === "number" && Number.isFinite(end) && end >= start;
}

/**
 * Judges what a provider actually returned, after normalisation and after any
 * chunk merge. Every segment that carries words must have a finite,
 * non-negative start and an end that is not before it. Silence (no text and no
 * spoken segment) is allowed. Order between segments is not judged here.
 */
export function transcriptTimingProblem(transcript: TranscriptJson): TranscriptTimingProblem | undefined {
  const spoken = (transcript.utterances ?? []).filter((u) => (u.text ?? "").trim().length > 0);
  if (spoken.length === 0) {
    const text = typeof transcript.text === "string" ? transcript.text.trim() : "";
    return text.length > 0 ? { reason: "text_without_segments", spokenSegments: 0, invalidSegments: 0 } : undefined;
  }
  const invalid = spoken.filter((u) => !hasValidTimes(u)).length;
  return invalid > 0 ? { reason: "invalid_segment_times", spokenSegments: spoken.length, invalidSegments: invalid } : undefined;
}

/**
 * The provider accepted and answered the work, but its answer cannot be
 * delivered as a timed transcript. It is not a provider refusal: nothing is
 * sent again, to the same key or to any other key, account or service.
 */
export class TranscriptTimingError extends Error {
  name = "TranscriptTimingError";
  constructor(readonly problem: TranscriptTimingProblem, readonly heldAt: string | undefined) {
    super(
      (problem.reason === "text_without_segments"
        ? "Transcript withheld: the service answered with text but no timed segment, and timestamps are required. "
        : `Transcript withheld: ${problem.invalidSegments} of ${problem.spokenSegments} spoken segments have no usable ` +
          "start and end time, and timestamps are required. ") +
        (heldAt
          ? `The answer was kept privately at ${heldAt} and was not delivered. `
          : "The answer could not be kept privately and was not delivered. ") +
        "It was not sent again to any key, account or service."
    );
  }
}
