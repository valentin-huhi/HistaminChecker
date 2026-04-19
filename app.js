/* =========================================================
   HistaminChecker – app.js
   =========================================================

   GOOGLE SPREADSHEET ANBINDUNG
   ─────────────────────────────
   1. Öffne dein Google Spreadsheet
   2. Gehe zu Datei › Freigabe › Im Web veröffentlichen
      → wähle "Gesamtes Dokument" + "Kommagetrennte Werte (.csv)"
      → klicke "Veröffentlichen"
   3. Kopiere die Spreadsheet-ID aus der URL:
      https://docs.google.com/spreadsheets/d/ ***ID*** /edit
   4. Trage die ID unten ein:

   SPALTENSTRUKTUR (Zeile 1 = Kopfzeile, wird übersprungen):
   A: Name           – Bezeichnung des Lebensmittels
   B: Histamin_mg    – Histamingehalt in mg pro 100 g (Zahl)
   C: Kategorie      – z. B. "Fisch", "Gemüse", "Getränke"
   D: Hinweis        – optionaler Hinweis (z. B. "Histaminliberator")

   ========================================================= */

const CONFIG = {
  SHEET_ID: '',   // <-- deine Google Spreadsheet ID eintragen
  SHEET_GID: '0', // Blatt-ID (Standard: '0' = erstes Blatt)
};

/* =========================================================
   BEISPIELDATEN (werden verwendet wenn kein Sheet konfiguriert)
   ========================================================= */
