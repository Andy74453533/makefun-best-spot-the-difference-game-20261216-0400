// The four paintings in play order, with their difficulty settings.
// Each scene module owns its artwork and its difference zones; this file
// only arranges them into a gentle-to-tricky progression.

import { drawHarbourDawn, HARBOUR_DIFFERENCES } from './scene-harbour-dawn.js';
import { drawGreenhouse, GREENHOUSE_DIFFERENCES } from './scene-greenhouse.js';
import { drawNightMarket, NIGHT_MARKET_DIFFERENCES } from './scene-night-market.js';
import { drawObservatory, OBSERVATORY_DIFFERENCES } from './scene-observatory.js';

export const PANEL_WIDTH = 600;
export const PANEL_HEIGHT = 560;

export const SCENES = [
  {
    id: 'harbour-dawn',
    title: 'Harbour Dawn',
    subtitle: 'Gulls, sails and a lighthouse waking up',
    difficulty: 'Gentle',
    timeLimit: 150,
    hints: 3,
    accent: '#f4a259',
    draw: drawHarbourDawn,
    differences: HARBOUR_DIFFERENCES,
  },
  {
    id: 'fern-greenhouse',
    title: 'The Fern Greenhouse',
    subtitle: 'Sunbeams, seedlings and a sleeping cat',
    difficulty: 'Curious',
    timeLimit: 180,
    hints: 3,
    accent: '#6ab04c',
    draw: drawGreenhouse,
    differences: GREENHOUSE_DIFFERENCES,
  },
  {
    id: 'lantern-night-market',
    title: 'Lantern Night Market',
    subtitle: 'Noodles, moon tea and string lights',
    difficulty: 'Tricky',
    timeLimit: 210,
    hints: 2,
    accent: '#e56b8c',
    draw: drawNightMarket,
    differences: NIGHT_MARKET_DIFFERENCES,
  },
  {
    id: 'observatory-library',
    title: 'The Observatory Library',
    subtitle: 'Star charts, brass and quiet shelves',
    difficulty: 'Expert',
    timeLimit: 240,
    hints: 2,
    accent: '#a8c8ec',
    draw: drawObservatory,
    differences: OBSERVATORY_DIFFERENCES,
  },
];

export function sceneAt(index) {
  return SCENES[Math.max(0, Math.min(SCENES.length - 1, index))];
}

export function totalDifferences() {
  return SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
}
