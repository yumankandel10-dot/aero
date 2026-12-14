// AeroVision V1.0 educational dataset.
// Integrates Drone Lab quadcopter fundamentals with AR/VR Lab 3D and AR visualization.

export const SYSTEM_INFO = {
  wordmark: 'AeroVision',
  label: 'INTERACTIVE UAV EXPLORATION SYSTEM',
  version: 'V1.0',
  lab: 'IDEA LAB · DRONE LAB + AR/VR LAB PROJECT',
};

export const NAV_SECTIONS = [
  { code: '00', label: 'Overview', shortLabel: 'Overview', path: '/', end: true },
  { code: '01', label: 'Drone Explorer', shortLabel: 'Explorer', path: '/explorer' },
  { code: '02', label: 'Component Anatomy', shortLabel: 'Anatomy', path: '/anatomy' },
  { code: '03', label: 'Flight Mechanics', shortLabel: 'Mechanics', path: '/mechanics' },
  { code: '04', label: 'AR Experience', shortLabel: 'AR Mode', path: '/ar' },
  { code: '05', label: 'About Project', shortLabel: 'About', path: '/about' },
];

export const OVERVIEW_TECH_SPECS = [
  {
    code: 'SYS-01',
    label: 'Aircraft type',
    value: 'Quadcopter',
    detail: 'Four-rotor X-frame layout (illustrative)',
  },
  {
    code: 'SYS-02',
    label: 'Rotor count',
    value: '04',
    detail: '2 clockwise + 2 counter-clockwise rotors',
  },
  {
    code: 'SYS-03',
    label: 'Control axes',
    value: '03',
    detail: 'Pitch, Roll, and Yaw rotational axes',
  },
  {
    code: 'SYS-04',
    label: 'System purpose',
    value: 'Educational visualisation',
    detail: 'Drone Lab + AR/VR Lab learning console',
  },
];

export const OVERVIEW_MODULES = [
  {
    code: 'MOD-01',
    title: 'Drone Explorer',
    path: '/explorer',
    status: 'INTERACTIVE 3D',
    statusVariant: 'ready',
    summary:
      'Inspect the quadcopter in 3D with orbit rotation, zoom, assembled and exploded views, wireframe edges, component labels, and click selection.',
    specs: ['3D Viewport', 'Exploded & Wireframe'],
  },
  {
    code: 'MOD-02',
    title: 'Component Anatomy',
    path: '/anatomy',
    status: '07 SUBSYSTEMS',
    statusVariant: 'ready',
    summary:
      'Clear guide to the seven core quadcopter parts: frame, brushless motors, propellers, flight controller, ESCs, battery, and camera.',
    specs: ['Hardware Reference', 'Subsystem Inspector'],
  },
  {
    code: 'MOD-03',
    title: 'Flight Mechanics',
    path: '/mechanics',
    status: '3D FLIGHT LAB',
    statusVariant: 'ready',
    summary:
      'Interactive 3D laboratory demonstrating throttle, pitch, roll, and yaw with synchronized propeller speeds and motor output indicators.',
    specs: ['04 Control Modes', 'Live Motor Visuals'],
  },
  {
    code: 'MOD-04',
    title: 'AR Experience',
    path: '/ar',
    status: 'MOBILE AR + 3D',
    statusVariant: 'ready',
    summary:
      'Place the quadcopter on real tables using a compatible smartphone camera, or explore the interactive 3D preview on desktop browsers.',
    specs: ['Tabletop AR Ready', 'Desktop 3D Preview'],
  },
];

export const EXPLORER_BASELINE_SPECS = [
  { label: 'Airframe Layout', value: 'Symmetric X-Configuration Quadcopter' },
  { label: 'Propulsion', value: '4 Brushless Motors (2 CW / 2 CCW)' },
  { label: 'View Modes', value: 'Assembled, Exploded & Wireframe' },
  { label: 'Component Guide', value: 'Synchronized with 02 — Anatomy' },
];

export const COMPONENT_CATEGORIES = [
  'All',
  'Airframe',
  'Propulsion',
  'Avionics',
  'Power & Optics',
];

