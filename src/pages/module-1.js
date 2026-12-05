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
          <button class="module-tab" data-tab="latihan">
  04. Latihan Soal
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


<!-- TAB LATIHAN SOAL -->
<div class="module-tab-content" id="latihan">

  <div class="section-heading-left">
    <p class="eyebrow">TEST YOUR KNOWLEDGE</p>
    <h2>Latihan Soal</h2>
    <p>
      Kerjakan keempat soal berikut untuk menguji pemahamanmu
      mengenai titik acuan, gerak relatif, dan perubahan posisi.
      Hasil dan pembahasan akan ditampilkan setelah semua soal dijawab.
    </p>
  </div>

  <div class="quiz-progress">
    <div class="quiz-progress-info">
      <span>Progres Pengerjaan</span>
      <strong id="quiz-progress-text">0 dari 4 soal dijawab</strong>
    </div>
    <div class="quiz-progress-track">
      <div class="quiz-progress-fill" id="quiz-progress-fill"></div>
    </div>
  </div>

  <div id="quiz-container">

    <!-- SOAL 1 -->
    <article class="quiz-question-card" data-question="0">
      <span class="question-label">SOAL 01</span>
      <h3>Konsep Gerak Relatif</h3>

      <p>
        Sebuah kereta sedang melaju meninggalkan stasiun.
        Rudi duduk di dalam kereta, sedangkan Mira berdiri
        di peron stasiun dan mengamati kereta tersebut.
        Pernyataan yang tepat mengenai gerak kereta adalah ...
      </p>

      <div class="quiz-options">
        <button class="quiz-option" data-question="0" data-answer="A">
          <span class="quiz-option-letter">A</span>
          Kereta diam relatif terhadap Mira dan Rudi.
        </button>

        <button class="quiz-option" data-question="0" data-answer="B">
          <span class="quiz-option-letter">B</span>
          Kereta bergerak relatif terhadap Rudi, tetapi diam relatif terhadap Mira.
        </button>

        <button class="quiz-option" data-question="0" data-answer="C">
          <span class="quiz-option-letter">C</span>
          Kereta bergerak relatif terhadap Rudi dan Mira.
        </button>

        <button class="quiz-option" data-question="0" data-answer="D">
          <span class="quiz-option-letter">D</span>
          Kereta diam relatif terhadap Rudi, tetapi bergerak relatif terhadap Mira.
        </button>
      </div>

      <div class="quiz-feedback" id="quiz-feedback-0"></div>
    </article>

    <!-- SOAL 2 -->
    <article class="quiz-question-card" data-question="1">
      <span class="question-label">SOAL 02</span>
      <h3>Gerak Relatif dan Titik Acuan</h3>

      <p>
        Dua perahu, X dan Y, bergerak dengan kecepatan yang sama
        dan ke arah yang sama. Seorang penjaga dermaga mengamati
        kedua perahu tersebut. Jika perahu X dijadikan titik acuan,
        pernyataan yang benar adalah ...
      </p>

      <div class="quiz-options">
        <button class="quiz-option" data-question="1" data-answer="A">
          <span class="quiz-option-letter">A</span>
          Perahu Y diam relatif terhadap X, sedangkan penjaga dermaga bergerak menjauh.
        </button>

        <button class="quiz-option" data-question="1" data-answer="B">
          <span class="quiz-option-letter">B</span>
          Perahu Y bergerak lebih cepat daripada X.
        </button>

        <button class="quiz-option" data-question="1" data-answer="C">
          <span class="quiz-option-letter">C</span>
          Perahu Y bergerak berlawanan arah terhadap X.
        </button>

        <button class="quiz-option" data-question="1" data-answer="D">
          <span class="quiz-option-letter">D</span>
          Penjaga dermaga diam relatif terhadap X.
        </button>
      </div>

      <div class="quiz-feedback" id="quiz-feedback-1"></div>
    </article>

    <!-- SOAL 3 -->
    <article class="quiz-question-card" data-question="2">
      <span class="question-label">SOAL 03</span>
      <h3>Perubahan Posisi</h3>

      <p>
        Sebuah mobil bergerak pada lintasan garis lurus.
        Mula-mula mobil berada pada posisi +7 meter.
        Setelah 5 detik, mobil berada pada posisi -11 meter.
        Pernyataan yang tepat adalah ...
      </p>

      <div class="quiz-options">
        <button class="quiz-option" data-question="2" data-answer="A">
          <span class="quiz-option-letter">A</span>
          Perubahan posisi sebesar +18 meter dan mobil bergerak ke kanan.
        </button>

        <button class="quiz-option" data-question="2" data-answer="B">
          <span class="quiz-option-letter">B</span>
          Perubahan posisi sebesar -4 meter dan mobil bergerak ke kiri.
        </button>

        <button class="quiz-option" data-question="2" data-answer="C">
          <span class="quiz-option-letter">C</span>
          Perubahan posisi sebesar -18 meter dan mobil bergerak ke kiri.
        </button>

        <button class="quiz-option" data-question="2" data-answer="D">
          <span class="quiz-option-letter">D</span>
          Perubahan posisi sebesar +4 meter dan mobil bergerak ke kanan.
        </button>
      </div>

      <div class="quiz-feedback" id="quiz-feedback-2"></div>
    </article>

    <!-- SOAL 4 -->
    <article class="quiz-question-card" data-question="3">
      <span class="question-label">SOAL 04</span>
      <h3>Perubahan Posisi dan Arah Gerak</h3>

      <p>
        Seekor kelinci mula-mula berada pada posisi +4 meter
        di sebelah timur titik acuan. Setelah 6 detik, kelinci
        berada pada posisi +19 meter di sebelah timur titik acuan.
        Pernyataan yang tepat adalah ...
      </p>

      <div class="quiz-options">
        <button class="quiz-option" data-question="3" data-answer="A">
          <span class="quiz-option-letter">A</span>
          Perubahan posisi sebesar +15 meter ke arah timur dan kelinci bergerak.
        </button>

        <button class="quiz-option" data-question="3" data-answer="B">
          <span class="quiz-option-letter">B</span>
          Perubahan posisi sebesar -15 meter ke arah barat dan kelinci bergerak.
        </button>

        <button class="quiz-option" data-question="3" data-answer="C">
          <span class="quiz-option-letter">C</span>
          Perubahan posisi sebesar +23 meter ke arah timur dan kelinci diam.
        </button>

        <button class="quiz-option" data-question="3" data-answer="D">
          <span class="quiz-option-letter">D</span>
          Perubahan posisi sebesar -23 meter ke arah barat dan kelinci diam.
        </button>
      </div>

      <div class="quiz-feedback" id="quiz-feedback-3"></div>
    </article>

  </div>

  <div class="quiz-submit-area">
    <p id="quiz-submit-info">
      Jawab seluruh soal untuk membuka hasil pengerjaan.
    </p>

    <button id="quiz-submit-btn" class="quiz-submit-btn" disabled>
      Periksa Jawaban
    </button>
  </div>

  <div class="quiz-result" id="quiz-result">
    <div class="quiz-score-card">
      <span class="eyebrow">QUIZ COMPLETED</span>
      <h3>Hasil Latihan Soal</h3>
      <div class="quiz-score" id="quiz-score">0/4</div>
      <p id="quiz-score-message"></p>
    </div>

    <button id="quiz-retry-btn" class="quiz-submit-btn">
      Kerjakan Ulang
    </button>
  </div>

