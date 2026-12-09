// ─────────────── Badge ───────────────
export type BadgeTone = "neutral" | "up" | "warn" | "down" | "info";

export interface BadgeProps {
  children?: React.ReactNode;
  /** Colour-codes meaning. Never decorative. */
  tone?: BadgeTone;
  /** Mono (service IDs, values) vs Chakra Petch uppercase (labels). Default mono. */
  mono?: boolean;
  /** Dotted border — reserved for external / optional surfaces. */
  dotted?: boolean;
  /** Inverted fill. Use sparingly, for the single most important state on screen. */
  solid?: boolean;
  /** Leading 5px status dot inside the badge. */
  dot?: boolean;
  /** Tooltip text (e.g. source of the status). */
  title?: string;
  /** Additional CSS class names. */
  className?: string;
  /** Element id (e.g. for aria-describedby). */
  id?: string;
}

export declare function Badge(props: BadgeProps): JSX.Element;
