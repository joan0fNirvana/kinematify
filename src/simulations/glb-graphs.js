import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==========================================
// KONFIGURASI SIMULASI
// ==========================================

const loader = new GLTFLoader();

const START_POSITION = -30;
const END_POSITION = 30;

const METERS_PER_SCENE_UNIT = 4.5 / 6.0535;

let scene;
let camera;
let renderer;
let controls;
let vehicleGroup;
let roadSegments = [];
let houseSegments = [];


let roadLength = 0;

const HOUSE_SCALE = 0.15;
const HOUSE_SIDE_OFFSET = 14;
let animationId;
let resizeObserver;
let clock;

let isPlaying = false;
let simulationTime = 0;
let speed = 5;
let duration = 10;
let cameraOffset = new THREE.Vector3(5, 5, 12);

// ==========================================
// MEMBUAT TAMPILAN SIMULASI
// ==========================================

export function renderGLBGraphsSimulation() {
  return `
    <div class="glb-graphs-simulation">

      <div class="simulation-stage">
        <div id="glb-graphs-scene"></div>

        <div class="simulation-overlay">
          <span class="simulation-status" id="glb-status">
            Siap
          </span>
        </div>
      </div>

      <div class="glb-simulation-controls">

        <div class="glb-control-group">
          <label for="glb-speed-slider">
            Kecepatan:
            <strong id="glb-speed-value">5 m/s</strong>
          </label>

          <input
            type="range"
            id="glb-speed-slider"
            min="1"
            max="20"
            step="1"
            value="5"
          />
        </div>

        <div class="glb-control-group">
          <label for="glb-duration-slider">
            Durasi:
            <strong id="glb-duration-value">10 s</strong>
          </label>

          <input
            type="range"
            id="glb-duration-slider"
            min="5"
            max="30"
            step="5"
            value="10"
          />
        </div>

        <div class="glb-control-buttons">
          <button type="button" id="glb-play">Play</button>
          <button type="button" id="glb-pause">Pause</button>
          <button type="button" id="glb-reset">Reset</button>
        </div>

      </div>

      <div class="glb-live-data">

        <div class="glb-data-card">
          <span>Waktu</span>
          <strong id="glb-time">0.00 s</strong>
        </div>

        <div class="glb-data-card">
          <span>Jarak</span>
          <strong id="glb-distance">0.00 m</strong>
        </div>

        <div class="glb-data-card">
          <span>Kecepatan</span>
          <strong id="glb-velocity">5.00 m/s</strong>
        </div>

        <div class="glb-data-card">
          <span>Percepatan</span>
          <strong id="glb-acceleration">0.00 m/s²</strong>
        </div>

      </div>


<div class="glb-graphs-panel">

  <h3>Grafik Gerak Lurus Beraturan</h3>
  <p class="glb-graphs-description">
    Grafik diperbarui secara langsung berdasarkan data simulasi 3D.
  </p>

  <div class="glb-graph-card">
    <div class="glb-graph-heading">
      <strong>Grafik Kecepatan – Waktu (v–t)</strong>
      <span>Kecepatan (m/s)</span>
    </div>
    <canvas id="glb-vt-chart" width="800" height="260"></canvas>
  </div>

  <div class="glb-graph-card">
    <div class="glb-graph-heading">
      <strong>Grafik Jarak – Waktu (s–t)</strong>
      <span>Jarak (m)</span>
    </div>
    <canvas id="glb-st-chart" width="800" height="260"></canvas>
  </div>

  <div class="glb-graph-card">
    <div class="glb-graph-heading">
      <strong>Grafik Percepatan – Waktu (a–t)</strong>
      <span>Percepatan (m/s²)</span>
    </div>
    <canvas id="glb-at-chart" width="800" height="260"></canvas>
  </div>

</div>


      
<div class="glb-comparison">

  <h3>Tabel Perbandingan Percobaan</h3>

  <p class="glb-graphs-description">
    Simpan hasil simulasi untuk membandingkan pengaruh
    kecepatan dan waktu terhadap jarak tempuh.
  </p>

  <div class="glb-save-experiment">
    <input
      type="text"
      id="glb-experiment-name"
      placeholder="Nama percobaan, misalnya Percobaan A"
      maxlength="40"
    />

    <button type="button" id="glb-save-experiment">
      + Simpan Percobaan
    </button>
  </div>

  <div class="glb-table-wrapper">
    <table class="glb-comparison-table">
      <thead>
        <tr>
          <th>Nama Percobaan</th>
          <th>Kecepatan (m/s)</th>
          <th>Waktu (s)</th>
          <th>Jarak (m)</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody id="glb-comparison-body">
        <tr>
          <td colspan="5">Belum ada percobaan tersimpan.</td>
        </tr>
      </tbody>
    </table>
  </div>

</div>


    </div>
  `;
}

