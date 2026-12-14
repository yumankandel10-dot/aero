import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Box,
  Info,
  RotateCcw,
  RotateCw,
  Scan,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionCard from '../components/SectionCard';
import StatusBadge from '../components/StatusBadge';
import {
  AR_COMPATIBILITY_MATRIX,
  AR_INSTRUCTIONS,
} from '../data/droneData';
import './ArExperiencePage.css';

const ArModelStage = lazy(() => import('../components/ar/ArModelStage'));

function detectDeviceEnvironment() {
  if (typeof window === 'undefined') {
    return { isSecure: true, platformLabel: 'Desktop Browser', isMobile: false };
  }
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const platformLabel = isAndroid
    ? 'Android Smartphone'
    : isIOS
    ? 'iPhone / iPad (iOS)'
    : 'Desktop / Laptop Browser';

  return {
    isSecure: window.isSecureContext,
    platformLabel,
    isMobile: isAndroid || isIOS,
  };
}

function ArExperiencePage() {
  const stageRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const [autoRotate, setAutoRotate] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [canActivateAR, setCanActivateAR] = useState(false);
  const [arStatus, setArStatus] = useState('idle');
  const [arError, setArError] = useState(null);
  const [envInfo] = useState(() => detectDeviceEnvironment());

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleCapabilityChange = useCallback((supported) => {
    setCanActivateAR(Boolean(supported));
  }, []);

  const handleArStatusChange = useCallback((status) => {
    setArStatus(status);
    if (status === 'failed') {
      setArError(
        'Augmented Reality could not open on this device. Make sure you are on a supported phone over HTTPS with camera access allowed, or use the 3D preview.'
      );
    } else if (status === 'session-started' || status === 'object-placed') {
      setArError(null);
    }
  }, []);

  const handleLaunchAR = async () => {
    setArError(null);
    try {
      await stageRef.current?.activateAR();
    } catch (err) {
      setArError(
        err?.message ||
          'Unable to start Augmented Reality on this device. Use the interactive 3D preview instead.'
      );
    }
  };

  return (
    <div className="container page-section ar-page page-enter">
      <PageHeader
        compact
        code="04 — AR EXPERIENCE // SPATIAL VIEWER"
        title="AR Experience"
        subtitle="Inspect the quadcopter in 3D or place it at tabletop scale (~30 cm) on real surfaces using a compatible smartphone."
        badge={canActivateAR ? 'AR READY' : '3D PREVIEW MODE'}
        badgeVariant="ready"
      />

      {/* Top Row: Large 3D/AR Viewport + Controls & Concept Side-by-Side */}
      <div className="ar-top-grid">
        <div className="ar-stage-col">
          <Suspense
            fallback={
              <div className="ar-lazy-fallback blueprint-grid corner-ticks">
                <span>LOADING 3D VIEWER...</span>
              </div>
            }
          >
            <ArModelStage
              ref={stageRef}
              autoRotate={autoRotate}
              reducedMotion={reducedMotion}
              resetSignal={resetSignal}
              onCapabilityChange={handleCapabilityChange}
              onArStatusChange={handleArStatusChange}
            />
          </Suspense>
        </div>

        <aside className="ar-controls-col">
          <SectionCard
            code="AR-CTRL"
            title="AR Launch & Controls"
            icon={Scan}
            ticks
            headerRight={
              <StatusBadge
                label={canActivateAR ? 'Mobile AR Supported' : '3D Preview Mode'}
                variant={canActivateAR ? 'ready' : 'dev'}
                showSquare={false}
              />
            }
          >
            <div className="ar-controls-panel">
              {canActivateAR ? (
                <div className="ar-launch-box">
                  <button
                    type="button"
                    onClick={handleLaunchAR}
                    className="btn btn-primary ar-launch-btn"
                  >
                    <Scan size={16} aria-hidden="true" />
                    <span>LAUNCH AR EXPERIENCE</span>
                  </button>
                  <p className="ar-launch-note">
                    Camera access is requested only after tapping Launch AR.
                  </p>
                </div>
              ) : (
                <div className="ar-unsupported-box" role="status">
                  <div className="ar-unsupported-box__head">
                    <Smartphone size={15} aria-hidden="true" />
                    <span>
                      {!envInfo.isSecure
                        ? 'HTTPS REQUIRED FOR MOBILE AR'
                        : 'SMARTPHONE REQUIRED FOR CAMERA AR'}
                    </span>
                  </div>
                  <p>
                    {!envInfo.isSecure
                      ? 'Mobile AR requires a secure HTTPS link. The interactive 3D preview remains available here.'
                      : 'Interactive 3D rotation and zoom are active on this device. Open AeroVision on a compatible Android or iPhone over HTTPS to place the drone on a real table.'}
                  </p>
                </div>
              )}

              {arError && (
                <div className="ar-error-alert" role="alert">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{arError}</span>
                </div>
              )}

              <div className="ar-preview-actions">
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className={`ar-ctrl-btn ${autoRotate ? 'ar-ctrl-btn--active' : ''}`}
                  aria-pressed={autoRotate}
                >
                  <RotateCw size={14} aria-hidden="true" />
                  <span>{autoRotate ? 'Auto-Rotate: ON' : 'Auto-Rotate'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setResetSignal((n) => n + 1)}
                  className="ar-ctrl-btn"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Reset Camera</span>
                </button>
              </div>

              <div className="ar-env-readout">
                <div>
                  <span>DETECTED DEVICE</span>
                  <strong>{envInfo.platformLabel}</strong>
                </div>
                <div>
                  <span>ACTIVE MODE</span>
                  <strong>
                    {canActivateAR
                      ? arStatus === 'session-started' || arStatus === 'object-placed'
                        ? 'AR Session Active'
                        : 'Ready for Camera AR'
                      : 'Interactive 3D Preview'}
                  </strong>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            code="AR-CONCEPT"
            title="How Augmented Reality Works Here"
            icon={Info}
          >
            <p className="ar-concept-text">
              Augmented Reality overlays our 3D quadcopter directly onto your
              phone’s live camera feed. By scanning a flat desk or lab bench,
              your device anchors the virtual drone at ~30 cm real-world scale
              so you can walk around and inspect its frame, motors, propellers,
              and electronics in physical space.
            </p>
          </SectionCard>
        </aside>
      </div>

      {/* Bottom Row: Balanced 2-Column Guide & Compatibility Cards */}
      <div className="ar-bottom-grid">
        <SectionCard
          code="AR-GUIDE"
          title="Step-by-Step AR Guide"
          icon={Smartphone}
        >
          <ol className="ar-steps">
            {AR_INSTRUCTIONS.map((item) => (
              <li key={item.step} className="ar-step">
                <span className="ar-step__num font-terminal">{item.step}</span>
                <div className="ar-step__content">
                  <strong className="ar-step__title">{item.title}</strong>
                  <p className="ar-step__detail">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </SectionCard>

        <SectionCard
          code="COMPAT"
          title="Device Compatibility"
          icon={ShieldCheck}
        >
          <div className="compat-list">
            {AR_COMPATIBILITY_MATRIX.map((row) => (
              <div key={row.platform} className="compat-item">
                <div className="compat-item__top">
                  <span className="compat-item__platform">{row.platform}</span>
                  <span className="compat-item__status">{row.status}</span>
                </div>
                <span className="compat-item__tech">{row.support}</span>
                <p className="compat-item__behavior">{row.behavior}</p>
              </div>
            ))}
          </div>

          <div className="ar-fallback-link">
            <span>
              Note: Smartphone AR placement has not yet been tested on physical
              mobile devices. For exploded views and part selection, open the
              3D Explorer.
            </span>
            <Link to="/explorer" className="btn btn-secondary">
              <Box size={14} aria-hidden="true" />
              <span>01 — DRONE EXPLORER</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export default ArExperiencePage;
