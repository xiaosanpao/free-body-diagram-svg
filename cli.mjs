#!/usr/bin/env node
import { solveInclinedPlane, renderFreeBodyDiagramSvg } from "./index.mjs";

const args = process.argv.slice(2);
const map = {};
for (let i = 0; i < args.length; i += 2) {
  const k = args[i]?.replace(/^--/, "");
  const v = args[i + 1];
  if (k && v !== undefined) map[k] = v;
}

const params = {
  massKg: Number(map.mass ?? 10),
  angleDeg: Number(map.angle ?? 30),
  muK: Number(map.mu ?? 0.2),
  g: Number(map.g ?? 9.8)
};

if (map.format === "svg") {
  console.log(renderFreeBodyDiagramSvg(params));
} else {
  console.log(JSON.stringify(solveInclinedPlane(params), null, 2));
}
