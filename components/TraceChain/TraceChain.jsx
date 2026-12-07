// From Core-X TraceChain: the records from what started a run to what it produced, for example trigger,
// job, approval, review, worker, run, evidence. Every step is either a real linked record or an explicit
// gap; the chain never infers a link that the records do not carry.
const h = React.createElement;

export function TraceChain({ steps = [], label }) {
  const Badge = __ds_scope.Badge, Button = __ds_scope.Button, AriaButton = __ds_scope.AriaButton;
  return h("ol", { className: "cx-trace", "aria-label": label },
    steps.map((step) => {
      const open = step.openLabel || "Open";
      return h("li", { key: step.id, className: "cx-trace__step", "data-linked": step.ref ? "true" : "false" },
        h("span", { className: "cx-trace__label" }, step.label),
        step.ref
          ? h("span", { className: "cx-trace__ref", title: step.ref }, step.ref)
          : h("span", { className: "cx-trace__gap" }, step.missing || "not linked"),
        step.status ? h("span", { className: "cx-opslist__badge", "data-tone": step.status.tone || "neutral", title: step.status.title },
          h(Badge, { tone: step.status.tone, dotted: step.status.dotted, dot: true }, step.status.label)) : null,
        step.at ? h("span", { className: "cx-trace__at" }, step.at) : null,
        step.extra || null,
        step.ref && step.onOpen
          ? h(AriaButton, { attrs: { "aria-label": `${open} ${step.label} ${step.ref}` } },
              h(Button, { size: "sm", onClick: step.onOpen }, open))
          : null);
    }));
}
