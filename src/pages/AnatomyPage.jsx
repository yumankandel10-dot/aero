import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Cpu, Layers } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionCard from '../components/SectionCard';
import StatusBadge from '../components/StatusBadge';
import { COMPONENT_CATEGORIES, DRONE_COMPONENTS } from '../data/droneData';
import './AnatomyPage.css';

function AnatomyPage() {
  const [searchParams] = useSearchParams();
  const partParam = searchParams.get('part');

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(() => {
    const match = DRONE_COMPONENTS.find((c) => c.id === partParam);
    return match ? match.id : DRONE_COMPONENTS[0].id;
  });

  useEffect(() => {
    if (partParam && DRONE_COMPONENTS.some((c) => c.id === partParam)) {
      setActiveCategory('All');
      setSelectedId(partParam);
    }
  }, [partParam]);

  const filteredComponents =
    activeCategory === 'All'
      ? DRONE_COMPONENTS
      : DRONE_COMPONENTS.filter((item) => item.category === activeCategory);

  const selectedComponent =
    DRONE_COMPONENTS.find((item) => item.id === selectedId) || DRONE_COMPONENTS[0];

  return (
    <div className="container page-section page-enter">
      <PageHeader
        code="02 — COMPONENT ANATOMY // HARDWARE REFERENCE"
        title="Component Anatomy"
        subtitle="Structured breakdown of the seven core quadcopter subsystems—their mechanical placement, electrical relationships, and functional roles."
        badge="07 SUBSYSTEMS DOCUMENTED"
        badgeVariant="ready"
      />

      <div className="anatomy-toolbar">
        <div
          className="filter-tabs"
          role="tablist"
          aria-label="Filter quadcopter components by subsystem"
        >
          {COMPONENT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`filter-tab ${
                activeCategory === category ? 'filter-tab--active' : ''
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <span className="anatomy-count">
          DISPLAYING {filteredComponents.length} / {DRONE_COMPONENTS.length} SUBSYSTEMS
        </span>
      </div>

      <div className="anatomy-workspace">
        {/* Component Catalog Grid */}
        <div className="anatomy-grid">
          {filteredComponents.map((part) => {
            const isSelected = part.id === selectedComponent.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setSelectedId(part.id)}
                className={`anatomy-card ${isSelected ? 'anatomy-card--selected' : ''}`}
              >
                <div className="anatomy-card__top">
                  <span className="anatomy-card__code">{part.code} // {part.partRef}</span>
                  <span className="anatomy-card__cat">{part.category}</span>
                </div>
                <h2 className="anatomy-card__title font-display">{part.name}</h2>
                <p className="anatomy-card__desc">{part.description}</p>
                <div className="anatomy-card__footer">
                  <span>{part.subsystem}</span>
                  <span className="anatomy-card__inspect">
                    {isSelected ? '[ ACTIVE IN INSPECTOR ]' : 'SELECT ->'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Subsystem Inspector Console */}
        <aside className="anatomy-inspector">
          <SectionCard
            code={selectedComponent.code}
            title="Subsystem Inspector"
            icon={Cpu}
            ticks
            headerRight={
              <StatusBadge label="Linked: 01 Explorer" variant="ready" showSquare={false} />
            }
          >
            <div className="inspector-body">
              <div className="inspector-meta">
                <span>PART REF: {selectedComponent.partRef}</span>
                <span>{selectedComponent.category}</span>
              </div>

              <h3 className="inspector-name font-display">{selectedComponent.name}</h3>

              <p className="inspector-summary">{selectedComponent.description}</p>

              <div className="inspector-role">
                <span className="inspector-role__label">PRIMARY ENGINEERING FUNCTION</span>
                <p>{selectedComponent.functionRole}</p>
              </div>

              <div className="inspector-specs">
                {selectedComponent.specs.map((spec) => (
                  <div key={spec.label} className="inspector-spec-row">
                    <span>{spec.label}</span>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>

              <div className="inspector-phase-note">
                <Layers size={14} aria-hidden="true" />
                <span>
                  Synchronized with 3D part selection inside 01 — Drone
                  Explorer.
                </span>
              </div>
            </div>
          </SectionCard>
        </aside>
      </div>
    </div>
  );
}

export default AnatomyPage;
