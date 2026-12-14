import {
  BookOpen,
  CheckSquare,
  Cpu,
  Layers,
  Target,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionCard from '../components/SectionCard';
import StatusBadge from '../components/StatusBadge';
import { ABOUT_PROJECT_DATA } from '../data/droneData';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="container page-section page-enter">
      <PageHeader
        code="05 — ABOUT PROJECT // ENGINEERING DOSSIER"
        title="About AeroVision"
        subtitle="First-year engineering IDEA Lab mini project integrating Drone Lab quadcopter studies with AR/VR Lab 3D and Augmented Reality visualization."
        badge="AEROVISION V1.0 // IDEA LAB"
        badgeVariant="ready"
      />

      {/* Problem Statement & Objectives */}
      <div className="about-top-grid">
        <SectionCard code="DOC-01" title="Problem Statement" icon={Target} ticks>
          <p className="about-prose">{ABOUT_PROJECT_DATA.problemStatement}</p>
        </SectionCard>

        <SectionCard code="DOC-02" title="Project Objectives" icon={CheckSquare} ticks>
          <ul className="about-list">
            {ABOUT_PROJECT_DATA.objectives.map((item) => (
              <li key={item}>
                <span className="about-list__mark" aria-hidden="true">
                  &gt;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      {/* Educational Applications & Technology Stack */}
      <div className="about-mid-grid">
        <SectionCard code="DOC-03" title="Educational Applications" icon={BookOpen}>
          <ul className="about-list">
            {ABOUT_PROJECT_DATA.educationalApplications.map((app) => (
              <li key={app}>
                <span className="about-list__mark" aria-hidden="true">
                  &gt;
                </span>
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard code="DOC-04" title="Technology Stack" icon={Cpu}>
          <div className="stack-list">
            {ABOUT_PROJECT_DATA.techStack.map((tech) => (
              <div key={tech.name} className="stack-row">
                <div>
                  <strong className="stack-row__name">{tech.name}</strong>
                  <span className="stack-row__role">{tech.role}</span>
                </div>
                <StatusBadge
                  label={tech.state}
                  variant="ready"
                  showSquare={false}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Drone Lab & AR/VR Lab Integration Pipeline */}
      <section className="about-pipeline">
        <div className="about-pipeline__head">
          <span className="tech-label">LAB WORKFLOW // DRONE LAB + AR/VR LAB</span>
          <h2 className="about-pipeline__title font-display">
            Drone Lab &amp; AR/VR Lab Integration
          </h2>
        </div>

        <div className="about-pipeline__grid">
          {ABOUT_PROJECT_DATA.labIntegrationStages.map((stage) => (
            <SectionCard
              key={stage.stage}
              title={stage.stage}
              icon={Layers}
              headerRight={
                <StatusBadge
                  label={stage.status}
                  variant="ready"
                  showSquare={false}
                />
              }
            >
              <p className="about-prose">{stage.detail}</p>
            </SectionCard>
          ))}
        </div>
      </section>

      {/* Team Details Placeholder */}
      <SectionCard
        code="DOC-05"
        title="Team Details"
        icon={Users}
        headerRight={<StatusBadge label="TO BE ADDED LATER" variant="muted" showSquare={false} />}
      >
        <div className="team-placeholder">
          <div className="team-placeholder__row">
            <span>PROJECT COHORT</span>
            <strong>{ABOUT_PROJECT_DATA.teamPlaceholder.cohort}</strong>
          </div>
          <div className="team-placeholder__row">
            <span>LAB ENVIRONMENT</span>
            <strong>{ABOUT_PROJECT_DATA.teamPlaceholder.department}</strong>
          </div>
          <div className="team-placeholder__row">
            <span>CONTRIBUTOR ROSTER</span>
            <strong>{ABOUT_PROJECT_DATA.teamPlaceholder.membersStatus}</strong>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

export default AboutPage;
