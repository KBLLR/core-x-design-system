// The system's action control: a flat rectangle, Chakra Petch uppercase, no radius, no shadow.
// Stylesheet-driven so hover, focus-visible and accessible text mixes work across all themes.
const h = React.createElement;
const VARIANTS = new Set(["primary", "ghost", "danger"]);
const SIZES = new Set(["sm", "md", "lg"]);

export const Button = React.forwardRef(function Button({
  children,
  variant = "ghost",
  size = "md",
  disabled = false,
  pending = false,
  pendingLabel,
  icon,
  onClick,
  type = "button",
  full = false,
  ariaLabel,
  ariaDescribedBy,
  ariaExpanded,
  ariaControls,
  title,
  className
}, ref) {
  const safeVariant = VARIANTS.has(variant) ? variant : "ghost";
  const safeSize = SIZES.has(size) ? size : "md";
  const iconSize = safeSize === "sm" ? 12 : safeSize === "lg" ? 16 : 14;
  const iconNode = typeof icon === "string"
    ? (__ds_scope.Icon ? h(__ds_scope.Icon, { name: icon, size: iconSize }) : null)
    : icon;

  const handleClick = (event) => {
    if (disabled || pending) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (onClick) onClick(event);
  };

  const label = pending && pendingLabel !== undefined ? pendingLabel : children;

  return h("button", {
    ref,
    type,
    className: ["cx-btn", className].filter(Boolean).join(" "),
    disabled,
    onClick: handleClick,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-expanded": ariaExpanded,
    "aria-controls": ariaControls,
    "aria-disabled": pending ? "true" : undefined,
    "aria-busy": pending ? "true" : undefined,
    title,
    "data-variant": safeVariant,
    "data-size": safeSize,
    "data-full": full ? "true" : undefined
  }, iconNode, label);
});
