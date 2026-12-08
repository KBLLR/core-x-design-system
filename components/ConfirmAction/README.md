A two-step control for every mutation: the action, then an inline strip that says what will change before anything runs.

**You provide:** `label`, a one-sentence `summary`, `details` that start with the exact route, `reversibility`, and `onConfirm`.

- The strip shows the summary, the details in mono (for example `POST /v1/automations/jobs/daily-digest/run`), and one reversibility line: "reversal: supported by the owning service", "reversal: not supported", "reversal: unknown" or "side effects: none, enforced by the owning service".
- Opening the strip moves focus to Cancel. Escape cancels. After Cancel, a receipt or an error, focus returns to the trigger.
- While `onConfirm` runs, the confirm button reads `pendingLabel` and stays focusable. The result line reads the receipt you return, or "failed · " and the error.
- `unavailableReason` disables the trigger and shows "unavailable · " and the reason beside it, in words. An open strip closes when the control becomes unavailable.
- The receipt is written into a `role="status"` region that is always mounted, so it is announced; a failure is a `role="alert"`.
- `aria-describedby`, `aria-disabled` and `aria-busy` are set on the rendered buttons after mount, so server or static markup does not carry them (see GUIDE.md, Operator patterns: client-only).
- Inline rather than modal, so the stage and the record stay visible.

**Don't** claim `reversible` or `no-side-effects` unless the owning service guarantees it, hide an unavailable action, or run anything on the first click.
