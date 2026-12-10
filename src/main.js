import './style.css'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

document.querySelector('#app').innerHTML = `
  <div style="display:flex; justify-content:center; margin-bottom:0.75rem;">
    <button id="toggle-triptych" class="btn-choice" style="padding:7px 18px; font-size:0.82rem;">
      Cerrar Tríptico
    </button>
  </div>
  <div class="triptych-container">
    <div class="triptych folded" id="main-triptych">
      <!-- PANEL LEFT: Pulso Histórico (con Pergamino) & Brújula Profesional -->
      <div class="panel panel-left">
        <section id="pulso-historico">
          <div class="section-title">
            <span>📜</span>
            <h2>Pulso Histórico</h2>
          </div>
          <p>¿Cómo sobrevivieron? Explora los orígenes sorprendentes de cada profesión.</p>

          <!-- PARCHMENT SCROLL ONLY FOR PULSO HISTÓRICO -->
          <div class="parchment-scroll-widget" id="pulso-parchment">
            <div class="scroll-roller" aria-hidden="true"></div>
            <div class="scroll-seal-wrap">
              <button id="unroll-pulso-btn" class="scroll-seal-btn">
                📜 Desenrollar Pergamino
              </button>
            </div>
            <div class="parchment-sheet">
              <h4>Línea del Tiempo Interactiva</h4>
              <ul>
                <li><strong>S. XVIII:</strong> Inicios del laboratorio.</li>
                <li><strong>S. XIX:</strong> Descubrimiento de la asepsia.</li>
                <li><strong>S. XX:</strong> Revolución tecnológica.</li>
              </ul>

              <div class="parchment-subsection">
                <h4>Taller del tiempo</h4>
                <p style="margin:0 0 6px; font-size:0.84rem;">Cuando tu oficio era magia, guerra o brujería.</p>
                <div class="hourglass-widget" id="taller-hourglass" title="Toca para girar el reloj de arena">
                  <svg class="hourglass-svg" viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="hg-sand-tex" width="6" height="6" patternUnits="userSpaceOnUse">
                        <rect width="6" height="6" fill="#d4af37"/>
                        <circle cx="1.2" cy="1.5" r="0.8" fill="#ffe699"/>
                        <circle cx="4.3" cy="2.1" r="0.7" fill="#9c7216"/>
                        <circle cx="2.7" cy="4.6" r="0.9" fill="#f3c64f"/>
                        <circle cx="5.2" cy="5.0" r="0.6" fill="#7c560c"/>
                      </pattern>
                    </defs>
                    <rect x="10" y="4" width="44" height="6" rx="3" fill="#7a4c22" stroke="#d4af37" stroke-width="1.5"/>
                    <rect x="10" y="70" width="44" height="6" rx="3" fill="#7a4c22" stroke="#d4af37" stroke-width="1.5"/>
                    <path d="M16 10 C16 28, 30 35, 32 40 C34 35, 48 28, 48 10 Z" fill="rgba(0,243,255,0.1)" stroke="#8b5a2b" stroke-width="2"/>
                    <path d="M16 70 C16 52, 30 45, 32 40 C34 45, 48 52, 48 70 Z" fill="rgba(0,243,255,0.1)" stroke="#8b5a2b" stroke-width="2"/>
                    <path class="hg-sand-top" d="M19 13 L45 13 C44 26, 34 33, 32 38 C30 33, 20 26, 19 13 Z" fill="url(#hg-sand-tex)"/>
                    <g>
                      <circle class="hg-grain" cx="32" cy="40" r="1.05" fill="#ffe699" style="--drift:-0.6px; animation-delay:0s"/>
                      <circle class="hg-grain fast" cx="31.3" cy="40" r="0.85" fill="#d4af37" style="--drift:0.7px; animation-delay:-0.18s"/>
                      <circle class="hg-grain slow" cx="32.6" cy="40" r="0.95" fill="#f3c64f" style="--drift:-0.4px; animation-delay:-0.36s"/>
                      <circle class="hg-grain" cx="31.8" cy="40" r="0.8" fill="#9c7216" style="--drift:0.5px; animation-delay:-0.52s"/>
                      <circle class="hg-grain fast" cx="32.2" cy="40" r="1.0" fill="#fff0b3" style="--drift:-0.3px; animation-delay:-0.71s"/>
                      <circle class="hg-grain slow" cx="31.5" cy="40" r="0.75" fill="#d4af37" style="--drift:0.4px; animation-delay:-0.85s"/>
                      <circle class="hg-grain" cx="32.4" cy="40" r="0.85" fill="#f3c64f" style="--drift:-0.8px; animation-delay:-0.29s"/>
                      <circle class="hg-grain fast" cx="32" cy="40" r="0.7" fill="#00f3ff" style="--drift:0.2px; animation-delay:-0.62s"/>
                    </g>
                    <path class="hg-sand-bottom" d="M19 68 L45 68 C42 60, 35 55, 32 54 C29 55, 22 60, 19 68 Z" fill="url(#hg-sand-tex)"/>
                    <g>
                      <circle class="hg-splash" cx="30" cy="56" r="0.75" fill="#ffe699" style="--sx:-3.5px; animation-delay:0s"/>
                      <circle class="hg-splash" cx="34" cy="56" r="0.75" fill="#f3c64f" style="--sx:3.5px; animation-delay:-0.35s"/>
                      <circle class="hg-splash" cx="32" cy="55" r="0.65" fill="#d4af37" style="--sx:1.5px; animation-delay:-0.55s"/>
                    </g>
                  </svg>
                  <div>
                    <strong style="font-size:0.88rem;">Reloj del Tiempo</strong>
                    <div class="hg-sub" style="font-size:0.76rem;">Toca para invertir la arena</div>
                  </div>
                </div>
              </div>

              <div class="parchment-subsection">
                <h4>Aquí los cuentos no cuentan</h4>
                <div class="mito-crystal-box" id="mito-glass" title="Toca para romper el mito">
                  <span class="mito-crystal-word" id="mito-text">MITO</span>
                  <span class="hammer-icon" aria-hidden="true">🔨</span>
                </div>
              </div>

              <button id="roll-pulso-btn" class="parchment-close-btn">Enrollar pergamino</button>
            </div>
            <div class="scroll-roller" aria-hidden="true"></div>
          </div>
        </section>

        <section id="brujula-profesional" style="margin-top: 32px;">
          <div class="section-title">
            <span>🧭</span>
            <h2>Brújula Profesional</h2>
          </div>
          <div class="medical-card">
            <h4>Entrevista Exclusiva · Cantera Gladiolos</h4>
            <p style="margin:0;">"El camino hacia el éxito laboral" — Ex Alumno 2024</p>
          </div>

          <div class="feedback-zone">
            <p style="margin:4px 0;"><strong>¿Quién será el protagonista el mes que viene?</strong></p>
            <button class="btn-choice vote-btn">Expertos Clínicos</button>
            <button class="btn-choice vote-btn">Innovadores Sociales</button>
          </div>

          <div class="erasmus-route" style="margin-top: 18px;">
            <h3>Ruta Erasmus</h3>
            <div class="erasmus-gmap" id="erasmus-map">
              <div class="gmap-ui-badge" id="gmap-status">📍 Tenerife → Elige destino</div>
              <div id="erasmus-leaflet-map"></div>
            </div>
            <div class="erasmus-destinations">
              <button class="dest-chip" data-dest="madrid">🇪🇸 Madrid</button>
              <button class="dest-chip" data-dest="paris">🇫🇷 París</button>
              <button class="dest-chip" data-dest="berlin">🇩🇪 Berlín</button>
              <button class="dest-chip" data-dest="roma">🇮🇹 Roma</button>
              <button class="dest-chip" data-dest="dublin">🇮🇪 Dublín</button>
            </div>
          </div>
        </section>
      </div>

      <!-- PANEL CENTER: Botiquín & Magma Cultural -->
      <div class="panel panel-center">
        <header style="text-align:center; margin-bottom: 24px;">
          <h1 style="font-size: 2.2rem; margin-bottom: 0;">RE-EVOLUCIÓN</h1>
          <p style="color: var(--accent-cyan); margin-top:4px;">Plataforma de Comunicación Interactiva</p>
        </header>

        <section id="botiquin">
          <div class="section-title">
            <span>💊</span>
            <h2>Botiquín del Emprendedor</h2>
          </div>
          <div class="dosis-exito">
            <h3>Dosis de éxito</h3>
            <div style="background:#000; height:90px; border-radius:6px; display:flex; align-items:center; justify-content:center; border:1px dashed var(--accent-cyan);">
              <span>▶ [Píldora Vídeo: Trucos Productividad]</span>
            </div>
          </div>

          <div class="talento-injection" style="margin-top:18px;">
            <h3>Inyección de Talento</h3>
            <div class="medical-card" id="soft-skill-card">
              <p style="margin:4px 0;"><strong>Soft Skill:</strong> Empatía</p>
              <p style="margin:4px 0;"><strong>Prospecto:</strong> Vía de administración: Cerebro</p>
              <p style="margin:4px 0;"><strong>Indicaciones:</strong> Mayor empleabilidad, menos dramas.</p>
            </div>

            <div id="ampolla-interaction" class="icon-active" style="text-align:center; padding:16px; border:1px solid var(--accent-purple); border-radius:10px;">
              <span style="font-size:32px;">🧪</span>
              <p style="margin:6px 0 0;">Toca la ampolla para escuchar el caso real (30s)</p>
            </div>
          </div>

          <div class="test-alergia" style="margin-top:18px;">
            <h3>Test de alergia: Soft Skills</h3>
            <p style="margin:0;">¿Qué haces si un compañero te critica injustamente?</p>
            <button class="btn-choice" id="test-a">A) Le gritas</button>
            <button class="btn-choice" id="test-b">B) Lloras en el baño</button>
            <button class="btn-choice" id="test-c">C) Respiras y dialogas</button>
          </div>
        </section>

        <section id="magma-cultural" style="margin-top:32px;">
          <div class="section-title">
            <span>🌋</span>
            <h2>Magma Cultural</h2>
          </div>
          <p style="margin:0; font-size:0.86rem; color:var(--text-secondary);">Recomendaciones vinculadas a cada familia profesional:</p>
          <div class="culture-grid">
            <!-- Ventana 1: Libro que se abre -->
            <div class="culture-window" id="culture-book" title="Toca para abrir el libro">
              <span class="culture-badge">Familia Sanidad</span>
              <div class="book-stage">
                <div class="book-spread">
                  <div class="book-page book-page-left">
                    <span>Recomendación</span>
                    <strong style="margin-top:2px;">Sanidad</strong>
                  </div>
                  <div class="book-page book-page-right">
                    <span>El gen: una historia íntima</span>
                  </div>
                </div>
                <div class="book-closed-halves" aria-hidden="true">
                  <div class="book-half book-half-left">📖</div>
                  <div class="book-half book-half-right"></div>
                </div>
              </div>
              <h4>Libro del Mes</h4>
              <p style="font-size:11px; margin:0; color:var(--text-secondary);">Toca para abrir</p>
              <div class="culture-rec-detail">
                <strong>"El gen: una historia íntima"</strong> — Genética, ética y laboratorio clínico.
              </div>
            </div>

            <!-- Ventana 2: Cámara de cine rodando -->
            <div class="culture-window" id="culture-movie" title="Toca para ver la película">
              <span class="culture-badge">Familia Serv. Socioculturales</span>
              <svg class="projector-svg" viewBox="0 0 96 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="beamGrad" x1="65" y1="40" x2="95" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#00f3ff" stop-opacity="0.75"/>
                    <stop offset="100%" stop-color="#00f3ff" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <!-- Light beam -->
                <polygon class="projector-beam" points="65,38 95,24 95,56" fill="url(#beamGrad)"/>
                <g class="camera-body-roll">
                  <!-- Top Reels -->
                  <g class="reel-spin">
                    <circle cx="24" cy="19" r="12" fill="#1e293b" stroke="#00f3ff" stroke-width="1.8"/>
                    <circle cx="24" cy="19" r="3" fill="#d4af37"/>
                    <circle cx="24" cy="11" r="2" fill="#050505"/>
                    <circle cx="24" cy="27" r="2" fill="#050505"/>
                    <circle cx="16" cy="19" r="2" fill="#050505"/>
                    <circle cx="32" cy="19" r="2" fill="#050505"/>
                  </g>
                  <g class="reel-spin-fast">
                    <circle cx="50" cy="21" r="10" fill="#1e293b" stroke="#bc13fe" stroke-width="1.8"/>
                    <circle cx="50" cy="21" r="2.5" fill="#d4af37"/>
                    <circle cx="50" cy="14" r="1.7" fill="#050505"/>
                    <circle cx="50" cy="28" r="1.7" fill="#050505"/>
                    <circle cx="43" cy="21" r="1.7" fill="#050505"/>
                    <circle cx="57" cy="21" r="1.7" fill="#050505"/>
                  </g>
                  <!-- Camera Body & Lens -->
                  <rect x="16" y="30" width="40" height="22" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.4"/>
                  <polygon points="56,35 66,31 66,49 56,45" fill="#00f3ff" opacity="0.9"/>
                  <!-- Blinking REC indicator -->
                  <circle class="rec-dot" cx="23" cy="36" r="2.5" fill="#ff0055"/>
                  <text x="28" y="38.5" fill="#ff0055" font-size="6" font-weight="bold">REC</text>
                  <!-- Moving Film Strip -->
                  <line x1="18" y1="46" x2="54" y2="46" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
                  <line class="film-strip-track" x1="18" y1="46" x2="54" y2="46" stroke="#f7d070" stroke-width="2"/>
                </g>
                <!-- Tripod -->
                <line x1="36" y1="52" x2="22" y2="68" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
                <line x1="36" y1="52" x2="36" y2="69" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
                <line x1="36" y1="52" x2="50" y2="68" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <h4>Cine del Mes</h4>
              <p style="font-size:11px; margin:0; color:var(--text-secondary);">Cámara rodando</p>
              <div class="culture-rec-detail">
                <strong>"Gattaca"</strong> — Bioética, superación y futuro profesional.
              </div>
            </div>
          </div>

          <!-- Ventana 3: Opiniones del alumnado -->
          <div class="opinions-window" id="culture-opinions">
            <h4>💬 Ventana de Opiniones</h4>
            <form id="opinion-form" class="opinion-form">
              <div style="display:flex; gap:6px;">
                <select id="opinion-type" class="opinion-select" style="flex:1;">
                  <option value="📖 Libro">📖 Sobre el libro</option>
                  <option value="🎬 Película">🎬 Sobre la película</option>
                </select>
                <input id="opinion-author" class="opinion-input" type="text" placeholder="Tu nombre (opcional)" style="flex:1;" />
              </div>
              <textarea id="opinion-text" class="opinion-textarea" placeholder="Comparte tu opinión sobre lo que has leído o visto..." required></textarea>
              <button type="submit" class="btn-choice" style="padding:7px 10px; font-size:0.78rem;">Publicar opinión</button>
            </form>
            <div class="opinions-list" id="opinions-list">
              <div class="opinion-item">
                <strong>📖 Libro · Laura (2º Lab):</strong> Muy recomendable para entender la genética moderna.
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- PANEL RIGHT: Oxígeno Activo, Alerta Reto, Re-Bobina & FOL -->
      <div class="panel panel-right">
        <section id="oxigeno-activo">
          <div class="section-title">
            <span>🌬️</span>
            <h2>Oxígeno Activo</h2>
          </div>
          <div class="medical-card">
            <h4>SOS Exámenes</h4>
            <p style="margin:0;">🎧 Escuchar Kit de Supervivencia</p>
          </div>
          <h3>Hack del mes</h3>
          <p>Envía tu truco y gana el próximo número.</p>
          <div class="spotify-mock" style="background:#1DB954; color:black; padding:10px; border-radius:20px; text-align:center; font-weight:bold; cursor:pointer;">
            Rincón de Desconexión (Spotify)
          </div>
        </section>

        <section id="alerta-reto" style="margin-top:28px;">
          <div class="alerta-reto">
            <div class="section-title" style="justify-content:center;">
              <span>🚨</span>
              <h2>ALERTA RETO</h2>
            </div>
            <p style="margin:0;">Enigma técnico del mes</p>
            <div id="timer-display">59:59</div>
            <button id="accept-challenge" class="btn-choice" style="border-color:var(--accent-red); color:var(--accent-red); width:100%;">
              ACEPTO EL RETO
            </button>
          </div>
        </section>

        <section id="rebobina" style="margin-top:28px;">
          <h3>Re-bobina: Si te lo perdiste, aquí lo tienes</h3>
          <div style="display:flex; gap:12px; overflow-x:auto; padding-bottom:8px;" id="stories-container">
            <div class="story-circle" data-title="Evento Social" data-content="Resumen de la gala de bienvenida 2024. ¡Increíble asistencia!" style="background-image: linear-gradient(45deg, #00f3ff, #bc13fe)">ES</div>
            <div class="story-circle" data-title="Prácticas" data-content="Nuevos convenios con hospitales internacionales." style="background-image: linear-gradient(45deg, #ff0055, #00f3ff)">PR</div>
            <div class="story-circle" data-title="Innovación" data-content="El laboratorio estrena nueva maquinaria de impresión 3D." style="background-image: linear-gradient(45deg, #bc13fe, #ff0055)">IN</div>
          </div>
        </section>

        <section id="consultorio-fol" style="margin-top:28px;">
          <div class="section-title">
            <span>❓</span>
            <h2>Consultorio FOL</h2>
          </div>
          <div style="background:white; width:76px; height:76px; margin: 0 auto; display:flex; align-items:center; justify-content:center; color:black; font-weight:bold; border-radius:6px; cursor:pointer;" id="qr-mock">[QR]</div>
          <p style="text-align:center; font-size:12px; margin-top:8px;">Buzón anónimo de dudas laborales</p>
        </section>
      </div>
    </div>
  </div>

  <!-- START OVERLAY OUTSIDE 3D CONTAINER (Blade Runner + Matrix Opening) -->
  <div id="start-overlay" class="start-overlay">
    <canvas id="matrix-canvas" class="matrix-canvas" aria-hidden="true"></canvas>
    <div class="br-rain" aria-hidden="true"></div>
    <div class="br-skyline" aria-hidden="true"></div>
    <div class="br-searchlight br-light-1" aria-hidden="true"></div>
    <div class="br-searchlight br-light-2" aria-hidden="true"></div>
    <div class="br-grid" aria-hidden="true"></div>
    <div class="br-scanlines" aria-hidden="true"></div>
    <div class="br-hero-content">
      <h1 class="br-title" id="matrix-title" data-text="RE-EVOLUCIÓN">RE-EVOLUCIÓN</h1>
      <p class="br-subtitle" id="matrix-subtitle" data-text="Plataforma de Comunicación Interactiva del CIFP Los Gladiolos">Plataforma de Comunicación Interactiva del CIFP Los Gladiolos</p>
      <button id="open-triptych" class="btn-choice br-open-btn">
        ABRIR TRÍPTICO
      </button>
    </div>
    <button id="credits-trigger" class="credits-trigger">🎬 Créditos</button>
  </div>

  <!-- MOVIE CREDITS OVERLAY -->
  <div id="credits-overlay" class="credits-overlay">
    <button id="credits-close" class="credits-close">✕ Cerrar</button>
    <div class="credits-viewport">
      <div class="credits-roll" id="credits-roll">
        <h2>RE-EVOLUCIÓN</h2>
        <p style="color:var(--text-secondary); letter-spacing:1.5px;">Plataforma de Comunicación Interactiva<br/>CIFP Los Gladiolos</p>
        <div class="credits-role">Producción</div>
        <div class="credits-name">Eduardo Martínez</div>
        <div class="credits-role">Dirección</div>
        <div class="credits-name">Miren Rodríguez</div>
      </div>
    </div>
  </div>

  <!-- MODAL -->
  <div id="modal" class="modal-overlay">
    <div class="modal-content">
      <span class="close-modal" id="close-modal">&times;</span>
      <h2 id="modal-title" style="margin-bottom:0.75rem;"></h2>
      <div id="modal-body"></div>
    </div>
  </div>
`

