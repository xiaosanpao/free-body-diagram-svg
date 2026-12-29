import assert from "node:assert/strict";
import { solveInclinedPlane, renderFreeBodyDiagramSvg } from "./index.mjs";

// Classic 30-deg ramp with mu_k = 0.20, m = 10 kg, g = 9.8
const s30 = solveInclinedPlane({ massKg: 10, angleDeg: 30, muK: 0.2, g: 9.8 });
assert.equal(s30.weightN, 98);
assert.equal(s30.normalN, 84.87);
assert.equal(s30.parallelGravityN, 49);
assert.equal(s30.frictionN, 16.97);
assert.equal(s30.accelerationMs2, 3.2);
assert.equal(s30.slides, true);

// Extreme boundary check: 0 deg flat surface -> N = mg, a = 0
const s0 = solveInclinedPlane({ massKg: 10, angleDeg: 0, muK: 0.2, g: 9.8 });
assert.equal(s0.normalN, 98);
assert.equal(s0.accelerationMs2, 0);
assert.equal(s0.slides, false);

// Extreme boundary check: 90 deg vertical free fall -> N = 0, a = g = 9.8
const s90 = solveInclinedPlane({ massKg: 10, angleDeg: 90, muK: 0.2, g: 9.8 });
assert.equal(s90.normalN, 0);
assert.equal(s90.frictionN, 0);
assert.equal(s90.accelerationMs2, 9.8);

const svg = renderFreeBodyDiagramSvg({ massKg: 10, angleDeg: 30, muK: 0.2, g: 9.8 });
assert.ok(svg.startsWith("<svg "));
assert.ok(svg.includes("N = mg cos θ = 84.87 N"));
assert.ok(svg.includes("</svg>"));

console.log("free-body-diagram-svg: ALL TESTS PASSED");