const SAMPLE_DATA = [
  // Fisch & Meeresfrüchte
  { name: 'Thunfisch (Konserve)',   histamin: 168, kategorie: 'Fisch',             hinweis: '' },
  { name: 'Anchovis (Konserve)',    histamin: 200, kategorie: 'Fisch',             hinweis: '' },
  { name: 'Makrele (Konserve)',     histamin: 180, kategorie: 'Fisch',             hinweis: '' },
  { name: 'Hering',                 histamin: 90,  kategorie: 'Fisch',             hinweis: '' },
  { name: 'Sardinen (Konserve)',    histamin: 120, kategorie: 'Fisch',             hinweis: '' },
  { name: 'Frischer Fisch',         histamin: 0.8, kategorie: 'Fisch',             hinweis: 'Nur sehr frisch kaufen' },
  { name: 'Lachs (frisch)',         histamin: 1,   kategorie: 'Fisch',             hinweis: '' },
  { name: 'Garnelen (frisch)',      histamin: 1.5, kategorie: 'Fisch',             hinweis: '' },
  // Wurst & Fleisch
  { name: 'Salami',                 histamin: 125, kategorie: 'Wurst & Fleisch',   hinweis: '' },
  { name: 'Rohschinken',            histamin: 65,  kategorie: 'Wurst & Fleisch',   hinweis: '' },
  { name: 'Pepperoni',              histamin: 100, kategorie: 'Wurst & Fleisch',   hinweis: '' },
  { name: 'Frisches Hähnchen',      histamin: 0.5, kategorie: 'Wurst & Fleisch',   hinweis: '' },
  { name: 'Frisches Rindfleisch',   histamin: 0.5, kategorie: 'Wurst & Fleisch',   hinweis: '' },
  { name: 'Frisches Schweinefleisch', histamin: 0.5, kategorie: 'Wurst & Fleisch', hinweis: '' },
  { name: 'Leberwurst',             histamin: 25,  kategorie: 'Wurst & Fleisch',   hinweis: '' },
  // Käse
  { name: 'Parmesan',               histamin: 400, kategorie: 'Käse',              hinweis: 'Sehr langer Reifegrad' },
  { name: 'Emmentaler',             histamin: 60,  kategorie: 'Käse',              hinweis: '' },
  { name: 'Gouda (jung)',            histamin: 5,   kategorie: 'Käse',              hinweis: '' },
  { name: 'Gouda (gereift)',         histamin: 35,  kategorie: 'Käse',              hinweis: '' },
  { name: 'Camembert',              histamin: 22,  kategorie: 'Käse',              hinweis: '' },
  { name: 'Brie',                   histamin: 18,  kategorie: 'Käse',              hinweis: '' },
  { name: 'Frischkäse',             histamin: 1,   kategorie: 'Käse',              hinweis: '' },
  { name: 'Mozzarella (frisch)',     histamin: 2,   kategorie: 'Käse',              hinweis: '' },
  { name: 'Cheddar (gereift)',       histamin: 80,  kategorie: 'Käse',              hinweis: '' },
  // Getränke
  { name: 'Rotwein',                histamin: 40,  kategorie: 'Getränke',          hinweis: 'Auch Histaminliberator' },
  { name: 'Weißwein',               histamin: 7,   kategorie: 'Getränke',          hinweis: '' },
  { name: 'Champagner / Sekt',      histamin: 15,  kategorie: 'Getränke',          hinweis: '' },
  { name: 'Bier',                   histamin: 10,  kategorie: 'Getränke',          hinweis: '' },
  { name: 'Kaffee',                 histamin: 0.5, kategorie: 'Getränke',          hinweis: 'Histaminliberator' },
  { name: 'Schwarztee',             histamin: 1,   kategorie: 'Getränke',          hinweis: 'Histaminliberator' },
  { name: 'Orangensaft (frisch)',    histamin: 1,   kategorie: 'Getränke',          hinweis: 'Histaminliberator' },
  { name: 'Tomatensaft',            histamin: 18,  kategorie: 'Getränke',          hinweis: 'Histaminliberator' },
  // Gemüse
  { name: 'Spinat',                 histamin: 40,  kategorie: 'Gemüse',            hinweis: '' },
  { name: 'Tomaten',                histamin: 15,  kategorie: 'Gemüse',            hinweis: 'Histaminliberator' },
  { name: 'Sauerkraut',             histamin: 12,  kategorie: 'Gemüse',            hinweis: '' },
  { name: 'Avocado',                histamin: 8,   kategorie: 'Gemüse',            hinweis: 'Histaminliberator' },
  { name: 'Kartoffeln',             histamin: 0.1, kategorie: 'Gemüse',            hinweis: '' },
  { name: 'Brokkoli',               histamin: 0.5, kategorie: 'Gemüse',            hinweis: '' },
  { name: 'Zucchini',               histamin: 0.2, kategorie: 'Gemüse',            hinweis: '' },
  { name: 'Gurke',                  histamin: 0.1, kategorie: 'Gemüse',            hinweis: '' },
  { name: 'Paprika (rot)',           histamin: 2,   kategorie: 'Gemüse',            hinweis: '' },
  { name: 'Aubergine',              histamin: 25,  kategorie: 'Gemüse',            hinweis: '' },
  // Obst
  { name: 'Erdbeeren',              histamin: 1,   kategorie: 'Obst',              hinweis: 'Histaminliberator' },
  { name: 'Bananen',                histamin: 0.3, kategorie: 'Obst',              hinweis: 'Histaminliberator' },
  { name: 'Äpfel',                  histamin: 0.1, kategorie: 'Obst',              hinweis: '' },
  { name: 'Birnen',                 histamin: 0.1, kategorie: 'Obst',              hinweis: '' },
  { name: 'Weintrauben',            histamin: 1.5, kategorie: 'Obst',              hinweis: '' },
  { name: 'Zitrusfrüchte',          histamin: 2,   kategorie: 'Obst',              hinweis: 'Histaminliberator' },
  { name: 'Himbeeren',              histamin: 0.8, kategorie: 'Obst',              hinweis: 'Histaminliberator' },
  { name: 'Kiwi',                   histamin: 1,   kategorie: 'Obst',              hinweis: 'Histaminliberator' },
  { name: 'Mango',                  histamin: 0.5, kategorie: 'Obst',              hinweis: '' },
  { name: 'Ananas',                 histamin: 2,   kategorie: 'Obst',              hinweis: 'Histaminliberator' },
  // Milchprodukte
  { name: 'Frischmilch',            histamin: 0.3, kategorie: 'Milchprodukte',     hinweis: '' },
  { name: 'Joghurt',                histamin: 1,   kategorie: 'Milchprodukte',     hinweis: '' },
  { name: 'Sauerrahm',              histamin: 2,   kategorie: 'Milchprodukte',     hinweis: '' },
  { name: 'Quark',                  histamin: 0.5, kategorie: 'Milchprodukte',     hinweis: '' },
  { name: 'Butter',                 histamin: 0.1, kategorie: 'Milchprodukte',     hinweis: '' },
  { name: 'Eier',                   histamin: 0.5, kategorie: 'Milchprodukte',     hinweis: '' },
  // Getreide & Backwaren
  { name: 'Weißbrot (frisch)',       histamin: 0.5, kategorie: 'Getreide & Backwaren', hinweis: '' },
  { name: 'Vollkornbrot',           histamin: 2,   kategorie: 'Getreide & Backwaren', hinweis: '' },
  { name: 'Reis',                   histamin: 0.1, kategorie: 'Getreide & Backwaren', hinweis: '' },
  { name: 'Pasta (frisch)',          histamin: 0.2, kategorie: 'Getreide & Backwaren', hinweis: '' },
  { name: 'Haferflocken',           histamin: 0.3, kategorie: 'Getreide & Backwaren', hinweis: '' },
  // Gewürze & Saucen
  { name: 'Ketchup',                histamin: 15,  kategorie: 'Gewürze & Saucen',  hinweis: '' },
  { name: 'Sojasauce',              histamin: 50,  kategorie: 'Gewürze & Saucen',  hinweis: '' },
  { name: 'Weinessig',              histamin: 4,   kategorie: 'Gewürze & Saucen',  hinweis: '' },
  { name: 'Senf',                   histamin: 5,   kategorie: 'Gewürze & Saucen',  hinweis: '' },
  { name: 'Mayonnaise',             histamin: 10,  kategorie: 'Gewürze & Saucen',  hinweis: '' },
  { name: 'Worcestershiresauce',    histamin: 45,  kategorie: 'Gewürze & Saucen',  hinweis: '' },
  // Süßwaren
  { name: 'Zartbitterschokolade',   histamin: 3,   kategorie: 'Süßwaren',          hinweis: 'Histaminliberator' },
  { name: 'Vollmilchschokolade',    histamin: 2,   kategorie: 'Süßwaren',          hinweis: 'Histaminliberator' },
  { name: 'Weißschokolade',         histamin: 0.5, kategorie: 'Süßwaren',          hinweis: '' },
];

