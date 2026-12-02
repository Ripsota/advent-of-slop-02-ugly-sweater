import type { CharacterPattern, MovieTheme, PlacedDecoration, SweaterState, YarnPalette } from '../types';
import { drawMovieDecoration } from './decorations';

export const CANVAS_W = 680;
export const CANVAS_H = 620;

const STITCH_W = 7;
const STITCH_H = 6.5;

const DEFAULT_PALETTE: YarnPalette = {
  id: 'starter',
  name: 'Blank Wool',
  base: '#545b58',
  trim: '#3a403e',
  stripe: '#d9d4c7',
  accent: '#b8232f',
  light: '#6d7571',
};

interface CachedKnit {
  key: string;
  canvas: HTMLCanvasElement;
}

let cachedKnit: CachedKnit | null = null;

function buildSweaterBodyPath(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  // Collar opening top-left -> neck dip -> top-right
  ctx.moveTo(270, 84);
  ctx.quadraticCurveTo(340, 118, 410, 84);
  // Right shoulder down to right sleeve
  ctx.lineTo(494, 108);
  ctx.lineTo(626, 286);
  ctx.lineTo(568, 326);
  // Right underarm
  ctx.lineTo(492, 224);
  // Right torso down to hem
  ctx.lineTo(498, 530);
  // Hem
  ctx.lineTo(182, 530);
  // Left torso up to underarm
  ctx.lineTo(188, 224);
  // Left sleeve
  ctx.lineTo(112, 326);
  ctx.lineTo(54, 286);
  ctx.lineTo(186, 108);
  ctx.closePath();
}

function drawRibbingBlock(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  stripeColor: string,
  angle = 0,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 8);
  ctx.fill();

  // Vertical rib ridges
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.lineWidth = 2;
  for (let rx = -w / 2 + 6; rx < w / 2 - 4; rx += 7) {
    ctx.beginPath();
    ctx.moveTo(rx, -h / 2 + 3);
    ctx.lineTo(rx, h / 2 - 3);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  for (let rx = -w / 2 + 9; rx < w / 2 - 4; rx += 7) {
    ctx.beginPath();
    ctx.moveTo(rx, -h / 2 + 3);
    ctx.lineTo(rx, h / 2 - 3);
    ctx.stroke();
  }

  // Festive accent stripe along ribbing
  ctx.fillStyle = stripeColor;
  ctx.globalAlpha = 0.88;
  ctx.fillRect(-w / 2 + 4, -h / 2 + 7, w - 8, 4);
  ctx.restore();
}

function samplePatternCell(
  pattern: CharacterPattern,
  rowIdx: number,
  colIdx: number,
): string | null {
  const pRow = pattern.grid[rowIdx];
  if (!pRow) return null;
  const w = pRow.length + 2;
  const cell = pRow[((colIdx % w) + w) % w];
  if (!cell || cell === '.') return null;
  return pattern.colors[cell] ?? null;
}

