import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let scene;
let camera;
let renderer;
let controls;

let carA;
let carB;

let roadGroup;
let roadSegments = [];

const ROAD_LENGTH = 120;
let lastRoadCenter = 0;

let animationId;
let resizeObserver;

let simulationTime = 0;
let previousFrameTime = 0;

let isPlaying = false;
let isFinished = false;

let simulationMode = 'meeting';

let speedA = 10;
let speedB = 5;
let initialGap = 30;

const loader = new GLTFLoader();

const METERS_PER_UNIT = 1;

// ==========================================
// INITIALIZATION
// ==========================================

export function initMeetingOvertakingSimulation(container) {
  if (!container || container.dataset.initialized === 'true') return;

  container.dataset.initialized = 'true';

  container.innerHTML = `
    <div class="meeting-simulation">

      

      <div style="
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
        gap:14px;
        margin-bottom:18px;
      ">

        <label>
          <strong>Jenis Simulasi</strong>
          <select id="meeting-mode" style="width:100%;padding:10px;margin-top:6px;">
            <option value="meeting">Berpapasan</option>
            <option value="overtaking">Susul-Menyusul</option>
          </select>
        </label>

        <label>
          <strong>Kecepatan Mobil A (m/s)</strong>
          <input id="meeting-speed-a" type="number" min="1" max="50" value="10"
            style="width:100%;padding:10px;margin-top:6px;">
        </label>

        <label>
          <strong>Kecepatan Mobil B (m/s)</strong>
          <input id="meeting-speed-b" type="number" min="1" max="50" value="5"
            style="width:100%;padding:10px;margin-top:6px;">
        </label>

        <label>
          <strong>Jarak Awal (m)</strong>
          <input id="meeting-gap" type="number" min="5" max="80" value="30"
            style="width:100%;padding:10px;margin-top:6px;">
        </label>

      </div>

      <p id="meeting-instruction" style="margin-bottom:14px;">
        Kedua mobil bergerak saling mendekati.
      </p>

      <div
        id="meeting-overtaking-scene"
        style="width:100%;height:480px;position:relative;"
      ></div>

      <p id="meeting-loading" style="text-align:center;">
        Memuat model kendaraan...
      </p>

      <div style="
        display:flex;
        flex-wrap:wrap;
        gap:10px;
        margin:16px 0;
      ">
        <button id="meeting-play">Play</button>
        <button id="meeting-pause">Pause</button>
        <button id="meeting-reset">Reset</button>
      </div>

      <div style="
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(130px,1fr));
        gap:12px;
        margin-top:18px;
      ">

        <div class="meeting-data-card">
          <small>Waktu</small>
          <h3 id="meeting-time">0.00 s</h3>
        </div>

        <div class="meeting-data-card">
          <small>Posisi Mobil A</small>
          <h3 id="meeting-position-a">0.00 m</h3>
        </div>

        <div class="meeting-data-card">
          <small>Posisi Mobil B</small>
          <h3 id="meeting-position-b">0.00 m</h3>
        </div>

        <div class="meeting-data-card">
          <small>Jarak Antarmobil</small>
          <h3 id="meeting-distance">30.00 m</h3>
        </div>

      </div>

      <div id="meeting-result" style="
        padding:16px;
        margin-top:16px;
        border-radius:10px;
        background:rgba(84,197,232,0.08);
      ">
        Tekan Play untuk memulai simulasi.
      </div>

      <div class="meeting-comparison">
  <h3>Tabel Perbandingan Hasil Simulasi</h3>

  <div class="meeting-save-controls">
    <input
      type="text"
      id="meeting-experiment-name"
      placeholder="Nama percobaan"
    />
    <button id="meeting-save-experiment">
      Simpan Hasil
    </button>
  </div>

  <div class="meeting-table-wrapper">
    <table class="meeting-table">
      <thead>
        <tr>
          <th>Nama Percobaan</th>
          <th>Jenis Gerak</th>
          <th>Kecepatan A</th>
          <th>Kecepatan B</th>
          <th>Waktu</th>
          <th>Jarak Tempuh A</th>
          <th>Jarak Tempuh B</th>
          <th>Posisi Akhir</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody id="meeting-comparison-body">
        <tr>
          <td colspan="9">Belum ada percobaan tersimpan.</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

    </div>
  `;
  document
  .getElementById('meeting-save-experiment')
  ?.addEventListener('click', saveMeetingExperiment);

renderMeetingExperiments();

  const sceneContainer = container.querySelector(
    '#meeting-overtaking-scene'
  );

  initScene(sceneContainer);
  setupControls(container);
}

