import './style.css';

import { renderHome } from './pages/home.js';
import { renderModule1, initModule1 } from './pages/module-1.js';
import { renderModule2, initModule2 } from './pages/module-2.js';
import { initRelativeMotion } from './simulations/relative-motion.js';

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

  // HOME
  } else {
    app.innerHTML = renderHome();
  }

  // Kembali ke atas setiap berpindah halaman
  window.scrollTo(0, 0);
}

// Jalankan saat halaman pertama kali dibuka
renderPage();

// Jalankan kembali saat hash URL berubah
window.addEventListener('hashchange', renderPage);
