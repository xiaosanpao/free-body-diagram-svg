import { readFileSync } from "node:fs";

export const PRESETS = JSON.parse(
  readFileSync(new URL("./presets.json", import.meta.url), "utf8")
).presets;

/**
 * Solve Newtonian mechanics equilibrium and acceleration for a block on an inclined plane.
 * Uses tilted axes aligned with the ramp:
 * - Normal force: N = m * g * cos(theta)
 * - Parallel gravity component: F_gx = m * g * sin(theta)
 * - Kinetic friction (opposing downward slide): f_k = muK * N
 * - Net acceleration down the ramp: a = max(0, (F_gx - f_k) / m)
 *
 * @param {object} params
 * @param {number} [params.massKg=10]
 * @param {number} [params.angleDeg=30]
 * @param {number} [params.muK=0.2]
 * @param {number} [params.g=9.8]
 */
export function solveInclinedPlane({ massKg = 10, angleDeg = 30, muK = 0.2, g = 9.8 } = {}) {
  if (!(massKg > 0)) throw new RangeError("massKg must be positive.");
  if (angleDeg < 0 || angleDeg > 90) throw new RangeError("angleDeg must be between 0 and 90.");
  if (muK < 0) throw new RangeError("muK must be non-negative.");

  const rad = (angleDeg * Math.PI) / 180;
  const weightN = massKg * g;
  const normalN = angleDeg === 90 ? 0 : weightN * Math.cos(rad);
  const parallelGravityN = angleDeg === 0 ? 0 : weightN * Math.sin(rad);
  const maxKineticFrictionN = muK * normalN;
  const netDownRampN = Math.max(0, parallelGravityN - maxKineticFrictionN);
  const accelerationMs2 = netDownRampN / massKg;

  const r2 = (v) => Number(v.toFixed(2));
  return {
    massKg,
    angleDeg,
    muK,
    g,
    weightN: r2(weightN),
    normalN: r2(normalN),
    parallelGravityN: r2(parallelGravityN),
    frictionN: r2(Math.min(parallelGravityN, maxKineticFrictionN)),
    netDownRampN: r2(netDownRampN),
    accelerationMs2: r2(accelerationMs2),
    slides: parallelGravityN > maxKineticFrictionN
  };
}

/**
 * Render a clean, standalone SVG free-body diagram for a block on an inclined plane
 * with tilted coordinate axes and scaled force vectors (mg, N, fk, mg sin θ).
 */
export function renderFreeBodyDiagramSvg(params = {}) {
  const sol = solveInclinedPlane(params);
  const w = 520;
  const h = 340;
  const cx = 260;
  const cy = 185;
  const rad = (sol.angleDeg * Math.PI) / 180;
  const scale = sol.weightN > 0 ? 95 / sol.weightN : 1;

  const rampHalf = 175;
  const x1 = cx - rampHalf * Math.cos(rad);
  const y1 = cy - rampHalf * Math.sin(rad);
  const x2 = cx + rampHalf * Math.cos(rad);
  const y2 = cy + rampHalf * Math.sin(rad);

  // Force endpoints in SVG coordinates (y increases downward)
  const mgEnd = { x: cx, y: cy + sol.weightN * scale };
  const nLen = sol.normalN * scale;
  const nEnd = { x: cx + nLen * Math.sin(rad), y: cy - nLen * Math.cos(rad) };
  const fkLen = sol.frictionN * scale;
  const fkEnd = { x: cx - fkLen * Math.cos(rad), y: cy - fkLen * Math.sin(rad) };
  const gxLen = sol.parallelGravityN * scale;
  const gxEnd = { x: cx + gxLen * Math.cos(rad), y: cy + gxLen * Math.sin(rad) };

  const f = (n) => Number(n.toFixed(1));
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Free-body diagram for ${sol.massKg} kg block on ${sol.angleDeg} degree incline">`,
    `  <defs>`,
    `    <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>`,
    `    <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>`,
    `    <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/></marker>`,
    `    <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>`,
    `  </defs>`,
    `  <rect width="${w}" height="${h}" fill="#ffffff"/>`,
    `  <text x="16" y="26" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#0f172a">Inclined Plane FBD: m=${sol.massKg} kg, θ=${sol.angleDeg}°, μk=${sol.muK} → a=${sol.accelerationMs2} m/s²</text>`,
    `  <line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>`,
    `  <g transform="translate(${cx},${cy}) rotate(${sol.angleDeg})">`,
    `    <rect x="-22" y="-34" width="44" height="34" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>`,
    `  </g>`,
    `  <circle cx="${cx}" cy="${cy}" r="3.5" fill="#0f172a"/>`,
    `  <line x1="${cx}" y1="${cy}" x2="${f(mgEnd.x)}" y2="${f(mgEnd.y)}" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrow-red)"/>`,
    `  <text x="${f(mgEnd.x + 8)}" y="${f(mgEnd.y - 4)}" font-family="system-ui,sans-serif" font-size="12" fill="#dc2626">mg = ${sol.weightN} N</text>`,
    sol.normalN > 0 ? `  <line x1="${cx}" y1="${cy}" x2="${f(nEnd.x)}" y2="${f(nEnd.y)}" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-blue)"/>` : "",
    sol.normalN > 0 ? `  <text x="${f(nEnd.x + 8)}" y="${f(nEnd.y + 4)}" font-family="system-ui,sans-serif" font-size="12" fill="#2563eb">N = mg cos θ = ${sol.normalN} N</text>` : "",
    sol.frictionN > 0 ? `  <line x1="${cx}" y1="${cy}" x2="${f(fkEnd.x)}" y2="${f(fkEnd.y)}" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrow-amber)"/>` : "",
    sol.frictionN > 0 ? `  <text x="${f(fkEnd.x - 108)}" y="${f(fkEnd.y - 8)}" font-family="system-ui,sans-serif" font-size="12" fill="#d97706">fk = ${sol.frictionN} N</text>` : "",
    sol.parallelGravityN > 0 ? `  <line x1="${cx}" y1="${cy}" x2="${f(gxEnd.x)}" y2="${f(gxEnd.y)}" stroke="#059669" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arrow-emerald)"/>` : "",
    sol.parallelGravityN > 0 ? `  <text x="${f(gxEnd.x + 6)}" y="${f(gxEnd.y + 14)}" font-family="system-ui,sans-serif" font-size="11" fill="#059669">mg sin θ = ${sol.parallelGravityN} N</text>` : "",
    `</svg>`
  ].filter(Boolean).join("\n");
}
