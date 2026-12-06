import {
  initDistanceDisplacement,
  setDistanceRoute,
  setCustomDistanceRoute,
  setDistanceSpeed,
  playDistanceSimulation,
  pauseDistanceSimulation,
  resetDistanceSimulation,
  setDistanceCameraMode
} from '../simulations/distance-displacement.js';

export function renderModule2() {
  return `
    <header class="navbar">
      <a href="/" class="logo">Kinemati<span>fy.</span></a>
      <a href="/" class="nav-button">← Back to Home</a>
    </header>

    <main class="module-page">

      <!-- MODULE HERO -->
      <section class="module-hero">
        <p class="eyebrow">KINEMATICS / MODULE 02</p>
        <h1>Jarak, Perpindahan, <span>Kelajuan, dan Kecepatan</span></h1>
        <p>
          Pelajari perbedaan besaran skalar dan vektor serta
          bagaimana jarak, perpindahan, kelajuan, dan kecepatan
          digunakan untuk menjelaskan gerak benda.
        </p>
      </section>

      <section class="module-workspace">

        <!-- NAVIGATION TABS -->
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

        <!-- ================================= -->
        <!-- TAB 1: MATERI -->
        <!-- ================================= -->

        <div class="module-tab-content active" id="materi">

          <!-- A. JARAK DAN PERPINDAHAN -->
          <article class="lesson-card">
            <span class="lesson-number">A</span>

            <h2>Jarak dan Perpindahan</h2>

            <p>
              Jarak dan perpindahan merupakan dua besaran fisika
              yang digunakan untuk menjelaskan perubahan posisi
              suatu benda. Meskipun berkaitan, keduanya memiliki
              pengertian yang berbeda.
            </p>

            <div class="definition-item">
              <h3>Jarak (s)</h3>
              <p>
                Panjang seluruh lintasan yang ditempuh oleh suatu
                benda tanpa memedulikan arah geraknya.
                Jarak termasuk <strong>besaran skalar</strong>,
                yaitu hanya memiliki nilai dan selalu bernilai
                positif atau nol.
              </p>
            </div>

            <div class="definition-item">
              <h3>Perpindahan (Δs)</h3>
              <p>
                Perubahan posisi benda yang diukur dengan menarik
                garis lurus dari titik awal ke titik akhir.
                Perpindahan termasuk <strong>besaran vektor</strong>,
                yaitu memiliki nilai dan arah.
              </p>
            </div>

            <div class="simulation-callout">
              <div>
                <span class="eyebrow">KEY CONCEPT</span>
                <h3>Jarak tidak selalu sama dengan perpindahan</h3>
                <p>
                  Jarak memperhitungkan seluruh lintasan yang dilewati,
                  sedangkan perpindahan hanya memperhatikan posisi
                  awal dan posisi akhir benda.
                </p>
              </div>
            </div>

            <div class="lesson-illustration">
  <div class="illustration-placeholder">
    <img
            src="/images/jarakperpindahan.png"
            alt="Relative Motion"
            class="relative-motion-illustration"
          />
  </div>

  <p class="image-caption">
    Gambar 2.1. Perbandingan panjang lintasan (jarak)
    dengan garis lurus dari titik awal ke titik akhir
    (perpindahan).
  </p>
</div>

<div class="simulation-cta">
  <div class="simulation-cta-content">
    <p class="eyebrow">INTERACTIVE EXPERIENCE</p>
    <h3>Eksplorasi Jarak dan Perpindahan</h3>
    <p>
      Amati perbedaan lintasan yang ditempuh dan perpindahan
      benda melalui simulasi interaktif 3D.
    </p>
  </div>

  <button
    class="simulation-cta-button"
    id="go-to-simulation-btn"
    type="button"
  >
    Coba Simulasi 3D →
  </button>
</div>

          </article>

          <!-- B. KELAJUAN DAN KECEPATAN -->
          <article class="lesson-card">
            <span class="lesson-number">B</span>

            <h2>Kelajuan dan Kecepatan</h2>

            <p>
              Kelajuan dan kecepatan menjelaskan seberapa cepat
              suatu benda bergerak. Perbedaan utamanya terletak
              pada penggunaan arah dalam perhitungannya.
            </p>

            <div class="definition-item">
              <h3>Kelajuan (v)</h3>
              <p>
                Seberapa cepat suatu benda menempuh jarak tiap
                satuan waktu tanpa memperhatikan arah geraknya.
                Kelajuan merupakan <strong>besaran skalar</strong>.
              </p>
            </div>

            <div class="definition-item">
              <h3>Kecepatan (v →)</h3>
              <p>
                Besar perpindahan yang ditempuh benda tiap satuan
                waktu dengan memperhatikan arah geraknya.
                Kecepatan merupakan <strong>besaran vektor</strong>.
              </p>
            </div>
          </article>

          <!-- RUMUS -->
          <article class="lesson-card">
            <span class="lesson-number">C</span>

            <h2>Rumus Kelajuan dan Kecepatan</h2>

            <p>
              Kelajuan dan kecepatan dapat dihitung menggunakan
              hubungan antara jarak atau perpindahan dengan waktu.
            </p>

            <div class="definition-item">
              <h3>Kelajuan</h3>
              <div class="formula-box">
                v = s / t
              </div>
              <p>
                Kelajuan diperoleh dengan membagi jarak yang
                ditempuh dengan waktu tempuh.
              </p>
            </div>

            <div class="definition-item">
              <h3>Kecepatan</h3>
              <div class="formula-box">
                v → = Δs / t
              </div>
              <p>
                Kecepatan diperoleh dengan membagi perpindahan
                dengan waktu tempuh.
              </p>
            </div>

            <div class="definition-item">
              <h3>Kelajuan Rata-Rata</h3>
              <div class="formula-box">
                v̄ = Σs / Σt
              </div>
              <p>
                Total seluruh jarak dibagi total waktu tempuh.
              </p>
            </div>

            <div class="definition-item">
              <h3>Kecepatan Rata-Rata</h3>
              <div class="formula-box">
                v̄ = Δs / Δt
              </div>
              <p>
                Perpindahan total dibagi selang waktu total.
              </p>
            </div>
          </article>

          <!-- SKALAR DAN VEKTOR -->
          <article class="lesson-card">
            <span class="lesson-number">D</span>

            <h2>Besaran Skalar dan Besaran Vektor</h2>

            <p>
              Dalam kinematika, besaran fisika dapat dikelompokkan
              menjadi besaran skalar dan besaran vektor.
              Keduanya dibedakan berdasarkan ada atau tidaknya
              arah dalam suatu besaran.
            </p>

            <div class="definition-item">
              <h3>Besaran Skalar</h3>
              <p>
                Besaran yang hanya memiliki nilai atau besar,
                tanpa memperhatikan arah.
              </p>
              <p>
                <strong>Contoh dalam modul ini:</strong>
                jarak dan kelajuan.
              </p>
            </div>

            <div class="definition-item">
              <h3>Besaran Vektor</h3>
              <p>
                Besaran yang memiliki nilai atau besar sekaligus
                arah tertentu.
              </p>
              <p>
                <strong>Contoh dalam modul ini:</strong>
                perpindahan dan kecepatan.
              </p>
            </div>
          </article>

          <!-- SATUAN -->
          <article class="lesson-card">
            <span class="lesson-number">E</span>

            <h2>Satuan dan Konversi</h2>

            <p>
              Dalam Sistem Internasional (SI), jarak dan perpindahan
              menggunakan satuan meter (m), sedangkan waktu
              menggunakan sekon (s).
            </p>

            <div class="definition-item">
              <h3>Keterangan Simbol</h3>
              <ul>
                <li>s = jarak (m)</li>
                <li>Δs = perpindahan (m)</li>
                <li>t = waktu (s)</li>
                <li>v = kelajuan atau kecepatan (m/s)</li>
                <li>Δt = selang waktu (s)</li>
              </ul>
            </div>

            <div class="definition-item">
              <h3>Konversi km/jam ke m/s</h3>
              <div class="formula-box">
                m/s = km/jam ÷ 3,6
              </div>
              <p>
                Untuk mengubah satuan kilometer per jam menjadi
                meter per sekon, bagi nilai kecepatan dengan 3,6.
              </p>
            </div>

            <div class="simulation-callout">
              <div>
                <span class="eyebrow">REMEMBER THIS</span>
                <h3>Perbedaan Utama</h3>
                <p>
                  Jarak dan kelajuan merupakan besaran skalar.
                  Perpindahan dan kecepatan merupakan besaran vektor.
                </p>
              </div>
            </div>
          </article>

        </div>

        <!-- ================================= -->
        <!-- TAB 2: CONTOH SOAL -->
        <!-- ================================= -->

        <div class="module-tab-content" id="soal">

          <div class="section-heading-left">
            <p class="eyebrow">EXAMPLE PROBLEMS</p>
            <h2>Contoh Soal dan Pembahasan</h2>
            <p>
              Pelajari cara menghitung jarak, perpindahan,
              kelajuan rata-rata, dan kecepatan rata-rata
              melalui contoh berikut.
            </p>
          </div>

          <!-- CONTOH SOAL 1 -->
          <article class="question-card">

            <span class="question-label">CONTOH SOAL 01</span>

            <h3>Jarak dan Perpindahan pada Lintasan Berbelok</h3>

            <p>
              Sinta berjalan kaki ke arah timur sejauh 12 meter,
              kemudian ia berbelok ke arah selatan sejauh 5 meter
              hingga berhenti.
            </p>

            <p>
              Hitunglah jarak dan perpindahan yang ditempuh Sinta!
            </p>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">

                <h4>1. Menghitung Jarak (s)</h4>

                <p>
                  Jarak merupakan jumlah seluruh panjang lintasan
                  yang dilewati Sinta.
                </p>

                <div class="formula-box">
                  s = 12 m + 5 m
                </div>

                <div class="formula-box">
                  s = 17 meter
                </div>

                <h4>2. Menghitung Perpindahan (Δs)</h4>

                <p>
                  Lintasan ke arah timur dan selatan membentuk
                  sudut siku-siku sebesar 90°. Oleh karena itu,
                  perpindahan dapat dihitung menggunakan
                  Teorema Pythagoras.
                </p>

                <div class="formula-box">
                  Δs = √(12² + 5²)
                </div>

                <div class="formula-box">
                  Δs = √(144 + 25)
                </div>

                <div class="formula-box">
                  Δs = √169 = 13 meter
                </div>

                <h4>Kesimpulan</h4>

                <p>
                  Jarak yang ditempuh Sinta adalah
                  <strong>17 meter</strong>, sedangkan
                  perpindahannya adalah
                  <strong>13 meter ke arah tenggara</strong>.
                </p>

              </div>
            </details>
          </article>

          <!-- CONTOH SOAL 2 -->
          <article class="question-card">

            <span class="question-label">CONTOH SOAL 02</span>

            <h3>Kelajuan Rata-Rata dan Kecepatan Rata-Rata</h3>

            <p>
              Doni mengendarai motor dari titik A ke titik B
              sejauh 40 km ke arah timur, lalu berbelok ke selatan
              menuju titik C sejauh 30 km dalam waktu total 2 jam.
            </p>

            <p>Tentukan:</p>

            <ol type="a">
              <li>Jarak dan perpindahan Doni.</li>
              <li>Kelajuan rata-rata dan kecepatan rata-rata Doni.</li>
            </ol>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">

                <h4>a. Menghitung Jarak dan Perpindahan</h4>

                <p><strong>Jarak (s)</strong></p>

                <div class="formula-box">
                  s = 40 km + 30 km
                </div>

                <div class="formula-box">
                  s = 70 km
                </div>

                <p><strong>Perpindahan (Δs)</strong></p>

                <p>
                  Kedua lintasan membentuk sudut siku-siku,
                  sehingga digunakan Teorema Pythagoras.
                </p>

                <div class="formula-box">
                  Δs = √(40² + 30²)
                </div>

                <div class="formula-box">
                  Δs = √(1600 + 900)
                </div>

                <div class="formula-box">
                  Δs = √2500 = 50 km
                </div>

                <h4>b. Menghitung Kelajuan dan Kecepatan Rata-Rata</h4>

                <p><strong>Kelajuan rata-rata</strong></p>

                <div class="formula-box">
                  v̄ = s / t
                </div>

                <div class="formula-box">
                  v̄ = 70 km / 2 jam = 35 km/jam
                </div>

                <p><strong>Kecepatan rata-rata</strong></p>

                <div class="formula-box">
                  v̄ = Δs / Δt
                </div>

                <div class="formula-box">
                  v̄ = 50 km / 2 jam = 25 km/jam
                </div>

                <h4>Kesimpulan</h4>

                <p>
                  Jarak Doni adalah <strong>70 km</strong>,
                  sedangkan perpindahannya adalah
                  <strong>50 km ke arah tenggara</strong>.
                  Kelajuan rata-ratanya adalah
                  <strong>35 km/jam</strong>, sedangkan
                  besar kecepatan rata-ratanya adalah
                  <strong>25 km/jam</strong> ke arah tenggara.
                </p>

              </div>
            </details>
          </article>

        </div>

        <!-- ================================= -->
        <!-- TAB 3: SIMULASI -->
        <!-- ================================= -->

        <div class="module-tab-content" id="simulasi">

          <div class="section-heading-left">
            <p class="eyebrow">INTERACTIVE 3D LABORATORY</p>
            <h2>Distance vs Displacement Laboratory</h2>
            <p>
              Eksplorasi perbedaan jarak dan perpindahan melalui
              simulasi lintasan gerak.
            </p>
          </div>

          <div class="simulation-wrapper">

            <div class="simulation-stage">
            <div class="route-selector">
  <div class="route-selector-header">
    <h3>Pilih Lintasan</h3>
    <p>Tentukan jalur yang akan dilalui kendaraan.</p>
  </div>

  <div class="route-options">
    <button class="route-option" data-route="straight">
      Straight
    </button>

    <button class="route-option active" data-route="lShape">
      L-Shaped
    </button>

    <button class="route-option" data-route="zigzag">
      Zigzag
    </button>

    <button class="route-option" data-route="square">
      Square
    </button>
  </div>
  <div class="custom-route-editor">
  <div class="custom-route-heading">
    <h3>Custom Route Editor</h3>
    <p>Klik bidang koordinat untuk menentukan titik lintasan.</p>
  </div>

  <canvas id="custom-route-canvas" width="600" height="360"></canvas>

  <div class="custom-route-info">
    <span id="custom-route-count">0 titik ditambahkan</span>
    <span>Minimal 2 titik</span>
  </div>

  <div class="custom-route-actions">
    <button id="undo-route-point">Undo</button>
    <button id="clear-route-points">Clear</button>
    <button id="apply-custom-route">Apply Route</button>
  </div>
</div>
<div class="motion-control-panel">

  <div class="motion-control-heading">
    <h3>Motion Parameters</h3>
    <p>Atur kelajuan kendaraan selama simulasi.</p>
  </div>

  <div class="speed-control">
    <div class="speed-control-label">
      <label for="distance-speed-slider">
        Kelajuan Kendaraan
      </label>

      <strong id="distance-speed-display">
        5.0 m/s
      </strong>
    </div>

    <input
      type="range"
      id="distance-speed-slider"
      min="1"
      max="20"
      step="0.5"
      value="5"
    />

    <div class="speed-range-label">
      <span>1 m/s</span>
      <span>20 m/s</span>
    </div>
  </div>

  <div class="velocity-legend">
    <span class="velocity-dot"></span>
    <span>Panah oranye = arah kecepatan kendaraan</span>
  </div>

</div>
</div>


              <div id="distance-displacement-scene">
              </div>


            </div>

            <div class="simulation-controls">
            <button id="distance-play-btn">Play</button>
  <button id="distance-pause-btn">Pause</button>
  <button id="distance-reset-btn">Reset</button>

  <select id="distance-camera-select">
    <option value="perspective">Perspective View</option>
    <option value="top">Top View</option>
  </select>
              </div>
            </div>
        <div class="simulation-info">
            <h3>Tujuan Simulasi</h3>
            <p>
              Memahami bahwa jarak dan perpindahan merupakan
              dua besaran yang berbeda, serta membandingkan
              kelajuan dan kecepatan dalam berbagai lintasan.
            </p>
          </div>
          </div>
        </div>

        <!-- ================================= -->
        <!-- TAB 4: LATIHAN SOAL -->
        <!-- ================================= -->

        <div class="module-tab-content" id="latihan">

          <div class="section-heading-left">
            <p class="eyebrow">TEST YOUR KNOWLEDGE</p>
            <h2>Latihan Soal Modul 2</h2>
            <p>
              Uji pemahamanmu mengenai jarak, perpindahan,
              kelajuan rata-rata, dan kecepatan rata-rata.
              Jawab seluruh pertanyaan sebelum memeriksa hasil.
            </p>
          </div>

          <!-- PROGRESS -->
          <div class="quiz-progress">

            <div class="quiz-progress-info">
              <span>Progres Pengerjaan</span>
              <strong id="quiz-progress-text">
                0 dari 4 soal dijawab
              </strong>
            </div>

            <div class="quiz-progress-track">
              <div
                class="quiz-progress-fill"
                id="quiz-progress-fill"
              ></div>
            </div>

          </div>

          <div id="quiz-container">

            <!-- SOAL 5 -->
            <article
              class="quiz-question-card"
              data-question="0"
            >

              <span class="question-label">SOAL 05</span>

              <h3>Jarak dan Perpindahan</h3>

              <p>
                Seekor lebah terbang lurus dari sarangnya ke arah
                utara sejauh 12 meter, kemudian berbelok ke arah
                barat sejauh 9 meter hingga hinggap di atas
                kelopak bunga.
              </p>

              <p>
                Besar jarak total dan perpindahan lebah tersebut
                berturut-turut adalah ...
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="0" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  21 meter dan 15 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  21 meter dan 3 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  15 meter dan 21 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  3 meter dan 15 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  21 meter dan 21 meter
                </button>

              </div>

              <div class="quiz-feedback" id="quiz-feedback-0"></div>

            </article>

            <!-- SOAL 6 -->
            <article
              class="quiz-question-card"
              data-question="1"
            >

              <span class="question-label">SOAL 06</span>

              <h3>Jarak dan Perpindahan pada Beberapa Arah</h3>

              <p>
                Bagas berjalan kaki dari pintu gerbang sekolah
                ke arah timur sejauh 20 meter, lalu berbelok
                ke arah selatan sejauh 12 meter, dan berbelok
                lagi ke arah barat sejauh 4 meter hingga berhenti
                di depan kantin.
              </p>

              <p>
                Besar jarak total dan perpindahan Bagas dari
                pintu gerbang sekolah berturut-turut adalah ...
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="1" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  36 meter dan 28 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  36 meter dan 20 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  20 meter dan 36 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  28 meter dan 20 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  36 meter dan 16 meter
                </button>

              </div>

              <div class="quiz-feedback" id="quiz-feedback-1"></div>

            </article>

            <!-- SOAL 7 -->
            <article
              class="quiz-question-card"
              data-question="2"
            >

              <span class="question-label">SOAL 07</span>

              <h3>Kelajuan dan Kecepatan Rata-Rata</h3>

              <p>
                Dalam kegiatan olahraga pagi, Siska berlari lurus
                dari titik A ke titik B ke arah timur sejauh
                180 meter dalam waktu 25 detik, lalu langsung
                berbalik arah menuju titik C ke arah barat
                sejauh 60 meter dalam waktu 15 detik.
              </p>

              <p>
                Besar kelajuan rata-rata dan kecepatan rata-rata
                Siska selama berlari adalah ...
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="2" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  3 m/s dan 6 m/s
                </button>

                <button class="quiz-option" data-question="2" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  6 m/s dan 6 m/s
                </button>

                <button class="quiz-option" data-question="2" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  6 m/s dan 3 m/s
                </button>

                <button class="quiz-option" data-question="2" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  4 m/s dan 3 m/s
                </button>

                <button class="quiz-option" data-question="2" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  3 m/s dan 3 m/s
                </button>

              </div>

              <div class="quiz-feedback" id="quiz-feedback-2"></div>

            </article>

            <!-- SOAL 8 -->
            <article
              class="quiz-question-card"
              data-question="3"
            >

              <span class="question-label">SOAL 08</span>

              <h3>Gerak Melingkar dan Kecepatan Rata-Rata</h3>

              <p>
                Seorang pesepeda berlatih mengelilingi lintasan
                taman berbentuk lingkaran yang memiliki keliling
                300 meter. Jika pesepeda tersebut berhasil
                menempuh tepat 2 putaran penuh dan berhenti
                kembali di garis start dalam waktu 2 menit,
                besar kelajuan rata-rata dan kecepatan rata-rata
                pesepeda tersebut berturut-turut adalah ...
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="3" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  5 m/s dan 0 m/s
                </button>

                <button class="quiz-option" data-question="3" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  5 m/s dan 5 m/s
                </button>

                <button class="quiz-option" data-question="3" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  2,5 m/s dan 0 m/s
                </button>

                <button class="quiz-option" data-question="3" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  0 m/s dan 5 m/s
                </button>

                <button class="quiz-option" data-question="3" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  10 m/s dan 0 m/s
                </button>

              </div>

              <div class="quiz-feedback" id="quiz-feedback-3"></div>

            </article>

          </div>

          <!-- SUBMIT -->
          <div class="quiz-submit-area">

            <p id="quiz-submit-info">
              Jawab seluruh soal untuk membuka hasil pengerjaan.
            </p>

            <button
              id="quiz-submit-btn"
              class="quiz-submit-btn"
              disabled
            >
              Periksa Jawaban
            </button>

          </div>

          <!-- RESULT -->
          <div class="quiz-result" id="quiz-result">

            <div class="quiz-score-card">
              <span class="eyebrow">QUIZ COMPLETED</span>

              <h3>Hasil Latihan Soal</h3>

              <div class="quiz-score" id="quiz-score">
                0/4
              </div>

              <p id="quiz-score-message"></p>
            </div>

            <button
              id="quiz-retry-btn"
              class="quiz-submit-btn"
            >
              Kerjakan Ulang
            </button>

          </div>

        </div>

      </section>
    </main>
  `;
}


