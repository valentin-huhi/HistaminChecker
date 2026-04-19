// Gauge — 270°-Ring mit animiertem Füllstand und sanfter Farbinterpolation (Ampel)
const { useEffect, useState, useRef } = React;

// Farb-Stopps: grün → gelbgrün → orange → rot
function lerp(a, b, t) { return a + (b - a) * t; }
function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToCss([r,g,b]) { return `rgb(${r|0}, ${g|0}, ${b|0})`; }
function mixHex(h1, h2, t) {
  const a = hexToRgb(h1), b = hexToRgb(h2);
  return rgbToCss([lerp(a[0],b[0],t), lerp(a[1],b[1],t), lerp(a[2],b[2],t)]);
}

// Ampelfarben: ohne=grün, niedrig=gelb, mittel=orange, hoch=rot
const STOPS = ["#2E9D5B", "#E6C72A", "#E88A2C", "#D94A3D"];
function colorForT(t) {
  // t in [0,1] → segment 0..3
  if (t <= 0) return STOPS[0];
  if (t >= 1) return STOPS[3];
  const seg = t * 3;
  const i = Math.floor(seg);
  const f = seg - i;
  return mixHex(STOPS[i], STOPS[i+1], f);
}

function useAnimatedValue(target, duration = 1100) {
  const [v, setV] = useState(0);
  const startRef = useRef(null);
  const fromRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    startRef.current = performance.now();
    fromRef.current = v;
    const step = (now) => {
      const elapsed = now - startRef.current;
      const t = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - t, 3); // cubic out
      const cur = fromRef.current + (target - fromRef.current) * ease;
      setV(cur);
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return v;
}

function Gauge({ level, size = 340, strokeWidth = 22, labels = ["ohne","niedrig","mittel","hoch"] }) {
  // level: 0..3 → t: 0..1
  const t = level / 3;
  const animT = useAnimatedValue(t, 1100);

  const r = size / 2 - strokeWidth / 2 - 28;
  const cx = size / 2;
  const cy = size / 2;

  // 270° Bogen: startet bei 135° (unten-links), endet bei 45° (unten-rechts)
  const startAngle = 135;
  const endAngle = 135 + 270;
  const totalLen = 2 * Math.PI * r * (270 / 360);

  const polar = (angle) => {
    const rad = (angle - 90) * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };

  // Pfad des 270°-Bogens
  const [sx, sy] = polar(startAngle);
  const [ex, ey] = polar(endAngle);
  const largeArc = 1;
  const arcPath = `M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey}`;

  // Tick-Positionen (4 Stufen → 4 Marker bei 0, 1/3, 2/3, 1)
  const ticks = [0, 1/3, 2/3, 1].map((f, i) => {
    const a = startAngle + 270 * f;
    const rad = (a - 90) * Math.PI / 180;
    const rr = r + strokeWidth / 2 + 22;
    return {
      x: cx + rr * Math.cos(rad),
      y: cy + rr * Math.sin(rad),
      label: labels[i],
      idx: i,
      color: colorForT(f)
    };
  });

  const displayColor = colorForT(animT);

  return (
    <div className="gauge-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="gaugeGradient" gradientUnits="userSpaceOnUse" x1={cx - r} y1={cy} x2={cx + r} y2={cy}>
            <stop offset="0%" stopColor={STOPS[0]} />
            <stop offset="33%" stopColor={STOPS[1]} />
            <stop offset="66%" stopColor={STOPS[2]} />
            <stop offset="100%" stopColor={STOPS[3]} />
          </linearGradient>
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Track (grau) */}
        <path
          d={arcPath}
          fill="none"
          stroke="#EDEEEA"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Füllung: Verlauf grün → gelb → orange → rot, je nach Level */}
        {Array.from({ length: 96 }).map((_, si) => {
          const segCount = 96;
          const t0 = si / segCount;
          const t1 = (si + 1) / segCount;
          if (t0 >= animT) return null;
          const tEnd = Math.min(t1, animT);
          const dashStart = totalLen * t0;
          const dashLen = totalLen * (tEnd - t0);
          const overlap = 0.6;
          return (
            <path
              key={si}
              d={arcPath}
              fill="none"
              stroke={colorForT((t0 + tEnd) / 2)}
              strokeWidth={strokeWidth}
              strokeLinecap="butt"
              strokeDasharray={`0 ${dashStart} ${dashLen + overlap} ${totalLen}`}
            />
          );
        })}

        {/* Runde Kappe am Ende des Füllstands */}
        {animT > 0.001 && (
          <path
            d={arcPath}
            fill="none"
            stroke={colorForT(animT)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`0 ${Math.max(0, totalLen * animT - 0.5)} 0.5 ${totalLen}`}
          />
        )}

        {/* Status-Punkt: Marker am Ende des Füllstands */}
        {(() => {
          const markerAngle = startAngle + 270 * animT;
          const rad = (markerAngle - 90) * Math.PI / 180;
          const mx = cx + Math.cos(rad) * r;
          const my = cy + Math.sin(rad) * r;
          const markerColor = colorForT(animT);
          return (
            <g>
              <circle cx={mx} cy={my} r={strokeWidth / 2 + 4} fill="#fff" />
              <circle cx={mx} cy={my} r={strokeWidth / 2 + 1} fill={markerColor} />
              <circle cx={mx} cy={my} r={4} fill="#fff" />
            </g>
          );
        })()}

        {/* Ticks */}
        {ticks.map((tk, i) => (
          <g key={i}>
            <text
              x={tk.x}
              y={tk.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="12"
              fontWeight={level === i ? 600 : 500}
              fill={level === i ? tk.color : "#8A8F85"}
              style={{ transition: "fill 300ms" }}
            >
              {tk.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Center readout */}
      <div className="gauge-center">
        <div className="gauge-level-dot" style={{ background: displayColor }} />
        <div className="gauge-level-label" style={{ color: displayColor }}>
          {labels[level]}
        </div>
      </div>
    </div>
  );
}

window.Gauge = Gauge;
window.colorForT = colorForT;
