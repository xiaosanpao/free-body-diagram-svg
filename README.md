# Free-Body Diagram (FBD) SVG Generator & Inclined-Plane Solver

Zero-dependency JavaScript library and CLI that solves inclined-plane Newtonian mechanics with tilted coordinate axes (`N = mg cos θ`, `F_gx = mg sin θ`, `f_k = μ_k N`) and renders clean, scaled **`<svg>` free-body diagrams** for physics notes, worksheets, and interactive STEM tutoring.

**Quick Check:** For a block sliding down an inclined plane of angle `θ` with kinetic friction `μ_k`, the normal force is **`N = mg cos θ`** (never `mg / cos θ`), and downward acceleration is **`a = g(sin θ − μ_k cos θ)`**. Pushing `θ → 90°` gives `N = 0` and `a = g` (free fall), catching inverted trigonometry errors instantly.

- **Interactive Draggable Whiteboard Version (Free, No Card):** [ahaboard.net/tools/free-body-diagram-maker](https://ahaboard.net/tools/free-body-diagram-maker)
- **Visual AI Whiteboard Tutors Compared (2026):** [ahaboard.net/blog/best-ai-whiteboard-tutors-2026](https://ahaboard.net/blog/best-ai-whiteboard-tutors-2026)
- **Preset Test Matrix JSON:** [`presets.json`](./presets.json)

---

## Inclined-Plane Force & Boundary-Check Reference Table (`m = 10 kg`, `μ_k = 0.20`, `g = 9.8 m/s²`)

| Ramp Angle `θ` | Weight `mg` (N) | Normal `N = mg cos θ` (N) | Parallel `mg sin θ` (N) | Friction `f_k` (N) | Net Accel `a` (m/s²) | Physical Boundary Check |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`0°`** | `98.00` | `98.00` | `0.00` | `0.00` | `0.00` | Flat surface — at rest, full weight supported by normal force |
| **`15°`** | `98.00` | `94.66` | `25.36` | `18.93` | `0.64` | Shallow ramp — just overcomes friction (`tan 15° = 0.268 > 0.20`) |
| **`30°`** | `98.00` | `84.87` | `49.00` | `16.97` | `3.20` | Classic AP Physics / engineering exam setup |
| **`45°`** | `98.00` | `69.30` | `69.30` | `13.86` | `5.54` | Equal `sin θ = cos θ`; friction drops as `N` decreases |
| **`60°`** | `98.00` | `49.00` | `84.87` | `9.80` | `7.51` | Steep ramp — `N` drops to half of weight |
| **`90°`** | `98.00` | **`0.00`** | `98.00` | **`0.00`** | **`9.80`** | Vertical drop — pure free fall (`N = 0`, `a = g`) |

---

## Quick Start (JavaScript / CLI)

```js
import { solveInclinedPlane, renderFreeBodyDiagramSvg } from "./index.mjs";

const solution = solveInclinedPlane({ massKg: 10, angleDeg: 30, muK: 0.2, g: 9.8 });
console.log(solution);
// => { weightN: 98, normalN: 84.87, parallelGravityN: 49, frictionN: 16.97, accelerationMs2: 3.2, slides: true }

const svg = renderFreeBodyDiagramSvg({ massKg: 10, angleDeg: 30, muK: 0.2, g: 9.8 });
```

CLI usage:

```bash
node cli.mjs --mass 10 --angle 30 --mu 0.2
node cli.mjs --mass 10 --angle 30 --mu 0.2 --format svg > incline-30.svg
```

Run tests:

```bash
npm test
```

## License

MIT