// ==========================================
// INISIALISASI THREE.JS
// ==========================================

export function initGLBGraphsSimulation(container) {
  if (!container || container.dataset.initialized === 'true') return;

  container.dataset.initialized = 'true';
  container.innerHTML = renderGLBGraphsSimulation();
  checkHouseDimensions('house.glb');
checkHouseDimensions('house1.glb');

  const sceneContainer = container.querySelector('#glb-graphs-scene');

  if (!sceneContainer) return;

  // Reset variabel simulasi
  isPlaying = false;
  simulationTime = 0;
  speed = 5;
  duration = 10;

  // SCENE
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdceaf4);

  // CAMERA
  camera = new THREE.PerspectiveCamera(
    45,
    sceneContainer.clientWidth / sceneContainer.clientHeight,
    0.1,
    1000
  );

  camera.position.set(12, 10, 16);
  camera.lookAt(0, 1, 0);

  // RENDERER
  renderer = new THREE.WebGLRenderer({
    antialias: true
  });

  renderer.setSize(
    sceneContainer.clientWidth,
    sceneContainer.clientHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  sceneContainer.appendChild(renderer.domElement);

  // ORBIT CONTROLS
  controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.update();

  // LIGHTING
  const ambientLight = new THREE.AmbientLight(0xffffff, 2);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
  directionalLight.position.set(5, 10, 5);
  directionalLight.castShadow = true;
  scene.add(directionalLight);

  // GROUND
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(10000, 10000),
    new THREE.MeshStandardMaterial({
      color: 0x91b58b
    })
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  scene.add(ground);

  // VEHICLE GROUP
  vehicleGroup = new THREE.Group();
  vehicleGroup.position.z = START_POSITION;
  scene.add(vehicleGroup);



// LOAD BLENDER MODELS
loadRoadSegments();
loadModel('car1_kti.glb', 0, 1.1, 0, 1, vehicleGroup);

  // ==========================================
  // MENGHUBUNGKAN KONTROL HTML
  // ==========================================

  const speedSlider = container.querySelector('#glb-speed-slider');
  const durationSlider = container.querySelector('#glb-duration-slider');

  const speedValue = container.querySelector('#glb-speed-value');
  const durationValue = container.querySelector('#glb-duration-value');

  const timeDisplay = container.querySelector('#glb-time');
  const distanceDisplay = container.querySelector('#glb-distance');
  const velocityDisplay = container.querySelector('#glb-velocity');
  const accelerationDisplay = container.querySelector('#glb-acceleration');
  // Canvas grafik
const vtCanvas = container.querySelector('#glb-vt-chart');
const stCanvas = container.querySelector('#glb-st-chart');
const atCanvas = container.querySelector('#glb-at-chart');

// Riwayat data simulasi
let graphData = [
  { time: 0, velocity: speed, distance: 0, acceleration: 0 }
];


function drawGraph(canvas, key, yMin, yMax, unit) {
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  const width = canvas.width;
  const height = canvas.height;

  const left = 65;
  const right = 20;
  const top = 20;
  const bottom = 45;

  const graphWidth = width - left - right;
  const graphHeight = height - top - bottom;

  ctx.clearRect(0, 0, width, height);

  const maxTime = Math.max(duration, 1);

  // Background
  ctx.fillStyle = '#111c2d';
  ctx.fillRect(0, 0, width, height);

  // Grid horizontal
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.lineWidth = 1;

  ctx.font = '12px Arial';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'right';

  for (let i = 0; i <= 4; i++) {
    const y = top + (graphHeight / 4) * i;

    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(width - right, y);
    ctx.stroke();

    const value = yMax - ((yMax - yMin) / 4) * i;

    ctx.fillText(
      `${value.toFixed(1)}`,
      left - 10,
      y + 4
    );
  }

  // Grid vertical
  ctx.textAlign = 'center';

  for (let i = 0; i <= 5; i++) {
    const x = left + (graphWidth / 5) * i;

    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x, height - bottom);
    ctx.stroke();

    ctx.fillText(
      `${(maxTime * i / 5).toFixed(0)}`,
      x,
      height - bottom + 20
    );
  }

  // Sumbu
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left, height - bottom);
  ctx.lineTo(width - right, height - bottom);
  ctx.stroke();

  // Label waktu
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '13px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Waktu (s)', width / 2, height - 8);

  // Garis grafik
  ctx.strokeStyle = '#54c5e8';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.beginPath();

  graphData.forEach((point, index) => {
    const x =
      left + (point.time / maxTime) * graphWidth;

    const y =
      top +
      ((yMax - point[key]) / (yMax - yMin)) *
      graphHeight;

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.stroke();

  // Titik data terakhir
  const lastPoint = graphData[graphData.length - 1];

  if (lastPoint) {
    const x =
      left + (lastPoint.time / maxTime) * graphWidth;

    const y =
      top +
      ((yMax - lastPoint[key]) / (yMax - yMin)) *
      graphHeight;

    ctx.fillStyle = '#54c5e8';

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}


function updateAllGraphs() {
  drawGraph(
    vtCanvas,
    'velocity',
    0,
    Math.max(speed * 1.2, 1),
    'm/s'
  );

  drawGraph(
    stCanvas,
    'distance',
    0,
    Math.max(speed * duration * 1.2, 1),
    'm'
  );

  drawGraph(
    atCanvas,
    'acceleration',
    -1,
    1,
    'm/s²'
  );
}

updateAllGraphs();


  const statusDisplay = container.querySelector('#glb-status');

  const playButton = container.querySelector('#glb-play');
  const pauseButton = container.querySelector('#glb-pause');
  const resetButton = container.querySelector('#glb-reset');


// ==========================================
// TABEL PERBANDINGAN PERCOBAAN
// ==========================================

const experimentNameInput = container.querySelector(
  '#glb-experiment-name'
);

const saveExperimentButton = container.querySelector(
  '#glb-save-experiment'
);

const comparisonBody = container.querySelector(
  '#glb-comparison-body'
);

const STORAGE_KEY = 'kinematify-glb-experiments';

let savedExperiments = [];

try {
  savedExperiments = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || '[]'
  );
} catch (error) {
  savedExperiments = [];
}

function saveExperimentsToStorage() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(savedExperiments)
  );
}

