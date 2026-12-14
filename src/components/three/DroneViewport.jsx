import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { AlertTriangle, Box } from 'lucide-react';
import * as THREE from 'three';
import QuadcopterModel from './QuadcopterModel';
import StatusBadge from '../StatusBadge';
import './DroneViewport.css';

const EXPLORER_CAM_POS = [2.58, 1.94, 2.72];
const EXPLORER_CAM_TARGET = [0, 0.28, 0];

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CameraRig({
  resetSignal,
  autoRotate,
  reducedMotion,
  defaultPos,
  defaultTarget,
}) {
  const controlsRef = useRef();
  const { camera, size } = useThree();

  const targetVec = useMemo(
    () => new THREE.Vector3(...defaultTarget),
    [defaultTarget]
  );

  useEffect(() => {
    const targetFov = size.width < 560 ? 55 : 45;
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
  }, [size.width, camera]);

  useEffect(() => {
    if (resetSignal === 0) return;
    camera.position.set(defaultPos[0], defaultPos[1], defaultPos[2]);
    if (controlsRef.current) {
      controlsRef.current.target.copy(targetVec);
      controlsRef.current.update();
    }
  }, [resetSignal, camera, defaultPos, targetVec]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={defaultTarget}
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      enablePan={false}
      minDistance={1.75}
      maxDistance={7.5}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI * 0.48}
      autoRotate={autoRotate && !reducedMotion}
      autoRotateSpeed={0.95}
    />
  );
}

function DroneViewport({
  explosion = 0,
  wireframe = false,
  showLabels = false,
  showAxes = false,
  autoRotate = false,
  resetSignal = 0,
  selectedComponentId = null,
  onSelectComponent,
  reducedMotion = false,
  flightDemo = null,
  viewportTitle = 'VIEWPORT-01 // INTERACTIVE 3D STAGE',
  badgeLabel = 'EDUCATIONAL 3D PROTOTYPE',
  badgeVariant = 'ready',
  defaultCamPos = EXPLORER_CAM_POS,
  defaultCamTarget = EXPLORER_CAM_TARGET,
  footerHint = 'DRAG: ROTATE · SCROLL / PINCH: ZOOM · CLICK PART: INSPECT',
  footerModeText,
}) {
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [canvasReady, setCanvasReady] = useState(false);

  const fallbackUI = (
    <div className="drone-viewport__fallback blueprint-grid">
      <AlertTriangle size={26} aria-hidden="true" />
      <h3 className="font-display">3D WebGL Renderer Unavailable</h3>
      <p>
        Your browser or device does not currently have WebGL graphics enabled.
        You can still review all quadcopter specifications, schematics, and
        educational explanations on this page.
      </p>
    </div>
  );

  const computedFooterMode =
    footerModeText ||
    `MODE: ${explosion > 0.05 ? 'EXPLODED' : 'ASSEMBLED'} // ${
      wireframe ? 'WIREFRAME' : 'SOLID'
    }`;

  return (
    <div className="drone-viewport corner-ticks">
      <div className="drone-viewport__topbar">
        <div className="drone-viewport__title-group">
          <Box size={14} aria-hidden="true" />
          <span>{viewportTitle}</span>
        </div>
        <StatusBadge label={badgeLabel} variant={badgeVariant} showSquare={false} />
      </div>

      <div className="drone-viewport__stage blueprint-grid">
        {!webglSupported ? (
          fallbackUI
        ) : (
          <WebGLErrorBoundary fallback={fallbackUI}>
            {!canvasReady && (
              <div className="drone-viewport__loading" role="status">
                <span>INITIALIZING 3D SCENE...</span>
              </div>
            )}
            <div className="drone-viewport__canvas-wrap">
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{
                  position: defaultCamPos,
                  fov: 45,
                  near: 0.1,
                  far: 50,
                }}
                gl={{ antialias: true, powerPreference: 'high-performance' }}
                onCreated={() => setCanvasReady(true)}
                onPointerMissed={() => onSelectComponent && onSelectComponent(null)}
              >
                <color attach="background" args={['#061019']} />
                <fog attach="fog" args={['#061019', 9, 20]} />

                {/* Balanced ambient + hemisphere base fill */}
                <ambientLight intensity={0.55} color="#cce8f7" />
                <hemisphereLight args={['#b8e8ff', '#162b3b', 0.65]} />

                {/* Key light (front-right elevated) */}
                <directionalLight
                  position={[4.5, 6.2, 4.5]}
                  intensity={1.9}
                  color="#f4fbff"
                  castShadow
                  shadow-mapSize-width={1024}
                  shadow-mapSize-height={1024}
                />

                {/* Soft front-left fill light to preserve dark graphite detail */}
                <directionalLight
                  position={[-4.2, 2.8, 3.0]}
                  intensity={0.95}
                  color="#9ad6f0"
                />

                {/* Subtle rear cyan rim light for silhouette separation */}
                <directionalLight
                  position={[-3.2, 3.6, -4.5]}
                  intensity={1.15}
                  color="#78d8f5"
                />
                <directionalLight
                  position={[3.5, 2.0, -3.5]}
                  intensity={0.55}
                  color="#9eeaff"
                />

                {/* Technical ground grid positioned clear of exploded / descending drone */}
                <gridHelper
                  args={[10, 20, '#31596D', '#122938']}
                  position={[0, -0.55, 0]}
                />

                <Suspense fallback={null}>
                  <QuadcopterModel
                    explosion={explosion}
                    wireframe={wireframe}
                    showLabels={showLabels}
                    showAxes={showAxes}
                    flightDemo={flightDemo}
                    selectedComponentId={selectedComponentId}
                    onSelectComponent={onSelectComponent}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>

                <CameraRig
                  resetSignal={resetSignal}
                  autoRotate={autoRotate}
                  reducedMotion={reducedMotion}
                  defaultPos={defaultCamPos}
                  defaultTarget={defaultCamTarget}
                />
              </Canvas>
            </div>
          </WebGLErrorBoundary>
        )}
      </div>

      <div className="drone-viewport__footer">
        <span>{footerHint}</span>
        <span>{computedFooterMode}</span>
      </div>
    </div>
  );
}

export default DroneViewport;
