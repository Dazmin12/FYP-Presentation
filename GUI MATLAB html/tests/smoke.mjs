import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { curvatureArray, joinValidationMetrics, precomputeCurveData } from "../js/curveEngine.js";
import { drawCombinedAllProfiles, drawContinuityValidationShape, drawCurvaturePlot } from "../js/plot.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fail = message => { throw new Error(message); };

for (const [htmlFile, jsFile] of [["index.html", "js/gui-app.js"]]) {
  const html = readFileSync(join(root, htmlFile), "utf8");
  const script = readFileSync(join(root, jsFile), "utf8");
  const selectorIds = [...new Set([...script.matchAll(/\$\("#([A-Za-z0-9_-]+)"\)/g)].map(match => match[1]))];
  const missing = selectorIds.filter(id => !html.includes(`id="${id}"`));
  if (missing.length) fail(`${htmlFile} is missing required IDs: ${missing.join(", ")}`);

  for (const match of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)) {
    const asset = join(root, dirname(htmlFile), match[1]);
    if (!existsSync(asset)) fail(`${htmlFile} references missing asset ${match[1]}`);
  }
}

const css = readFileSync(join(root, "css/gui.css"), "utf8");
if ((css.match(/{/g) || []).length !== (css.match(/}/g) || []).length) fail("gui.css has unbalanced braces");

const results = precomputeCurveData();
if (results.length !== 8) fail(`Expected 8 curve profiles, received ${results.length}`);
for (const result of results) {
  if (result.segments.length !== 5) fail(`${result.name} does not contain five chair segments`);
  const joins = joinValidationMetrics(result);
  if (joins.length !== 4) fail(`${result.name} does not contain four validation joins`);
  if (!joins.every(join => join.C0Error === join.G0Error)) fail(`${result.name} has inconsistent C0/G0 position errors`);
  const curvature = curvatureArray(result);
  if (curvature.exactT.length !== result.degree + 1 || curvature.averages.some(value => !Number.isFinite(value))) {
    fail(`${result.name} curvature array is invalid`);
  }
}

class MockSvgNode {
  constructor() {
    this.children = [];
    this.attributes = {};
    this.style = { setProperty() {} };
    this.classList = { add() {}, remove() {} };
  }
  get firstChild() { return this.children[0] || null; }
  appendChild(node) { this.children.push(node); return node; }
  removeChild(node) { this.children.splice(this.children.indexOf(node), 1); return node; }
  setAttribute(key, value) { this.attributes[key] = String(value); }
  getTotalLength() { return 100; }
  getBoundingClientRect() { return {}; }
}

globalThis.document = { createElementNS: () => new MockSvgNode() };
globalThis.requestAnimationFrame = callback => callback(0);

const combinedSvg = new MockSvgNode();
drawCombinedAllProfiles(combinedSvg, results, { showPolygon: true });
if (combinedSvg.children.length < 50) fail("Combined graph did not render the expected SVG content");

for (const result of results.filter(item => item.degree === 4)) {
  const continuitySvg = new MockSvgNode();
  const curvatureSvg = new MockSvgNode();
  drawContinuityValidationShape(continuitySvg, result);
  drawCurvaturePlot(curvatureSvg, result);
  if (!continuitySvg.children.length || !curvatureSvg.children.length) fail(`${result.name} validation SVG is empty`);
}

const htmlFiles = [...readFileSync(join(root, "index.html"), "utf8").matchAll(/<html\b/g)];
if (htmlFiles.length !== 1) fail("The GUI must contain exactly one HTML document");

console.log("Smoke checks passed: single-page GUI, 8 profiles, 40 segments, 32 joins, curvature arrays, and SVG plots.");