</div>


        <!-- TAB SIMULASI -->
        <div class="module-tab-content" id="simulasi">

          <div class="section-heading-left">
            <p class="eyebrow">INTERACTIVE 3D LABORATORY</p>
            <h2>Simulasi Gerak Relatif</h2>
            <p>
              Amati perbedaan pengamatan gerak dari dalam mobil
              dan dari luar mobil.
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
    const isActive = tab.dataset.tab === tabName;

    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive);
  });

  contents.forEach(content => {
    const isActive = content.id === tabName;

    content.classList.toggle('active', isActive);
    content.hidden = !isActive;
  });
}
openTab('materi');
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

    
// =====================================
// LATIHAN SOAL - QUIZ SYSTEM
// =====================================

const quizContainer = document.querySelector('#quiz-container');
const submitQuizBtn = document.querySelector('#quiz-submit-btn');
const retryQuizBtn = document.querySelector('#quiz-retry-btn');

const progressText = document.querySelector('#quiz-progress-text');
const progressFill = document.querySelector('#quiz-progress-fill');
const submitInfo = document.querySelector('#quiz-submit-info');

const quizResult = document.querySelector('#quiz-result');
const quizScore = document.querySelector('#quiz-score');
const quizScoreMessage = document.querySelector('#quiz-score-message');

const correctAnswers = ['D', 'A', 'C', 'A'];

const explanations = [
  `
    <strong>Jawaban: D.</strong>
    Kereta diam relatif terhadap Rudi karena Rudi berada di dalam
    kereta dan tidak berubah posisi terhadap kereta.
    Namun, kereta bergerak relatif terhadap Mira karena posisi
    kereta terus berubah terhadap Mira yang berada di peron.
  `,

  `
    <strong>Jawaban: A.</strong>
    Kedua perahu memiliki kecepatan dan arah yang sama.
    Akibatnya, jarak antara X dan Y tetap sehingga Y diam
    relatif terhadap X. Sementara itu, penjaga dermaga
    terlihat bergerak menjauh jika diamati dari X.
  `,

  `
    <strong>Jawaban: C.</strong>
    Gunakan rumus perubahan posisi:
    <br><br>
    Δx = x₂ − x₁
    <br>
    Δx = -11 − 7
    <br>
    Δx = -18 meter
    <br><br>
    Tanda negatif menunjukkan arah ke kiri.
    Mobil dikatakan bergerak karena posisinya berubah
    selama selang waktu 5 detik.
  `,

  `
    <strong>Jawaban: A.</strong>
    Gunakan rumus perubahan posisi:
    <br><br>
    Δx = x₂ − x₁
    <br>
    Δx = 19 − 4
    <br>
    Δx = +15 meter
    <br><br>
    Tanda positif menunjukkan arah ke timur.
    Kelinci dikatakan bergerak karena posisinya berubah
    selama selang waktu 6 detik.
  `
];

