import * as THREE from 'three';

/**
 * Shared programmatic quadcopter geometry & material definitions.
 * Reused by both the interactive R3F QuadcopterModel and the GLTFExporter
 * pipeline that generates public/models/aerovision-quadcopter.glb.
 */

export const ROTOR_LAYOUT = [
  { id: 'M2', label: 'front-left', x: 0.88, z: 0.88, dir: 1, spinSign: -1 }, // CW
  { id: 'M1', label: 'front-right', x: -0.88, z: 0.88, dir: -1, spinSign: 1 }, // CCW
  { id: 'M3', label: 'rear-left', x: 0.88, z: -0.88, dir: -1, spinSign: 1 }, // CCW
  { id: 'M4', label: 'rear-right', x: -0.88, z: -0.88, dir: 1, spinSign: -1 }, // CW
];

function createPlateShape(halfW, halfL, chamfer) {
  const s = new THREE.Shape();
  s.moveTo(-halfW + chamfer, -halfL);
  s.lineTo(halfW - chamfer, -halfL);
  s.lineTo(halfW, -halfL + chamfer);
  s.lineTo(halfW, halfL - chamfer);
  s.lineTo(halfW - chamfer, halfL);
  s.lineTo(-halfW + chamfer, halfL);
  s.lineTo(-halfW, halfL - chamfer);
  s.lineTo(-halfW, -halfL + chamfer);
  s.closePath();
  return s;
}

function createArmGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.085, 0);
  shape.lineTo(0.085, 0);
  shape.lineTo(0.11, 1.05);
  shape.lineTo(0.145, 1.24);
  shape.lineTo(0.06, 1.38);
  shape.lineTo(-0.06, 1.38);
  shape.lineTo(-0.145, 1.24);
  shape.lineTo(-0.11, 1.05);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
    curveSegments: 4,
  });
  geo.rotateX(Math.PI / 2);
  return geo;
}

function createPropBladeGeometry(dir = 1) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.016);
  shape.quadraticCurveTo(0.16, -0.048 * dir, 0.39, -0.028 * dir);
  shape.quadraticCurveTo(0.5, 0, 0.47, 0.034 * dir);
  shape.quadraticCurveTo(0.24, 0.056 * dir, 0.03, 0.022);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.01,
    bevelEnabled: false,
    curveSegments: 6,
  });
  geo.rotateX(-Math.PI / 2 + dir * 0.22);
  geo.translate(0, -0.004, 0);
  return geo;
}

export function createQuadcopterGeometries() {
  const lowerPlateShape = createPlateShape(0.32, 0.56, 0.1);
  const lowerPlate = new THREE.ExtrudeGeometry(lowerPlateShape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 1,
  });
  lowerPlate.rotateX(-Math.PI / 2);

  const upperPlateShape = createPlateShape(0.28, 0.52, 0.09);
  const upperPlate = new THREE.ExtrudeGeometry(upperPlateShape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
  });
  upperPlate.rotateX(-Math.PI / 2);

  const arm = createArmGeometry();
  const bladeCW = createPropBladeGeometry(1);
  const bladeCCW = createPropBladeGeometry(-1);

  const standoff = new THREE.CylinderGeometry(0.02, 0.02, 0.26, 14);
  const screwHead = new THREE.CylinderGeometry(0.016, 0.016, 0.014, 6);
  const pcbBoard = new THREE.BoxGeometry(0.34, 0.02, 0.34);
  const mosfet = new THREE.BoxGeometry(0.042, 0.016, 0.032);
  const mcuChip = new THREE.BoxGeometry(0.11, 0.02, 0.11);
  const imuChip = new THREE.BoxGeometry(0.048, 0.016, 0.048);
  const usbPort = new THREE.BoxGeometry(0.06, 0.028, 0.09);
  const capacitor = new THREE.CylinderGeometry(0.032, 0.032, 0.095, 14);
  capacitor.rotateX(Math.PI / 2);

  const batteryBody = new THREE.BoxGeometry(0.36, 0.22, 0.68);
  const batteryStrap = new THREE.BoxGeometry(0.39, 0.24, 0.055);
  const powerPlug = new THREE.BoxGeometry(0.075, 0.055, 0.085);

  const camBracket = new THREE.BoxGeometry(0.26, 0.19, 0.16);
  const camBody = new THREE.BoxGeometry(0.2, 0.17, 0.15);
  const camBarrel = new THREE.CylinderGeometry(0.068, 0.074, 0.085, 16);
  camBarrel.rotateX(Math.PI / 2);
  const camGlass = new THREE.CylinderGeometry(0.052, 0.052, 0.016, 16);
  camGlass.rotateX(Math.PI / 2);

  const motorBase = new THREE.CylinderGeometry(0.125, 0.132, 0.035, 16);
  const motorStator = new THREE.CylinderGeometry(0.11, 0.11, 0.065, 16);
  const motorBell = new THREE.CylinderGeometry(0.132, 0.136, 0.085, 16);
  const motorCap = new THREE.CylinderGeometry(0.09, 0.132, 0.028, 16);
  const motorShaft = new THREE.CylinderGeometry(0.02, 0.02, 0.095, 12);
  const propHub = new THREE.CylinderGeometry(0.052, 0.056, 0.038, 16);
  const propNut = new THREE.CylinderGeometry(0.028, 0.032, 0.026, 6);

  return {
    lowerPlate,
    upperPlate,
    arm,
    bladeCW,
    bladeCCW,
    standoff,
    screwHead,
    pcbBoard,
    mosfet,
    mcuChip,
    imuChip,
    usbPort,
    capacitor,
    batteryBody,
    batteryStrap,
    powerPlug,
    camBracket,
    camBody,
    camBarrel,
    camGlass,
    motorBase,
    motorStator,
    motorBell,
    motorCap,
    motorShaft,
    propHub,
    propNut,
  };
}

