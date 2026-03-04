import { useState, useEffect, useRef } from "react";

const cars = [
  {
    id: 1,
    name: "Mazda RX-7",
    variant: "Spirit R Type-A '02",
    category: "Street",
    pp: 487,
    drive: "FR",
    power: 280,
    weight: 1270,
    torque: 314,
    color: "#c0392b",
    accent: "#e74c3c",
  },
  {
    id: 2,
    name: "Nissan GT-R",
    variant: "NISMO '17",
    category: "Sport",
    pp: 591,
    drive: "4WD",
    power: 600,
    weight: 1720,
    torque: 652,
    color: "#2c3e50",
    accent: "#3498db",
  },
  {
    id: 3,
    name: "Toyota GR86",
    variant: "RZ '21",
    category: "Street",
    pp: 392,
    drive: "FR",
    power: 235,
    weight: 1270,
    torque: 250,
    color: "#1a1a2e",
    accent: "#e8c84a",
  },
  {
    id: 4,
    name: "Porsche 911",
    variant: "GT3 RS '22",
    category: "Race",
    pp: 654,
    drive: "RR",
    power: 525,
    weight: 1430,
    torque: 465,
    color: "#0a2a0a",
    accent: "#2ecc71",
  },
];

const StatBar = ({ label, value, max, unit, accent, delay }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth((value / max) * 100), delay);
    return () => clearTimeout(t);
  }, [value, max, delay]);

  return (
    <div style={{ marginBottom: "14px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "5px",
          fontFamily: "'DM Mono', monospace",
          fontSize: "10px",
          letterSpacing: "0.12em",
          color: "rgba(255,255,255,0.45)",
          textTransform: "uppercase",
        }}
      >
        <span>{label}</span>
        <span style={{ color: "rgba(255,255,255,0.8)" }}>
          {value}
          <span style={{ opacity: 0.5, marginLeft: 2 }}>{unit}</span>
        </span>
      </div>
      <div
        style={{
          height: "2px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: `linear-gradient(90deg, ${accent}99, ${accent})`,
            transition: "width 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
            borderRadius: "2px",
          }}
        />
      </div>
    </div>
  );
};

const TachometerNeedle = ({ pp, accent }) => {
  const angle = -135 + (pp / 700) * 270;
  return (
    <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%" }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Track */}
      <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

      {/* Arc track */}
      <path
        d="M 17.5 82.5 A 48 48 0 1 1 102.5 82.5"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Arc fill */}
      <path
        d="M 17.5 82.5 A 48 48 0 1 1 102.5 82.5"
        fill="none"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={`${(pp / 700) * 301} 301`}
        style={{ filter: `drop-shadow(0 0 4px ${accent})`, transition: "stroke-dasharray 1s cubic-bezier(0.16,1,0.3,1)" }}
      />

      {/* Tick marks */}
      {Array.from({ length: 15 }).map((_, i) => {
        const a = (-135 + i * 270 / 14) * (Math.PI / 180);
        const r1 = 44, r2 = i % 7 === 0 ? 36 : 40;
        return (
          <line
            key={i}
            x1={60 + r1 * Math.cos(a)} y1={60 + r1 * Math.sin(a)}
            x2={60 + r2 * Math.cos(a)} y2={60 + r2 * Math.sin(a)}
            stroke={i % 7 === 0 ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.15)"}
            strokeWidth={i % 7 === 0 ? "1.5" : "0.75"}
          />
        );
      })}

      {/* Needle */}
      <g
        style={{
          transform: `rotate(${angle}deg)`,
          transformOrigin: "60px 60px",
          transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <line x1="60" y1="60" x2="60" y2="18" stroke={accent} strokeWidth="1.5" strokeLinecap="round" filter="url(#glow)" />
        <line x1="60" y1="60" x2="60" y2="68" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Center pip */}
      <circle cx="60" cy="60" r="4" fill={accent} style={{ filter: `drop-shadow(0 0 6px ${accent})` }} />
      <circle cx="60" cy="60" r="2" fill="#0a0a0f" />

      {/* PP Label */}
      <text x="60" y="80" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="14" fontFamily="'DM Mono', monospace" fontWeight="600">{pp}</text>
      <text x="60" y="90" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="'DM Mono', monospace" letterSpacing="2">PP</text>
    </svg>
  );
};