let userAnswers = {};
let quizSubmitted = false;

function updateQuizProgress() {
  const answeredCount = Object.keys(userAnswers).length;
  const percentage = (answeredCount / correctAnswers.length) * 100;

  if (progressText) {
    progressText.textContent =
      `${answeredCount} dari ${correctAnswers.length} soal dijawab`;
  }

  if (progressFill) {
    progressFill.style.width = `${percentage}%`;
  }

  if (submitQuizBtn) {
    submitQuizBtn.disabled =
      answeredCount !== correctAnswers.length || quizSubmitted;
  }

  if (submitInfo) {
    submitInfo.textContent =
      answeredCount === correctAnswers.length
        ? 'Semua soal sudah dijawab. Kamu bisa memeriksa jawaban sekarang.'
        : 'Jawab seluruh soal untuk membuka hasil pengerjaan.';
  }
}

// Memilih jawaban
quizContainer?.addEventListener('click', (event) => {
  const option = event.target.closest('.quiz-option');

  if (!option || quizSubmitted) return;

  const questionIndex = Number(option.dataset.question);
  const selectedAnswer = option.dataset.answer;

  userAnswers[questionIndex] = selectedAnswer;

  const questionCard = option.closest('.quiz-question-card');

  questionCard.querySelectorAll('.quiz-option').forEach(button => {
    button.classList.remove('selected');
  });

  option.classList.add('selected');

  updateQuizProgress();
});

// Mengirim jawaban
submitQuizBtn?.addEventListener('click', () => {
  if (Object.keys(userAnswers).length !== correctAnswers.length) return;
  if (quizSubmitted) return;

  quizSubmitted = true;

  let score = 0;

  correctAnswers.forEach((correctAnswer, index) => {
    const questionCard = document.querySelector(
      `.quiz-question-card[data-question="${index}"]`
    );

    const selectedAnswer = userAnswers[index];
    const isCorrect = selectedAnswer === correctAnswer;

    if (isCorrect) score++;

    const options = questionCard.querySelectorAll('.quiz-option');

    options.forEach(option => {
      option.disabled = true;

      if (option.dataset.answer === correctAnswer) {
        option.classList.add('correct');
      }

      if (
        option.dataset.answer === selectedAnswer &&
        !isCorrect
      ) {
        option.classList.add('incorrect');
      }
    });

    const feedback = document.querySelector(`#quiz-feedback-${index}`);

    feedback.innerHTML = `
      <div class="quiz-result-status ${isCorrect ? 'correct' : 'incorrect'}">
        ${isCorrect ? 'Jawaban Benar' : 'Jawaban Kurang Tepat'}
      </div>

      <p>
        Jawabanmu: <strong>${selectedAnswer}</strong>
        ${!isCorrect ? `| Jawaban benar: <strong>${correctAnswer}</strong>` : ''}
      </p>

      <div class="quiz-explanation">
        ${explanations[index]}
      </div>
    `;

    feedback.style.display = 'block';
  });

  // Tampilkan nilai akhir
  quizScore.textContent = `${score}/${correctAnswers.length}`;

  const percentage = (score / correctAnswers.length) * 100;

  if (percentage === 100) {
    quizScoreMessage.textContent =
      'Sempurna! Kamu berhasil menjawab semua soal dengan benar.';
  } else if (percentage >= 75) {
    quizScoreMessage.textContent =
      'Bagus! Kamu sudah memahami sebagian besar materi.';
  } else if (percentage >= 50) {
    quizScoreMessage.textContent =
      'Cukup baik. Pelajari kembali pembahasan untuk meningkatkan pemahamanmu.';
  } else {
    quizScoreMessage.textContent =
      'Tetap semangat! Baca kembali materi dan pembahasannya, lalu coba lagi.';
  }

  quizResult.classList.add('visible');

  submitQuizBtn.disabled = true;
  submitQuizBtn.textContent = 'Jawaban Sudah Diperiksa';

  quizResult.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
});

// Mengulang kuis
retryQuizBtn?.addEventListener('click', () => {
  userAnswers = {};
  quizSubmitted = false;

  document.querySelectorAll('.quiz-option').forEach(option => {
    option.disabled = false;
    option.classList.remove('selected', 'correct', 'incorrect');
  });

  document.querySelectorAll('.quiz-feedback').forEach(feedback => {
    feedback.innerHTML = '';
    feedback.style.display = 'none';
  });

  quizResult.classList.remove('visible');

  submitQuizBtn.textContent = 'Periksa Jawaban';

  updateQuizProgress();

  document.querySelector('#latihan')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
});

updateQuizProgress();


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
