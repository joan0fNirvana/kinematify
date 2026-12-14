import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ==========================================
// GLBB DRIVING SIMULATION
// ==========================================

export function initGLBBDrivingSimulation(container) {
  if (!container) {
    console.error('Container GLBB tidak ditemukan!');
    return;
  }

  // Hindari inisialisasi berulang
  if (container.dataset.initialized === 'true') return;
  container.dataset.initialized = 'true';

  // ==========================================
  // HTML SIMULASI
  // ==========================================

  container.innerHTML = `
    <div class="glbb-sim-wrapper">

  <div class="glbb-action-buttons">
    <button id="glbb-play-btn">Play</button>
    <button id="glbb-pause-btn">Pause</button>
    <button id="glbb-reset-btn">Reset</button>
  </div>

     <!-- STATISTIK DI ATAS VIEWPORT -->
<div class="glbb-stats">
  <div class="glbb-stat">
    <span>Kecepatan</span>
    <strong id="glbb-speed">0.00 <small>m/s</small></strong>
  </div>

  <div class="glbb-stat">
    <span>Percepatan</span>
    <strong id="glbb-acceleration">0.00 <small>m/s²</small></strong>
  </div>

  <div class="glbb-stat">
    <span>Jarak Tempuh</span>
    <strong id="glbb-distance">0.00 <small>m</small></strong>
  </div>

  <div class="glbb-stat">
    <span>Waktu</span>
    <strong id="glbb-time">0.00 <small>s</small></strong>
  </div>
</div>

 <div class="glbb-scene" id="glbb-scene">
        <div class="glbb-loading" id="glbb-loading">
          Memuat model mobil...
        </div>
      </div>

<!-- KONTROL LANGSUNG DI BAWAH VIEWPORT -->
<div class="glbb-control-panel">

  

  <div class="glbb-controls">

    <div class="glbb-steering">
      <button class="glbb-control-btn" id="glbb-left-btn"
        aria-label="Belok kiri">←</button>

      <button class="glbb-control-btn" id="glbb-right-btn"
        aria-label="Belok kanan">→</button>
    </div>

    <div class="glbb-driving">
      <button class="glbb-control-btn glbb-gas-btn"
        id="glbb-gas-btn">GAS</button>

      <button class="glbb-control-btn glbb-brake-btn"
        id="glbb-brake-btn">REM</button>

      <button class="glbb-control-btn glbb-reverse-btn"
        id="glbb-reverse-btn">MUNDUR</button>
    </div>

    

  <div class="glbb-keyboard-info">
    <span>W / ↑ : Gas</span>
    <span>S / ↓ : Rem</span>
    <span>A / ← : Kiri</span>
    <span>D / → : Kanan</span>
    <span>R : Mundur</span>
  </div>

  </div>


<!-- PENGATURAN FISIKA GLBB -->
<div class="glbb-physics-settings">

  <div class="glbb-physics-header">
    <h3>Pengaturan Gerak</h3>
    <p>Atur besar percepatan dan perlambatan kendaraan.</p>
  </div>

  <div class="glbb-setting-item">
    <div class="glbb-setting-label">
      <label for="glbb-engine-acceleration">
        Percepatan (Gas)
      </label>
      <strong id="glbb-engine-value">4.0 m/s²</strong>
    </div>

    <input
      type="range"
      id="glbb-engine-acceleration"
      min="0.5"
      max="10"
      step="0.5"
      value="4"
    />
  </div>

  <div class="glbb-setting-item">
    <div class="glbb-setting-label">
      <label for="glbb-brake-acceleration">
        Perlambatan (Rem)
      </label>
      <strong id="glbb-brake-value">7.0 m/s²</strong>
    </div>

    <input
      type="range"
      id="glbb-brake-acceleration"
      min="0.5"
      max="10"
      step="0.5"
      value="7"
    />
  </div>

</div>



  <p class="glbb-sim-note">
    Catatan: Simulasi menggunakan model percepatan konstan
    saat tombol gas atau rem ditekan.
  </p>

</div>
    </div>

          <!-- GRAFIK REAL-TIME -->
      <div class="glbb-graphs">

        <div class="glbb-graph-card">
          <h3>Grafik Kecepatan–Waktu (v–t)</h3>
          <p>Perubahan kecepatan mobil terhadap waktu.</p>
          <canvas id="glbb-velocity-graph"></canvas>
        </div>

        <div class="glbb-graph-card">
          <h3>Grafik Jarak–Waktu (s–t)</h3>
          <p>Perubahan jarak tempuh mobil terhadap waktu.</p>
          <canvas id="glbb-distance-graph"></canvas>
        </div>

      </div>



  </div>

</div>

  `;

 

  // ==========================================
  // THREE.JS SCENE
  // ==========================================

  const sceneContainer = container.querySelector('#glbb-scene');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9bc5df);
  scene.fog = new THREE.Fog(0x9bc5df, 100, 350);

  const camera = new THREE.PerspectiveCamera(
    60,
    sceneContainer.clientWidth / sceneContainer.clientHeight,
    0.1,
    1000
  );

  camera.position.set(0, 5, 11);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    sceneContainer.clientWidth,
    sceneContainer.clientHeight
  );
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  sceneContainer.appendChild(renderer.domElement);

  // ==========================================
  // LIGHTING
  // ==========================================

  const ambientLight = new THREE.HemisphereLight(
    0xffffff,
    0x667766,
    2
  );
  scene.add(ambientLight);

  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(-30, 50, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  scene.add(sun);

  // ==========================================
  // ROAD
  // ==========================================


  // ==========================================
  // ROAD - SUBURBAN NEIGHBORHOOD
  // ==========================================

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({
      color: 0x47734b,
      roughness: 1
    })
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.12;
  ground.receiveShadow = true;
  scene.add(ground);

  const roadMaterial = new THREE.MeshStandardMaterial({
    color: 0x30343b,
    roughness: 1
  });

  const roadWidth = 12;
  const roadLength = 180;

  // Area jalan yang nantinya digunakan
  // untuk memeriksa batas pergerakan mobil.
  const drivableAreas = [];

  function addRoad(x, z, horizontal = false) {
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(
        horizontal ? roadLength : roadWidth,
        horizontal ? roadWidth : roadLength
      ),
      roadMaterial
    );

    road.rotation.x = -Math.PI / 2;
    road.position.set(x, -0.08, z);
    road.receiveShadow = true;
    scene.add(road);

    drivableAreas.push({
      x,
      z,
      halfWidth: roadWidth / 2,
      halfLength: roadLength / 2,
      horizontal
    });
  }

  // Tiga jalan vertikal
  [-30, 0, 30].forEach(x => {
    addRoad(x, 0, false);
  });

  // Tiga jalan horizontal
  [-30, 0, 30].forEach(z => {
    addRoad(0, z, true);
  });

  // ==========================================
  // ROAD MARKINGS
  // ==========================================

  const lineMaterial = new THREE.MeshBasicMaterial({
    color: 0xf8e9a1
  });

  function addRoadMarking(x, z, horizontal = false) {
    const marking = new THREE.Mesh(
      new THREE.BoxGeometry(
        horizontal ? 5 : 0.13,
        0.025,
        horizontal ? 0.13 : 5
      ),
      lineMaterial
    );

    marking.position.set(x, -0.04, z);
    scene.add(marking);
  }

  // Marka jalan vertikal
  [-30, 0, 30].forEach(x => {
    for (let z = -85; z <= 85; z += 12) {
      addRoadMarking(x, z, false);
    }
  });

  // Marka jalan horizontal
  [-30, 0, 30].forEach(z => {
    for (let x = -85; x <= 85; x += 12) {
      addRoadMarking(x, z, true);
    }
  });


  // ==========================================
  // MOBIL BLENDER
  // ==========================================

  const car = new THREE.Group();
  scene.add(car);

  const loader = new GLTFLoader();


  // ==========================================
  // ENVIRONMENT MODELS - HOUSES & CATS
  // ==========================================

