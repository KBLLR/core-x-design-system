The selected record in full: its title, status, provenance, sections of fields and the actions that apply to it.

**You provide:** `kind`, `title`, `sections` of `rows` (or children), and usually `status`, `provenance` and `actions`.

- A row whose value is `null`, `undefined`, empty, `NaN` or an empty array reads "unknown" in italics. It never reads 0, "-" or a guessed value. A boolean reads "true" or "false".
- Rows are mono by default for ids, paths, timestamps and measured values; set `mono: false` for prose.
- `provenance` adds a ProvenanceChip: fresh, stale with its age, partial, failed or missing.
- `actions` sits in a dashed footer. Every mutation in it is a ConfirmAction.
- The header takes focus (`tabindex="-1"`, `data-detail-focus`), so a host can move focus to a newly selected record.

- The Close button gets its accessible name after mount (see GUIDE.md, Operator patterns: client-only).

**Don't** fill a missing field with a plausible default, or put a one-step destructive button in the action bar.
