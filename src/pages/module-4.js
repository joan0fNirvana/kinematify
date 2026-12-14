import { initGLBBDrivingSimulation } from '../simulations/glbb-driving.js';

export function renderModule4() {
  return `
    <header class="navbar">
      <a href="/" class="logo">Kinemati<span>fy.</span></a>
      <a href="/" class="nav-button">← Back to Home</a>
    </header>

    <main class="module-page">

      <!-- MODULE HERO -->
      <section class="module-hero">
        <p class="eyebrow">KINEMATICS / MODULE 04</p>
        <h1>Gerak Lurus <span>Berubah Beraturan (GLBB)</span></h1>
        <p>
          Pelajari percepatan konstan, persamaan GLBB,
          grafik gerak, hasil ketikan ticker timer,
          serta analisis luas daerah di bawah grafik kecepatan.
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
            03. Simulasi
          </button>

          <button class="module-tab" data-tab="latihan">
            04. Latihan Soal
          </button>
        </div>


        <!-- ================================= -->
        <!-- TAB 1: MATERI -->
        <!-- ================================= -->

        <div class="module-tab-content active" id="materi">

          <!-- A. PENGERTIAN GLBB -->
          <article class="lesson-card">
            <span class="lesson-number">A</span>

            <h2>Pengertian dan Jenis GLBB</h2>

            <p>
              Gerak Lurus Berubah Beraturan (GLBB) adalah gerak
              suatu benda pada lintasan lurus yang mengalami
              perubahan kecepatan secara teratur setiap detiknya.
              Pada GLBB, benda memiliki percepatan yang tetap
              (konstan) dan tidak sama dengan nol.
            </p>

            <div class="definition-item">
              <h3>Percepatan (a)</h3>

              <p>
                Percepatan merupakan perubahan kecepatan
                setiap satuan waktu. Percepatan menunjukkan
                seberapa cepat kecepatan suatu benda berubah.
              </p>

              <div class="formula-box">
                a = (vt - v0) / t
              </div>

              <p><strong>Keterangan:</strong></p>
              <ul>
                <li>a = percepatan (m/s²)</li>
                <li>vt = kecepatan akhir (m/s)</li>
                <li>v0 = kecepatan awal (m/s)</li>
                <li>t = waktu (s)</li>
              </ul>
            </div>

            <div class="definition-item">
              <h3>1. GLBB Dipercepat</h3>

              <p>
                GLBB dipercepat terjadi ketika kecepatan benda
                bertambah secara teratur setiap detiknya.
                Percepatan bernilai positif jika arah gerak
                benda dipilih sebagai arah positif.
              </p>

              <ul>
                <li>Kecepatan semakin bertambah.</li>
                <li>Percepatan bernilai positif.</li>
                <li>Jarak yang ditempuh setiap detik semakin besar.</li>
              </ul>

              <p>
                <strong>Contoh:</strong> Motor yang mulai bergerak
                dari keadaan diam kemudian digas, atau pesawat
                yang mempercepat gerakannya di landasan pacu.
              </p>

              <div class="simulation-callout">
                <div>
                  <span class="eyebrow">ACCELERATED MOTION</span>
                  <h3>Kecepatan semakin bertambah</h3>
                  <p>
                    Semakin lama benda bergerak, semakin besar
                    kecepatannya apabila percepatannya tetap.
                  </p>
                </div>
              </div>
            </div>

            <div class="definition-item">
              <h3>2. GLBB Diperlambat</h3>

              <p>
                GLBB diperlambat terjadi ketika kecepatan benda
                berkurang secara teratur setiap detiknya.
                Jika benda bergerak ke arah positif dan
                mengalami perlambatan, percepatannya bernilai negatif.
              </p>

              <ul>
                <li>Kecepatan semakin berkurang.</li>
                <li>Percepatan bernilai negatif.</li>
                <li>Benda dapat berhenti ketika kecepatannya mencapai nol.</li>
              </ul>

              <p>
                <strong>Contoh:</strong> Mobil yang mengerem
                ketika mendekati lampu merah.
              </p>

              <div class="simulation-callout">
                <div>
                  <span class="eyebrow">DECELERATED MOTION</span>
                  <h3>Kecepatan semakin berkurang</h3>
                  <p>
                    Jika perlambatan tetap diberikan, kecepatan
                    benda akan berkurang secara teratur hingga
                    akhirnya berhenti.
                  </p>
                </div>
              </div>
            </div>

            <div class="definition-item">
              <h3>Rumus Utama GLBB</h3>

              <p>1. Rumus Kecepatan Akhir</p>
              <div class="formula-box">
                vt = v0 + a × t
              </div>

              <p>2. Rumus Jarak Tempuh</p>
              <div class="formula-box">
                s = v0 × t + ½ × a × t²
              </div>

              <p>3. Rumus Tanpa Waktu</p>
              <div class="formula-box">
                vt² = v0² + 2 × a × s
              </div>

              <p><strong>Keterangan:</strong></p>
              <ul>
                <li>v0 = kecepatan awal (m/s)</li>
                <li>vt = kecepatan akhir (m/s)</li>
                <li>a = percepatan (m/s²)</li>
                <li>t = waktu (s)</li>
                <li>s = jarak tempuh (m)</li>
              </ul>

              <p>
                <strong>Catatan tanda:</strong> Gunakan tanda
                positif atau negatif sesuai arah percepatan
                terhadap arah gerak yang dipilih sebagai positif.
                Pada gerak diperlambat dalam arah positif,
                percepatan bernilai negatif.
              </p>
            </div>
          </article>


          <!-- B. GRAFIK DAN TICKER TIMER -->
          <article class="lesson-card">
            <span class="lesson-number">B</span>

            <h2>Grafik dan Hasil Ketikan Ticker Timer pada GLBB</h2>

            <p>
              Karakteristik GLBB dapat diamati melalui grafik
              hubungan kecepatan, jarak, dan percepatan terhadap
              waktu serta pola titik pada pita ticker timer.
            </p>

            <div class="definition-item">
              <h3>1. Grafik Kecepatan terhadap Waktu (v-t)</h3>

              <p>
                Grafik v-t pada GLBB berbentuk garis lurus miring.
                Garis miring ke atas menunjukkan GLBB dipercepat,
                sedangkan garis miring ke bawah menunjukkan
                GLBB diperlambat.
              </p>

              <p>
                Luas daerah di bawah grafik v-t menunjukkan
                perpindahan benda. Jika kecepatan selalu positif,
                luas tersebut juga menyatakan jarak tempuh.
              </p>

              <div class="lesson-illustration">
                <div class="illustration-placeholder">
                  <svg viewBox="0 0 500 300" width="100%"
                    role="img" aria-label="Grafik kecepatan terhadap waktu GLBB">

                    <g stroke="currentColor" stroke-width="2.5" fill="none">
                      <path d="M80 240 V35"/>
                      <path d="M80 240 H445"/>
                    </g>

                    <g fill="currentColor" font-size="15">
                      <text x="90" y="30">v (m/s)</text>
                      <text x="450" y="245">t (s)</text>
                      <text x="63" y="258">O</text>
                    </g>

                    <path d="M80 220 L390 65"
                      stroke="#54c5e8" stroke-width="4" fill="none"/>

                    <path d="M80 65 L390 220"
                      stroke="#f97316" stroke-width="4" fill="none"/>

                    <g fill="#54c5e8" font-size="13">
                      <text x="300" y="48">Dipercepat</text>
                    </g>

                    <g fill="#f97316" font-size="13">
                      <text x="290" y="245">Diperlambat</text>
                    </g>
                  </svg>
                </div>

                <p class="image-caption">
                  Gambar 4.1. Bentuk grafik kecepatan terhadap waktu
                  pada GLBB dipercepat dan diperlambat.
                </p>
              </div>
            </div>

            <div class="definition-item">
              <h3>2. Grafik Jarak terhadap Waktu (s-t)</h3>

              <p>
                Grafik s-t pada GLBB berbentuk kurva parabola.
                Pada GLBB dipercepat, kurva semakin curam
                karena jarak bertambah semakin cepat.
                Pada GLBB diperlambat, kemiringan kurva
                semakin berkurang.
              </p>

              <div class="lesson-illustration">
                <div class="illustration-placeholder">
                  <svg viewBox="0 0 500 300" width="100%"
                    role="img" aria-label="Grafik jarak terhadap waktu GLBB">

                    <g stroke="currentColor" stroke-width="2.5" fill="none">
                      <path d="M80 240 V35"/>
                      <path d="M80 240 H445"/>
                    </g>

                    <g fill="currentColor" font-size="15">
                      <text x="90" y="30">s (m)</text>
                      <text x="450" y="245">t (s)</text>
                      <text x="63" y="258">O</text>
                    </g>

                    <path d="M80 240 Q180 225 390 45"
                      stroke="#54c5e8" stroke-width="4" fill="none"/>

                    <path d="M80 60 Q180 225 390 240"
                      stroke="#f97316" stroke-width="4" fill="none"/>
                  </svg>
                </div>

                <p class="image-caption">
                  Gambar 4.2. Bentuk kurva jarak terhadap waktu
                  pada gerak dipercepat dan diperlambat.
                </p>
              </div>
            </div>

            <div class="definition-item">
              <h3>3. Grafik Percepatan terhadap Waktu (a-t)</h3>

              <p>
                Grafik a-t pada GLBB berbentuk garis horizontal
                karena percepatan selalu konstan.
                Garis berada di atas sumbu waktu untuk
                percepatan positif dan di bawah sumbu waktu
                untuk percepatan negatif.
              </p>

              <div class="lesson-illustration">
                <div class="illustration-placeholder">
                  <svg viewBox="0 0 500 300" width="100%"
                    role="img" aria-label="Grafik percepatan terhadap waktu GLBB">

                    <g stroke="currentColor" stroke-width="2.5" fill="none">
                      <path d="M80 240 V35"/>
                      <path d="M80 150 H445"/>
                    </g>

                    <g fill="currentColor" font-size="15">
                      <text x="90" y="30">a (m/s²)</text>
                      <text x="450" y="155">t (s)</text>
                    </g>

                    <path d="M80 75 H410"
                      stroke="#54c5e8" stroke-width="4" fill="none"/>

                    <path d="M80 225 H410"
                      stroke="#f97316" stroke-width="4" fill="none"/>

                    <g fill="#54c5e8" font-size="13">
                      <text x="290" y="62">a positif</text>
                    </g>

                    <g fill="#f97316" font-size="13">
                      <text x="290" y="215">a negatif</text>
                    </g>
                  </svg>
                </div>

                <p class="image-caption">
                  Gambar 4.3. Grafik percepatan terhadap waktu
                  dengan nilai percepatan konstan.
                </p>
              </div>
            </div>

            <div class="definition-item">
              <h3>4. Ticker Timer pada GLBB</h3>

              <p>
                Ticker timer mencatat posisi benda pada
                selang waktu yang sama. Perbedaan jarak
                antartitik menunjukkan perubahan kecepatan benda.
              </p>

              <p>
                Pada GLBB dipercepat, jarak antartitik
                semakin merenggang. Sebaliknya, pada GLBB
                diperlambat, jarak antartitik semakin merapat.
              </p>

              <div class="lesson-illustration">
                <div class="illustration-placeholder">
                  <svg viewBox="0 0 700 280" width="100%"
                    role="img" aria-label="Pola ticker timer GLBB">

                    <text x="55" y="40" fill="#54c5e8" font-size="17">
                      GLBB Dipercepat
                    </text>

                    <g fill="#54c5e8">
                      <circle cx="75" cy="85" r="6"/>
                      <circle cx="115" cy="85" r="6"/>
                      <circle cx="175" cy="85" r="6"/>
                      <circle cx="255" cy="85" r="6"/>
                      <circle cx="355" cy="85" r="6"/>
                      <circle cx="475" cy="85" r="6"/>
                    </g>

                    <path d="M55 110 H510"
                      stroke="currentColor" stroke-dasharray="4 5" opacity="0.35"/>

                    <text x="55" y="160" fill="#f97316" font-size="17">
                      GLBB Diperlambat
                    </text>

                    <g fill="#f97316">
                      <circle cx="75" cy="205" r="6"/>
                      <circle cx="195" cy="205" r="6"/>
                      <circle cx="295" cy="205" r="6"/>
                      <circle cx="375" cy="205" r="6"/>
                      <circle cx="435" cy="205" r="6"/>
                      <circle cx="475" cy="205" r="6"/>
                    </g>

                    <path d="M55 230 H510"
                      stroke="currentColor" stroke-dasharray="4 5" opacity="0.35"/>
                  </svg>
                </div>

                <p class="image-caption">
                  Gambar 4.4. Perbandingan pola titik ticker timer
                  pada GLBB dipercepat dan diperlambat.
                </p>
              </div>
            </div>

            <div class="simulation-callout">
              <div>
                <span class="eyebrow">REMEMBER THIS</span>
                <h3>Perhatikan perubahan jarak antartitik</h3>
                <p>
                  Titik yang semakin renggang menunjukkan
                  kecepatan bertambah, sedangkan titik yang
                  semakin rapat menunjukkan kecepatan berkurang.
                </p>
              </div>
            </div>
          </article>

          <div class="simulation-cta">
            <div class="simulation-cta-content">
              <p class="eyebrow">INTERACTIVE EXPERIENCE</p>
              <h3>Rasakan Percepatan dan Pengereman</h3>
              <p>
                Kendalikan kendaraan dalam simulasi 3D,
                amati perubahan kecepatan, dan pelajari
                karakteristik GLBB secara langsung.
              </p>
            </div>

            <button
              class="simulation-cta-button"
              id="go-to-glbb-driving"
              type="button"
            >
              Coba Driving Simulator →
            </button>
          </div>

        </div>


        <!-- ================================= -->
        <!-- TAB 2: CONTOH SOAL -->
        <!-- ================================= -->

        <div class="module-tab-content" id="soal">

          <div class="section-heading-left">
            <p class="eyebrow">EXAMPLE PROBLEMS</p>
            <h2>Contoh Soal dan Pembahasan</h2>
            <p>
              Pelajari penerapan persamaan GLBB melalui
              kasus percepatan, pengereman, dan analisis
              luas grafik kecepatan terhadap waktu.
            </p>
          </div>

          <!-- CONTOH SOAL 1 -->
          <article class="question-card">
            <span class="question-label">CONTOH SOAL 01</span>

            <h3>GLBB Dipercepat dari Keadaan Diam</h3>

            <p>
              Sebuah motor mula-mula diam, lalu digas dengan
              percepatan tetap sebesar 4 m/s². Tentukan
              kecepatan akhir dan jarak yang ditempuh motor
              tersebut setelah bergerak selama 5 detik!
            </p>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">
                <h4>Diketahui</h4>

                <div class="formula-box">v0 = 0 m/s</div>
                <div class="formula-box">a = 4 m/s²</div>
                <div class="formula-box">t = 5 s</div>

                <h4>1. Menghitung Kecepatan Akhir</h4>

                <div class="formula-box">
                  vt = v0 + a × t
                </div>

                <div class="formula-box">
                  vt = 0 + (4 × 5)
                </div>

                <div class="formula-box">
                  vt = 20 m/s
                </div>

                <h4>2. Menghitung Jarak Tempuh</h4>

                <div class="formula-box">
                  s = v0 × t + ½ × a × t²
                </div>

                <div class="formula-box">
                  s = (0 × 5) + ½ × 4 × 5²
                </div>

                <div class="formula-box">
                  s = 2 × 25
                </div>

                <div class="formula-box">
                  s = 50 meter
                </div>

                <h4>Kesimpulan</h4>
                <p>
                  Kecepatan akhir motor adalah
                  <strong>20 m/s</strong>, sedangkan jarak
                  yang ditempuh adalah <strong>50 meter</strong>.
                </p>
              </div>
            </details>
          </article>


          <!-- CONTOH SOAL 2 -->
          <article class="question-card">
            <span class="question-label">CONTOH SOAL 02</span>

            <h3>GLBB Diperlambat / Kasus Pengereman</h3>

            <p>
              Sebuah mobil melaju dengan kecepatan 20 m/s.
              Pengemudi mengerem sehingga kecepatannya
              berkurang menjadi 10 m/s setelah menempuh
              jarak 75 meter. Berapa sisa jarak yang masih
              ditempuh mobil hingga benar-benar berhenti?
            </p>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">
                <h4>Diketahui Tahap 1</h4>

                <div class="formula-box">v0 = 20 m/s</div>
                <div class="formula-box">vt = 10 m/s</div>
                <div class="formula-box">s = 75 m</div>

                <h4>1. Mencari Perlambatan</h4>

                <div class="formula-box">
                  vt² = v0² + 2 × a × s
                </div>

                <div class="formula-box">
                  10² = 20² + 2 × a × 75
                </div>

                <div class="formula-box">
                  100 = 400 + 150a
                </div>

                <div class="formula-box">
                  -300 = 150a
                </div>

                <div class="formula-box">
                  a = -2 m/s²
                </div>

                <h4>2. Menghitung Sisa Jarak hingga Berhenti</h4>

                <p>
                  Sekarang kecepatan awal tahap kedua adalah
                  10 m/s dan kecepatan akhirnya 0 m/s.
                </p>

                <div class="formula-box">
                  vt² = v0² + 2 × a × s
                </div>

                <div class="formula-box">
                  0² = 10² + 2(-2) × s
                </div>

                <div class="formula-box">
                  0 = 100 - 4s
                </div>

                <div class="formula-box">
                  4s = 100
                </div>

                <div class="formula-box">
                  s = 25 meter
                </div>

                <h4>Kesimpulan</h4>
                <p>
                  Perlambatan mobil adalah
                  <strong>2 m/s²</strong>, sehingga sisa
                  jarak hingga berhenti adalah
                  <strong>25 meter</strong>.
                </p>
              </div>
            </details>
          </article>


          <!-- CONTOH SOAL 3 -->
          <article class="question-card">
            <span class="question-label">CONTOH SOAL 03</span>

            <h3>Menghitung Jarak dari Grafik v-t</h3>

            <p>
              Sebuah mobil memiliki grafik kecepatan terhadap
              waktu dengan tiga bagian gerak:
            </p>

            <ul>
              <li>Detik 0–4: kecepatan bertambah dari 0 menjadi 6 m/s.</li>
              <li>Detik 4–10: kecepatan tetap 6 m/s.</li>
              <li>Detik 10–12: kecepatan bertambah dari 6 menjadi 10 m/s.</li>
            </ul>

            <p>
              Hitunglah total jarak yang ditempuh mobil
              dari detik ke-0 sampai detik ke-12!
            </p>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">
                <h4>Prinsip Penyelesaian</h4>

                <p>
                  Jarak tempuh pada grafik v-t sama dengan
                  jumlah luas daerah di bawah grafik.
                </p>

                <h4>1. Luas I — Segitiga (0–4 detik)</h4>

                <div class="formula-box">
                  L1 = ½ × alas × tinggi
                </div>

                <div class="formula-box">
                  L1 = ½ × 4 × 6
                </div>

                <div class="formula-box">
                  L1 = 12 meter
                </div>

                <h4>2. Luas II — Persegi Panjang (4–10 detik)</h4>

                <div class="formula-box">
                  L2 = panjang × lebar
                </div>

                <div class="formula-box">
                  L2 = (10 - 4) × 6
                </div>

                <div class="formula-box">
                  L2 = 36 meter
                </div>

                <h4>3. Luas III — Trapesium (10–12 detik)</h4>

                <div class="formula-box">
                  L3 = ½ × (6 + 10) × 2
                </div>

                <div class="formula-box">
                  L3 = 16 meter
                </div>

                <h4>4. Menghitung Total Jarak</h4>

                <div class="formula-box">
                  s total = L1 + L2 + L3
                </div>

                <div class="formula-box">
                  s total = 12 + 36 + 16
                </div>

                <div class="formula-box">
                  s total = 64 meter
                </div>

                <h4>Kesimpulan</h4>
                <p>
                  Jadi, total jarak yang ditempuh mobil
                  selama 12 detik adalah <strong>64 meter</strong>.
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
            <p class="eyebrow">INTERACTIVE LABORATORY</p>
            <h2>GLBB Driving Simulator</h2>
            <p>
              Kendalikan kendaraan pada lintasan 3D,
              atur akselerasi dan pengereman, serta
              amati perubahan kecepatan dan jarak tempuh.
            </p>
          </div>

          <article class="lesson-card" id="glbb-driving-card">
            <span class="lesson-number">01</span>

            <h2>Third-Person Driving Simulator</h2>

            <p>
              Gunakan kontrol kendaraan untuk mengalami
              gerak dipercepat dan diperlambat secara langsung.
              Kamera akan mengikuti kendaraan dari belakang.
            </p>

            <div id="glbb-driving-simulation">
              <div class="simulation-callout">
                <div>
                  <span class="eyebrow">COMING SOON</span>
                  <h3>Driving Simulator sedang disiapkan</h3>
                  <p>
                    Simulasi kendaraan 3D dengan kontrol
                    keyboard dan touchscreen akan tersedia
                    di bagian ini.
                  </p>
                </div>
              </div>
            </div>
          </article>

        </div>


        <!-- ================================= -->
        <!-- TAB 4: LATIHAN SOAL -->
        <!-- ================================= -->

        <div class="module-tab-content" id="latihan">

          <div class="section-heading-left">
            <p class="eyebrow">TEST YOUR KNOWLEDGE</p>
            <h2>Latihan Soal Modul 4</h2>
            <p>
              Uji pemahamanmu mengenai GLBB dipercepat,
              pengereman, perlambatan, dan gerak kombinasi
              melalui empat soal berikut.
            </p>
          </div>

          <!-- PROGRESS -->
          <div class="quiz-progress">
            <div class="quiz-progress-info">
              <span>Progres Pengerjaan</span>
              <strong id="quiz4-progress-text">
                0 dari 4 soal dijawab
              </strong>
            </div>

            <div class="quiz-progress-track">
              <div
                class="quiz-progress-fill"
                id="quiz4-progress-fill"
              ></div>
            </div>
          </div>


          <div id="quiz4-container">

            <!-- SOAL 5 -->
            <article class="quiz-question-card" data-question="0">
              <span class="question-label">SOAL 01</span>

              <h3>GLBB Dipercepat dari Keadaan Diam</h3>

              <p>
                Sebuah mobil balap mula-mula diam di garis start,
                kemudian tancap gas dengan percepatan konstan
                sebesar 4 m/s² pada lintasan lurus. Kecepatan
                akhir dan jarak tempuh mobil tersebut setelah
                bergerak selama 6 detik adalah ....
              </p>

              <div class="quiz-options">
                <button class="quiz-option" data-question="0" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  24 m/s dan 48 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  24 m/s dan 72 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  24 m/s dan 144 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  12 m/s dan 72 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  10 m/s dan 36 meter
                </button>
              </div>

              <div class="quiz-feedback" id="quiz4-feedback-0"></div>
            </article>


            <!-- SOAL 6 -->
            <article class="quiz-question-card" data-question="1">
              <span class="question-label">SOAL 02</span>

              <h3>GLBB Diperlambat / Pengereman</h3>

              <p>
                Sebuah kereta komuter bergerak lurus dengan
                kecepatan 20 m/s. Menjelang masuk ke stasiun,
                masinis mengerem kereta secara beraturan
                sehingga kecepatannya berkurang menjadi 4 m/s
                dalam waktu 8 detik. Besar perlambatan dan
                jarak yang ditempuh selama pengereman tersebut
                berturut-turut adalah ....
              </p>

              <div class="quiz-options">
                <button class="quiz-option" data-question="1" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  2 m/s² dan 64 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  2 m/s² dan 96 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  2 m/s² dan 160 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  2,5 m/s² dan 96 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  3 m/s² dan 80 meter
                </button>
              </div>

              <div class="quiz-feedback" id="quiz4-feedback-1"></div>
            </article>


            <!-- SOAL 7 -->
            <article class="quiz-question-card" data-question="2">
              <span class="question-label">SOAL 03</span>

              <h3>Analisis Pengereman Dua Tahap</h3>

              <p>
                Sebuah truk melaju dengan kecepatan 30 m/s
                pada jalan tol mendatar. Pengemudi menginjak
                rem secara teratur sehingga kecepatan truk
                turun menjadi 20 m/s setelah menempuh jarak
                100 meter. Sisa jarak yang masih ditempuh truk
                mulai dari kecepatan 20 m/s hingga benar-benar
                berhenti adalah ....
              </p>

              <div class="quiz-options">
                <button class="quiz-option" data-question="2" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  40 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  50 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  80 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  100 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  180 meter
                </button>
              </div>

              <div class="quiz-feedback" id="quiz4-feedback-2"></div>
            </article>


            <!-- SOAL 8 -->
            <article class="quiz-question-card" data-question="3">
              <span class="question-label">SOAL 04</span>

              <h3>Gerak Kombinasi Tiga Tahap</h3>

              <p>
                Sebuah kereta cepat mula-mula melaju dengan
                kecepatan tetap 15 m/s selama 20 detik.
                Setelah itu, kereta dipercepat secara beraturan
                dengan percepatan 1 m/s² selama 10 detik.
                Terakhir, kereta direm dengan perlambatan tetap
                2,5 m/s² hingga berhenti tepat di peron tujuan.
                Total jarak tempuh kereta selama seluruh perjalanan
                tersebut adalah ....
              </p>

              <div class="quiz-options">
                <button class="quiz-option" data-question="3" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  425 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  500 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  625 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  725 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  850 meter
                </button>
              </div>

              <div class="quiz-feedback" id="quiz4-feedback-3"></div>
            </article>

          </div>


          <!-- SUBMIT -->
          <div class="quiz-submit-area">
            <p id="quiz4-submit-info">
              Jawab seluruh soal untuk membuka hasil pengerjaan.
            </p>

            <button
              id="quiz4-submit-btn"
              class="quiz-submit-btn"
              disabled
            >
              Periksa Jawaban
            </button>
          </div>


          <!-- RESULT -->
          <div class="quiz-result" id="quiz4-result">
            <div class="quiz-score-card">
              <span class="eyebrow">QUIZ COMPLETED</span>

              <h3>Hasil Latihan Soal</h3>

              <div class="quiz-score" id="quiz4-score">
                0/4
              </div>

              <p id="quiz4-score-message"></p>
            </div>

            <button
              id="quiz4-retry-btn"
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
// INITIALIZE MODULE 4
// =====================================

export function initModule4() {

  // =====================================
  // TAB NAVIGATION
  // =====================================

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

    if (tabName === 'simulasi') {
  requestAnimationFrame(() => {
    const simulationContainer = document.getElementById(
      'glbb-driving-simulation'
    );

    if (simulationContainer) {
      initGLBBDrivingSimulation(simulationContainer);
    }
  });
}

  }

  openTab('materi');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      openTab(tab.dataset.tab);
    });
  });


  // =====================================
  // SIMULATION CTA
  // =====================================

  const drivingCTA = document.querySelector('#go-to-glbb-driving');

  drivingCTA?.addEventListener('click', () => {
    openTab('simulasi');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelector('#glbb-driving-card')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      });
    });
  });


  // =====================================
  // QUIZ SYSTEM
  // =====================================

  const quizContainer = document.querySelector('#quiz4-container');
  const submitQuizBtn = document.querySelector('#quiz4-submit-btn');
  const retryQuizBtn = document.querySelector('#quiz4-retry-btn');

  const progressText = document.querySelector('#quiz4-progress-text');
  const progressFill = document.querySelector('#quiz4-progress-fill');
  const submitInfo = document.querySelector('#quiz4-submit-info');

  const quizResult = document.querySelector('#quiz4-result');
  const quizScore = document.querySelector('#quiz4-score');
  const quizScoreMessage = document.querySelector('#quiz4-score-message');

  const correctAnswers = ['B', 'B', 'C', 'C'];

  const explanations = [

    // SOAL 1
    `
      <strong>Jawaban: B (24 m/s dan 72 meter).</strong>

      <br><br>

      <strong>1. Kecepatan Akhir</strong>
      <br>
      vt = v0 + a × t
      <br>
      vt = 0 + (4 × 6)
      <br>
      vt = 24 m/s

      <br><br>

      <strong>2. Jarak Tempuh</strong>
      <br>
      s = v0 × t + ½ × a × t²
      <br>
      s = 0 + ½(4)(6²)
      <br>
      s = 2 × 36
      <br>
      s = 72 meter

      <br><br>

      Jadi, kecepatan akhir mobil adalah 24 m/s
      dan jarak tempuhnya adalah 72 meter.
    `,

    // SOAL 2
    `
      <strong>Jawaban: B (2 m/s² dan 96 meter).</strong>

      <br><br>

      <strong>1. Menghitung Perlambatan</strong>
      <br>
      a = (vt - v0) / t
      <br>
      a = (4 - 20) / 8
      <br>
      a = -16 / 8
      <br>
      a = -2 m/s²

      <br>
      Besar perlambatan = 2 m/s².

      <br><br>

      <strong>2. Menghitung Jarak Tempuh</strong>
      <br>
      s = v0 × t + ½ × a × t²
      <br>
      s = 20(8) + ½(-2)(8²)
      <br>
      s = 160 - 64
      <br>
      s = 96 meter

      <br><br>

      Jadi, besar perlambatan adalah 2 m/s²
      dan jarak tempuhnya adalah 96 meter.
    `,

    // SOAL 3
    `
      <strong>Jawaban: C (80 meter).</strong>

      <br><br>

      <strong>1. Mencari Perlambatan</strong>
      <br>
      vt² = v0² + 2 × a × s
      <br>
      20² = 30² + 2 × a × 100
      <br>
      400 = 900 + 200a
      <br>
      -500 = 200a
      <br>
      a = -2,5 m/s²

      <br><br>

      <strong>2. Menghitung Sisa Jarak</strong>
      <br>
      Kecepatan awal tahap kedua adalah 20 m/s,
      kecepatan akhir 0 m/s, dan percepatan -2,5 m/s².

      <br><br>

      vt² = v0² + 2 × a × s
      <br>
      0² = 20² + 2(-2,5)s
      <br>
      0 = 400 - 5s
      <br>
      5s = 400
      <br>
      s = 80 meter

      <br><br>

      Jadi, sisa jarak hingga truk berhenti adalah 80 meter.
    `,

    // SOAL 4
    `
      <strong>Jawaban: C (625 meter).</strong>

      <br><br>

      <strong>Tahap 1 — GLB</strong>
      <br>
      s1 = v × t
      <br>
      s1 = 15 × 20
      <br>
      s1 = 300 meter

      <br><br>

      <strong>Tahap 2 — GLBB Dipercepat</strong>
      <br>
      v2 = 15 + (1 × 10)
      <br>
      v2 = 25 m/s

      <br>
      s2 = 15(10) + ½(1)(10²)
      <br>
      s2 = 150 + 50
      <br>
      s2 = 200 meter

      <br><br>

      <strong>Tahap 3 — GLBB Diperlambat</strong>
      <br>
      vt² = v0² + 2 × a × s3
      <br>
      0² = 25² + 2(-2,5)s3
      <br>
      0 = 625 - 5s3
      <br>
      s3 = 125 meter

      <br><br>

      <strong>Total Jarak Tempuh</strong>
      <br>
      s total = s1 + s2 + s3
      <br>
      s total = 300 + 200 + 125
      <br>
      s total = 625 meter

      <br><br>

      Jadi, total jarak perjalanan kereta adalah 625 meter.
    `

  ];


  let userAnswers = {};
  let quizSubmitted = false;


  // =====================================
  // UPDATE PROGRESS
  // =====================================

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


  // =====================================
  // SELECT ANSWER
  // =====================================

  quizContainer?.addEventListener('click', event => {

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


  // =====================================
  // SUBMIT ANSWERS
  // =====================================

  submitQuizBtn?.addEventListener('click', () => {

    if (Object.keys(userAnswers).length !== correctAnswers.length) return;
    if (quizSubmitted) return;

    quizSubmitted = true;

    let score = 0;

    correctAnswers.forEach((correctAnswer, index) => {

      const questionCard = document.querySelector(
        `#quiz4-container .quiz-question-card[data-question="${index}"]`
      );

      if (!questionCard) return;

      const selectedAnswer = userAnswers[index];
      const isCorrect = selectedAnswer === correctAnswer;

      if (isCorrect) score++;

      questionCard.querySelectorAll('.quiz-option').forEach(option => {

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

      const feedback = document.querySelector(`#quiz4-feedback-${index}`);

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
    // DISPLAY RESULT
    // =====================================

    if (quizScore) {
      quizScore.textContent = `${score}/${correctAnswers.length}`;
    }

    const percentage = (score / correctAnswers.length) * 100;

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
          'Tetap semangat! Pelajari kembali materi dan pembahasannya, lalu coba lagi.';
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

    quizContainer?.querySelectorAll('.quiz-option').forEach(option => {

      option.disabled = false;

      option.classList.remove(
        'selected',
        'correct',
        'incorrect'
      );

    });

    quizContainer?.querySelectorAll('.quiz-feedback').forEach(feedback => {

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

}
