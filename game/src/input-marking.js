// Input and marking: pointer taps on either painting, footer buttons,
// gallery cards and full keyboard play with a movable crosshair.

import {
  LAYOUT, currentScene, markDifference, markMistake, restartScene,
  startScene, useHint,
} from './game-state.js';
import { BUTTONS, sceneCardAt } from './render-hud.js';
import { panelOrigin } from './render-panels.js';
import {
  playClick, playFound, playHint, playLose, playMiss, playWin, setMuted,
} from './synth-audio.js';

export function panelAtPoint(px, py) {
  for (let panel = 0; panel < 2; panel += 1) {
    const origin = panelOrigin(panel);
    if (px >= origin.x && px < origin.x + LAYOUT.panelWidth
      && py >= origin.y && py < origin.y + LAYOUT.panelHeight) {
      return { panel, x: px - origin.x, y: py - origin.y };
    }
  }
  return null;
}

export function nearestDifference(game, x, y) {
  const scene = currentScene(game);
  let best = null;
  let bestDistance = Infinity;
  for (const difference of scene.differences) {
    const distance = Math.hypot(difference.x - x, difference.y - y);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = difference;
    }
  }
  return { difference: best, distance: bestDistance };
}

export function attemptMark(game, panel, x, y, now) {
  if (game.mode !== 'playing') return 'ignored';
  const { difference, distance } = nearestDifference(game, x, y);
  if (difference && distance <= Math.max(44, difference.r + 8)) {
    if (game.found.has(difference.id)) {
      game.message = 'Already ringed — that one is safely found.';
      game.messageKind = 'info';
      playClick();
      return 'already';
    }
    markDifference(game, difference, now);
    if (game.mode === 'won') playWin();
    else playFound(game.streak);
    return 'found';
  }
  markMistake(game, panel, x, y, now);
  if (game.mode === 'lost') playLose();
  else playMiss();
  return 'miss';
}

export function pressButton(game, buttonId, now) {
  if (buttonId === 'hint') {
    const target = useHint(game, now);
    if (target) playHint();
    else playClick();
  } else if (buttonId === 'pause') {
    if (game.mode === 'playing') { game.mode = 'paused'; playClick(); }
    else if (game.mode === 'paused') { game.mode = 'playing'; playClick(); }
  } else if (buttonId === 'restart') {
    restartScene(game);
    playClick();
  } else if (buttonId === 'scenes') {
    game.mode = game.mode === 'select' ? 'playing' : 'select';
    playClick();
  } else if (buttonId === 'mute') {
    game.muted = !game.muted;
    setMuted(game.muted);
    if (!game.muted) playClick();
  }
}

export function handlePointer(game, px, py, now) {
  const cardIndex = sceneCardAt(game, px, py);
  if (cardIndex >= 0) {
    startScene(game, cardIndex, cardIndex !== 0);
    playClick();
    return;
  }
  for (const button of BUTTONS) {
    if (px >= button.x && px <= button.x + button.w
      && py >= button.y && py <= button.y + button.h) {
      pressButton(game, button.id, now);
      return;
    }
  }
  if (game.mode === 'won' || game.mode === 'lost' || game.mode === 'paused') return;
  const hit = panelAtPoint(px, py);
  if (hit) {
    game.crosshair.panel = hit.panel;
    game.crosshair.x = hit.x;
    game.crosshair.y = hit.y;
    attemptMark(game, hit.panel, hit.x, hit.y, now);
  }
}

export function handleKey(game, key, now) {
  const lower = key.toLowerCase();
  if (lower === 'h') { pressButton(game, 'hint', now); return true; }
  if (lower === 'p') { pressButton(game, 'pause', now); return true; }
  if (lower === 'r') { pressButton(game, 'restart', now); return true; }
  if (lower === 's') { pressButton(game, 'scenes', now); return true; }
  if (lower === 'm') { pressButton(game, 'mute', now); return true; }
  if (key === 'Escape') {
    if (game.mode === 'select' || game.mode === 'paused') game.mode = 'playing';
    return true;
  }
  if (game.mode === 'select' && ['1', '2', '3', '4'].includes(key)) {
    const index = Number(key) - 1;
    if (index < game.unlocked) {
      startScene(game, index, index !== 0);
      playClick();
    }
    return true;
  }
  if (key === 'Enter') {
    if (game.mode === 'won' && !game.completedAll) {
      startScene(game, game.sceneIndex + 1, true);
      playClick();
    } else if (game.mode === 'playing') {
      game.crosshair.visible = true;
      attemptMark(game, game.crosshair.panel, game.crosshair.x, game.crosshair.y, now);
    }
    return true;
  }
  const step = 26;
  const crosshair = game.crosshair;
  if (key.startsWith('Arrow')) {
    crosshair.visible = true;
    if (key === 'ArrowLeft') {
      crosshair.x -= step;
      if (crosshair.x < 0 && crosshair.panel === 1) {
        crosshair.panel = 0;
        crosshair.x = LAYOUT.panelWidth - 12;
      }
    } else if (key === 'ArrowRight') {
      crosshair.x += step;
      if (crosshair.x > LAYOUT.panelWidth && crosshair.panel === 0) {
        crosshair.panel = 1;
        crosshair.x = 12;
      }
    } else if (key === 'ArrowUp') crosshair.y -= step;
    else if (key === 'ArrowDown') crosshair.y += step;
    crosshair.x = Math.max(8, Math.min(LAYOUT.panelWidth - 8, crosshair.x));
    crosshair.y = Math.max(8, Math.min(LAYOUT.panelHeight - 8, crosshair.y));
    return true;
  }
  if (key === ' ') {
    if (game.mode === 'playing') {
      crosshair.visible = true;
      attemptMark(game, crosshair.panel, crosshair.x, crosshair.y, now);
    }
    return true;
  }
  return false;
}

export function attachInput(canvas, game) {
  const toGamePoint = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * LAYOUT.width,
      y: ((event.clientY - rect.top) / rect.height) * LAYOUT.height,
    };
  };
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    const point = toGamePoint(event);
    handlePointer(game, point.x, point.y, performance.now());
  });
  window.addEventListener('keydown', (event) => {
    if (handleKey(game, event.key, performance.now())) event.preventDefault();
  });
}