// --- LOGIC ---

// 1. Opening the futuristic triptych with button + toggle button
const openBtn = document.getElementById('open-triptych');
const overlay = document.getElementById('start-overlay');
const toggleTriptychBtn = document.getElementById('toggle-triptych');
const triptych = document.getElementById('main-triptych');

function setTriptychOpen(isOpen) {
  triptych.classList.toggle('folded', !isOpen);
  toggleTriptychBtn.textContent = isOpen ? 'Cerrar Tríptico' : 'Abrir Tríptico';
  if (isOpen) {
    setTimeout(() => { erasmusMap.invalidateSize(); }, 1150);
  }
}

openBtn.addEventListener('click', () => {
  overlay.style.opacity = '0';
  setTimeout(() => { overlay.style.display = 'none'; }, 450);
  setTriptychOpen(true);
});

toggleTriptychBtn.addEventListener('click', () => {
  const isCurrentlyFolded = triptych.classList.contains('folded');
  if (isCurrentlyFolded) {
    overlay.style.opacity = '0';
    setTimeout(() => { overlay.style.display = 'none'; }, 450);
    setTriptychOpen(true);
  } else {
    setTriptychOpen(false);
    setTimeout(() => {
      overlay.style.display = 'flex';
      requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        playMatrixTextBuild();
      });
    }, 850);
  }
});

