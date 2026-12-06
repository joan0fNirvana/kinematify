
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene, camera, renderer, controls;
let vehicle, animationId;
let resizeObserver;

const loader = new GLTFLoader();

let cameraMode = 'perspective';

const routePresets = {
  straight: [
    [-12, 0, 10],
    [8, 0, 5]
  ],

  lShape: [
    [-12, 0, 10],
    [-12, 0, 0],
    [-4, 0, 0],
    [-4, 0, -8],
    [8, 0, -8],
    [8, 0, 5]
  ],

  zigzag: [
    [-12, 0, 10],
    [-6, 0, 0],
    [-12, 0, -8],
    [0, 0, -3],
    [8, 0, 5]
  ],

  square: [
    [-8, 0, 8],
    [-8, 0, -8],
    [8, 0, -8],
    [8, 0, 8],
    [-8, 0, 8]
  ]
};

let route = routePresets.lShape.map(
  point => new THREE.Vector3(...point)
);

let currentSegment = 0;
let segmentProgress = 0;
let speed = 5;
let isMoving = false;

let distanceTravelled = 0;
let elapsedTime = 0;
let timerElement;

let travelledLine;
let routeLine;
let displacementArrow;
let velocityArrow;

let readout;
let startPosition;
let startMarker;
let endMarker;


// =====================================
// INITIALIZE SIMULATION
// =====================================

export function initDistanceDisplacement(container) {
  if (!container || container.dataset.initialized === 'true') return;

  container.dataset.initialized = 'true';

  // Panel informasi
  readout = document.createElement('div');
  readout.className = 'distance-readout';

  readout.innerHTML = `
    <div class="readout-item">
      <span>JARAK</span>
      <strong id="distance-value">0.00 m</strong>
    </div>

    <div class="readout-item">
      <span>PERPINDAHAN</span>
      <strong id="displacement-value">0.00 m</strong>
    </div>

    <div class="readout-item">
  <span>WAKTU</span>
  <strong id="simulation-time">00:00.00</strong>
</div>

    <div class="readout-item">
      <span>KELAJUAN</span>
      <strong id="speed-value">5.00 m/s</strong>
    </div>

    <div class="readout-item">
      <span>KECEPATAN</span>
      <strong id="velocity-value">0.00 m/s</strong>
    </div>

    <div class="readout-item">
      <span>VEKTOR X</span>
      <strong id="velocity-x">0.00 m/s</strong>
    </div>

    <div class="readout-item">
      <span>VEKTOR Y</span>
      <strong id="velocity-z">0.00 m/s</strong>
    </div>
  `;

  container.appendChild(readout);

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdceaf4);

  camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );

  camera.position.set(15, 13, 18);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(0, 0, 0);
  controls.maxPolarAngle = Math.PI / 2.05;

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 2));

  const light = new THREE.DirectionalLight(0xffffff, 2);
  light.position.set(10, 20, 10);
  scene.add(light);

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.MeshStandardMaterial({ color: 0x91b58b })
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  // Grid
  const grid = new THREE.GridHelper(
    60,
    30,
    0x526b60,
    0xb0c3b4
  );

  scene.add(grid);



  // Route line
  startPosition = route[0].clone();

  routeLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(
      route.map(point =>
        new THREE.Vector3(point.x, 0.08, point.z)
      )
    ),
    new THREE.LineBasicMaterial({ color: 0x94a3b8 })
  );

  scene.add(routeLine);

  // Travelled distance line
  travelledLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({
      color: 0x2563eb,
      linewidth: 3
    })
  );

  scene.add(travelledLine);

  // Displacement arrow (green)
  displacementArrow = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(startPosition.x, 0.25, startPosition.z),
    0.001,
    0x16a34a,
    0.8,
    0.4
  );

  displacementArrow.visible = false;
  scene.add(displacementArrow);

  // Velocity arrow (orange)
  velocityArrow = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 0.5, 0),
    0.001,
    0xf97316,
    0.8,
    0.4
  );

  velocityArrow.visible = false;
  scene.add(velocityArrow);

  // Start marker
  startMarker = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0x16a34a })
  );

  startMarker.position.copy(route[0]);
  startMarker.position.y = 0.4;
  scene.add(startMarker);

  // End marker
  endMarker = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xdc2626 })
  );

  endMarker.position.copy(route[route.length - 1]);
  endMarker.position.y = 0.4;
  scene.add(endMarker);

  // Vehicle
  vehicle = new THREE.Group();
  scene.add(vehicle);

  vehicle.position.copy(route[0]);

  loader.load(
    '/models/car1_kti.glb',
    gltf => {
      const model = gltf.scene;

      model.scale.setScalar(1);

      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());

      model.position.x = -center.x;
      model.position.z = -center.z;
      model.position.y = -box.min.y;

      vehicle.add(model);
      vehicle.position.copy(route[0]);
    },
    undefined,
    error => {
      console.error('Gagal memuat model mobil:', error);
    }
  );

  // Animation
  const clock = new THREE.Clock();

  function animate() {
    animationId = requestAnimationFrame(animate);

    const delta = clock.getDelta();

if (isMoving && vehicle) {
  elapsedTime += delta;
  moveVehicle(delta);
}

    updateMeasurements();

    controls.update();
    renderer.render(scene, camera);
  }

  animate();

  // Responsive canvas
  resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });

  resizeObserver.observe(container);

  updateMeasurements();
}