// ==========================================
// THREE.JS SCENE
// ==========================================

function initScene(container) {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101827);
  scene.fog = new THREE.Fog(0x101827, 70, 180);

  camera = new THREE.PerspectiveCamera(
    50,
    container.clientWidth / container.clientHeight,
    0.1,
    500
  );

  camera.position.set(0, 24, 38);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
  });

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(0, 0, 0);
  controls.maxPolarAngle = Math.PI / 2.05;

  const ambientLight = new THREE.HemisphereLight(
    0xffffff,
    0x354052,
    2
  );

  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(
    0xffffff,
    3
  );

  directionalLight.position.set(-15, 30, 15);
  directionalLight.castShadow = true;

  scene.add(directionalLight);

  createRoad();

 

  loadCars();

  resizeObserver = new ResizeObserver(() => {
    if (!container.clientWidth || !container.clientHeight) return;

    camera.aspect =
      container.clientWidth / container.clientHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );
  });

  resizeObserver.observe(container);

  animate();
}

// ==========================================
// ROAD
// ==========================================

function createRoad() {
  roadGroup = new THREE.Group();
  scene.add(roadGroup);

  roadSegments = [];

  for (let i = 0; i < 3; i++) {
    const segment = new THREE.Group();

    // Permukaan jalan
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(16, ROAD_LENGTH),
      new THREE.MeshStandardMaterial({
        color: 0x343b46,
        roughness: 0.9
      })
    );

    road.rotation.x = -Math.PI / 2;
    road.receiveShadow = true;
    segment.add(road);

    // Garis tengah jalan (putus-putus)
    for (let z = -56; z <= 56; z += 12) {
      const centerLine = new THREE.Mesh(
        new THREE.PlaneGeometry(0.15, 5),
        new THREE.MeshBasicMaterial({
          color: 0xfacc15
        })
      );

      centerLine.rotation.x = -Math.PI / 2;
      centerLine.position.set(0, 0.04, z);

      segment.add(centerLine);
    }

    // Garis tepi jalan
    [-7, 7].forEach(x => {
      const sideLine = new THREE.Mesh(
        new THREE.PlaneGeometry(0.12, ROAD_LENGTH),
        new THREE.MeshBasicMaterial({
          color: 0xffffff
        })
      );

      sideLine.rotation.x = -Math.PI / 2;
      sideLine.position.set(x, 0.04, 0);

      segment.add(sideLine);
    });

    roadGroup.add(segment);
    roadSegments.push(segment);
  }

  updateRoadLoop();
}

function updateRoadLoop() {
  if (!carA || !carB || !roadGroup) return;

  // Titik tengah antara kedua mobil
  const centerZ = (carA.position.z + carB.position.z) / 2;

  // Menentukan posisi dasar segmen jalan
  const baseZ =
    Math.floor(centerZ / ROAD_LENGTH) * ROAD_LENGTH;

  // Atur tiga segmen agar jalan selalu tersedia
  roadSegments[0].position.z = baseZ - ROAD_LENGTH;
  roadSegments[1].position.z = baseZ;
  roadSegments[2].position.z = baseZ + ROAD_LENGTH;

  // Mengikuti pergerakan kedua mobil dengan kamera
  const cameraMovement = centerZ - lastRoadCenter;

  camera.position.z += cameraMovement;
  controls.target.z += cameraMovement;

  lastRoadCenter = centerZ;
}

function setCarDirection() {
  if (!carA || !carB) return;

  if (simulationMode === 'meeting') {
    // Kedua mobil saling berhadapan
    carA.rotation.y = 0;
    carB.rotation.y = Math.PI;
  } else {
    // Kedua mobil menghadap arah yang sama
    carA.rotation.y = 0;
    carB.rotation.y = 0;
  }
}


// ==========================================
// LOAD CARS
// ==========================================

function loadCars() {
  loader.load(
    '/models/car1_kti.glb',
    gltf => {
      carA = createGroundedCar(gltf.scene, -2, -15);
      scene.add(carA);

      checkCarsLoaded();
      resetSimulation();
    },
    undefined,
    error => console.error('Gagal memuat car1:', error)
  );

  loader.load(
    '/models/car2_kti.glb',
    gltf => {
      carB = createGroundedCar(gltf.scene, 2, 15);
      scene.add(carB);

      checkCarsLoaded();
      resetSimulation();
    },
    undefined,
    error => console.error('Gagal memuat car2:', error)
  );
}

