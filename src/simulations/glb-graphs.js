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

      <p class="glb-camera-hint">
        Gunakan mouse untuk memutar kamera dan scroll untuk memperbesar
        atau memperkecil tampilan.
      </p>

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
    new THREE.PlaneGeometry(120, 120),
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
  loadModel('road.glb', 0, 0, 0, 1, scene);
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

  const statusDisplay = container.querySelector('#glb-status');

  const playButton = container.querySelector('#glb-play');
  const pauseButton = container.querySelector('#glb-pause');
  const resetButton = container.querySelector('#glb-reset');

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

    vehicleGroup.position.z = START_POSITION;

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

      // Memperbarui data pengukuran
      timeDisplay.textContent =
        `${simulationTime.toFixed(2)} s`;

      distanceDisplay.textContent =
        `${distance.toFixed(2)} m`;

      velocityDisplay.textContent =
        `${speed.toFixed(2)} m/s`;

      accelerationDisplay.textContent = '0.00 m/s²';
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