export const DRONE_COMPONENTS = [
  {
    id: 'frame',
    code: 'CMP-01',
    name: 'Frame (X-Configuration Chassis)',
    category: 'Airframe',
    partRef: 'SUB-FRM-01',
    subsystem: 'Structural Airframe',
    description:
      'The main skeleton of the quadcopter that holds all parts together in a balanced X-shape, consisting of lower and upper plates, four arms, and spacers.',
    functionRole:
      'Supports the four motor arms, houses the electronics at the center, and keeps weight balanced around the center of gravity.',
    specs: [
      { label: 'Layout (Illustrative)', value: 'Symmetric X-Frame' },
      { label: 'Typical Material', value: 'Lightweight Carbon / Composite' },
      { label: 'Assembly Role', value: 'Primary Structural Chassis' },
    ],
  },
  {
    id: 'motors',
    code: 'CMP-02',
    name: 'Brushless DC Motors (BLDC)',
    category: 'Propulsion',
    partRef: 'SUB-MTR-02',
    subsystem: 'Electro-Mechanical Propulsion',
    description:
      'Four electric motors mounted at the ends of the frame arms. Two spin clockwise (CW) and two spin counter-clockwise (CCW) so the drone does not spin uncontrollably.',
    functionRole:
      'Converts electrical power into fast, smooth shaft rotation to spin the propellers.',
    specs: [
      { label: 'Count (Illustrative)', value: '04 Units (2 CW / 2 CCW)' },
      { label: 'Motor Type', value: 'Outrunner Brushless DC' },
      { label: 'Key Benefit', value: 'High efficiency, low wear' },
    ],
  },
  {
    id: 'propellers',
    code: 'CMP-03',
    name: 'Propellers (Matched CW / CCW)',
    category: 'Propulsion',
    partRef: 'SUB-PRP-03',
    subsystem: 'Aerodynamic Lift',
    description:
      'Angled rotor blades attached to each motor shaft. Clockwise and counter-clockwise blade pairs are shaped to push air downward as they spin.',
    functionRole:
      'Pushes air downward to create upward lift (thrust) so the quadcopter can hover, climb, and steer.',
    specs: [
      { label: 'Pairing', value: '2x CW + 2x CCW Matched Pairs' },
      { label: 'Typical Material', value: 'Reinforced Polymer / Composite' },
      { label: 'Primary Output', value: 'Vertical Thrust & Lift' },
    ],
  },
  {
    id: 'fc',
    code: 'CMP-04',
    name: 'Flight Controller (FC + IMU)',
    category: 'Avionics',
    partRef: 'SUB-FCU-04',
    subsystem: 'Control & Stabilization',
    description:
      'The onboard control board mounted at the center of the drone. It contains motion sensors (gyroscope and accelerometer) that detect tilting and turning.',
    functionRole:
      'Reads sensor data and pilot commands, then tells each motor how fast to spin to keep the quadcopter level and responsive.',
    specs: [
      { label: 'Core Sensors', value: 'Gyroscope + Accelerometer (IMU)' },
      { label: 'Control Method', value: 'Closed-Loop Stabilization' },
      { label: 'Location', value: 'Central Avionics Bay' },
    ],
  },
  {
    id: 'esc',
    code: 'CMP-05',
    name: 'Electronic Speed Controllers (ESCs)',
    category: 'Propulsion',
    partRef: 'SUB-ESC-05',
    subsystem: 'Power Control',
    description:
      'Power-control circuits connected between the battery and each brushless motor, either on one shared board or on individual arms.',
    functionRole:
      'Translates speed signals from the flight controller into regulated electrical pulses that control each motor’s RPM.',
    specs: [
      { label: 'Channels', value: '04 Independent Motor Outputs' },
      { label: 'Input', value: 'Flight Controller Signal + DC Power' },
      { label: 'Role', value: 'Precise Motor RPM Regulation' },
    ],
  },
  {
    id: 'battery',
    code: 'CMP-06',
    name: 'Battery (LiPo Power Pack)',
    category: 'Power & Optics',
    partRef: 'SUB-BAT-06',
    subsystem: 'Energy Storage',
    description:
      'A rechargeable Lithium-Polymer (LiPo) battery pack mounted near the center of the frame to keep the drone balanced during flight.',
    functionRole:
      'Supplies high-current DC electricity to the ESCs and motors, plus lower-voltage power for the flight controller and camera.',
    specs: [
      { label: 'Typical Chemistry', value: 'Lithium-Polymer (LiPo)' },
      { label: 'Mounting', value: 'Near Center of Gravity' },
      { label: 'Function', value: 'Primary Onboard Power Supply' },
    ],
  },
  {
    id: 'camera',
    code: 'CMP-07',
    name: 'Camera (Forward Optical Unit)',
    category: 'Power & Optics',
    partRef: 'SUB-CAM-07',
    subsystem: 'Optical Payload',
    description:
      'A compact forward-facing camera mounted at the nose of the frame on a cushioned bracket to reduce motor vibration.',
    functionRole:
      'Provides a forward visual view for observation, inspection tasks, and framing orientation.',
    specs: [
      { label: 'Mount Position', value: 'Forward Nose Section' },
      { label: 'Support', value: 'Vibration-Damped Bracket' },
      { label: 'Orientation', value: 'Forward Facing' },
    ],
  },
];

