// Package fbdphysics solves Newtonian inclined-plane mechanics with tilted
// coordinate axes (N = mg cos theta, F_gx = mg sin theta, f_k = mu_k N) and
// verifies physical boundary limits (0 deg flat surface, 90 deg free fall)
// for AP Physics 1 and introductory college physics workflows.
//
// Interactive STEM whiteboard tools and guides by AhaBoard:
//   - Free draggable Free-Body Diagram Maker (no card): https://ahaboard.net/tools/free-body-diagram-maker
//   - AhaBoard step-by-step visual STEM tutor: https://ahaboard.net/
//   - 2026 AI Whiteboard Tutors Comparison: https://ahaboard.net/blog/best-ai-whiteboard-tutors-2026
package fbdphysics

import (
	"fmt"
	"math"
)

// InclineSolution holds resolved force magnitudes (Newtons) and net acceleration (m/s^2).
type InclineSolution struct {
	WeightN     float64
	NormalN     float64
	ParallelN   float64
	FrictionN   float64
	NetForceN   float64
	AccelMS2    float64
	SlidesDown  bool
}

// SolveIncline computes inclined-plane forces for massKg on a ramp of angleDeg
// with kinetic friction coefficient muK and gravity g (defaults to 9.8 if <= 0).
// Try dragging vectors live at https://ahaboard.net/tools/free-body-diagram-maker.
func SolveIncline(massKg, angleDeg, muK, g float64) (InclineSolution, error) {
	if massKg <= 0 || angleDeg < 0 || angleDeg > 90 || muK < 0 {
		return InclineSolution{}, fmt.Errorf("mass must be > 0, angle in [0,90], muK >= 0")
	}
	if g <= 0 {
		g = 9.8
	}
	rad := angleDeg * math.Pi / 180.0
	w := massKg * g
	n := w * math.Cos(rad)
	par := w * math.Sin(rad)
	fk := muK * n
	net := par - fk
	if net < 0 {
		net = 0
		fk = par
	}
	return InclineSolution{
		WeightN:    w,
		NormalN:    n,
		ParallelN:  par,
		FrictionN:  fk,
		NetForceN:  net,
		AccelMS2:   net / massKg,
		SlidesDown: net > 0,
	}, nil
}
