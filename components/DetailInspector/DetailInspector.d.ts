// ─────────────── DetailInspector ───────────────
export interface InspectorRow {
  label: string;
  /** `null`, `undefined`, "", `NaN` and an empty array render as an italic "unknown", never as an invented value. A boolean renders as "true" or "false". */
  value: React.ReactNode | null | undefined;
  /** Mono for ids, paths, timestamps and measured values. Default true. */
  mono?: boolean;
}
export interface InspectorSection {
  id: string;
  title: string;
  rows?: InspectorRow[];
  children?: React.ReactNode;
}
export interface DetailInspectorProps {
  /** Mono kind tag: "run", "approval", "house". */
  kind?: string;
  title: React.ReactNode;
  status?: OpsListStatus;
  badges?: OpsListStatus[];
  /** Where the record came from and how fresh it is. */
  provenance?: { status: ProvenanceStatus; detail?: string; age?: string };
  sections: InspectorSection[];
  /** The action bar: ConfirmAction for every mutation. */
  actions?: React.ReactNode;
  /** Shows a Close button in the header. */
  onClose?: () => void;
  /** Accessible name. Default "<kind> detail". */
  label?: string;
}
/** The header is a focus target (`tabindex="-1"`, `data-detail-focus`) for moving focus to a newly selected record. */
export declare function DetailInspector(props: DetailInspectorProps): JSX.Element;
