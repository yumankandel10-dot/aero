import './QuadcopterBlueprint.css';

function QuadcopterBlueprint() {
  const rotors = [
    {
      id: 'M2',
      cx: 185,
      cy: 120,
      spin: 'CW',
      labelX: 52,
      labelY: 56,
      lineEndX: 118,
      lineEndY: 82,
      anchor: 'start',
    },
    {
      id: 'M1',
      cx: 495,
      cy: 120,
      spin: 'CCW',
      labelX: 628,
      labelY: 56,
      lineEndX: 562,
      lineEndY: 82,
      anchor: 'end',
    },
    {
      id: 'M3',
      cx: 185,
      cy: 360,
      spin: 'CCW',
      labelX: 52,
      labelY: 428,
      lineEndX: 118,
      lineEndY: 398,
      anchor: 'start',
    },
    {
      id: 'M4',
      cx: 495,
      cy: 360,
      spin: 'CW',
      labelX: 628,
      labelY: 428,
      lineEndX: 562,
      lineEndY: 398,
      anchor: 'end',
    },
  ];

  return (
    <div className="blueprint-frame blueprint-grid corner-ticks">
      <div className="blueprint-frame__bar">
        <span className="blueprint-frame__tag">CONCEPT WIREFRAME // QUADCOPTER TOP VIEW</span>
        <span className="blueprint-frame__coords font-terminal">X:000 Y:000 Z:000</span>
      </div>

      <div className="blueprint-frame__svg-wrap">
        <svg
          viewBox="0 0 680 480"
          className="blueprint-svg"
          role="img"
          aria-label="Illustrative wireframe diagram of an X-configuration quadcopter showing four rotors, central flight controller bay, battery bay, and forward optical camera"
        >
          {/* Calibration border frame */}
          <rect
            x="16"
            y="16"
            width="648"
            height="448"
            fill="none"
            stroke="#31596D"
            strokeWidth="1"
          />

          {/* Top & Bottom ruler ticks */}
          {Array.from({ length: 17 }).map((_, i) => {
            const x = 36 + i * 38;
            return (
              <g key={`tick-x-${i}`}>
                <line x1={x} y1="16" x2={x} y2={i % 4 === 0 ? 24 : 20} stroke="#4A91AE" strokeWidth="1" />
                <line x1={x} y1="464" x2={x} y2={i % 4 === 0 ? 456 : 460} stroke="#4A91AE" strokeWidth="1" />
              </g>
            );
          })}

          {/* Left & Right ruler ticks */}
          {Array.from({ length: 11 }).map((_, i) => {
            const y = 40 + i * 40;
            return (
              <g key={`tick-y-${i}`}>
                <line x1="16" y1={y} x2={i % 2 === 0 ? 24 : 20} y2={y} stroke="#4A91AE" strokeWidth="1" />
                <line x1="664" y1={y} x2={i % 2 === 0 ? 656 : 660} y2={y} stroke="#4A91AE" strokeWidth="1" />
              </g>
            );
          })}

          {/* Primary Coordinate Axes & Diagonal Construction Lines */}
          <line x1="340" y1="24" x2="340" y2="456" stroke="#31596D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="24" y1="240" x2="656" y2="240" stroke="#31596D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="130" y1="78" x2="550" y2="402" stroke="rgba(74, 145, 174, 0.25)" strokeWidth="1" strokeDasharray="2 4" />
          <line x1="550" y1="78" x2="130" y2="402" stroke="rgba(74, 145, 174, 0.25)" strokeWidth="1" strokeDasharray="2 4" />

          {/* Concentric Reference Rings */}
          <circle cx="340" cy="240" r="88" fill="none" stroke="rgba(74, 145, 174, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="340" cy="240" r="148" fill="none" stroke="rgba(74, 145, 174, 0.22)" strokeWidth="1" />
          <circle cx="340" cy="240" r="206" fill="none" stroke="rgba(49, 89, 109, 0.45)" strokeWidth="1" strokeDasharray="6 4" />

          {/* Forward Heading Vector (+X) */}
          <polygon points="340,34 334,46 346,46" fill="#9EEAFF" />
          <text x="352" y="44" fill="#9EEAFF" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.5">
            FWD (+X)
          </text>

          {/* X-Frame Dual-Wall Wireframe Arms */}
          <polygon
            points="178,128 192,112 320,210 306,226"
            fill="#0C1C29"
            stroke="#9EEAFF"
            strokeWidth="1.2"
          />
          <line x1="194" y1="126" x2="306" y2="212" stroke="#68B2CE" strokeWidth="1" strokeDasharray="3 3" />

          <polygon
            points="488,112 502,128 374,226 360,210"
            fill="#0C1C29"
            stroke="#9EEAFF"
            strokeWidth="1.2"
          />
          <line x1="486" y1="126" x2="374" y2="212" stroke="#68B2CE" strokeWidth="1" strokeDasharray="3 3" />

          <polygon
            points="178,352 192,368 320,270 306,254"
            fill="#0C1C29"
            stroke="#9EEAFF"
            strokeWidth="1.2"
          />
          <line x1="194" y1="354" x2="306" y2="268" stroke="#68B2CE" strokeWidth="1" strokeDasharray="3 3" />

          <polygon
            points="488,368 502,352 374,254 360,270"
            fill="#0C1C29"
            stroke="#9EEAFF"
            strokeWidth="1.2"
          />
          <line x1="486" y1="354" x2="374" y2="268" stroke="#68B2CE" strokeWidth="1" strokeDasharray="3 3" />

          {/* Central Fuselage & Avionics Stack */}
          <polygon
            points="310,168 370,168 386,184 386,296 370,312 310,312 294,296 294,184"
            fill="#081722"
            stroke="#9EEAFF"
            strokeWidth="1.5"
          />
          <rect x="306" y="186" width="68" height="108" fill="#0C1C29" stroke="#68B2CE" strokeWidth="1" />
          <rect x="316" y="206" width="48" height="48" fill="#050B12" stroke="#9EEAFF" strokeWidth="1.1" />
          <rect x="328" y="218" width="24" height="24" fill="none" stroke="#68B2CE" strokeWidth="1" />
          <circle cx="340" cy="240" r="3" fill="#9EEAFF" />

          {/* Battery Bay Wireframe Outline */}
          <rect x="316" y="262" width="48" height="24" fill="none" stroke="#9DBED0" strokeWidth="1" strokeDasharray="3 2" />
          <text x="340" y="277" textAnchor="middle" fill="#C2DFEE" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            BATTERY
          </text>

          {/* Forward Optical Camera + Field-of-View Cone */}
          <rect x="325" y="152" width="30" height="16" fill="#0C1C29" stroke="#9EEAFF" strokeWidth="1.2" />
          <circle cx="340" cy="160" r="4" fill="none" stroke="#9EEAFF" strokeWidth="1.1" />
          <line x1="330" y1="152" x2="294" y2="90" stroke="rgba(158, 234, 255, 0.32)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="350" y1="152" x2="386" y2="90" stroke="rgba(158, 234, 255, 0.32)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Rotors, Motor Pods & Propeller Wireframes */}
          {rotors.map((rotor) => (
            <g key={rotor.id}>
              <circle
                cx={rotor.cx}
                cy={rotor.cy}
                r="76"
                fill="rgba(158, 234, 255, 0.025)"
                stroke="#68B2CE"
                strokeWidth="1"
                strokeDasharray="6 4"
              />
              <circle
                cx={rotor.cx}
                cy={rotor.cy}
                r="62"
                fill="none"
                stroke="rgba(158, 234, 255, 0.22)"
                strokeWidth="0.9"
              />

              {[0, 120, 240].map((angle) => (
                <g key={angle} transform={`rotate(${angle + (rotor.spin === 'CW' ? 18 : -18)} ${rotor.cx} ${rotor.cy})`}>
                  <path
                    d={`M ${rotor.cx} ${rotor.cy - 6} L ${rotor.cx + 7} ${rotor.cy - 44} L ${rotor.cx + 2} ${rotor.cy - 68} L ${rotor.cx - 4} ${rotor.cy - 66} L ${rotor.cx - 6} ${rotor.cy - 36} Z`}
                    fill="rgba(12, 28, 41, 0.72)"
                    stroke="#9EEAFF"
                    strokeWidth="1"
                  />
                </g>
              ))}

              <circle cx={rotor.cx} cy={rotor.cy} r="17" fill="#081722" stroke="#9EEAFF" strokeWidth="1.4" />
              <circle cx={rotor.cx} cy={rotor.cy} r="9" fill="#050B12" stroke="#68B2CE" strokeWidth="1" />
              <circle cx={rotor.cx} cy={rotor.cy} r="2.5" fill="#9EEAFF" />

              <path
                d={
                  rotor.spin === 'CW'
                    ? `M ${rotor.cx - 26} ${rotor.cy - 12} A 28 28 0 0 1 ${rotor.cx + 26} ${rotor.cy - 12}`
                    : `M ${rotor.cx + 26} ${rotor.cy - 12} A 28 28 0 0 0 ${rotor.cx - 26} ${rotor.cy - 12}`
                }
                fill="none"
                stroke="#9EEAFF"
                strokeWidth="1"
              />

              <polyline
                points={`${rotor.lineEndX},${rotor.lineEndY} ${rotor.labelX},${rotor.labelY}`}
                fill="none"
                stroke="#68B2CE"
                strokeWidth="1"
              />
              <rect
                x={rotor.lineEndX - 2}
                y={rotor.lineEndY - 2}
                width="4"
                height="4"
                fill="#9EEAFF"
              />
              <text
                x={rotor.labelX}
                y={rotor.labelY - 6}
                textAnchor={rotor.anchor}
                fill="#E6F8FF"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="1"
              >
                {rotor.id} // {rotor.spin}
              </text>
              <text
                x={rotor.labelX}
                y={rotor.labelY + 12}
                textAnchor={rotor.anchor}
                fill="#9DBED0"
                fontSize="9"
                fontFamily="IBM Plex Mono, monospace"
              >
                BLDC + PROPELLER
              </text>
            </g>
          ))}

          {/* Subsystem Leader Annotations */}
          <polyline points="364,230 432,230 460,206" fill="none" stroke="#68B2CE" strokeWidth="1" />
          <rect x="362" y="228" width="4" height="4" fill="#9EEAFF" />
          <text x="466" y="203" fill="#E6F8FF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            FLIGHT CONTROLLER
          </text>

          <polyline points="325,158 256,158 232,140" fill="none" stroke="#68B2CE" strokeWidth="1" />
          <rect x="323" y="156" width="4" height="4" fill="#9EEAFF" />
          <text x="226" y="138" textAnchor="end" fill="#E6F8FF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            OPTICAL CAMERA
          </text>

          {/* Illustrative Frame Label */}
          <line x1="185" y1="436" x2="495" y2="436" stroke="#31596D" strokeWidth="1" />
          <line x1="185" y1="430" x2="185" y2="442" stroke="#9EEAFF" strokeWidth="1" />
          <line x1="495" y1="430" x2="495" y2="442" stroke="#9EEAFF" strokeWidth="1" />
          <rect x="245" y="427" width="190" height="18" fill="#050B12" stroke="#31596D" strokeWidth="1" />
          <text x="340" y="439" textAnchor="middle" fill="#9EEAFF" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.8">
            SYMMETRIC X-FRAME (CONCEPT)
          </text>
        </svg>
      </div>

      <div className="blueprint-frame__footer">
        <span>ILLUSTRATIVE EDUCATIONAL WIREFRAME · TOP VIEW</span>
        <span>DRONE LAB + AR/VR LAB REFERENCE</span>
      </div>
    </div>
  );
}

export default QuadcopterBlueprint;
