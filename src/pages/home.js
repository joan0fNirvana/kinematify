export function renderHome() {
  return `
    <header class="navbar">
      <a href="#" class="logo">Kinemati<span>fy.</span></a>

      <nav>
        <a href="#home">Home</a>
        <a href="#modules">Modules</a>
        <a href="#features">Features</a>
      </nav>

      <a href="#modules" class="nav-button">Start Learning</a>
    </header>

    <main>
      <section class="hero" id="home">
        <div class="hero-content">
          <p class="eyebrow">LEARN PHYSICS DIFFERENTLY</p>

          <h1>
            Understand Motion.<br />
            <span>Explore Physics.</span>
          </h1>

          <p class="hero-description">
            Pelajari konsep kinematika melalui visualisasi 3D,
            simulasi interaktif, dan eksperimen yang menyenangkan.
          </p>

          <div class="hero-actions">
            <a href="#modules" class="primary-button">
              Explore Modules →
            </a>
            <a href="#features" class="secondary-button">
              Discover Features
            </a>
          </div>
        </div>

        <div class="hero-visual">
          <img
            src="/images/hero.png"
            alt="Tes Hero Joan"
            class="hero-image"
          />
        </div>
      </section>

      <section class="modules-section" id="modules">
        <div class="section-heading">
          <p class="eyebrow">YOUR LEARNING JOURNEY</p>
          <h2>Explore the Modules</h2>
          <p>Mulai dari konsep dasar hingga memahami gerak benda.</p>
        </div>

        <div class="module-grid">

          <article class="module-card">
            <img
              src="/images/module-1.png"
              alt="Konsep Dasar Kinematika"
              class="module-image"
            />
            <span class="module-number">01</span>
            <div class="module-icon">◎</div>
            <h3>Konsep Dasar Kinematika</h3>
            <p>Kenali posisi, titik acuan, dan gerak relatif.</p>
            <a href="#module-1">Explore Module →</a>
          </article>

          <article class="module-card">
            <img
              src="/images/module-2.png"
              alt="Jarak dan Perpindahan"
              class="module-image"
            />
            <span class="module-number">02</span>
            <div class="module-icon">↔</div>
            <h3>Jarak, Perpindahan, Kelajuan, dan Kecepatan</h3>
            <p>Pahami perbedaan jarak, perpindahan, kelajuan, dan kecepatan.</p>
            <a href="#module-2">Explore Module →</a>
          </article>

          <article class="module-card">
            <img
              src="/images/module-3.png"
              alt="Gerak Lurus Beraturan"
              class="module-image"
            />
            <span class="module-number">03</span>
            <div class="module-icon">→</div>
            <h3>Gerak Lurus Beraturan</h3>
            <p>Pelajari gerak dengan kecepatan yang konstan.</p>
            <a href="#module-3">Explore Module →</a>
          </article>

          <article class="module-card">
            <img
              src="/images/module-4.png"
              alt="Gerak Lurus Berubah Beraturan"
              class="module-image"
            />
            <span class="module-number">04</span>
            <div class="module-icon">↗</div>
            <h3>Gerak Lurus Berubah Beraturan</h3>
            <p>Eksplorasi gerak dengan percepatan konstan.</p>
            <a href="#module-4">Explore Module →</a>
          </article>

        </div>
      </section>

      <section class="features-section" id="features">
        <p class="eyebrow">MORE THAN JUST THEORY</p>
        <h2>Learn by Exploring</h2>

        <div class="feature-grid">
          <div class="feature-card">
            <h3>3D Simulation</h3>
            <p>Amati pergerakan objek dalam lingkungan tiga dimensi.</p>
          </div>

          <div class="feature-card">
            <h3>Interactive Learning</h3>
            <p>Ubah parameter dan amati bagaimana gerak benda berubah.</p>
          </div>

          <div class="feature-card">
            <h3>Physics Laboratory</h3>
            <p>Eksperimen dengan berbagai skenario gerak secara mandiri.</p>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <p>© 2026 Kinematify. Explore the Science of Motion.</p>
    </footer>
  `;
}
