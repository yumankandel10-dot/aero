import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  createQuadcopterGeometries,
  createQuadcopterMaterials,
  ROTOR_LAYOUT,
} from '../../three/quadcopterPrototype';

/**
 * QuadcopterModel — Interactive Educational Prototype
 *
 * Coordinate Convention (Right-handed Y-up, glTF / GLTFExporter compatible):
 *   +X : Port / Left (pilot perspective)
 *   +Y : Vertical Up (Thrust / Lift axis)
 *   +Z : Forward (Nose & Optical Camera direction)
 *   Scale: ~1 unit = 100 mm (exported GLB scaled to metres for AR)
 *
 * Hierarchy (Group names & userData.componentId match src/data/droneData.js):
 *   AV_Quadcopter_Prototype
 *   ├── frame       (lower plate, upper plate, 4 structural arms, 4 standoffs & stack spacers)
 *   ├── esc         (4-in-1 ESC PCB, MOSFETs, capacitor, solder pads)
 *   ├── fc          (Flight Controller PCB, MCU, IMU, USB-C)
 *   ├── battery     (LiPo pack, woven straps, XT-style power plug)
 *   ├── camera      (Forward camera mount, body, lens barrel, glass optic)
 *   ├── motors      (4x BLDC stator base, copper coils, rotor bell, shaft)
 *   └── propellers  (4x matched CW/CCW tri-blade propellers + hub locknuts)
 */

function ComponentTag({ text, position, active }) {
  return (
    <Html position={position} center zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
      <div className={`drone-3d-label ${active ? 'drone-3d-label--active' : ''}`}>
        <span className="drone-3d-label__dot" aria-hidden="true" />
        <span>{text}</span>
      </div>
    </Html>
  );
}

