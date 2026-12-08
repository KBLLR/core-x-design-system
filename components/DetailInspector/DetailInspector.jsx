// From Core-X DetailInspector: the one place a selected record's fields, provenance and actions are shown.
// A missing value renders as an italic "unknown", never as zero or an invented value.
const h = React.createElement;

// Missing reads "unknown": null, undefined, "", NaN and an empty array. A boolean is a real value and
// reads "true" or "false"; React would otherwise render it as an empty cell.
const isMissing = (v) => v === null || v === undefined || v === "" || (typeof v === "number" && Number.isNaN(v))
  || (Array.isArray(v) && v.length === 0);
const value = (row) => isMissing(row.value)
  ? h("span", { className: "cx-inspector__unknown" }, "unknown")
  : typeof row.value === "boolean" ? String(row.value) : row.value;

export function DetailInspector({ kind, title, status, badges, provenance, sections = [], actions, onClose, label }) {
  const Badge = __ds_scope.Badge, Button = __ds_scope.Button, ProvenanceChip = __ds_scope.ProvenanceChip;
  const AriaButton = __ds_scope.AriaButton;
  // data-tone lets bundle.css give the badge text a colour that keeps 4.5:1 on the light ground.
  const badge = (b, dot, key) => h("span", { key, className: "cx-opslist__badge", "data-tone": b.tone || "neutral", title: b.title },
    h(Badge, { tone: b.tone, dotted: b.dotted, dot }, b.label));
  return h("section", { className: "cx-inspector", "aria-label": label || `${kind || "record"} detail` },
    // Focus target when a selection moves the operator to this record.
    h("header", { className: "cx-inspector__header", tabIndex: -1, "data-detail-focus": "true" },
      kind ? h("span", { className: "cx-opslist__kind" }, kind) : null,
      h("span", { className: "cx-inspector__title" }, title),
      status ? badge(status, true) : null,
      (badges || []).map((b, i) => badge(b, false, `${b.label}:${b.tone}:${i}`)),
      provenance ? h("span", { className: "cx-inspector__provenance", "data-status": provenance.status || "fresh" },
        h(ProvenanceChip, { status: provenance.status, detail: provenance.detail, age: provenance.age })) : null,
      onClose ? h(AriaButton, { attrs: { "aria-label": "Close detail" } }, h(Button, { size: "sm", onClick: onClose }, "Close")) : null),
    sections.map((section) => h("section", { key: section.id, className: "cx-inspector__section", "aria-label": section.title },
      h("h4", { className: "cx-inspector__section-title" }, section.title),
      section.rows && section.rows.length
        ? h("dl", { className: "cx-inspector__kv" }, section.rows.map((row) =>
            h("div", { key: row.label, className: "cx-inspector__kv-row", "data-mono": row.mono === false ? "false" : "true" },
              h("dt", null, row.label), h("dd", null, value(row)))))
        : null,
      section.children)),
    actions ? h("footer", { className: "cx-inspector__actions" }, actions) : null);
}
