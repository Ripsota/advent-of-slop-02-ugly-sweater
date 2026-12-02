import './style.css';
import {
  CANVAS_H,
  CANVAS_W,
  exportSweaterPng,
  hitTestDecoration,
  renderSweaterScene,
} from './renderer/sweater';
import { getThemeById, MOVIE_THEMES } from './themes';
import type {
  BandSlotId,
  CharacterPattern,
  MovieTheme,
  MovieThemeId,
  PlacedDecoration,
  SweaterState,
} from './types';
import { getGuidePortraitSvg } from './ui/guidePortraits';

const BAND_SLOTS: Array<{ id: BandSlotId; label: string }> = [
  { id: 'chest', label: 'Chest Hero' },
  { id: 'yoke', label: 'Top Yoke' },
  { id: 'waist', label: 'Waist Band' },
  { id: 'sleeves', label: 'Sleeves' },
];

const DROP_SPOTS: Array<[number, number]> = [
  [0.5, 0.42],
  [0.37, 0.34],
  [0.63, 0.34],
  [0.38, 0.62],
  [0.62, 0.62],
  [0.5, 0.25],
  [0.2, 0.38],
  [0.8, 0.38],
  [0.5, 0.72],
];

const appEl = document.querySelector<HTMLElement>('#app');
if (!appEl) throw new Error('Missing #app in index.html');
const root: HTMLElement = appEl;

const state: SweaterState = {
  themeId: null,
  paletteIndex: 0,
  bands: {
    yoke: null,
    chest: null,
    waist: null,
    sleeves: null,
  },
  decorations: [],
  selectedUid: null,
  lightsOn: false,
  pomPomsOn: false,
  tinselOn: false,
  snowOn: true,
  uglyTitle: 'Blank Wool',
};

let activeBandSlot: BandSlotId = 'chest';
let guideSpeech = '';
let roastIndex = 0;
let uidCounter = 1;
let animHandle: number | null = null;
let canvasEl: HTMLCanvasElement | null = null;

let dragState: {
  uid: string;
  offsetX: number;
  offsetY: number;
  moved: boolean;
} | null = null;

function nextUid(): string {
  uidCounter += 1;
  return `dec-${uidCounter}`;
}

function getSelectedDecoration(): PlacedDecoration | null {
  if (!state.selectedUid) return null;
  return state.decorations.find((d) => d.uid === state.selectedUid) ?? null;
}

function countActiveBands(): number {
  return Object.values(state.bands).filter(Boolean).length;
}

function computeUglyScore(): { score: number; label: string } {
  const bands = countActiveBands();
  const decs = state.decorations.length;
  let score = 10 + bands * 14 + decs * 9;
  if (state.lightsOn) score += 16;
  if (state.pomPomsOn) score += 12;
  if (state.tinselOn) score += 12;
  score = Math.min(100, score);

  let label = 'Dangerously Tasteful';
  if (score >= 90) label = 'Certified Holiday Felony';
  else if (score >= 70) label = "Aunt Linda's Worst Envy";
  else if (score >= 50) label = 'HR Violation at the Office Party';
  else if (score >= 30) label = 'Mildly Tacky Warm-Up';
  return { score, label };
}

function getCurrentInstruction(theme: MovieTheme): string {
  if (countActiveBands() === 0) {
    return theme.guide.instructions.needPattern;
  }
  if (state.decorations.length === 0) {
    return theme.guide.instructions.needDecoration;
  }
  return theme.guide.instructions.readyToShine;
}

function selectTheme(themeId: MovieThemeId): void {
  const theme = getThemeById(themeId);
  if (!theme) return;
  state.themeId = themeId;
  state.paletteIndex = 0;
  state.bands = { yoke: null, chest: null, waist: null, sleeves: null };
  state.decorations = [];
  state.selectedUid = null;
  activeBandSlot = 'chest';
  roastIndex = 0;
  guideSpeech = theme.guide.intro;
  renderApp();
}

function renderPatternMiniCanvas(pattern: CharacterPattern, baseColor: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  const rows = pattern.grid.length;
  const cols = pattern.grid[0]?.length ?? 14;
  const cell = 3;
  c.width = cols * cell;
  c.height = rows * cell;
  c.className = 'pattern-thumb';
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, c.width, c.height);
  for (let r = 0; r < rows; r++) {
    const rowStr = pattern.grid[r];
    if (!rowStr) continue;
    for (let col = 0; col < cols; col++) {
      const ch = rowStr[col];
      const fill = ch && ch !== '.' ? pattern.colors[ch] : undefined;
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fillRect(col * cell, r * cell, cell, cell);
      }
    }
  }
  return c;
}

