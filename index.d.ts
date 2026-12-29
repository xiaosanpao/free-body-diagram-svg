export interface InclinedPlaneInput {
  massKg?: number;
  angleDeg?: number;
  muK?: number;
  g?: number;
}

export interface InclinedPlaneSolution {
  massKg: number;
  angleDeg: number;
  muK: number;
  g: number;
  weightN: number;
  normalN: number;
  parallelGravityN: number;
  frictionN: number;
  netDownRampN: number;
  accelerationMs2: number;
  slides: boolean;
}

export function solveInclinedPlane(params?: InclinedPlaneInput): InclinedPlaneSolution;
export function renderFreeBodyDiagramSvg(params?: InclinedPlaneInput): string;
