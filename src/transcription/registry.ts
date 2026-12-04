import type { SttProviderId } from "../config/schema.js";
import type { ProviderCapabilities } from "./provider.js";
import { getAssemblyAiCapabilities } from "./assemblyai/index.js";
import { getDeepgramCapabilities } from "./deepgram/index.js";
import { getOpenAiWhisperCapabilities } from "./openai/index.js";
import { listOpenAiModelStates, type OpenAiModelState } from "./openai/models.js";

export type ProviderCapability = ProviderCapabilities & {
  id: SttProviderId;
  /** Every request this code base makes to the provider returns timed utterances. */
  supportsTimestamps: boolean;
  /** Per-model state, for a provider whose timestamps depend on the model. */
  models?: OpenAiModelState[];
};

export function listProviderCapabilities(): ProviderCapability[] {
  return [
    { id: "assemblyai", ...getAssemblyAiCapabilities(), supportsTimestamps: true },
    { id: "deepgram", ...getDeepgramCapabilities(), supportsTimestamps: true },
    // True for the models ordinary work may use; `models` says which those are.
    { id: "openai_whisper", ...getOpenAiWhisperCapabilities(), supportsTimestamps: true, models: listOpenAiModelStates() },
  ];
}
