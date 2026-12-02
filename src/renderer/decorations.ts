const CUE_CARD_TEXTS = [
  ['TO ME,', 'YOU ARE', 'PERFECT'],
  ['THIS JUMPER', 'IS AN ACT', 'OF CHAOS'],
  ['SAY IT IS', 'CAROLLERS', 'AT THE DOOR'],
  ['PASS THE', 'MULLED WINE', 'DARLING'],
];

function drawFeltBacking(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  fill: string,
  radius = 12,
): void {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, radius);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = 'rgba(255, 248, 232, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, Math.max(4, radius - 3));
  ctx.stroke();
  ctx.restore();
}

export function drawMovieDecoration(
  ctx: CanvasRenderingContext2D,
  defId: string,
  variant: number,
  timeMs: number,
): void {
  const pulse = Math.sin(timeMs / 280) * 0.5 + 0.5;

  switch (defId) {
    // ── HOME ALONE ─────────────────────────────────────────────
    case 'paint-can': {
      drawFeltBacking(ctx, 56, 68, '#1e3c2b', 14);
      ctx.strokeStyle = '#d7ccc8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(0, -18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -10, 12, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#c0392b';
      ctx.strokeStyle = '#ecf0f1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-14, -10, 28, 32, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8f9fa';
      ctx.fillRect(-14, -4, 28, 6);
      ctx.fillStyle = '#1b2631';
      ctx.font = 'bold 7px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PAINT', 0, 14);
      break;
    }

    case 'hot-doorknob': {
      drawFeltBacking(ctx, 58, 58, '#2b1815', 29);
      const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, 24);
      grad.addColorStop(0, '#fff59d');
      grad.addColorStop(0.5, '#ff5722');
      grad.addColorStop(1, 'rgba(211,47,47,0.1)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 22 + pulse * 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e65100';
      ctx.strokeStyle = '#ffcc80';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fff8e1';
      ctx.font = '900 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', 0, 1);
      break;
    }

    case 'tarantula': {
      drawFeltBacking(ctx, 64, 56, '#f3e5c8', 16);
      ctx.strokeStyle = '#1a1a1a';
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const yOff = -8 + i * 5.5;
        const spread = (i - 1.5) * 5;
        ctx.beginPath();
        ctx.moveTo(-6, yOff);
        ctx.lineTo(-17, yOff - 5 + spread * 0.4);
        ctx.lineTo(-24, yOff + 5 + spread * 0.6);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(6, yOff);
        ctx.lineTo(17, yOff - 5 + spread * 0.4);
        ctx.lineTo(24, yOff + 5 + spread * 0.6);
        ctx.stroke();
      }
      ctx.fillStyle = '#222';
      ctx.beginPath();
      ctx.ellipse(0, 6, 9, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -6, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      ctx.arc(-2.5, -10, 1.5, 0, Math.PI * 2);
      ctx.arc(2.5, -10, 1.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'micro-machines': {
      drawFeltBacking(ctx, 68, 48, '#203a43', 12);
      const drawMiniCar = (cx: number, cy: number, color: string, ang: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(-12, -6, 24, 12, 4);
        ctx.fill();
        ctx.fillStyle = '#aed6f1';
        ctx.fillRect(-5, -4, 10, 8);
        ctx.fillStyle = '#111';
        ctx.fillRect(-9, -8, 5, 2);
        ctx.fillRect(4, -8, 5, 2);
        ctx.fillRect(-9, 6, 5, 2);
        ctx.fillRect(4, 6, 5, 2);
        ctx.restore();
      };
      drawMiniCar(-12, -6, '#e74c3c', -0.25);
      drawMiniCar(12, 7, '#f1c40f', 0.35);
      break;
    }

    case 'cheese-pizza': {
      drawFeltBacking(ctx, 64, 62, '#1f4a31', 14);
      ctx.fillStyle = '#d4ac0d';
      ctx.beginPath();
      ctx.moveTo(-18, -14);
      ctx.quadraticCurveTo(0, -24, 18, -14);
      ctx.lineTo(0, 22);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f9e79f';
      ctx.beginPath();
      ctx.moveTo(-14, -10);
      ctx.quadraticCurveTo(0, -18, 14, -10);
      ctx.lineTo(0, 18);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#c0392b';
      const pepperonis: Array<[number, number]> = [
        [-4, -6],
        [5, -3],
        [0, 6],
      ];
      for (const [px, py] of pepperonis) {
        ctx.beginPath();
        ctx.arc(px, py, 3.3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'aftershave': {
      drawFeltBacking(ctx, 50, 66, '#f6ecd6', 12);
      ctx.fillStyle = '#1d6f42';
      ctx.beginPath();
      ctx.roundRect(-13, -10, 26, 34, 6);
      ctx.fill();
      ctx.fillStyle = '#d4ac0d';
      ctx.fillRect(-6, -21, 12, 11);
      ctx.fillStyle = '#f9f1df';
      ctx.fillRect(-10, -2, 20, 16);
      ctx.fillStyle = '#c0392b';
      ctx.font = 'bold 7px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('AAAH!', 0, 8);
      break;
    }

    // ── DIE HARD ───────────────────────────────────────────────
    case 'zippo-lighter': {
      drawFeltBacking(ctx, 54, 66, '#1c2b3a', 12);
      ctx.fillStyle = '#bdc3c7';
      ctx.strokeStyle = '#7f8c8d';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-12, -2, 24, 26, 3);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.translate(-12, -2);
      ctx.rotate(-0.85);
      ctx.fillStyle = '#d0d3d4';
      ctx.fillRect(0, -10, 20, 10);
      ctx.restore();
      ctx.fillStyle = '#f39c12';
      ctx.beginPath();
      ctx.ellipse(2, -14 - pulse * 2, 6, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff59d';
      ctx.beginPath();
      ctx.ellipse(2, -12 - pulse * 1.5, 3, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'walkie-talkie': {
      drawFeltBacking(ctx, 52, 72, '#8c1d23', 12);
      ctx.strokeStyle = '#1b2631';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-7, -14);
      ctx.lineTo(-7, -29);
      ctx.stroke();
      ctx.fillStyle = '#2c3e50';
      ctx.beginPath();
      ctx.roundRect(-13, -15, 26, 40, 4);
      ctx.fill();
      ctx.fillStyle = '#5d6d7e';
      for (let y = -10; y <= 0; y += 4) {
        ctx.fillRect(-8, y, 16, 2);
      }
      ctx.fillStyle = '#a9dfbf';
      ctx.fillRect(-8, 6, 16, 10);
      ctx.fillStyle = '#1b2631';
      ctx.font = 'bold 6px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PAL', 0, 13);
      break;
    }

    case 'duct-tape': {
      drawFeltBacking(ctx, 60, 58, '#263442', 28);
      ctx.fillStyle = '#b2babb';
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d7dbdd';
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5d4037';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#263442';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'ho-ho-tag': {
      drawFeltBacking(ctx, 84, 50, '#ece8dc', 8);
      ctx.fillStyle = '#b8252b';
      ctx.font = '900 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NOW I HAVE', 0, -9);
      ctx.fillText('A SWEATER', 0, 3);
      ctx.fillStyle = '#1e5b3a';
      ctx.font = '900 11px system-ui, sans-serif';
      ctx.fillText('HO-HO-HO', 0, 16);
      break;
    }

    case 'twinkie-pack': {
      drawFeltBacking(ctx, 66, 48, '#274361', 12);
      ctx.fillStyle = '#f4d03f';
      ctx.strokeStyle = '#d4ac0d';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-21, -10, 42, 20, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fdfefe';
      for (const cx of [-10, 0, 10]) {
        ctx.beginPath();
        ctx.arc(cx, 0, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'broken-glass': {
      drawFeltBacking(ctx, 60, 56, '#3b2427', 12);
      ctx.fillStyle = '#aed6f1';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      const shards: Array<[number, number, number, number, number, number]> = [
        [-16, -6, -4, -18, 2, 4],
        [4, -14, 18, -4, 6, 12],
        [-12, 14, 0, 4, 8, 18],
      ];
      for (const [x1, y1, x2, y2, x3, y3] of shards) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    // ── GRINCH ─────────────────────────────────────────────────
    case 'single-antler': {
      drawFeltBacking(ctx, 56, 68, '#b8252b', 14);
      ctx.strokeStyle = '#8d5524';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 20);
      ctx.lineTo(0, -18);
      ctx.moveTo(0, 2);
      ctx.lineTo(-13, -9);
      ctx.moveTo(0, -6);
      ctx.lineTo(13, -16);
      ctx.stroke();
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      ctx.roundRect(-9, 13, 18, 8, 3);
      ctx.fill();
      break;
    }

    case 'stolen-tree': {
      drawFeltBacking(ctx, 58, 68, '#f4ecdc', 14);
      ctx.save();
      ctx.rotate(0.25);
      ctx.fillStyle = '#1e8449';
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(-17, 14);
      ctx.lineTo(17, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#784212';
      ctx.fillRect(-4, 14, 8, 8);
      ctx.fillStyle = '#f4d03f';
      ctx.beginPath();
      ctx.arc(0, -24, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'heart-meter': {
      drawFeltBacking(ctx, 62, 62, '#1d3325', 14);
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      const s = 1 + pulse * 0.14;
      ctx.scale(s, s);
      ctx.moveTo(0, 13);
      ctx.bezierCurveTo(-18, 2, -18, -14, -7, -14);
      ctx.bezierCurveTo(-2, -14, 0, -9, 0, -9);
      ctx.bezierCurveTo(0, -9, 2, -14, 7, -14);
      ctx.bezierCurveTo(18, -14, 18, 2, 0, 13);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 9px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('3X!', 0, 2);
      break;
    }

    case 'roast-beast': {
      drawFeltBacking(ctx, 68, 52, '#283645', 14);
      ctx.fillStyle = '#d5dbdb';
      ctx.beginPath();
      ctx.ellipse(0, 10, 24, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#a04000';
      ctx.beginPath();
      ctx.ellipse(-2, 1, 16, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5eef8';
      ctx.fillRect(12, -5, 10, 4);
      ctx.beginPath();
      ctx.arc(22, -5, 3, 0, Math.PI * 2);
      ctx.arc(22, -1, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'stink-ornament': {
      drawFeltBacking(ctx, 56, 64, '#1b2833', 28);
      ctx.fillStyle = '#d4ac0d';
      ctx.fillRect(-5, -22, 10, 6);
      ctx.fillStyle = '#76d73c';
      ctx.beginPath();
      ctx.arc(0, 2, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#145a32';
      ctx.font = '900 7px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('STINK', 0, -2);
      ctx.fillText('STANK', 0, 6);
      ctx.fillText('STUNK', 0, 14);
      break;
    }

    case 'who-pudding': {
      drawFeltBacking(ctx, 54, 62, '#8b2429', 12);
      ctx.fillStyle = '#76d73c';
      ctx.beginPath();
      ctx.roundRect(-14, -17, 28, 34, 3);
      ctx.fill();
      ctx.fillStyle = '#f9e79f';
      ctx.fillRect(-14, -6, 28, 13);
      ctx.fillStyle = '#1b2631';
      ctx.font = '900 7px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('WHO', 0, 1);
      ctx.fillText('HASH', 0, 7);
      break;
    }

    // ── THE HOLIDAY ────────────────────────────────────────────
    case 'napkin-patch': {
      drawFeltBacking(ctx, 60, 64, '#6e2834', 14);
      ctx.fillStyle = '#fdfefe';
      ctx.beginPath();
      ctx.moveTo(-16, 18);
      ctx.lineTo(-14, -18);
      ctx.quadraticCurveTo(0, -24, 14, -18);
      ctx.lineTo(16, 18);
      ctx.lineTo(6, 13);
      ctx.lineTo(0, 19);
      ctx.lineTo(-6, 13);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1b2631';
      ctx.fillRect(-13, -7, 11, 7);
      ctx.fillRect(2, -7, 11, 7);
      ctx.fillRect(-2, -5, 4, 2);
      break;
    }

    case 'cottage-key': {
      drawFeltBacking(ctx, 58, 62, '#2d4d3c', 14);
      ctx.strokeStyle = '#f4d03f';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -11, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(0, 21);
      ctx.moveTo(0, 14);
      ctx.lineTo(8, 14);
      ctx.moveTo(0, 20);
      ctx.lineTo(7, 20);
      ctx.stroke();
      ctx.fillStyle = '#c0392b';
      ctx.beginPath();
      ctx.arc(-5, -2, 4, 0, Math.PI * 2);
      ctx.arc(5, -2, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'wine-glass': {
      drawFeltBacking(ctx, 50, 66, '#f5ebd8', 14);
      ctx.strokeStyle = '#5d6d7e';
      ctx.lineWidth = 2;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-11, -18);
      ctx.lineTo(11, -18);
      ctx.quadraticCurveTo(12, 2, 0, 4);
      ctx.quadraticCurveTo(-12, 2, -11, -18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7b241c';
      ctx.beginPath();
      ctx.moveTo(-9, -7);
      ctx.lineTo(9, -7);
      ctx.quadraticCurveTo(9, 1, 0, 3);
      ctx.quadraticCurveTo(-9, 1, -9, -7);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(0, 19);
      ctx.moveTo(-8, 19);
      ctx.lineTo(8, 19);
      ctx.stroke();
      break;
    }

    case 'pasta-bowl': {
      drawFeltBacking(ctx, 64, 54, '#253959', 14);
      ctx.fillStyle = '#f9e79f';
      ctx.beginPath();
      ctx.arc(0, -1, 17, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#d4ac0d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, -4);
      ctx.quadraticCurveTo(0, -12, 10, -4);
      ctx.moveTo(-7, -8);
      ctx.quadraticCurveTo(2, -16, 9, -9);
      ctx.stroke();
      ctx.fillStyle = '#fdfefe';
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(22, 0);
      ctx.quadraticCurveTo(18, 17, 0, 17);
      ctx.quadraticCurveTo(-18, 17, -22, 0);
      ctx.fill();
      break;
    }

    case 'film-reel': {
      drawFeltBacking(ctx, 60, 58, '#7a2e3a', 29);
      ctx.fillStyle = '#2c3e50';
      ctx.strokeStyle = '#d5dbdb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f5ebd8';
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 10, Math.sin(a) * 10, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'golden-statue': {
      drawFeltBacking(ctx, 52, 68, '#1f2838', 12);
      ctx.fillStyle = '#f4d03f';
      ctx.beginPath();
      ctx.arc(0, -15, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-5, -9, 10, 16);
      ctx.fillRect(-3, 7, 6, 9);
      ctx.fillStyle = '#111';
      ctx.fillRect(-10, 16, 20, 7);
      ctx.fillStyle = '#f4d03f';
      ctx.fillRect(-6, 18, 12, 2);
      break;
    }

    // ── LOVE ACTUALLY ──────────────────────────────────────────
    case 'cue-card-prop': {
      drawFeltBacking(ctx, 84, 58, '#ffffff', 6);
      const lines = CUE_CARD_TEXTS[variant % CUE_CARD_TEXTS.length] ?? CUE_CARD_TEXTS[0]!;
      ctx.fillStyle = '#1b2631';
      ctx.font = '900 9px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lines[0] ?? '', 0, -11);
      ctx.fillText(lines[1] ?? '', 0, 2);
      ctx.fillStyle = '#c0392b';
      ctx.fillText(lines[2] ?? '', 0, 15);
      break;
    }

    case 'gold-cd': {
      drawFeltBacking(ctx, 58, 58, '#4a1d54', 29);
      const disc = ctx.createLinearGradient(-18, -18, 18, 18);
      disc.addColorStop(0, '#f9e79f');
      disc.addColorStop(0.5, '#f4d03f');
      disc.addColorStop(1, '#b7950b');
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4a1d54';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'lobster-pin': {
      drawFeltBacking(ctx, 60, 62, '#1f2b47', 14);
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      ctx.ellipse(0, 2, 8, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-11, -13, 6, 0.3, Math.PI * 1.7);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(11, -13, 6, Math.PI * 1.3, Math.PI * 0.7);
      ctx.fill();
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(-3, -10, 1.5, 0, Math.PI * 2);
      ctx.arc(3, -10, 1.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'cinnamon-box': {
      drawFeltBacking(ctx, 60, 62, '#8f1b3c', 12);
      ctx.fillStyle = '#f8f9f9';
      ctx.fillRect(-15, -10, 30, 26);
      ctx.fillStyle = '#c0392b';
      ctx.fillRect(-3, -10, 6, 26);
      ctx.fillRect(-15, 0, 30, 6);
      // cinnamon sticks on top!
      ctx.fillStyle = '#8d5524';
      ctx.fillRect(-10, -18, 20, 4);
      ctx.fillRect(-8, -22, 16, 4);
      break;
    }

    case 'arrivals-heart': {
      drawFeltBacking(ctx, 68, 52, '#1f2838', 10);
      ctx.fillStyle = '#f1c40f';
      ctx.font = 'bold 7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ARRIVALS', 0, -10);
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.bezierCurveTo(-14, 5, -14, -6, -5, -6);
      ctx.bezierCurveTo(-1, -6, 0, -2, 0, -2);
      ctx.bezierCurveTo(0, -2, 1, -6, 5, -6);
      ctx.bezierCurveTo(14, -6, 14, 5, 0, 14);
      ctx.fill();
      break;
    }

    case 'sparkle-mic': {
      drawFeltBacking(ctx, 52, 68, '#54235e', 14);
      ctx.save();
      ctx.rotate(0.35);
      ctx.fillStyle = '#2c3e50';
      ctx.fillRect(-3, -4, 6, 26);
      ctx.fillStyle = '#f4d03f';
      ctx.beginPath();
      ctx.arc(0, -12, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#9a7d0a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-8, -12);
      ctx.lineTo(8, -12);
      ctx.stroke();
      ctx.restore();
      break;
    }
  }
}