function addDecoration(defId: string): void {
  const theme = getThemeById(state.themeId);
  if (!theme) return;
  const def = theme.decorations.find((d) => d.id === defId);
  if (!def) return;

  const spot = DROP_SPOTS[state.decorations.length % DROP_SPOTS.length] ?? [0.5, 0.45];
  const jitterX = (Math.random() - 0.5) * 0.04;
  const jitterY = (Math.random() - 0.5) * 0.03;

  const item: PlacedDecoration = {
    uid: nextUid(),
    defId: def.id,
    x: Math.min(0.84, Math.max(0.16, spot[0] + jitterX)),
    y: Math.min(0.8, Math.max(0.2, spot[1] + jitterY)),
    scale: def.defaultScale,
    rotation: (Math.random() - 0.5) * 0.22,
    variant: 0,
  };
  state.decorations.push(item);
  state.selectedUid = item.uid;
  guideSpeech = def.quip;
  renderApp();
}

function randomizeSweater(): void {
  const theme = getThemeById(state.themeId);
  if (!theme) return;

  state.paletteIndex = Math.floor(Math.random() * theme.palettes.length);
  const pickPattern = (): string | null =>
    theme.patterns[Math.floor(Math.random() * theme.patterns.length)]?.id ?? null;

  state.bands = {
    chest: pickPattern(),
    yoke: pickPattern(),
    waist: pickPattern(),
    sleeves: Math.random() > 0.25 ? pickPattern() : null,
  };

  state.decorations = [];
  const count = 4 + Math.floor(Math.random() * 3);
  const shuffled = [...theme.decorations].sort(() => Math.random() - 0.5);
  for (let i = 0; i < count; i++) {
    const def = shuffled[i % shuffled.length];
    if (!def) continue;
    const spot = DROP_SPOTS[i % DROP_SPOTS.length] ?? [0.5, 0.45];
    state.decorations.push({
      uid: nextUid(),
      defId: def.id,
      x: spot[0] + (Math.random() - 0.5) * 0.04,
      y: spot[1] + (Math.random() - 0.5) * 0.03,
      scale: def.defaultScale * (0.9 + Math.random() * 0.22),
      rotation: (Math.random() - 0.5) * 0.3,
      variant: i,
    });
  }

  state.selectedUid = null;
  state.lightsOn = true;
  state.pomPomsOn = Math.random() > 0.25;
  state.tinselOn = Math.random() > 0.3;
  guideSpeech = theme.guide.onRandomize;
  renderApp();
}

function clearSweater(): void {
  const theme = getThemeById(state.themeId);
  if (!theme) return;
  state.bands = { yoke: null, chest: null, waist: null, sleeves: null };
  state.decorations = [];
  state.selectedUid = null;
  state.lightsOn = false;
  state.pomPomsOn = false;
  state.tinselOn = false;
  guideSpeech = 'Back to bare wool! Start fresh with Step 1 on the left.';
  renderApp();
}

function toCanvasCoords(clientX: number, clientY: number): { x: number; y: number } {
  if (!canvasEl) return { x: 0, y: 0 };
  const rect = canvasEl.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * CANVAS_W,
    y: ((clientY - rect.top) / rect.height) * CANVAS_H,
  };
}