// ==========================================
// COLLISION SYSTEM
// ==========================================

const environmentColliders = [];

  function loadEnvironmentModel(path, targetSize, placements) {
    loader.load(
      path,
      (gltf) => {
        const originalModel = gltf.scene;

        // Normalisasi ukuran model
        const initialBox = new THREE.Box3().setFromObject(originalModel);
        const initialSize = new THREE.Vector3();
        initialBox.getSize(initialSize);

        const maxDimension = Math.max(
          initialSize.x,
          initialSize.y,
          initialSize.z
        );

        const scale = targetSize / maxDimension;
        originalModel.scale.setScalar(scale);

        // Pusatkan model dan letakkan di permukaan tanah
        const scaledBox = new THREE.Box3().setFromObject(originalModel);
        const center = new THREE.Vector3();
        scaledBox.getCenter(center);

        originalModel.position.x -= center.x;
        originalModel.position.z -= center.z;
        originalModel.position.y -= scaledBox.min.y;

        originalModel.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        // Buat salinan model di setiap posisi
       placements.forEach((placement) => {
  const object = originalModel.clone(true);

  object.position.set(
    placement.x,
    originalModel.position.y,
    placement.z
  );

  object.rotation.y = placement.rotation || 0;

  scene.add(object);

  // Simpan batas objek untuk collision
  object.updateMatrixWorld(true);

const collider = new THREE.Box3().setFromObject(object);

// Perkecil area collision agar tidak terlalu sensitif
collider.min.x += 0.8;
collider.max.x -= 0.8;
collider.min.z += 0.8;
collider.max.z -= 0.8;

// Abaikan bagian atas objek
collider.max.y = collider.min.y + 3;

environmentColliders.push(collider);
});

        console.log(`${path} berhasil dimuat!`);
      },
      undefined,
      (error) => {
        console.error(`Gagal memuat ${path}:`, error);
      }
    );
  }

  // RUMAH PERTAMA
 loadEnvironmentModel('/models/house.glb', 9, [
  // Area sudut
  { x: -60, z: -60, rotation: 0 },
  { x: 60, z: -60, rotation: Math.PI / 2 },
  { x: -60, z: 60, rotation: Math.PI },
  { x: 60, z: 60, rotation: -Math.PI / 2 },

  // Area tengah kompleks
  { x: -60, z: -15, rotation: 0 },
  { x: 60, z: -15, rotation: Math.PI },
  { x: -60, z: 15, rotation: Math.PI / 2 },
  { x: 60, z: 15, rotation: -Math.PI / 2 }
]);

  // RUMAH KEDUA
 loadEnvironmentModel('/models/house1.glb', 9, [
  { x: -15, z: -60, rotation: Math.PI / 2 },
  { x: 15, z: 60, rotation: -Math.PI / 2 },

  // Area dalam kompleks
  { x: -15, z: -15, rotation: 0 },
  { x: 15, z: -15, rotation: Math.PI },
  { x: -15, z: 15, rotation: Math.PI / 2 },
  { x: 15, z: 15, rotation: -Math.PI / 2 }
]);

  // KARAKTER KUCING PERTAMA
