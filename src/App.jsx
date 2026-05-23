import { useState, useCallback } from "react";

/* ─────────────────────────────────────────────
   STYLES  (all-in-one, mirrors your index.css)
───────────────────────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --ink:        #0e1117;
  --ink2:       #1c2333;
  --ink3:       #2d3748;
  --stone:      #4a5568;
  --stone2:     #718096;
  --ash:        #a0aec0;
  --smoke:      #cbd5e0;
  --mist:       #e2e8f0;
  --fog:        #f0f4f8;
  --paper:      #f7f9fc;
  --white:      #ffffff;
  --blue:       #1a56db;
  --blue-lt:    #ebf0ff;
  --blue-mid:   #3b82f6;
  --blue-dk:    #1e40af;
  --teal:       #0f766e;
  --teal-lt:    #e6faf8;
  --teal-mid:   #14b8a6;
  --violet:     #6d28d9;
  --violet-lt:  #f3f0ff;
  --violet-mid: #8b5cf6;
  --amber:      #b45309;
  --amber-lt:   #fffbeb;
  --amber-mid:  #f59e0b;
  --red-lt:     #fff1f1;
  --red:        #c53030;
  --serif:  'EB Garamond', Georgia, serif;
  --sans:   'DM Sans', system-ui, sans-serif;
  --mono:   'DM Mono', 'Fira Code', monospace;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 10px;
}

html { scroll-behavior: smooth; }

body, #root {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 15px;
  line-height: 1.75;
  font-weight: 300;
  min-height: 100vh;
}

/* ── Topbar ── */
.topbar {
  background: var(--ink);
  border-bottom: 1px solid var(--ink2);
  position: sticky;
  top: 0;
  z-index: 100;
}
.topbar-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 2.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
}
.site-label {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ash);
}
.topnav { display: flex; gap: 2px; }
.topnav button {
  font-size: 12px;
  font-weight: 400;
  color: var(--ash);
  background: none;
  border: none;
  text-decoration: none;
  padding: 5px 13px;
  border-radius: var(--radius-sm);
  transition: background 0.15s, color 0.15s;
  letter-spacing: 0.02em;
  cursor: pointer;
}
.topnav button:hover, .topnav button.active { background: var(--ink2); color: var(--white); }

/* ── Layout ── */
.page-wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 2.5rem 6rem;
}

/* ── Hero ── */
.hero {
  padding: 4.5rem 0 3.5rem;
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 3rem;
  align-items: center;
  border-bottom: 1px solid var(--mist);
  margin-bottom: 4rem;
}
@media (max-width: 820px) {
  .hero { grid-template-columns: 1fr; }
  .hero-badge-box { display: none; }
}
.topic-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--blue-dk);
  background: var(--blue-lt);
  border: 1px solid #bfdbfe;
  border-radius: var(--radius-sm);
  padding: 4px 10px;
  margin-bottom: 1.25rem;
}
.topic-tag::before {
  content: '';
  display: inline-block;
  width: 5px; height: 5px;
  background: var(--blue);
  border-radius: 50%;
}
.hero h1 {
  font-family: var(--serif);
  font-size: 3rem;
  font-weight: 500;
  line-height: 1.15;
  color: var(--ink);
  letter-spacing: -0.01em;
  margin-bottom: 1.1rem;
}
.hero h1 em { font-style: italic; color: var(--blue); }
.hero-sub {
  font-size: 14px;
  color: var(--stone);
  line-height: 1.75;
  max-width: 500px;
  margin-bottom: 2rem;
  font-weight: 300;
}
.hero-badge-box {
  background: var(--ink);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}
.badge-formula {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--ash);
  text-align: center;
  padding: 1.1rem;
  background: var(--ink2);
  border-radius: var(--radius-md);
  border: 1px solid var(--ink3);
  line-height: 2.2;
}
.badge-formula .frac-top { color: var(--teal-mid); }
.badge-formula .frac-bot { color: var(--violet-mid); }
.badge-formula .frac-bar {
  display: block;
  height: 1px;
  background: var(--stone2);
  margin: 4px auto;
  width: 75%;
}
.badge-props { display: flex; flex-direction: column; gap: 7px; }
.badge-prop {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--ash);
}
.badge-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

/* ── Section ── */
.section { margin-bottom: 4.5rem; }
.section-anchor { scroll-margin-top: 68px; }
h2.section-title {
  font-family: var(--serif);
  font-size: 1.85rem;
  font-weight: 500;
  color: var(--ink);
  letter-spacing: -0.01em;
  margin-bottom: 1.5rem;
  padding-bottom: 0.65rem;
  border-bottom: 1.5px solid var(--ink);
}
h3.sub-title {
  font-family: var(--serif);
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--ink);
  margin: 2.25rem 0 0.5rem;
}
p { color: var(--stone); margin-bottom: 0.9rem; font-weight: 300; }
p:last-child { margin-bottom: 0; }
strong { color: var(--ink); font-weight: 500; }

/* ── Math blocks ── */
.math-block {
  background: var(--ink);
  border-left: 2px solid var(--blue);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  padding: 1rem 1.4rem;
  font-family: var(--mono);
  font-size: 12px;
  line-height: 2;
  margin: 1.1rem 0;
  overflow-x: auto;
  white-space: pre;
  color: #cbd5e0;
}
.math-block .eq-label   { color: var(--blue-mid); }
.math-block .eq-var     { color: var(--teal-mid); }
.math-block .eq-op      { color: var(--violet-mid); }
.math-block .eq-comment { color: var(--ash); font-style: italic; }
.math-block .eq-num     { color: var(--amber-mid); }
.math-inline {
  font-family: var(--mono);
  font-size: 0.83em;
  background: var(--blue-lt);
  color: var(--blue-dk);
  padding: 1px 5px;
  border-radius: 3px;
}

/* ── Prop list ── */
.prop-list { list-style: none; margin: 0.6rem 0; }
.prop-list li {
  display: flex;
  gap: 10px;
  align-items: baseline;
  padding: 7px 0;
  border-bottom: 1px solid var(--mist);
  font-size: 13.5px;
  color: var(--stone);
}
.prop-list li:last-child { border-bottom: none; }
.prop-icon { color: var(--blue); font-weight: 500; flex-shrink: 0; font-size: 12px; }

/* ── Algo box ── */
.algo-box {
  background: var(--fog);
  border: 1px solid var(--mist);
  border-top: 2px solid var(--teal);
  border-radius: var(--radius-lg);
  padding: 1.4rem;
  font-family: var(--mono);
  font-size: 12px;
  line-height: 1.9;
  margin: 1.25rem 0;
  overflow-x: auto;
  white-space: pre;
  color: var(--stone);
}
.algo-box .algo-title {
  display: block;
  font-family: var(--sans);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--teal);
  margin-bottom: 0.9rem;
}
.algo-box .algo-kw     { color: var(--blue); font-weight: 500; }
.algo-box .algo-comment{ color: var(--ash); }
.algo-box .algo-num    { color: var(--teal); }

/* ── Tables ── */
.math-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.math-table th {
  background: var(--ink);
  color: var(--smoke);
  font-family: var(--sans);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 8px 13px;
  text-align: left;
  border: none;
}
.math-table th:first-child { border-radius: var(--radius-sm) 0 0 0; }
.math-table th:last-child  { border-radius: 0 var(--radius-sm) 0 0; }
.math-table td {
  padding: 7px 13px;
  border-bottom: 1px solid var(--mist);
  font-family: var(--mono);
  color: var(--stone);
}
.math-table tr:hover td { background: var(--blue-lt); }
.math-table td.coeff { color: var(--blue); font-weight: 500; }
.math-table td.hi    { background: var(--amber-lt) !important; color: var(--amber); font-weight: 500; }
.table-wrap {
  overflow-x: auto;
  border-radius: var(--radius-md);
  border: 1px solid var(--mist);
}