// =====================================
//TIME

function formatSimulationTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    `${String(minutes).padStart(2, '0')}:` +
    `${seconds.toFixed(2).padStart(5, '0')}`
  );
}

// =====================================
// MOVE VEHICLE
// =====================================

function moveVehicle(delta) {
  if (currentSegment >= route.length - 1) {
    isMoving = false;
    return;
  }

  const start = route[currentSegment];
  const end = route[currentSegment + 1];

  const segmentLength = start.distanceTo(end);

  if (segmentLength === 0) {
    currentSegment++;
    segmentProgress = 0;
    return;
  }

  const previousProgress = segmentProgress;

  segmentProgress += (speed * delta) / segmentLength;

  const actualProgress = Math.min(segmentProgress, 1);

  vehicle.position.lerpVectors(
    start,
    end,
    actualProgress
  );

  distanceTravelled +=
    (actualProgress - previousProgress) * segmentLength;

  // Vehicle faces its movement direction
  const direction = new THREE.Vector3().subVectors(end, start);

  vehicle.rotation.y = Math.atan2(direction.x, direction.z);

  if (segmentProgress >= 1) {
    currentSegment++;
    segmentProgress = 0;

    if (currentSegment >= route.length - 1) {
      isMoving = false;
    }
  }
}


// =====================================
// UPDATE ALL MEASUREMENTS
// =====================================

function updateMeasurements() {
  if (!vehicle || !startPosition) return;

  const currentPosition = vehicle.position;

  // 1. Update travelled route line
  const travelledPoints = [];

  for (let i = 0; i <= currentSegment; i++) {
    travelledPoints.push(
      new THREE.Vector3(
        route[i].x,
        0.15,
        route[i].z
      )
    );
  }

  travelledPoints.push(
    new THREE.Vector3(
      currentPosition.x,
      0.15,
      currentPosition.z
    )
  );

  if (travelledLine) {
    travelledLine.geometry.dispose();

    travelledLine.geometry =
      new THREE.BufferGeometry().setFromPoints(travelledPoints);
  }

  // 2. Calculate displacement
  const dx = currentPosition.x - startPosition.x;
  const dz = currentPosition.z - startPosition.z;

  const displacement = Math.sqrt(dx * dx + dz * dz);

  // 3. Update displacement arrow
  if (displacementArrow) {
    if (displacement > 0.01) {
      const displacementDirection = new THREE.Vector3(
        dx,
        0,
        dz
      ).normalize();

      displacementArrow.position.set(
        startPosition.x,
        0.25,
        startPosition.z
      );

      displacementArrow.setDirection(displacementDirection);

      displacementArrow.setLength(
        displacement,
        Math.min(0.8, displacement * 0.25),
        Math.min(0.4, displacement * 0.15)
      );

      displacementArrow.visible = true;
    } else {
      displacementArrow.visible = false;
    }
  }

  // 4. Calculate velocity vector
  let velocityX = 0;
  let velocityZ = 0;

  if (isMoving && currentSegment < route.length - 1) {
    const segmentStart = route[currentSegment];
    const segmentEnd = route[currentSegment + 1];

    const direction = new THREE.Vector3().subVectors(
      segmentEnd,
      segmentStart
    ).normalize();

    velocityX = direction.x * speed;
    velocityZ = direction.z * speed;
  }

  const velocityMagnitude = Math.sqrt(
    velocityX ** 2 + velocityZ ** 2
  );

  // 5. Update velocity arrow
  if (velocityArrow && velocityMagnitude > 0.01) {
    const velocityDirection = new THREE.Vector3(
      velocityX,
      0,
      velocityZ
    ).normalize();

    velocityArrow.position.set(
      currentPosition.x,
      0.5,
      currentPosition.z
    );

    velocityArrow.setDirection(velocityDirection);

    velocityArrow.setLength(
      Math.min(velocityMagnitude * 0.3, 5),
      0.8,
      0.4
    );

    velocityArrow.visible = true;
  } else if (velocityArrow) {
    velocityArrow.visible = false;
  }

// 6. Update readout values
const distanceElement = document.getElementById('distance-value');
const displacementElement = document.getElementById('displacement-value');
const speedElement = document.getElementById('speed-value');
const velocityElement = document.getElementById('velocity-value');
const velocityXElement = document.getElementById('velocity-x');
const velocityZElement = document.getElementById('velocity-z');

timerElement = document.getElementById('simulation-time');

// Calculate average speed
const averageSpeed = elapsedTime > 0
  ? distanceTravelled / elapsedTime
  : 0;

if (distanceElement) {
  distanceElement.textContent =
    `${distanceTravelled.toFixed(2)} m`;
}

if (displacementElement) {
  displacementElement.textContent =
    `${displacement.toFixed(2)} m`;
}

if (speedElement) {
  speedElement.textContent =
    `${speed.toFixed(2)} m/s`;
}

if (velocityElement) {
  velocityElement.textContent =
    `${velocityMagnitude.toFixed(2)} m/s`;
}

if (velocityXElement) {
  velocityXElement.textContent =
    `${velocityX.toFixed(2)} m/s`;
}

if (velocityZElement) {
  velocityZElement.textContent =
    `${velocityZ.toFixed(2)} m/s`;
}

if (timerElement) {
  timerElement.textContent =
    formatSimulationTime(elapsedTime);
}

}