export function createQuadcopterMaterials() {
  const createMat = (name, color, metalness = 0.35, roughness = 0.5) => {
    const mat = new THREE.MeshStandardMaterial({ color, metalness, roughness });
    mat.name = name;
    return mat;
  };

  const lensGlass = new THREE.MeshStandardMaterial({
    color: '#113042',
    metalness: 0.9,
    roughness: 0.12,
    emissive: '#144960',
    emissiveIntensity: 0.5,
  });
  lensGlass.name = 'av_lens_glass';

  const propBlade = new THREE.MeshStandardMaterial({
    color: '#5a889f',
    metalness: 0.28,
    roughness: 0.36,
  });
  propBlade.name = 'av_prop_blade';

  return {
    carbon: createMat('av_carbon', '#27323d', 0.3, 0.55),
    graphite: createMat('av_graphite', '#384654', 0.4, 0.45),
    metalGrey: createMat('av_metal_grey', '#97a7b5', 0.78, 0.28),
    darkMetal: createMat('av_dark_metal', '#4e5e6d', 0.7, 0.34),
    copper: createMat('av_copper', '#c27d4e', 0.74, 0.32),
    pcbGreen: createMat('av_pcb_green', '#24614d', 0.2, 0.6),
    chipBlack: createMat('av_chip_black', '#182028', 0.22, 0.42),
    goldPad: createMat('av_gold_pad', '#ddb35c', 0.84, 0.28),
    cyanAccent: createMat('av_cyan_accent', '#67cce8', 0.45, 0.3),
    batteryWrap: createMat('av_battery_wrap', '#273441', 0.22, 0.62),
    strap: createMat('av_battery_strap', '#1b2733', 0.12, 0.8),
    lensGlass,
    propBlade,
  };
}

function makeMesh(geo, mat, componentId, name) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = name;
  mesh.userData = { componentId };
  return mesh;
}

/**
 * Builds a clean, neutral, assembled Three.js Group scaled in metres for AR export.
 * Excludes grids, lights, cameras, axes, labels, and selection highlights.
 */
