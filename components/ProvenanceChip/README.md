Says where a number came from: `fresh` · `stale` · `partial` · `failed` · `missing`.

**You provide:** `status`, and always `detail` (the tooltip: which job, which file, what went wrong).

- `fresh`: written by a run that succeeded, recently.
- `stale`: real data, older than the last relevant job. Pass `age` ("14m ago").
- `partial`: some inputs succeeded, some did not.
- `failed`: the producing job failed. Withhold the figures it would have set.
- `missing`: no artifact at all. Omit the block rather than render zeros.
- Dots and borders keep the raw status hue; label and age use text-safe mixes on light and dark grounds. Exposes `data-status` and passes `className`.

Every aggregate carries one. Never silent, never a percentage.