function getFairIsleColor(
  col: number,
  row: number,
  yokePattern: CharacterPattern | null,
  chestPattern: CharacterPattern | null,
  waistPattern: CharacterPattern | null,
  sleevePattern: CharacterPattern | null,
  palette: YarnPalette,
): string {
  // Torso bounds in stitch coordinates
  // Yoke band: rows 21..33
  // Chest hero band: rows 36..58 (1.5x scale centered repeating)
  // Waist band: rows 61..73
  // Fair Isle zigzags: rows 18..20, 34..35, 59..60, 74..76

  const inTorsoX = col >= 26 && col <= 72;

  // Fair Isle zigzag dividers across torso
  if (inTorsoX && (row === 18 || row === 19 || row === 34 || row === 59 || row === 74)) {
    const zig = (col + row) % 4 === 0 || (col - row + 40) % 4 === 0;
    return zig ? palette.stripe : palette.accent;
  }

  // Snowflake dots
  if (inTorsoX && (row === 20 || row === 35 || row === 60 || row === 75)) {
    return col % 3 === 0 ? palette.stripe : palette.base;
  }

  // Yoke pattern (rows 21..32)
  if (inTorsoX && yokePattern && row >= 21 && row < 21 + yokePattern.grid.length) {
    const colHex = samplePatternCell(yokePattern, row - 21, col - 26);
    if (colHex) return colHex;
  }

  // Chest hero pattern (rows 37..57) - 1.5x scale across chest
  if (inTorsoX && chestPattern && row >= 37 && row < 37 + chestPattern.grid.length * 1.5) {
    const gridH = chestPattern.grid.length;
    const gridW = chestPattern.grid[0]?.length ?? 0;
    const pr = Math.floor((row - 37) / 1.5);
    if (pr >= 0 && pr < gridH && gridW > 0) {
      const pRow = chestPattern.grid[pr];
      const blockW = Math.floor(gridW * 1.5) + 3;
      const localCol = (col - 26) % blockW;
      const pc = Math.floor(localCol / 1.5);
      const cell = pRow?.[pc];
      if (cell && cell !== '.' && chestPattern.colors[cell]) {
        return chestPattern.colors[cell] ?? palette.base;
      }
    }
  }

  // Waist pattern (rows 62..73)
  if (inTorsoX && waistPattern && row >= 62 && row < 62 + waistPattern.grid.length) {
    const colHex = samplePatternCell(waistPattern, row - 62, col - 26);
    if (colHex) return colHex;
  }

  // Sleeve pattern bands (outside torso X, rows 29..43)
  if (!inTorsoX && sleevePattern && row >= 29 && row < 29 + sleevePattern.grid.length) {
    const colHex = samplePatternCell(sleevePattern, row - 29, col);
    if (colHex) return colHex;
  } else if (!inTorsoX && (row === 27 || row === 42)) {
    return col % 2 === 0 ? palette.stripe : palette.accent;
  }

  // Subtle heather yarn fleck on base wool
  if ((col * 17 + row * 31) % 29 === 0) {
    return palette.light;
  }
  return palette.base;
}

function resolvePalette(theme: MovieTheme | null, paletteIndex: number): YarnPalette {
  if (!theme) return DEFAULT_PALETTE;
  return theme.palettes[paletteIndex] ?? theme.palettes[0] ?? DEFAULT_PALETTE;
}

