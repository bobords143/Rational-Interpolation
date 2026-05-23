export default function CurveChart({ curve, dataPoints, evalPoint }) {
  if (!curve || curve.length < 2) return null

  const W = 760, H = 280
  const PAD = { top: 20, right: 20, bottom: 40, left: 52 }
  const PW = W - PAD.left - PAD.right
  const PH = H - PAD.top - PAD.bottom

  const allY = [...curve.map(p => p.y), ...dataPoints.map(p => p.y)]
  const allX = [...curve.map(p => p.x), ...dataPoints.map(p => p.x)]

  const xMin = Math.min(...allX)
  const xMax = Math.max(...allX)
  const yMin = Math.min(...allY)
  const yMax = Math.max(...allY)
  const yPad = (yMax - yMin) * 0.12 || 1
  const xPad = (xMax - xMin) * 0.02 || 0.5

  const sx = x => PAD.left + ((x - xMin + xPad) / (xMax - xMin + 2 * xPad)) * PW
  const sy = y => PAD.top + PH - ((y - yMin + yPad) / (yMax - yMin + 2 * yPad)) * PH

  const pathD = curve.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ')

  // Axis ticks
  const xTicks = 6
  const yTicks = 5

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <defs>
        <clipPath id="plot-clip">
          <rect x={PAD.left} y={PAD.top} width={PW} height={PH} />
        </clipPath>
      </defs>

      {/* Grid lines */}
      {Array.from({ length: yTicks }).map((_, i) => {
        const frac = i / (yTicks - 1)
        const yv = yMin - yPad + frac * (yMax - yMin + 2 * yPad)
        const yp = sy(yv)
        return (
          <g key={i}>
            <line x1={PAD.left} y1={yp} x2={PAD.left + PW} y2={yp} stroke="#e8e8e0" strokeWidth="1" />
            <text x={PAD.left - 6} y={yp + 4} textAnchor="end" fill="#6b6b8a" fontSize="10" fontFamily="IBM Plex Mono">
              {parseFloat(yv.toFixed(3))}
            </text>
          </g>
        )
      })}
      {Array.from({ length: xTicks }).map((_, i) => {
        const frac = i / (xTicks - 1)
        const xv = xMin - xPad + frac * (xMax - xMin + 2 * xPad)
        const xp = sx(xv)
        return (
          <g key={i}>
            <line x1={xp} y1={PAD.top} x2={xp} y2={PAD.top + PH} stroke="#e8e8e0" strokeWidth="1" />
            <text x={xp} y={PAD.top + PH + 16} textAnchor="middle" fill="#6b6b8a" fontSize="10" fontFamily="IBM Plex Mono">
              {parseFloat(xv.toFixed(2))}
            </text>
          </g>
        )
      })}

      {/* Axes */}
      <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + PH} stroke="#d4d4c8" strokeWidth="1" />
      <line x1={PAD.left} y1={PAD.top + PH} x2={PAD.left + PW} y2={PAD.top + PH} stroke="#d4d4c8" strokeWidth="1" />

      {/* Axis labels */}
      <text x={PAD.left + PW / 2} y={H - 4} textAnchor="middle" fill="#6b6b8a" fontSize="11" fontFamily="IBM Plex Sans">x</text>
      <text x={14} y={PAD.top + PH / 2} textAnchor="middle" fill="#6b6b8a" fontSize="11" fontFamily="IBM Plex Sans"
        transform={`rotate(-90, 14, ${PAD.top + PH / 2})`}>R(x)</text>

      {/* Curve */}
      <path d={pathD} fill="none" stroke="#2563c7" strokeWidth="2" clipPath="url(#plot-clip)" strokeLinejoin="round" />

      {/* Data points */}
      {dataPoints.map((p, i) => (
        <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r="5"
          fill="#fff" stroke="#1a1a2e" strokeWidth="1.5" clipPath="url(#plot-clip)" />
      ))}

      {/* Evaluated point */}
      {evalPoint && !isNaN(evalPoint.y) && isFinite(evalPoint.y) && (
        <circle cx={sx(evalPoint.x)} cy={sy(evalPoint.y)} r="6"
          fill="#059669" stroke="#fff" strokeWidth="2" clipPath="url(#plot-clip)" />
      )}

      {/* Legend */}
      <g transform={`translate(${PAD.left + 10}, ${PAD.top + 8})`}>
        <line x1="0" y1="6" x2="20" y2="6" stroke="#2563c7" strokeWidth="2" />
        <text x="26" y="10" fill="#3d3d5c" fontSize="10" fontFamily="IBM Plex Sans">R(x) interpolant</text>
        <circle cx="80" cy="6" r="4" fill="#fff" stroke="#1a1a2e" strokeWidth="1.5" transform="translate(80,0)" />
        <text x="170" y="10" fill="#3d3d5c" fontSize="10" fontFamily="IBM Plex Sans">data nodes</text>
        {evalPoint && <circle cx="230" cy="6" r="5" fill="#059669" stroke="#fff" strokeWidth="1.5" transform="translate(80,0)" />}
        {evalPoint && <text x="330" y="10" fill="#3d3d5c" fontSize="10" fontFamily="IBM Plex Sans">R(x*)</text>}
      </g>
    </svg>
  )
}
