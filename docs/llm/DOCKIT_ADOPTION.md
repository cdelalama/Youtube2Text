# DocKit adoption - 2026-09-23

Source: LLM-DocKit 4.16.3, patch candidate based on revision 361b393; final provenance is in the fleet report.

Adopted DocKit 4.16.3 delivery controls, visible skipped checks and exact Opus 5.5 high review policy. Existing deployment and acceptance gates remain unchanged.

This is a selective release rollout. Historical full-template identity is retained;
project hooks, versioning scripts, local validator regressions and excluded sections
are preserved. Copying delivery helpers does not integrate a mutation command.
Each project must bind its real probes and entrypoint and retain recovery evidence.

Delivered files:
- `scripts/dockit-validate-session.sh`
- `scripts/dockit-delivery-check.sh`
- `scripts/dockit-delivery-record.sh`
- `scripts/dockit-delivery-lib.sh`
- `scripts/dockit-delivery-state.awk`
- `scripts/test-delivery.sh`
- `docs/DELIVERY_CONTRACT.md`

Managed sections: independent-review-policy and delivery-evidence.

Validation and independent review are recorded in the source fleet report:
`LLM-DocKit/docs/FLEET_ROLLOUT_2026-09-23.md`.

The upstream regression suite runs in the DocKit source repository, where its
control-plane fixtures exist. Existing adopter regression files are preserved.


## 2026-10-01 - Selective operator-clarity policy

Adopted only the managed operator-clarity section from LLM-DocKit 4.18.2.
Existing hooks, template identity, source pins and project priorities remain.
This is reviewed manual section adoption in an existing checkout, not a full
template upgrade or a claim that historical publications were rewritten.


## 2026-12-04 - Full sync to LLM-DocKit 4.30.0

Requested by Carlos on 2026-12-04 ("lo primero que quiero es que te asegures de
que estamos en la ultima version de LLM DocKit y, si no, que la actualices").
Executor: Claude (claude-fable-5-2). Source 0.43.8, tooling/docs only. 0.43.8 was an
intermediate, uncommitted tooling snapshot of the working tree, not a published
release; the same tree then became the 0.44.0 candidate (D-030).

Upstream: 4.30.0 at 25b6282 (LLM-DocKit main, equal to origin/main when read).
Previous recorded identity: 4.12.3 at 7577a3a, last mode apply-selective
(2026-11-20). This is the first full apply since that identity, so the recorded
template version now advances to 4.30.0 by the supported route (a reviewed full
`--apply`), not by `--force` or a state rewrite.

Method: `scripts/dockit-sync.sh --dry-run --project`, inspection, then
`--apply --project`. No `--force`, no task branch, no worktree. Result:
14 updated, 16 new, 39 skipped, 0 conflicts, 0 errors; post-sync version
validation passed (13 targets). Rollback backup retained by the tool at
`.git/.dockit/backups/20261204_200835.qyifzN`.

Checked before applying: every file the sync replaced was a byte-exact copy of
an earlier template revision (or differed only in this project's
`doc-version` marker), so no local validator, hook or versioning variant was
overwritten. `.claude/settings.json` is ignored by Git here and was refreshed
in the local checkout only.

Preserved local rules: the `version-management` section stays excluded through
`.dockit-config.yml`; `history_format: no-dash`; the project's own unmarked
sections of `LLM_START_HERE.md`; `scripts/versionCheck.mjs` and the other npm
gates; the project-specific entries of `docs/version-sync-manifest.yml`.
No upstream ownership or identity was copied: README, PROJECT_CONTEXT,
ARCHITECTURE, HANDOFF, HISTORY, DECISIONS, REVIEWS, the idea index, the Dossier
declaration and `docs/operations/DOSSIER*.md` are skip-strategy files.

Managed sections now present: leave-no-residue, failure-learning and
workspace-ownership are new; commit-policy now carries the upstream
"publish work before declaring completion" text. The older unmarked "Commit
Message Policy" paragraph outside the markers is project text and was left as
it is; where both apply, the managed publication rule and an explicit operator
instruction for the task prevail.

Follow-up applied by hand because the template requires it: the idea index pins
the installed helper, so `docs/llm/IDEA_INDEX.json` `validator_sha256` was
repinned to the new `scripts/dockit-ideas.py`
(81030354b0dcc0c08b34979f52716ae577f8b1df8d283f558f0c27239c4b3a1b).

Not adopted: the pre-push gate (no `scripts/project-pre-push-gate.sh`, no
`docs/llm/PROJECT_PRE_PUSH_GATE_REQUIRED`, no installed hook) and the
failure-learning register (no case recorded). Both are separate owner
decisions. The validator's `workspace-leftovers` warning about four merged
worktree/branch candidates predates this sync and is left to their owner.