// 1b. Matrix Phosphor-Green Rain & Text Construction
const matrixCanvas = document.getElementById('matrix-canvas');
const matrixCtx = matrixCanvas.getContext('2d');
const matrixChars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let matrixDrops = [];
let matrixFontSize = 16;

function resizeMatrixCanvas() {
  matrixCanvas.width = window.innerWidth;
  matrixCanvas.height = window.innerHeight;
  const cols = Math.max(1, Math.floor(matrixCanvas.width / matrixFontSize));
  matrixDrops = Array.from({ length: cols }, () => Math.floor(Math.random() * -30));
}

resizeMatrixCanvas();
window.addEventListener('resize', resizeMatrixCanvas);

let lastMatrixTick = 0;
function drawMatrixRain(now) {
  requestAnimationFrame(drawMatrixRain);
  if (reducedMotion || overlay.style.display === 'none') return;
  if (now - lastMatrixTick < 48) return;
  lastMatrixTick = now;

  matrixCtx.fillStyle = 'rgba(5, 5, 10, 0.12)';
  matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
  matrixCtx.font = `${matrixFontSize}px monospace`;

  for (let i = 0; i < matrixDrops.length; i++) {
    const ch = matrixChars[Math.floor(Math.random() * matrixChars.length)];
    const x = i * matrixFontSize;
    const y = matrixDrops[i] * matrixFontSize;

    matrixCtx.fillStyle = Math.random() > 0.85 ? '#ccffd9' : '#39ff14';
    matrixCtx.fillText(ch, x, y);

    if (y > matrixCanvas.height && Math.random() > 0.975) {
      matrixDrops[i] = 0;
    }
    matrixDrops[i]++;
  }
}
requestAnimationFrame(drawMatrixRain);