function getOrBuildKnitCanvas(theme: MovieTheme | null, state: SweaterState): HTMLCanvasElement {
  const palette = resolvePalette(theme, state.paletteIndex);
  const key = [
    theme?.id ?? 'none',
    palette.id,
    state.bands.yoke ?? '',
    state.bands.chest ?? '',
    state.bands.waist ?? '',
    state.bands.sleeves ?? '',
  ].join('|');

  if (cachedKnit && cachedKnit.key === key) {
    return cachedKnit.canvas;
  }

  const off = document.createElement('canvas');
  off.width = CANVAS_W;
  off.height = CANVAS_H;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const findPattern = (id: string | null): CharacterPattern | null =>
    theme && id ? theme.patterns.find((p) => p.id === id) ?? null : null;

  const yokePat = findPattern(state.bands.yoke);
  const chestPat = findPattern(state.bands.chest);
  const waistPat = findPattern(state.bands.waist);
  const sleevePat = findPattern(state.bands.sleeves);

  // 1. Back of neck cavity (furthest back, behind the hanger)
  ctx.save();
  ctx.fillStyle = '#1b221e';
  ctx.beginPath();
  ctx.moveTo(268, 86);
  ctx.quadraticCurveTo(340, 62, 412, 86);
  ctx.quadraticCurveTo(340, 120, 268, 86);
  ctx.fill();
  ctx.strokeStyle = palette.trim;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(270, 86);
  ctx.quadraticCurveTo(340, 64, 410, 86);
  ctx.stroke();
  ctx.restore();

  // 2. Wooden Coat Hanger (sits inside the collar opening, tucked under the front neckline & shoulders)
  ctx.save();
  ctx.strokeStyle = '#d4ac0d';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(340, 42, 12, Math.PI * 0.9, Math.PI * 2.25);
  ctx.lineTo(340, 70);
  ctx.stroke();

  ctx.fillStyle = '#9c6434';
  ctx.strokeStyle = '#5e3919';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(340, 67);
  ctx.lineTo(240, 96);
  ctx.lineTo(245, 106);
  ctx.lineTo(340, 79);
  ctx.lineTo(435, 106);
  ctx.lineTo(440, 96);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 3. Drop shadow behind sweater body
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = palette.base;
  buildSweaterBodyPath(ctx);
  ctx.fill();
  ctx.restore();

  // Clip to sweater silhouette and draw real V-stitches
  ctx.save();
  buildSweaterBodyPath(ctx);
  ctx.clip();

  ctx.fillStyle = palette.base;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  const cols = Math.ceil(CANVAS_W / STITCH_W);
  const rows = Math.ceil(CANVAS_H / STITCH_H);

  ctx.lineCap = 'round';
  for (let row = 8; row < rows - 8; row++) {
    const y = row * STITCH_H;
    for (let col = 4; col < cols - 4; col++) {
      const x = col * STITCH_W;
      const color = getFairIsleColor(col, row, yokePat, chestPat, waistPat, sleevePat, palette);

      // Knit V-stitch: dark shadow under-loop + bright left & right yarn legs
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 1.2);
      ctx.lineTo(x + STITCH_W * 0.5, y + STITCH_H - 0.3);
      ctx.lineTo(x + STITCH_W - 1, y + 1.2);
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 0.5);
      ctx.lineTo(x + STITCH_W * 0.5, y + STITCH_H - 1.0);
      ctx.lineTo(x + STITCH_W - 1, y + 0.5);
      ctx.stroke();
    }
  }

  // Subtle fabric fold / volume shading
  const shade = ctx.createRadialGradient(340, 290, 60, 340, 300, 330);
  shade.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  shade.addColorStop(0.65, 'rgba(0, 0, 0, 0.03)');
  shade.addColorStop(1, 'rgba(0, 0, 0, 0.28)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Raglan shoulder seam lines
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(265, 92);
  ctx.lineTo(188, 224);
  ctx.moveTo(415, 92);
  ctx.lineTo(492, 224);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();

  // Outer sweater outline
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.lineWidth = 2.5;
  buildSweaterBodyPath(ctx);
  ctx.stroke();

  // Front Ribbed Collar band (overlaps and covers the hanger shoulders cleanly)
  ctx.save();
  ctx.strokeStyle = palette.trim;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(266, 86);
  ctx.quadraticCurveTo(340, 126, 414, 86);
  ctx.stroke();

  ctx.strokeStyle = palette.stripe;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(270, 88);
  ctx.quadraticCurveTo(340, 126, 410, 88);
  ctx.stroke();
  ctx.restore();

  // Ribbed Waistband
  drawRibbingBlock(ctx, 340, 535, 326, 36, palette.trim, palette.stripe, 0);

  // Left & Right Ribbed Sleeve Cuffs aligned to sleeve wrist angles
  const cuffAngle = Math.atan2(326 - 286, 112 - 54);
  drawRibbingBlock(ctx, 79, 312, 74, 26, palette.trim, palette.stripe, cuffAngle);
  drawRibbingBlock(ctx, 601, 312, 74, 26, palette.trim, palette.stripe, -cuffAngle);

  cachedKnit = { key, canvas: off };
  return off;
}

