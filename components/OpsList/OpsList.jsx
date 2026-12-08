// From Core-X OpsList: one row per job, run, approval, assignment or destination.
// Rows are buttons with aria-current on the selected one; row actions sit outside the row button.
const h = React.createElement;

const isText = (node) => typeof node === "string" || typeof node === "number";

export function OpsList({ label, items = [], selectedId, onSelect, renderActions, empty, className }) {
  const Badge = __ds_scope.Badge;
  const listRef = React.useRef(null);
  const baseId = React.useId();

  // ArrowUp/ArrowDown move between rows, Home/End jump. Tab leaves the rows and reaches the actions.
  const onKeyDown = React.useCallback((event) => {
    const rows = Array.from(listRef.current ? listRef.current.querySelectorAll("button[data-ops-row-select]") : []);
    if (!rows.length) return;
    const at = rows.indexOf(event.currentTarget);
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: rows.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    rows[Math.max(0, Math.min(rows.length - 1, next))].focus();
  }, []);

  if (!items.length) return empty || null;

  const selectable = (item) => Boolean(onSelect) && item.selectable !== false;
  const selectedIndex = items.findIndex((item) => item.id === selectedId && selectable(item));
  const tabbable = selectedIndex >= 0 ? selectedIndex : items.findIndex(selectable);

  // A badge wrapped so it can carry an id (for aria-describedby), a title, and data-tone for the
  // text-safe colour in bundle.css.
  const badge = (b, id, dot, key) => h("span", { key, id, className: "cx-opslist__badge", "data-tone": b.tone || "neutral", title: b.title },
    h(Badge, { tone: b.tone, dotted: b.dotted, dot }, b.label));

  return h("ul", { ref: listRef, className: ["cx-opslist", className].filter(Boolean).join(" "), "aria-label": label },
    items.map((item, index) => {
      const selected = item.id === selectedId;
      const canSelect = selectable(item);
      const meta = (item.meta || []).filter((t) => typeof t === "string" && t.length > 0);
      const actions = renderActions ? renderActions(item) : null;
      // Readable text names the row. A supplied ariaLabel only stands in for a non-text title,
      // and then the status, badges, subtitle and meta become the description, so no fact is lost.
      const useLabel = Boolean(item.ariaLabel) && !isText(item.title);
      const rowId = `${baseId}-${index}`;
      const badgeIds = (item.badges || []).map((_, i) => `${rowId}-badge-${i}`);
      const describedBy = useLabel ? [item.status ? `${rowId}-status` : null, ...badgeIds,
        item.subtitle ? `${rowId}-subtitle` : null, meta.length ? `${rowId}-meta` : null].filter(Boolean).join(" ") || undefined : undefined;
      const content = [
        h("span", { key: "head", className: "cx-opslist__head" },
          item.kind ? h("span", { className: "cx-opslist__kind" }, item.kind) : null,
          h("span", { className: "cx-opslist__title" }, item.title),
          item.status ? badge(item.status, `${rowId}-status`, true) : null,
          (item.badges || []).map((b, i) => badge(b, badgeIds[i], false, `${b.label}:${b.tone}:${i}`))),
        item.subtitle ? h("span", { key: "sub", id: `${rowId}-subtitle`, className: "cx-opslist__subtitle" }, item.subtitle) : null,
        meta.length ? h("span", { key: "meta", id: `${rowId}-meta`, className: "cx-opslist__meta" }, meta.join(" · ")) : null
      ];
      return h("li", { key: item.id, className: "cx-opslist__row", "data-selected": selected ? "true" : undefined,
        "data-static": canSelect ? undefined : "true", "data-ops-id": item.id },
        canSelect
          ? h("button", { type: "button", className: "cx-opslist__select", "data-ops-row-select": "",
              "aria-current": selected ? "true" : undefined, "aria-label": useLabel ? item.ariaLabel : undefined,
              "aria-describedby": describedBy, tabIndex: index === tabbable ? 0 : -1,
              onClick: () => onSelect(item.id), onKeyDown }, content)
          : h("div", { className: "cx-opslist__select", "data-static": "true", "aria-current": selected ? "true" : undefined }, content),
        actions ? h("div", { className: "cx-opslist__actions" }, actions) : null);
    }));
}
