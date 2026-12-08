// ─────────────── OpsList ───────────────
export interface OpsListStatus {
  label: string;
  /** Colour-codes meaning; the label always names the state. */
  tone: BadgeTone;
  /** Dotted border: external, optional or unattributed (for example "unattributed", a hosted link). */
  dotted?: boolean;
  /** Tooltip with the source of the status. */
  title?: string;
}
export interface OpsListItem {
  id: string;
  /** Primary label, usually an id or a short title. Mono. */
  title: React.ReactNode;
  /** Mono kind tag before the title: "job", "run", "approval". */
  kind?: string;
  /** One line of prose under the title. */
  subtitle?: React.ReactNode;
  /** Shown with a leading status dot. */
  status?: OpsListStatus;
  /** Extra badges after the status: availability, approval, owner. */
  badges?: OpsListStatus[];
  /** Mono meta tokens, joined with " · ". Empty, null and false entries are dropped. */
  meta?: Array<string | null | undefined | false>;
  /** Accessible name, used only when `title` is not plain text. The status, badges, subtitle and meta then become the row's description. */
  ariaLabel?: string;
  /** `false` renders this row as static content even when the list has `onSelect`. */
  selectable?: boolean;
}
export interface OpsListProps {
  /** Accessible name of the list, e.g. "Automation jobs". */
  label: string;
  items: readonly OpsListItem[];
  /** The selected row gets `aria-current="true"` and a solid border. */
  selectedId?: string | null;
  /** Without it, every row is static content (no button). */
  onSelect?: (id: string) => void;
  /** Row actions, rendered outside the row button. Mutations go through ConfirmAction. */
  renderActions?: (item: OpsListItem) => React.ReactNode;
  /** Rendered instead of the list when `items` is empty: usually an EmptyState, and only after a read succeeded. */
  empty?: React.ReactNode;
  className?: string;
}
/** Keyboard: one row is tabbable; ArrowUp/ArrowDown move, Home/End jump, Enter or Space selects. */
export declare function OpsList(props: OpsListProps): JSX.Element | null;