/* =========================================================
   STATE
   ========================================================= */
let foodData = [];
let currentNeedleAngle = 120; // SVG-Grad: 0 = 3-Uhr-Position
let animationId = null;
let activeIndex = -1;

/* =========================================================
   CSV PARSER
   ========================================================= */
function parseCSV(text) {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];

  const result = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
    const name      = cols[0] || '';
    const histamin  = parseFloat(cols[1]);
    const kategorie = cols[2] || 'Sonstiges';
    const hinweis   = cols[3] || '';

    if (name && !isNaN(histamin)) {
      result.push({ name, histamin, kategorie, hinweis });
    }
  }
  return result;
}

/* =========================================================
   DATA LOADING
   ========================================================= */
async function loadData() {
  const note = document.getElementById('dataNoteEl');

  if (!CONFIG.SHEET_ID) {
    foodData = SAMPLE_DATA;
    note.textContent = 'Beispieldaten aktiv – eigenes Google Sheet in app.js konfigurierbar.';
    return;
  }

  try {
    const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/export?format=csv&gid=${CONFIG.SHEET_GID}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const csv = await res.text();
    foodData = parseCSV(csv);
    if (foodData.length === 0) throw new Error('Keine Daten');
    note.textContent = `${foodData.length} Lebensmittel geladen.`;
  } catch (e) {
    console.warn('Google Sheet konnte nicht geladen werden:', e);
    foodData = SAMPLE_DATA;
    note.textContent = 'Sheet nicht erreichbar – Beispieldaten werden verwendet.';
  }
}

/* =========================================================
   GAUGE MATH
   =========================================================
   SVG-Winkelkonvention: 0° = rechts (3-Uhr), im Uhrzeigersinn.
   Die Skala läuft von 120° (unten-links / 7-Uhr) bis 60°
   (unten-rechts / 5-Uhr) im Uhrzeigersinn über den Scheitelpunkt.
   Gesamtbogen: 300°.
   ========================================================= */

/** Logarithmische Skala 0→100 (%) für mg/100g (max 400 mg) */
function histaminToPercent(mg) {
  if (mg <= 0) return 0;
  const MAX = 400;
  if (mg >= MAX) return 100;
  return (Math.log10(1 + mg) / Math.log10(1 + MAX)) * 100;
}

/** SVG-Winkel für gegebenen Prozentwert */
function percentToAngle(pct) {
  return 120 + (pct / 100) * 300;
}

function getToleranceInfo(pct) {
  if (pct < 20) return { label: 'Gut verträglich',     cls: 'badge-good',     color: '#16a34a' };
  if (pct < 40) return { label: 'Verträglich',         cls: 'badge-ok',       color: '#65a30d' };
  if (pct < 60) return { label: 'Bedingt verträglich', cls: 'badge-moderate', color: '#d97706' };
  if (pct < 80) return { label: 'Wenig verträglich',   cls: 'badge-bad',      color: '#ea580c' };
  return           { label: 'Nicht verträglich',   cls: 'badge-critical', color: '#dc2626' };
}

/* =========================================================
   SVG GAUGE BUILDER
   ========================================================= */
