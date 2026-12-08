// From Core-X ConfirmAction: every mutation is two steps. The trigger opens an inline strip that
// states what will change, the exact route, and whether it can be undone; only Confirm runs it.
const h = React.createElement;

const REVERSIBILITY = {
  reversible: "reversal: supported by the owning service",
  irreversible: "reversal: not supported",
  unknown: "reversal: unknown",
  "no-side-effects": "side effects: none, enforced by the owning service"
};

// The bundled Button takes no ref or aria props; reach its <button> through a wrapper. Shared with
// DetailInspector and TraceChain through the bundle scope; not exported on the namespace. It sets the
// attributes after mount, so they are missing from server or static markup: the bundle is client-only.
// Delete it once Button forwards a ref and aria props (GUIDE.md, Operator patterns).
export function AriaButton({ attrs, buttonRef, children }) {
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    const btn = ref.current && ref.current.querySelector("button");
    if (buttonRef) buttonRef.current = btn;
    if (btn && attrs) for (const [k, v] of Object.entries(attrs)) v == null ? btn.removeAttribute(k) : btn.setAttribute(k, v);
    // A trigger that unmounts must not stay the focus target.
    return () => { if (buttonRef && buttonRef.current === btn) buttonRef.current = null; };
  });
  return h("span", { ref, className: "cx-btnwrap" }, children);
}

export function ConfirmAction({ label, variant = "ghost", size = "sm", icon, summary, details, reversibility = "unknown",
  confirmLabel = "Confirm & execute", pendingLabel = "Executing...", unavailableReason, onConfirm }) {
  const Button = __ds_scope.Button;
  const [phase, setPhase] = React.useState("idle");
  const [message, setMessage] = React.useState(null);
  const rootRef = React.useRef(null), triggerRef = React.useRef(null), cancelRef = React.useRef(null);
  const restoreFocus = React.useRef(false);
  const mounted = React.useRef(true);
  const reasonId = React.useId();

  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  React.useEffect(() => {
    if (phase === "confirming") {
      if (cancelRef.current) cancelRef.current.focus();
    } else if (phase !== "pending" && restoreFocus.current) {
      // The strip, and the control that held focus, just unmounted: give focus back to the trigger.
      restoreFocus.current = false;
      if (triggerRef.current) triggerRef.current.focus();
    }
  }, [phase]);

  // A control that becomes unavailable while its strip is open closes the strip, so it does not
  // come back open, with a live Confirm, when the reason clears. A pending run is left to settle.
  React.useEffect(() => {
    if (unavailableReason && phase === "confirming") { setPhase("idle"); setMessage(null); }
  }, [unavailableReason, phase]);

  // True when focus is inside this control, or already lost to the body.
  const focusIsHere = () => {
    const active = document.activeElement;
    return !active || active === document.body || Boolean(rootRef.current && rootRef.current.contains(active));
  };

  const cancel = () => {
    restoreFocus.current = focusIsHere();
    setPhase("idle");
    setMessage(null);
  };

  const confirm = async () => {
    if (phase === "pending") return;
    setPhase("pending");
    setMessage(null);
    try {
      const receipt = await onConfirm();
      if (!mounted.current) return;
      restoreFocus.current = focusIsHere();
      setPhase("done");
      setMessage(typeof receipt === "string" && receipt ? receipt : `${label}: accepted`);
    } catch (error) {
      if (!mounted.current) return;
      restoreFocus.current = focusIsHere();
      setPhase("failed");
      setMessage(error instanceof Error ? error.message : String(error));
    }
  };

  // The receipt sits in a live region that is always mounted, so screen readers announce text set
  // into it; a region inserted together with its text is often skipped. A failure is a separate alert.
  const settled = message && (phase === "done" || phase === "failed");
  const result = [
    h("span", { key: "status", className: "cx-confirm__result", "data-result": phase === "done" && settled ? "done" : undefined,
      role: "status" }, phase === "done" && settled ? message : ""),
    phase === "failed" && settled
      ? h("span", { key: "alert", className: "cx-confirm__result", "data-result": "failed", role: "alert" }, "failed · " + message)
      : null
  ];

  // An unavailable control is shown disabled with its reason in words: never hidden, never faked.
  if (unavailableReason) {
    return h("span", { ref: rootRef, className: "cx-confirm", "data-phase": "unavailable" },
      h(AriaButton, { attrs: { "aria-describedby": reasonId } },
        h(Button, { variant, size, icon, disabled: true }, label)),
      h("span", { id: reasonId, className: "cx-confirm__unavailable" }, "unavailable · " + unavailableReason),
      result);
  }

  const open = phase === "confirming" || phase === "pending";
  const pending = phase === "pending";
  return h("span", { ref: rootRef, className: "cx-confirm", "data-phase": phase },
    open ? null : h(AriaButton, { buttonRef: triggerRef },
      h(Button, { variant, size, icon, onClick: () => { setMessage(null); setPhase("confirming"); } }, label)),
    open ? h("div", { className: "cx-confirm__region", role: "group", "aria-label": "Confirm " + label,
        onKeyDown: (event) => { if (event.key === "Escape" && phase === "confirming") { event.stopPropagation(); cancel(); } } },
      h("p", { className: "cx-confirm__summary" }, summary),
      details && details.length ? h("ul", { className: "cx-confirm__details" }, details.map((line) => h("li", { key: line }, line))) : null,
      h("p", { className: "cx-confirm__reversal" }, REVERSIBILITY[reversibility] || REVERSIBILITY.unknown),
      h("span", { className: "cx-confirm__buttons" },
        // Pending keeps the button focusable: aria-disabled and a guarded click, not `disabled`.
        h(AriaButton, { attrs: { "aria-disabled": pending ? "true" : null, "aria-busy": pending ? "true" : null } },
          h(Button, { variant: variant === "danger" ? "danger" : "primary", size, onClick: confirm }, pending ? pendingLabel : confirmLabel)),
        h(AriaButton, { buttonRef: cancelRef },
          h(Button, { size, onClick: cancel, disabled: pending }, "Cancel")))) : null,
    result);
}