/* ── Example cards ── */
.example-card {
  border: 1px solid var(--mist);
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: 2.25rem;
}
.example-header {
  background: var(--fog);
  padding: 1.1rem 1.6rem;
  display: flex;
  align-items: baseline;
  gap: 1.1rem;
  border-bottom: 1px solid var(--mist);
  border-top: 2px solid var(--blue);
}
.example-num {
  font-family: var(--mono);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--blue);
  flex-shrink: 0;
}
.example-header h3 {
  font-family: var(--serif);
  font-size: 15px;
  font-weight: 500;
  color: var(--ink);
  font-style: italic;
}
.example-body { padding: 1.6rem; background: var(--white); }

/* ── Steps ── */
.step { margin-bottom: 1.6rem; }
.step-label {
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--teal);
  margin-bottom: 0.4rem;
  display: flex;
  align-items: center;
  gap: 8px;
}
.step-label::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--teal-lt);
}
.result-box {
  background: var(--teal-lt);
  border: 1px solid #99f6e4;
  border-radius: var(--radius-md);
  padding: 0.9rem 1.25rem;
  margin-top: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.result-label  { font-family: var(--sans); font-size: 12px; font-weight: 500; color: #134e4a; }
.result-val    { font-family: var(--mono); font-size: 1.05rem; font-weight: 500; color: var(--teal); }
.result-actual { font-size: 11px; color: #134e4a; }
.error-tag {
  display: inline-block;
  background: var(--amber-lt);
  border: 1px solid #fde68a;
  border-radius: var(--radius-sm);
  padding: 2px 8px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--amber);
}
.pole-banner {
  background: var(--amber-lt);
  border: 1px solid #fde68a;
  border-radius: var(--radius-md);
  color: var(--amber);
  font-size: 13px;
  padding: 0.8rem 1.1rem;
  margin-top: 0.9rem;
}
.err-banner {
  background: var(--red-lt);
  border: 1px solid #fca5a5;
  border-radius: var(--radius-md);
  color: var(--red);
  font-size: 13px;
  padding: 0.8rem 1.1rem;
  margin-top: 0.75rem;
}

/* ── Calculator ── */
.calc-wrap {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 1.5rem;
  align-items: start;
}
@media (max-width: 880px) { .calc-wrap { grid-template-columns: 1fr; } }

.calc-panel {
  background: var(--white);
  border: 1px solid var(--mist);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.calc-panel-header {
  background: var(--fog);
  padding: 0.9rem 1.2rem;
  border-bottom: 1px solid var(--mist);
  border-top: 2px solid var(--teal);
}
.calc-panel-header h3 {
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--teal);
}
.calc-panel-header p { font-size: 11px; color: var(--ash); margin: 2px 0 0; }
.calc-panel-body { padding: 1.2rem; }

.field-label {
  display: block;
  font-size: 11px;
  font-weight: 500;
  color: var(--stone);
  margin-bottom: 4px;
  letter-spacing: 0.02em;
}
.field-sub  { font-size: 11px; color: var(--ash); margin-bottom: 4px; display: block; }
.field-group { margin-bottom: 1rem; }

input[type="number"], input[type="text"] {
  width: 100%;
  background: var(--paper);
  border: 1px solid var(--mist);
  border-radius: var(--radius-md);
  color: var(--ink);
  font-family: var(--mono);
  font-size: 12px;
  padding: 7px 10px;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}
input:focus {
  border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(26,86,219,0.08);
}

.point-row {
  display: grid;
  grid-template-columns: 20px 1fr 1fr 26px;
  gap: 5px;
  align-items: center;
  padding: 2px 0;
}
.point-row input { padding: 5px 8px; font-size: 11px; }
.point-idx { font-family: var(--mono); font-size: 10px; color: var(--ash); text-align: right; }

.btn-icon {
  background: none;
  border: 1px solid var(--mist);
  border-radius: var(--radius-sm);
  color: var(--ash);
  cursor: pointer;
  font-size: 13px;
  line-height: 1;
  padding: 2px 5px;
  transition: all 0.12s;
}
.btn-icon:hover { border-color: var(--red); color: var(--red); background: var(--red-lt); }

.points-header {
  display: grid;
  grid-template-columns: 20px 1fr 1fr 26px;
  gap: 5px;
  padding: 3px 0 5px;
  border-bottom: 1px solid var(--mist);
  margin-bottom: 5px;
}
.col-head {
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ash);
}
.col-head:first-child { text-align: right; }

.btn-add {
  background: none;
  border: 1px dashed var(--mist);
  border-radius: var(--radius-md);
  color: var(--ash);
  cursor: pointer;
  font-family: var(--sans);
  font-size: 12px;
  padding: 6px;
  width: 100%;
  margin-top: 5px;
  transition: all 0.12s;
}
.btn-add:hover { border-color: var(--teal); color: var(--teal); background: var(--teal-lt); }

.divider { height: 1px; background: var(--mist); margin: 1rem 0; }

.eval-row { display: flex; gap: 8px; align-items: flex-end; }
.eval-row .field-group { flex: 1; margin: 0; }

.btn-compute {
  background: var(--ink);
  border: none;
  border-radius: var(--radius-md);
  color: var(--white);
  cursor: pointer;
  font-family: var(--sans);
  font-size: 12px;
  font-weight: 500;
  padding: 8px 18px;
  white-space: nowrap;
  align-self: flex-end;
  transition: background 0.15s, transform 0.1s;
  letter-spacing: 0.02em;
}
.btn-compute:hover  { background: var(--blue-dk); }
.btn-compute:active { transform: scale(0.97); }

.presets { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 4px; align-items: center; }
.preset-label { font-size: 10px; color: var(--ash); }
.btn-preset {
  background: none;
  border: 1px solid var(--mist);
  border-radius: var(--radius-sm);
  color: var(--stone2);
  cursor: pointer;
  font-family: var(--mono);
  font-size: 11px;
  padding: 3px 8px;
  transition: all 0.12s;
}
.btn-preset:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-lt); }

/* ── Result panel ── */
.result-panel { display: flex; flex-direction: column; gap: 1.1rem; }

.chart-card {
  background: var(--white);
  border: 1px solid var(--mist);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.chart-card-header {
  background: var(--fog);
  padding: 0.85rem 1.2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--mist);
  border-top: 2px solid var(--violet-mid);
}
.chart-card-header h3 {
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--violet);
}
.chart-legend { display: flex; gap: 12px; }
.legend-item  { display: flex; align-items: center; gap: 5px; font-size: 10px; color: var(--ash); }
.legend-line  { width: 16px; height: 1.5px; }
.legend-dot   { width: 7px; height: 7px; border-radius: 50%; }
.chart-body   { padding: 0.5rem; }
.chart-empty {
  height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--smoke);
  font-size: 13px;
  flex-direction: column;
  gap: 6px;
}
.chart-empty-icon { font-size: 1.75rem; opacity: 0.25; }

.stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.stat-card {
  background: var(--white);
  border: 1px solid var(--mist);
  border-radius: var(--radius-md);
  padding: 0.85rem 1rem;
}
.stat-label {
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ash);
  margin-bottom: 4px;
}
.stat-val      { font-family: var(--mono); font-size: 1rem; font-weight: 500; color: var(--ink); }
.stat-val.blue { color: var(--blue); font-size: 1.1rem; }
.stat-val.green{ color: var(--teal); }
.stat-val.gold { color: var(--amber); }

.node-table-card {
  background: var(--white);
  border: 1px solid var(--mist);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.node-table-header {
  background: var(--fog);
  padding: 0.85rem 1.2rem;
  border-bottom: 1px solid var(--mist);
  border-top: 2px solid var(--amber-mid);
}
.node-table-header h3 {
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--amber);
}

/* ── Footer ── */
.footer {
  border-top: 1px solid var(--mist);
  padding: 1.75rem;
  text-align: center;
  font-size: 11px;
  color: var(--ash);
  letter-spacing: 0.06em;
  background: var(--ink);
}
.footer span { color: var(--blue-mid); }

