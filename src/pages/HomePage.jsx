import { Link } from 'react-router-dom';
import { ArrowRight, Box, Cpu, Gauge, Layers, Scan, Terminal } from 'lucide-react';
import QuadcopterBlueprint from '../components/QuadcopterBlueprint';
import SectionCard from '../components/SectionCard';
import StatusBadge from '../components/StatusBadge';
import {
  OVERVIEW_MODULES,
  OVERVIEW_TECH_SPECS,
  SYSTEM_INFO,
} from '../data/droneData';
import './HomePage.css';

const MODULE_ICONS = {
  '/explorer': Box,
  '/anatomy': Cpu,
  '/mechanics': Gauge,
  '/ar': Scan,
};

function HomePage() {
  const scrollToModules = () => {
    const el = document.getElementById('system-modules');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="container page-section page-enter">
      {/* Top Console Telemetry Strip */}
      <div className="console-strip">
        <div className="console-strip__left">
          <span className="console-strip__pip" aria-hidden="true" />
          <span className="tech-label">{SYSTEM_INFO.label}</span>
        </div>
        <div className="console-strip__right">
          <span className="console-strip__meta">{SYSTEM_INFO.lab}</span>
          <span className="console-strip__ver font-terminal">{SYSTEM_INFO.version}</span>
        </div>
      </div>

      {/* Asymmetric Engineering Console Hero */}
      <section className="hero-console">
        <div className="hero-console__brief corner-ticks">
          <div className="hero-console__eyebrow">
            <span>SYS // 00 — OVERVIEW</span>
            <span className="hero-console__ver-badge font-terminal">{SYSTEM_INFO.version}</span>
          </div>

          <h1 className="hero-console__wordmark font-display">
            {SYSTEM_INFO.wordmark}
          </h1>

          <p className="hero-console__subhead">{SYSTEM_INFO.label}</p>

          <p className="hero-console__intro">
            An interactive aerospace learning console integrating our first-year
            college Drone Lab and AR/VR Lab mini project. Explore quadcopter
            anatomy, interactive 3D assemblies, multi-rotor flight mechanics,
            and mobile Augmented Reality visualization.
          </p>

          <div className="hero-console__actions">
            <Link to="/explorer" className="btn btn-primary">
              <Terminal size={15} />
              <span>INITIALIZE EXPLORER</span>
              <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={scrollToModules}
              className="btn btn-secondary"
            >
              <Layers size={15} />
              <span>VIEW SYSTEM MODULES</span>
            </button>
          </div>

          <div className="hero-console__scope-note">
            <span className="hero-console__scope-key">LAB INTEGRATION:</span>
            <span>
              Combines Drone Lab fundamentals with interactive 3D exploration,
              kinematic flight demonstrations, and mobile AR support (physical
              smartphone AR testing pending real device verification).
            </span>
          </div>
        </div>

        {/* Central Technical SVG Wireframe Illustration */}
        <div className="hero-console__blueprint">
          <QuadcopterBlueprint />
        </div>
      </section>

      {/* Four Technical Information Panels */}
      <section className="tech-specs-strip" aria-label="Aircraft Technical Specifications">
        {OVERVIEW_TECH_SPECS.map((item) => (
          <div key={item.code} className="tech-spec-panel corner-ticks">
            <div className="tech-spec-panel__head">
              <span className="tech-spec-panel__code">{item.code}</span>
              <span className="tech-spec-panel__dot" aria-hidden="true">+</span>
            </div>
            <span className="tech-spec-panel__label">{item.label}</span>
            <strong className="tech-spec-panel__value font-display">{item.value}</strong>
            <span className="tech-spec-panel__detail">{item.detail}</span>
          </div>
        ))}
      </section>

      {/* Modular Overview of the Four Main Features */}
      <section id="system-modules" className="modules-overview">
        <div className="modules-overview__header">
          <div>
            <span className="tech-label">SYSTEM ARCHITECTURE // CORE MODULES</span>
            <h2 className="modules-overview__title font-display">
              Functional Subsystem Directory
            </h2>
          </div>
          <Link to="/about" className="btn btn-ghost">
            <span>05 — ABOUT PROJECT</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="modules-overview__grid">
          {OVERVIEW_MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.path] || Box;
            return (
              <SectionCard
                key={mod.code}
                code={mod.code}
                title={mod.title}
                icon={Icon}
                interactive
                headerRight={
                  <StatusBadge label={mod.status} variant={mod.statusVariant} />
                }
              >
                <div className="module-tile">
                  <p className="module-tile__summary">{mod.summary}</p>
                  <div className="module-tile__specs">
                    {mod.specs.map((spec) => (
                      <span key={spec} className="module-tile__chip">
                        {spec}
                      </span>
                    ))}
                  </div>
                  <Link to={mod.path} className="module-tile__cta">
                    <span>OPEN MODULE</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </SectionCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
