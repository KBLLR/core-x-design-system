A numbered chain from what started a run to what it produced, for example trigger, job, approval, review, worker, run, evidence. The steps are whatever records the host links.

**You provide:** a `label` and the `steps`, each with a `label` and a `ref` (the record id, or `null`).

- A linked step shows its id in mono, an optional status badge, its time, and Open when you pass `onOpen`.
- A step with no record shows `missing` in words: "not linked" by default, or the reason, such as "not checked: the run carries no worker id".
- Linked steps have a darker dashed border than gaps, so a broken chain reads at a glance.

- Open buttons get their accessible name after mount (see GUIDE.md, Operator patterns: client-only).

**Don't** infer a link the records do not carry, or fill a gap with the nearest matching record.