loadEnvironmentModel('/models/cat1.glb', 2.5, [
  { x: -49, z: -53, rotation: 0 },
  { x: 49, z: 53, rotation: Math.PI },
  { x: -49, z: 20, rotation: Math.PI / 2 },
  { x: 49, z: -20, rotation: -Math.PI / 2 }
]);

  // KARAKTER KUCING KEDUA
loadEnvironmentModel('/models/cat2.glb', 2.5, [
  { x: 49, z: -53, rotation: Math.PI / 2 },
  { x: -49, z: 53, rotation: -Math.PI / 2 },
  { x: -20, z: -49, rotation: 0 },
  { x: 20, z: 49, rotation: Math.PI }
]);


  loader.load(
    '/models/car1_kti.glb',
    (gltf) => {
      const model = gltf.scene;

      // Hitung ukuran model agar proporsional
      const initialBox = new THREE.Box3().setFromObject(model);
      const initialSize = new THREE.Vector3();
      initialBox.getSize(initialSize);

      const maxDimension = Math.max(
        initialSize.x,
        initialSize.y,
        initialSize.z
      );

      const scale = 4.5 / maxDimension;
      model.scale.setScalar(scale);

      // Pusatkan model pada sumbu X dan Z
      const scaledBox = new THREE.Box3().setFromObject(model);
      const center = new THREE.Vector3();
      scaledBox.getCenter(center);

      model.position.x -= center.x;
      model.position.z -= center.z;
      model.position.y -= scaledBox.min.y;

      model.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      car.add(model);

      // Jika bagian depan mobil menghadap arah yang salah,
      // nilai rotasi ini bisa disesuaikan setelah tes pertama.
      model.rotation.y = Math.PI;

      document.getElementById('glbb-loading')?.remove();
    },
    undefined,
    (error) => {
      console.error('Gagal memuat car1_kti.glb:', error);
      const loading = document.getElementById('glbb-loading');
      if (loading) {
        loading.textContent = 'Model mobil gagal dimuat. Periksa folder public/models/.';
      }
    }
  );

  // ==========================================
  // PHYSICS STATE
  // ==========================================

  const state = {
    running: false,
    speed: 0,
    acceleration: 0,
    distance: 0,
    time: 0,
    yaw: 0,
    throttle: false,
    braking: false,
    reversing: false,
    left: false,
    right: false
  };









