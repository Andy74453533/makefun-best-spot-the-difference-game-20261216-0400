// Game state and rules: scoring, hearts, hints, the countdown, scene
// progression and saved best results. Rendering and input read this state;
// only the functions here change it.

import { SCENES, sceneAt } from './scene-catalogue.js';

const STORAGE_KEY = 'twinlight-atelier-best-v1';

export const LAYOUT = {
  width: 1280,
  height: 800,
  hudHeight: 118,
  panelY: 132,
  panelHeight: 560,
  leftPanelX: 24,
  rightPanelX: 656,
  panelWidth: 600,
  footerY: 706,
};

export function createGame() {
  return {
    mode: 'playing', // playing | paused | won | lost | select
    sceneIndex: 0,
    found: new Set(),
    foundOrder: [],
    score: 0,
    sceneStartScore: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hearts: 3,
    hintsLeft: SCENES[0].hints,
    hintsUsed: 0,
    timeLeft: SCENES[0].timeLimit,
    timeLimit: SCENES[0].timeLimit,
    elapsedInScene: 0,
    message: 'Two paintings, almost twins. Tap every change you can find.',
    messageKind: 'info',
    hint: null, // { differenceId, x, y, until }
    wrongMarks: [], // { panel, x, y, until }
    foundFlashes: [], // { differenceId, startedAt }
    crosshair: { panel: 1, x: 300, y: 280, visible: false },
    unlocked: 1,
    stars: [0, 0, 0, 0],
    bestScores: loadBestScores(),
    muted: false,
    frozen: false, // screenshot mode: no countdown, fixed animation phase
    lastTickSecond: -1,
    shakeUntil: 0,
    completedAll: false,
  };
}

function loadBestScores() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (error) {
    return {};
  }
}

function saveBestScores(game) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(game.bestScores));
  } catch (error) {
    // Private browsing can refuse storage; the game plays on regardless.
  }
}

export function currentScene(game) {
  return sceneAt(game.sceneIndex);
}

export function remainingCount(game) {
  return currentScene(game).differences.length - game.found.size;
}

export function startScene(game, sceneIndex, keepScore) {
  const scene = sceneAt(sceneIndex);
  game.sceneIndex = sceneIndex;
  game.mode = 'playing';
  game.found = new Set();
  game.foundOrder = [];
  if (!keepScore) game.score = 0;
  game.sceneStartScore = game.score;
  game.streak = 0;
  game.mistakes = 0;
  game.hearts = 3;
  game.hintsLeft = scene.hints;
  game.hintsUsed = 0;
  game.timeLimit = scene.timeLimit;
  game.timeLeft = scene.timeLimit;
  game.elapsedInScene = 0;
  game.hint = null;
  game.wrongMarks = [];
  game.foundFlashes = [];
  game.lastTickSecond = -1;
  game.message = `${scene.title}: find ${scene.differences.length} differences before the light fades.`;
  game.messageKind = 'info';
  return scene;
}

export function restartScene(game) {
  game.score = game.sceneStartScore;
  return startScene(game, game.sceneIndex, true);
}

export function markDifference(game, difference, now) {
  game.found.add(difference.id);
  game.foundOrder.push(difference.id);
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const points = 200 + (game.streak - 1) * 25;
  game.score += points;
  game.foundFlashes.push({ differenceId: difference.id, startedAt: now });
  if (game.hint && game.hint.differenceId === difference.id) game.hint = null;
  const left = remainingCount(game);
  if (left === 0) {
    finishScene(game);
  } else {
    game.message = `Found: ${difference.label}. +${points} · ${left} to go.`;
    game.messageKind = 'good';
  }
  return points;
}

export function markMistake(game, panel, x, y, now) {
  game.mistakes += 1;
  game.streak = 0;
  game.score = Math.max(game.sceneStartScore, game.score - 75);
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.wrongMarks.push({ panel, x, y, until: now + 900 });
  game.shakeUntil = now + 260;
  if (game.mistakes % 3 === 0 && game.hearts > 0) {
    game.hearts -= 1;
    game.message = 'Three misses cost a heart. Slow down and compare corner by corner.';
  } else {
    game.message = 'Not a difference — that detail is identical. −5 seconds.';
  }
  game.messageKind = 'bad';
  if (game.hearts <= 0) {
    game.mode = 'lost';
    game.message = 'Out of hearts. The paintings keep their secrets this time.';
  } else if (game.timeLeft <= 0) {
    game.mode = 'lost';
    game.message = 'The light faded before every difference was found.';
  }
}

export function useHint(game, now) {
  if (game.mode !== 'playing' || game.hintsLeft <= 0) return null;
  const scene = currentScene(game);
  const unfound = scene.differences.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return null;
  // Hint the unfound difference nearest the centre of the painting first,
  // so the pulsing region always teaches the player where to look next.
  const target = unfound.slice().sort((a, b) => {
    const da = (a.x - 300) ** 2 + (a.y - 280) ** 2;
    const db = (b.x - 300) ** 2 + (b.y - 280) ** 2;
    return da - db;
  })[0];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(game.sceneStartScore, game.score - 150);
  game.timeLeft = Math.max(1, game.timeLeft - 10);
  game.hint = { differenceId: target.id, x: target.x, y: target.y, until: now + 4200 };
  game.message = 'Hint: look inside the pulsing ring. −150 points, −10 seconds.';
  game.messageKind = 'hint';
  return target;
}

export function starsForScene(game) {
  let stars = 1;
  if (game.mistakes <= 3 && game.hintsUsed <= 1) stars = 2;
  if (game.mistakes <= 1 && game.hintsUsed === 0 && game.timeLeft > game.timeLimit * 0.25) stars = 3;
  return stars;
}

export function finishScene(game) {
  const scene = currentScene(game);
  const timeBonus = Math.round(game.timeLeft) * 5;
  const heartBonus = game.hearts * 100;
  game.score += timeBonus + heartBonus;
  const stars = starsForScene(game);
  game.stars[game.sceneIndex] = Math.max(game.stars[game.sceneIndex], stars);
  game.unlocked = Math.max(game.unlocked, Math.min(SCENES.length, game.sceneIndex + 2));
  game.completedAll = game.sceneIndex === SCENES.length - 1;
  game.mode = 'won';
  game.message = `Every difference found in ${scene.title}. Time bonus +${timeBonus}, hearts +${heartBonus}.`;
  game.messageKind = 'good';
  const previousBest = game.bestScores[scene.id] || 0;
  if (game.score > previousBest) {
    game.bestScores[scene.id] = game.score;
    saveBestScores(game);
  }
  return { stars, timeBonus, heartBonus };
}

export function advanceTime(game, deltaSeconds, now) {
  if (game.mode !== 'playing' || game.frozen) return null;
  game.elapsedInScene += deltaSeconds;
  game.timeLeft = Math.max(0, game.timeLeft - deltaSeconds);
  game.wrongMarks = game.wrongMarks.filter((mark) => mark.until > now);
  if (game.hint && game.hint.until <= now) game.hint = null;
  const wholeSecond = Math.ceil(game.timeLeft);
  let ticked = false;
  if (wholeSecond !== game.lastTickSecond) {
    game.lastTickSecond = wholeSecond;
    ticked = wholeSecond <= 10 && wholeSecond > 0;
  }
  if (game.timeLeft <= 0 && remainingCount(game) > 0) {
    game.mode = 'lost';
    game.message = 'The light faded before every difference was found.';
    game.messageKind = 'bad';
    return 'lost';
  }
  return ticked ? 'tick' : null;
}

export function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}