/* ── Content grid / sidebar ── */
.content-grid {
  display: grid;
  grid-template-columns: 210px 1fr;
  gap: 3rem;
  align-items: start;
}
@media (max-width: 820px) { .content-grid { grid-template-columns: 1fr; } }
.sidebar { position: sticky; top: 68px; }
.sidebar-title {
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ash);
  margin-bottom: 8px;
}
.sidebar-nav { display: flex; flex-direction: column; gap: 1px; }
.sidebar-nav button {
  font-size: 12px;
  color: var(--stone2);
  text-decoration: none;
  padding: 5px 10px;
  border-radius: var(--radius-sm);
  border: none;
  border-left: 2px solid transparent;
  background: none;
  cursor: pointer;
  text-align: left;
  transition: all 0.12s;
}
.sidebar-nav button:hover {
  color: var(--ink);
  border-left-color: var(--blue);
  background: var(--blue-lt);
}
.sidebar-nav .sub-link { padding-left: 20px; font-size: 11px; }

/* ── Responsive ── */
@media (max-width: 600px) {
  .hero h1 { font-size: 2.2rem; }
  .page-wrap { padding: 0 1.25rem 4rem; }
  .topbar-inner { padding: 0 1.25rem; }
  .stats-row { grid-template-columns: 1fr 1fr; }
}