// ==========================================
// DATA GRAFIK GLBB
// ==========================================

const velocityData = [
  { time: 0, value: 0 }
];

const distanceData = [
  { time: 0, value: 0 }
];

let graphSampleTimer = 0;
const GRAPH_SAMPLE_INTERVAL = 0.1;


const MAX_SPEED = 35;
let ENGINE_ACCELERATION = 4;
let BRAKE_ACCELERATION = 7;
const REVERSE_ACCELERATION = 2;


// PENGATURAN PERCEPATAN DAN PERLAMBATAN
const engineSlider = container.querySelector(
  '#glbb-engine-acceleration'
);

const brakeSlider = container.querySelector(
  '#glbb-brake-acceleration'
);

const engineValue = container.querySelector(
  '#glbb-engine-value'
);

const brakeValue = container.querySelector(
  '#glbb-brake-value'
);

engineSlider.addEventListener('input', () => {
  ENGINE_ACCELERATION = Number(engineSlider.value);

  engineValue.textContent =
    `${ENGINE_ACCELERATION.toFixed(1)} m/s²`;
});

brakeSlider.addEventListener('input', () => {
  BRAKE_ACCELERATION = Number(brakeSlider.value);

  brakeValue.textContent =
    `${BRAKE_ACCELERATION.toFixed(1)} m/s²`;
});

  // ==========================================
  // UI REFERENCES
  // ==========================================

  const speedDisplay = container.querySelector('#glbb-speed');
  const accelerationDisplay = container.querySelector('#glbb-acceleration');
  const distanceDisplay = container.querySelector('#glbb-distance');
  const timeDisplay = container.querySelector('#glbb-time');

  function updateStats() {
    speedDisplay.innerHTML =
      `${Math.abs(state.speed).toFixed(2)} <small>m/s</small>`;

    accelerationDisplay.innerHTML =
      `${state.acceleration.toFixed(2)} <small>m/s²</small>`;

    distanceDisplay.innerHTML =
      `${state.distance.toFixed(2)} <small>m</small>`;

    timeDisplay.innerHTML =
      `${state.time.toFixed(2)} <small>s</small>`;
  }


// ==========================================
// REAL-TIME GRAPH
// ==========================================

const velocityCanvas = container.querySelector(
  '#glbb-velocity-graph'
);

const distanceCanvas = container.querySelector(
  '#glbb-distance-graph'
);

