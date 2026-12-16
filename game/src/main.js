// Twinlight Atelier — entry point. Wires the canvas, the game state, the
// input handlers and the render loop together; all rules live in
// game-state.js and all painting lives in the scene modules.

import { advanceTime, createGame, startScene } from './game-state.js';
import { attachInput } from './input-marking.js';
import { drawPanels } from './render-panels.js';
import { drawBackdrop, drawFooter, drawHud, drawOverlays } from './render-hud.js';
import { applyScreenshotState, screenshotPhase } from './screenshot-scenes.js';
import { playLose, playTick } from './synth-audio.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const game = createGame();
startScene(game, 0, false);

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const inScreenshotMode = applyScreenshotState(game, shotName);
const fixedPhase = screenshotPhase(shotName);

attachInput(canvas, game);

// If the player switches tabs mid-painting, hold the countdown for them
// instead of letting the light fade while nobody is looking.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.mode === 'playing' && !inScreenshotMode) {
    game.mode = 'paused';
    game.message = 'Paused while you were away. Press P to keep looking.';
    game.messageKind = 'info';
  }
});

let lastTimestamp = performance.now();

function renderFrame(timestamp) {
  const deltaSeconds = Math.min(0.1, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;
  if (!inScreenshotMode) {
    const event = advanceTime(game, deltaSeconds, timestamp);
    if (event === 'tick') playTick();
    if (event === 'lost') playLose();
  }
  const phase = fixedPhase !== null ? fixedPhase : timestamp / 1000;
  const now = inScreenshotMode ? 100000 : timestamp;
  drawBackdrop(ctx, phase);
  drawHud(ctx, game, phase);
  drawPanels(ctx, game, phase, now);
  drawFooter(ctx, game);
  drawOverlays(ctx, game, phase);
  window.requestAnimationFrame(renderFrame);
}

window.requestAnimationFrame(renderFrame);

// Exposed for local debugging in the browser console; harmless in play.
window.twinlightAtelier = { game, startScene };
