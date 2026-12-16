// Deterministic screenshot states, selected with ?shot=cover|greenhouse|
// hint|win. Each state is a real game position: differences genuinely
// marked, the counter, timer, hearts and hints all mid-game.

import { currentScene, startScene } from './game-state.js';

function markFound(game, indexes) {
  const scene = currentScene(game);
  game.found = new Set(indexes.map((i) => scene.differences[i].id));
  game.foundOrder = indexes.map((i) => scene.differences[i].id);
}

export function applyScreenshotState(game, shotName) {
  if (!shotName) return false;
  game.frozen = true;
  game.unlocked = 4;

  if (shotName === 'cover') {
    startScene(game, 0, false);
    markFound(game, [0, 2, 5, 6]);
    game.score = 950;
    game.streak = 3;
    game.bestStreak = 3;
    game.mistakes = 1;
    game.hearts = 3;
    game.hintsLeft = 2;
    game.timeLeft = 96;
    game.message = 'Found: the buoy was repainted. +250 · 4 to go.';
    game.messageKind = 'good';
    return true;
  }
  if (shotName === 'greenhouse' || shotName === 'scene2') {
    startScene(game, 1, true);
    markFound(game, [1, 3, 5]);
    game.score = 1740;
    game.streak = 2;
    game.bestStreak = 4;
    game.mistakes = 2;
    game.hearts = 3;
    game.hintsLeft = 2;
    game.timeLeft = 121;
    game.message = 'Found: the watering can was repainted. +225 · 5 to go.';
    game.messageKind = 'good';
    return true;
  }
  if (shotName === 'hint') {
    startScene(game, 2, true);
    markFound(game, [2, 6]);
    const scene = currentScene(game);
    const target = scene.differences[4];
    game.hint = { differenceId: target.id, x: target.x, y: target.y, until: Number.MAX_SAFE_INTEGER };
    game.score = 2310;
    game.streak = 2;
    game.bestStreak = 5;
    game.mistakes = 3;
    game.hearts = 2;
    game.hintsLeft = 1;
    game.hintsUsed = 1;
    game.timeLeft = 88;
    game.message = 'Hint: look inside the pulsing ring. −150 points, −10 seconds.';
    game.messageKind = 'hint';
    return true;
  }
  if (shotName === 'win') {
    startScene(game, 3, true);
    const scene = currentScene(game);
    markFound(game, scene.differences.map((unused, index) => index));
    game.score = 4860;
    game.streak = 6;
    game.bestStreak = 8;
    game.mistakes = 1;
    game.hearts = 3;
    game.hintsLeft = 2;
    game.timeLeft = 74;
    game.stars = [3, 3, 2, 3];
    game.mode = 'won';
    game.completedAll = true;
    game.bestScores[scene.id] = 4860;
    game.message = 'Every difference found in The Observatory Library.';
    game.messageKind = 'good';
    return true;
  }
  if (shotName === 'gallery' || shotName === 'select') {
    startScene(game, 1, true);
    markFound(game, [0, 4]);
    game.stars = [3, 2, 0, 0];
    game.unlocked = 3;
    game.score = 1620;
    game.timeLeft = 132;
    game.mode = 'select';
    return true;
  }
  game.frozen = false;
  return false;
}

export function screenshotPhase(shotName) {
  // A fixed animation phase keeps rings, pulses and stars identical
  // between captures while still showing them mid-motion.
  return shotName ? 2.35 : null;
}
