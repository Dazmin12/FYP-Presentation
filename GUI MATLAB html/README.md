# Bezier × NB1 Ergonomic Chair Visualizer

Browser-based visualizer for Bezier and NB1 ergonomic chair curve modelling.

## What is included

- `index.html` — the complete single-page GUI with Profile, Combined Results, and Validation views
- `css/gui.css` — fixed desktop-GUI layout based on `GUI.m`
- `js/data.js` — curve data, control points, colours, and formulas
- `js/curveEngine.js` — Bezier and NB1 calculation engine
- `js/plot.js` — SVG drawing and animation engine
- `js/gui-app.js` — single-page GUI controller

## Run locally

Because this project uses JavaScript modules, do not open `index.html` directly by double-clicking it. Run a local server instead.

### Option A: one-click Windows launcher

Double-click `start_localhost.bat`. It starts the local server and opens the GUI in your default browser.

### Option B: Python

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

### Option C: VS Code Live Server

1. Open this folder in VS Code.
2. Right-click `index.html`.
3. Choose **Open with Live Server**.

## Publish to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files and folders in this project into the repository root.
   - `index.html` must be directly in the root, not inside another folder.
   - Keep the `css` and `js` folders exactly as they are.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/root**
5. Click **Save**.
6. Open the GitHub Pages link after GitHub finishes deploying.

## Important fixes made

- Ported the GUI calculations from `GUI.m` into browser-native JavaScript.
- Added the MATLAB Figure 17/18 equivalent with all Bezier and NB1 curves (Degrees 2–5) overlaid in one graph.
- Added in-app Profile, Combined Results, and Validation view buttons without leaving `index.html`.
- Added separate Bezier and NB1 G0/G1 validation plots with tangent-direction lines inside the same page.
- Added separate global curvature plots with segment joining lines inside the same page.
- Added join-by-join and all-degree C0, G0, G1, C1, C2, and curvature-jump results.
- Kept the control points, basis functions, join pairs, finite-difference method, and colour mapping aligned with `FYP MATLAB latest.m`.
- Added smoke checks for page assets, curve profiles, continuity results, curvature arrays, and SVG plot rendering.

## Validation interpretation

- C0 and G0 both use endpoint-distance error in this model, so their numeric values are identical.
- G1 uses the angle between the incoming and outgoing derivative vectors.
- C1 and C2 use the norm of the first- and second-derivative differences.
- The curvature jump is a G2-like diagnostic; the full curvature distribution is shown in the two lower validation plots.
- An orange “Not exact” or “Angle gap” result is a measured result, not a browser error.

## Notes

No external JavaScript libraries are needed. The interface uses one HTML page plus local CSS/JavaScript modules and SVG plots.
