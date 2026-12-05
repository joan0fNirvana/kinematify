import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let scene;
let camera;
let renderer;
let animationId;
let vehicleGroup;

let isMoving = true;
let speed = 3; // m/s
let cameraMode = 'observer';

const startPosition = -30;
const endPosition = 30;

// Kalibrasi berdasarkan panjang model mobil
const metersPerSceneUnit = 4.5 / 6.0535;

const loader = new GLTFLoader();

export function initRelativeMotion(container) {
  // Mencegah scene dibuat berulang
  if (!container || container.dataset.initialized === 'true') return;

  container.dataset.initialized = 'true';

  // 1. Membuat scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdceaf4);

  // 2. Membuat kamera
  camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );

  camera.position.set(10, 7, 13);
camera.lookAt(0, 1, 0);

  // 3. Membuat renderer
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  container.appendChild(renderer.domElement);

  // 4. Pencahayaan
  const ambientLight = new THREE.AmbientLight(0xffffff, 2);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
  directionalLight.position.set(5, 10, 5);
  scene.add(directionalLight);

  // 5. Ground sementara
  const groundGeometry = new THREE.PlaneGeometry(100, 100);
  const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x91b58b
  });

  const ground = new THREE.Mesh(groundGeometry, groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  scene.add(ground);

 
// 6. Membuat grup kendaraan
vehicleGroup = new THREE.Group();
scene.add(vehicleGroup);

// Jalan tetap diam
loadModel('road.glb', 0, 0, 0, 1);

// Mobil menjadi bagian dari grup kendaraan
loadModel('car1_kti.glb', 0, 1.1, 0, 1, vehicleGroup);

// Cat1 ikut bergerak bersama mobil
loadModel('cat1.glb', 0, 4, 0, 0.5, vehicleGroup);

// Cat2 tetap berada di pinggir jalan
loadModel('cat2.glb', 5, 1.4, 0, 0.5);



// 7. Animasi gerak kendaraan
const clock = new THREE.Clock();

function animate() {
  animationId = requestAnimationFrame(animate);

  const deltaTime = clock.getDelta();

  if (isMoving) {
    // Konversi kecepatan m/s menjadi unit 3D per detik
    const speedInSceneUnits = speed / metersPerSceneUnit;

    vehicleGroup.position.z += speedInSceneUnits * deltaTime;

    if (vehicleGroup.position.z > endPosition) {
      vehicleGroup.position.z = startPosition;
    }
  }

  // Perspektif kamera
  if (cameraMode === 'vehicle') {
    const targetPosition = new THREE.Vector3(
      vehicleGroup.position.x + 8,
      6,
      vehicleGroup.position.z - 12
    );

    camera.position.lerp(targetPosition, 0.08);

    camera.lookAt(
      vehicleGroup.position.x,
      2,
      vehicleGroup.position.z + 5
    );

  } else {
    // Kamera pengamat tetap di satu tempat
    const observerPosition = new THREE.Vector3(10, 7, 13);

    camera.position.lerp(observerPosition, 0.08);
    camera.lookAt(0, 1, 0);
  }

  renderer.render(scene, camera);
}

animate();

  // 8. Responsif terhadap ukuran container
  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });

  resizeObserver.observe(container);
}




function loadModel(filename, x, y, z, scale, parent = scene) {
  loader.load(
    `/src/assets/models/${filename}`,
    (gltf) => {
      const model = gltf.scene;

      model.scale.setScalar(scale);

      // Menghitung bounding box
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      // Mengatur posisi model
      model.position.x = x - center.x;
      model.position.z = z - center.z;
      model.position.y = y - box.min.y;

      // Mengatur arah hadap model
if (filename === 'car1_kti.glb') {
  model.rotation.y = 0;
}

if (filename === 'cat1.glb') {
  model.rotation.y = -Math.PI/2;
}

if (filename === 'cat2.glb') {
  model.rotation.y = Math.PI;
}

      // Masukkan model ke parent
      parent.add(model);

      console.log(`Model: ${filename}`);
      console.log('Ukuran:', size.x, size.y, size.z);
      console.log('Parent:', parent.type);
    },
    undefined,
    (error) => {
      console.error(`Gagal memuat ${filename}:`, error);
    }
  );
}

// Kontrol simulasi
export function playSimulation() {
  isMoving = true;
}

export function pauseSimulation() {
  isMoving = false;
}

export function resetSimulation() {
  isMoving = false;

  if (vehicleGroup) {
    vehicleGroup.position.z = startPosition;
  }
}

export function setSimulationSpeed(newSpeed) {
  speed = Number(newSpeed);
}
export function setCameraMode(mode) {
  cameraMode = mode;
}