function AxisVisualisation() {
  const { axisGeos, axisMats } = useMemo(() => {
    const createLineGeo = (start, end) =>
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...start),
        new THREE.Vector3(...end),
      ]);

    const xGeo = createLineGeo([-1.45, 0.14, 0], [1.45, 0.14, 0]);
    const yGeo = createLineGeo([0, -0.35, 0], [0, 1.05, 0]);
    const zGeo = createLineGeo([0, 0.14, -1.45], [0, 0.14, 1.45]);
    const coneGeo = new THREE.ConeGeometry(0.045, 0.14, 12);

    const pitchMat = new THREE.LineBasicMaterial({ color: '#9EEAFF' });
    const yawMat = new THREE.LineBasicMaterial({ color: '#ECC278' });
    const rollMat = new THREE.LineBasicMaterial({ color: '#68B2CE' });
    const coneMat = new THREE.MeshBasicMaterial({ color: '#ECC278' });

    return {
      axisGeos: { xGeo, yGeo, zGeo, coneGeo },
      axisMats: { pitchMat, yawMat, rollMat, coneMat },
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(axisGeos).forEach((g) => g.dispose());
      Object.values(axisMats).forEach((m) => m.dispose());
    };
  }, [axisGeos, axisMats]);

  return (
    <group name="flight_axes_overlay">
      <line geometry={axisGeos.xGeo} material={axisMats.pitchMat} />
      <line geometry={axisGeos.yGeo} material={axisMats.yawMat} />
      <line geometry={axisGeos.zGeo} material={axisMats.rollMat} />
      <mesh
        geometry={axisGeos.coneGeo}
        material={axisMats.coneMat}
        position={[0, 1.08, 0]}
      />
      <Html position={[-1.48, 0.22, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="drone-3d-label drone-3d-label--axis">PITCH (X)</div>
      </Html>
      <Html position={[0, 0.22, 1.48]} center style={{ pointerEvents: 'none' }}>
        <div className="drone-3d-label drone-3d-label--axis">ROLL (Z)</div>
      </Html>
      <Html position={[0, 1.24, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="drone-3d-label drone-3d-label--axis-y">YAW / LIFT (Y)</div>
      </Html>
    </group>
  );
}

function QuadcopterModel({
  explosion = 0,
  wireframe = false,
  showLabels = false,
  showAxes = false,
  flightDemo = null,
  selectedComponentId = null,
  onSelectComponent,
  reducedMotion = false,
}) {
  const rootRef = useRef();
  const yawAngleRef = useRef(0);
  // Animated sub-group refs (updated directly in useFrame to avoid React re-renders)
  const lowerPlateRef = useRef();
  const upperPlateRef = useRef();
  const standoffsRef = useRef();
  const armRefs = useRef([]);
  const escRef = useRef();
  const fcRef = useRef();
  const batteryRef = useRef();
  const cameraRef = useRef();
  const motorRefs = useRef([]);
  const propRefs = useRef([]);
  const currentExp = useRef(explosion);

  // Memoized reusable geometries & clean feature-edge geometries for readable wireframe
  const { geometries, edges } = useMemo(() => {
    const geos = createQuadcopterGeometries();

    // Extract clean feature edges (omits diagonal triangle cross-hatching on cylinders)
    const edgeGeos = {};
    Object.entries(geos).forEach(([key, geo]) => {
      edgeGeos[key] = new THREE.EdgesGeometry(geo, 24);
    });

    return { geometries: geos, edges: edgeGeos };
  }, []);

  // Memoized solid & clean wireframe materials
  const materials = useMemo(() => {
    const solid = createQuadcopterMaterials();

    const wireFillDefault = new THREE.MeshBasicMaterial({
      color: '#081b28',
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });

    const wireFillSelected = new THREE.MeshBasicMaterial({
      color: '#349ab8',
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    const wireLineDefault = new THREE.LineBasicMaterial({
      color: '#7ed9f5',
      transparent: true,
      opacity: 0.85,
    });

    const wireLineSelected = new THREE.LineBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 1,
    });

    const solidHighlight = new THREE.MeshStandardMaterial({
      color: '#9eeaff',
      emissive: '#38a8c9',
      emissiveIntensity: 0.55,
      metalness: 0.35,
      roughness: 0.35,
    });

    return {
      solid,
      wireFillDefault,
      wireFillSelected,
      wireLineDefault,
      wireLineSelected,
      solidHighlight,
    };
  }, []);

  // Dispose geometries, edges, and materials on unmount
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((geo) => geo.dispose());
      Object.values(edges).forEach((edgeGeo) => edgeGeo.dispose());
      Object.values(materials.solid).forEach((mat) => mat.dispose());
      materials.wireFillDefault.dispose();
      materials.wireFillSelected.dispose();
      materials.wireLineDefault.dispose();
      materials.wireLineSelected.dispose();
      materials.solidHighlight.dispose();
    };
  }, [geometries, edges, materials]);

  // Smoothly interpolate exploded offsets & Phase 2B flight kinematics inside useFrame
  useFrame((_, delta) => {
    const target = explosion;
    if (reducedMotion) {
      currentExp.current = target;
    } else {
      const alpha = Math.min(1, delta * 7.5);
      currentExp.current = THREE.MathUtils.lerp(currentExp.current, target, alpha);
    }
    const t = currentExp.current;

    if (rootRef.current) {
      rootRef.current.rotation.order = 'YXZ';

      if (flightDemo) {
        const poseAlpha = reducedMotion ? 1 : Math.min(1, delta * 6.5);
        const targetY = THREE.MathUtils.clamp(
          flightDemo.baseHoverY + flightDemo.altitudeOffset,
          -0.14,
          0.85
        );

        if (flightDemo.active) {
          rootRef.current.position.y = THREE.MathUtils.lerp(
            rootRef.current.position.y,
            targetY,
            poseAlpha
          );
          rootRef.current.rotation.x = THREE.MathUtils.lerp(
            rootRef.current.rotation.x,
            flightDemo.pitchRad,
            poseAlpha
          );
          rootRef.current.rotation.z = THREE.MathUtils.lerp(
            rootRef.current.rotation.z,
            flightDemo.rollRad,
            poseAlpha
          );

          if (flightDemo.resetYaw) {
            // Normalize current yaw to [-PI, PI] so returning to neutral takes the shortest path
            yawAngleRef.current =
              THREE.MathUtils.euclideanModulo(
                yawAngleRef.current + Math.PI,
                Math.PI * 2
              ) - Math.PI;
            yawAngleRef.current = THREE.MathUtils.lerp(
              yawAngleRef.current,
              0,
              poseAlpha
            );
          } else {
            const yawScale = reducedMotion ? 0.35 : 1;
            yawAngleRef.current += flightDemo.yawRate * yawScale * delta;
          }
          rootRef.current.rotation.y = yawAngleRef.current;

          // Spin individual propellers at speeds proportional to their motor output
          const baseSpin = reducedMotion ? 3.5 : 11;
          ROTOR_LAYOUT.forEach((rotor, idx) => {
            const propGroup = propRefs.current[idx];
            if (propGroup) {
              const out = flightDemo.motorOutputs?.[rotor.id] ?? 50;
              const omega = baseSpin * (0.25 + (out / 100) * 1.65);
              propGroup.rotation.y += rotor.spinSign * omega * delta;
            }
          });
        }
      } else {
        rootRef.current.position.set(0, 0, 0);
        rootRef.current.rotation.set(0, 0, 0);
        yawAngleRef.current = 0;
      }
    }

    if (lowerPlateRef.current) {
      lowerPlateRef.current.position.set(0, -0.22 * t, 0);
    }
    if (standoffsRef.current) {
      standoffsRef.current.position.set(0, 0.06 * t, 0);
    }
    if (escRef.current) {
      escRef.current.position.set(0, 0.05 + 0.14 * t, 0);
    }
    if (fcRef.current) {
      fcRef.current.position.set(0, 0.15 + 0.32 * t, 0);
    }
    if (upperPlateRef.current) {
      upperPlateRef.current.position.set(0, 0.28 + 0.48 * t, 0);
    }
    if (batteryRef.current) {
      batteryRef.current.position.set(0, 0.43 + 0.78 * t, -0.03);
    }
    if (cameraRef.current) {
      cameraRef.current.position.set(0, 0.15 + 0.06 * t, 0.56 + 0.56 * t);
    }

    ROTOR_LAYOUT.forEach((rotor, i) => {
      const sx = Math.sign(rotor.x);
      const sz = Math.sign(rotor.z);
      const radialOffset = 0.25 * t;

      if (armRefs.current[i]) {
        armRefs.current[i].position.set(
          sx * radialOffset,
          -0.04 * t,
          sz * radialOffset
        );
      }
      if (motorRefs.current[i]) {
        motorRefs.current[i].position.set(
          rotor.x + sx * radialOffset,
          0.035 + 0.2 * t,
          rotor.z + sz * radialOffset
        );
      }
      if (propRefs.current[i]) {
        propRefs.current[i].position.set(
          rotor.x + sx * radialOffset,
          0.235 + 0.54 * t,
          rotor.z + sz * radialOffset
        );
      }
    });
  });

  const handleSelect = (componentId) => (event) => {
    event.stopPropagation();
    if (onSelectComponent) {
      onSelectComponent(componentId);
    }
  };

  const renderPart = (geoKey, componentId, baseMaterial, extraProps = {}, partKey) => {
    const isSelected = selectedComponentId === componentId;
    const meshMaterial = wireframe
      ? isSelected
        ? materials.wireFillSelected
        : materials.wireFillDefault
      : isSelected
      ? materials.solidHighlight
      : baseMaterial;

    return (
      <group key={partKey} {...extraProps}>
        <mesh
          geometry={geometries[geoKey]}
          material={meshMaterial}
          castShadow={!wireframe}
          receiveShadow={!wireframe}
          userData={{ componentId }}
        />
        {wireframe && (
          <lineSegments
            geometry={edges[geoKey]}
            material={isSelected ? materials.wireLineSelected : materials.wireLineDefault}
          />
        )}
      </group>
    );
  };

  return (
    <group ref={rootRef} name="AV_Quadcopter_Prototype">
      {showAxes && <AxisVisualisation />}
      {/* 01 // FRAME: Lower Plate, Upper Plate, 4 Arms & Structural Standoffs */}
      <group
        name="frame"
        userData={{ componentId: 'frame' }}
        onClick={handleSelect('frame')}
      >
        <group ref={lowerPlateRef} name="frame_lower_plate">
          {renderPart('lowerPlate', 'frame', materials.solid.carbon)}
          {[
            [-0.14, 0.14],
            [0.14, 0.14],
            [-0.14, -0.14],
            [0.14, -0.14],
          ].map(([sx, sz], idx) =>
            renderPart(
              'screwHead',
              'frame',
              materials.solid.metalGrey,
              { position: [sx, -0.005, sz] },
              `lower-screw-${idx}`
            )
          )}
          {showLabels && (
            <ComponentTag
              text="Frame"
              position={[-0.36, -0.02, 0.24]}
              active={selectedComponentId === 'frame'}
            />
          )}
        </group>

        <group ref={standoffsRef} name="frame_standoffs">
          {[
            [-0.22, 0.42],
            [0.22, 0.42],
            [-0.22, -0.42],
            [0.22, -0.42],
          ].map(([sx, sz], idx) =>
            renderPart(
              'standoff',
              'frame',
              materials.solid.cyanAccent,
              { position: [sx, 0.155, sz] },
              `standoff-${idx}`
            )
          )}
        </group>

        <group ref={upperPlateRef} name="frame_upper_plate" position={[0, 0.28, 0]}>
          {renderPart('upperPlate', 'frame', materials.solid.carbon)}
          {[
            [-0.22, 0.42],
            [0.22, 0.42],
            [-0.22, -0.42],
            [0.22, -0.42],
          ].map(([sx, sz], idx) =>
            renderPart(
              'screwHead',
              'frame',
              materials.solid.metalGrey,
              { position: [sx, 0.036, sz] },
              `top-screw-${idx}`
            )
          )}
        </group>

        {ROTOR_LAYOUT.map((rotor, idx) => {
          const angle = Math.atan2(rotor.x, rotor.z);
          return (
            <group
              key={`arm-${rotor.id}`}
              ref={(el) => {
                armRefs.current[idx] = el;
              }}
              name={`frame_arm_${rotor.id}`}
            >
              {renderPart('arm', 'frame', materials.solid.graphite, {
                rotation: [0, angle, 0],
                position: [0, 0.022, 0],
              })}
            </group>
          );
        })}
      </group>

      {/* 02 // ESC: 4-in-1 Electronic Speed Controller PCB */}
      <group
        ref={escRef}
        name="esc"
        position={[0, 0.05, 0]}
        userData={{ componentId: 'esc' }}
        onClick={handleSelect('esc')}
      >
        {renderPart('pcbBoard', 'esc', materials.solid.pcbGreen)}
        {[
          [-0.12, 0.12],
          [0.12, 0.12],
          [-0.12, -0.12],
          [0.12, -0.12],
        ].map(([mx, mz], idx) => (
          <group key={`esc-corner-${idx}`} position={[mx, 0.018, mz]}>
            {renderPart('mosfet', 'esc', materials.solid.chipBlack)}
            {renderPart('imuChip', 'esc', materials.solid.goldPad, {
              scale: [0.5, 0.5, 0.5],
              position: [Math.sign(mx) * 0.032, -0.002, Math.sign(mz) * 0.032],
            })}
          </group>
        ))}
        {renderPart('capacitor', 'esc', materials.solid.darkMetal, {
          position: [0, 0.025, -0.19],
        })}
        {showLabels && (
          <ComponentTag
            text="ESC"
            position={[-0.36, 0.04, -0.08]}
            active={selectedComponentId === 'esc'}
          />
        )}
      </group>

      {/* 03 // FC: Flight Controller PCB + MCU + IMU + USB-C */}
      <group
        ref={fcRef}
        name="fc"
        position={[0, 0.15, 0]}
        userData={{ componentId: 'fc' }}
        onClick={handleSelect('fc')}
      >
        {renderPart('pcbBoard', 'fc', materials.solid.pcbGreen)}
        {renderPart('mcuChip', 'fc', materials.solid.chipBlack, {
          position: [0, 0.018, 0],
        })}
        {renderPart('imuChip', 'fc', materials.solid.darkMetal, {
          position: [0.095, 0.016, 0.085],
        })}
        {renderPart('usbPort', 'fc', materials.solid.metalGrey, {
          position: [-0.155, 0.018, 0],
        })}
        {showLabels && (
          <ComponentTag
            text="Flight Controller"
            position={[0.38, 0.08, 0]}
            active={selectedComponentId === 'fc'}
          />
        )}
      </group>

      {/* 04 // BATTERY: LiPo Pack + Straps + Power Connector */}
      <group
        ref={batteryRef}
        name="battery"
        position={[0, 0.43, -0.03]}
        userData={{ componentId: 'battery' }}
        onClick={handleSelect('battery')}
      >
        {renderPart('batteryBody', 'battery', materials.solid.batteryWrap)}
        {renderPart('batteryStrap', 'battery', materials.solid.strap, {
          position: [0, 0, 0.16],
        })}
        {renderPart('batteryStrap', 'battery', materials.solid.strap, {
          position: [0, 0, -0.16],
        })}
        {renderPart('batteryStrap', 'battery', materials.solid.cyanAccent, {
          scale: [1.005, 0.25, 1.3],
          position: [0, 0.08, 0],
        })}
        {renderPart('powerPlug', 'battery', materials.solid.goldPad, {
          position: [0.1, 0.03, -0.37],
        })}
        {showLabels && (
          <ComponentTag
            text="LiPo Battery"
            position={[0, 0.22, -0.16]}
            active={selectedComponentId === 'battery'}
          />
        )}
      </group>

      {/* 05 // CAMERA: Forward Optical Module & Protective Mount */}
      <group
        ref={cameraRef}
        name="camera"
        position={[0, 0.15, 0.56]}
        userData={{ componentId: 'camera' }}
        onClick={handleSelect('camera')}
      >
        {renderPart('camBracket', 'camera', materials.solid.graphite, {
          position: [0, 0, -0.04],
        })}
        <group rotation={[-0.22, 0, 0]}>
          {renderPart('camBody', 'camera', materials.solid.darkMetal)}
          {renderPart('camBarrel', 'camera', materials.solid.metalGrey, {
            position: [0, 0, 0.1],
          })}
          {renderPart('camGlass', 'camera', materials.solid.lensGlass, {
            position: [0, 0, 0.145],
          })}
        </group>
        {showLabels && (
          <ComponentTag
            text="Camera"
            position={[0, 0.2, 0.14]}
            active={selectedComponentId === 'camera'}
          />
        )}
      </group>

      {/* 06 // MOTORS: Four Brushless DC Outrunner Motors */}
      <group
        name="motors"
        userData={{ componentId: 'motors' }}
        onClick={handleSelect('motors')}
      >
        {ROTOR_LAYOUT.map((rotor, idx) => (
          <group
            key={`motor-${rotor.id}`}
            ref={(el) => {
              motorRefs.current[idx] = el;
            }}
            name={`motor_${rotor.id}`}
            position={[rotor.x, 0.035, rotor.z]}
          >
            {renderPart('motorBase', 'motors', materials.solid.darkMetal, {
              position: [0, 0.017, 0],
            })}
            {renderPart('motorStator', 'motors', materials.solid.copper, {
              position: [0, 0.06, 0],
            })}
            {renderPart('motorBell', 'motors', materials.solid.graphite, {
              position: [0, 0.105, 0],
            })}
            {renderPart('motorCap', 'motors', materials.solid.metalGrey, {
              position: [0, 0.158, 0],
            })}
            {renderPart('motorShaft', 'motors', materials.solid.metalGrey, {
              position: [0, 0.205, 0],
            })}
            {showLabels && idx === 1 && (
              <ComponentTag
                text="BLDC Motors"
                position={[0.22, 0.1, 0]}
                active={selectedComponentId === 'motors'}
              />
            )}
          </group>
        ))}
      </group>

      {/* 07 // PROPELLERS: Four Tri-Blade Matched CW / CCW Propellers */}
      <group
        name="propellers"
        userData={{ componentId: 'propellers' }}
        onClick={handleSelect('propellers')}
      >
        {ROTOR_LAYOUT.map((rotor, idx) => {
          const bladeKey = rotor.dir === 1 ? 'bladeCW' : 'bladeCCW';
          return (
            <group
              key={`prop-${rotor.id}`}
              ref={(el) => {
                propRefs.current[idx] = el;
              }}
              name={`propeller_${rotor.id}`}
              position={[rotor.x, 0.235, rotor.z]}
            >
              {renderPart('propHub', 'propellers', materials.solid.propBlade)}
              {renderPart('propNut', 'propellers', materials.solid.metalGrey, {
                position: [0, 0.032, 0],
              })}
              {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((rotY, bIdx) =>
                renderPart(
                  bladeKey,
                  'propellers',
                  materials.solid.propBlade,
                  { rotation: [0, rotY, 0] },
                  `blade-${rotor.id}-${bIdx}`
                )
              )}
              {showLabels && idx === 0 && (
                <ComponentTag
                  text="Propellers"
                  position={[-0.24, 0.16, 0]}
                  active={selectedComponentId === 'propellers'}
                />
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

export default QuadcopterModel;