function createGroundedCar(model, x, z) {
  const carGroup = new THREE.Group();

  model.scale.setScalar(1);
  model.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());

  model.position.x -= center.x;
  model.position.z -= center.z;
  model.position.y -= box.min.y;

  model.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  carGroup.add(model);
  carGroup.position.set(x, 0, z);

  return carGroup;
}

function checkCarsLoaded() {
  if (carA && carB) {
    const loadingText = document.querySelector(
      '#meeting-loading'
    );

    if (loadingText) {
      loadingText.textContent =
        'Kedua model kendaraan berhasil dimuat.';
    }
  }
}

// ==========================================
// CONTROLS
// ==========================================

function setupControls(container) {
  const modeInput = container.querySelector('#meeting-mode');
  const speedAInput = container.querySelector('#meeting-speed-a');
  const speedBInput = container.querySelector('#meeting-speed-b');
  const gapInput = container.querySelector('#meeting-gap');

  modeInput.addEventListener('change', () => {
    simulationMode = modeInput.value;

    container.querySelector('#meeting-instruction').textContent =
      simulationMode === 'meeting'
        ? 'Kedua mobil bergerak saling mendekati.'
        : 'Mobil A mengejar mobil B dari belakang.';

    resetSimulation();
  });

  [speedAInput, speedBInput, gapInput].forEach(input => {
    input.addEventListener('change', () => {
      const a = Number(speedAInput.value);
      const b = Number(speedBInput.value);
      const gap = Number(gapInput.value);

      if (
        !Number.isFinite(a) || a < 1 || a > 50 ||
        !Number.isFinite(b) || b < 1 || b > 50 ||
        !Number.isFinite(gap) || gap < 5 || gap > 80
      ) {
        container.querySelector('#meeting-result').textContent =
          'Masukkan kecepatan 1–50 m/s dan jarak 5–80 m.';
        return;
      }

      if (simulationMode === 'overtaking' && a <= b) {
        container.querySelector('#meeting-result').textContent =
          'Untuk susul-menyusul, kecepatan mobil A harus lebih besar daripada mobil B.';
        return;
      }

      speedA = a;
      speedB = b;
      initialGap = gap;

      resetSimulation();
    });
  });

  container.querySelector('#meeting-play').addEventListener(
    'click',
    () => {
      if (!carA || !carB) return;

      if (
        simulationMode === 'overtaking' &&
        speedA <= speedB
      ) {
        container.querySelector('#meeting-result').textContent =
          'Kecepatan mobil A harus lebih besar daripada mobil B.';
        return;
      }

      if (!isFinished) {
        isPlaying = true;
        previousFrameTime = performance.now();
      }
    }
  );

  container.querySelector('#meeting-pause').addEventListener(
    'click',
    () => {
      isPlaying = false;
    }
  );

  container.querySelector('#meeting-reset').addEventListener(
    'click',
    resetSimulation
  );
}

// ==========================================
// RESET SIMULATION
// ==========================================




function resetSimulation() {
  if (!carA || !carB) return;

  isPlaying = false;
  isFinished = false;
  simulationTime = 0;

  setCarDirection();

  applyCarPositions();
  updateSimulationData();

  updateResult('Tekan Play untuk memulai simulasi.');
}



// ==========================================
// SIMULATION CALCULATION
// ==========================================

function getMeetingTime() {
  return initialGap / (speedA + speedB);
}

function getOvertakingTime() {
  return initialGap / (speedA - speedB);
}




function updateSimulation(deltaTime) {
  if (!isPlaying || !carA || !carB) return;

  simulationTime += deltaTime;

  const meetingTime =
    simulationMode === 'meeting'
      ? getMeetingTime()
      : getOvertakingTime();

  // Hentikan simulasi tepat ketika kedua mobil bertemu
  if (simulationTime >= meetingTime) {
    simulationTime = meetingTime;
    isPlaying = false;
    isFinished = true;

    applyCarPositions();
    updateSimulationData();

    updateResult(
      simulationMode === 'meeting'
        ? `Kedua mobil berpapasan setelah ${meetingTime.toFixed(2)} detik.`
        : `Mobil A berhasil menyusul B setelah ${meetingTime.toFixed(2)} detik.`
    );

    return;
  }

  applyCarPositions();
  updateSimulationData();
}



function applyCarPositions() {
  if (!carA || !carB) return;

  const halfGap = initialGap / 2;

  if (simulationMode === 'meeting') {

    // Posisi fisika dengan titik nol di tengah
    const positionA =
      -halfGap + speedA * simulationTime;

    const positionB =
      halfGap - speedB * simulationTime;

    // Konversi posisi fisika ke koordinat Three.js
    carA.position.z = positionA;
    carB.position.z = positionB;

  } else {

    // Titik nol berada di posisi awal mobil A
    const positionA =
      speedA * simulationTime;

    const positionB =
      initialGap + speedB * simulationTime;

    // Posisi awal mobil A dalam koordinat Three.js
    const startWorldPosition = -halfGap - initialGap;

    // Konversi posisi fisika ke koordinat Three.js
    carA.position.z =
      startWorldPosition + positionA;

    carB.position.z =
      startWorldPosition + positionB;
  }
}