function renderComparisonTable() {
  comparisonBody.replaceChildren();

  if (savedExperiments.length === 0) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');

    cell.colSpan = 5;
    cell.textContent = 'Belum ada percobaan tersimpan.';

    row.appendChild(cell);
    comparisonBody.appendChild(row);

    return;
  }

  savedExperiments.forEach((experiment) => {
    const row = document.createElement('tr');

    const values = [
      experiment.name,
      experiment.speed.toFixed(2),
      experiment.time.toFixed(2),
      experiment.distance.toFixed(2)
    ];

    values.forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.appendChild(cell);
    });

    const actionCell = document.createElement('td');
    const deleteButton = document.createElement('button');

    deleteButton.textContent = 'Hapus';
    deleteButton.type = 'button';

    deleteButton.addEventListener('click', () => {
      savedExperiments = savedExperiments.filter(
        item => item.id !== experiment.id
      );

      saveExperimentsToStorage();
      renderComparisonTable();
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    comparisonBody.appendChild(row);
  });
}

saveExperimentButton.addEventListener('click', () => {
  const name = experimentNameInput.value.trim();

  if (!name) {
    alert('Masukkan nama percobaan terlebih dahulu.');
    experimentNameInput.focus();
    return;
  }

  if (simulationTime <= 0) {
    alert('Jalankan simulasi terlebih dahulu.');
    return;
  }

  const newExperiment = {
    id: Date.now(),
    name: name,
    speed: speed,
    time: simulationTime,
    distance: speed * simulationTime
  };

  savedExperiments.push(newExperiment);

  saveExperimentsToStorage();
  renderComparisonTable();

  experimentNameInput.value = '';

  alert('Percobaan berhasil disimpan!');
});

