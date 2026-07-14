import { FORMULA, INFO, PROFILE_COLORS } from "./data.js";
import { formatNumber, getResult, joinValidationMetrics, precomputeCurveData } from "./curveEngine.js";
import {
  drawCombinedAllProfiles,
  drawContinuityValidationShape,
  drawCurvePlot,
  drawCurvaturePlot
} from "./plot.js";

const results = precomputeCurveData();
const degreeNames = { 2: "Quadratic", 3: "Cubic", 4: "Quartic", 5: "Quintic" };
const state = {
  view: "profile",
  curveType: "Bezier",
  degree: 2,
  showPolygon: true,
  combinedPolygon: false
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function init() {
  bindControls();
  drawCombinedAllProfiles($("#combinedPlot"), results, { showPolygon: false });
  updateSelectedProfile(true);
  updateValidation();
  setView("profile");
}

function bindControls() {
  $$('[data-view]').forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));

  $$('[data-curve]').forEach(button => button.addEventListener("click", () => {
    state.curveType = button.dataset.curve;
    $$('[data-curve]').forEach(item => {
      item.classList.toggle("active", item === button);
      item.classList.toggle("bezier", item.dataset.curve === "Bezier");
    });
    updateSelectedProfile(true);
  }));

  $$('[data-degree]').forEach(button => button.addEventListener("click", () => {
    state.degree = Number(button.dataset.degree);
    $$('[data-degree]').forEach(item => item.classList.toggle("active", item === button));
    updateSelectedProfile(true);
    updateValidation();
  }));

  $("#polygonToggle").addEventListener("click", () => {
    state.showPolygon = !state.showPolygon;
    const button = $("#polygonToggle");
    button.classList.toggle("active", state.showPolygon);
    button.setAttribute("aria-pressed", String(state.showPolygon));
    button.textContent = `Control Polygon: ${state.showPolygon ? "ON" : "OFF"}`;
    updateSelectedProfile(false);
  });

  $("#combinedPolygonToggle").addEventListener("change", event => {
    state.combinedPolygon = event.target.checked;
    drawCombinedAllProfiles($("#combinedPlot"), results, { showPolygon: state.combinedPolygon });
  });

  $("#openDetails").addEventListener("click", openJoinDetails);
  $("#closeDetails").addEventListener("click", () => $("#joinDialog").close());
  $("#joinDialog").addEventListener("click", event => {
    if (event.target === $("#joinDialog")) $("#joinDialog").close();
  });
}

function setView(view) {
  state.view = view;
  $$('[data-view]').forEach(button => button.classList.toggle("active", button.dataset.view === view));
  $$('[data-view-panel]').forEach(panel => panel.classList.toggle("active", panel.dataset.viewPanel === view));
  if (view === "combined") drawCombinedAllProfiles($("#combinedPlot"), results, { showPolygon: state.combinedPolygon });
  if (view === "validation") updateValidation();
}

function updateSelectedProfile(animate) {
  const result = getResult(results, state.curveType, state.degree);
  const upperType = state.curveType.toUpperCase();
  const color = PROFILE_COLORS[state.curveType][state.degree];
  const isBezier = state.curveType === "Bezier";

  $("#plotTitle").textContent = `${upperType} CURVE  |  DEGREE ${state.degree}  (${degreeNames[state.degree]})`;
  $("#formulaText").textContent = FORMULA[state.curveType][state.degree];
  $("#modeBadge").textContent = `${upperType} MODE`;
  $("#modeBadge").classList.toggle("bezier", isBezier);
  $("#modeBadge").classList.toggle("nb1", !isBezier);
  $("#selectedLegendLine").style.borderTopColor = color;
  $("#selectedLegendText").textContent = `${upperType} Degree ${state.degree}`;

  const info = INFO[state.curveType][state.degree];
  $("#infoCard").innerHTML = `<h3>${info.title.toUpperCase()}</h3><p>${info.body}</p><code>${FORMULA[state.curveType][state.degree]}</code>`;

  drawCurvePlot($("#mainPlot"), result, { showPolygon: state.showPolygon, animate });
}

