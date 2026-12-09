The system's action control: a flat rectangle, Chakra Petch uppercase, no radius, no shadow.

**You provide:** the label as children, `variant` (`primary` · `ghost` · `danger`), `size` (`sm` · `md` · `lg`), and `onClick`.

- `primary` is the inverted fill (`fg1` fill, `bg` text, accent border on hover). One per view.
- `ghost` is the dashed utility button (text-safe muted mix, tightening to `fg1` with a solid border on hover).
- `danger` is for destructive actions only (red text mix, solid red border on hover).
- `icon` takes an Icon registry name (e.g. `"send"`) or an inline SVG element, rendered before the label.
- `pending` and `pendingLabel` mark in-flight work (`aria-disabled`, `aria-busy`, clicks ignored, focus kept, `cursor: progress`, 0.75 opacity) without disabling focus.
- Forwards `ref`, passes `ariaLabel`, `ariaDescribedBy`, `ariaExpanded`, `ariaControls`, `title` and `className`, and exposes `data-variant`, `data-size` and `data-full`.
- `full` stretches to the container width.
- Write labels as operator imperatives: "Confirm & execute", "Build plan". Pending labels end in three ASCII dots: "Planning...".

**Don't** add hover transforms: hover changes colour and border, never scale.