// =====================================
// SIMULATION CONTROLS
// =====================================

export function playDistanceSimulation() {
  if (!vehicle || currentSegment >= route.length - 1) return;
  isMoving = true;
}

export function pauseDistanceSimulation() {
  isMoving = false;
}

export function resetDistanceSimulation() {
  isMoving = false;

  currentSegment = 0;
  segmentProgress = 0;
  distanceTravelled = 0;
  elapsedTime = 0;

  if (vehicle) {
    vehicle.position.copy(route[0]);
    vehicle.position.y = 0;
    vehicle.rotation.set(0, 0, 0);
  }

  updateMeasurements();
}


// =====================================
// SPEED CONTROL
// =====================================

export function setDistanceSpeed(newSpeed) {
  const parsedSpeed = Number(newSpeed);

  if (!Number.isFinite(parsedSpeed)) return;

  speed = Math.max(1, Math.min(20, parsedSpeed));

  updateMeasurements();
}


// =====================================
// ROUTE CONTROL
// =====================================

export function setDistanceRoute(routeName) {
  if (!routePresets[routeName]) {
    console.warn('Lintasan tidak ditemukan:', routeName);
    return;
  }

  isMoving = false;

  route = routePresets[routeName].map(
    point => new THREE.Vector3(...point)
  );

  resetRouteObjects();
}


// =====================================
// CUSTOM ROUTE
// =====================================

export function setCustomDistanceRoute(points) {
  if (!points || points.length < 2) {
    console.warn('Lintasan membutuhkan minimal 2 titik.');
    return false;
  }

  isMoving = false;

  route = points.map(point =>
    new THREE.Vector3(point.x, 0, point.z)
  );

  resetRouteObjects();

  return true;
}


// =====================================
// RESET ROUTE OBJECTS
// =====================================

function resetRouteObjects() {
  startPosition = route[0].clone();

  currentSegment = 0;
  segmentProgress = 0;
  distanceTravelled = 0;
  elapsedTime = 0;

  if (vehicle) {
    vehicle.position.copy(startPosition);
    vehicle.position.y = 0;
    vehicle.rotation.set(0, 0, 0);
  }

  if (routeLine) {
    routeLine.geometry.dispose();

    routeLine.geometry =
      new THREE.BufferGeometry().setFromPoints(
        route.map(point =>
          new THREE.Vector3(point.x, 0.08, point.z)
        )
      );
  }

  if (startMarker) {
    startMarker.position.copy(startPosition);
    startMarker.position.y = 0.4;
  }

  if (endMarker) {
    endMarker.position.copy(route[route.length - 1]);
    endMarker.position.y = 0.4;
  }

  if (travelledLine) {
    travelledLine.geometry.dispose();

    travelledLine.geometry =
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(
          startPosition.x,
          0.15,
          startPosition.z
        )
      ]);
  }

  if (displacementArrow) {
    displacementArrow.visible = false;
  }

  if (velocityArrow) {
    velocityArrow.visible = false;
  }

  updateMeasurements();
}


// =====================================
// CAMERA CONTROL
// =====================================

export function setDistanceCameraMode(mode) {
  if (!camera || !controls) return;

  cameraMode = mode;

  if (cameraMode === 'top') {
    camera.position.set(0, 35, 0.01);
    controls.target.set(0, 0, 0);
  } else {
    camera.position.set(15, 13, 18);
    controls.target.set(0, 0, 0);
  }

  controls.update();
}