function decodeMatrixText(el, speedMs) {
  const target = el.dataset.text || el.textContent;
  if (reducedMotion) {
    el.textContent = target;
    return;
  }
  let frame = 0;
  const totalSteps = target.length * 2;
  const timer = setInterval(() => {
    const resolved = Math.floor(frame / 2);
    el.innerHTML = target
      .split('')
      .map((char, idx) => {
        if (char === ' ') return ' ';
        if (idx < resolved) return char;
        const g = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        return `<span class="matrix-glyph">${g}</span>`;
      })
      .join('');
    frame++;
    if (frame > totalSteps) {
      clearInterval(timer);
      el.textContent = target;
    }
  }, speedMs);
}

function playMatrixTextBuild() {
  decodeMatrixText(document.getElementById('matrix-title'), 42);
  decodeMatrixText(document.getElementById('matrix-subtitle'), 18);
}

playMatrixTextBuild();

// 2. Pulso Histórico - Unrolling Parchment Scroll
const pulsoParchment = document.getElementById('pulso-parchment');
document.getElementById('unroll-pulso-btn').addEventListener('click', () => {
  pulsoParchment.classList.add('unrolled');
});
document.getElementById('roll-pulso-btn').addEventListener('click', () => {
  pulsoParchment.classList.remove('unrolled');
});