function drawGraph(canvas, data, yLabel, color, allowNegative = false) {
  if (!canvas) return;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  if (!width || !height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (
    canvas.width !== Math.round(width * dpr) ||
    canvas.height !== Math.round(height * dpr)
  ) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.clearRect(0, 0, width, height);

  const margin = {
    top: 15,
    right: 20,
    bottom: 40,
    left: 55
  };

  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  const maxTime = Math.max(
    5,
    Math.ceil(data[data.length - 1].time)
  );

  let minValue = Math.min(...data.map(point => point.value));
  let maxValue = Math.max(...data.map(point => point.value));

  if (allowNegative) {
    const limit = Math.max(
      5,
      Math.ceil(Math.max(Math.abs(minValue), Math.abs(maxValue)) * 1.2)
    );

    minValue = -limit;
    maxValue = limit;
  } else {
    minValue = 0;
    maxValue = Math.max(5, Math.ceil(maxValue * 1.2));
  }

  const x = time => (
    margin.left + (time / maxTime) * plotWidth
  );

  const y = value => (
    margin.top +
    ((maxValue - value) / (maxValue - minValue)) * plotHeight
  );

  // Grid dan label sumbu
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.strokeStyle = 'rgba(148,163,184,0.16)';
  ctx.fillStyle = '#94a3b8';

  const gridCount = 4;

  for (let i = 0; i <= gridCount; i++) {
    const value = minValue +
      (maxValue - minValue) * i / gridCount;

    const py = y(value);

    ctx.beginPath();
    ctx.moveTo(margin.left, py);
    ctx.lineTo(width - margin.right, py);
    ctx.stroke();

    ctx.fillText(value.toFixed(1), margin.left - 8, py);
  }

  // Sumbu X
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  for (let i = 0; i <= 5; i++) {
    const time = maxTime * i / 5;
    const px = x(time);

    ctx.beginPath();
    ctx.moveTo(px, margin.top);
    ctx.lineTo(px, height - margin.bottom);
    ctx.stroke();

    ctx.fillText(time.toFixed(0), px, height - margin.bottom + 8);
  }

  // Garis grafik
  if (data.length > 1) {
    ctx.beginPath();

    data.forEach((point, index) => {
      const px = x(point.time);
      const py = y(point.value);

      if (index === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    });

    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Label sumbu
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '12px sans-serif';

  ctx.textAlign = 'center';
  ctx.fillText('Waktu (s)', margin.left + plotWidth / 2, height - 10);

  ctx.save();
  ctx.translate(14, margin.top + plotHeight / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function updateGraphs() {
  drawGraph(
    velocityCanvas,
    velocityData,
    'Kecepatan (m/s)',
    '#54c5e8',
    true
  );

  drawGraph(
    distanceCanvas,
    distanceData,
    'Jarak (m)',
    '#34d399'
  );
}


  // ==========================================
  // BUTTON CONTROLS
  // ==========================================

  function holdButton(id, property) {
    const button = container.querySelector(`#${id}`);

    const start = (event) => {
      event.preventDefault();
      state[property] = true;
      button.setPointerCapture?.(event.pointerId);
    };

    const stop = () => {
      state[property] = false;
    };

    button.addEventListener('pointerdown', start);
    button.addEventListener('pointerup', stop);
    button.addEventListener('pointercancel', stop);
    button.addEventListener('lostpointercapture', stop);
    window.addEventListener('pointerup', stop);
  }

  holdButton('glbb-gas-btn', 'throttle');
  holdButton('glbb-brake-btn', 'braking');
  holdButton('glbb-reverse-btn', 'reversing');
  holdButton('glbb-left-btn', 'left');
  holdButton('glbb-right-btn', 'right');

  // ==========================================
  // KEYBOARD CONTROLS
  // ==========================================

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (
      ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ']
        .includes(key)
    ) {
      event.preventDefault();
    }

    if (key === 'w' || key === 'arrowup') state.throttle = true;
    if (key === 's' || key === 'arrowdown') state.braking = true;
    if (key === 'a' || key === 'arrowleft') state.left = true;
    if (key === 'd' || key === 'arrowright') state.right = true;
    if (key === 'r') state.reversing = true;
  }

  function handleKeyUp(event) {
    const key = event.key.toLowerCase();

    if (key === 'w' || key === 'arrowup') state.throttle = false;
    if (key === 's' || key === 'arrowdown') state.braking = false;
    if (key === 'a' || key === 'arrowleft') state.left = false;
    if (key === 'd' || key === 'arrowright') state.right = false;
    if (key === 'r') state.reversing = false;
  }

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);

  // ==========================================
  // PLAY / PAUSE / RESET
  // ==========================================

  container.querySelector('#glbb-play-btn').addEventListener('click', () => {
    state.running = true;
  });

  container.querySelector('#glbb-pause-btn').addEventListener('click', () => {
    state.running = false;
    state.throttle = false;
    state.braking = false;
    state.reversing = false;
    state.left = false;
    state.right = false;
  });

container.querySelector('#glbb-reset-btn').addEventListener('click', () => {
  // Reset status fisika
  state.running = false;
  state.speed = 0;
  state.acceleration = 0;
  state.distance = 0;
  state.time = 0;
  state.yaw = 0;

  // Reset kontrol
  state.throttle = false;
  state.braking = false;
  state.reversing = false;
  state.left = false;
  state.right = false;

  // Reset posisi mobil
  car.position.set(0, 0, 0);
  car.rotation.y = 0;

  // Reset data grafik
  velocityData.length = 0;
  distanceData.length = 0;

  velocityData.push({ time: 0, value: 0 });
  distanceData.push({ time: 0, value: 0 });

  graphSampleTimer = 0;

  // Perbarui tampilan
  updateStats();
  updateGraphs();
});

  // ==========================================
  // CAMERA FOLLOW
  // ==========================================

  const cameraOffset = new THREE.Vector3(0, 5, 11);
  const cameraTarget = new THREE.Vector3();



  function updateCamera(deltaTime) {
    const rotatedOffset = cameraOffset.clone()
      .applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        car.rotation.y
      );

    const desiredPosition = car.position.clone()
      .add(rotatedOffset);

    // Faktor smoothing konsisten terhadap FPS
    const smoothFactor = 1 - Math.exp(-4 * deltaTime);

    camera.position.lerp(
      desiredPosition,
      smoothFactor
    );

    cameraTarget.set(
      car.position.x,
      car.position.y + 1.2,
      car.position.z
    );

    camera.lookAt(cameraTarget);
  }

// ==========================================
// CHECK COLLISION
// ==========================================

function checkEnvironmentCollision() {
  // Perkiraan area badan mobil
  const carCenter = car.position.clone();
  carCenter.y += 1;

  const carCollisionSphere = new THREE.Sphere(
    carCenter,
    1.7
  );

  for (const collider of environmentColliders) {
    if (carCollisionSphere.intersectsBox(collider)) {
      return true;
    }
  }

  return false;
}

  // ==========================================
  // PHYSICS UPDATE
  // ==========================================

  function updatePhysics(deltaTime) {
    if (!state.running) {
      state.acceleration = 0;
      return;
    }

    let acceleration = 0;

    if (state.throttle && !state.reversing) {
      acceleration = ENGINE_ACCELERATION;
    } else if (state.reversing) {
      acceleration = -REVERSE_ACCELERATION;
    }

    if (state.braking) {
      if (state.speed > 0) {
        acceleration = -BRAKE_ACCELERATION;
      } else if (state.speed < 0) {
        acceleration = BRAKE_ACCELERATION;
      } else {
        acceleration = 0;
      }
    }

    // Perubahan kecepatan
    const previousSpeed = state.speed;

    state.speed += acceleration * deltaTime;

    // Batasi kecepatan
    state.speed = THREE.MathUtils.clamp(
      state.speed,
      -10,
      MAX_SPEED
    );

    // Jangan biarkan mobil berganti arah hanya karena rem
    if (
      state.braking &&
      previousSpeed > 0 &&
      state.speed < 0
    ) {
      state.speed = 0;
    }

    if (
      state.braking &&
      previousSpeed < 0 &&
      state.speed > 0
    ) {
      state.speed = 0;
    }

    // Jika tidak ada gas, rem, atau mundur,
    // kendaraan berhenti secara bertahap karena hambatan sederhana.
    if (
      !state.throttle &&
      !state.braking &&
      !state.reversing
    ) {
      const drag = 0.5 * deltaTime;

      if (state.speed > 0) {
        state.speed = Math.max(0, state.speed - drag);
      } else {
        state.speed = Math.min(0, state.speed + drag);
      }
    }

    // Percepatan aktual berdasarkan perubahan kecepatan
    state.acceleration =
      (state.speed - previousSpeed) / deltaTime;

    // Kemudi hanya berpengaruh ketika mobil bergerak
    const steeringStrength = Math.min(
      Math.abs(state.speed) / 8,
      1
    );

    if (state.left) {
      state.yaw += 0.9 * steeringStrength * deltaTime;
    }

    if (state.right) {
      state.yaw -= 0.9 * steeringStrength * deltaTime;
    }

    car.rotation.y = state.yaw;

    // Arah gerak mobil
    const forward = new THREE.Vector3(0, 0, -1)
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), state.yaw);

    const movement = forward.clone()
      .multiplyScalar(state.speed * deltaTime);



// Simpan posisi sebelum bergerak
const previousPosition = car.position.clone();

// Coba gerakkan mobil
car.position.add(movement);

// Periksa apakah mobil keluar dari jalan
const outsideRoad = !isInsideRoad(car.position);

// Periksa tabrakan dengan rumah dan kucing
const hitEnvironment = checkEnvironmentCollision();

if (outsideRoad || hitEnvironment) {
  // Kembalikan mobil ke posisi sebelumnya
  car.position.copy(previousPosition);

  // Hentikan kecepatan mobil
  state.speed = 0;
  state.acceleration = 0;

  if (outsideRoad) {
    console.log('Road boundary reached!');
  }

  if (hitEnvironment) {
    console.log('Collision detected!');
  }
}

// ==========================================
// ROAD BOUNDARY CHECK
// ==========================================

// ==========================================
// MAP BOUNDARY CHECK
// ==========================================

function isInsideRoad(position) {
  const boundary = 85;

  return (
    Math.abs(position.x) <= boundary &&
    Math.abs(position.z) <= boundary
  );
}

    // Jarak tempuh adalah total panjang lintasan,
    // sehingga tetap bertambah saat mobil mundur.
    state.distance += Math.abs(state.speed) * deltaTime;

    state.time += deltaTime;
  }

  // ==========================================
  // RESIZE
  // ==========================================

  function resizeScene() {
    const width = sceneContainer.clientWidth;
    const height = sceneContainer.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  }

  const resizeObserver = new ResizeObserver(resizeScene);
  resizeObserver.observe(sceneContainer);

  // ==========================================
  // ANIMATION LOOP
  // ==========================================

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const deltaTime = Math.min(clock.getDelta(), 0.05);

    updatePhysics(deltaTime);

// Catat data setiap 0,1 detik
if (state.running) {
  graphSampleTimer += deltaTime;

  if (graphSampleTimer >= GRAPH_SAMPLE_INTERVAL) {
    velocityData.push({
      time: state.time,
      value: state.speed
    });

    distanceData.push({
      time: state.time,
      value: state.distance
    });

    graphSampleTimer = 0;
  }
}

updateCamera(deltaTime);
updateStats();
updateGraphs();

    renderer.render(scene, camera);
  }

  animate();

  // ==========================================
  // CLEANUP
  // ==========================================

  container.dataset.cleanup = 'available';

  console.log('GLBB Driving Simulation berhasil diinisialisasi!');
}
