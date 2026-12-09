// Says where a number came from and whether to trust it. Never silent, never a percentage.
// Raw hue stays on the dot and border; label and age use text-safe mixes on light and dark grounds.
const h = React.createElement;
const PROV = {
  fresh: "fresh",
  stale: "stale",
  failed: "failed",
  missing: "missing",
  partial: "partial"
};

export function ProvenanceChip({
  status = "fresh",
  detail,
  age,
  className
}) {
  const safeStatus = PROV[status] ? status : "missing";
  return h("span", {
    title: detail,
    className: ["cx-provenance", className].filter(Boolean).join(" "),
    "data-status": safeStatus
  },
    h("span", { className: "cx-provenance__dot", "aria-hidden": "true" }),
    PROV[safeStatus],
    age ? h("span", { className: "cx-provenance__age" }, age) : null);
}