renderComparisonTable();


  speedSlider.addEventListener('input', () => {
    speed = Number(speedSlider.value);

    speedValue.textContent = `${speed} m/s`;
    velocityDisplay.textContent = `${speed.toFixed(2)} m/s`;
  });

  durationSlider.addEventListener('input', () => {
    duration = Number(durationSlider.value);
    durationValue.textContent = `${duration} s`;
  });

  playButton.addEventListener('click', () => {
    if (simulationTime >= duration) {
      resetSimulation();
    }

    isPlaying = true;
    statusDisplay.textContent = 'Berjalan';
  });

  pauseButton.addEventListener('click', () => {
    isPlaying = false;
    statusDisplay.textContent = 'Dijeda';
  });

  resetButton.addEventListener('click', resetSimulation);

  function resetSimulation() {
    isPlaying = false;
    simulationTime = 0;
    graphData = [
  {
    time: 0,
    velocity: speed,
    distance: 0,
    acceleration: 0
  }
];

updateAllGraphs();

    vehicleGroup.position.z = START_POSITION;
    resetRoadSegments();
    resetHouses();

    timeDisplay.textContent = '0.00 s';
    distanceDisplay.textContent = '0.00 m';
    velocityDisplay.textContent = `${speed.toFixed(2)} m/s`;
    accelerationDisplay.textContent = '0.00 m/s²';

    statusDisplay.textContent = 'Siap';
  }

  // ==========================================
  // ANIMASI
  // ==========================================

  clock = new THREE.Clock();

  function animate() {
    animationId = requestAnimationFrame(animate);

    const deltaTime = Math.min(clock.getDelta(), 0.05);

    if (isPlaying && vehicleGroup) {
      simulationTime += deltaTime;

      if (simulationTime >= duration) {
        simulationTime = duration;
        isPlaying = false;
        statusDisplay.textContent = 'Selesai';
      }

      // GLB bergerak berdasarkan kecepatan dan waktu
      const distance = speed * simulationTime;

      const sceneDistance = distance / METERS_PER_SCENE_UNIT;

      vehicleGroup.position.z =
        START_POSITION + sceneDistance;

      updateRoadSegments();
      updateHouses();

      // Memperbarui data pengukuran
      timeDisplay.textContent =
        `${simulationTime.toFixed(2)} s`;

      distanceDisplay.textContent =
        `${distance.toFixed(2)} m`;

      velocityDisplay.textContent =
        `${speed.toFixed(2)} m/s`;

      accelerationDisplay.textContent = '0.00 m/s²';

      // Simpan data untuk grafik
graphData.push({
  time: simulationTime,
  velocity: speed,
  distance: distance,
  acceleration: 0
});

// Perbarui grafik
updateAllGraphs();
    }

    camera.position.copy(vehicleGroup.position).add(cameraOffset);
controls.target.copy(vehicleGroup.position);
controls.update();
    renderer.render(scene, camera);
  }

  animate();

  // ==========================================
  // RESPONSIVE
  // ==========================================

  resizeObserver = new ResizeObserver(() => {
    const width = sceneContainer.clientWidth;
    const height = sceneContainer.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });

  resizeObserver.observe(sceneContainer);
}

//looping roads

function loadRoadSegments() {
  loader.load(
    '/models/road.glb',

    (gltf) => {
      const originalRoad = gltf.scene;

      const box = new THREE.Box3().setFromObject(originalRoad);
      const center = box.getCenter(new THREE.Vector3());
      const roadSize = box.getSize(new THREE.Vector3());

roadLength = roadSize.z;

console.log('UKURAN ROAD:', {
  X: roadSize.x,
  Y: roadSize.y,
  Z: roadSize.z
});

      if (roadLength <= 0) {
        console.error('Ukuran jalan tidak valid.');
        return;
      }

      // Membuat tiga segmen jalan
      const positions = [
        -roadLength,
        0,
        roadLength
      ];

      positions.forEach((position) => {
        const road = originalRoad.clone(true);

        road.position.x = -center.x;
        road.position.y = -box.min.y;
        road.position.z = position - center.z;

        road.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        scene.add(road);

        roadSegments.push({
          model: road,
          baseZ: position,
          initialZ: position,
          centerZ: center.z
        });
      });

      console.log('Continuous road berhasil dimuat.');
      console.log('Panjang segmen:', roadLength);

      loadHouses();
    },

    undefined,

    (error) => {
      console.error('Gagal memuat road.glb:', error);
    }
  );
}


