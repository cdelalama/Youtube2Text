import { promises as fs } from "node:fs";
import { basename } from "node:path";
import { TranscriptionProvider, type ProviderCapabilities } from "../provider.js";
import { TranscriptJson, TranscriptionOptions } from "../types.js";
import {
  fixedLabel,
  jsonField,
  logUnclassifiedRefusal,
  OPENAI_ERROR_LABELS,
  ProviderError,
  ProviderHttpError,
  ProviderRefusalError,
  type ProviderRefusalKind,
} from "../errors.js";
import { fetchWithTimeout, isAbortError } from "../../utils/fetch.js";
import { SttTimingError, sttTimingProblem } from "../timing.js";
import { findOpenAiModel, type OpenAiTranscriptionModel } from "./models.js";

// "Files can be up to 25 MB" (speech-to-text guide, read 2026-12-04): decimal
// megabytes. The binary reading (26,214,400 bytes) would let a file between the
// two through unsplit, to be refused by the service.
const DEFAULT_MAX_AUDIO_BYTES = 25_000_000;
const PROVIDER = "OpenAI Whisper";

export function getOpenAiWhisperCapabilities(
  maxAudioBytesOverride?: number
): ProviderCapabilities {
  return {
    maxAudioBytes: maxAudioBytesOverride ?? DEFAULT_MAX_AUDIO_BYTES,
    supportsDiarization: false,
  };
}

type OpenAiSegment = {
  start?: number;
  end?: number;
  text?: string;
};

type OpenAiWhisperResponse = {
  text?: string;
  language?: string;
  segments?: OpenAiSegment[];
  languages?: Array<{ code?: unknown }>;
};

// 429 codes the error-codes guide documents as billing, spend or quota refusals
// ("Retrying billing, spend, or quota errors won't restore API access").
const OPENAI_DOCUMENTED_QUOTA_CODES = new Set([
  "credit_balance_exhausted",
  "organization_spend_limit_exceeded",
  "project_spend_limit_exceeded",
  "organization_usage_limit_exceeded",
]);
const OPENAI_UNSUPPORTED_REGION = /country, region, or territory not supported/i;

/**
 * /v1/audio/transcriptions answers synchronously, so an HTTP error status means
 * the audio was not accepted as work. Only shapes documented in
 * developers.openai.com/api/docs/guides/error-codes are definitive: every 401
 * (invalid authentication), the 403 "Country, region, or territory not
 * supported", and a 429 whose body carries error.type "insufficient_quota" or a
 * documented quota error.code. Everything else is unclassified on purpose: a
 * 402 (OpenAI documents none), any other 403, a plain 429 rate limit, 5xx.
 */
export function classifyOpenAiRefusal(status: number, body: string): ProviderRefusalKind | undefined {
  if (status === 401) return "rejected";
  if (status === 403) return OPENAI_UNSUPPORTED_REGION.test(body) ? "rejected" : undefined;
  if (status !== 429) return undefined;
  try {
    const error = (JSON.parse(body) as { error?: { type?: unknown; code?: unknown } }).error;
    const type = typeof error?.type === "string" ? error.type : "";
    const code = typeof error?.code === "string" ? error.code : "";
    return type === "insufficient_quota" || OPENAI_DOCUMENTED_QUOTA_CODES.has(code) ? "exhausted" : undefined;
  } catch {
    return undefined;
  }
}

function normalizeOpenAiLanguage(code?: string): string | undefined {
  if (!code) return undefined;
  const trimmed = code.trim().toLowerCase();
  if (!trimmed) return undefined;
  const primary = trimmed.split(/[-_]/)[0];
  return primary || undefined;
}

function segmentsToUtterances(segments: OpenAiSegment[] | undefined) {
  if (!segments || segments.length === 0) return [];
  return segments.map((segment) => ({
    start: typeof segment.start === "number" ? Math.round(segment.start * 1000) : undefined,
    end: typeof segment.end === "number" ? Math.round(segment.end * 1000) : undefined,
    text: segment.text?.trim(),
  }));
}

/**
 * Form fields that depend on the model, in the order they are appended.
 *
 * `verbose_json` (whisper-1) is exactly what this adapter always sent.
 * `json_languages` (gpt-transcribe) follows the documented request: default
 * JSON, and `languages[]` instead of the singular `language`, never both. It is
 * a tested description of the contract only: `transcribe()` below refuses every
 * model without timestamps before it builds a request, so no ordinary or
 * automatic path can reach it. It was not exercised against the live service.
 */
export function openAiRequestFields(
  model: OpenAiTranscriptionModel,
  opts: Pick<TranscriptionOptions, "languageCode" | "languageDetection">
): Array<[string, string]> {
  const fields: Array<[string, string]> = [["model", model.id]];
  const useAutoLanguage = opts.languageDetection === true || !opts.languageCode;
  const language = useAutoLanguage ? undefined : normalizeOpenAiLanguage(opts.languageCode);
  if (model.codec === "verbose_json") {
    fields.push(["response_format", "verbose_json"]);
    if (language) fields.push(["language", language]);
    return fields;
  }
  fields.push(["response_format", "json"]);
  if (language) fields.push(["languages[]", language]);
  return fields;
}

