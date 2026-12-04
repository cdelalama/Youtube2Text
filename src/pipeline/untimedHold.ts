import { promises as fs } from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import { join } from "node:path";
import type { SttProviderId } from "../config/schema.js";
import type { TranscriptTimingProblem } from "../transcription/timing.js";
import type { TranscriptJson } from "../transcription/types.js";

/**
 * Reserved directory under the output root. Names that start with "_" are
 * never listed or served by the library API (storage/fsAdapter.ts), and this
 * one is not part of the Transcript Store or of any consumer contract.
 */
export const UNTIMED_HOLD_DIR = "_untimed";

export type UntimedHold = {
  schema: "media2text.untimed-hold.v1";
  heldAt: string;
  runId: string;
  itemId: string;
  provider: SttProviderId;
  model: string | null;
  problem: TranscriptTimingProblem;
  /** Where the audio was when the answer was withheld. Its retention is unchanged. */
  audioPath: string;
  /** The normalised provider answer (for a split recording, the merged result). */
  transcript: TranscriptJson;
  /** For a split recording: every piece's own answer, with where it starts. */
  pieces?: Array<{ startSeconds: number; overlapSeconds: number; transcript: TranscriptJson }>;
};

/**
 * Keeps a paid provider answer that cannot be delivered because its times are
 * missing or unusable. Owner-only, written once, never overwritten. Returns
 * the path relative to the output root (safe to show: it holds no secret).
 */
export async function holdUntimedResult(input: {
  outputDir: string;
  runId: string;
  itemId: string;
  provider: SttProviderId;
  model: string | null;
  problem: TranscriptTimingProblem;
  audioPath: string;
  transcript: TranscriptJson;
  pieces?: UntimedHold["pieces"];
}): Promise<string> {
  const safe = (value: string) => value.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "item";
  const runDir = safe(input.runId);
  // The digest keeps two items apart whose identifiers differ only in characters replaced above.
  const digest = createHash("sha256").update(input.itemId).digest("hex").slice(0, 12);
  const relative = join(UNTIMED_HOLD_DIR, runDir, `${safe(input.itemId)}-${digest}.json`);
  const dir = join(input.outputDir, UNTIMED_HOLD_DIR, runDir);
  await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  const record: UntimedHold = {
    schema: "media2text.untimed-hold.v1",
    heldAt: new Date().toISOString(),
    runId: input.runId,
    itemId: input.itemId,
    provider: input.provider,
    model: input.model,
    problem: input.problem,
    audioPath: input.audioPath,
    transcript: input.transcript,
    ...(input.pieces ? { pieces: input.pieces } : {}),
  };
  const target = join(input.outputDir, relative);
  const tmp = `${target}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, `${JSON.stringify(record, null, 2)}\n`, { encoding: "utf8", mode: 0o600, flag: "wx" });
  try {
    // link() fails if the target exists, so an earlier hold is never replaced.
    await fs.link(tmp, target);
  } finally {
    await fs.rm(tmp, { force: true });
  }
  return relative;
}