export function buildAssembledQuadcopterScene(metersPerUnit = 0.12) {
  const geometries = createQuadcopterGeometries();
  const materials = createQuadcopterMaterials();

  const assembly = new THREE.Group();
  assembly.name = 'AV_Quadcopter_Prototype';

  // 01 // FRAME
  const frameGroup = new THREE.Group();
  frameGroup.name = 'frame';
  frameGroup.userData = { componentId: 'frame' };

  const lowerPlateGroup = new THREE.Group();
  lowerPlateGroup.name = 'frame_lower_plate';
  lowerPlateGroup.add(makeMesh(geometries.lowerPlate, materials.carbon, 'frame', 'lower_plate_mesh'));
  [
    [-0.14, 0.14],
    [0.14, 0.14],
    [-0.14, -0.14],
    [0.14, -0.14],
  ].forEach(([sx, sz], idx) => {
    const screw = makeMesh(geometries.screwHead, materials.metalGrey, 'frame', `lower_screw_${idx}`);
    screw.position.set(sx, -0.005, sz);
    lowerPlateGroup.add(screw);
  });
  frameGroup.add(lowerPlateGroup);

  const standoffsGroup = new THREE.Group();
  standoffsGroup.name = 'frame_standoffs';
  [
    [-0.22, 0.42],
    [0.22, 0.42],
    [-0.22, -0.42],
    [0.22, -0.42],
  ].forEach(([sx, sz], idx) => {
    const standoff = makeMesh(geometries.standoff, materials.cyanAccent, 'frame', `standoff_${idx}`);
    standoff.position.set(sx, 0.155, sz);
    standoffsGroup.add(standoff);
  });
  frameGroup.add(standoffsGroup);

  const upperPlateGroup = new THREE.Group();
  upperPlateGroup.name = 'frame_upper_plate';
  upperPlateGroup.position.set(0, 0.28, 0);
  upperPlateGroup.add(makeMesh(geometries.upperPlate, materials.carbon, 'frame', 'upper_plate_mesh'));
  [
    [-0.22, 0.42],
    [0.22, 0.42],
    [-0.22, -0.42],
    [0.22, -0.42],
  ].forEach(([sx, sz], idx) => {
    const screw = makeMesh(geometries.screwHead, materials.metalGrey, 'frame', `top_screw_${idx}`);
    screw.position.set(sx, 0.036, sz);
    upperPlateGroup.add(screw);
  });
  frameGroup.add(upperPlateGroup);

  ROTOR_LAYOUT.forEach((rotor) => {
    const angle = Math.atan2(rotor.x, rotor.z);
    const armMesh = makeMesh(geometries.arm, materials.graphite, 'frame', `frame_arm_${rotor.id}`);
    armMesh.rotation.set(0, angle, 0);
    armMesh.position.set(0, 0.022, 0);
    frameGroup.add(armMesh);
  });
  assembly.add(frameGroup);

  // 02 // ESC
  const escGroup = new THREE.Group();
  escGroup.name = 'esc';
  escGroup.position.set(0, 0.05, 0);
  escGroup.userData = { componentId: 'esc' };
  escGroup.add(makeMesh(geometries.pcbBoard, materials.pcbGreen, 'esc', 'esc_pcb'));
  [
    [-0.12, 0.12],
    [0.12, 0.12],
    [-0.12, -0.12],
    [0.12, -0.12],
  ].forEach(([mx, mz], idx) => {
    const corner = new THREE.Group();
    corner.name = `esc_channel_${idx}`;
    corner.position.set(mx, 0.018, mz);
    corner.add(makeMesh(geometries.mosfet, materials.chipBlack, 'esc', `esc_mosfet_${idx}`));
    const pad = makeMesh(geometries.imuChip, materials.goldPad, 'esc', `esc_pad_${idx}`);
    pad.scale.set(0.5, 0.5, 0.5);
    pad.position.set(Math.sign(mx) * 0.032, -0.002, Math.sign(mz) * 0.032);
    corner.add(pad);
    escGroup.add(corner);
  });
  const cap = makeMesh(geometries.capacitor, materials.darkMetal, 'esc', 'esc_capacitor');
  cap.position.set(0, 0.025, -0.19);
  escGroup.add(cap);
  assembly.add(escGroup);

  // 03 // FC
  const fcGroup = new THREE.Group();
  fcGroup.name = 'fc';
  fcGroup.position.set(0, 0.15, 0);
  fcGroup.userData = { componentId: 'fc' };
  fcGroup.add(makeMesh(geometries.pcbBoard, materials.pcbGreen, 'fc', 'fc_pcb'));
  const mcu = makeMesh(geometries.mcuChip, materials.chipBlack, 'fc', 'fc_mcu');
  mcu.position.set(0, 0.018, 0);
  fcGroup.add(mcu);
  const imu = makeMesh(geometries.imuChip, materials.darkMetal, 'fc', 'fc_imu');
  imu.position.set(0.095, 0.016, 0.085);
  fcGroup.add(imu);
  const usb = makeMesh(geometries.usbPort, materials.metalGrey, 'fc', 'fc_usbc');
  usb.position.set(-0.155, 0.018, 0);
  fcGroup.add(usb);
  assembly.add(fcGroup);

  // 04 // BATTERY
  const batteryGroup = new THREE.Group();
  batteryGroup.name = 'battery';
  batteryGroup.position.set(0, 0.43, -0.03);
  batteryGroup.userData = { componentId: 'battery' };
  batteryGroup.add(makeMesh(geometries.batteryBody, materials.batteryWrap, 'battery', 'battery_pack'));
  const strapF = makeMesh(geometries.batteryStrap, materials.strap, 'battery', 'battery_strap_front');
  strapF.position.set(0, 0, 0.16);
  batteryGroup.add(strapF);
  const strapR = makeMesh(geometries.batteryStrap, materials.strap, 'battery', 'battery_strap_rear');
  strapR.position.set(0, 0, -0.16);
  batteryGroup.add(strapR);
  const band = makeMesh(geometries.batteryStrap, materials.cyanAccent, 'battery', 'battery_band');
  band.scale.set(1.005, 0.25, 1.3);
  band.position.set(0, 0.08, 0);
  batteryGroup.add(band);
  const plug = makeMesh(geometries.powerPlug, materials.goldPad, 'battery', 'battery_plug');
  plug.position.set(0.1, 0.03, -0.37);
  batteryGroup.add(plug);
  assembly.add(batteryGroup);

  // 05 // CAMERA
  const cameraGroup = new THREE.Group();
  cameraGroup.name = 'camera';
  cameraGroup.position.set(0, 0.15, 0.56);
  cameraGroup.userData = { componentId: 'camera' };
  const bracket = makeMesh(geometries.camBracket, materials.graphite, 'camera', 'camera_bracket');
  bracket.position.set(0, 0, -0.04);
  cameraGroup.add(bracket);
  const camTilt = new THREE.Group();
  camTilt.name = 'camera_tilt_housing';
  camTilt.rotation.set(-0.22, 0, 0);
  camTilt.add(makeMesh(geometries.camBody, materials.darkMetal, 'camera', 'camera_body'));
  const barrel = makeMesh(geometries.camBarrel, materials.metalGrey, 'camera', 'camera_barrel');
  barrel.position.set(0, 0, 0.1);
  camTilt.add(barrel);
  const glass = makeMesh(geometries.camGlass, materials.lensGlass, 'camera', 'camera_lens');
  glass.position.set(0, 0, 0.145);
  camTilt.add(glass);
  cameraGroup.add(camTilt);
  assembly.add(cameraGroup);

  // 06 // MOTORS
  const motorsGroup = new THREE.Group();
  motorsGroup.name = 'motors';
  motorsGroup.userData = { componentId: 'motors' };
  ROTOR_LAYOUT.forEach((rotor) => {
    const motor = new THREE.Group();
    motor.name = `motor_${rotor.id}`;
    motor.position.set(rotor.x, 0.035, rotor.z);

    const base = makeMesh(geometries.motorBase, materials.darkMetal, 'motors', `motor_${rotor.id}_base`);
    base.position.set(0, 0.017, 0);
    motor.add(base);

    const stator = makeMesh(geometries.motorStator, materials.copper, 'motors', `motor_${rotor.id}_stator`);
    stator.position.set(0, 0.06, 0);
    motor.add(stator);

    const bell = makeMesh(geometries.motorBell, materials.graphite, 'motors', `motor_${rotor.id}_bell`);
    bell.position.set(0, 0.105, 0);
    motor.add(bell);

    const capM = makeMesh(geometries.motorCap, materials.metalGrey, 'motors', `motor_${rotor.id}_cap`);
    capM.position.set(0, 0.158, 0);
    motor.add(capM);

    const shaft = makeMesh(geometries.motorShaft, materials.metalGrey, 'motors', `motor_${rotor.id}_shaft`);
    shaft.position.set(0, 0.205, 0);
    motor.add(shaft);

    motorsGroup.add(motor);
  });
  assembly.add(motorsGroup);

  // 07 // PROPELLERS (Stationary neutral assembled state)
  const propsGroup = new THREE.Group();
  propsGroup.name = 'propellers';
  propsGroup.userData = { componentId: 'propellers' };
  ROTOR_LAYOUT.forEach((rotor) => {
    const prop = new THREE.Group();
    prop.name = `propeller_${rotor.id}`;
    prop.position.set(rotor.x, 0.235, rotor.z);

    prop.add(makeMesh(geometries.propHub, materials.propBlade, 'propellers', `prop_${rotor.id}_hub`));
    const nut = makeMesh(geometries.propNut, materials.metalGrey, 'propellers', `prop_${rotor.id}_nut`);
    nut.position.set(0, 0.032, 0);
    prop.add(nut);

    const bladeGeo = rotor.dir === 1 ? geometries.bladeCW : geometries.bladeCCW;
    [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((rotY, bIdx) => {
      const blade = makeMesh(bladeGeo, materials.propBlade, 'propellers', `prop_${rotor.id}_blade_${bIdx}`);
      blade.rotation.set(0, rotY, 0);
      prop.add(blade);
    });

    propsGroup.add(prop);
  });
  assembly.add(propsGroup);

  // Scale to realistic AR physical dimensions in metres, centre X/Z at 0, and place base on y = 0
  assembly.scale.setScalar(metersPerUnit);
  assembly.updateMatrixWorld(true);

  const rawBox = new THREE.Box3().setFromObject(assembly);
  const rawCenter = new THREE.Vector3();
  rawBox.getCenter(rawCenter);

  assembly.position.set(-rawCenter.x, -rawBox.min.y, -rawCenter.z);
  assembly.updateMatrixWorld(true);

  const root = new THREE.Scene();
  root.name = 'AeroVision_AR_Asset';
  root.add(assembly);
  root.updateMatrixWorld(true);

  const finalBox = new THREE.Box3().setFromObject(assembly);

  return { root, assembly, geometries, materials, finalBox };
}
