A dashed, tone-coded pill for a short status or label.

**You provide:** the text as children, and `tone` (`neutral` · `up` · `warn` · `down` · `info`).

- `tone` colour-codes meaning: green ready, amber pending or full, red error, blue offline or debug. Never decorative. Dots and borders keep the raw hue; small text mixes toward `fg1` for contrast on light grounds.
- `mono` is the default (service IDs, values); turn it off for Chakra Petch uppercase labels.
- `dotted` is reserved for external, optional or unattributed surfaces (a run with no owning job, a hosted link).
- `solid` inverts the fill. Use it for the single most important state on screen.
- `dot` adds a leading 5px status dot.
- Passes `id`, `title` and `className` through (for tooltips and `aria-describedby`) and sets `data-tone`.

**Don't** use a badge for an action (use Button), or carry a status by colour alone: the text names it.