function drawTinselGarland(ctx: CanvasRenderingContext2D, timeMs: number): void {
  ctx.save();
  buildSweaterBodyPath(ctx);
  ctx.clip();

  const swags = [
    { x1: 184, y1: 185, cx: 340, cy: 238, x2: 496, y2: 185 },
    { x1: 184, y1: 422, cx: 340, cy: 472, x2: 496, y2: 422 },
  ];

  for (const swag of swags) {
    ctx.strokeStyle = 'rgba(232, 240, 244, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(swag.x1, swag.y1);
    ctx.quadraticCurveTo(swag.cx, swag.cy, swag.x2, swag.y2);
    ctx.stroke();

    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const omt = 1 - t;
      const px = omt * omt * swag.x1 + 2 * omt * t * swag.cx + t * t * swag.x2;
      const py = omt * omt * swag.y1 + 2 * omt * t * swag.cy + t * t * swag.y2;
      const shimmer = 0.55 + 0.45 * Math.sin(timeMs / 250 + i * 0.8);
      ctx.strokeStyle = i % 2 === 0 ? `rgba(255,255,255,${shimmer})` : `rgba(244,208,63,${shimmer})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px - 4, py - 5);
      ctx.lineTo(px + 4, py + 7);
      ctx.moveTo(px + 4, py - 5);
      ctx.lineTo(px - 4, py + 7);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawPomPoms(ctx: CanvasRenderingContext2D, palette: YarnPalette): void {
  const spots: Array<[number, number, string]> = [
    [262, 92, palette.stripe],
    [300, 108, palette.accent],
    [340, 114, palette.stripe],
    [380, 108, palette.accent],
    [418, 92, palette.stripe],
    [194, 548, palette.accent],
    [244, 548, palette.stripe],
    [292, 548, palette.accent],
    [340, 548, palette.stripe],
    [388, 548, palette.accent],
    [436, 548, palette.stripe],
    [486, 548, palette.accent],
    [68, 304, palette.accent],
    [94, 326, palette.stripe],
    [612, 304, palette.accent],
    [586, 326, palette.stripe],
  ];

  for (const [px, py, col] of spots) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(px, py, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(px + Math.cos(a) * 3, py + Math.sin(a) * 3);
      ctx.lineTo(px + Math.cos(a) * 8, py + Math.sin(a) * 8);
      ctx.stroke();
    }
  }
}

function drawFairyLights(ctx: CanvasRenderingContext2D, timeMs: number): void {
  const bulbColors = ['#ff4d4d', '#ffd93d', '#4cd964', '#4da6ff', '#ff70d9'];

  // Wire along chest & sleeves
  const points: Array<[number, number]> = [
    [96, 286],
    [152, 210],
    [215, 148],
    [275, 142],
    [340, 152],
    [405, 142],
    [465, 148],
    [528, 210],
    [584, 286],
  ];

  ctx.save();
  ctx.strokeStyle = '#1b3626';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  const firstPt = points[0];
  if (firstPt) {
    ctx.moveTo(firstPt[0], firstPt[1]);
    for (let i = 1; i < points.length; i++) {
      const pt = points[i];
      if (pt) ctx.lineTo(pt[0], pt[1]);
    }
  }
  ctx.stroke();

  // Lower garland lights
  const lowerPoints: Array<[number, number]> = [
    [194, 480],
    [244, 496],
    [292, 502],
    [340, 504],
    [388, 502],
    [436, 496],
    [486, 480],
  ];
  ctx.beginPath();
  const firstLow = lowerPoints[0];
  if (firstLow) {
    ctx.moveTo(firstLow[0], firstLow[1]);
    for (let i = 1; i < lowerPoints.length; i++) {
      const pt = lowerPoints[i];
      if (pt) ctx.lineTo(pt[0], pt[1]);
    }
  }
  ctx.stroke();

  const allBulbs = [...points, ...lowerPoints];
  allBulbs.forEach(([bx, by], idx) => {
    const col = bulbColors[idx % bulbColors.length] ?? '#ff4d4d';
    const phase = Math.floor(timeMs / 360 + idx) % 3;
    const isLit = phase !== 0;

    ctx.fillStyle = '#2c3e50';
    ctx.fillRect(bx - 2.5, by - 2, 5, 5);

    if (isLit) {
      ctx.save();
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by + 7, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = isLit ? col : '#4a5459';
    ctx.beginPath();
    ctx.ellipse(bx, by + 7, 4.8, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isLit) {
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      ctx.beginPath();
      ctx.arc(bx - 1.5, by + 5, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  ctx.restore();
}

export function renderSweaterScene(
  ctx: CanvasRenderingContext2D,
  theme: MovieTheme | null,
  state: SweaterState,
  timeMs: number,
  options: { showSelection?: boolean; exportCard?: boolean; uglyLabel?: string } = {},
): void {
  const { showSelection = true, exportCard = false, uglyLabel = '' } = options;
  const palette = resolvePalette(theme, state.paletteIndex);

  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  if (exportCard) {
    const bg = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    bg.addColorStop(0, '#14241c');
    bg.addColorStop(1, '#0d1712');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.strokeStyle = 'rgba(246, 236, 214, 0.25)';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, CANVAS_W - 28, CANVAS_H - 28);
  }

  // Blit cached knit sweater
  const knitCanvas = getOrBuildKnitCanvas(theme, state);
  ctx.drawImage(knitCanvas, 0, 0);

  if (state.tinselOn) {
    drawTinselGarland(ctx, timeMs);
  }
  if (state.pomPomsOn) {
    drawPomPoms(ctx, palette);
  }
  if (state.lightsOn) {
    drawFairyLights(ctx, timeMs);
  }

  // Draw placed movie decorations
  for (const item of state.decorations) {
    const px = item.x * CANVAS_W;
    const py = item.y * CANVAS_H;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(item.rotation);
    ctx.scale(item.scale, item.scale);
    drawMovieDecoration(ctx, item.defId, item.variant, timeMs);

    if (showSelection && state.selectedUid === item.uid) {
      ctx.strokeStyle = '#ffd93d';
      ctx.lineWidth = 2.4 / item.scale;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.roundRect(-42, -42, 84, 84, 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Ambient snowflakes if enabled
  if (state.snowOn && !exportCard) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 252, 242, 0.55)';
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 97 + timeMs * (0.015 + (i % 3) * 0.006)) % CANVAS_W);
      const sy = ((i * 53 + timeMs * (0.032 + (i % 4) * 0.008)) % CANVAS_H);
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5 + (i % 3) * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (exportCard && theme) {
    ctx.save();
    ctx.fillStyle = '#f6ecd6';
    ctx.font = '800 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${theme.title.toUpperCase()} — ${theme.guide.characterName}'s Slop Pick`, CANVAS_W / 2, 594);
    if (uglyLabel) {
      ctx.fillStyle = '#ffd93d';
      ctx.font = '700 12px monospace';
      ctx.fillText(uglyLabel, CANVAS_W / 2, 34);
    }
    ctx.restore();
  }
}

export function hitTestDecoration(
  decorations: PlacedDecoration[],
  canvasX: number,
  canvasY: number,
): PlacedDecoration | null {
  for (let i = decorations.length - 1; i >= 0; i--) {
    const item = decorations[i];
    if (!item) continue;
    const px = item.x * CANVAS_W;
    const py = item.y * CANVAS_H;
    const hitRadius = 38 * item.scale;
    const dx = canvasX - px;
    const dy = canvasY - py;
    if (dx * dx + dy * dy <= hitRadius * hitRadius) {
      return item;
    }
  }
  return null;
}

export function exportSweaterPng(theme: MovieTheme, state: SweaterState, uglyLabel: string): void {
  const off = document.createElement('canvas');
  off.width = CANVAS_W * 2;
  off.height = CANVAS_H * 2;
  const ctx = off.getContext('2d');
  if (!ctx) return;
  ctx.scale(2, 2);
  renderSweaterScene(ctx, theme, state, 1200, {
    showSelection: false,
    exportCard: true,
    uglyLabel,
  });
  const link = document.createElement('a');
  link.download = `ugly-sweater-${theme.id}.png`;
  link.href = off.toDataURL('image/png');
  link.click();
}