function attachCanvasEvents(canvas: HTMLCanvasElement): void {
  canvas.addEventListener('pointerdown', (e) => {
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);
    const hit = hitTestDecoration(state.decorations, x, y);
    if (hit) {
      canvas.setPointerCapture(e.pointerId);
      state.selectedUid = hit.uid;
      dragState = {
        uid: hit.uid,
        offsetX: hit.x * CANVAS_W - x,
        offsetY: hit.y * CANVAS_H - y,
        moved: false,
      };
      renderApp();
    } else if (state.selectedUid !== null) {
      state.selectedUid = null;
      renderApp();
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragState) {
      const { x, y } = toCanvasCoords(e.clientX, e.clientY);
      const hit = hitTestDecoration(state.decorations, x, y);
      canvas.style.cursor = hit ? 'grab' : 'default';
      return;
    }
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);
    const item = state.decorations.find((d) => d.uid === dragState?.uid);
    if (!item) return;

    const nx = Math.min(0.9, Math.max(0.1, (x + dragState.offsetX) / CANVAS_W));
    const ny = Math.min(0.86, Math.max(0.16, (y + dragState.offsetY) / CANVAS_H));
    if (Math.hypot(nx - item.x, ny - item.y) > 0.004) {
      dragState.moved = true;
    }
    item.x = nx;
    item.y = ny;
    canvas.style.cursor = 'grabbing';
  });

  const endDrag = () => {
    if (!dragState) return;
    const item = state.decorations.find((d) => d.uid === dragState?.uid);
    if (item && !dragState.moved && item.defId === 'cue-card-prop') {
      item.variant = (item.variant + 1) % 4;
      guideSpeech = 'Flipped the cue card! Very romantic, very passive-aggressive.';
      renderApp();
    }
    dragState = null;
  };

  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
}

function startRenderLoop(): void {
  if (animHandle !== null) cancelAnimationFrame(animHandle);
  const tick = (now: number) => {
    if (canvasEl) {
      const ctx = canvasEl.getContext('2d');
      if (ctx) {
        const theme = getThemeById(state.themeId);
        renderSweaterScene(ctx, theme, state, now, { showSelection: true });
      }
    }
    animHandle = requestAnimationFrame(tick);
  };
  animHandle = requestAnimationFrame(tick);
}

function renderLanding(): void {
  root.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'landing-shell';

  const hero = document.createElement('header');
  hero.className = 'landing-hero';
  hero.innerHTML = `
    <div class="eyebrow">POP-CULTURE HOLIDAY KNITWEAR STUDIO</div>
    <h1>Ugly Sweater Slop-Shop</h1>
    <p class="hero-sub">
      <strong>Step 1:</strong> Choose one of 5 Christmas movie themes below. Your movie character guide will walk you through weaving character knit patterns and pinning chaotic props onto the sweater.
    </p>
  `;
  shell.appendChild(hero);

  const grid = document.createElement('section');
  grid.className = 'theme-grid';

  for (const theme of MOVIE_THEMES) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'theme-card';
    card.style.setProperty('--theme-accent', theme.badgeColor);

    const pal = theme.palettes[0];
    if (!pal) continue;
    card.innerHTML = `
      <div class="theme-card-top">
        <div class="guide-mini-avatar">${getGuidePortraitSvg(theme.id)}</div>
        <div>
          <span class="movie-year">${theme.year}</span>
          <h2>${theme.title}</h2>
          <p class="guide-tag">Guide: ${theme.guide.characterName}</p>
        </div>
      </div>
      <p class="theme-tagline">${theme.tagline}</p>
      <div class="theme-swatches">
        <span style="background:${pal.base}"></span>
        <span style="background:${pal.trim}"></span>
        <span style="background:${pal.stripe}"></span>
        <span style="background:${pal.accent}"></span>
      </div>
      <p class="theme-preview-quote">"${theme.guide.roasts[0]}"</p>
      <span class="theme-cta">Design ${theme.title} Sweater →</span>
    `;
    card.addEventListener('click', () => selectTheme(theme.id));
    grid.appendChild(card);
  }

  shell.appendChild(grid);
  root.appendChild(shell);
}

