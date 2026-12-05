import {
  playSimulation,
  pauseSimulation,
  resetSimulation,
  setSimulationSpeed,
  setCameraMode
} from '../simulations/relative-motion.js';

export function renderModule1() {
  return `
    <header class="navbar">
      <a href="/" class="logo">Kinemati<span>fy.</span></a>
      <a href="/" class="nav-button">← Back to Home</a>
    </header>

    <main class="module-page">

      <section class="module-hero">
        <p class="eyebrow">KINEMATICS / MODULE 01</p>
        <h1>Konsep Dasar <span>Kinematika</span></h1>
        <p>
          Kenali bagaimana benda bergerak, bagaimana posisi berubah,
          dan mengapa gerak bersifat relatif.
        </p>
      </section>

      <section class="module-workspace">

        <div class="module-tabs">
          <button class="module-tab active" data-tab="materi">
            01. Materi
          </button>
          <button class="module-tab" data-tab="soal">
            02. Contoh Soal
          </button>
          <button class="module-tab" data-tab="simulasi">
            03. Simulasi 3D
          </button>
        </div>

        <!-- TAB MATERI -->
        <div class="module-tab-content active" id="materi">

          <article class="lesson-card">
            <span class="lesson-number">A</span>
            <h2>Pengertian Kinematika</h2>
            <p>
              <strong>Kinematika</strong> adalah cabang ilmu fisika yang
              mempelajari pergerakan suatu benda tanpa meninjau penyebab
              benda itu bergerak, seperti gaya dorong atau tarikan.
            </p>
            <p>
              Dalam kinematika, kita fokus mengamati perubahan posisi
              benda, kecepatan gerak, dan waktu yang diperlukan.
            </p>
          </article>

          <article class="lesson-card">
            <span class="lesson-number">B</span>
            <h2>Titik Acuan, Posisi, dan Pengertian Gerak</h2>

            <div class="definition-item">
              <h3>Titik Acuan</h3>
              <p>
                Titik atau benda tertentu yang dijadikan patokan
                untuk mengamati apakah suatu benda bergerak atau diam.
              </p>
            </div>

            <div class="definition-item">
              <h3>Posisi</h3>
              <p>
                Letak atau kedudukan suatu benda terhadap titik acuan
                pada waktu tertentu.
              </p>
            </div>

            <div class="definition-item">
              <h3>Gerak</h3>
              <p>
                Perubahan posisi suatu benda terhadap titik acuan
                dalam selang waktu tertentu. Jika posisinya tidak
                berubah terhadap titik acuan, benda dikatakan diam.
              </p>
            </div>
          </article>

          <article class="lesson-card">
            <span class="lesson-number">C</span>
            <h2>Gerak Bersifat Relatif</h2>
            <p>
              Gerak bersifat <strong>relatif</strong> karena status
              bergerak atau diamnya suatu benda bergantung pada
              pengamat dan titik acuan yang digunakan.
            </p>
            <p>
              Suatu benda dapat dikatakan bergerak terhadap satu
              titik acuan, tetapi diam terhadap titik acuan lainnya.
            </p>

            <div class="lesson-illustration">
              <div class="illustration-placeholder">
                <img
            src="/images/relativemotion.jpg"
            alt="Relative Motion"
            class="relative-motion-illustration"
          />
              </div>
              <p class="image-caption">
                Gambar 1.1. Ilustrasi konsep titik acuan dan gerak
                relatif pada penumpang di dalam kendaraan.
              </p>
            </div>

            <div class="simulation-callout">
              <div>
                <span class="eyebrow">INTERACTIVE EXPERIENCE</span>
                <h3>Amati Gerak Relatif dalam 3D</h3>
                <p>
                  Lihat bagaimana seorang penumpang dapat dianggap
                  bergerak atau diam bergantung pada titik acuannya.
                </p>
              </div>
              <button class="primary-button" data-open-simulation>
                Coba Simulasi 3D →
              </button>
            </div>
          </article>

          <article class="lesson-card">
            <span class="lesson-number">D</span>
            <h2>Jenis-Jenis Kinematika Gerak</h2>
            <p>Berdasarkan bentuk lintasannya, gerak dibagi menjadi tiga jenis utama:</p>

            <div class="motion-type">
              <h3>01. Gerak Lurus</h3>
              <p>
                Gerak benda yang lintasannya berbentuk garis lurus.
                Contoh: kereta api yang melaju di rel lurus.
              </p>
            </div>

            <div class="motion-type">
              <h3>02. Gerak Melingkar</h3>
              <p>
                Gerak benda yang lintasannya berbentuk lingkaran.
                Contoh: jarum jam dan bianglala.
              </p>
            </div>

            <div class="motion-type">
              <h3>03. Gerak Parabola</h3>
              <p>
                Gerak benda yang lintasannya membentuk kurva parabola.
                Contoh: bola basket yang dilempar menuju ring.
              </p>
            </div>
          </article>

        </div>

        <!-- TAB CONTOH SOAL -->
        <div class="module-tab-content" id="soal">

          <div class="section-heading-left">
            <p class="eyebrow">TEST YOUR UNDERSTANDING</p>
            <h2>Contoh Soal & Pembahasan</h2>
            <p>
              Coba kerjakan terlebih dahulu, lalu buka pembahasan
              untuk memeriksa pemahamanmu.
            </p>
          </div>

          <article class="question-card">
            <span class="question-label">CONTOH SOAL 01</span>
            <h3>Konsep Titik Acuan dan Gerak Relatif</h3>

            <p>
              Dina sedang duduk di dalam bus yang melaju meninggalkan
              terminal menuju jalan raya. Di pinggir jalan, ada Raka
              yang sedang berdiri menunggu angkutan, dan di dalam bus
              ada Pak Sopir yang sedang menyetir.
            </p>

            <p>Tentukan status gerak Dina jika titik acuannya adalah:</p>

            <ol type="a">
              <li>Raka yang berdiri di pinggir jalan.</li>
              <li>Pak Sopir di dalam bus.</li>
              <li>Terminal yang ditinggalkan.</li>
            </ol>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">
                <h4>a. Titik acuan Raka</h4>
                <p>
                  Dina dikatakan <strong>BERGERAK</strong>, karena
                  posisi Dina terus menjauh dari Raka seiring
                  berjalannya waktu.
                </p>

                <h4>b. Titik acuan Pak Sopir</h4>
                <p>
                  Dina dikatakan <strong>DIAM</strong>, karena jarak
                  antara Dina dan Pak Sopir di dalam bus selalu tetap.
                </p>

                <h4>c. Titik acuan terminal</h4>
                <p>
                  Dina dikatakan <strong>BERGERAK</strong>, karena
                  posisinya terhadap terminal terus berubah semakin jauh.
                </p>

                <div class="answer-conclusion">
                  Kesimpulan: Status gerak suatu benda bergantung
                  pada titik acuan yang digunakan.
                </div>
              </div>
            </details>
          </article>

          <article class="question-card">
            <span class="question-label">CONTOH SOAL 02</span>
            <h3>Perubahan Posisi terhadap Titik Acuan</h3>

            <p>
              Sebuah mobil mainan diletakkan pada lintasan garis lurus
              dengan titik O (0 meter) sebagai titik acuan. Mula-mula
              mobil berada pada posisi 5 meter di sebelah kanan titik O.
              Setelah 4 detik, mobil berpindah ke posisi 17 meter
              di sebelah kanan titik O.
            </p>

            <p>
              Berapa perubahan posisi mobil tersebut dan apakah
              mobil dikatakan bergerak?
            </p>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">
                <h4>Diketahui</h4>
                <ul>
                  <li>Posisi awal (x₁) = +5 m</li>
                  <li>Posisi akhir (x₂) = +17 m</li>
                  <li>Selang waktu (t) = 4 s</li>
                </ul>

                <h4>Ditanyakan</h4>
                <p>Perubahan posisi (Δx) dan status gerak mobil.</p>

                <h4>Penyelesaian</h4>
                <p>Gunakan rumus perubahan posisi:</p>
                <div class="formula-box">Δx = x₂ − x₁</div>
                <div class="formula-box">Δx = 17 − 5 = 12 m</div>

                <h4>Kesimpulan</h4>
                <p>
                  Mobil mengalami perubahan posisi sebesar
                  <strong>12 meter ke arah kanan</strong>. Mobil
                  dikatakan bergerak terhadap titik O karena
                  posisinya berubah dalam selang waktu 4 detik.
                </p>
              </div>
            </details>
          </article>

        </div>

        <!-- TAB SIMULASI -->
        <div class="module-tab-content" id="simulasi">

          <div class="section-heading-left">
            <p class="eyebrow">INTERACTIVE 3D LABORATORY</p>
            <h2>Simulasi Gerak Relatif</h2>
            <p>
              Amati perbedaan pengamatan gerak dari dalam bus
              dan dari luar bus.
            </p>
          </div>

         <div class="simulation-wrapper">
  <div class="simulation-stage">
    <div id="relative-motion-scene"></div>
  </div>

  <div class="simulation-controls">

    <div class="controls-header">
      <div>
        <h3>Kontrol Simulasi</h3>
        <p>Atur pergerakan kendaraan</p>
      </div>

      <span class="simulation-status" id="simulation-status">
        Berjalan
      </span>
    </div>

    <div class="speed-section">
      <div class="speed-info">
        <label for="speed-slider">Kecepatan Kendaraan</label>
        <strong><span id="speed-value">3.0</span> <small>m/s</small></strong>
      </div>

      <input
  type="range"
  id="speed-slider"
  min="1"
  max="10"
  step="0.5"
  value="3"
/>
    </div>



    <div class="camera-section">
  <label>Perspektif Kamera</label>

  <div class="camera-buttons">
    <button id="observer-camera-btn" class="camera-btn active">
      Pengamat
    </button>

    <button id="vehicle-camera-btn" class="camera-btn">
      Ikuti Kendaraan
    </button>
  </div>
</div>

    <div class="control-buttons">
      <button id="play-btn" class="control-btn play-btn">
        Play
      </button>

      <button id="pause-btn" class="control-btn pause-btn">
        Pause
      </button>

      <button id="reset-btn" class="control-btn reset-btn">
        Reset
      </button>
    </div>

  </div>
  <!-- RELATIVE MOTION EXPLANATION -->
<div class="relative-motion-explanation">

  <div class="explanation-header">
    <span class="explanation-label">LEARN THE CONCEPT</span>
    <h3>Memahami Gerak Relatif</h3>
    <p>
      Apakah suatu benda bergerak atau diam bergantung pada
      kerangka acuan pengamatnya.
    </p>
  </div>

  <div class="perspective-explanation" id="vehicle-explanation">

    <div class="perspective-title">
      <span class="perspective-icon">🐱</span>
      <div>
        <h4>Perspektif Berry — Pengemudi</h4>
        <span>Kerangka acuan: Berry</span>
      </div>
    </div>

    <p>
      Berry sedang mengendarai mobil. Jika Berry mengamati dirinya
      sendiri, ia berada dalam keadaan <strong>diam relatif terhadap mobil</strong>.
      Hal ini karena posisi Berry tidak berubah terhadap mobil yang dikendarainya.
    </p>

    <div class="concept-highlight">
      <strong>Kesimpulan:</strong>
      <span>Berry diam relatif terhadap mobil.</span>
    </div>

  </div>

  <div class="perspective-explanation" id="observer-explanation">

    <div class="perspective-title">
      <span class="perspective-icon">🐰</span>
      <div>
        <h4>Perspektif Usagi — Pengamat</h4>
        <span>Kerangka acuan: Usagi</span>
      </div>
    </div>

    <p>
      Usagi berdiri diam di pinggir jalan. Ketika mengamati mobil,
      Usagi melihat Berry ikut berpindah tempat bersama mobil.
      Oleh karena itu, Berry mengalami <strong>gerak relatif terhadap Usagi</strong>.
    </p>

    <div class="concept-highlight">
      <strong>Kesimpulan:</strong>
      <span>Berry bergerak relatif terhadap Usagi.</span>
    </div>

  </div>

</div>

</div>

          <div class="simulation-info">
            <h3>Tujuan Simulasi</h3>
            <p>
              Memahami bahwa status bergerak atau diam dapat
              berbeda berdasarkan titik acuan pengamat.
            </p>
          </div>

        </div>

      </section>
    </main>
  `;
}

