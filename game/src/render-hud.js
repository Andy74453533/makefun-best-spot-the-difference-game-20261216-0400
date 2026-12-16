// Heads-up display: title, scene name, the big remain counter, found
// pips, timer bar, score, hearts, hints, footer buttons and overlays.
// Everything here is sized to stay readable when the game is shrunk.

import {
  circle, drawHeart, drawStar, fillRect, label, line, roundedRect,
} from './drawing-helpers.js';
import {
  LAYOUT, currentScene, formatTime, remainingCount,
} from './game-state.js';
import { SCENES } from './scene-catalogue.js';

export const BUTTONS = [
  { id: 'hint', label: 'Hint', key: 'H', x: 648, y: 722, w: 118, h: 52 },
  { id: 'pause', label: 'Pause', key: 'P', x: 778, y: 722, w: 118, h: 52 },
  { id: 'restart', label: 'Restart', key: 'R', x: 908, y: 722, w: 128, h: 52 },
  { id: 'scenes', label: 'Scenes', key: 'S', x: 1048, y: 722, w: 118, h: 52 },
  { id: 'mute', label: 'Sound', key: 'M', x: 1178, y: 722, w: 78, h: 52 },
];

export function drawBackdrop(ctx, phase) {
  const gradient = ctx.createLinearGradient(0, 0, 0, LAYOUT.height);
  gradient.addColorStop(0, '#2b1f4d');
  gradient.addColorStop(0.55, '#241a3d');
  gradient.addColorStop(1, '#1a1230');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  // Faint gallery stars twinkling behind the frames.
  for (let i = 0; i < 46; i += 1) {
    const x = (i * 173) % LAYOUT.width;
    const y = (i * 97) % LAYOUT.height;
    const twinkle = 0.14 + 0.12 * Math.sin(phase * 2 + i * 1.7);
    ctx.save();
    ctx.globalAlpha = Math.max(0.04, twinkle);
    drawStar(ctx, x, y, 4.5, '#ffe9b0');
    ctx.restore();
  }
  roundedRect(ctx, 10, 8, LAYOUT.width - 20, LAYOUT.height - 16, 24, null,
    'rgba(201,168,106,.35)', 2);
}

function drawFoundPips(ctx, game, x, y) {
  const scene = currentScene(game);
  const total = scene.differences.length;
  const spacing = 30;
  const startX = x - ((total - 1) * spacing) / 2;
  for (let i = 0; i < total; i += 1) {
    const found = i < game.found.size;
    circle(ctx, startX + i * spacing, y, 11,
      found ? '#2ee66b' : 'rgba(255,243,217,.14)',
      found ? '#fff3d9' : 'rgba(255,243,217,.55)', 2);
    if (found) {
      line(ctx, startX + i * spacing - 5, y, startX + i * spacing - 1, y + 5, '#ffffff', 3);
      line(ctx, startX + i * spacing - 1, y + 5, startX + i * spacing + 6, y - 5, '#ffffff', 3);
    } else {
      label(ctx, '?', startX + i * spacing, y + 1, 13, 'rgba(255,243,217,.75)');
    }
  }
}

