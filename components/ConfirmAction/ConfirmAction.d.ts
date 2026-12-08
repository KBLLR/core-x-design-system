// ─────────────── ConfirmAction ───────────────
export type Reversibility =
  /** "reversal: supported by the owning service" */
  | "reversible"
  /** "reversal: not supported" */
  | "irreversible"
  /** "reversal: unknown". The default: state only what the owning service guarantees. */
  | "unknown"
  /** "side effects: none, enforced by the owning service". Only when the service enforces it, such as a server-forced dry run. */
  | "no-side-effects";
export interface ConfirmActionProps {
  /** Trigger label, an operator imperative: "Run live", "Approve". */
  label: string;
  variant?: "primary" | "ghost" | "danger";
  /** Default "sm". */
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  /** One sentence: what will change. Shown before anything runs. */
  summary: string;
  /** Mono facts to check before confirming. Name the exact route first: "POST /v1/automations/jobs/daily-digest/run". */
  details?: string[];
  reversibility?: Reversibility;
  /** Default "Confirm & execute". */
  confirmLabel?: string;
  /** Default "Executing...". */
  pendingLabel?: string;
  /** When set, the trigger is disabled and the reason is shown beside it, in words. */
  unavailableReason?: string | null;
  /** Runs only after the second step. Return a short receipt line; throw to report the error. */
  onConfirm: () => Promise<string | void> | string | void;
}
/** Inline, not modal. Focus moves to Cancel when the strip opens; Escape cancels; focus returns to the trigger. */
export declare function ConfirmAction(props: ConfirmActionProps): JSX.Element;