function updateRoadSegments() {
  if (!vehicleGroup || roadLength === 0) return;

  const carPosition = vehicleGroup.position.z;

  roadSegments.forEach((segment) => {

    // Jika jalan sudah tertinggal jauh,
    // pindahkan ke depan mobil.
    if (segment.baseZ < carPosition - roadLength) {

      segment.baseZ += roadLength * 3;

      segment.model.position.z =
        segment.baseZ - segment.centerZ;
    }

  });
}


function resetRoadSegments() {
  roadSegments.forEach((segment) => {

    segment.baseZ = segment.initialZ;

    segment.model.position.z =
      segment.initialZ - segment.centerZ;

  });
}

//looping houses

function loadHouses() {
  if (roadLength === 0) return;

  const housePositions = [
    -roadLength,
    -roadLength / 2,
    0,
    roadLength / 2,
    roadLength
  ];

  const houseFiles = [
    'house.glb',
    'house1.glb'
  ];

  houseFiles.forEach((filename, fileIndex) => {
    loader.load(
      `/models/${filename}`,

      (gltf) => {
        const originalHouse = gltf.scene;

        const box = new THREE.Box3().setFromObject(originalHouse);
        const center = box.getCenter(new THREE.Vector3());

        housePositions.forEach((baseZ, index) => {
          [-1, 1].forEach((side, sideIndex) => {

            // Mengganti model rumah secara bergantian.
            const selectedFile = (index + sideIndex) % 2;

            if (selectedFile !== fileIndex) return;

            const house = originalHouse.clone(true);

            house.scale.setScalar(HOUSE_SCALE);

            house.position.x =
              side * HOUSE_SIDE_OFFSET -
              center.x * HOUSE_SCALE;

            house.position.y =
              -box.min.y * HOUSE_SCALE;

            house.position.z =
              baseZ - center.z * HOUSE_SCALE;

            house.traverse((child) => {
              if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
              }
            });

            scene.add(house);

            houseSegments.push({
              model: house,
              baseZ: baseZ,
              initialZ: baseZ,
              centerZ: center.z,
              scale: HOUSE_SCALE
            });
          });
        });

        console.log(`${filename} berhasil dimuat.`);
      },

      undefined,

      (error) => {
        console.error(`Gagal memuat ${filename}:`, error);
      }
    );
  });
}


function updateHouses() {
  if (!vehicleGroup || roadLength === 0) return;

  const carPosition = vehicleGroup.position.z;
  const loopLength = roadLength * 3;

  houseSegments.forEach((house) => {

    if (house.baseZ < carPosition - roadLength) {

      house.baseZ += loopLength;

      house.model.position.z =
        house.baseZ - house.centerZ * house.scale;
    }

  });
}


function resetHouses() {
  houseSegments.forEach((house) => {

    house.baseZ = house.initialZ;

    house.model.position.z =
      house.initialZ - house.centerZ * house.scale;

  });
}


// ==========================================
// LOAD MODEL BLENDER
// ==========================================

function loadModel(filename, x, y, z, scale, parent = scene) {
  loader.load(
    `/models/${filename}`,

    (gltf) => {
      const model = gltf.scene;

      model.scale.setScalar(scale);

      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());

      model.position.x = x - center.x;
      model.position.z = z - center.z;
      model.position.y = y - box.min.y;

      if (filename === 'car1_kti.glb') {
        model.rotation.y = 0;
      }

      model.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      parent.add(model);

      console.log(`Model GLB berhasil dimuat: ${filename}`);
    },

    undefined,

    (error) => {
      console.error(`Gagal memuat ${filename}:`, error);
    }
  );
}

function checkHouseDimensions(filename) {
  loader.load(`/models/${filename}`, (gltf) => {
    const model = gltf.scene;

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());

    console.log(`UKURAN ${filename}:`, {
      X: size.x,
      Y: size.y,
      Z: size.z
    });
  });
}