export function drawHud(ctx, game, phase) {
  const scene = currentScene(game);
  const remain = remainingCount(game);
  // Title block, top left.
  drawStar(ctx, 44, 40, 15, '#ffd166', phase * 0.25);
  label(ctx, 'TWINLIGHT ATELIER', 68, 38, 31, '#fff3d9', 'left');
  label(ctx, 'spot the difference', 70, 66, 17, '#cbb8ec', 'left', 400, 'Georgia, serif');
  label(ctx, `${game.sceneIndex + 1} · ${scene.title}`, 70, 94, 20, scene.accent, 'left');
  label(ctx, `${scene.difficulty} · ${scene.subtitle}`, 70, 114, 14.5,
    'rgba(255,243,217,.72)', 'left', 400);
  // The remain counter: the single most important number on screen.
  const counterX = 640;
  roundedRect(ctx, counterX - 168, 14, 336, 74, 20, 'rgba(16,10,34,.72)', scene.accent, 2.5);
  if (remain > 0) {
    label(ctx, String(remain), counterX - 86, 52, 56, '#ffd166');
    label(ctx, remain === 1 ? 'difference' : 'differences', counterX + 34, 40, 25, '#fff3d9');
    label(ctx, 'REMAIN', counterX + 34, 68, 25, '#2ee66b');
  } else {
    label(ctx, 'ALL FOUND!', counterX, 52, 38, '#2ee66b');
  }
  drawFoundPips(ctx, game, counterX, 106);
  // Score, streak, hearts and hints, top right.
  label(ctx, 'SCORE', 884, 28, 15, '#cbb8ec');
  label(ctx, game.score.toLocaleString('en-US'), 884, 56, 34, '#fff3d9');
  if (game.streak >= 2) label(ctx, `${game.streak} in a row!`, 884, 84, 16, '#ffd166');
  else label(ctx, `best streak ${game.bestStreak}`, 884, 84, 14.5, 'rgba(255,243,217,.65)', 'center', 400);
  label(ctx, 'HEARTS', 1012, 28, 15, '#cbb8ec');
  for (let i = 0; i < 3; i += 1) {
    drawHeart(ctx, 982 + i * 32, 56, 13, i < game.hearts ? '#e5484d' : 'rgba(255,243,217,.18)');
  }
  label(ctx, game.mistakes === 1 ? '1 miss' : `${game.mistakes} misses`, 1012, 84, 14.5,
    'rgba(255,243,217,.65)', 'center', 400);
  label(ctx, 'HINTS', 1120, 28, 15, '#cbb8ec');
  for (let i = 0; i < Math.max(3, game.hintsLeft); i += 1) {
    const lit = i < game.hintsLeft;
    drawStar(ctx, 1092 + i * 30, 56, 13, lit ? '#ffd166' : 'rgba(255,243,217,.16)');
  }
  label(ctx, game.hintsLeft > 0 ? 'press H' : 'none left', 1120, 84, 14.5,
    'rgba(255,243,217,.65)', 'center', 400);
  // Timer: clock text plus a draining bar that reddens under pressure.
  const fraction = Math.max(0, Math.min(1, game.timeLeft / game.timeLimit));
  const urgent = game.timeLeft <= 20 && game.mode === 'playing';
  label(ctx, formatTime(game.timeLeft), 1216, 40, 32,
    urgent && Math.sin(phase * 8) > 0 ? '#e5484d' : '#fff3d9');
  label(ctx, 'TIME', 1216, 70, 14, '#cbb8ec');
  roundedRect(ctx, 1152, 88, 112, 13, 6, 'rgba(255,243,217,.16)');
  const barColour = fraction > 0.45 ? '#2ee66b' : fraction > 0.2 ? '#f4c542' : '#e5484d';
  if (fraction > 0) {
    roundedRect(ctx, 1152, 88, Math.max(13, 112 * fraction), 13, 6, barColour);
  }
}

