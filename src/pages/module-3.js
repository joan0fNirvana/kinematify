import { initGLBGraphsSimulation } from '../simulations/glb-graphs.js';
import { initMeetingOvertakingSimulation } from '../simulations/glb-meeting-overtaking.js';

export function renderModule3() {
  return `
    <header class="navbar">
      <a href="/" class="logo">Kinemati<span>fy.</span></a>
      <a href="/" class="nav-button">← Back to Home</a>
    </header>

    <main class="module-page">

      <!-- MODULE HERO -->
      <section class="module-hero">
        <p class="eyebrow">KINEMATICS / MODULE 03</p>
        <h1>Gerak Lurus <span>Beraturan (GLB)</span></h1>
        <p>
          Pelajari karakteristik GLB, grafik gerak, hasil ketikan
          ticker timer, serta penerapan konsep berpapasan dan
          susul-menyusul dalam kehidupan sehari-hari.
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

          <!-- A. PENGERTIAN DAN KARAKTERISTIK -->
          <article class="lesson-card">
            <span class="lesson-number">A</span>

            <h2>Pengertian dan Karakteristik GLB</h2>

            <p>
              Gerak Lurus Beraturan (GLB) adalah gerak suatu benda
              pada lintasan lurus dengan kecepatan yang selalu
              tetap atau konstan. Karena kecepatannya tidak berubah,
              benda tidak mengalami percepatan.
            </p>

            <div class="definition-item">
              <h3>Karakteristik Utama GLB</h3>

              <ul>
                <li>Lintasan gerak berupa garis lurus.</li>
                <li>Kecepatan benda selalu tetap (v = konstan).</li>
                <li>Percepatan benda sama dengan nol (a = 0).</li>
                <li>
                  Dalam selang waktu yang sama, benda menempuh
                  jarak yang sama.
                </li>
              </ul>
            </div>

            <div class="definition-item">
              <h3>Rumus Utama GLB</h3>

              <div class="formula-box">
                s = v × t
              </div>

              <div class="formula-box">
                v = s / t
              </div>

              <div class="formula-box">
                t = s / v
              </div>

              <p><strong>Keterangan:</strong></p>
              <ul>
                <li>s = jarak atau perpindahan (m atau km)</li>
                <li>v = kelajuan atau kecepatan (m/s atau km/jam)</li>
                <li>t = waktu (s atau jam)</li>
              </ul>
            </div>

            <div class="simulation-callout">
              <div>
                <span class="eyebrow">KEY CONCEPT</span>
                <h3>Kecepatan GLB selalu konstan</h3>
                <p>
                  Selama benda bergerak dalam GLB, kecepatannya
                  tidak bertambah maupun berkurang. Oleh karena itu,
                  percepatannya selalu bernilai nol.
                </p>
              </div>
            </div>
          </article>



<!-- B. GRAFIK DAN TICKER TIMER -->
<article class="lesson-card">
  <span class="lesson-number">B</span>

  <h2>Grafik dan Hasil Ketikan Ticker Timer pada GLB</h2>

  <p>
    Gerak Lurus Beraturan dapat dianalisis melalui
    grafik hubungan kecepatan, jarak, dan percepatan
    terhadap waktu.
  </p>

  <!-- 1. GRAFIK V-T -->
  <div class="definition-item">
    <h3>1. Grafik Kecepatan terhadap Waktu (v-t)</h3>

    <p>
      Grafik v-t berbentuk garis lurus mendatar
      (horizontal) karena kecepatan benda selalu tetap.
      Luas daerah di bawah grafik menunjukkan jarak
      yang ditempuh benda.
    </p>

    <div class="lesson-illustration">
      <div class="illustration-placeholder">
        
<svg viewBox="0 0 500 300" width="100%"
  role="img" aria-label="Grafik kecepatan terhadap waktu GLB">

  <defs>
    <marker id="arrow-v" markerWidth="9" markerHeight="9"
      refX="5" refY="3" orient="auto">
      <path d="M0 0 L6 3 L0 6"
        fill="none" stroke="currentColor"
        stroke-width="1.2"/>
    </marker>
  </defs>

  <!-- SUMBU -->
  <g stroke="currentColor" stroke-width="2.5"
    fill="none" marker-end="url(#arrow-v)">
    <path d="M90 235 V35"/>
    <path d="M90 235 H440"/>
  </g>

  <!-- KETERANGAN SUMBU -->
  <g fill="currentColor" font-size="15">
    <text x="100" y="32">v (m/s)</text>
    <text x="445" y="240">t (s)</text>
    <text x="73" y="255">O</text>
  </g>

  <!-- GARIS KECEPATAN KONSTAN -->
  <path d="M90 100 H400"
    stroke="#54c5e8" stroke-width="4"
    fill="none"/>

  <text x="245" y="85"
    fill="#54c5e8" font-size="14"
    text-anchor="middle">
    v konstan
  </text>
</svg>

      </div>

      <p class="image-caption">
        Gambar 3.1. Grafik kecepatan terhadap waktu (v-t) pada GLB.
      </p>
    </div>
  </div>

  <!-- 2. GRAFIK S-T -->
  <div class="definition-item">
    <h3>2. Grafik Jarak terhadap Waktu (s-t)</h3>

    <p>
      Grafik s-t berbentuk garis lurus miring ke atas
      dari titik asal. Hal ini menunjukkan bahwa jarak
      benda bertambah secara teratur seiring berjalannya
      waktu.
    </p>

    <div class="lesson-illustration">
      <div class="illustration-placeholder">
        
<svg viewBox="0 0 500 300" width="100%"
  role="img" aria-label="Grafik jarak terhadap waktu GLB">

  <defs>
    <marker id="arrow-s" markerWidth="9" markerHeight="9"
      refX="5" refY="3" orient="auto">
      <path d="M0 0 L6 3 L0 6"
        fill="none" stroke="currentColor"
        stroke-width="1.2"/>
    </marker>
  </defs>

  <!-- SUMBU -->
  <g stroke="currentColor" stroke-width="2.5"
    fill="none" marker-end="url(#arrow-s)">
    <path d="M90 235 V35"/>
    <path d="M90 235 H440"/>
  </g>

  <!-- KETERANGAN SUMBU -->
  <g fill="currentColor" font-size="15">
    <text x="100" y="32">s (m)</text>
    <text x="445" y="240">t (s)</text>
    <text x="73" y="255">O</text>
  </g>

  <!-- GARIS JARAK -->
  <path d="M90 235 L400 55"
    stroke="#54c5e8" stroke-width="4"
    fill="none"/>

  <circle cx="400" cy="55" r="5"
    fill="#54c5e8"/>
</svg>

      </div>

      <p class="image-caption">
        Gambar 3.2. Grafik jarak terhadap waktu (s-t) pada GLB.
      </p>
    </div>
  </div>

  <!-- 3. GRAFIK A-T -->
  <div class="definition-item">
    <h3>3. Grafik Percepatan terhadap Waktu (a-t)</h3>

    <p>
      Grafik a-t berimpit dengan sumbu waktu pada
      nilai nol karena percepatan benda dalam GLB
      selalu sama dengan nol.
    </p>

    <div class="lesson-illustration">
      <div class="illustration-placeholder">
        
<svg viewBox="0 0 500 300" width="100%"
  role="img" aria-label="Grafik percepatan terhadap waktu GLB">

  <defs>
    <marker id="arrow-a" markerWidth="9" markerHeight="9"
      refX="5" refY="3" orient="auto">
      <path d="M0 0 L6 3 L0 6"
        fill="none" stroke="currentColor"
        stroke-width="1.2"/>
    </marker>
  </defs>

  <!-- SUMBU -->
  <g stroke="currentColor" stroke-width="2.5"
    fill="none" marker-end="url(#arrow-a)">
    <path d="M90 235 V35"/>
    <path d="M90 235 H440"/>
  </g>

  <!-- KETERANGAN SUMBU -->
  <g fill="currentColor" font-size="15">
    <text x="100" y="32">a (m/s²)</text>
    <text x="445" y="240">t (s)</text>
    <text x="73" y="255">O</text>
  </g>

  <!-- PERCEPATAN NOL -->
  <path d="M90 235 H420"
    stroke="#f97316" stroke-width="4"
    fill="none"/>

  <text x="250" y="215"
    fill="#f97316" font-size="14"
    text-anchor="middle">
    a = 0
  </text>
</svg>

      </div>

      <p class="image-caption">
        Gambar 3.3. Grafik percepatan terhadap waktu (a-t) pada GLB.
      </p>
    </div>
  </div>

  <!-- 4. TICKER TIMER -->
  <div class="definition-item">
    <h3>4. Ticker Timer pada GLB</h3>

    <p>
      Ticker timer merupakan alat yang digunakan untuk
      mencatat posisi benda dalam selang waktu tertentu.
      Pada gerak lurus beraturan, jarak antara titik-titik
      ketikan pada pita ticker timer selalu sama.
    </p>

    <p>
      Pola titik yang teratur menunjukkan bahwa benda
      menempuh jarak yang sama dalam setiap selang waktu
      yang sama.
    </p>

    <div class="lesson-illustration">
      <div class="illustration-placeholder">
        <svg viewBox="0 0 700 220" width="100%"
          role="img" aria-label="Pola titik ticker timer GLB">

          <rect x="55" y="65" width="590" height="75"
            rx="8" fill="#54c5e8" opacity="0.12"
            stroke="#54c5e8" stroke-width="2"/>

          <g fill="#54c5e8">
            <circle cx="110" cy="102" r="7"/>
            <circle cx="225" cy="102" r="7"/>
            <circle cx="340" cy="102" r="7"/>
            <circle cx="455" cy="102" r="7"/>
            <circle cx="570" cy="102" r="7"/>
          </g>

          <g stroke="currentColor" stroke-width="1.5"
            stroke-dasharray="4 4" fill="none">
            <path d="M110 155 H225"/>
            <path d="M225 155 H340"/>
            <path d="M340 155 H455"/>
            <path d="M455 155 H570"/>
          </g>

          <g fill="currentColor" font-size="14"
            text-anchor="middle">
            <text x="167" y="180">Δs sama</text>
            <text x="282" y="180">Δs sama</text>
            <text x="397" y="180">Δs sama</text>
            <text x="512" y="180">Δs sama</text>
          </g>
        </svg>
      </div>

      <p class="image-caption">
        Gambar 3.4. Pola titik ticker timer dengan jarak
        yang sama pada GLB.
      </p>
    </div>
  </div>

  <div class="simulation-callout">
    <div>
      <span class="eyebrow">REMEMBER THIS</span>
      <h3>Jarak antar titik selalu sama</h3>
      <p>
        Pada GLB, titik-titik hasil ketikan ticker timer
        memiliki jarak yang sama karena kecepatan benda
        tidak berubah.
      </p>
    </div>
  </div>
</article>

<div class="simulation-cta">
  <div class="simulation-cta-content">
    <p class="eyebrow">INTERACTIVE EXPERIENCE</p>
    <h3>Eksplorasi Grafik Gerak Lurus Beraturan</h3>
    <p>
      Amati hubungan antara kecepatan, jarak, dan waktu
      melalui grafik interaktif dalam simulasi GLB.
    </p>
  </div>

  <button
    class="simulation-cta-button"
    id="go-to-glb-graphs"
    type="button"
  >
    Coba Simulasi Grafik GLB →
  </button>
</div>

          <!-- C. BERPAPASAN DAN SUSUL-MENYUSUL -->
          <article class="lesson-card">
            <span class="lesson-number">C</span>

            <h2>Kasus Berpapasan dan Susul-Menyusul</h2>

            <p>
              Dalam GLB, dua benda dapat bergerak secara bersamaan
              pada lintasan lurus. Berdasarkan arah geraknya,
              terdapat dua kasus yang sering dijumpai, yaitu
              berpapasan dan susul-menyusul.
            </p>

            <div class="definition-item">
              <h3>1. Berpapasan (Gerak Berlawanan Arah)</h3>

              <p>
                Berpapasan terjadi ketika dua benda bergerak saling
                mendekati dari posisi awal yang berbeda. Kedua benda
                bertemu pada satu titik pada waktu yang sama.
              </p>

              <p><strong>Rumus waktu berpapasan:</strong></p>

              <div class="formula-box">
                t = S total / (vA + vB)
              </div>

              <p><strong>Jarak yang ditempuh masing-masing benda:</strong></p>

              <div class="formula-box">
                sA = vA × t
              </div>

              <div class="formula-box">
                sB = vB × t
              </div>
            </div>

            <div class="definition-item">
              <h3>2. Susul-Menyusul (Gerak Searah)</h3>

              <p>
                Susul-menyusul terjadi ketika dua benda bergerak
                searah, tetapi benda yang berada di belakang
                memiliki kecepatan lebih besar sehingga dapat
                mengejar benda di depannya.
              </p>

              <p><strong>Rumus waktu menyusul:</strong></p>

              <div class="formula-box">
                t = S total / (vP - vQ)
              </div>

              <p>
                Keterangan: vP merupakan kecepatan benda yang
                mengejar, sedangkan vQ merupakan kecepatan benda
                yang berada di depan.
              </p>
            </div>


<div class="lesson-illustration">
  <div class="illustration-placeholder">
    <svg viewBox="0 0 700 300"
      width="100%"
      role="img"
      aria-label="Ilustrasi berpapasan dan susul-menyusul">

      <!-- GARIS JALAN -->
      <g stroke="currentColor" stroke-width="2"
        fill="none">
        <path d="M55 105 H645" stroke-dasharray="8 5"/>
        <path d="M55 245 H645" stroke-dasharray="8 5"/>
      </g>

      <!-- MOBIL BERPAPASAN -->
      <g fill="#54c5e8">
        <rect x="90" y="75" width="65" height="28" rx="7"/>
        <rect x="545" y="75" width="65" height="28" rx="7"/>
      </g>

      <!-- MOBIL SUSUL-MENYUSUL -->
      <g fill="#54c5e8">
        <rect x="150" y="215" width="65" height="28" rx="7"/>
      </g>

      <g fill="#f97316">
        <rect x="480" y="215" width="65" height="28" rx="7"/>
      </g>

      <!-- PANAH BERPAPASAN -->
      <g stroke="#54c5e8" stroke-width="3"
        fill="none" stroke-linecap="round">
        <path d="M165 88 H285"/>
        <path d="M275 80 L285 88 L275 96"/>

        <path d="M535 88 H415"/>
        <path d="M425 80 L415 88 L425 96"/>
      </g>

      <!-- PANAH SUSUL-MENYUSUL -->
      <!-- P lebih cepat, bergerak ke kanan -->
      <g stroke="#54c5e8" stroke-width="4"
        fill="none" stroke-linecap="round">
        <path d="M225 229 H420"/>
        <path d="M407 216 L420 229 L407 242"/>
      </g>

      <!-- Q lebih lambat, juga bergerak ke kanan -->
      <g stroke="#f97316" stroke-width="3"
        fill="none" stroke-linecap="round">
        <path d="M555 229 H625"/>
        <path d="M613 221 L625 229 L613 237"/>
      </g>

      <!-- LABEL -->
      <g fill="currentColor" font-size="14">
        <text x="90" y="55">Mobil A</text>
        <text x="545" y="55">Mobil B</text>

        <text x="150" y="195">Mobil P</text>
        <text x="480" y="195">Mobil Q</text>

        <text x="350" y="55" text-anchor="middle">
          Berpapasan
        </text>

        <text x="350" y="195" text-anchor="middle">
          Susul-menyusul
        </text>
      </g>

      
    </svg>
  </div>

  <p class="image-caption">
    Gambar 3.5. Ilustrasi gerak dua benda yang
    berpapasan (atas) dan susul-menyusul (bawah).
  </p>
</div>


            <div class="simulation-callout">
              <div>
                <span class="eyebrow">IMPORTANT</span>
                <h3>Perhatikan arah gerak benda</h3>
                <p>
                  Pada kasus berpapasan, kecepatan kedua benda
                  dijumlahkan. Pada kasus susul-menyusul, kecepatan
                  benda yang mengejar dikurangi kecepatan benda
                  yang dikejar.
                </p>
              </div>
            </div>
          </article>

<div class="simulation-cta">
  <div class="simulation-cta-content">
    <p class="eyebrow">INTERACTIVE EXPERIENCE</p>
    <h3>Eksplorasi Berpapasan dan Susul-Menyusul</h3>
    <p>
      Amati pergerakan dua kendaraan dan pahami
      bagaimana waktu serta posisi pertemuan keduanya
      dapat dihitung melalui simulasi 3D.
    </p>
  </div>

  <button
    class="simulation-cta-button"
    id="go-to-meeting-simulation"
    type="button"
  >
    Coba Simulasi Berpapasan →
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
              Pelajari penerapan rumus GLB melalui soal konversi
              satuan, berpapasan, dan susul-menyusul.
            </p>
          </div>


          <!-- CONTOH SOAL 1 -->
          <article class="question-card">
            <span class="question-label">CONTOH SOAL 01</span>

            <h3>Konversi Satuan dan Jarak Tempuh GLB</h3>

            <p>
              Sebuah mobil melaju di jalan tol yang lurus dengan
              kecepatan tetap 72 km/jam. Hitunglah jarak yang
              ditempuh mobil tersebut selama 20 detik!
            </p>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">

                <h4>Diketahui</h4>

                <div class="formula-box">
                  v = 72 km/jam
                </div>

                <div class="formula-box">
                  t = 20 detik
                </div>

                <h4>1. Konversi Satuan Kecepatan</h4>

                <p>
                  Kecepatan diubah dari km/jam menjadi m/s
                  dengan membaginya dengan 3,6.
                </p>

                <div class="formula-box">
                  v = 72 / 3,6
                </div>

                <div class="formula-box">
                  v = 20 m/s
                </div>

                <h4>2. Menghitung Jarak Tempuh</h4>

                <div class="formula-box">
                  s = v × t
                </div>

                <div class="formula-box">
                  s = 20 × 20
                </div>

                <div class="formula-box">
                  s = 400 meter
                </div>

                <h4>Kesimpulan</h4>

                <p>
                  Jadi, jarak yang ditempuh mobil selama
                  20 detik adalah <strong>400 meter</strong>.
                </p>

              </div>
            </details>
          </article>


          <!-- CONTOH SOAL 2 -->
          <article class="question-card">
            <span class="question-label">CONTOH SOAL 02</span>

            <h3>Dua Mobil Berpapasan</h3>

            <p>
              Mobil A dan mobil B terpisah sejauh 1.000 meter
              pada jalan lurus. Keduanya bergerak saling mendekati
              pada waktu bersamaan dengan kecepatan konstan
              masing-masing vA = 15 m/s dan vB = 25 m/s.
            </p>

            <p>Tentukan:</p>

            <ol type="a">
              <li>Waktu yang diperlukan hingga kedua mobil berpapasan.</li>
              <li>Jarak yang ditempuh mobil A saat berpapasan.</li>
            </ol>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">

                <h4>Diketahui</h4>

                <div class="formula-box">
                  S total = 1.000 m
                </div>

                <div class="formula-box">
                  vA = 15 m/s
                </div>

                <div class="formula-box">
                  vB = 25 m/s
                </div>

                <h4>a. Menghitung Waktu Berpapasan</h4>

                <p>
                  Karena kedua mobil bergerak saling mendekati,
                  kecepatan keduanya dijumlahkan.
                </p>

                <div class="formula-box">
                  t = S total / (vA + vB)
                </div>

                <div class="formula-box">
                  t = 1.000 / (15 + 25)
                </div>

                <div class="formula-box">
                  t = 1.000 / 40
                </div>

                <div class="formula-box">
                  t = 25 detik
                </div>

                <h4>b. Menghitung Jarak Tempuh Mobil A</h4>

                <div class="formula-box">
                  sA = vA × t
                </div>

                <div class="formula-box">
                  sA = 15 × 25
                </div>

                <div class="formula-box">
                  sA = 375 meter
                </div>

                <h4>Kesimpulan</h4>

                <p>
                  Kedua mobil berpapasan setelah
                  <strong>25 detik</strong>. Saat berpapasan,
                  mobil A telah menempuh jarak
                  <strong>375 meter</strong>.
                </p>

              </div>
            </details>
          </article>


          <!-- CONTOH SOAL 3 -->
          <article class="question-card">
            <span class="question-label">CONTOH SOAL 03</span>

            <h3>Kasus Susul-Menyusul</h3>

            <p>
              Sebuah mobil balap P mengejar mobil balap Q
              di lintasan lurus. Mobil P tertinggal sejauh
              400 meter di belakang mobil Q. Jika kelajuan
              konstan mobil P adalah 50 m/s dan mobil Q adalah
              30 m/s, berapa waktu yang dibutuhkan mobil P
              untuk menyusul mobil Q?
            </p>

            <details class="solution-details">
              <summary>
                <span>Lihat Pembahasan</span>
                <span class="solution-arrow">＋</span>
              </summary>

              <div class="solution-content">

                <h4>Diketahui</h4>

                <div class="formula-box">
                  S total = 400 m
                </div>

                <div class="formula-box">
                  vP = 50 m/s
                </div>

                <div class="formula-box">
                  vQ = 30 m/s
                </div>

                <h4>Menghitung Waktu Menyusul</h4>

                <p>
                  Karena kedua mobil bergerak searah,
                  kecepatan mobil yang mengejar dikurangi
                  kecepatan mobil yang dikejar.
                </p>

                <div class="formula-box">
                  t = S total / (vP - vQ)
                </div>

                <div class="formula-box">
                  t = 400 / (50 - 30)
                </div>

                <div class="formula-box">
                  t = 400 / 20
                </div>

                <div class="formula-box">
                  t = 20 detik
                </div>

                <h4>Kesimpulan</h4>

                <p>
                  Jadi, waktu yang diperlukan mobil P untuk
                  menyusul mobil Q adalah <strong>20 detik</strong>.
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
            <h2>GLB Simulation Laboratory</h2>
            <p>
              Eksplorasi karakteristik gerak lurus beraturan
              melalui dua simulasi interaktif yang akan
              dikembangkan.
            </p>
          </div>

          <!-- SIMULATION 1 -->
          <article class="lesson-card" id="glb-graphs-card">
  <span class="lesson-number">01</span>

            <h2>Grafik GLB</h2>

            <p>
              Amati hubungan antara jarak, kecepatan, dan waktu
              melalui grafik gerak.
            </p>

          
            
              <div id="glb-graphs-simulation"></div>
                
             
            
          </article>


          <!-- SIMULATION 2 -->
          <article class="lesson-card" id="glb-meeting-card">
  <span class="lesson-number">02</span>

            <h2>Berpapasan dan Susul-Menyusul</h2>

            <p>
              Amati pergerakan dua kendaraan pada lintasan lurus
              untuk memahami proses berpapasan dan susul-menyusul.
            </p>

            

           <div id="glb-meeting-overtaking-simulation"></div>

          </article>

        </div>


        <!-- ================================= -->
        <!-- TAB 4: LATIHAN SOAL -->
        <!-- ================================= -->

        <div class="module-tab-content" id="latihan">

          <div class="section-heading-left">
            <p class="eyebrow">TEST YOUR KNOWLEDGE</p>
            <h2>Latihan Soal Modul 3</h2>
            <p>
              Uji pemahamanmu mengenai karakteristik GLB,
              konversi satuan, berpapasan, dan susul-menyusul.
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

            <!-- SOAL 1 -->
            <article class="quiz-question-card" data-question="0">

              <span class="question-label">SOAL 01</span>

              <h3>Kelajuan Konstan GLB</h3>

              <p>
                Sebuah kereta listrik melaju pada lintasan rel
                lurus dengan kelajuan tetap dan menempuh jarak
                360 meter dalam waktu 30 detik. Besar kelajuan
                kereta listrik tersebut serta jarak yang ditempuhnya
                apabila melaju selama 50 detik adalah ....
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="0" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  10 m/s dan 500 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  12 m/s dan 480 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  12 m/s dan 600 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  15 m/s dan 750 meter
                </button>

                <button class="quiz-option" data-question="0" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  18 m/s dan 900 meter
                </button>

              </div>

              <div class="quiz-feedback" id="quiz-feedback-0"></div>
            </article>


            <!-- SOAL 2 -->
            <article class="quiz-question-card" data-question="1">

              <span class="question-label">SOAL 02</span>

              <h3>Konversi Satuan dan Jarak Tempuh</h3>

              <p>
                Sebuah bus antarkota melaju di jalan tol yang
                lurus dengan kecepatan konstan sebesar 72 km/jam.
                Jarak yang berhasil ditempuh oleh bus tersebut
                selama 1,5 menit adalah ....
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="1" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  108 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  900 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  1.200 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  1.800 meter
                </button>

                <button class="quiz-option" data-question="1" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  3.000 meter
                </button>

              </div>

              <div class="quiz-feedback" id="quiz-feedback-1"></div>
            </article>


            <!-- SOAL 3 -->
            <article class="quiz-question-card" data-question="2">

              <span class="question-label">SOAL 03</span>

              <h3>Dua Benda Berpapasan</h3>

              <p>
                Mobil P dan Mobil Q berada pada jalan lurus yang
                sama dan terpisah sejauh 1.200 meter. Pada saat
                yang bersamaan, kedua mobil melaju saling mendekati
                dengan kecepatan tetap masing-masing vP = 14 m/s
                dan vQ = 16 m/s.
              </p>

              <p>
                Waktu yang diperlukan hingga kedua mobil berpapasan
                serta jarak yang ditempuh Mobil Q saat berpapasan
                berturut-turut adalah ....
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="2" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  30 detik dan 480 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  40 detik dan 560 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  40 detik dan 640 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  50 detik dan 800 meter
                </button>

                <button class="quiz-option" data-question="2" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  60 detik dan 960 meter
                </button>

              </div>

              <div class="quiz-feedback" id="quiz-feedback-2"></div>
            </article>


            <!-- SOAL 4 -->
            <article class="quiz-question-card" data-question="3">

              <span class="question-label">SOAL 04</span>

              <h3>Susul-Menyusul dengan Selisih Waktu Berangkat</h3>

              <p>
                Sebuah sepeda motor melaju lurus meninggalkan
                gerbang perumahan dengan kelajuan konstan 15 m/s.
                Delapan detik setelah sepeda motor tersebut melintas,
                sebuah mobil menyusul dari gerbang yang sama dengan
                kelajuan konstan 25 m/s pada lintasan lurus yang sama.
              </p>

              <p>
                Jarak dari gerbang perumahan tepat saat mobil
                tersebut menyusul sepeda motor adalah ....
              </p>

              <div class="quiz-options">

                <button class="quiz-option" data-question="3" data-answer="A">
                  <span class="quiz-option-letter">A</span>
                  120 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="B">
                  <span class="quiz-option-letter">B</span>
                  180 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="C">
                  <span class="quiz-option-letter">C</span>
                  200 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="D">
                  <span class="quiz-option-letter">D</span>
                  300 meter
                </button>

                <button class="quiz-option" data-question="3" data-answer="E">
                  <span class="quiz-option-letter">E</span>
                  375 meter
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
// INITIALIZE MODULE 3
// =====================================

export function initModule3() {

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

  // Inisialisasi simulasi hanya saat tab simulasi dibuka
  if (tabName === 'simulasi') {

  const graphContainer = document.querySelector(
    '#glb-graphs-simulation'
  );

  if (graphContainer) {
    initGLBGraphsSimulation(graphContainer);
  }

  const meetingContainer = document.querySelector(
    '#glb-meeting-overtaking-simulation'
  );

  if (meetingContainer) {
    initMeetingOvertakingSimulation(meetingContainer);
  }

}
}

  // Tampilkan materi saat halaman pertama dibuka
  openTab('materi');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      openTab(tab.dataset.tab);
    });
  });

// =====================================
// SIMULATION CTA BUTTONS
// =====================================

const graphCTA = document.querySelector('#go-to-glb-graphs');
const meetingCTA = document.querySelector('#go-to-meeting-simulation');

graphCTA?.addEventListener('click', () => {
  openTab('simulasi');

  requestAnimationFrame(() => {
    document.querySelector('#glb-graphs-card')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});

meetingCTA?.addEventListener('click', () => {
  openTab('simulasi');

  requestAnimationFrame(() => {
    document.querySelector('#glb-meeting-card')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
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

  const correctAnswers = ['C', 'D', 'C', 'D'];

  const explanations = [

    // PEMBAHASAN SOAL 1
    `
      <strong>Jawaban: C (12 m/s dan 600 meter).</strong>

      <br><br>

      <strong>1. Menghitung Kelajuan Tetap</strong>
      <br>
      v = s / t
      <br>
      v = 360 / 30
      <br>
      v = 12 m/s

      <br><br>

      <strong>2. Menghitung Jarak pada 50 Detik</strong>
      <br>
      s = v × t
      <br>
      s = 12 × 50
      <br>
      s = 600 meter

      <br><br>

      Jadi, kelajuan kereta adalah 12 m/s dan jarak
      yang ditempuh selama 50 detik adalah 600 meter.
    `,


    // PEMBAHASAN SOAL 2
    `
      <strong>Jawaban: D (1.800 meter).</strong>

      <br><br>

      <strong>1. Konversi Satuan Kecepatan</strong>
      <br>
      v = 72 / 3,6
      <br>
      v = 20 m/s

      <br><br>

      <strong>2. Konversi Satuan Waktu</strong>
      <br>
      t = 1,5 × 60
      <br>
      t = 90 detik

      <br><br>

      <strong>3. Menghitung Jarak Tempuh</strong>
      <br>
      s = v × t
      <br>
      s = 20 × 90
      <br>
      s = 1.800 meter

      <br><br>

      Jadi, jarak yang ditempuh bus adalah 1.800 meter.
    `,


    // PEMBAHASAN SOAL 3
    `
      <strong>Jawaban: C (40 detik dan 640 meter).</strong>

      <br><br>

      <strong>1. Menghitung Waktu Berpapasan</strong>
      <br>
      t = S total / (vP + vQ)
      <br>
      t = 1.200 / (14 + 16)
      <br>
      t = 1.200 / 30
      <br>
      t = 40 detik

      <br><br>

      <strong>2. Menghitung Jarak Tempuh Mobil Q</strong>
      <br>
      sQ = vQ × t
      <br>
      sQ = 16 × 40
      <br>
      sQ = 640 meter

      <br><br>

      Jadi, kedua mobil berpapasan setelah 40 detik
      dan Mobil Q telah menempuh jarak 640 meter.
    `,


    // PEMBAHASAN SOAL 4
    `
      <strong>Jawaban: D (300 meter).</strong>

      <br><br>

      <strong>1. Menghitung Jarak Awal Sepeda Motor</strong>
      <br>
      Sebelum mobil berangkat, sepeda motor sudah
      bergerak selama 8 detik.
      <br><br>

      S tertinggal = v motor × t
      <br>
      S tertinggal = 15 × 8
      <br>
      S tertinggal = 120 meter

      <br><br>

      <strong>2. Menghitung Waktu Mobil Menyusul</strong>
      <br>
      t = S tertinggal / (v mobil - v motor)
      <br>
      t = 120 / (25 - 15)
      <br>
      t = 120 / 10
      <br>
      t = 12 detik

      <br><br>

      <strong>3. Menghitung Jarak dari Gerbang</strong>
      <br>
      s = v mobil × t
      <br>
      s = 25 × 12
      <br>
      s = 300 meter

      <br><br>

      Jadi, mobil menyusul sepeda motor pada jarak
      300 meter dari gerbang perumahan.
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

  quizContainer?.addEventListener('click', event => {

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

      const isCorrect = selectedAnswer === correctAnswer;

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
          'Tetap semangat! Baca kembali pembahasan materi, lalu coba lagi.';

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

}