// 2b. Taller del tiempo - Hourglass flip (sand always falls downward)
const tallerHourglass = document.getElementById('taller-hourglass');
tallerHourglass.addEventListener('click', () => {
  if (tallerHourglass.classList.contains('flipping')) return;
  tallerHourglass.classList.add('flipping');
  setTimeout(() => {
    tallerHourglass.classList.remove('flipping');
    tallerHourglass.querySelectorAll('.hg-sand-top, .hg-sand-bottom').forEach(el => {
      el.style.animation = 'none';
      el.getBoundingClientRect();
      el.style.animation = '';
    });
  }, 550);
});

// 3. Mito Glass Shatter
const mitoGlass = document.getElementById('mito-glass');
const mitoText = document.getElementById('mito-text');
mitoGlass.addEventListener('click', () => {
  mitoGlass.classList.add('broken');
  mitoText.textContent = '¡REALIDAD: La sanidad es el motor del futuro!';
});

// 4. Erasmus OpenStreetMap (Leaflet) Flight Animation
const gmapStatus = document.getElementById('gmap-status');
const tenerifeCoords = [28.4636, -16.2518];

const erasmusDestinations = {
  madrid: { name: 'Madrid', coords: [40.4168, -3.7038], info: 'Hospital Universitario' },
  paris: { name: 'París', coords: [48.8566, 2.3522], info: 'Laboratorio Clínico Europeo' },
  berlin: { name: 'Berlín', coords: [52.5200, 13.4050], info: 'Centro de Investigación' },
  roma: { name: 'Roma', coords: [41.9028, 12.4964], info: 'Integración Social' },
  dublin: { name: 'Dublín', coords: [53.3498, -6.2603], info: 'Clínica Internacional' }
};