function toCart(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function arcD(cx, cy, r, fromDeg, toDeg) {
  const s = toCart(cx, cy, r, fromDeg);
  const e = toCart(cx, cy, r, toDeg);
  // 60°-Bogen → large-arc = 0, clockwise = 1
  return `M ${s.x.toFixed(3)} ${s.y.toFixed(3)} A ${r} ${r} 0 0 1 ${e.x.toFixed(3)} ${e.y.toFixed(3)}`;
}

function buildGaugeSVG() {
  const CX = 150, CY = 133, R = 108, SW = 17;
  const SEGMENTS = [
    { from: 120, to: 180, color: '#22c55e' },
    { from: 180, to: 240, color: '#84cc16' },
    { from: 240, to: 300, color: '#f59e0b' },
    { from: 300, to: 360, color: '#f97316' },
    { from:   0, to:  60, color: '#ef4444' },
  ];

  const segPaths = SEGMENTS.map(s =>
    `<path d="${arcD(CX, CY, R, s.from, s.to)}" stroke="${s.color}" stroke-width="${SW}" fill="none" stroke-linecap="butt" />`
  ).join('\n    ');

  // Tick-Linien an Skalenenden und Mitte (270°)
  const ticks = [120, 270, 60].map(a => {
    const inner = toCart(CX, CY, R - SW / 2 - 4, a);
    const outer = toCart(CX, CY, R + SW / 2 + 4, a);
    return `<line x1="${inner.x.toFixed(2)}" y1="${inner.y.toFixed(2)}" x2="${outer.x.toFixed(2)}" y2="${outer.y.toFixed(2)}" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/>`;
  }).join('\n    ');

  // Nadel-Grundform zeigt nach rechts (0°/3-Uhr); wird per transform rotiert
  const NL = 90, NB = 14; // Nadellänge, Nadelrücken
  const needlePoints = `${(CX + NL).toFixed(2)},${CY} ${CX},${(CY - 4).toFixed(2)} ${(CX - NB).toFixed(2)},${CY} ${CX},${(CY + 4).toFixed(2)}`;

  return `<svg id="gaugeSvg" class="gauge-svg" viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Histamin-Tachometer">
    <!-- Arc-Segmente -->
    ${segPaths}
    <!-- Tick-Marken -->
    ${ticks}
    <!-- Nadel -->
    <g id="gaugeNeedle" transform="rotate(120 ${CX} ${CY})">
      <polygon points="${needlePoints}" fill="#1e293b"/>
    </g>
    <!-- Mittelpunkt -->
    <circle cx="${CX}" cy="${CY}" r="11" fill="#1e293b"/>
    <circle cx="${CX}" cy="${CY}" r="5"  fill="#f8fafc"/>
  </svg>`;
}

/* =========================================================
   NEEDLE ANIMATION
   ========================================================= */
function animateNeedle(targetAngle) {
  if (animationId) cancelAnimationFrame(animationId);

  const CX = 150, CY = 133;
  const needle = document.getElementById('gaugeNeedle');
  if (!needle) return;

  const fromAngle = currentNeedleAngle;
  const startTime = performance.now();
  const duration  = 900;

  // Easing: ease-out mit leichtem Overshooting
  function easeOutBack(t) {
    const c1 = 1.4;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function tick(now) {
    const raw = Math.min((now - startTime) / duration, 1);
    const t   = easeOutBack(raw);
    const angle = fromAngle + (targetAngle - fromAngle) * t;
    needle.setAttribute('transform', `rotate(${angle.toFixed(3)} ${CX} ${CY})`);
    if (raw < 1) {
      animationId = requestAnimationFrame(tick);
    } else {
      currentNeedleAngle = targetAngle;
      animationId = null;
    }
  }

  animationId = requestAnimationFrame(tick);
}

/* =========================================================
   RESULT RENDERING
   ========================================================= */
function renderResult(food) {
  const pct  = histaminToPercent(food.histamin);
  const tol  = getToleranceInfo(pct);
  const angle = percentToAngle(pct);

  const isLiberator = food.hinweis &&
    food.hinweis.toLowerCase().includes('histaminliberator');

  const mgLabel = food.histamin < 1
    ? `< 1`
    : food.histamin.toFixed(food.histamin < 10 ? 1 : 0);

  const noteHtml = food.hinweis && !isLiberator
    ? `<div class="result-note">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        ${escHtml(food.hinweis)}
      </div>`
    : '';

  const liberatorHtml = isLiberator
    ? `<div class="liberator-badge">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" width="13" height="13" aria-hidden="true">
          <path d="M8 2 L8 9 M8 11 L8 13" stroke-linecap="round"/>
        </svg>
        Histaminliberator
      </div>`
    : '';

  const html = `
    <div class="result-card">
      <div class="result-card-header">
        <h2 class="result-food-name">${escHtml(food.name)}</h2>
        ${food.kategorie ? `<span class="result-cat-tag">${escHtml(food.kategorie)}</span>` : ''}
      </div>

      <div class="gauge-container">
        ${buildGaugeSVG()}
      </div>

      <div class="gauge-scale-labels">
        <span>gut</span>
        <span>mäßig</span>
        <span>kritisch</span>
      </div>

      <div class="result-card-footer">
        <div class="result-value-row">
          <span class="result-mg">${mgLabel}<span>mg / 100 g</span></span>
          <span class="tolerance-badge ${tol.cls}">${tol.label}</span>
        </div>
        ${liberatorHtml ? `<div class="result-divider"></div>${liberatorHtml}` : ''}
        ${noteHtml ? `<div class="result-divider"></div>${noteHtml}` : ''}
      </div>
    </div>`;

  const section = document.getElementById('resultSection');
  section.innerHTML = html;

  // Nadel nach dem Rendern animieren
  currentNeedleAngle = 120; // Reset-Position (Startwert = 0%)
  requestAnimationFrame(() => animateNeedle(angle));
}

function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* =========================================================
   FUZZY SEARCH & AUTOCOMPLETE
   ========================================================= */
function highlight(text, query) {
  if (!query) return escHtml(text);
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return escHtml(text);
  return (
    escHtml(text.slice(0, idx)) +
    `<em>${escHtml(text.slice(idx, idx + query.length))}</em>` +
    escHtml(text.slice(idx + query.length))
  );
}

function getMatches(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return foodData
    .filter(f => f.name.toLowerCase().includes(q))
    .sort((a, b) => {
      const ai = a.name.toLowerCase().indexOf(q);
      const bi = b.name.toLowerCase().indexOf(q);
      return ai - bi || a.name.localeCompare(b.name, 'de');
    })
    .slice(0, 10);
}

function setupSearch() {
  const input      = document.getElementById('searchInput');
  const list       = document.getElementById('autocompleteList');
  const clearBtn   = document.getElementById('clearBtn');
  const container  = document.getElementById('searchContainer');

  let matches = [];

  function openList(items, query) {
    if (items.length === 0) { closeList(); return; }
    matches = items;
    activeIndex = -1;
    list.innerHTML = items.map((f, i) =>
      `<li class="autocomplete-item" role="option" data-index="${i}" id="ac-opt-${i}" aria-selected="false">
        <span class="autocomplete-item-name">${highlight(f.name, query)}</span>
        ${f.kategorie ? `<span class="autocomplete-item-cat">${escHtml(f.kategorie)}</span>` : ''}
      </li>`
    ).join('');
    list.classList.add('open');
    input.setAttribute('aria-expanded', 'true');
  }

  function closeList() {
    list.classList.remove('open');
    list.innerHTML = '';
    input.setAttribute('aria-expanded', 'false');
    activeIndex = -1;
    matches = [];
  }

  function selectItem(index) {
    const food = matches[index];
    if (!food) return;
    input.value = food.name;
    clearBtn.hidden = false;
    closeList();
    renderResult(food);
  }

  function setActive(idx) {
    const items = list.querySelectorAll('.autocomplete-item');
    items.forEach(el => el.classList.remove('active'));
    activeIndex = idx;
    if (idx >= 0 && idx < items.length) {
      items[idx].classList.add('active');
      items[idx].scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', `ac-opt-${idx}`);
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  input.addEventListener('input', () => {
    const q = input.value;
    clearBtn.hidden = !q;
    if (!q) { closeList(); return; }
    openList(getMatches(q), q);
  });

  input.addEventListener('keydown', (e) => {
    if (!list.classList.contains('open')) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(Math.min(activeIndex + 1, matches.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(Math.max(activeIndex - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0) selectItem(activeIndex);
      else if (matches.length > 0) selectItem(0);
    } else if (e.key === 'Escape') {
      closeList();
      input.blur();
    }
  });

  list.addEventListener('mousedown', (e) => {
    const item = e.target.closest('.autocomplete-item');
    if (!item) return;
    e.preventDefault();
    selectItem(Number(item.dataset.index));
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.hidden = true;
    closeList();
    document.getElementById('resultSection').innerHTML = '';
    currentNeedleAngle = 120;
    input.focus();
  });

  // Schließen bei Klick außerhalb
  document.addEventListener('mousedown', (e) => {
    if (!container.contains(e.target)) closeList();
  });

  input.focus();
}

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  setupSearch();
});
