export const DT = 0.01;
export const T = Array.from({ length: 101 }, (_, i) => +(i * DT).toFixed(2));

export const STRAIGHT_LINES = [
  [2.5, 6.7],
  [2.4, 5.5],
  [2.55, 4.5],
  [3.7, 4.3]
];

export const EXTRA_LINES = [
  [2.4, 5.5],
  [3.25, 5.67]
];

export const BASE_CURVES = [
  [[2.5, 10.5], [3.5, 8.00], [2.5, 6.70]],
  [[3.7, 4.30], [4.4, 4.67], [4.2, 5.10]],
  [[4.2, 5.10], [4.2, 5.67], [3.25, 5.67]],
  [[3.25, 5.67], [4.6, 7.00], [4.51, 9.50]],
  [[4.51, 9.50], [4.0, 11.0], [2.5, 10.5]]
];

export const CURVE_TYPES = ["Bezier", "NB1"];
export const DEGREES = [2, 3, 4, 5];
export const JOIN_PAIRS = [[2, 3], [3, 4], [4, 5], [5, 1]];

export const COLORS = {
  // MATLAB Figure 17/18 palette, retained so the browser plot can be
  // compared directly with the latest FYP MATLAB output.
  Bezier: { 2: "#000000", 3: "#008c00", 4: "#0033ff", 5: "#cc00cc" },
  NB1:    { 2: "#ff0000", 3: "#00bfbf", 4: "#d9bf00", 5: "#ff8000" },
  straight: "#111827",
  control:  "#111827",
  grid:     "#dbe4ee",
  muted:    "#64748b"
};

// Selected-profile colours used by GUI.m. The combined/validation views keep
// COLORS above so their legends still match the latest MATLAB result figures.
export const PROFILE_COLORS = {
  Bezier: { 2: "#007333", 3: "#0052d1", 4: "#d95c00", 5: "#991a8c" },
  NB1:    { 2: "#cc0d0d", 3: "#008c99", 4: "#9e8500", 5: "#e65900" }
};

// Main GUI axis limits copied from GUI.m.
export const VIEW_BOX = { xMin: 1.5, xMax: 5.5, yMin: 3.5, yMax: 12.0 };
export const VALIDATION_BOX = { xMin: 1.8, xMax: 5.0, yMin: 3.8, yMax: 11.5 };

export const FORMULA = {
  Bezier: {
    2: "P(t) = (1−t)²P₀ + 2t(1−t)P₁ + t²P₂",
    3: "P(t) = (1−t)³P₀ + 3t(1−t)²P₁ + 3t²(1−t)P₂ + t³P₃",
    4: "P(t) = (1−t)⁴P₀ + 4t(1−t)³P₁ + 6t²(1−t)²P₂ + 4t³(1−t)P₃ + t⁴P₄",
    5: "P(t) = Σ C(5,i) tⁱ(1−t)⁵⁻ⁱ Pᵢ"
  },
  NB1: {
    2: "N(t) = [N₀P₀ + N₁P₁ + N₂P₂] / ΣNᵢ",
    3: "N(t) = [N₀P₀ + N₁P₁ + N₂P₂ + N₃P₃] / ΣNᵢ",
    4: "N(t) = [N₀P₀ + N₁P₁ + N₂P₂ + N₃P₃ + N₄P₄] / ΣNᵢ",
    5: "N(t) = [N₀P₀ + … + N₅P₅] / ΣNᵢ"
  }
};

export const INFO = {
  Bezier: {
    2: { title: "Quadratic Bézier", body: "3 control points. The simplest smooth curve — great for a gentle seat edge or basic ergonomic transition." },
    3: { title: "Cubic Bézier", body: "4 control points. Strong lumbar and thoracic control without extra complexity." },
    4: { title: "Quartic Bézier", body: "5 control points. Extra flexibility for seamless seat-to-back transitions." },
    5: { title: "Quintic Bézier", body: "6 control points. Maximum flexibility for compound ergonomic curvature." }
  },
  NB1: {
    2: { title: "NB1 Degree 2", body: "3 points, NB1 basis. Similar quadratic profile to Bézier with different local shape behaviour." },
    3: { title: "NB1 Degree 3", body: "4 points. Cubic flexibility with the NB1 polynomial structure for direct comparison." },
    4: { title: "NB1 Degree 4", body: "5 points. Broader local influence — easier to observe how each point pulls the curve." },
    5: { title: "NB1 Degree 5", body: "6 points. Highest NB1 option. Compare directly against quintic Bézier." }
  }
};