const erasmusMap = L.map('erasmus-leaflet-map', {
  center: [41.0, -3.0],
  zoom: 3,
  attributionControl: false
});

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18
}).addTo(erasmusMap);

const makePinIcon = (color) => L.divIcon({
  className: '',
  html: `<div class="leaflet-city-pin" style="background:${color};"></div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

L.marker(tenerifeCoords, { icon: makePinIcon('#ea4335') })
  .addTo(erasmusMap)
  .bindTooltip('Tenerife (Origen)');

Object.entries(erasmusDestinations).forEach(([key, dest]) => {
  const m = L.marker(dest.coords, { icon: makePinIcon('#1a73e8') }).addTo(erasmusMap);
  m.bindTooltip(dest.name);
  m.on('click', () => flyToDestination(key));
});

const makePlaneIcon = (deg) => L.divIcon({
  className: 'leaflet-plane-icon',
  html: `<svg width="24" height="24" viewBox="-10 -10 20 20" style="transform:rotate(${deg}deg); filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));"><path d="M0 -8 L2.5 -2 L8 1 L8 3 L2.5 1.5 L2.5 6 L4.5 7.5 L4.5 9 L0 8 L-4.5 9 L-4.5 7.5 L-2.5 6 L-2.5 1.5 L-8 3 L-8 1 L-2.5 -2 Z" fill="#1a73e8" stroke="#ffffff" stroke-width="1"/></svg>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

const planeMarker = L.marker(tenerifeCoords, { icon: makePlaneIcon(35), zIndexOffset: 1000 }).addTo(erasmusMap);
const routeDashed = L.polyline([], { color: '#1a73e8', weight: 2, dashArray: '5 5', opacity: 0.45 }).addTo(erasmusMap);
const routeActive = L.polyline([], { color: '#1a73e8', weight: 3, opacity: 0.95 }).addTo(erasmusMap);

let flightRaf = null;

function flyToDestination(key) {
  const dest = erasmusDestinations[key];
  if (!dest) return;
  if (flightRaf) cancelAnimationFrame(flightRaf);

  document.querySelectorAll('.dest-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.dest === key);
  });

  const [lat0, lng0] = tenerifeCoords;
  const [lat1, lng1] = dest.coords;
  const cLat = (lat0 + lat1) / 2 + 5.5;
  const cLng = (lng0 + lng1) / 2 - 2.5;

  const arcPoints = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const omt = 1 - t;
    arcPoints.push([
      omt * omt * lat0 + 2 * omt * t * cLat + t * t * lat1,
      omt * omt * lng0 + 2 * omt * t * cLng + t * t * lng1
    ]);
  }
  routeDashed.setLatLngs(arcPoints);
  routeActive.setLatLngs([tenerifeCoords]);

  erasmusMap.fitBounds([tenerifeCoords, dest.coords], { padding: [26, 26], maxZoom: 5 });
  gmapStatus.textContent = `✈️ Volando a ${dest.name}...`;

  const duration = 1600;
  const start = performance.now();

  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const omt = 1 - ease;

    const lat = omt * omt * lat0 + 2 * omt * ease * cLat + ease * ease * lat1;
    const lng = omt * omt * lng0 + 2 * omt * ease * cLng + ease * ease * lng1;
    const dLat = 2 * omt * (cLat - lat0) + 2 * ease * (lat1 - cLat);
    const dLng = 2 * omt * (cLng - lng0) + 2 * ease * (lng1 - cLng);
    const bearing = (Math.atan2(dLng, dLat) * 180) / Math.PI;

    planeMarker.setLatLng([lat, lng]);
    planeMarker.setIcon(makePlaneIcon(bearing.toFixed(1)));

    const idx = Math.max(1, Math.floor(ease * (arcPoints.length - 1)));
    routeActive.setLatLngs(arcPoints.slice(0, idx + 1));

    if (t < 1) {
      flightRaf = requestAnimationFrame(step);
    } else {
      routeActive.setLatLngs(arcPoints);
      gmapStatus.textContent = `📍 ${dest.name} · ${dest.info}`;
    }
  }

  flightRaf = requestAnimationFrame(step);
}