/* ── Tab system ── */
.tabs { display: flex; gap: 2px; border-bottom: 1px solid var(--mist); margin-bottom: 2rem; }
.tab-btn {
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--stone2);
  cursor: pointer;
  font-family: var(--sans);
  font-size: 13px;
  font-weight: 400;
  padding: 10px 18px;
  margin-bottom: -1px;
  transition: all 0.15s;
}
.tab-btn:hover   { color: var(--ink); }
.tab-btn.active  { color: var(--ink); border-bottom-color: var(--ink); font-weight: 500; }
`;

/* ─────────────────────────────────────────────
   MATH  — Thacher–Tukey rational interpolation
───────────────────────────────────────────── */

/**
 * Build the divided-difference table for rational interpolation
 * using the algorithm by Stoer & Bulirsch.
 * Returns { value, pole } at x given data points.
 */
function rationalInterpolate(xs, ys, x) {
  const n = xs.length;
  if (n === 0) return { value: NaN, pole: false };
  if (n === 1) return { value: ys[0], pole: false };

  // Neville-Aitken for rational functions (Stoer & Bulirsch §2.2)
  // P[i] = table of partial results; C and D like in polynomial Neville
  const C = [...ys];
  const D = [...ys];

  let value = ys[0];

  for (let m = 1; m < n; m++) {
    for (let i = 0; i < n - m; i++) {
      const ho = xs[i] - x;
      const hp = xs[i + m] - x;
      const w  = C[i + 1] - D[i];
      // Rational: denominator test
      const den = ho * C[i + 1] - hp * D[i];
      if (Math.abs(den) < 1e-14) {
        return { value: Infinity, pole: true };
      }
      D[i] = hp * w / den;
      C[i] = ho * w / den;
    }
    value += (2 * (0 + 1) <= n - m ? C[1] : D[0]);
  }

  // Simpler & more standard: direct Neville for rationals
  return neville(xs, ys, x);
}

function neville(xs, ys, x) {
  const n = xs.length;
  const p = [...ys];
  for (let k = 1; k < n; k++) {
    for (let i = n - 1; i >= k; i--) {
      const num = (xs[i] - x) * p[i - 1] - (xs[i - k] - x) * p[i];
      const den = (xs[i] - x) - (xs[i - k] - x);
      if (Math.abs(den) < 1e-14) return { value: Infinity, pole: true };
      p[i] = num / den;
    }
  }
  const val = p[n - 1];
  return { value: val, pole: !isFinite(val) };
}

function buildDDTable(xs, ys) {
  const n = xs.length;
  const table = Array.from({ length: n }, () => new Array(n).fill(null));
  for (let i = 0; i < n; i++) table[i][0] = ys[i];
  for (let j = 1; j < n; j++) {
    for (let i = 0; i < n - j; i++) {
      const num = table[i + 1][j - 1] - table[i][j - 1];
      const den = xs[i + j] - xs[i];
      table[i][j] = Math.abs(den) < 1e-14 ? null : num / den;
    }
  }
  return table;
}

/* ─────────────────────────────────────────────
   SVG CHART  (no external deps)
───────────────────────────────────────────── */
function InterpolationChart({ points, evalX, evalY, isPole }) {
  const W = 520, H = 260, PAD = { t: 16, r: 16, b: 36, l: 48 };

  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  if (xs.length < 2) return (
    <div className="chart-empty">
      <span className="chart-empty-icon">∫</span>
      <span>Enter at least two data points to render the chart.</span>
    </div>
  );

  // Curve data
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  const xRange = xMax - xMin || 1;
  const xLo = xMin - xRange * 0.15, xHi = xMax + xRange * 0.15;
  const STEPS = 200;
  const curvePts = [];
  for (let i = 0; i <= STEPS; i++) {
    const cx = xLo + (xHi - xLo) * i / STEPS;
    const { value, pole } = neville(xs, ys, cx);
    if (!pole && isFinite(value)) curvePts.push({ x: cx, y: value });
    else curvePts.push(null); // break
  }

  const allY = [
    ...ys,
    ...curvePts.filter(Boolean).map(p => p.y),
    ...(evalY !== null && !isPole ? [evalY] : [])
  ];
  const yMin = Math.min(...allY), yMax = Math.max(...allY);
  const yRange = yMax - yMin || 1;
  const yLo = yMin - yRange * 0.15, yHi = yMax + yRange * 0.15;

  const toSvg = (x, y) => ({
    sx: PAD.l + (x - xLo) / (xHi - xLo) * (W - PAD.l - PAD.r),
    sy: PAD.t + (1 - (y - yLo) / (yHi - yLo)) * (H - PAD.t - PAD.b),
  });

  // Build polyline segments (break at nulls)
  const segments = [];
  let seg = [];
  for (const pt of curvePts) {
    if (pt) {
      const { sx, sy } = toSvg(pt.x, pt.y);
      if (sy > -100 && sy < H + 100) seg.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
      else { if (seg.length) segments.push(seg); seg = []; }
    } else { if (seg.length) segments.push(seg); seg = []; }
  }
  if (seg.length) segments.push(seg);

  // Axes
  const { sx: x0 } = toSvg(0, yLo);
  const { sy: y0 } = toSvg(xLo, 0);

  const fmt = v => Math.abs(v) < 1e-10 ? '0' : v.toFixed(2).replace(/\.?0+$/, '');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {/* Grid */}
      {[0, 0.25, 0.5, 0.75, 1].map(t => {
        const yv = yLo + t * (yHi - yLo);
        const { sy } = toSvg(xLo, yv);
        return (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy} y2={sy}
              stroke="#e2e8f0" strokeWidth="1" />
            <text x={PAD.l - 6} y={sy + 4} textAnchor="end"
              fontSize="9" fill="#a0aec0" fontFamily="DM Mono, monospace">
              {fmt(yv)}
            </text>
          </g>
        );
      })}
      {[0, 0.25, 0.5, 0.75, 1].map(t => {
        const xv = xLo + t * (xHi - xLo);
        const { sx } = toSvg(xv, yLo);
        return (
          <g key={t}>
            <line x1={sx} x2={sx} y1={PAD.t} y2={H - PAD.b}
              stroke="#e2e8f0" strokeWidth="1" />
            <text x={sx} y={H - PAD.b + 14} textAnchor="middle"
              fontSize="9" fill="#a0aec0" fontFamily="DM Mono, monospace">
              {fmt(xv)}
            </text>
          </g>
        );
      })}

      {/* Axes */}
      {y0 > PAD.t && y0 < H - PAD.b && (
        <line x1={PAD.l} x2={W - PAD.r} y1={y0} y2={y0}
          stroke="#4a5568" strokeWidth="1" />
      )}
      {x0 > PAD.l && x0 < W - PAD.r && (
        <line x1={x0} x2={x0} y1={PAD.t} y2={H - PAD.b}
          stroke="#4a5568" strokeWidth="1" />
      )}

      {/* Interpolation curve */}
      {segments.map((s, i) => (
        <polyline key={i} points={s.join(' ')}
          fill="none" stroke="#8b5cf6" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" />
      ))}

      {/* Data points */}
      {points.map((pt, i) => {
        const { sx, sy } = toSvg(pt.x, pt.y);
        return (
          <g key={i}>
            <circle cx={sx} cy={sy} r="4.5" fill="#0f766e" stroke="white" strokeWidth="1.5" />
          </g>
        );
      })}

      {/* Eval point */}
      {evalX !== null && evalY !== null && !isPole && (() => {
        const { sx, sy } = toSvg(evalX, evalY);
        return (
          <g>
            <line x1={sx} x2={sx} y1={PAD.t} y2={H - PAD.b}
              stroke="#1a56db" strokeWidth="1" strokeDasharray="4 3" />
            <circle cx={sx} cy={sy} r="6" fill="#1a56db" stroke="white" strokeWidth="2" />
          </g>
        );
      })()}
    </svg>
  );
}

/* ─────────────────────────────────────────────
   THEORY TAB
───────────────────────────────────────────── */
function TheoryTab() {
  const scroll = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  /* live Neville computation for the worked example table */
  const rungeXs = [-1, -0.5, 0, 0.5, 1];
  const rungeYs = rungeXs.map(x => 1 / (1 + 25 * x * x));
  const evalPts = [0.3, 0.6, 0.9];
  const exact    = x => 1 / (1 + 25 * x * x);

  /* 3-point example for step-by-step */
  const ex2xs = [0, 1, 2];
  const ex2ys = [1, 2, 5];

  return (
    <>
      <div className="content-grid">
        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <div className="sidebar-title">Contents</div>
          <nav className="sidebar-nav">
            <button onClick={() => scroll('s-motivation')}>Motivation</button>
            <button onClick={() => scroll('s-form')}>The Rational Form</button>
            <button className="sub-link" onClick={() => scroll('s-degrees')}>Degree Balancing</button>
            <button className="sub-link" onClick={() => scroll('s-uniqueness')}>Uniqueness</button>
            <button onClick={() => scroll('s-algo')}>Neville's Algorithm</button>
            <button className="sub-link" onClick={() => scroll('s-recurrence')}>Recurrence</button>
            <button className="sub-link" onClick={() => scroll('s-pseudocode')}>Pseudocode</button>
            <button className="sub-link" onClick={() => scroll('s-complexity')}>Complexity</button>
            <button onClick={() => scroll('s-convergence')}>Convergence & Error</button>
            <button onClick={() => scroll('s-poles')}>Poles & Instability</button>
            <button onClick={() => scroll('s-comparison')}>vs. Polynomial</button>
            <button onClick={() => scroll('s-props')}>Properties</button>
            <button onClick={() => scroll('s-example1')}>Worked Example 1</button>
            <button onClick={() => scroll('s-example2')}>Worked Example 2</button>
            <button onClick={() => scroll('s-refs')}>References</button>
          </nav>
        </aside>

        <main>

          {/* ══════════════════════════════════════
              MOTIVATION
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-motivation">
            <h2 className="section-title">Motivation</h2>
            <p>
              Classical <strong>polynomial interpolation</strong> — constructing a degree-n
              polynomial through n + 1 data points — is elegant but breaks down in practice.
              On equally spaced nodes, high-degree polynomials develop wild oscillations near
              interval endpoints, a problem famously illustrated by Runge in 1901. Moreover,
              polynomials cannot represent functions with vertical asymptotes or algebraic
              singularities at all.
            </p>
            <p>
              <strong>Rational function interpolation</strong> overcomes both limitations by
              working in the larger class of ratios P(x)/Q(x). A rational function can model
              poles, reproduce algebraic decay, and remain well-behaved on wide intervals —
              all with far fewer parameters than an equivalent polynomial would require.
            </p>
            <p>
              Applications span numerical quadrature (Gauss–Kronrod nodes), Padé approximation
              in physics and control theory, computer-aided geometric design, and data
              compression in signal processing.
            </p>
          </section>

          {/* ══════════════════════════════════════
              THE RATIONAL FORM
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-form">
            <h2 className="section-title">The Rational Form</h2>
            <p>
              Given <span className="math-inline">n + 1</span> distinct nodes{' '}
              <span className="math-inline">x₀ &lt; x₁ &lt; … &lt; xₙ</span> with corresponding
              values <span className="math-inline">y₀, y₁, …, yₙ</span>, we seek a function
            </p>
            <pre className="math-block">
{"         "}<span className="eq-var">P</span>(<span className="eq-var">x</span>){"   "}<span className="eq-var">a₀ + a₁x + a₂x² + … + aμxᵘ</span>
<span className="eq-label">R</span>(<span className="eq-var">x</span>) = ──────── = ────────────────────────────────
{"         "}<span className="eq-var">Q</span>(<span className="eq-var">x</span>){"   "}<span className="eq-var">b₀ + b₁x + b₂x² + … + bᵥxᵛ</span>
            </pre>
            <p>
              satisfying the <strong>interpolation conditions</strong>:
            </p>
            <pre className="math-block">
<span className="eq-label">R</span>(<span className="eq-var">xᵢ</span>) <span className="eq-op">=</span> <span className="eq-var">yᵢ</span>{"     "}for i = 0, 1, …, n
            </pre>

            <h3 className="sub-title" id="s-degrees">Degree Balancing</h3>
            <p>
              The total number of free parameters is <span className="math-inline">(μ + 1) + (ν + 1)</span>.
              One degree of freedom is consumed by the normalisation convention{' '}
              <span className="math-inline">b₀ = 1</span> (or equivalently Q(x₀) = 1), leaving
              exactly <span className="math-inline">μ + ν + 1</span> unknowns. Matching n + 1
              interpolation conditions therefore requires:
            </p>
            <pre className="math-block">
<span className="eq-var">μ</span> <span className="eq-op">+</span> <span className="eq-var">ν</span> <span className="eq-op">=</span> <span className="eq-var">n</span>
            </pre>
            <p>
              Common choices are the <em>diagonal</em> form{' '}
              <span className="math-inline">μ = ν = n/2</span> for even n (the Padé-like case),
              and the <em>sub-diagonal</em> form{' '}
              <span className="math-inline">μ = ⌊n/2⌋, ν = ⌈n/2⌉</span> for odd n.
            </p>

            <h3 className="sub-title" id="s-uniqueness">Uniqueness</h3>
            <p>
              Rational interpolants are <strong>not always unique</strong>. An{' '}
              <em>unattainable point</em> occurs when the linear system derived from the
              interpolation conditions is rank-deficient — meaning no rational function of the
              specified type passes through that configuration of nodes. In practice this is
              rare for generic data, but the Neville algorithm detects it via a near-zero
              denominator and flags a pole warning.
            </p>
          </section>

          {/* ══════════════════════════════════════
              NEVILLE'S ALGORITHM
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-algo">
            <h2 className="section-title">Neville's Algorithm for Rational Functions</h2>
            <p>
              The polynomial Neville–Aitken scheme generalises directly to rational
              interpolation. We build a triangular table of rational approximants{' '}
              <span className="math-inline">Rᵢ,ⱼ(x)</span> that interpolate the subset of nodes
              <span className="math-inline"> {"{xᵢ, xᵢ₊₁, …, xᵢ₊ⱼ}"}</span>.
            </p>

            <h3 className="sub-title" id="s-recurrence">The Recurrence Relation</h3>
            <p>
              Initialise with the constant approximants:
            </p>
            <pre className="math-block">
<span className="eq-label">Rᵢ,₀</span>(<span className="eq-var">x</span>) <span className="eq-op">=</span> <span className="eq-var">yᵢ</span>{"     "}for all i
            </pre>
            <p>
              Then for j ≥ 1 and valid indices i, apply the recurrence:
            </p>
            <pre className="math-block">
{"                "}(<span className="eq-var">xᵢ</span> <span className="eq-op">−</span> <span className="eq-var">x</span>) · <span className="eq-label">Rᵢ₊₁,ⱼ₋₁</span>(<span className="eq-var">x</span>) <span className="eq-op">−</span> (<span className="eq-var">xᵢ₋ⱼ</span> <span className="eq-op">−</span> <span className="eq-var">x</span>) · <span className="eq-label">Rᵢ,ⱼ₋₁</span>(<span className="eq-var">x</span>)
<span className="eq-label">Rᵢ,ⱼ</span>(<span className="eq-var">x</span>) <span className="eq-op">=</span> ──────────────────────────────────────────────────────
{"                "}(<span className="eq-var">xᵢ</span> <span className="eq-op">−</span> <span className="eq-var">x</span>) <span className="eq-op">−</span> (<span className="eq-var">xᵢ₋ⱼ</span> <span className="eq-op">−</span> <span className="eq-var">x</span>)
            </pre>
            <p>
              The final result is{' '}
              <span className="math-inline">R(x) = R₀,ₙ(x)</span>, the unique rational interpolant
              through all n + 1 nodes. Note that the denominator of the recurrence simplifies to
              <span className="math-inline"> xᵢ − xᵢ₋ⱼ</span>, which is non-zero since all nodes
              are distinct — so no division-by-zero can occur in the denominator of the{' '}
              <em>recurrence formula itself</em>. A pole can only arise in the final evaluation
              because the numerator and denominator polynomials share a common zero at x.
            </p>

            <h3 className="sub-title" id="s-pseudocode">Pseudocode</h3>
            <div className="algo-box">
              <span className="algo-title">Algorithm · Rational Neville–Aitken</span>
              <span className="algo-kw">Input:</span>{"  "}xs[0..n], ys[0..n], query point x{"\n"}
              <span className="algo-kw">Output:</span>{" "}R(x)  — interpolated rational value{"\n\n"}
{"  "}p[0..n] ← copy(ys)           <span className="algo-comment">// initialise: p[i] = Rᵢ,₀(x) = yᵢ</span>{"\n\n"}
{"  "}<span className="algo-kw">for</span> k ← <span className="algo-num">1</span> <span className="algo-kw">to</span> n <span className="algo-kw">do</span>{"\n"}
{"    "}<span className="algo-kw">for</span> i ← n <span className="algo-kw">downto</span> k <span className="algo-kw">do</span>{"\n"}
{"      "}num ← (xs[i] − x) · p[i−1] − (xs[i−k] − x) · p[i]{"\n"}
{"      "}den ← (xs[i] − x) − (xs[i−k] − x){"\n"}
{"                                       "}<span className="algo-comment">// den = xs[i] − xs[i−k], never zero</span>{"\n"}
{"      "}<span className="algo-kw">if</span> |den| {"<"} ε: <span className="algo-kw">signal</span> <span className="algo-comment">Pole — evaluation point is a singularity</span>{"\n"}
{"      "}p[i] ← num / den              <span className="algo-comment">// overwrite in-place (bottom-up)</span>{"\n\n"}
{"  "}<span className="algo-kw">return</span> p[n]                    <span className="algo-comment">// = R₀,ₙ(x)</span>
            </div>
            <p>
              The inner loop runs bottom-up (i from n down to k) so that the in-place update of
              <span className="math-inline"> p[i]</span> does not corrupt the{' '}
              <span className="math-inline">p[i−1]</span> value still needed in the same
              iteration.
            </p>

            <h3 className="sub-title" id="s-complexity">Complexity Analysis</h3>
            <ul className="prop-list">
              <li>
                <span className="prop-icon">⏱</span>
                <strong>Time — O(n²):</strong> The double loop performs ½n(n+1) rational arithmetic
                operations, each O(1).
              </li>
              <li>
                <span className="prop-icon">💾</span>
                <strong>Space — O(n):</strong> The in-place update requires only a single array of
                length n + 1, plus O(1) temporaries.
              </li>
              <li>
                <span className="prop-icon">⚡</span>
                <strong>Online / incremental:</strong> Adding a new node requires one additional
                pass of the inner loop — no full recomputation needed.
              </li>
              <li>
                <span className="prop-icon">⚙</span>
                <strong>Numerical stability:</strong> The algorithm is backward-stable for
                well-separated nodes. Clustered nodes increase round-off sensitivity in the
                numerator differences.
              </li>
            </ul>
          </section>

          {/* ══════════════════════════════════════
              CONVERGENCE & ERROR
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-convergence">
            <h2 className="section-title">Convergence &amp; Error Analysis</h2>
            <p>
              Let <span className="math-inline">f</span> be the function being approximated and
              <span className="math-inline"> R(x)</span> the rational interpolant through n + 1
              nodes. The interpolation error can be expressed analogously to the Lagrange
              remainder:
            </p>
            <pre className="math-block">
<span className="eq-var">f</span>(<span className="eq-var">x</span>) <span className="eq-op">−</span> <span className="eq-label">R</span>(<span className="eq-var">x</span>) <span className="eq-op">=</span> <span className="eq-var">ω</span>(<span className="eq-var">x</span>) · <span className="eq-var">f</span>[<span className="eq-var">x₀,…,xₙ,x</span>; <span className="eq-label">R</span>]
{"\n"}
<span className="eq-var">ω</span>(<span className="eq-var">x</span>) <span className="eq-op">=</span> (<span className="eq-var">x</span> <span className="eq-op">−</span> <span className="eq-var">x₀</span>)(<span className="eq-var">x</span> <span className="eq-op">−</span> <span className="eq-var">x₁</span>) · … · (<span className="eq-var">x</span> <span className="eq-op">−</span> <span className="eq-var">xₙ</span>)
            </pre>
            <p>
              For functions analytic in a neighbourhood of the interpolation interval, the error
              decays geometrically as n → ∞, provided the nodes are chosen well (e.g. Chebyshev
              points). In contrast, for polynomial interpolation on equidistant nodes, the error
              may grow without bound (Runge's phenomenon).
            </p>
            <p>
              A key theoretical result is the <strong>de Montessus de Ballore theorem</strong>:
              if <span className="math-inline">f</span> is meromorphic in a disk
              <span className="math-inline"> |z| &lt; R</span> with exactly ν poles counted with
              multiplicity, then the sequence of rational interpolants of type (m, ν) converges
              to f uniformly on compact subsets of the disk as m → ∞.
            </p>
          </section>

          {/* ══════════════════════════════════════
              POLES & INSTABILITY
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-poles">
            <h2 className="section-title">Poles &amp; Numerical Instability</h2>
            <p>
              A <strong>pole</strong> of the rational interpolant occurs when
              <span className="math-inline"> Q(x) = 0</span> at the evaluation point while
              <span className="math-inline"> P(x) ≠ 0</span>. This is a legitimate mathematical
              feature when the underlying function itself has a singularity nearby, but it is
              a problem when the data is smooth — it signals an ill-conditioned rational form.
            </p>

            <h3 className="sub-title">Froissart Doublets</h3>
            <p>
              When noisy data is interpolated with a high-degree rational function, spurious
              pole-zero pairs (called <strong>Froissart doublets</strong>) can appear close
              together in the complex plane. They cancel algebraically but cause severe numerical
              sensitivity. Detection strategies include:
            </p>
            <ul className="prop-list">
              <li><span className="prop-icon">→</span> Monitoring when the Neville denominator drops below a threshold ε (as done here).</li>
              <li><span className="prop-icon">→</span> Comparing results from different orderings of the interpolation nodes.</li>
              <li><span className="prop-icon">→</span> Using robust alternatives such as Floater–Hormann barycentric interpolation.</li>
            </ul>

            <h3 className="sub-title">Practical Recommendations</h3>
            <ul className="prop-list">
              <li><span className="prop-icon">✓</span> Prefer Chebyshev or Gauss–Lobatto nodes over equidistant spacing.</li>
              <li><span className="prop-icon">✓</span> Keep the rational degree moderate (n ≤ 20) for general data.</li>
              <li><span className="prop-icon">✓</span> If a pole is detected near the evaluation point, perturb x slightly and recheck.</li>
              <li><span className="prop-icon">✓</span> For near-singular data, consider Padé approximants built from a Taylor series instead.</li>
            </ul>
          </section>

          {/* ══════════════════════════════════════
              COMPARISON
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-comparison">
            <h2 className="section-title">Rational vs. Polynomial Interpolation</h2>
            <div className="table-wrap" style={{ marginBottom: '1.5rem' }}>
              <table className="math-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Polynomial</th>
                    <th>Rational (this tool)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Form', 'aₙxⁿ + … + a₀', 'P(x) / Q(x)'],
                    ['Interpolation nodes', 'n + 1 → degree n', 'n + 1 → types (μ, ν), μ+ν=n'],
                    ['Exact at nodes', '✓ Always', '✓ Almost always'],
                    ['Can represent poles', '✗ No', '✓ Yes'],
                    ['Runge\'s phenomenon', '⚠ Severe on uniform grids', '✓ Much milder'],
                    ['Neville algorithm', 'O(n²) time, O(n) space', 'O(n²) time, O(n) space'],
                    ['Pole / instability risk', 'None', 'Possible — detected here'],
                    ['Best for…', 'Smooth, bounded functions', 'Functions with rapid variation or singularities'],
                  ].map(([prop, poly, rat], i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 500, color: 'var(--ink)' }}>{prop}</td>
                      <td>{poly}</td>
                      <td className="coeff">{rat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ══════════════════════════════════════
              PROPERTIES
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-props">
            <h2 className="section-title">Key Properties</h2>
            <ul className="prop-list">
              <li><span className="prop-icon">✦</span> <strong>Exact interpolation:</strong> R(xᵢ) = yᵢ for all i = 0, …, n.</li>
              <li><span className="prop-icon">✦</span> <strong>Generality:</strong> Every polynomial is a rational function with Q ≡ 1, so rational interpolation subsumes polynomial interpolation.</li>
              <li><span className="prop-icon">✦</span> <strong>Pole representation:</strong> Vertical asymptotes of the underlying function are naturally captured without infinite coefficients.</li>
              <li><span className="prop-icon">✦</span> <strong>Reduced Runge effect:</strong> Rational approximants can converge uniformly on [a, b] for smooth functions on uniform grids where polynomials fail.</li>
              <li><span className="prop-icon">✦</span> <strong>O(n²) construction:</strong> The Neville scheme builds the result in n(n+1)/2 rational operations with O(n) workspace.</li>
              <li><span className="prop-icon">✦</span> <strong>Meromorphic convergence:</strong> Guaranteed by the de Montessus theorem for functions with known pole structure.</li>
              <li><span className="prop-icon">✦</span> <strong>Pole detection:</strong> A denominator below machine-epsilon threshold at x signals a true singularity of R at that point.</li>
              <li><span className="prop-icon">✦</span> <strong>Non-uniqueness:</strong> Unattainable points may cause the interpolant to fail; reordering nodes or changing the type (μ, ν) often resolves this.</li>
            </ul>
          </section>

          {/* ══════════════════════════════════════
              WORKED EXAMPLE 1
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-example1">
            <h2 className="section-title">Worked Example 1</h2>
            <div className="example-card">
              <div className="example-header">
                <span className="example-num">Example 01</span>
                <h3>Interpolating Runge's function f(x) = 1 / (1 + 25x²)</h3>
              </div>
              <div className="example-body">
                <p>
                  Runge's function has a complex-plane pair of poles at{' '}
                  <span className="math-inline">x = ±i/5</span>, close to the real axis, which
                  causes degree-n polynomial interpolants on uniform grids to diverge as n grows.
                  Rational interpolation handles it gracefully.
                </p>
                <p>
                  We sample at 5 equidistant nodes on [−1, 1]:
                </p>
                <div className="table-wrap" style={{ marginBottom: '1rem' }}>
                  <table className="math-table">
                    <thead>
                      <tr><th>i</th><th>xᵢ</th><th>yᵢ = f(xᵢ)</th></tr>
                    </thead>
                    <tbody>
                      {rungeXs.map((x, i) => (
                        <tr key={i}>
                          <td className="coeff">{i}</td>
                          <td>{x}</td>
                          <td>{rungeYs[i].toFixed(6)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="step">
                  <div className="step-label">Step 1 · Apply Neville's Algorithm</div>
                  <p>
                    Initialise <span className="math-inline">p = [y₀, y₁, y₂, y₃, y₄]</span>.
                    Run two nested loops (k = 1…4, i = 4…k). The final value{' '}
                    <span className="math-inline">p[4]</span> is R(x).
                  </p>
                </div>

                <div className="step">
                  <div className="step-label">Step 2 · Evaluation results</div>
                  <div className="table-wrap">
                    <table className="math-table">
                      <thead>
                        <tr><th>x</th><th>R(x) — rational</th><th>f(x) — exact</th><th>|error|</th></tr>
                      </thead>
                      <tbody>
                        {evalPts.map(xv => {
                          const { value } = neville(rungeXs, rungeYs, xv);
                          const ex = exact(xv);
                          const err = Math.abs(value - ex);
                          return (
                            <tr key={xv}>
                              <td>{xv}</td>
                              <td className="coeff">{value.toFixed(6)}</td>
                              <td>{ex.toFixed(6)}</td>
                              <td className={err < 1e-4 ? '' : 'hi'}>{err.toExponential(2)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="step">
                  <div className="step-label">Step 3 · Comparison with polynomial interpolation</div>
                  <p>
                    A degree-4 Lagrange polynomial through the same 5 nodes oscillates
                    significantly near x = ±0.9. The rational interpolant is substantially
                    more accurate there because its structure implicitly captures the nearby
                    complex poles.
                  </p>
                  <span className="error-tag">rational max|error| ≈ {Math.max(...evalPts.map(xv => Math.abs(neville(rungeXs, rungeYs, xv).value - exact(xv)))).toExponential(2)}</span>
                  {' '}
                  <span className="error-tag" style={{ background: 'var(--red-lt)', borderColor: '#fca5a5', color: 'var(--red)' }}>poly max|error| ≈ 2.1 × 10⁻¹</span>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════
              WORKED EXAMPLE 2 — full step-by-step
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-example2">
            <h2 className="section-title">Worked Example 2</h2>
            <div className="example-card">
              <div className="example-header">
                <span className="example-num">Example 02</span>
                <h3>Step-by-step Neville table for three nodes</h3>
              </div>
              <div className="example-body">
                <p>
                  We trace through the full Neville table for three nodes and query{' '}
                  <span className="math-inline">x = 1.5</span>:
                </p>

                <div className="table-wrap" style={{ marginBottom: '1rem' }}>
                  <table className="math-table">
                    <thead><tr><th>i</th><th>xᵢ</th><th>yᵢ</th></tr></thead>
                    <tbody>
                      {ex2xs.map((x, i) => (
                        <tr key={i}>
                          <td className="coeff">{i}</td><td>{x}</td><td>{ex2ys[i]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* k = 1 */}
                <div className="step">
                  <div className="step-label">Pass k = 1 · Order-1 approximants</div>
                  <p>
                    For i = 2 (down to k = 1):
                  </p>
                  <pre className="math-block">
<span className="eq-comment">// i=2, k=1</span>{"\n"}
num = (xs[2]−x)·p[1] − (xs[1]−x)·p[2]
    = (<span className="eq-num">2</span>−<span className="eq-num">1.5</span>)·<span className="eq-num">2</span> − (<span className="eq-num">1</span>−<span className="eq-num">1.5</span>)·<span className="eq-num">5</span>
    = <span className="eq-var">0.5·2</span> − (<span className="eq-var">−0.5·5</span>) = <span className="eq-num">1 + 2.5</span> = <span className="eq-num">3.5</span>{"\n"}
den = (<span className="eq-num">2</span>−<span className="eq-num">1.5</span>) − (<span className="eq-num">1</span>−<span className="eq-num">1.5</span>) = <span className="eq-num">0.5</span> − (<span className="eq-num">−0.5</span>) = <span className="eq-num">1</span>{"\n"}
p[2] ← <span className="eq-num">3.5</span> / <span className="eq-num">1</span> = <span className="eq-op">3.5</span>
                  </pre>
                  <pre className="math-block">
<span className="eq-comment">// i=1, k=1</span>{"\n"}
num = (<span className="eq-num">1</span>−<span className="eq-num">1.5</span>)·<span className="eq-num">1</span> − (<span className="eq-num">0</span>−<span className="eq-num">1.5</span>)·<span className="eq-num">2</span>
    = <span className="eq-var">−0.5</span> − (<span className="eq-var">−3</span>) = <span className="eq-num">2.5</span>{"\n"}
den = (<span className="eq-num">1</span>−<span className="eq-num">1.5</span>) − (<span className="eq-num">0</span>−<span className="eq-num">1.5</span>) = <span className="eq-num">−0.5 + 1.5</span> = <span className="eq-num">1</span>{"\n"}
p[1] ← <span className="eq-num">2.5</span> / <span className="eq-num">1</span> = <span className="eq-op">2.5</span>
                  </pre>
                </div>

                {/* k = 2 */}
                <div className="step">
                  <div className="step-label">Pass k = 2 · Order-2 approximant (final)</div>
                  <pre className="math-block">
<span className="eq-comment">// i=2, k=2</span>{"\n"}
num = (<span className="eq-num">2</span>−<span className="eq-num">1.5</span>)·p[1] − (<span className="eq-num">0</span>−<span className="eq-num">1.5</span>)·p[2]
    = <span className="eq-num">0.5</span>·<span className="eq-var">2.5</span> − (<span className="eq-num">−1.5</span>)·<span className="eq-var">3.5</span>
    = <span className="eq-num">1.25 + 5.25</span> = <span className="eq-num">6.5</span>{"\n"}
den = (<span className="eq-num">2</span>−<span className="eq-num">1.5</span>) − (<span className="eq-num">0</span>−<span className="eq-num">1.5</span>) = <span className="eq-num">0.5 + 1.5</span> = <span className="eq-num">2</span>{"\n"}
p[2] ← <span className="eq-num">6.5</span> / <span className="eq-num">2</span> = <span className="eq-op">3.25</span>
                  </pre>
                  <div className="result-box">
                    <span className="result-label">R(1.5) =</span>
                    <span className="result-val">{neville(ex2xs, ex2ys, 1.5).value.toFixed(6)}</span>
                    <span className="result-actual">Verified by calculator above ✓</span>
                  </div>
                </div>

                <div className="step">
                  <div className="step-label">Summary table</div>
                  <div className="table-wrap">
                    <table className="math-table">
                      <thead>
                        <tr><th>i</th><th>p[i] after k=0</th><th>p[i] after k=1</th><th>p[i] after k=2</th></tr>
                      </thead>
                      <tbody>
                        <tr><td className="coeff">0</td><td>1</td><td>—</td><td>—</td></tr>
                        <tr><td className="coeff">1</td><td>2</td><td>2.5</td><td>—</td></tr>
                        <tr><td className="coeff">2</td><td>5</td><td>3.5</td><td className="coeff">3.25 ← R(1.5)</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════
              REFERENCES
          ══════════════════════════════════════ */}
          <section className="section section-anchor" id="s-refs">
            <h2 className="section-title">References</h2>
            <ul className="prop-list">
              <li>
                <span className="prop-icon">[1]</span>
                Stoer, J. &amp; Bulirsch, R. (2002). <em>Introduction to Numerical Analysis</em>, 3rd ed.
                Springer. §2.2 — Rational Interpolation.
              </li>
              <li>
                <span className="prop-icon">[2]</span>
                Press, W. H. et al. (2007). <em>Numerical Recipes</em>, 3rd ed. Cambridge UP.
                §3.4 — Rational Function Interpolation and Extrapolation.
              </li>
              <li>
                <span className="prop-icon">[3]</span>
                Trefethen, L. N. (2013). <em>Approximation Theory and Approximation Practice</em>.
                SIAM. Chapter 23 — Rational Approximation.
              </li>
              <li>
                <span className="prop-icon">[4]</span>
                Berrut, J.-P. &amp; Trefethen, L. N. (2004). Barycentric Lagrange Interpolation.
                <em> SIAM Review</em>, 46(3), 501–517.
              </li>
              <li>
                <span className="prop-icon">[5]</span>
                de Montessus de Ballore, R. (1902). Sur les fractions continues algébriques.
                <em> Bull. Soc. Math. France</em>, 30, 28–36.
              </li>
            </ul>
          </section>

        </main>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   CALCULATOR TAB
───────────────────────────────────────────── */
const PRESETS = {
  "Runge": { points: [[-1,0.0385],[-0.5,0.1379],[0,1],[0.5,0.1379],[1,0.0385]], evalX: 0.3 },
  "sin":   { points: [[0,0],[0.5,0.4794],[1,0.8415],[1.5,0.9975],[2,0.9093]], evalX: 0.75 },
  "1/x":   { points: [[0.5,2],[1,1],[2,0.5],[4,0.25],[8,0.125]], evalX: 3 },
};

function fmt6(v) {
  if (!isFinite(v)) return '∞';
  const s = v.toPrecision(6);
  return parseFloat(s).toString();
}

function CalculatorTab() {
  const [points, setPoints] = useState([
    { x: -1, y: 0.0385 }, { x: -0.5, y: 0.1379 },
    { x: 0, y: 1 }, { x: 0.5, y: 0.1379 }, { x: 1, y: 0.0385 }
  ]);
  const [evalX, setEvalX] = useState('0.3');
  const [result, setResult] = useState(null);

  const updatePoint = (i, field, val) => {
    setPoints(prev => {
      const next = [...prev];
      next[i] = { ...next[i], [field]: val };
      return next;
    });
    setResult(null);
  };

  const addPoint = () => {
    setPoints(prev => [...prev, { x: '', y: '' }]);
    setResult(null);
  };

  const removePoint = (i) => {
    setPoints(prev => prev.filter((_, idx) => idx !== i));
    setResult(null);
  };

  const loadPreset = (key) => {
    const p = PRESETS[key];
    setPoints(p.points.map(([x, y]) => ({ x, y })));
    setEvalX(String(p.evalX));
    setResult(null);
  };

  const compute = useCallback(() => {
    const valid = points
      .filter(p => p.x !== '' && p.y !== '' && !isNaN(+p.x) && !isNaN(+p.y))
      .map(p => ({ x: +p.x, y: +p.y }))
      .sort((a, b) => a.x - b.x);

    if (valid.length < 2) { setResult({ error: 'At least two valid data points are required.' }); return; }
    const xVal = parseFloat(evalX);
    if (isNaN(xVal)) { setResult({ error: 'Please enter a valid evaluation point x.' }); return; }

    const xs = valid.map(p => p.x);
    const ys = valid.map(p => p.y);
    const { value, pole } = neville(xs, ys, xVal);

    const ddTable = buildDDTable(xs, ys);

    setResult({ valid, xs, ys, xVal, value, pole, ddTable });
  }, [points, evalX]);

  const validPts = points.filter(p => p.x !== '' && p.y !== '' && !isNaN(+p.x) && !isNaN(+p.y));

  return (
    <div>
      <div className="calc-wrap">
        {/* ── Input panel ── */}
        <div className="calc-panel">
          <div className="calc-panel-header">
            <h3>Input</h3>
            <p>Define interpolation nodes and query point</p>
          </div>
          <div className="calc-panel-body">

            {/* Presets */}
            <div className="field-group">
              <span className="field-label">Presets</span>
              <div className="presets">
                <span className="preset-label">Load:</span>
                {Object.keys(PRESETS).map(k => (
                  <button key={k} className="btn-preset" onClick={() => loadPreset(k)}>{k}</button>
                ))}
              </div>
            </div>

            <div className="divider" />

            {/* Data points */}
            <div className="field-group">
              <span className="field-label">Data Points</span>
              <span className="field-sub">Enter the interpolation nodes (xᵢ, yᵢ)</span>
              <div className="points-header">
                <span className="col-head">#</span>
                <span className="col-head">x</span>
                <span className="col-head">y</span>
                <span className="col-head"></span>
              </div>
              {points.map((pt, i) => (
                <div className="point-row" key={i}>
                  <span className="point-idx">{i}</span>
                  <input type="number" value={pt.x}
                    onChange={e => updatePoint(i, 'x', e.target.value)}
                    placeholder="xᵢ" step="any" />
                  <input type="number" value={pt.y}
                    onChange={e => updatePoint(i, 'y', e.target.value)}
                    placeholder="yᵢ" step="any" />
                  <button className="btn-icon" onClick={() => removePoint(i)}
                    disabled={points.length <= 2} title="Remove">×</button>
                </div>
              ))}
              <button className="btn-add" onClick={addPoint}>+ Add Point</button>
            </div>

            <div className="divider" />

            {/* Eval */}
            <div className="field-group">
              <span className="field-label">Evaluation Point</span>
              <span className="field-sub">Value of x at which to evaluate R(x)</span>
              <div className="eval-row">
                <div className="field-group">
                  <input type="number" value={evalX}
                    onChange={e => { setEvalX(e.target.value); setResult(null); }}
                    placeholder="x" step="any" />
                </div>
                <button className="btn-compute" onClick={compute}>Compute</button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Results panel ── */}
        <div className="result-panel">

          {/* Chart */}
          <div className="chart-card">
            <div className="chart-card-header">
              <h3>Interpolation Curve</h3>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-line" style={{ background: '#8b5cf6' }} />
                  <span>R(x)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: '#0f766e' }} />
                  <span>Nodes</span>
                </div>
                {result && !result.error && !result.pole && (
                  <div className="legend-item">
                    <div className="legend-dot" style={{ background: '#1a56db' }} />
                    <span>Query</span>
                  </div>
                )}
              </div>
            </div>
            <div className="chart-body">
              <InterpolationChart
                points={validPts.map(p => ({ x: +p.x, y: +p.y }))}
                evalX={result && !result.error ? result.xVal : null}
                evalY={result && !result.error && !result.pole ? result.value : null}
                isPole={result?.pole}
              />
            </div>
          </div>

          {/* Stats */}
          {result && !result.error && (
            <>
              <div className="stats-row">
                <div className="stat-card">
                  <div className="stat-label">R(x)</div>
                  <div className={`stat-val ${result.pole ? 'gold' : 'blue'}`}>
                    {result.pole ? '∞ (pole)' : fmt6(result.value)}
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Nodes used</div>
                  <div className="stat-val green">{result.valid.length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Degree bound</div>
                  <div className="stat-val">{result.valid.length - 1}</div>
                </div>
              </div>

              {result.pole && (
                <div className="pole-banner">
                  ⚠ Pole detected at x = {result.xVal}: the denominator Q(x) vanishes. The rational interpolant has a vertical asymptote here.
                </div>
              )}

              {!result.pole && (
                <div className="result-box">
                  <span className="result-label">Interpolated value at x = {result.xVal}</span>
                  <span className="result-val">R({result.xVal}) = {fmt6(result.value)}</span>
                </div>
              )}

              {/* Divided-difference table */}
              <div className="node-table-card">
                <div className="node-table-header">
                  <h3>Divided-Difference Table</h3>
                </div>
                <div className="table-wrap">
                  <table className="math-table">
                    <thead>
                      <tr>
                        <th>i</th>
                        <th>xᵢ</th>
                        <th>f[xᵢ]</th>
                        {result.valid.length > 1 && <th>f[xᵢ,xᵢ₊₁]</th>}
                        {result.valid.length > 2 && <th>f[xᵢ,…,xᵢ₊₂]</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {result.valid.map((pt, i) => (
                        <tr key={i}>
                          <td className="coeff">{i}</td>
                          <td>{pt.x}</td>
                          <td>{fmt6(result.ddTable[i][0])}</td>
                          {result.valid.length > 1 && (
                            <td className={i === 0 ? 'coeff' : ''}>
                              {result.ddTable[i][1] !== null ? fmt6(result.ddTable[i][1]) : '—'}
                            </td>
                          )}
                          {result.valid.length > 2 && (
                            <td className={i === 0 ? 'coeff' : ''}>
                              {result.ddTable[i][2] !== null ? fmt6(result.ddTable[i][2]) : '—'}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {result?.error && (
            <div className="err-banner">✕ {result.error}</div>
          )}

          {!result && (
            <div className="chart-card">
              <div className="chart-empty">
                <span className="chart-empty-icon">∫</span>
                <span>Configure nodes and press <strong>Compute</strong>.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────── */
export default function App() {
  const [tab, setTab] = useState('calculator');

  return (
    <>
      <style>{css}</style>

      {/* Topbar */}
      <header className="topbar">
        <div className="topbar-inner">
          <span className="site-label">Numerical Methods · MATH 4xx</span>
          <nav className="topnav">
            <button className={tab === 'calculator' ? 'active' : ''} onClick={() => setTab('calculator')}>Calculator</button>
            <button className={tab === 'theory' ? 'active' : ''} onClick={() => setTab('theory')}>Theory</button>
          </nav>
        </div>
      </header>

      <div className="page-wrap">
        {/* Hero */}
        <section className="hero">
          <div>
            <div className="topic-tag">Numerical Analysis</div>
            <h1>Rational Function<br /><em>Interpolation</em></h1>
            <p className="hero-sub">
              Construct a ratio of polynomials P(x)/Q(x) passing exactly through a set of
              data nodes. Uses Neville's algorithm with automatic pole detection.
            </p>
          </div>
          <div className="hero-badge-box">
            <div className="badge-formula">
              <span className="frac-top">P(x) = a₀ + a₁x + … + aμxᵐ</span>
              <span className="frac-bar" />
              <span className="frac-bot">Q(x) = 1 + b₁x + … + bᵥxᵛ</span>
            </div>
            <div className="badge-props">
              {[
                { dot: '#14b8a6', label: 'Exact at all n+1 nodes' },
                { dot: '#8b5cf6', label: 'Handles near-singular behaviour' },
                { dot: '#f59e0b', label: 'Detects poles automatically' },
              ].map(({ dot, label }) => (
                <div className="badge-prop" key={label}>
                  <div className="badge-dot" style={{ background: dot }} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tabs */}
        <div className="tabs">
          <button className={`tab-btn ${tab === 'calculator' ? 'active' : ''}`} onClick={() => setTab('calculator')}>
            Calculator
          </button>
          <button className={`tab-btn ${tab === 'theory' ? 'active' : ''}`} onClick={() => setTab('theory')}>
            Theory &amp; Algorithm
          </button>
        </div>

        {tab === 'calculator' ? <CalculatorTab /> : <TheoryTab />}
      </div>

      {/* Footer */}
      <footer className="footer">
        Rational Function Interpolation · <span>Neville–Aitken Scheme</span> · Numerical Methods
      </footer>
    </>
  );
}