const TINY = 1e-30

export function rationalInterp(xs, ys, x) {
  const n = xs.length
  const c = [...ys]
  const d = [...ys]

  let ns = 0
  let dmin = Math.abs(x - xs[0])
  for (let i = 1; i < n; i++) {
    const diff = Math.abs(x - xs[i])
    if (diff < dmin) { dmin = diff; ns = i }
  }

  if (dmin === 0) return { value: ys[ns], error: 0 }

  let y = ys[ns]
  ns--

  for (let m = 1; m < n; m++) {
    for (let i = 0; i < n - m; i++) {
      const w = c[i + 1] - d[i]
      const h = xs[i + m] - x
      const t = (xs[i] - x) * d[i] / h
      const dd = t - c[i + 1]
      if (Math.abs(dd) < TINY) return { value: NaN, error: NaN, pole: true }
      d[i] = c[i + 1] * w / dd
      c[i] = t * w / dd
    }
    const dy = 2 * (ns + 1) < n - m ? c[ns + 1] : d[ns--]
    y += dy
  }

  return { value: y, error: Math.abs(d[0]) }
}

export function buildDDTable(xs, ys) {
  const n = xs.length
  // rows[i][j] = rational divided diff of order j starting at index i
  const table = Array.from({ length: n }, (_, i) => Array(n).fill(null))
  for (let i = 0; i < n; i++) table[i][0] = ys[i]

  // Use same Bulirsch-Stoer scheme but track the full table
  // For display, we show the c-array at each level
  const c = [...ys]
  const d = [...ys]
  for (let m = 1; m < n; m++) {
    for (let i = 0; i < n - m; i++) {
      const w = c[i + 1] - d[i]
      const h = xs[i + m] - xs[i]
      if (Math.abs(h) < TINY) continue
      const t = xs[i] * d[i] / h // simplified display approx
      const num = (xs[i] - xs[i + m])
      const dd = d[i] - c[i + 1]
      if (Math.abs(dd) < TINY) { table[i][m] = Infinity; continue }
      d[i] = c[i + 1] * w / dd
      c[i] = (xs[i] - xs[i + m]) / xs[i + m] * w / dd
      table[i][m] = parseFloat(c[i].toFixed(6))
    }
  }
  return table
}

export function generateCurve(xs, ys, pts = 300) {
  if (xs.length < 2) return []
  const xMin = Math.min(...xs)
  const xMax = Math.max(...xs)
  const pad = (xMax - xMin) * 0.2
  const start = xMin - pad
  const end = xMax + pad
  const result = []
  for (let i = 0; i < pts; i++) {
    const xi = start + (i / (pts - 1)) * (end - start)
    const { value } = rationalInterp(xs, ys, xi)
    if (!isNaN(value) && isFinite(value) && Math.abs(value) < 1e8) {
      result.push({ x: xi, y: value })
    }
  }
  return result
}

export function fmt(v, d = 6) {
  if (v === null || v === undefined) return '—'
  if (isNaN(v)) return 'NaN'
  if (!isFinite(v)) return v > 0 ? '+∞' : '−∞'
  return parseFloat(v.toFixed(d)).toString()
}