export const FLIGHT_AXES = [
  {
    id: 'throttle',
    code: 'AXIS-01',
    name: 'Throttle',
    axisLabel: 'Vertical Axis (Lift)',
    subtitle: 'Up & Down Lift',
    definition:
      'Controls vertical climb and descent by changing total upward thrust across all four propellers equally.',
    directionLabel: 'Positive (+): Climb Up  |  Negative (-): Descend Down',
    negativeExplain: 'All 4 motors drop below 50% hover output; weight exceeds lift and the drone descends.',
    positiveExplain: 'All 4 motors rise above 50% hover output; lift exceeds weight and the drone climbs.',
    motorBehavior:
      'All four motors (M1–M4) speed up or slow down together by the exact same amount so the drone stays level without tilting or twisting.',
    practicalExample:
      'Taking off straight up from a landing pad, holding steady altitude, or lowering smoothly onto a table.',
    ruleText: 'ALL FOUR ROTORS (M1, M2, M3, M4) CHANGE SPEED EQUALLY',
  },
  {
    id: 'pitch',
    code: 'AXIS-02',
    name: 'Pitch',
    axisLabel: 'Lateral Axis (Side-to-Side Tilt)',
    subtitle: 'Tilt Forward & Backward',
    definition:
      'Tilts the nose of the quadcopter down or up around its side-to-side axis to move forward or backward.',
    directionLabel: 'Positive (+): Nose Down / Forward  |  Negative (-): Nose Up / Backward',
    negativeExplain: 'Front motors (M1, M2) speed up while rear motors (M3, M4) slow down, lifting the nose to fly backward.',
    positiveExplain: 'Rear motors (M3, M4) speed up while front motors (M1, M2) slow down, tilting the nose forward.',
    motorBehavior:
      'Creating a speed difference between the front pair (M1, M2) and rear pair (M3, M4) tilts the thrust vector forward or backward.',
    practicalExample:
      'Leaning the drone forward to fly down a hallway toward a target, or pitching back to brake and stop.',
    ruleText: 'FORWARD (+): REAR (M3, M4) ↑  //  FRONT (M1, M2) ↓',
  },
  {
    id: 'roll',
    code: 'AXIS-03',
    name: 'Roll',
    axisLabel: 'Longitudinal Axis (Nose-to-Tail Bank)',
    subtitle: 'Tilt Left & Right',
    definition:
      'Banks the quadcopter sideways around its nose-to-tail axis so it slides left or right.',
    directionLabel: 'Positive (+): Bank Right  |  Negative (-): Bank Left',
    negativeExplain: 'Right-side motors (M1, M4) speed up while left-side motors (M2, M3) slow down, banking the drone left.',
    positiveExplain: 'Left-side motors (M2, M3) speed up while right-side motors (M1, M4) slow down, banking the drone right.',
    motorBehavior:
      'Increasing output on one side while reducing the opposite side tilts the frame sideways without turning the nose.',
    practicalExample:
      'Sidestepping horizontally around a pillar or lining up the camera sideways over an inspection subject.',
    ruleText: 'BANK RIGHT (+): LEFT (M2, M3) ↑  //  RIGHT (M1, M4) ↓',
  },
  {
    id: 'yaw',
    code: 'AXIS-04',
    name: 'Yaw',
    axisLabel: 'Vertical Axis (Heading Rotation)',
    subtitle: 'Rotate Clockwise & Anti-Clockwise',
    definition:
      'Rotates the quadcopter heading left or right in place around its vertical center axis without tilting.',
    directionLabel: 'Positive (+): Turn Clockwise (CW)  |  Negative (-): Turn Anti-Clockwise (CCW)',
    negativeExplain: 'CW motors (M2, M4) speed up while CCW motors (M1, M3) slow down; opposite reaction torque turns the body anti-clockwise.',
    positiveExplain: 'CCW motors (M1, M3) speed up while CW motors (M2, M4) slow down; opposite reaction torque turns the body clockwise.',
    motorBehavior:
      'Each spinning propeller pushes back against the frame (reaction torque). Unbalancing CW vs CCW diagonal pairs twists the heading while keeping total lift steady.',
    practicalExample:
      'Turning the camera nose toward a new direction while hovering over one spot.',
    ruleText: 'TURN CW (+): CCW PAIR (M1, M3) ↑  //  CW PAIR (M2, M4) ↓',
  },
];

