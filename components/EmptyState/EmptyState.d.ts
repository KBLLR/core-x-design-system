// ─────────────── EmptyState ───────────────
export type EmptyStateKind =
  /** Nothing here yet, and that is fine. */
  | "empty"
  /** Work in flight. Prefer a Skeleton when the shape is known. */
  | "loading"
  /** Something failed. MUST name the fix in `hint`. */
  | "error"
  /** Blocked on permission or policy. */
  | "denied"
  /** A service is unreachable. */
  | "offline"
  /** A query returned nothing. */
  | "missing";

export interface EmptyStateProps {
  kind?: EmptyStateKind;
  /** Chakra Petch uppercase headline. State what happened, terse. */
  title: string;
  /** One sentence of Inter prose. What the system tried. Never an apology. */
  detail?: string;
  /** The command or path that resolves it. Rendered as mono in a dashed box; wraps long commands. */
  hint?: string;
  /** A Button, usually. Optional — an empty state need not be actionable. */
  action?: React.ReactNode;
  /** Override the default icon for the kind. */
  icon?: string;
  /** For inline use inside a small panel. */
  compact?: boolean;
  /** Additional CSS class names. */
  className?: string;
}

export declare function EmptyState(props: EmptyStateProps): JSX.Element;