export function drawFooter(ctx, game) {
  const messageColours = {
    info: '#fff3d9', good: '#7bf0a2', bad: '#ff9aa5', hint: '#ffd166',
  };
  roundedRect(ctx, 24, 712, 604, 68, 16, 'rgba(16,10,34,.66)', 'rgba(201,168,106,.45)', 1.8);
  label(ctx, game.message, 44, 738, 18.5,
    messageColours[game.messageKind] || '#fff3d9', 'left', 600);
  label(ctx, 'Tap either painting · H hint · P pause · R restart · arrows + Enter to mark',
    44, 764, 14.5, 'rgba(255,243,217,.62)', 'left', 400);
  for (const button of BUTTONS) {
    const disabled = (button.id === 'hint' && (game.hintsLeft <= 0 || game.mode !== 'playing'))
      || (button.id === 'pause' && game.mode !== 'playing' && game.mode !== 'paused');
    const active = (button.id === 'pause' && game.mode === 'paused')
      || (button.id === 'mute' && game.muted);
    roundedRect(ctx, button.x, button.y, button.w, button.h, 14,
      active ? '#7a4a9e' : disabled ? 'rgba(255,243,217,.08)' : '#3a2b5e',
      disabled ? 'rgba(255,243,217,.2)' : '#c9a86a', 2);
    const text = button.id === 'hint' ? `Hint ×${game.hintsLeft}`
      : button.id === 'pause' && game.mode === 'paused' ? 'Resume'
        : button.id === 'mute' ? (game.muted ? 'Muted' : 'Sound')
          : button.label;
    label(ctx, text, button.x + button.w / 2, button.y + 21, 19,
      disabled ? 'rgba(255,243,217,.4)' : '#fff3d9');
    label(ctx, button.key, button.x + button.w / 2, button.y + 41, 12.5,
      disabled ? 'rgba(255,243,217,.3)' : '#cbb8ec', 'center', 400);
  }
}

function overlayCard(ctx, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(14,9,30,.58)';
  ctx.fillRect(0, LAYOUT.panelY - 8, LAYOUT.width, LAYOUT.panelHeight + 16);
  const x = (LAYOUT.width - w) / 2;
  const y = LAYOUT.panelY + (LAYOUT.panelHeight - h) / 2;
  roundedRect(ctx, x + 6, y + 8, w, h, 24, 'rgba(0,0,0,.45)');
  roundedRect(ctx, x, y, w, h, 24, '#2e2150', '#c9a86a', 3);
  ctx.restore();
  return { x, y, w, h };
}