export const AR_INSTRUCTIONS = [
  {
    step: '01',
    title: 'Open AeroVision on a compatible smartphone',
    detail: 'Visit 04 — AR Experience over HTTPS using Android Chrome or iOS Safari.',
  },
  {
    step: '02',
    title: 'Launch the AR experience',
    detail: 'Tap LAUNCH AR EXPERIENCE when shown and allow camera access when prompted.',
  },
  {
    step: '03',
    title: 'Scan a flat, well-lit surface',
    detail: 'Slowly move your phone over a clear desk or table until surface tracking locks.',
  },
  {
    step: '04',
    title: 'Place the virtual quadcopter',
    detail: 'Tap the surface to anchor the drone at its ~30 cm tabletop scale.',
  },
  {
    step: '05',
    title: 'Move around the drone to inspect its structure',
    detail: 'Walk around the placed quadcopter to inspect its frame, motors, propellers, battery, and camera.',
  },
];

export const AR_COMPATIBILITY_MATRIX = [
  {
    platform: 'Android Smartphones',
    support: 'Chrome + Google AR Services',
    behavior: 'Supports placing the drone onto desks and floors using your phone camera (pending physical device test).',
    status: 'Mobile AR Ready',
  },
  {
    platform: 'iPhone & iPad (iOS)',
    support: 'Safari + Apple AR Quick Look',
    behavior: 'Supports tabletop AR viewing in Safari using automatic iOS model conversion (pending physical device test).',
    status: 'Mobile AR Ready',
  },
  {
    platform: 'Desktop & Laptop Browsers',
    support: 'Interactive 3D Preview',
    behavior: 'Shows the full 3D quadcopter with rotate and zoom controls instead of camera AR.',
    status: '3D Preview Mode',
  },
];

export const ABOUT_PROJECT_DATA = {
  problemStatement:
    'First-year engineering students often learn about drones from flat textbook diagrams that do not clearly show how parts fit together or move in 3D space. Physical quadcopters in a lab can also be costly or delicate to take apart repeatedly.',
  objectives: [
    'Combine Drone Lab hardware education with AR/VR Lab spatial visualization in a single accessible web console.',
    'Provide an interactive 3D quadcopter explorer with exploded assembly views, wireframe geometry, and component inspection.',
    'Demonstrate throttle, pitch, roll, and yaw flight mechanics interactively with synchronized rotor animations and motor outputs.',
    'Enable smartphone Augmented Reality tabletop placement with an interactive 3D fallback for desktop browsers.',
  ],
  educationalApplications: [
    'First-year engineering orientation across Drone Lab and AR/VR Lab sessions.',
    'Visual study aid for understanding multi-rotor subsystems, center-of-gravity placement, and CW/CCW motor pairing.',
    'Self-paced exploration of throttle, pitch, roll, and yaw control before hands-on flight testing.',
    'Portable tabletop AR demonstrations on smartphones without requiring specialized VR headsets.',
  ],
  labIntegrationStages: [
    {
      stage: '01 // DRONE LAB FUNDAMENTALS',
      status: 'ACTIVE',
      detail: 'Quadcopter frame, propulsion, avionics, and subsystem roles organized for first-year engineering students.',
    },
    {
      stage: '02 // 3D EXPLORER & ANATOMY',
      status: 'ACTIVE',
      detail: 'Interactive 3D assembly with exploded views, wireframe edges, component labels, and linked anatomical documentation.',
    },
    {
      stage: '03 // FLIGHT MECHANICS LAB',
      status: 'ACTIVE',
      detail: 'Interactive 3D demonstrations of throttle, pitch, roll, and yaw linked to relative motor output indicators.',
    },
    {
      stage: '04 // AR/VR LAB VIEWER',
      status: 'MOBILE AR READY',
      detail: 'Tabletop AR placement support for compatible smartphones (pending physical device testing) plus desktop 3D preview.',
    },
  ],
  techStack: [
    { name: 'React + Vite', role: 'Modular frontend interface and fast application bundling', state: 'ACTIVE' },
    { name: 'JavaScript + CSS', role: 'Application logic and CRT aerospace visual system', state: 'ACTIVE' },
    { name: 'Lucide Icons', role: 'Crisp technical interface iconography', state: 'ACTIVE' },
    { name: 'Three.js / React Three Fiber', role: 'Interactive 3D Drone Explorer and Flight Mechanics lab', state: 'ACTIVE' },
    { name: 'Google Model Viewer', role: '3D preview and smartphone AR placement', state: 'ACTIVE' },
  ],
  teamPlaceholder: {
    cohort: 'IDEA LAB · FIRST-YEAR ENGINEERING MINI PROJECT',
    department: 'Drone Lab & AR/VR Lab Interdisciplinary Integration',
    membersStatus: 'TEAM MEMBER NAMES AND MENTOR DETAILS TO BE ADDED LATER',
  },
};
