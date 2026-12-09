// The states every data surface owes the operator. Copy must say what the
// system tried, not how it feels — and an error must name the fix.
const h = React.createElement;
const KIND_ICON = {
  empty: "layers",
  loading: "clock",
  error: "error",
  denied: "lock",
  offline: "plug",
  missing: "search"
};

export function EmptyState({
  kind = "empty",
  title,
  detail,
  hint,
  action,
  icon,
  compact = false,
  className
}) {
  const safeKind = KIND_ICON[kind] ? kind : "empty";
  const Icon = __ds_scope.Icon;
  return h("div", {
    role: safeKind === "error" ? "alert" : "status",
    className: ["cx-empty", className].filter(Boolean).join(" "),
    "data-kind": safeKind,
    "data-compact": compact ? "true" : undefined
  },
    h("span", { className: "cx-empty__icon", "aria-hidden": "true" },
      Icon ? h(Icon, { name: icon || KIND_ICON[safeKind], size: compact ? 20 : 28, stroke: 1.25 }) : null),
    h("span", { className: "cx-empty__title" }, title),
    detail ? h("p", { className: "cx-empty__detail" }, detail) : null,
    hint ? h("code", { className: "cx-empty__hint" }, hint) : null,
    action ? h("span", { className: "cx-empty__action" }, action) : null);
}
