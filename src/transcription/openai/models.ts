// What this code base knows about OpenAI's file-transcription models.
//
// Evidence read on 2026-12-04 (see docs/operations/STT_GPT_TRANSCRIBE_2026-12-04.md):
// - developers.openai.com/api/docs/guides/speech-to-text
// - developers.openai.com/api/reference/resources/audio/subresources/transcriptions/methods/create
// - developers.openai.com/api/docs/deprecations
//
// Timestamps are a hard requirement of this product (Carlos, 2026-12-04): a
// model that returns no native timestamps is never sent ordinary work, however
// good its text is. Nothing here invents, estimates or interpolates a time.

export type OpenAiCodec =
  /** `response_format=verbose_json`: text, `language`, `segments[]` with start/end. */
  | "verbose_json"
  /** Default JSON: `text` and `languages[]`; no segment, word or duration field. */
  | "json_languages";

export type OpenAiModelUnavailableReason = "no_timestamps" | "unknown_model";

export type OpenAiTranscriptionModel = {
  id: string;
  codec: OpenAiCodec;
  /** Native timestamp granularity this adapter obtains from the model. */
  timestamps: "segment" | "none";
  /** Announced shutdown date (ISO), when the provider published one. */
  retiresOn?: string;
};

const MODELS: readonly OpenAiTranscriptionModel[] = [
  { id: "whisper-1", codec: "verbose_json", timestamps: "segment", retiresOn: "2027-02-26" },
  { id: "gpt-transcribe", codec: "json_languages", timestamps: "none" },
];

export const DEFAULT_OPENAI_MODEL = "whisper-1";

export function findOpenAiModel(id: string | undefined): OpenAiTranscriptionModel | undefined {
  const wanted = (id ?? "").trim();
  return MODELS.find((model) => model.id === wanted);
}

/**
 * Why ordinary transcription may not use this model, or undefined when it may.
 * An identifier this code base does not know fails closed: its response shape,
 * and therefore its timestamps, cannot be vouched for.
 */
export function openAiModelUnavailableReason(id: string | undefined): OpenAiModelUnavailableReason | undefined {
  const model = findOpenAiModel(id);
  if (!model) return "unknown_model";
  return model.timestamps === "none" ? "no_timestamps" : undefined;
}

export type OpenAiModelState = {
  id: string;
  timestamps: "segment" | "none";
  /** True when ordinary transcription may use the model. */
  available: boolean;
  unavailableReason: OpenAiModelUnavailableReason | null;
  retiresOn: string | null;
};

/** Secret-free capability state for the providers route and the settings screen. */
export function listOpenAiModelStates(): OpenAiModelState[] {
  return MODELS.map((model) => {
    const reason = openAiModelUnavailableReason(model.id);
    return {
      id: model.id,
      timestamps: model.timestamps,
      available: reason === undefined,
      unavailableReason: reason ?? null,
      retiresOn: model.retiresOn ?? null,
    };
  });
}
