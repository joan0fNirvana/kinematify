import './style.css';

import { renderHome } from './pages/home.js';
import { renderModule1, initModule1 } from './pages/module-1.js';
import { initRelativeMotion } from './simulations/relative-motion.js';

function renderPage() {

console.log('URL:', window.location.href);
  console.log('HASH:', window.location.hash);

  const app = document.querySelector('#app');

  if (window.location.hash === '#module-1') {
    app.innerHTML = renderModule1();
    initModule1();

    const simulationTab = document.querySelector('#relative-motion-scene');

if (simulationTab) {
  initRelativeMotion(simulationTab);
}

  } else {
    app.innerHTML = renderHome();
  }
}

window.addEventListener('hashchange', renderPage);

renderPage();