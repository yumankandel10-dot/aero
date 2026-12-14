import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Axis3d,
  BookOpen,
  Compass,
  Pause,
  Play,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import DroneViewport from '../components/three/DroneViewport';
import PageHeader from '../components/PageHeader';
import SectionCard from '../components/SectionCard';
import StatusBadge from '../components/StatusBadge';
import { FLIGHT_AXES } from '../data/droneData';
import './MechanicsPage.css';

const MECHANICS_CAM_POS = [1.95, 1.65, -2.75];
const MECHANICS_CAM_TARGET = [0, 0.34, 0];

const MOTORS_META = [
  { id: 'M2', position: 'Front-Left', spin: 'CW', cx: 88, cy: 70 },
  { id: 'M1', position: 'Front-Right', spin: 'CCW', cx: 252, cy: 70 },
  { id: 'M3', position: 'Rear-Left', spin: 'CCW', cx: 88, cy: 210 },
  { id: 'M4', position: 'Rear-Right', spin: 'CW', cx: 252, cy: 210 },
];

const NEUTRAL_HOVER_PCT = 50;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function computeFlightKinematics(modeId, inputPct) {
  const ratio = clamp(inputPct, -100, 100) / 100;
  let M1 = NEUTRAL_HOVER_PCT;
  let M2 = NEUTRAL_HOVER_PCT;
  let M3 = NEUTRAL_HOVER_PCT;
  let M4 = NEUTRAL_HOVER_PCT;
  let altitudeOffset = 0;
  let pitchRad = 0;
  let rollRad = 0;
  let yawRate = 0;

  if (modeId === 'throttle') {
    const delta = Math.round(ratio * 40);
    M1 = NEUTRAL_HOVER_PCT + delta;
    M2 = NEUTRAL_HOVER_PCT + delta;
    M3 = NEUTRAL_HOVER_PCT + delta;
    M4 = NEUTRAL_HOVER_PCT + delta;
    altitudeOffset = ratio * 0.52;
  } else if (modeId === 'pitch') {
    const diff = Math.round(ratio * 35);
    M1 = NEUTRAL_HOVER_PCT - diff;
    M2 = NEUTRAL_HOVER_PCT - diff;
    M3 = NEUTRAL_HOVER_PCT + diff;
    M4 = NEUTRAL_HOVER_PCT + diff;
    pitchRad = ratio * 0.34;
  } else if (modeId === 'roll') {
    const diff = Math.round(ratio * 35);
    M1 = NEUTRAL_HOVER_PCT - diff;
    M2 = NEUTRAL_HOVER_PCT + diff;
    M3 = NEUTRAL_HOVER_PCT + diff;
    M4 = NEUTRAL_HOVER_PCT - diff;
    rollRad = ratio * 0.34;
  } else if (modeId === 'yaw') {
    const diff = Math.round(ratio * 35);
    M1 = NEUTRAL_HOVER_PCT + diff;
    M2 = NEUTRAL_HOVER_PCT - diff;
    M3 = NEUTRAL_HOVER_PCT + diff;
    M4 = NEUTRAL_HOVER_PCT - diff;
    yawRate = -ratio * 1.45;
  }

  return {
    motorOutputs: {
      M1: clamp(M1, 10, 90),
      M2: clamp(M2, 10, 90),
      M3: clamp(M3, 10, 90),
      M4: clamp(M4, 10, 90),
    },
    altitudeOffset,
    pitchRad,
    rollRad,
    yawRate,
  };
}

function getInputStatusText(modeId, inputPct) {
  if (inputPct === 0) return '0% // NEUTRAL HOVER';
  const sign = inputPct > 0 ? '+' : '';
  const dirMap = {
    throttle: inputPct > 0 ? 'CLIMB UP' : 'DESCEND',
    pitch: inputPct > 0 ? 'NOSE DOWN / FWD' : 'NOSE UP / BACK',
    roll: inputPct > 0 ? 'BANK RIGHT' : 'BANK LEFT',
    yaw: inputPct > 0 ? 'TURN CW' : 'TURN CCW',
  };
  return `${sign}${inputPct}% // ${dirMap[modeId] || ''}`;
}

