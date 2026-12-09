// ─────────────── ProvenanceChip ───────────────
export type ProvenanceStatus =
  /** Written by a run that succeeded, recently. Trust it. */
  | "fresh"
  /** Real data, but older than the last relevant job. Show with the age. */
  | "stale"
  /** The producing job failed. Withhold the figures it would have set. */
  | "failed"
  /** No artifact at all. Omit the block rather than render zeros. */
  | "missing"
  /** Some inputs succeeded, some did not. */
  | "partial";

export interface ProvenanceChipProps {
  status?: ProvenanceStatus;
  /** Tooltip: which job, which file, what went wrong. Always supply it. */
  detail?: string;
  /** Pre-formatted relative age. e.g. "14m ago". */
  age?: string;
  /** Additional CSS class names. */
  className?: string;
}

export declare function ProvenanceChip(props: ProvenanceChipProps): JSX.Element;