/**
 * Normalises a successful answer. Times come only from the provider's own
 * segments; a model that sends none yields no utterance at all, never an
 * utterance with a made-up or zero time, and no speaker, confidence or
 * duration is invented for either codec.
 */
export function parseOpenAiResponse(
  model: OpenAiTranscriptionModel,
  data: OpenAiWhisperResponse,
  opts: Pick<TranscriptionOptions, "languageCode">
): {
  text: string | undefined;
  utterances: ReturnType<typeof segmentsToUtterances>;
  languageCode: string | undefined;
  /** Every language the model reported, in its order. Empty when it reported none. */
  detectedLanguages: string[];
} {
  if (model.codec === "verbose_json") {
    const utterances = segmentsToUtterances(data.segments);
    const text = data.text?.trim() || utterances.map((u) => u.text ?? "").join(" ").trim();
    return {
      text: text.length > 0 ? text : undefined,
      utterances,
      // Unchanged behaviour of this codec: the operator's language stands in
      // when the service names none.
      languageCode: data.language ?? normalizeOpenAiLanguage(opts.languageCode),
      detectedLanguages: typeof data.language === "string" && data.language ? [data.language] : [],
    };
  }
  const text = typeof data.text === "string" ? data.text.trim() : "";
  const detectedLanguages = (Array.isArray(data.languages) ? data.languages : [])
    .map((entry) => (typeof entry?.code === "string" ? entry.code.trim() : ""))
    .filter((code) => code.length > 0);
  return {
    text: text.length > 0 ? text : undefined,
    utterances: [],
    // `languages: []` means the model made no reliable prediction. A hint the
    // operator sent is not a detection, so it is never reported as one.
    languageCode: detectedLanguages[0],
    detectedLanguages,
  };
}

export class OpenAiWhisperProvider implements TranscriptionProvider {
  name: "openai_whisper" = "openai_whisper";
  private maxAudioBytesOverride?: number;
  private timeoutMs?: number;

  constructor(
    private apiKey: string,
    private model: string,
    maxAudioBytesOverride?: number,
    timeoutMs?: number
  ) {
    this.maxAudioBytesOverride = maxAudioBytesOverride;
    this.timeoutMs = timeoutMs;
  }

  getCapabilities(): ProviderCapabilities {
    return getOpenAiWhisperCapabilities(this.maxAudioBytesOverride);
  }

  async transcribe(audioPath: string, opts: TranscriptionOptions): Promise<TranscriptJson> {
    // Timestamps are required: a model without them, or one this code base does
    // not know, is refused here, before the audio is read or anything is sent.
    // This is a local configuration error, never a provider refusal, so it can
    // not start an automatic change of key or account.
    const model = findOpenAiModel(this.model);
    const problem = sttTimingProblem({ openaiWhisperModel: this.model });
    if (!model || problem) {
      throw new SttTimingError(problem ?? { code: "stt_model_unknown", provider: "openai_whisper", reason: "unknown_model" });
    }

    const timeoutMs = opts.providerTimeoutMs ?? this.timeoutMs;
    const buffer = await fs.readFile(audioPath);
    const fileName = basename(audioPath);
    const file = new File([buffer], fileName);
    const form = new FormData();
    form.append("file", file);
    for (const [name, value] of openAiRequestFields(model, opts)) form.append(name, value);

    // Checked outside the request block so that a local cancellation or a
    // revoked key is never reported as a provider failure.
    if (opts.abortSignal?.aborted) throw new Error("Transcription cancelled locally");
    opts.beforeRequest?.();
    let res: Response;
    try {
      res = await fetchWithTimeout("https://api.openai.com/v1/audio/transcriptions", {
        method: "POST",
        signal: opts.abortSignal,
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: form,
      }, timeoutMs);
    } catch (error) {
      if (opts.abortSignal?.aborted) throw new Error("Transcription cancelled locally");
      throw new ProviderError({ provider: PROVIDER, category: isAbortError(error) ? "timeout" : "network" });
    }

    if (!res.ok) {
      // The body is read only to classify and to recognise its code; nothing the provider wrote is kept.
      const text = await res.text().catch(() => "");
      const label = fixedLabel(OPENAI_ERROR_LABELS, jsonField(text, ["error", "code"]), jsonField(text, ["error", "type"]));
      const kind = classifyOpenAiRefusal(res.status, text);
      if (kind) {
        throw new ProviderRefusalError({ provider: "openai_whisper", kind, status: res.status }, PROVIDER, label);
      }
      if (res.status === 402 || res.status === 403) logUnclassifiedRefusal("OpenAI", res.status);
      throw new ProviderHttpError(PROVIDER, res.status, { label });
    }

    let data: OpenAiWhisperResponse;
    try {
      data = (await res.json()) as OpenAiWhisperResponse;
    } catch {
      // The request was accepted; an unreadable answer is never a refusal.
      throw new ProviderError({ provider: PROVIDER, category: "invalid-response", status: res.status });
    }
    const parsed = parseOpenAiResponse(model, data, opts);

    return {
      id: `openai-${Date.now()}`,
      provider_transcript_id: null,
      status: "completed",
      text: parsed.text,
      utterances: parsed.utterances,
      language_code: parsed.languageCode,
      provider: "openai_whisper",
    };
  }
}
