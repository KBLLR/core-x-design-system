// A dashed, tone-coded pill for a short status or label.
// Raw hue stays on the dot and border; small text uses a text-safe mix (>= 4.5:1 on light ground).
const h = React.createElement;
const TONES = new Set(["neutral", "up", "warn", "down", "info"]);

export function Badge({
  children,
  tone = "neutral",
  mono = true,
  dotted = false,
  solid = false,
  dot = false,
  title,
  className,
  id
}) {
  const safeTone = TONES.has(tone) ? tone : "neutral";
  return h("span", {
    id,
    title,
    className: ["cx-badge", className].filter(Boolean).join(" "),
    "data-tone": safeTone,
    "data-mono": mono ? "true" : "false",
    "data-dotted": dotted ? "true" : undefined,
    "data-solid": solid ? "true" : undefined
  },
    dot ? h("span", { className: "cx-badge__dot", "aria-hidden": "true" }) : null,
    children);
}