export default function CarSelector() {
  const [selected, setSelected] = useState(0);
  const [prev, setPrev] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const car = cars[selected];

  const handleSelect = (i) => {
    if (i === selected || transitioning) return;
    setTransitioning(true);
    setPrev(selected);
    setTimeout(() => {
      setSelected(i);
      setTransitioning(false);
      setPrev(null);
    }, 280);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #07070d; }
        .card-hover { transition: all 0.2s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-2px); }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: "#07070d",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Subtle noise texture overlay */}
        <div style={{
          position: "fixed", inset: 0, opacity: 0.025, pointerEvents: "none",
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }} />

        <div style={{ width: "100%", maxWidth: "860px" }}>

          {/* Header */}
          <div style={{ marginBottom: "36px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div>
              <div style={{
                fontFamily: "'DM Mono', monospace", fontSize: "9px", letterSpacing: "0.3em",
                color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: "8px"
              }}>
                Gran Turismo · Garage
              </div>
              <h1 style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 6vw, 56px)",
                color: "white", letterSpacing: "0.06em", lineHeight: 1,
              }}>
                Car Select
              </h1>
            </div>
            <div style={{
              fontFamily: "'DM Mono', monospace", fontSize: "10px",
              color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em",
            }}>
              {cars.length} vehicles
            </div>
          </div>

          {/* Main Layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>

            {/* Left: Car list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {cars.map((c, i) => (
                <div
                  key={c.id}
                  className="card-hover"
                  onClick={() => handleSelect(i)}
                  style={{
                    padding: "16px 20px",
                    border: `1px solid ${i === selected ? c.accent + "55" : "rgba(255,255,255,0.06)"}`,
                    borderLeft: `3px solid ${i === selected ? c.accent : "transparent"}`,
                    borderRadius: "4px",
                    background: i === selected
                      ? `linear-gradient(135deg, ${c.color}22, rgba(255,255,255,0.02))`
                      : "rgba(255,255,255,0.02)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {i === selected && (
                    <div style={{
                      position: "absolute", inset: 0, opacity: 0.04,
                      background: `radial-gradient(ellipse at 0% 50%, ${c.accent}, transparent 70%)`,
                    }} />
                  )}
                  <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center"
                  }}>
                    <div>
                      <div style={{
                        fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px",
                        letterSpacing: "0.06em", color: i === selected ? "white" : "rgba(255,255,255,0.5)",
                        transition: "color 0.3s",
                      }}>
                        {c.name}
                      </div>
                      <div style={{
                        fontFamily: "'DM Mono', monospace", fontSize: "9px",
                        color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em",
                        marginTop: "2px",
                      }}>
                        {c.variant}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{
                        fontFamily: "'DM Mono', monospace", fontSize: "11px",
                        color: i === selected ? c.accent : "rgba(255,255,255,0.2)",
                        letterSpacing: "0.05em",
                      }}>
                        {c.drive}
                      </div>
                      <div style={{
                        fontFamily: "'DM Mono', monospace", fontSize: "9px",
                        color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em",
                        marginTop: "2px",
                      }}>
                        {c.category.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Stats panel */}
            <div
              style={{
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "4px",
                background: "rgba(255,255,255,0.015)",
                padding: "24px",
                opacity: transitioning ? 0 : 1,
                transform: transitioning ? "translateY(6px)" : "translateY(0)",
                transition: "opacity 0.28s ease, transform 0.28s ease",
              }}
            >
              {/* Tachometer */}
              <div style={{ width: "120px", margin: "0 auto 24px" }}>
                <TachometerNeedle pp={car.pp} accent={car.accent} />
              </div>

              {/* Car name */}
              <div style={{ marginBottom: "24px", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "16px" }}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px",
                  letterSpacing: "0.08em", color: "white",
                }}>
                  {car.name}
                </div>
                <div style={{
                  fontFamily: "'DM Mono', monospace", fontSize: "9px",
                  color: car.accent, letterSpacing: "0.15em", marginTop: "2px",
                }}>
                  {car.variant}
                </div>
              </div>

              {/* Stats */}
              <StatBar label="Power" value={car.power} max={700} unit="hp" accent={car.accent} delay={50} />
              <StatBar label="Torque" value={car.torque} max={800} unit="Nm" accent={car.accent} delay={120} />
              <StatBar label="Weight" value={car.weight} max={2000} unit="kg" accent={car.accent} delay={190} />

              {/* Tags */}
              <div style={{ display: "flex", gap: "8px", marginTop: "20px", flexWrap: "wrap" }}>
                {[car.drive, car.category, `${car.pp} PP`].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "9px",
                      letterSpacing: "0.15em",
                      color: car.accent,
                      border: `1px solid ${car.accent}40`,
                      borderRadius: "2px",
                      padding: "4px 8px",
                      textTransform: "uppercase",
                      background: `${car.accent}0a`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Select button */}
              <button
                style={{
                  marginTop: "20px",
                  width: "100%",
                  padding: "12px",
                  background: `linear-gradient(135deg, ${car.accent}22, ${car.accent}11)`,
                  border: `1px solid ${car.accent}55`,
                  borderRadius: "3px",
                  color: car.accent,
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "16px",
                  letterSpacing: "0.15em",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={e => {
                  e.target.style.background = `linear-gradient(135deg, ${car.accent}44, ${car.accent}22)`;
                  e.target.style.borderColor = car.accent;
                }}
                onMouseLeave={e => {
                  e.target.style.background = `linear-gradient(135deg, ${car.accent}22, ${car.accent}11)`;
                  e.target.style.borderColor = `${car.accent}55`;
                }}
              >
                Select Vehicle
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
