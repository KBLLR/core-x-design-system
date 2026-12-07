A keyboard-reachable list of operator records: jobs, runs, approvals, assignments or destinations, one per row.

**You provide:** a `label` for the list, the `items`, and usually `selectedId`, `onSelect` and `renderActions`.

- Each row shows an optional mono `kind`, the `title`, a `status` badge with a dot, extra `badges`, a line of `subtitle` and mono `meta` joined with " · ".
- With `onSelect`, rows are buttons. The selected row has `aria-current="true"` and a solid border; only one row is in the Tab order. ArrowUp, ArrowDown, Home and End move between rows.
- Row actions render after the row button, never inside it, so Tab reaches them. Mutations go through ConfirmAction.
- Use a `dotted` badge for anything external or unattributed, such as a run with no owning job.
- `empty` replaces the list when there are no items. Pass an EmptyState, and only after a read succeeded: a failed read is `offline` or `error`, not `empty`.

**Don't** show a count or "no items" before the first successful read, carry a status by colour alone, or nest a button inside a row.