export function initModule1() {
const playBtn = document.querySelector('#play-btn');
const pauseBtn = document.querySelector('#pause-btn');
const resetBtn = document.querySelector('#reset-btn');

const speedSlider = document.querySelector('#speed-slider');
const speedValue = document.querySelector('#speed-value');
const status = document.querySelector('#simulation-status');

playBtn?.addEventListener('click', () => {
  playSimulation();
  status.textContent = 'Berjalan';
  status.className = 'simulation-status running';
});

pauseBtn?.addEventListener('click', () => {
  pauseSimulation();
  status.textContent = 'Dijeda';
  status.className = 'simulation-status paused';
});

resetBtn?.addEventListener('click', () => {
  resetSimulation();
  status.textContent = 'Direset';
  status.className = 'simulation-status';
});

speedSlider?.addEventListener('input', () => {
  const value = speedSlider.value;

  setSimulationSpeed(value);
  speedValue.textContent = Number(value).toFixed(1);
});

  const tabs = document.querySelectorAll('.module-tab');
  const contents = document.querySelectorAll('.module-tab-content');

  function openTab(tabName) {
    tabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tab === tabName);
    });

    contents.forEach(content => {
      content.classList.toggle('active', content.id === tabName);
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      openTab(tab.dataset.tab);
    });
  });

  document.querySelector('[data-open-simulation]')
    ?.addEventListener('click', () => {
      openTab('simulasi');
      document.querySelector('.module-workspace')
        ?.scrollIntoView({ behavior: 'smooth' });
    });

const observerCameraBtn = document.querySelector('#observer-camera-btn');
const vehicleCameraBtn = document.querySelector('#vehicle-camera-btn');

const observerExplanation = document.querySelector('#observer-explanation');
const vehicleExplanation = document.querySelector('#vehicle-explanation');

// PERSPEKTIF USAGI (PENGAMAT)
observerCameraBtn?.addEventListener('click', () => {
  setCameraMode('observer');

  observerCameraBtn.classList.add('active');
  vehicleCameraBtn.classList.remove('active');

  // Pengamat = Usagi, melihat Berry bergerak
  observerExplanation.style.display = 'block';
  vehicleExplanation.style.display = 'none';
});

// PERSPEKTIF BERRY (PENGEMUDI)
vehicleCameraBtn?.addEventListener('click', () => {
  setCameraMode('vehicle');

  vehicleCameraBtn.classList.add('active');
  observerCameraBtn.classList.remove('active');

  // Pengemudi = Berry, dirinya diam relatif terhadap mobil
  observerExplanation.style.display = 'none';
  vehicleExplanation.style.display = 'block';
});

}
