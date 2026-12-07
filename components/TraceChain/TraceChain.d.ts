// ─────────────── TraceChain ───────────────
export interface TraceStep {
  /** Stable key for the stage, for example "trigger", "job", "approval", "review", "worker", "run", "evidence". */
  id: string;
  /** Stage name shown to the operator. */
  label: string;
  /** Record id at this stage. `null` when nothing is linked: the step shows `missing`, never a guess. */
  ref: string | null;
  status?: OpsListStatus | null;
  /** Timestamp or age for this stage. */
  at?: string | null;
  /** Why the step has no record, in words. Default "not linked". For example "not checked: the run carries no worker id". */
  missing?: string;
  /** Opens the record in its own panel. Shown only for linked steps. */
  onOpen?: () => void;
  /** Default "Open". */
  openLabel?: string;
  extra?: React.ReactNode;
}
export interface TraceChainProps {
  steps: TraceStep[];
  /** Accessible name of the chain, e.g. "Trace for run_2026-12-07_0600". */
  label: string;
}
export declare function TraceChain(props: TraceChainProps): JSX.Element;