document.querySelectorAll('.dest-chip').forEach(el => {
  el.addEventListener('click', () => flyToDestination(el.dataset.dest));
});

// 5. Ampolla Interaction
document.getElementById('ampolla-interaction').addEventListener('click', () => {
  showModal('Audio Prospecto', 'Reproduciendo audio (30s): Simulación realizada por el alumnado sobre soft skills y gestión de crisis en el entorno sanitario.');
});

// 6. Test Alergia
document.getElementById('test-a').addEventListener('click', () => showModal('Test de Alergia', 'Necesitas otra dosis de empatía.'));
document.getElementById('test-b').addEventListener('click', () => showModal('Test de Alergia', 'Necesitas otra dosis: el autocontrol es clave.'));
document.getElementById('test-c').addEventListener('click', () => showModal('Test de Alergia', '¡Resultado óptimo! Saturación de resiliencia al 100%, constantes vitales laborales estables.'));

// 7. Voting feedback
document.querySelectorAll('.vote-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    showModal('Voto registrado', `Has votado por "${btn.textContent}" como protagonista del próximo mes.`);
  });
});

// 8. Countdown Timer & Challenge
const timerDisplay = document.getElementById('timer-display');
let seconds = 3599;
setInterval(() => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  if (seconds > 0) seconds--;
}, 1000);

document.getElementById('accept-challenge').addEventListener('click', () => {
  showModal('Alerta Reto', '¡Reto aceptado! Resuelve el enigma técnico del mes antes de que el cronómetro llegue a 00:00.');
});

// 9. Modal & Stories
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');

function showModal(title, content) {
  modalTitle.textContent = title;
  modalBody.textContent = content;
  modal.style.display = 'flex';
}

function openStoryGallery(story) {
  if (!story || !story.photos || !story.photos.length) return;
  let currentIndex = 0;

  modalTitle.textContent = `📸 ${story.title}`;
  modalBody.innerHTML = `
    <div class="gallery-viewer">
      <p class="gallery-desc">${story.description || ''}</p>
      <div class="gallery-stage">
        <img id="gallery-main-img" class="gallery-main-img" src="${story.photos[0].src}" alt="${story.photos[0].caption || story.title}" />
        <div class="gallery-caption">
          <span id="gallery-caption-text">${story.photos[0].caption || ''}</span>
          <div class="gallery-nav">
            <button type="button" id="gallery-prev" aria-label="Anterior">◀</button>
            <button type="button" id="gallery-next" aria-label="Siguiente">▶</button>
          </div>
        </div>
      </div>
      <div class="gallery-thumbs" id="gallery-thumbs"></div>
    </div>
  `;

  const mainImg = document.getElementById('gallery-main-img');
  const captionText = document.getElementById('gallery-caption-text');
  const thumbsEl = document.getElementById('gallery-thumbs');

  function renderPhoto(idx) {
    currentIndex = (idx + story.photos.length) % story.photos.length;
    const photo = story.photos[currentIndex];
    mainImg.src = photo.src;
    mainImg.alt = photo.caption || story.title;
    captionText.textContent = `${currentIndex + 1}/${story.photos.length} · ${photo.caption || ''}`;
    thumbsEl.querySelectorAll('.gallery-thumb').forEach((t, i) => {
      t.classList.toggle('active', i === currentIndex);
    });
  }

  story.photos.forEach((photo, idx) => {
    const thumb = document.createElement('img');
    thumb.src = photo.src;
    thumb.alt = photo.caption || story.title;
    thumb.className = `gallery-thumb ${idx === 0 ? 'active' : ''}`;
    thumb.addEventListener('click', () => renderPhoto(idx));
    thumbsEl.appendChild(thumb);
  });

  document.getElementById('gallery-prev').addEventListener('click', () => renderPhoto(currentIndex - 1));
  document.getElementById('gallery-next').addEventListener('click', () => renderPhoto(currentIndex + 1));

  renderPhoto(0);
  modal.style.display = 'flex';
}

