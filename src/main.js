import './style.css';

import { renderHome } from './pages/home.js';
import { renderModule1, initModule1 } from './pages/module-1.js';
import { renderModule2, initModule2 } from './pages/module-2.js';
import { renderModule3, initModule3 } from './pages/module-3.js';
import { renderModule4, initModule4 } from './pages/module-4.js';

import { initRelativeMotion } from './simulations/relative-motion.js';

import {
  initDistanceDisplacement,
  setDistanceCameraMode,
  playDistanceSimulation,
  pauseDistanceSimulation,
  resetDistanceSimulation
} from './simulations/distance-displacement.js';


function renderPage() {
  const app = document.querySelector('#app');

  if (!app) {
    console.error('Elemen #app tidak ditemukan!');
    return;
  }

  console.log('URL:', window.location.href);
  console.log('HASH:', window.location.hash);


  // MODULE 1
  if (window.location.hash === '#module-1') {

    app.innerHTML = renderModule1();

    initModule1();

    const simulationTab = document.querySelector(
      '#relative-motion-scene'
    );

    if (simulationTab) {
      initRelativeMotion(simulationTab);
    }


  // MODULE 2
  } else if (window.location.hash === '#module-2') {

    app.innerHTML = renderModule2();

    initModule2();

    const simulationContainer = document.getElementById(
      'distance-displacement-scene'
    );

    if (simulationContainer) {
      initDistanceDisplacement(simulationContainer);
    }

    // PLAY
    document.getElementById('distance-play-btn')
      ?.addEventListener('click', playDistanceSimulation);

    // PAUSE
    document.getElementById('distance-pause-btn')
      ?.addEventListener('click', pauseDistanceSimulation);

    // RESET
    document.getElementById('distance-reset-btn')
      ?.addEventListener('click', resetDistanceSimulation);

    // CAMERA
    document.getElementById('distance-camera-select')
      ?.addEventListener('change', (event) => {
        setDistanceCameraMode(event.target.value);
      });


  // MODULE 3
  } else if (window.location.hash === '#module-3') {

    app.innerHTML = renderModule3();

    initModule3();

  // MODULE 4
  } else if (window.location.hash === '#module-4') {

    app.innerHTML = renderModule4();

    initModule4();

  // HOME
  } else {

    app.innerHTML = renderHome();

  }

  window.scrollTo(0, 0);
}


// Jalankan saat halaman pertama kali dibuka
renderPage();

// Jalankan kembali saat hash URL berubah
window.addEventListener('hashchange', renderPage);