function MechanicsPage() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const [modeId, setModeId] = useState(FLIGHT_AXES[0].id);
  const [inputPct, setInputPct] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showAxes, setShowAxes] = useState(false);
  const [resetCamSignal, setResetCamSignal] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const activeAxis =
    FLIGHT_AXES.find((axis) => axis.id === modeId) || FLIGHT_AXES[0];

  const kinematics = useMemo(
    () => computeFlightKinematics(modeId, inputPct),
    [modeId, inputPct]
  );

  const flightDemo = useMemo(
    () => ({
      active: isPlaying,
      baseHoverY: 0.24,
      altitudeOffset: kinematics.altitudeOffset,
      pitchRad: kinematics.pitchRad,
      rollRad: kinematics.rollRad,
      yawRate: kinematics.yawRate,
      resetYaw: modeId !== 'yaw' || inputPct === 0,
      motorOutputs: kinematics.motorOutputs,
    }),
    [isPlaying, kinematics, modeId, inputPct]
  );

  const handleSelectMode = (nextModeId) => {
    setModeId(nextModeId);
    setInputPct(0);
    setIsPlaying(true);
  };

  const handleResetDemo = () => {
    setInputPct(0);
    setIsPlaying(true);
  };

  const sliderFillPct = ((inputPct + 100) / 200) * 100;

  return (
    <div className="container page-section mechanics-page page-enter">
      <PageHeader
        compact
        code="03 — FLIGHT MECHANICS // 3D KINEMATIC LABORATORY"
        title="Flight Mechanics"
        subtitle="Select a flight mode and adjust the input slider to observe 3D drone motion and rotor speeds simultaneously."
        badge="INTERACTIVE 3D LAB"
        badgeVariant="ready"
      />

      <div className="mechanics-lab-grid">
        {/* AREA 1: Interactive 3D Drone Viewport */}
        <div className="mechanics-area-viewport">
          <DroneViewport
            viewportTitle="FLIGHT-LAB-03 // KINEMATIC 3D STAGE"
            badgeLabel="EDUCATIONAL KINEMATICS"
            badgeVariant="ready"
            defaultCamPos={MECHANICS_CAM_POS}
            defaultCamTarget={MECHANICS_CAM_TARGET}
            flightDemo={flightDemo}
            showAxes={showAxes}
            resetSignal={resetCamSignal}
            reducedMotion={reducedMotion}
            footerHint="DRAG: ROTATE · SCROLL / PINCH: ZOOM · REAR 3/4 CHASE VIEW"
            footerModeText={`MODE: ${activeAxis.name.toUpperCase()} // ${
              isPlaying ? 'PLAYING' : 'PAUSED'
            }`}
          />
        </div>

        {/* AREA 2: Flight Mode Selectors, Slider, Playback & Motor Bars (beside viewport on desktop) */}
        <aside className="mechanics-area-controls">
          <SectionCard
            code="FLIGHT-CTRL"
            title="Flight Mode & Input Controls"
            icon={Sliders}
            ticks
            headerRight={
              <StatusBadge
                label={isPlaying ? 'Playing' : 'Paused'}
                variant={isPlaying ? 'ready' : 'dev'}
                showSquare={false}
              />
            }
          >
            <div className="mechanics-controls">
              <div className="mechanics-mode-grid" role="tablist" aria-label="Select flight mode">
                {FLIGHT_AXES.map((axis) => (
                  <button
                    key={axis.id}
                    type="button"
                    role="tab"
                    aria-selected={axis.id === modeId}
                    onClick={() => handleSelectMode(axis.id)}
                    className={`mechanics-mode-btn ${
                      axis.id === modeId ? 'mechanics-mode-btn--active' : ''
                    }`}
                  >
                    <span className="mechanics-mode-btn__code">{axis.code}</span>
                    <span className="mechanics-mode-btn__name font-display">
                      {axis.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mechanics-slider-block">
                <div className="mechanics-slider-block__top">
                  <label htmlFor="flight-input-slider" className="mechanics-slider-label">
                    Control Input ({activeAxis.name})
                  </label>
                  <span className="mechanics-slider-readout font-terminal">
                    {getInputStatusText(modeId, inputPct)}
                  </span>
                </div>

                <input
                  id="flight-input-slider"
                  type="range"
                  min="-100"
                  max="100"
                  step="1"
                  value={inputPct}
                  onChange={(e) => setInputPct(Number(e.target.value))}
                  className="flight-range-slider"
                  style={{ '--slider-pos': `${sliderFillPct}%` }}
                />

                <div className="mechanics-slider-scale" aria-hidden="true">
                  <span>-100% NEGATIVE</span>
                  <button
                    type="button"
                    className="neutral-snap-btn"
                    onClick={() => setInputPct(0)}
                  >
                    0% NEUTRAL
                  </button>
                  <span>+100% POSITIVE</span>
                </div>

                <div className="mechanics-polarity-guide">
                  <div>
                    <span className="polarity-tag polarity-tag--neg">(-) INPUT</span>
                    <p>{activeAxis.negativeExplain}</p>
                  </div>
                  <div>
                    <span className="polarity-tag polarity-tag--pos">(+) INPUT</span>
                    <p>{activeAxis.positiveExplain}</p>
                  </div>
                </div>
              </div>

              <div className="mechanics-action-row">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className={`mech-action-btn ${
                    isPlaying ? 'mech-action-btn--active' : ''
                  }`}
                  aria-pressed={isPlaying}
                >
                  {isPlaying ? (
                    <>
                      <Pause size={14} aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play size={14} aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="mech-action-btn"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Reset Demo</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAxes((prev) => !prev)}
                  className={`mech-action-btn ${
                    showAxes ? 'mech-action-btn--active' : ''
                  }`}
                  aria-pressed={showAxes}
                >
                  <Axis3d size={14} aria-hidden="true" />
                  <span>{showAxes ? 'Axes: ON' : 'Show Axes'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setResetCamSignal((n) => n + 1)}
                  className="mech-action-btn"
                >
                  <Compass size={14} aria-hidden="true" />
                  <span>Reset Cam</span>
                </button>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            code="MTR-OUT"
            title="Motor Output Visualisation"
            icon={Activity}
            headerRight={
              <StatusBadge label="50% = Hover Ref" variant="ready" showSquare={false} />
            }
          >
            <div className="motor-bars-grid">
              {MOTORS_META.map((motor) => {
                const output = kinematics.motorOutputs[motor.id];
                const stateClass =
                  output > NEUTRAL_HOVER_PCT
                    ? 'motor-card--high'
                    : output < NEUTRAL_HOVER_PCT
                    ? 'motor-card--low'
                    : '';
                return (
                  <div key={motor.id} className={`motor-card ${stateClass}`}>
                    <div className="motor-card__top">
                      <div>
                        <span className="motor-card__id">{motor.id}</span>
                        <span className="motor-card__pos">{motor.position}</span>
                      </div>
                      <span className="motor-card__spin">{motor.spin}</span>
                    </div>

                    <div className="motor-card__bar-row">
                      <div className="motor-bar-track" aria-hidden="true">
                        <div className="motor-bar-hover-mark" />
                        <div
                          className="motor-bar-fill"
                          style={{ width: `${output}%` }}
                        />
                      </div>
                      <strong className="motor-card__pct font-terminal">
                        {output}%
                      </strong>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="motor-disclaimer">
              Illustrative relative output only (50% = neutral hover). Not actual
              measured RPM, thrust, or live flight telemetry.
            </p>
          </SectionCard>
        </aside>

        {/* AREA 3: Rotor Direction Schematic & Educational Explanation */}
        <div className="mechanics-area-edu">
          <SectionCard
            code="MIXER-DIAG"
            title="Rotor Direction Schematic"
            icon={Compass}
          >
            <div className="schematic-panel blueprint-grid">
              <svg
                viewBox="0 0 340 280"
                className="mechanics-svg"
                role="img"
                aria-label={`Live illustrative rotor output diagram for ${activeAxis.name}`}
              >
                <line
                  x1="170"
                  y1="16"
                  x2="170"
                  y2="264"
                  stroke="rgba(104,178,206,0.28)"
                  strokeDasharray="3 3"
                />
                <line
                  x1="20"
                  y1="140"
                  x2="320"
                  y2="140"
                  stroke="rgba(104,178,206,0.28)"
                  strokeDasharray="3 3"
                />

                <line x1="88" y1="70" x2="252" y2="210" stroke="#68B2CE" strokeWidth="5" />
                <line x1="252" y1="70" x2="88" y2="210" stroke="#68B2CE" strokeWidth="5" />

                <rect
                  x="148"
                  y="114"
                  width="44"
                  height="52"
                  fill="#081722"
                  stroke="#9EEAFF"
                  strokeWidth="1.4"
                />
                <polygon points="170,98 163,110 177,110" fill="#9EEAFF" />
                <text
                  x="170"
                  y="144"
                  textAnchor="middle"
                  fill="#E6F8FF"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  FWD
                </text>

                {MOTORS_META.map((rotor) => {
                  const out = kinematics.motorOutputs[rotor.id];
                  const isHigh = out > NEUTRAL_HOVER_PCT;
                  const isLow = out < NEUTRAL_HOVER_PCT;
                  const symbol = isHigh ? '↑' : isLow ? '↓' : '=';
                  return (
                    <g key={rotor.id}>
                      <circle
                        cx={rotor.cx}
                        cy={rotor.cy}
                        r="36"
                        fill={
                          isHigh
                            ? 'rgba(158, 234, 255, 0.16)'
                            : isLow
                            ? 'rgba(12, 28, 41, 0.72)'
                            : 'rgba(104, 178, 206, 0.08)'
                        }
                        stroke={isHigh ? '#9EEAFF' : isLow ? '#4A91AE' : '#68B2CE'}
                        strokeWidth={isHigh ? '1.8' : '1.1'}
                        strokeDasharray={isLow ? '4 3' : 'none'}
                      />
                      <circle
                        cx={rotor.cx}
                        cy={rotor.cy}
                        r="14"
                        fill="#050B12"
                        stroke={isHigh ? '#9EEAFF' : '#68B2CE'}
                        strokeWidth="1.2"
                      />
                      <text
                        x={rotor.cx}
                        y={rotor.cy + 4}
                        textAnchor="middle"
                        fill={isHigh ? '#9EEAFF' : '#C2DFEE'}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {symbol} {out}%
                      </text>
                      <text
                        x={rotor.cx}
                        y={rotor.cy < 140 ? 22 : 265}
                        textAnchor="middle"
                        fill="#E6F8FF"
                        fontSize="9"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {rotor.id} · {rotor.position.toUpperCase()} ({rotor.spin})
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="schematic-legend">
              <span>↑ ABOVE HOVER (&gt;50%)</span>
              <span>= HOVER (50%)</span>
              <span>↓ BELOW HOVER (&lt;50%)</span>
            </div>
          </SectionCard>

          <SectionCard
            code={activeAxis.code}
            title={`${activeAxis.name} — ${activeAxis.subtitle}`}
            icon={BookOpen}
          >
            <div className="edu-breakdown">
              <div className="edu-item">
                <span className="edu-item__label">DEFINITION</span>
                <p>{activeAxis.definition}</p>
              </div>
              <div className="edu-item">
                <span className="edu-item__label">DIRECTION OF MOVEMENT</span>
                <p>{activeAxis.directionLabel}</p>
              </div>
              <div className="edu-item">
                <span className="edu-item__label">MOTOR BEHAVIOUR</span>
                <p>{activeAxis.motorBehavior}</p>
              </div>
              <div className="edu-item">
                <span className="edu-item__label">RELEVANT AXIS</span>
                <p>{activeAxis.axisLabel}</p>
              </div>
              <div className="edu-item">
                <span className="edu-item__label">PRACTICAL EXAMPLE</span>
                <p>{activeAxis.practicalExample}</p>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

export default MechanicsPage;
