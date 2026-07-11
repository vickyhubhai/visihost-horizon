import { motion } from "framer-motion";

// Stylized SVG globe with rotating latitude/longitude and node pings.
export function Globe({ size = 380 }: { size?: number }) {
  const r = size / 2 - 4;
  const cx = size / 2;
  const cy = size / 2;

  const nodes = [
    { x: 0.32, y: 0.42, label: "IN" },
    { x: 0.55, y: 0.5, label: "SG" },
    { x: 0.72, y: 0.55, label: "JP" },
    { x: 0.8, y: 0.7, label: "AU" },
    { x: 0.15, y: 0.38, label: "DE" },
    { x: 0.12, y: 0.42, label: "UK" },
    { x: 0.14, y: 0.44, label: "FR" },
    { x: 0.85, y: 0.42, label: "US" },
    { x: 0.9, y: 0.36, label: "CA" },
  ];

  return (
    <div className="relative w-full max-w-full aspect-square" style={{ maxWidth: size }}>
      <div className="absolute inset-0 rounded-full blur-3xl opacity-70" style={{ background: "var(--grad-brand-soft)" }} />
      <motion.svg
        viewBox={`0 0 ${size} ${size}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        className="relative block max-w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <radialGradient id="globeFill" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="oklch(0.72 0.19 220 / 0.25)" />
            <stop offset="70%" stopColor="oklch(0.18 0.03 265 / 0.4)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <linearGradient id="ringStroke" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.19 220 / 0.5)" />
            <stop offset="100%" stopColor="oklch(0.68 0.22 295 / 0.5)" />
          </linearGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill="url(#globeFill)" stroke="url(#ringStroke)" strokeWidth="1" />
        {/* longitudes */}
        {[0.2, 0.4, 0.6, 0.8].map((f, i) => (
          <ellipse key={"lon" + i} cx={cx} cy={cy} rx={r * f} ry={r} fill="none" stroke="oklch(1 0 0 / 0.08)" />
        ))}
        {/* latitudes */}
        {[-0.6, -0.3, 0, 0.3, 0.6].map((f, i) => (
          <ellipse key={"lat" + i} cx={cx} cy={cy} rx={r} ry={r * (1 - Math.abs(f))} fill="none" stroke="oklch(1 0 0 / 0.08)" transform={`translate(0 ${f * r * 0.6})`} />
        ))}
      </motion.svg>

      {/* Node overlays (do not rotate) */}
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0">
        {nodes.map((n, i) => {
          const px = n.x * size;
          const py = n.y * size;
          return (
            <g key={i}>
              <circle cx={px} cy={py} r="6" fill="oklch(0.72 0.19 220)" opacity="0.35">
                <animate attributeName="r" values="6;18;6" dur="2.6s" repeatCount="indefinite" begin={`${i * 0.25}s`} />
                <animate attributeName="opacity" values="0.5;0;0.5" dur="2.6s" repeatCount="indefinite" begin={`${i * 0.25}s`} />
              </circle>
              <circle cx={px} cy={py} r="3" fill="oklch(0.9 0.15 220)" />
            </g>
          );
        })}
        {/* connecting arcs */}
        {nodes.slice(1).map((n, i) => {
          const p0 = nodes[0];
          const x1 = p0.x * size, y1 = p0.y * size;
          const x2 = n.x * size, y2 = n.y * size;
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 30;
          return (
            <path
              key={"arc" + i}
              d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
              fill="none"
              stroke="url(#ringStroke)"
              strokeWidth="1"
              className="animate-dash"
              opacity="0.6"
            />
          );
        })}
      </svg>
    </div>
  );
}