function renderStudio(theme: MovieTheme): void {
  root.innerHTML = '';
  const palette = theme.palettes[state.paletteIndex] ?? theme.palettes[0];
  const baseColor = palette?.base ?? '#2c3e50';
  const ugly = computeUglyScore();
  const selected = getSelectedDecoration();

  const studio = document.createElement('div');
  studio.className = 'studio-shell';

  // Top bar with theme switcher + ugly meter
  const topbar = document.createElement('header');
  topbar.className = 'studio-topbar';

  const brand = document.createElement('div');
  brand.className = 'topbar-brand';
  brand.innerHTML = `
    <span class="brand-kicker">UGLY SWEATER GENERATOR</span>
    <strong>${theme.title}</strong>
  `;
  topbar.appendChild(brand);

  const switcher = document.createElement('nav');
  switcher.className = 'theme-switcher';
  switcher.setAttribute('aria-label', 'Movie themes');
  for (const t of MOVIE_THEMES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `switch-pill ${t.id === theme.id ? 'active' : ''}`;
    btn.textContent = t.title;
    btn.addEventListener('click', () => selectTheme(t.id));
    switcher.appendChild(btn);
  }
  topbar.appendChild(switcher);

  const meter = document.createElement('div');
  meter.className = 'ugly-meter';
  meter.innerHTML = `
    <div class="meter-head">
      <span>TACKY METER</span>
      <strong>${ugly.score}%</strong>
    </div>
    <div class="meter-track"><div class="meter-fill" style="width:${ugly.score}%"></div></div>
    <span class="meter-verdict">${ugly.label}</span>
  `;
  topbar.appendChild(meter);

  studio.appendChild(topbar);

  // Main 3-column workbench
  const workspace = document.createElement('div');
  workspace.className = 'studio-workspace';

  // ── LEFT PANEL: Yarn Colors & Character Knit Patterns ──────
  const leftPanel = document.createElement('aside');
  leftPanel.className = 'panel left-panel';

  const colorSection = document.createElement('section');
  colorSection.className = 'panel-card';
  colorSection.innerHTML = `<h2 class="panel-title">1. Yarn Colorway</h2>`;
  const palList = document.createElement('div');
  palList.className = 'palette-list';
  theme.palettes.forEach((pal, idx) => {
    const pbtn = document.createElement('button');
    pbtn.type = 'button';
    pbtn.className = `palette-btn ${idx === state.paletteIndex ? 'active' : ''}`;
    pbtn.innerHTML = `
      <span class="pal-dots">
        <i style="background:${pal.base}"></i>
        <i style="background:${pal.trim}"></i>
        <i style="background:${pal.stripe}"></i>
      </span>
      <span>${pal.name}</span>
    `;
    pbtn.addEventListener('click', () => {
      state.paletteIndex = idx;
      guideSpeech = `Switched yarn to "${pal.name}". Very festive, very questionable.`;
      renderApp();
    });
    palList.appendChild(pbtn);
  });
  colorSection.appendChild(palList);
  leftPanel.appendChild(colorSection);

  const patternSection = document.createElement('section');
  patternSection.className = 'panel-card';
  patternSection.innerHTML = `
    <div class="panel-header-row">
      <h2 class="panel-title">2. Character Knit Patterns</h2>
      <button type="button" class="mini-clear-btn" id="clear-band-btn">Clear Zone</button>
    </div>
    <p class="panel-hint">Pick a sweater zone, then click a character pattern to knit it in.</p>
  `;

  const slotTabs = document.createElement('div');
  slotTabs.className = 'slot-tabs';
  for (const slot of BAND_SLOTS) {
    const hasPat = state.bands[slot.id] !== null;
    const tbtn = document.createElement('button');
    tbtn.type = 'button';
    tbtn.className = `slot-tab ${activeBandSlot === slot.id ? 'active' : ''} ${hasPat ? 'filled' : ''}`;
    tbtn.textContent = hasPat ? `${slot.label} ✓` : slot.label;
    tbtn.addEventListener('click', () => {
      activeBandSlot = slot.id;
      renderApp();
    });
    slotTabs.appendChild(tbtn);
  }
  patternSection.appendChild(slotTabs);

  const patGrid = document.createElement('div');
  patGrid.className = 'pattern-list';
  for (const pat of theme.patterns) {
    const isActive = state.bands[activeBandSlot] === pat.id;
    const pCard = document.createElement('button');
    pCard.type = 'button';
    pCard.className = `pattern-btn ${isActive ? 'active' : ''}`;
    const thumb = renderPatternMiniCanvas(pat, baseColor);
    pCard.appendChild(thumb);
    const meta = document.createElement('div');
    meta.className = 'pattern-meta';
    meta.innerHTML = `<strong>${pat.name}</strong><span>${pat.subtitle}</span>`;
    pCard.appendChild(meta);

    pCard.addEventListener('click', () => {
      state.bands[activeBandSlot] = isActive ? null : pat.id;
      guideSpeech = isActive
        ? `Ripped out ${pat.name} from the ${activeBandSlot}.`
        : pat.quip;
      renderApp();
    });
    patGrid.appendChild(pCard);
  }
  patternSection.appendChild(patGrid);
  leftPanel.appendChild(patternSection);

  // ── CENTER STAGE: Interactive Sweater Canvas & Flair Bar ───
  const centerStage = document.createElement('section');
  centerStage.className = 'center-stage';

  const stageWrap = document.createElement('div');
  stageWrap.className = 'canvas-wrap';

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  canvas.className = 'sweater-canvas';
  canvas.setAttribute('aria-label', `${theme.title} ugly sweater preview canvas`);
  canvasEl = canvas;
  attachCanvasEvents(canvas);
  stageWrap.appendChild(canvas);

  if (selected) {
    const selBar = document.createElement('div');
    selBar.className = 'selection-toolbar';
    const def = theme.decorations.find((d) => d.id === selected.defId);
    selBar.innerHTML = `
      <span class="sel-name">${def?.icon ?? '✨'} ${def?.name ?? 'Patch'}</span>
      <button type="button" data-act="smaller" title="Smaller">－</button>
      <button type="button" data-act="larger" title="Larger">＋</button>
      <button type="button" data-act="tilt-l" title="Tilt left">↺</button>
      <button type="button" data-act="tilt-r" title="Tilt right">↻</button>
      ${
        selected.defId === 'cue-card-prop'
          ? '<button type="button" data-act="flip-card">Flip Text</button>'
          : ''
      }
      <button type="button" data-act="remove" class="danger">Remove</button>
    `;
    selBar.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest('button');
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === 'smaller') selected.scale = Math.max(0.55, selected.scale - 0.12);
      if (act === 'larger') selected.scale = Math.min(1.65, selected.scale + 0.12);
      if (act === 'tilt-l') selected.rotation -= 0.18;
      if (act === 'tilt-r') selected.rotation += 0.18;
      if (act === 'flip-card') {
        selected.variant = (selected.variant + 1) % 4;
        guideSpeech = 'New cue card message! Still wildly unannounced at the front door.';
      }
      if (act === 'remove') {
        state.decorations = state.decorations.filter((d) => d.uid !== selected.uid);
        state.selectedUid = null;
      }
      renderApp();
    });
    stageWrap.appendChild(selBar);
  } else if (state.decorations.length > 0) {
    const tip = document.createElement('div');
    tip.className = 'canvas-drag-tip';
    tip.textContent = 'Drag decorations on the sweater to rearrange • Click one to resize/tilt';
    stageWrap.appendChild(tip);
  }

  centerStage.appendChild(stageWrap);

  // Tacky Flair & Action Bar
  const flairBar = document.createElement('div');
  flairBar.className = 'flair-bar';
  flairBar.innerHTML = `
    <button type="button" class="flair-btn ${state.lightsOn ? 'on' : ''}" data-flair="lights">💡 Blinking Lights</button>
    <button type="button" class="flair-btn ${state.pomPomsOn ? 'on' : ''}" data-flair="poms">🧶 Pom-Poms</button>
    <button type="button" class="flair-btn ${state.tinselOn ? 'on' : ''}" data-flair="tinsel">✨ Tinsel</button>
    <button type="button" class="flair-btn ${state.snowOn ? 'on' : ''}" data-flair="snow">❄️ Snow</button>
    <button type="button" class="action-btn accent" data-flair="random">🎲 Make It Worse!</button>
    <button type="button" class="action-btn" data-flair="clear">🧹 Reset</button>
    <button type="button" class="action-btn export" data-flair="export">📸 Download PNG</button>
  `;
  flairBar.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button');
    if (!btn) return;
    const flair = btn.dataset.flair;
    if (flair === 'lights') {
      state.lightsOn = !state.lightsOn;
      guideSpeech = state.lightsOn ? theme.guide.onLightsOn : theme.guide.onLightsOff;
      renderApp();
    } else if (flair === 'poms') {
      state.pomPomsOn = !state.pomPomsOn;
      if (state.pomPomsOn) guideSpeech = theme.guide.onPomPomsOn;
      renderApp();
    } else if (flair === 'tinsel') {
      state.tinselOn = !state.tinselOn;
      if (state.tinselOn) guideSpeech = theme.guide.onTinselOn;
      renderApp();
    } else if (flair === 'snow') {
      state.snowOn = !state.snowOn;
      renderApp();
    } else if (flair === 'random') {
      randomizeSweater();
    } else if (flair === 'clear') {
      clearSweater();
    } else if (flair === 'export') {
      guideSpeech = theme.guide.onExport;
      exportSweaterPng(theme, state, `${ugly.score}% TACKY — ${ugly.label.toUpperCase()}`);
      renderApp();
    }
  });
  centerStage.appendChild(flairBar);

  // ── RIGHT PANEL: Character Guide & Movie Decorations ───────
  const rightPanel = document.createElement('aside');
  rightPanel.className = 'panel right-panel';

  const guideCard = document.createElement('section');
  guideCard.className = 'panel-card guide-card';
  const stepDone1 = true;
  const stepDone2 = countActiveBands() > 0;
  const stepDone3 = state.decorations.length > 0;

  guideCard.innerHTML = `
    <div class="guide-header">
      <div class="guide-avatar">${getGuidePortraitSvg(theme.id)}</div>
      <div class="guide-id">
        <span class="guide-badge">MOVIE GUIDE</span>
        <h2>${theme.guide.characterName}</h2>
        <p>${theme.guide.roleTitle}</p>
      </div>
    </div>
    <div class="guide-checklist">
      <span class="${stepDone1 ? 'done' : ''}">1. Theme ✓</span>
      <span class="${stepDone2 ? 'done' : ''}">2. Knit Pattern ${stepDone2 ? '✓' : ''}</span>
      <span class="${stepDone3 ? 'done' : ''}">3. Movie Props ${stepDone3 ? '✓' : ''}</span>
    </div>
    <div class="guide-instruction">
      <strong>Instructions:</strong> ${getCurrentInstruction(theme)}
    </div>
    <blockquote class="guide-bubble">
      “${guideSpeech}”
    </blockquote>
    <button type="button" class="roast-btn" id="roast-btn">💬 More Snark from ${theme.guide.characterName.split(' ')[0]}</button>
  `;
  rightPanel.appendChild(guideCard);

  const decSection = document.createElement('section');
  decSection.className = 'panel-card';
  decSection.innerHTML = `
    <h2 class="panel-title">3. Movie Decorations</h2>
    <p class="panel-hint">Click to pin onto sweater. Drag placed props anywhere!</p>
  `;
  const decGrid = document.createElement('div');
  decGrid.className = 'decoration-grid';
  for (const def of theme.decorations) {
    const dBtn = document.createElement('button');
    dBtn.type = 'button';
    dBtn.className = 'decoration-btn';
    dBtn.innerHTML = `
      <span class="dec-icon">${def.icon}</span>
      <div class="dec-meta">
        <strong>${def.name}</strong>
        <span>${def.tagline}</span>
      </div>
    `;
    dBtn.addEventListener('click', () => addDecoration(def.id));
    decGrid.appendChild(dBtn);
  }
  decSection.appendChild(decGrid);
  rightPanel.appendChild(decSection);

  workspace.append(leftPanel, centerStage, rightPanel);
  studio.appendChild(workspace);
  root.appendChild(studio);

  // Wire clear-band & roast buttons
  const clearBandBtn = document.querySelector<HTMLButtonElement>('#clear-band-btn');
  clearBandBtn?.addEventListener('click', () => {
    state.bands[activeBandSlot] = null;
    guideSpeech = `Cleared the ${activeBandSlot} knit zone. Bare wool awaits.`;
    renderApp();
  });

  const roastBtn = document.querySelector<HTMLButtonElement>('#roast-btn');
  roastBtn?.addEventListener('click', () => {
    guideSpeech = theme.guide.roasts[roastIndex % theme.guide.roasts.length] ?? theme.guide.intro;
    roastIndex += 1;
    renderApp();
  });

  startRenderLoop();
}

function renderApp(): void {
  const theme = getThemeById(state.themeId);
  if (!theme) {
    if (animHandle !== null) {
      cancelAnimationFrame(animHandle);
      animHandle = null;
    }
    canvasEl = null;
    renderLanding();
  } else {
    renderStudio(theme);
  }
}

window.addEventListener('keydown', (e) => {
  if ((e.key === 'Delete' || e.key === 'Backspace') && state.selectedUid) {
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
    state.decorations = state.decorations.filter((d) => d.uid !== state.selectedUid);
    state.selectedUid = null;
    renderApp();
  }
});

renderApp();
