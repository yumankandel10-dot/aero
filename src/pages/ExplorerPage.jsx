import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  Eye,
  Layers,
  RotateCcw,
  RotateCw,
  Sliders,
  Tag,
  X,
} from 'lucide-react';
import DroneViewport from '../components/three/DroneViewport';
import PageHeader from '../components/PageHeader';
import SectionCard from '../components/SectionCard';
import StatusBadge from '../components/StatusBadge';
import { DRONE_COMPONENTS, EXPLORER_BASELINE_SPECS } from '../data/droneData';
import './ExplorerPage.css';

function ExplorerPage() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const [explosion, setExplosion] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [selectedComponentId, setSelectedComponentId] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isExploded = explosion > 0.05;
  const explosionPct = Math.round(explosion * 100);
  const selectedComponent =
    DRONE_COMPONENTS.find((c) => c.id === selectedComponentId) || null;

  const handleSetAssembled = () => setExplosion(0);
  const handleSetExploded = () => setExplosion(1);
  const handleResetCamera = () => setResetSignal((n) => n + 1);

  return (
    <div className="container page-section explorer-page page-enter">
      <PageHeader
        compact
        code="01 — DRONE EXPLORER // INTERACTIVE 3D STAGE"
        title="Drone Explorer"
        subtitle="Inspect the quadcopter in 3D: toggle assembled and exploded views, wireframe edges, component labels, or click any part."
        badge="INTERACTIVE 3D VIEWPORT"
        badgeVariant="ready"
      />

      <div className="explorer-grid">
        {/* Left / Main Interactive 3D Canvas + Instructions */}
        <div className="explorer-main">
          <DroneViewport
            explosion={explosion}
            wireframe={wireframe}
            showLabels={showLabels}
            autoRotate={autoRotate}
            resetSignal={resetSignal}
            selectedComponentId={selectedComponentId}
            onSelectComponent={setSelectedComponentId}
            reducedMotion={reducedMotion}
          />

          <div className="explorer-instructions">
            <div className="explorer-instructions__col">
              <span className="explorer-instructions__title">INTERACTION GUIDE</span>
              <p>
                Drag to orbit around the quadcopter, scroll or pinch to zoom, and
                click any part on the 3D model (or in the sidebar list) to inspect
                it. Click empty background space to clear selection.
              </p>
            </div>
            <div className="explorer-instructions__col">
              <span className="explorer-instructions__title">EDUCATIONAL MODEL</span>
              <p>
                Illustrative 3D quadcopter assembly shared across AeroVision’s
                Drone Lab and AR/VR Lab modules to visualize subsystem layout
                and structure.
              </p>
            </div>
          </div>
        </div>

        {/* Right Controls, Component Selector & Inspector Sidebar */}
        <aside className="explorer-sidebar">
          {/* Controls Panel */}
          <SectionCard
            code="CTRL-3D"
            title="Viewport Controls"
            icon={Sliders}
            ticks
            headerRight={
              <StatusBadge label="Interactive" variant="ready" showSquare={false} />
            }
          >
            <div className="explorer-controls">
              {/* Assembled / Exploded View Toggle */}
              <div className="control-block">
                <span className="control-block__label">
                  <Layers size={13} aria-hidden="true" />
                  <span>Assembly View</span>
                </span>
                <div className="toggle-pair" role="group" aria-label="Assembly view mode">
                  <button
                    type="button"
                    onClick={handleSetAssembled}
                    className={`toggle-btn ${!isExploded ? 'toggle-btn--active' : ''}`}
                    aria-pressed={!isExploded}
                  >
                    Assembled
                  </button>
                  <button
                    type="button"
                    onClick={handleSetExploded}
                    className={`toggle-btn ${isExploded ? 'toggle-btn--active' : ''}`}
                    aria-pressed={isExploded}
                  >
                    Exploded
                  </button>
                </div>
              </div>

              {/* Explosion Distance Slider */}
              <div className="control-block">
                <div className="control-block__row">
                  <label htmlFor="explosion-slider" className="control-block__label">
                    Explosion Distance
                  </label>
                  <span className="control-block__value font-terminal">
                    {explosionPct}%
                  </span>
                </div>
                <input
                  id="explosion-slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={explosion}
                  onChange={(e) => setExplosion(Number(e.target.value))}
                  className="explosion-slider"
                  style={{ '--slider-pct': `${explosionPct}%` }}
                />
                <div className="explosion-scale" aria-hidden="true">
                  <span>0% ASSEMBLED</span>
                  <span>50%</span>
                  <span>100% EXPLODED</span>
                </div>
              </div>

              {/* Solid / Wireframe Toggle */}
              <div className="control-block">
                <span className="control-block__label">
                  <Eye size={13} aria-hidden="true" />
                  <span>Render Mode</span>
                </span>
                <div className="toggle-pair" role="group" aria-label="Render display mode">
                  <button
                    type="button"
                    onClick={() => setWireframe(false)}
                    className={`toggle-btn ${!wireframe ? 'toggle-btn--active' : ''}`}
                    aria-pressed={!wireframe}
                  >
                    Solid
                  </button>
                  <button
                    type="button"
                    onClick={() => setWireframe(true)}
                    className={`toggle-btn ${wireframe ? 'toggle-btn--active' : ''}`}
                    aria-pressed={wireframe}
                  >
                    Wireframe
                  </button>
                </div>
              </div>

              {/* Show Labels, Auto-Rotate & Reset Camera */}
              <div className="control-actions-trio">
                <button
                  type="button"
                  onClick={() => setShowLabels((prev) => !prev)}
                  className={`toggle-btn ${showLabels ? 'toggle-btn--active' : ''}`}
                  aria-pressed={showLabels}
                >
                  <Tag size={13} aria-hidden="true" />
                  <span>{showLabels ? 'Show Labels: ON' : 'Show Labels'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className={`toggle-btn ${autoRotate ? 'toggle-btn--active' : ''}`}
                  aria-pressed={autoRotate}
                >
                  <RotateCw size={13} aria-hidden="true" />
                  <span>{autoRotate ? 'Auto-Rotate: ON' : 'Auto-Rotate'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetCamera}
                  className="toggle-btn control-actions-trio__full"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Reset Camera</span>
                </button>
              </div>
            </div>
          </SectionCard>

          {/* Component Selector List (Synchronised with 3D raycast) */}
          <SectionCard code="PARTS-07" title="Component Selector" icon={Cpu}>
            <div className="part-selector-list" role="listbox" aria-label="Select drone component">
              {DRONE_COMPONENTS.map((part) => {
                const isSelected = part.id === selectedComponentId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() =>
                      setSelectedComponentId(isSelected ? null : part.id)
                    }
                    className={`part-selector-btn ${
                      isSelected ? 'part-selector-btn--active' : ''
                    }`}
                  >
                    <span className="part-selector-btn__code">{part.code}</span>
                    <span className="part-selector-btn__name">{part.name}</span>
                  </button>
                );
              })}
            </div>
          </SectionCard>

          {/* Selected Component Inspector */}
          <SectionCard
            code={selectedComponent ? selectedComponent.code : 'INSPECTOR'}
            title="Component Inspector"
            icon={Cpu}
            headerRight={
              selectedComponent ? (
                <button
                  type="button"
                  onClick={() => setSelectedComponentId(null)}
                  className="clear-select-btn"
                >
                  <X size={12} aria-hidden="true" />
                  <span>Clear</span>
                </button>
              ) : null
            }
          >
            {selectedComponent ? (
              <div className="explorer-inspector">
                <div className="explorer-inspector__meta">
                  <span>{selectedComponent.partRef}</span>
                  <span>{selectedComponent.category}</span>
                </div>

                <h3 className="explorer-inspector__name font-display">
                  {selectedComponent.name}
                </h3>

                <p className="explorer-inspector__desc">
                  {selectedComponent.description}
                </p>

                <div className="explorer-inspector__role">
                  <span>FUNCTION IN QUADCOPTER</span>
                  <p>{selectedComponent.functionRole}</p>
                </div>

                <Link
                  to={`/anatomy?part=${selectedComponent.id}`}
                  className="btn btn-secondary explorer-inspector__link"
                >
                  <span>Open in 02 — Component Anatomy</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <div className="explorer-inspector-empty">
                <p>
                  No component selected. Click any part of the 3D drone or choose
                  a subsystem from the Component Selector above to inspect its
                  details.
                </p>
                <div className="baseline-table">
                  {EXPLORER_BASELINE_SPECS.map((spec) => (
                    <div key={spec.label} className="baseline-row">
                      <span className="baseline-row__label">{spec.label}</span>
                      <span className="baseline-row__value">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </SectionCard>
        </aside>
      </div>
    </div>
  );
}

export default ExplorerPage;