// =====================================
// INITIALIZE MODULE 2
// =====================================

export function initModule2() {
// =====================================
// SPEED CONTROL
// =====================================

const speedSlider = document.getElementById(
  'distance-speed-slider'
);

const speedDisplay = document.getElementById(
  'distance-speed-display'
);

speedSlider?.addEventListener('input', () => {
  const selectedSpeed = Number(speedSlider.value);

  setDistanceSpeed(selectedSpeed);

  if (speedDisplay) {
    speedDisplay.textContent =
      `${selectedSpeed.toFixed(1)} m/s`;
  }
});
// Event listener pilihan lintasan
const routeButtons = document.querySelectorAll('.route-option');

routeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectedRoute = button.dataset.route;

    // Mengganti lintasan
    setDistanceRoute(selectedRoute);

    // Memperbarui tombol aktif
    routeButtons.forEach(item => {
      item.classList.toggle('active', item === button);
    });
  });
});

  // =====================================
  // TAB NAVIGATION
  // =====================================

  const tabs = document.querySelectorAll('.module-tab');
  const contents = document.querySelectorAll('.module-tab-content');

const simulationButton = document.querySelector(
  '#go-to-simulation-btn'
);

if (simulationButton) {
  simulationButton.addEventListener('click', () => {
    const simulationTab = document.querySelector(
      '.module-tab[data-tab="simulasi"]'
    );

    if (simulationTab) {
      simulationTab.click();

      document.querySelector('.module-workspace')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
}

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

  // Inisialisasi Three.js setelah tab simulasi terlihat
  if (tabName === 'simulasi') {
    requestAnimationFrame(() => {
      const simulationContainer = document.getElementById(
        'distance-displacement-scene'
      );

      initDistanceDisplacement(simulationContainer);
    });
  }
}
// =====================================
// SIMULATION BUTTONS
// =====================================

document.getElementById('distance-play-btn')
  ?.addEventListener('click', () => {
    playDistanceSimulation();
  });

document.getElementById('distance-pause-btn')
  ?.addEventListener('click', () => {
    pauseDistanceSimulation();
  });

document.getElementById('distance-reset-btn')
  ?.addEventListener('click', () => {
    resetDistanceSimulation();
  });

// =====================================
// CAMERA SELECTOR
// =====================================

document.getElementById('distance-camera-select')
  ?.addEventListener('change', event => {
    setDistanceCameraMode(event.target.value);
  });

// Tampilkan Materi saat halaman pertama dibuka
openTab('materi');

// Event tombol tab
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    openTab(tab.dataset.tab);
  });
});
 
 


  // =====================================
  // QUIZ SYSTEM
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

  const correctAnswers = ['A', 'B', 'C', 'A'];

  const explanations = [

    // PEMBAHASAN SOAL 5
    `
      <strong>Jawaban: A (21 meter dan 15 meter).</strong>

      <br><br>

      <strong>1. Jarak Total</strong>
      <br>
      Jarak merupakan jumlah seluruh lintasan yang ditempuh.

      <br><br>

      s = 12 m + 9 m
      <br>
      s = 21 meter

      <br><br>

      <strong>2. Perpindahan</strong>
      <br>
      Arah utara dan barat membentuk sudut siku-siku.

      <br><br>

      Δs = √(12² + 9²)
      <br>
      Δs = √(144 + 81)
      <br>
      Δs = √225
      <br>
      Δs = 15 meter

      <br><br>

      Jadi, jarak totalnya adalah 21 meter dan
      perpindahannya adalah 15 meter ke arah barat laut.
    `,

    // PEMBAHASAN SOAL 6
    `
      <strong>Jawaban: B (36 meter dan 20 meter).</strong>

      <br><br>

      <strong>1. Jarak Total</strong>

      <br>

      s = 20 m + 12 m + 4 m
      <br>
      s = 36 meter

      <br><br>

      <strong>2. Perpindahan</strong>

      <br>

      Selisih arah mendatar (timur–barat):

      <br>

      20 m − 4 m = 16 m ke timur

      <br><br>

      Arah tegak:

      <br>

      12 m ke selatan

      <br><br>

      Gunakan Teorema Pythagoras:

      <br>

      Δs = √(16² + 12²)
      <br>
      Δs = √(256 + 144)
      <br>
      Δs = √400
      <br>
      Δs = 20 meter

      <br><br>

      Jadi, jarak total Bagas adalah 36 meter dan
      perpindahannya adalah 20 meter ke arah tenggara.
    `,

    // PEMBAHASAN SOAL 7
    `
      <strong>Jawaban: C (6 m/s dan 3 m/s).</strong>

      <br><br>

      <strong>1. Waktu Total</strong>

      <br>

      t = 25 s + 15 s
      <br>
      t = 40 detik

      <br><br>

      <strong>2. Kelajuan Rata-Rata</strong>

      <br>

      Jarak total:

      <br>

      s = 180 m + 60 m
      <br>
      s = 240 meter

      <br><br>

      Kelajuan rata-rata:

      <br>

      v̄ = s / t
      <br>
      v̄ = 240 / 40
      <br>
      v̄ = 6 m/s

      <br><br>

      <strong>3. Kecepatan Rata-Rata</strong>

      <br>

      Perpindahan:

      <br>

      Δs = 180 m − 60 m
      <br>
      Δs = 120 meter ke timur

      <br><br>

      Kecepatan rata-rata:

      <br>

      v̄ = Δs / Δt
      <br>
      v̄ = 120 / 40
      <br>
      v̄ = 3 m/s ke timur

      <br><br>

      Jadi, kelajuan rata-ratanya adalah 6 m/s,
      sedangkan besar kecepatan rata-ratanya adalah
      3 m/s ke arah timur.
    `,

    // PEMBAHASAN SOAL 8
    `
      <strong>Jawaban: A (5 m/s dan 0 m/s).</strong>

      <br><br>

      <strong>1. Waktu Total</strong>

      <br>

      t = 2 menit
      <br>
      t = 2 × 60
      <br>
      t = 120 detik

      <br><br>

      <strong>2. Kelajuan Rata-Rata</strong>

      <br>

      Total jarak untuk 2 putaran penuh:

      <br>

      s = 2 × 300 m
      <br>
      s = 600 meter

      <br><br>

      Kelajuan rata-rata:

      <br>

      v̄ = 600 / 120
      <br>
      v̄ = 5 m/s

      <br><br>

      <strong>3. Kecepatan Rata-Rata</strong>

      <br>

      Karena pesepeda menyelesaikan 2 putaran penuh
      dan kembali ke garis start, perpindahannya adalah nol.

      <br><br>

      Δs = 0 meter

      <br>

      v̄ = 0 / 120
      <br>
      v̄ = 0 m/s

      <br><br>

      Jadi, kelajuan rata-ratanya adalah 5 m/s,
      sedangkan kecepatan rata-ratanya adalah 0 m/s.
    `
  ];


  let userAnswers = {};
  let quizSubmitted = false;


  // =====================================
  // UPDATE PROGRESS
  // =====================================

  function updateQuizProgress() {

    const answeredCount = Object.keys(userAnswers).length;

    const percentage =
      (answeredCount / correctAnswers.length) * 100;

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


  // =====================================
  // SELECT ANSWER
  // =====================================

  quizContainer?.addEventListener('click', (event) => {

    const option = event.target.closest('.quiz-option');

    if (!option || quizSubmitted) return;

    const questionIndex = Number(option.dataset.question);
    const selectedAnswer = option.dataset.answer;

    userAnswers[questionIndex] = selectedAnswer;

    const questionCard =
      option.closest('.quiz-question-card');

    questionCard.querySelectorAll('.quiz-option').forEach(button => {
      button.classList.remove('selected');
    });

    option.classList.add('selected');

    updateQuizProgress();

  });


  // =====================================
  // SUBMIT ANSWERS
  // =====================================

  submitQuizBtn?.addEventListener('click', () => {

    if (Object.keys(userAnswers).length !== correctAnswers.length) {
      return;
    }

    if (quizSubmitted) return;

    quizSubmitted = true;

    let score = 0;

    correctAnswers.forEach((correctAnswer, index) => {

      const questionCard = document.querySelector(
        `.quiz-question-card[data-question="${index}"]`
      );

      if (!questionCard) return;

      const selectedAnswer = userAnswers[index];

      const isCorrect =
        selectedAnswer === correctAnswer;

      if (isCorrect) score++;

      const options =
        questionCard.querySelectorAll('.quiz-option');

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

      const feedback = document.querySelector(
        `#quiz-feedback-${index}`
      );

      if (feedback) {

        feedback.innerHTML = `
          <div class="quiz-result-status ${isCorrect ? 'correct' : 'incorrect'}">
            ${isCorrect ? 'Jawaban Benar' : 'Jawaban Kurang Tepat'}
          </div>

          <p>
            Jawabanmu: <strong>${selectedAnswer}</strong>
            ${
              !isCorrect
                ? `| Jawaban benar: <strong>${correctAnswer}</strong>`
                : ''
            }
          </p>

          <div class="quiz-explanation">
            ${explanations[index]}
          </div>
        `;

        feedback.style.display = 'block';

      }

    });


    // =====================================
    // DISPLAY FINAL SCORE
    // =====================================

    if (quizScore) {
      quizScore.textContent =
        `${score}/${correctAnswers.length}`;
    }

    const percentage =
      (score / correctAnswers.length) * 100;

    if (quizScoreMessage) {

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

    }

    quizResult?.classList.add('visible');

    submitQuizBtn.disabled = true;
    submitQuizBtn.textContent = 'Jawaban Sudah Diperiksa';

    quizResult?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

  });


  // =====================================
  // RETRY QUIZ
  // =====================================

  retryQuizBtn?.addEventListener('click', () => {

    userAnswers = {};
    quizSubmitted = false;

    document.querySelectorAll('.quiz-option').forEach(option => {

      option.disabled = false;

      option.classList.remove(
        'selected',
        'correct',
        'incorrect'
      );

    });

    document.querySelectorAll('.quiz-feedback').forEach(feedback => {

      feedback.innerHTML = '';
      feedback.style.display = 'none';

    });

    quizResult?.classList.remove('visible');

    if (submitQuizBtn) {
      submitQuizBtn.textContent = 'Periksa Jawaban';
    }

    updateQuizProgress();

    document.querySelector('#latihan')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

  });


  // INITIALIZE
  updateQuizProgress();
// =====================================
// CUSTOM ROUTE EDITOR
// =====================================

const routeCanvas = document.getElementById('custom-route-canvas');
const routeCtx = routeCanvas?.getContext('2d');

const undoButton = document.getElementById('undo-route-point');
const clearButton = document.getElementById('clear-route-points');
const applyButton = document.getElementById('apply-custom-route');

const routeCount = document.getElementById('custom-route-count');

let customPoints = [];


function drawCustomRoute() {
  if (!routeCtx) return;

  const width = routeCanvas.width;
  const height = routeCanvas.height;

  // Satu meter = 20 piksel
  const pixelsPerMeter = 20;

  routeCtx.clearRect(0, 0, width, height);

  // Background
  routeCtx.fillStyle = '#eaf1f7';
  routeCtx.fillRect(0, 0, width, height);

  // Grid: setiap 20 piksel = 1 meter
  routeCtx.strokeStyle = '#cbd5e1';
  routeCtx.lineWidth = 1;

  for (let x = 0; x <= width; x += pixelsPerMeter) {
    routeCtx.beginPath();
    routeCtx.moveTo(x, 0);
    routeCtx.lineTo(x, height);
    routeCtx.stroke();
  }

  for (let y = 0; y <= height; y += pixelsPerMeter) {
    routeCtx.beginPath();
    routeCtx.moveTo(0, y);
    routeCtx.lineTo(width, y);
    routeCtx.stroke();
  }

  // Sumbu koordinat di tengah canvas
  routeCtx.strokeStyle = '#64748b';
  routeCtx.lineWidth = 2;

  routeCtx.beginPath();
  routeCtx.moveTo(width / 2, 0);
  routeCtx.lineTo(width / 2, height);
  routeCtx.stroke();

  routeCtx.beginPath();
  routeCtx.moveTo(0, height / 2);
  routeCtx.lineTo(width, height / 2);
  routeCtx.stroke();

  // Konversi koordinat meter ke piksel
  const toCanvasX = x =>
    width / 2 + x * pixelsPerMeter;

  const toCanvasY = z =>
    height / 2 - z * pixelsPerMeter;

  // Garis lintasan
  if (customPoints.length > 1) {
    routeCtx.beginPath();

    customPoints.forEach((point, index) => {
      const x = toCanvasX(point.x);
      const y = toCanvasY(point.z);

      if (index === 0) {
        routeCtx.moveTo(x, y);
      } else {
        routeCtx.lineTo(x, y);
      }
    });

    routeCtx.strokeStyle = '#2563eb';
    routeCtx.lineWidth = 4;
    routeCtx.stroke();
  }

  // Titik-titik
  customPoints.forEach((point, index) => {
    const x = toCanvasX(point.x);
    const y = toCanvasY(point.z);

    routeCtx.beginPath();
    routeCtx.arc(x, y, 7, 0, Math.PI * 2);

    routeCtx.fillStyle =
      index === 0 ? '#16a34a' :
      index === customPoints.length - 1 ? '#dc2626' :
      '#2563eb';

    routeCtx.fill();

    routeCtx.fillStyle = '#0f172a';
    routeCtx.font = '12px Arial';
    routeCtx.fillText(`P${index + 1}`, x + 10, y - 10);
  });

  if (routeCount) {
    routeCount.textContent =
      `${customPoints.length} titik ditambahkan`;
  }
}


// Klik bidang koordinat untuk menambah titik

routeCanvas?.addEventListener('click', event => {
  const rect = routeCanvas.getBoundingClientRect();

  const pixelsPerMeter = 20;

  // Posisi klik dalam koordinat asli canvas
  const canvasX =
    (event.clientX - rect.left) *
    (routeCanvas.width / rect.width);

  const canvasY =
    (event.clientY - rect.top) *
    (routeCanvas.height / rect.height);

  // Konversi piksel menjadi meter
  const worldX =
    (canvasX - routeCanvas.width / 2) / pixelsPerMeter;

  const worldZ =
    (routeCanvas.height / 2 - canvasY) / pixelsPerMeter;

  // Bulatkan ke kotak grid terdekat
  const snappedX = Math.round(worldX);
  const snappedZ = Math.round(worldZ);

  customPoints.push({
    x: snappedX,
    z: snappedZ
  });

  drawCustomRoute();
});


// Undo titik terakhir
undoButton?.addEventListener('click', () => {
  customPoints.pop();
  drawCustomRoute();
});

// Hapus semua titik
clearButton?.addEventListener('click', () => {
  customPoints = [];
  drawCustomRoute();
});

// Terapkan lintasan
applyButton?.addEventListener('click', () => {
  if (customPoints.length < 2) {
    alert('Tambahkan minimal 2 titik lintasan!');
    return;
  }

  const success = setCustomDistanceRoute(customPoints);

  if (success) {
    alert('Custom route berhasil diterapkan!');
  }
});

drawCustomRoute();

}