export function drawOverlays(ctx, game, phase) {
  const scene = currentScene(game);
  if (game.mode === 'paused') {
    const card = overlayCard(ctx, 460, 250);
    label(ctx, 'PAUSED', 640, card.y + 62, 44, '#fff3d9');
    label(ctx, 'The twins are holding still for you.', 640, card.y + 108, 19,
      '#cbb8ec', 'center', 400);
    label(ctx, `${remainingCount(game)} differences remain · ${formatTime(game.timeLeft)} left`,
      640, card.y + 148, 20, '#ffd166');
    label(ctx, 'Press P or tap Resume to keep looking', 640, card.y + 198, 17,
      'rgba(255,243,217,.75)', 'center', 400);
    return;
  }
  if (game.mode === 'won') {
    const card = overlayCard(ctx, 540, 312);
    label(ctx, game.completedAll ? 'MASTER OF TWINS!' : 'PAINTING COMPLETE!', 640, card.y + 52, 38, '#2ee66b');
    label(ctx, scene.title, 640, card.y + 92, 23, '#fff3d9');
    const stars = game.stars[game.sceneIndex];
    for (let i = 0; i < 3; i += 1) {
      const bounce = Math.sin(phase * 3 + i * 0.9) * 4;
      drawStar(ctx, 640 + (i - 1) * 76, card.y + 148 + bounce, i === 1 ? 34 : 27,
        i < stars ? '#ffd166' : 'rgba(255,243,217,.18)');
    }
    label(ctx, `Score ${game.score.toLocaleString('en-US')} · ${formatTime(game.timeLeft)} to spare · ${game.mistakes} misses`,
      640, card.y + 206, 20, '#fff3d9');
    const best = game.bestScores[scene.id];
    if (best) label(ctx, `Best for this painting: ${best.toLocaleString('en-US')}`, 640, card.y + 236, 16.5,
      '#cbb8ec', 'center', 400);
    label(ctx, game.completedAll
      ? 'You found every change in the atelier. Press S to revisit a painting.'
      : 'Press Enter for the next painting · S for the gallery',
    640, card.y + 282, 17.5, '#ffd166');
    return;
  }
  if (game.mode === 'lost') {
    const card = overlayCard(ctx, 540, 300);
    label(ctx, 'THE LIGHT FADED', 640, card.y + 58, 38, '#ff9aa5');
    label(ctx, `${remainingCount(game)} differences stayed hidden in ${scene.title}.`,
      640, card.y + 106, 20, '#fff3d9');
    label(ctx, `You found ${game.found.size} of ${scene.differences.length} · score ${game.score.toLocaleString('en-US')}`,
      640, card.y + 146, 19, '#cbb8ec', 'center', 400);
    label(ctx, 'Compare one corner at a time — the twins reward patience.',
      640, card.y + 188, 17, 'rgba(255,243,217,.78)', 'center', 400);
    label(ctx, 'Press R to try this painting again · S for the gallery',
      640, card.y + 240, 18, '#ffd166');
    return;
  }
  if (game.mode === 'select') {
    const card = overlayCard(ctx, 1020, 420);
    label(ctx, 'THE GALLERY', 640, card.y + 48, 38, '#fff3d9');
    label(ctx, 'Four twin paintings, gentle to expert. Finish one to unlock the next.',
      640, card.y + 86, 18, '#cbb8ec', 'center', 400);
    SCENES.forEach((entry, index) => {
      const x = card.x + 36 + index * 242;
      const y = card.y + 118;
      const locked = index >= game.unlocked;
      const current = index === game.sceneIndex;
      roundedRect(ctx, x, y, 222, 232, 18, locked ? 'rgba(255,243,217,.06)' : '#3a2b5e',
        current ? '#ffd166' : entry.accent, current ? 3.5 : 2.2);
      // Miniature twin frames as the card artwork.
      roundedRect(ctx, x + 18, y + 18, 84, 78, 8, locked ? '#4a4266' : entry.accent);
      roundedRect(ctx, x + 118, y + 18, 84, 78, 8, locked ? '#4a4266' : entry.accent);
      ctx.save();
      ctx.globalAlpha = locked ? 0.35 : 0.9;
      drawStar(ctx, x + 60, y + 57, 17, '#fff3d9');
      drawStar(ctx, x + 160, y + 57, 13, '#fff3d9');
      ctx.restore();
      label(ctx, locked ? 'LOCKED' : entry.title, x + 111, y + 126, locked ? 20 : 19.5,
        locked ? 'rgba(255,243,217,.5)' : '#fff3d9');
      label(ctx, `${entry.difficulty} · ${entry.differences.length} differences`, x + 111, y + 154, 15.5,
        entry.accent, 'center', 600);
      label(ctx, `${formatTime(entry.timeLimit)} · ${entry.hints} hints`, x + 111, y + 178, 15,
        'rgba(255,243,217,.7)', 'center', 400);
      for (let s = 0; s < 3; s += 1) {
        drawStar(ctx, x + 83 + s * 28, y + 208, 11,
          s < game.stars[index] ? '#ffd166' : 'rgba(255,243,217,.18)');
      }
      label(ctx, String(index + 1), x + 111, y + 28, 15, 'rgba(23,18,38,.85)');
    });
    label(ctx, 'Tap a painting or press 1–4 · Esc to return', 640, card.y + 386, 17, '#ffd166');
  }
}

export function sceneCardAt(game, px, py) {
  if (game.mode !== 'select') return -1;
  const cardX = (LAYOUT.width - 1020) / 2;
  const cardY = LAYOUT.panelY + (LAYOUT.panelHeight - 420) / 2;
  for (let index = 0; index < SCENES.length; index += 1) {
    const x = cardX + 36 + index * 242;
    const y = cardY + 118;
    if (px >= x && px <= x + 222 && py >= y && py <= y + 232 && index < game.unlocked) {
      return index;
    }
  }
  return -1;
}