closeModal.addEventListener('click', () => { modal.style.display = 'none'; });
window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

const storiesContainer = document.getElementById('stories-container');
const fallbackStories = [
  {
    id: 'evento-social',
    code: 'ES',
    title: 'Evento Social',
    description: 'Resumen de la gala de bienvenida 2024.',
    gradient: 'linear-gradient(45deg, #00f3ff, #bc13fe)',
    photos: [{ src: '/stories/evento-1.svg', caption: 'Gala de bienvenida' }]
  },
  {
    id: 'practicas',
    code: 'PR',
    title: 'Prácticas',
    description: 'Nuevos convenios con hospitales internacionales.',
    gradient: 'linear-gradient(45deg, #ff0055, #00f3ff)',
    photos: [{ src: '/stories/practicas-1.svg', caption: 'Laboratorio clínico' }]
  },
  {
    id: 'innovacion',
    code: 'IN',
    title: 'Innovación',
    description: 'Nueva maquinaria de impresión 3D.',
    gradient: 'linear-gradient(45deg, #bc13fe, #ff0055)',
    photos: [{ src: '/stories/innovacion-1.svg', caption: 'Impresión 3D biomédica' }]
  }
];

function renderStoryCircles(stories) {
  storiesContainer.innerHTML = '';
  stories.forEach((story) => {
    const circle = document.createElement('div');
    circle.className = 'story-circle';
    circle.textContent = story.code;
    circle.title = story.title;
    circle.style.backgroundImage = story.gradient || 'linear-gradient(45deg, #00f3ff, #bc13fe)';
    circle.addEventListener('click', () => openStoryGallery(story));
    storiesContainer.appendChild(circle);
  });
}

fetch('/data/stories.json')
  .then((res) => (res.ok ? res.json() : Promise.reject()))
  .then((data) => renderStoryCircles(data.stories || fallbackStories))
  .catch(() => renderStoryCircles(fallbackStories));

// 12. Movie End-Credits Overlay
const creditsOverlay = document.getElementById('credits-overlay');
const creditsRoll = document.getElementById('credits-roll');
document.getElementById('credits-trigger').addEventListener('click', () => {
  creditsRoll.style.animation = 'none';
  creditsRoll.getBoundingClientRect();
  creditsRoll.style.animation = '';
  creditsOverlay.style.display = 'flex';
});
document.getElementById('credits-close').addEventListener('click', () => {
  creditsOverlay.style.display = 'none';
});
creditsOverlay.addEventListener('click', (e) => {
  if (e.target === creditsOverlay) creditsOverlay.style.display = 'none';
});

// 10. QR / Consultorio FOL
document.getElementById('qr-mock').addEventListener('click', () => {
  showModal('Consultorio FOL', 'Has accedido al buzón anónimo. Envía tu consulta sobre contratos, nóminas o derechos laborales a: fol@centro.edu');
});

// 10b. Rincón de Desconexión (Spotify)
document.querySelector('.spotify-mock').addEventListener('click', () => {
  showModal('Rincón de Desconexión · Spotify', 'Lista colaborativa del centro para los cambios de hora. ¡Propón tu canción favorita para el próximo timbre!');
});

// 11. Magma Cultural: Opening Book, Moving Projector & Opinions
document.getElementById('culture-book').addEventListener('click', (e) => {
  e.currentTarget.classList.toggle('open');
});

document.getElementById('culture-movie').addEventListener('click', (e) => {
  e.currentTarget.classList.toggle('open');
});

const opinionForm = document.getElementById('opinion-form');
const opinionsList = document.getElementById('opinions-list');

opinionForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const type = document.getElementById('opinion-type').value;
  const author = document.getElementById('opinion-author').value.trim() || 'Anónimo';
  const text = document.getElementById('opinion-text').value.trim();
  if (!text) return;

  const item = document.createElement('div');
  item.className = 'opinion-item';
  const strong = document.createElement('strong');
  strong.textContent = `${type} · ${author}: `;
  item.appendChild(strong);
  item.appendChild(document.createTextNode(text));
  opinionsList.prepend(item);

  opinionForm.reset();
});