// ==========================================
// LIVE DATA
// ==========================================


function updateSimulationData() {
  let positionA;
  let positionB;

  const halfGap = initialGap / 2;

  if (simulationMode === 'meeting') {

    positionA =
      -halfGap + speedA * simulationTime;

    positionB =
      halfGap - speedB * simulationTime;

  } else {

    positionA =
      speedA * simulationTime;

    positionB =
      initialGap + speedB * simulationTime;
  }

  const distance = Math.abs(positionB - positionA);

  setText(
    'meeting-time',
    `${simulationTime.toFixed(2)} s`
  );

  setText(
    'meeting-position-a',
    `${positionA.toFixed(2)} m`
  );

  setText(
    'meeting-position-b',
    `${positionB.toFixed(2)} m`
  );

  setText(
    'meeting-distance',
    `${distance.toFixed(2)} m`
  );
}

const MEETING_STORAGE_KEY = 'kinematify-meeting-experiments';

function getSavedExperiments() {
  return JSON.parse(
    localStorage.getItem(MEETING_STORAGE_KEY) || '[]'
  );
}

function renderMeetingExperiments() {
  const tbody = document.getElementById('meeting-comparison-body');
  if (!tbody) return;

  const experiments = getSavedExperiments();

  if (experiments.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9">Belum ada percobaan tersimpan.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = experiments.map((item, index) => `
    <tr>
      <td>${item.name}</td>
      <td>${item.mode}</td>
      <td>${item.speedA} m/s</td>
      <td>${item.speedB} m/s</td>
      <td>${item.time} s</td>
      <td>${item.distanceA} m</td>
      <td>${item.distanceB} m</td>
      <td>${item.finalPosition} m</td>
      <td>
        <button
          class="meeting-delete-button"
          data-index="${index}"
        >
          Hapus
        </button>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('.meeting-delete-button').forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index);
      const updated = getSavedExperiments();

      updated.splice(index, 1);

      localStorage.setItem(
        MEETING_STORAGE_KEY,
        JSON.stringify(updated)
      );

      renderMeetingExperiments();
    });
  });
}

function saveMeetingExperiment() {
  if (!isFinished) {
    updateResult('Selesaikan simulasi terlebih dahulu sebelum menyimpan.');
    return;
  }

  const nameInput = document.getElementById('meeting-experiment-name');
  const name = nameInput?.value.trim();

  if (!name) {
    updateResult('Masukkan nama percobaan terlebih dahulu.');
    return;
  }

  const time = simulationTime;

  let distanceA;
  let distanceB;
  let finalPosition;

  if (simulationMode === 'meeting') {
    distanceA = speedA * time;
    distanceB = speedB * time;
    finalPosition = -initialGap / 2 + distanceA;
  } else {
    distanceA = speedA * time;
    distanceB = speedB * time;
    finalPosition = distanceA;
  }

  const experiment = {
    name,
    mode: simulationMode === 'meeting'
      ? 'Berpapasan'
      : 'Susul-menyusul',
    speedA: speedA.toFixed(2),
    speedB: speedB.toFixed(2),
    time: time.toFixed(2),
    distanceA: distanceA.toFixed(2),
    distanceB: distanceB.toFixed(2),
    finalPosition: finalPosition.toFixed(2)
  };

  const experiments = getSavedExperiments();
  experiments.push(experiment);

  localStorage.setItem(
    MEETING_STORAGE_KEY,
    JSON.stringify(experiments)
  );

  nameInput.value = '';
  renderMeetingExperiments();

  updateResult('Hasil percobaan berhasil disimpan ke tabel.');
}

function updateResult(message) {
  setText('meeting-result', message);
}

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

// ==========================================
// ANIMATION
// ==========================================

function animate() {
  animationId = requestAnimationFrame(animate);

  const currentTime = performance.now();

  let deltaTime = 0;

  if (previousFrameTime > 0) {
    deltaTime = Math.min(
      (currentTime - previousFrameTime) / 1000,
      0.05
    );
  }

  previousFrameTime = currentTime;

  updateSimulation(deltaTime);

  updateRoadLoop();

  controls?.update();

  renderer.render(scene, camera);
}
