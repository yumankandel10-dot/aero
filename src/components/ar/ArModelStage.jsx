import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import '@google/model-viewer';
import { AlertTriangle, Scan } from 'lucide-react';
import StatusBadge from '../StatusBadge';
import './ArModelStage.css';

const MODEL_SRC = '/models/aerovision-quadcopter.glb';
const DEFAULT_ORBIT = '36deg 60deg 0.54m';
const DEFAULT_TARGET = '0m 0.032m 0m';

const ArModelStage = forwardRef(function ArModelStage(
  {
    autoRotate = false,
    reducedMotion = false,
    resetSignal = 0,
    onCapabilityChange,
    onArStatusChange,
  },
  ref
) {
  const viewerRef = useRef(null);
  const [progressPct, setProgressPct] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(null);

  useImperativeHandle(ref, () => ({
    activateAR: async () => {
      const el = viewerRef.current;
      if (!el || typeof el.activateAR !== 'function') {
        throw new Error('AR launch is unavailable on this browser.');
      }
      return el.activateAR();
    },
  }));

  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return undefined;

    const handleProgress = (event) => {
      const pct = Math.round((event.detail?.totalProgress ?? 0) * 100);
      setProgressPct(pct);
    };

    const handleLoad = () => {
      setIsLoaded(true);
      setProgressPct(100);
      setLoadError(null);
      if (onCapabilityChange) {
        onCapabilityChange(Boolean(el.canActivateAR));
      }
    };

    const handleError = () => {
      setLoadError(
        'Unable to load the 3D quadcopter preview right now. Please refresh or inspect the model in 01 — Drone Explorer.'
      );
      if (onCapabilityChange) {
        onCapabilityChange(false);
      }
    };

    const handleArStatus = (event) => {
      const status = event.detail?.status;
      if (onArStatusChange && status) {
        onArStatusChange(status);
      }
      if (onCapabilityChange) {
        onCapabilityChange(Boolean(el.canActivateAR));
      }
    };

    el.addEventListener('progress', handleProgress);
    el.addEventListener('load', handleLoad);
    el.addEventListener('error', handleError);
    el.addEventListener('ar-status', handleArStatus);

    return () => {
      el.removeEventListener('progress', handleProgress);
      el.removeEventListener('load', handleLoad);
      el.removeEventListener('error', handleError);
      el.removeEventListener('ar-status', handleArStatus);
    };
  }, [onCapabilityChange, onArStatusChange]);

  useEffect(() => {
    if (resetSignal === 0 || !viewerRef.current) return;
    const el = viewerRef.current;
    el.cameraOrbit = DEFAULT_ORBIT;
    el.cameraTarget = DEFAULT_TARGET;
    if (typeof el.jumpCameraToGoal === 'function') {
      el.jumpCameraToGoal();
    }
  }, [resetSignal]);

  return (
    <div className="ar-stage corner-ticks">
      <div className="ar-stage__topbar">
        <div className="ar-stage__title-group">
          <Scan size={14} aria-hidden="true" />
          <span>AR-STAGE-04 // 3D &amp; AR PREVIEW</span>
        </div>
        <StatusBadge
          label={isLoaded ? '3D MODEL READY · ~30 CM SCALE' : 'LOADING 3D MODEL'}
          variant={isLoaded ? 'ready' : 'dev'}
          showSquare={false}
        />
      </div>

      <div className="ar-stage__viewport blueprint-grid">
        {loadError ? (
          <div className="ar-stage__error" role="alert">
            <AlertTriangle size={26} aria-hidden="true" />
            <h3 className="font-display">3D Model Unavailable</h3>
            <p>{loadError}</p>
          </div>
        ) : (
          <>
            {!isLoaded && (
              <div className="ar-stage__loader" role="status" aria-live="polite">
                <span>LOADING 3D QUADCOPTER // {progressPct}%</span>
                <div className="ar-stage__progress-track" aria-hidden="true">
                  <div
                    className="ar-stage__progress-fill"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <model-viewer
              ref={viewerRef}
              src={MODEL_SRC}
              alt="AeroVision interactive 3D X-configuration quadcopter educational model at approximately 30 centimetre tabletop scale"
              ar
              ar-modes="webxr scene-viewer quick-look"
              ar-placement="floor"
              ar-scale="fixed"
              camera-controls
              touch-action="pan-y"
              auto-rotate={autoRotate && !reducedMotion ? '' : undefined}
              auto-rotate-delay="0"
              shadow-intensity="1.2"
              shadow-softness="0.75"
              exposure="1.15"
              environment-image="neutral"
              camera-orbit={DEFAULT_ORBIT}
              camera-target={DEFAULT_TARGET}
              min-camera-orbit="auto 12deg 0.34m"
              max-camera-orbit="auto 88deg 1.4m"
              field-of-view="30deg"
              interaction-prompt="none"
              className="ar-model-viewer"
            >
              <div slot="progress-bar" style={{ display: 'none' }} />
              <button
                slot="ar-button"
                type="button"
                style={{ display: 'none' }}
                aria-hidden="true"
                tabIndex={-1}
              />
            </model-viewer>
          </>
        )}
      </div>

      <div className="ar-stage__footer">
        <span>DRAG TO ROTATE · PINCH / SCROLL TO ZOOM · AR SCALE (~30 CM)</span>
        <span>DRONE LAB + AR/VR LAB</span>
      </div>
    </div>
  );
});

export default ArModelStage;
