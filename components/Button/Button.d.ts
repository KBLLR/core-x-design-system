// ─────────────── Button ───────────────
export type ButtonVariant = "primary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  children?: React.ReactNode;
  /** primary = inverted dark fill (one per view). ghost = dashed utility. danger = destructive. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  /** In-flight action: sets aria-disabled and aria-busy, ignores activation, keeps focus, cursor progress, 0.75 opacity. */
  pending?: boolean;
  /** Label shown while pending (e.g. "Executing..."). Falls back to children when omitted. */
  pendingLabel?: React.ReactNode;
  /** Icon registry name (e.g. "send") or an inline SVG element rendered before the label. */
  icon?: string | React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  /** Stretch to the container width. */
  full?: boolean;
  /** Accessible name (aria-label). */
  ariaLabel?: string;
  /** Element id(s) describing the button (aria-describedby). */
  ariaDescribedBy?: string;
  /** Disclosure state (aria-expanded). */
  ariaExpanded?: boolean;
  /** Controlled element id(s) (aria-controls). */
  ariaControls?: string;
  /** Tooltip text. */
  title?: string;
  /** Additional CSS class names. */
  className?: string;
}

export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
