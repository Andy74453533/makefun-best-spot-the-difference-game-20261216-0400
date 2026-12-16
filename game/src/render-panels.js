// Painting panels: draws the twin pictures, the found rings on both
// panels, wrong-tap crosses, the hint pulse and the keyboard crosshair.

import {
  circle, drawStar, label, line, roundedRect, roundedRectPath,
} from './drawing-helpers.js';
import { LAYOUT, currentScene } from './game-state.js';

export function panelOrigin(panel) {
  return {
    x: panel === 0 ? LAYOUT.leftPanelX : LAYOUT.rightPanelX,
    y: LAYOUT.panelY,
  };
}

function drawFoundRing(ctx, x, y, radius, number, phase, fresh) {
  const pulse = 1 + Math.sin(phase * 4) * 0.045;
  const r = radius * pulse;
  ctx.save();
  ctx.shadowColor = 'rgba(20,60,40,.55)';
  ctx.shadowBlur = fresh ? 18 : 8;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#2ee66b';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.arc(x, y, r + 6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,243,217,.95)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r - 6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,120,60,.75)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Numbered badge so players can count their finds at a glance.
  const badgeX = x + r * 0.72;
  const badgeY = y - r * 0.72;
  circle(ctx, badgeX, badgeY, 13, '#1d9e4b', '#fff3d9', 2.5);
  label(ctx, String(number), badgeX, badgeY + 1, 15, '#ffffff');
  ctx.restore();
}

function drawWrongCross(ctx, x, y, fade) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, fade));
  circle(ctx, x, y, 21, 'rgba(209,73,91,.22)', '#e5484d', 3.5);
  line(ctx, x - 11, y - 11, x + 11, y + 11, '#e5484d', 5);
  line(ctx, x + 11, y - 11, x - 11, y + 11, '#e5484d', 5);
  ctx.restore();
}

function drawHintPulse(ctx, x, y, phase) {
  const wave = (phase % 1.4) / 1.4;
  ctx.save();
  for (let i = 0; i < 3; i += 1) {
    const t = (wave + i / 3) % 1;
    ctx.beginPath();
    ctx.arc(x, y, 34 + t * 74, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,209,102,${0.85 * (1 - t)})`;
    ctx.lineWidth = 5 - t * 2.5;
    ctx.setLineDash([12, 9]);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(x, y, 92, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,209,102,.55)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([4, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
  drawStar(ctx, x, y - 104, 13 + Math.sin(phase * 6) * 2, '#ffd166');
  label(ctx, 'HINT', x, y + 112, 17, '#ffd166');
  ctx.restore();
}

function drawCrosshair(ctx, x, y, phase) {
  const r = 24 + Math.sin(phase * 5) * 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(30,20,60,.8)';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([6, 7]);
  ctx.stroke();
  ctx.setLineDash([]);
  line(ctx, x - r - 10, y, x - 8, y, '#ffffff', 3);
  line(ctx, x + 8, y, x + r + 10, y, '#ffffff', 3);
  line(ctx, x, y - r - 10, x, y - 8, '#ffffff', 3);
  line(ctx, x, y + 8, x, y + r + 10, '#ffffff', 3);
  circle(ctx, x, y, 3, '#ffd166');
  ctx.restore();
}

export function drawPanels(ctx, game, phase, now) {
  const scene = currentScene(game);
  const shake = game.shakeUntil > now && !game.frozen
    ? Math.sin(now / 18) * 5 * ((game.shakeUntil - now) / 260)
    : 0;
  for (let panel = 0; panel < 2; panel += 1) {
    const origin = panelOrigin(panel);
    const x = origin.x + (panel === 1 ? shake : -shake * 0.4);
    const y = origin.y;
    // Frame shadow and gilt edge.
    roundedRect(ctx, x - 5, y - 5, LAYOUT.panelWidth + 10, LAYOUT.panelHeight + 10, 20,
      'rgba(10,6,26,.55)');
    roundedRect(ctx, x - 3, y - 3, LAYOUT.panelWidth + 6, LAYOUT.panelHeight + 6, 18,
      null, panel === 0 ? '#c9a86a' : scene.accent, 3.5);
    ctx.save();
    roundedRectPath(ctx, x, y, LAYOUT.panelWidth, LAYOUT.panelHeight, 15);
    ctx.clip();
    ctx.translate(x, y);
    scene.draw(ctx, panel);
    // Soft vignette so the paintings feel like framed prints.
    const vignette = ctx.createRadialGradient(300, 280, 240, 300, 280, 470);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(20,10,40,.22)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, LAYOUT.panelWidth, LAYOUT.panelHeight);
    ctx.restore();
    // Panel caption chip.
    const caption = panel === 0 ? 'ORIGINAL' : 'THE TWIN — SPOT THE CHANGES';
    const captionWidth = panel === 0 ? 128 : 292;
    roundedRect(ctx, x + 14, y + 12, captionWidth, 30, 15, 'rgba(23,18,38,.78)',
      'rgba(255,243,217,.5)', 1.6);
    label(ctx, caption, x + 14 + captionWidth / 2, y + 28, 16, '#fff3d9');
    // Found rings appear on BOTH panels, numbered in find order.
    game.foundOrder.forEach((id, index) => {
      const difference = scene.differences.find((d) => d.id === id);
      if (!difference) return;
      const flash = game.foundFlashes.find((f) => f.differenceId === id);
      const fresh = flash && now - flash.startedAt < 900;
      drawFoundRing(ctx, x + difference.x, y + difference.y,
        Math.max(30, difference.r - 6), index + 1, phase + index * 0.35, fresh);
    });
    // Wrong taps fade where they landed.
    for (const mark of game.wrongMarks) {
      if (mark.panel !== panel) continue;
      drawWrongCross(ctx, x + mark.x, y + mark.y, (mark.until - now) / 700);
    }
    // Hint pulse shows on both panels so either picture can be searched.
    if (game.hint) drawHintPulse(ctx, x + game.hint.x, y + game.hint.y, phase);
    // Keyboard crosshair lives on one panel at a time.
    if (game.crosshair.visible && game.crosshair.panel === panel && game.mode === 'playing') {
      drawCrosshair(ctx, x + game.crosshair.x, y + game.crosshair.y, phase);
    }
  }
  // Centre divider medallion between the twins.
  const centreX = (LAYOUT.leftPanelX + LAYOUT.panelWidth + LAYOUT.rightPanelX) / 2;
  const centreY = LAYOUT.panelY + LAYOUT.panelHeight / 2;
  circle(ctx, centreX, centreY, 21, '#241a3d', '#c9a86a', 2.5);
  label(ctx, 'vs', centreX, centreY + 1, 17, '#ffd98a');
}