function updateValidation() {
  const bezier = getResult(results, "Bezier", state.degree);
  const nb1 = getResult(results, "NB1", state.degree);

  $("#validationTitle").textContent = `DEGREE ${state.degree} CONTINUITY & CURVATURE VALIDATION`;
  $("#bezierShapeTitle").textContent = `Bezier Degree ${state.degree}: G0 and G1`;
  $("#nb1ShapeTitle").textContent = `NB1 Degree ${state.degree}: G0 and G1`;
  $("#bezierCurvatureTitle").textContent = `Bezier Degree ${state.degree}: Curvature Behaviour`;
  $("#nb1CurvatureTitle").textContent = `NB1 Degree ${state.degree}: Curvature Behaviour`;

  drawContinuityValidationShape($("#bezierShapePlot"), bezier);
  drawContinuityValidationShape($("#nb1ShapePlot"), nb1);
  drawCurvaturePlot($("#bezierCurvaturePlot"), bezier);
  drawCurvaturePlot($("#nb1CurvaturePlot"), nb1);
  renderValidationSummary(bezier, nb1);
}

function renderValidationSummary(bezier, nb1) {
  const header = ["Curve", "Mean C0/G0", "Mean G1", "Mean C1", "Mean C2", "Mean Δκ", "Joins"];
  const rows = [bezier, nb1].map(result => [
    result.name,
    formatNumber(result.globalMetrics.meanG0Error, 4),
    `${formatNumber(result.globalMetrics.meanG1AngleDifferenceDeg, 3)}°`,
    formatNumber(result.globalMetrics.meanC1Error, 4),
    formatNumber(result.globalMetrics.meanC2Error, 4),
    formatNumber(result.globalMetrics.meanG2KappaError, 4),
    "4"
  ]);
  $("#validationSummaryCompact").innerHTML = [header, ...rows]
    .map((row, index) => `<div class="summary-row${index === 0 ? " header" : ""}">${row.map(value => `<span>${value}</span>`).join("")}</div>`)
    .join("");
}

function openJoinDetails() {
  const selected = [getResult(results, "Bezier", state.degree), getResult(results, "NB1", state.degree)];
  const rows = selected.flatMap(result => joinValidationMetrics(result).map(metric => ({ result, metric })));
  $("#dialogTitle").textContent = `Degree ${state.degree} continuity results at joining points`;
  $("#joinResultsTable").innerHTML = `
    <table>
      <thead><tr>
        <th>Curve</th><th>Join</th><th>Segments</th><th>C0 error</th><th>G0 error</th>
        <th>G1 angle</th><th>C1 error</th><th>C2 error</th><th>Δκ</th><th>Assessment</th>
      </tr></thead>
      <tbody>${rows.map(({ result, metric }) => {
        const exactPosition = metric.C0Error <= 1e-9;
        const aligned = metric.G1AngleDeg <= 1;
        const exactC1 = metric.C1Error <= 1e-6;
        const exactC2 = metric.C2Error <= 1e-6;
        const assessment = [exactPosition ? "C0/G0 exact" : "C0/G0 gap", aligned ? "G1 aligned" : "G1 angle gap", exactC1 ? "C1 exact" : "C1 not exact", exactC2 ? "C2 exact" : "C2 not exact"].join(" · ");
        return `<tr>
          <td>${result.name}</td><td>J${metric.join}</td><td>${metric.segmentPair}</td>
          <td>${formatNumber(metric.C0Error, 6)}</td><td>${formatNumber(metric.G0Error, 6)}</td>
          <td>${formatNumber(metric.G1AngleDeg, 4)}°</td><td>${formatNumber(metric.C1Error, 6)}</td>
          <td>${formatNumber(metric.C2Error, 6)}</td><td>${formatNumber(metric.G2KappaError, 6)}</td>
          <td class="${exactPosition && aligned && exactC1 && exactC2 ? "result-pass" : "result-review"}">${assessment}</td>
        </tr>`;
      }).join("")}</tbody>
    </table>`;

  const dialog = $("#joinDialog");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

init();
