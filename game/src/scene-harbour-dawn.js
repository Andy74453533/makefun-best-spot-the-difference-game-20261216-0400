// Scene 1 — Harbour Dawn. The left panel is the original painting; the
// right panel (variant 1) quietly changes eight details. Each change is
// an explicit toggle below and has a matching click zone in DIFFERENCES.

import {
  circle, curve, drawBird, drawCloud, drawStar, drawWindow, ellipse,
  fillRect, label, line, polygon, roundedRect, seededRandom, verticalGradient,
} from './drawing-helpers.js';

export const HARBOUR_DIFFERENCES = [
  { id: 'lighthouse-band', x: 88, y: 248, r: 40, label: 'the lighthouse band changed colour' },
  { id: 'missing-gull', x: 228, y: 82, r: 38, label: 'a gull flew away' },
  { id: 'sail-emblem', x: 306, y: 330, r: 42, label: 'the sail emblem changed' },
  { id: 'clock-hands', x: 486, y: 196, r: 38, label: 'the harbour clock tells a new time' },
  { id: 'dark-window', x: 418, y: 282, r: 36, label: 'a cottage window went dark' },
  { id: 'mast-pennant', x: 392, y: 238, r: 38, label: 'the mast pennant changed colour' },
  { id: 'buoy-colour', x: 168, y: 442, r: 38, label: 'the buoy was repainted' },
  { id: 'barrel-count', x: 522, y: 478, r: 44, label: 'a barrel joined the dock' },
];

function drawSkyAndSun(ctx, variant) {
  verticalGradient(ctx, 0, 0, 600, 330, [
    [0, '#2e5f7a'], [0.38, '#7fb0b5'], [0.68, '#f6c177'], [1, '#f9e2ae'],
  ]);
  // Sun low over the water, with a soft halo and short rays.
  ctx.save();
  ctx.globalAlpha = 0.28;
  circle(ctx, 318, 238, 74, '#ffe9b0');
  ctx.globalAlpha = 0.35;
  circle(ctx, 318, 238, 54, '#ffe9b0');
  ctx.restore();
  circle(ctx, 318, 238, 38, '#ffdf8e');
  circle(ctx, 318, 238, 31, '#fff0bb');
  for (let i = 0; i < 12; i += 1) {
    const angle = (i * Math.PI) / 6;
    line(ctx, 318 + Math.cos(angle) * 46, 238 + Math.sin(angle) * 46,
      318 + Math.cos(angle) * 58, 238 + Math.sin(angle) * 58, 'rgba(255,220,140,.65)', 3);
  }
  drawCloud(ctx, 118, 64, 0.9, '#f7e8d8', 0.9);
  drawCloud(ctx, 452, 52, 1.05, '#f3dfd2', 0.88);
  drawCloud(ctx, 540, 118, 0.72, '#f9ead6', 0.8);
  drawCloud(ctx, 250, 128, 0.62, '#fdeeda', 0.72);
  drawCloud(ctx, 70, 142, 0.55, '#fdeeda', 0.65);
  // Gulls: the middle bird of the trio is difference #2.
  drawBird(ctx, 176, 96, 0.9, '#274156');
  if (variant === 0) drawBird(ctx, 228, 82, 1.05, '#274156');
  drawBird(ctx, 282, 104, 0.8, '#33566e');
  drawBird(ctx, 508, 88, 0.75, '#33566e');
  drawBird(ctx, 548, 70, 0.6, '#274156');
}

function drawHeadland(ctx) {
  polygon(ctx, [[0, 300], [90, 238], [190, 282], [270, 318], [0, 340]], '#4d7a72');
  polygon(ctx, [[0, 322], [120, 272], [230, 316], [300, 340], [0, 356]], '#3d665f');
  polygon(ctx, [[430, 318], [520, 262], [600, 300], [600, 348], [470, 348]], '#557f74');
  // Tiny pines dotted along both headlands.
  const random = seededRandom(41);
  for (let i = 0; i < 26; i += 1) {
    const x = 8 + random() * 240;
    const y = 258 + random() * 52;
    const s = 0.55 + random() * 0.7;
    polygon(ctx, [[x, y - 16 * s], [x - 6 * s, y], [x + 6 * s, y]], '#2c5249');
    line(ctx, x, y, x, y + 5 * s, '#4a3527', 2);
  }
  for (let i = 0; i < 14; i += 1) {
    const x = 470 + random() * 122;
    const y = 282 + random() * 42;
    const s = 0.5 + random() * 0.6;
    polygon(ctx, [[x, y - 15 * s], [x - 6 * s, y], [x + 6 * s, y]], '#2c5249');
  }
}

function drawLighthouse(ctx, variant) {
  // Rocky point.
  polygon(ctx, [[18, 356], [58, 322], [118, 318], [152, 352], [140, 372], [30, 372]], '#5d5a68');
  polygon(ctx, [[40, 352], [76, 330], [112, 340], [96, 362], [52, 362]], '#716d7e');
  // Tapered tower with painted bands; the middle band is difference #1.
  polygon(ctx, [[66, 322], [74, 168], [102, 168], [110, 322]], '#f6efe2');
  polygon(ctx, [[70, 272], [73, 226], [103, 226], [106, 272]],
    variant === 1 ? '#2a9d8f' : '#d1495b');
  polygon(ctx, [[72, 212], [74, 178], [102, 178], [104, 212]], '#d1495b');
  polygon(ctx, [[68, 322], [70, 288], [106, 288], [108, 322]], '#d1495b');
  ctx.save();
  ctx.globalAlpha = 0.16;
  polygon(ctx, [[92, 168], [102, 168], [110, 322], [98, 322]], '#7a5c48');
  ctx.restore();
  drawWindow(ctx, 82, 238, 13, 18, true, '#6b4a3a');
  roundedRect(ctx, 80, 296, 16, 26, 7, '#5b3a2e');
  circle(ctx, 92, 309, 2, '#ffd166');
  // Gallery, lamp room and cap.
  fillRect(ctx, 62, 160, 52, 8, '#33415e');
  for (let i = 0; i < 7; i += 1) line(ctx, 66 + i * 8, 160, 66 + i * 8, 148, '#33415e', 2);
  line(ctx, 62, 148, 114, 148, '#33415e', 2.5);
  roundedRect(ctx, 72, 122, 32, 28, 4, '#ffe6a3', '#33415e', 3);
  line(ctx, 88, 122, 88, 150, '#33415e', 2);
  circle(ctx, 88, 136, 7, '#fff6cf');
  polygon(ctx, [[66, 124], [88, 98], [110, 124]], '#33415e');
  circle(ctx, 88, 95, 4, '#d1495b');
  // Beam sweeping out over the harbour.
  ctx.save();
  ctx.globalAlpha = 0.13;
  polygon(ctx, [[104, 132], [330, 196], [330, 252]], '#fff2b8');
  ctx.restore();
}

function drawCottage(ctx, x, y, w, h, wall, roof, variant, darkWindowHere) {
  fillRect(ctx, x, y, w, h, wall);
  ctx.save();
  ctx.globalAlpha = 0.14;
  fillRect(ctx, x + w - 10, y, 10, h, '#5b3a2e');
  ctx.restore();
  polygon(ctx, [[x - 7, y + 2], [x + w / 2, y - 30], [x + w + 7, y + 2]], roof);
  line(ctx, x - 7, y + 2, x + w + 7, y + 2, 'rgba(60,35,25,.5)', 3);
  fillRect(ctx, x + w - 20, y - 34, 11, 24, '#8a5a44');
  fillRect(ctx, x + w - 22, y - 38, 15, 6, '#6b4232');
  // Chimney smoke curls.
  ctx.save();
  ctx.globalAlpha = 0.55;
  circle(ctx, x + w - 14, y - 48, 6, '#f4ece0');
  circle(ctx, x + w - 8, y - 60, 8, '#f4ece0');
  circle(ctx, x + w + 1, y - 74, 10, '#f4ece0');
  ctx.restore();
  const cols = Math.max(2, Math.floor(w / 30));
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const wx = x + 10 + col * ((w - 34) / Math.max(1, cols - 1 || 1));
      const wy = y + 14 + row * 34;
      const isDarkOne = darkWindowHere && row === 1 && col === 0;
      drawWindow(ctx, wx, wy, 17, 22, !(isDarkOne && variant === 1));
      // Flower box under the top windows.
      if (row === 0) {
        fillRect(ctx, wx - 2, wy + 23, 21, 6, '#7a4a34');
        circle(ctx, wx + 3, wy + 22, 3.4, '#e56b8c');
        circle(ctx, wx + 10, wy + 21, 3.4, '#f4a259');
        circle(ctx, wx + 17, wy + 22, 3.4, '#e56b8c');
      }
    }
  }
  roundedRect(ctx, x + w / 2 - 10, y + h - 34, 20, 34, 8, '#5b3a2e');
  circle(ctx, x + w / 2 + 5, y + h - 17, 2.2, '#ffd166');
}

function drawHarbourTown(ctx, variant) {
  drawCottage(ctx, 356, 252, 76, 96, '#f2d8b3', '#b5543f', variant, false);
  drawCottage(ctx, 402, 238, 84, 110, '#f6e7ce', '#7a4a63', variant, true);
  drawCottage(ctx, 512, 258, 72, 90, '#eec9a8', '#43617a', variant, false);
  // Clock tower between the cottages; its hands are difference #4.
  fillRect(ctx, 468, 214, 38, 134, '#e8dcc4');
  ctx.save();
  ctx.globalAlpha = 0.15;
  fillRect(ctx, 496, 214, 10, 134, '#5b3a2e');
  ctx.restore();
  polygon(ctx, [[462, 216], [487, 178], [512, 216]], '#33415e');
  circle(ctx, 487, 174, 4, '#d1495b');
  circle(ctx, 487, 196, 17, '#fff8e6', '#33415e', 3.5);
  for (let i = 0; i < 12; i += 1) {
    const angle = (i * Math.PI) / 6;
    line(ctx, 487 + Math.cos(angle) * 13, 196 + Math.sin(angle) * 13,
      487 + Math.cos(angle) * 15, 196 + Math.sin(angle) * 15, '#33415e', 1.6);
  }
  if (variant === 0) {
    line(ctx, 487, 196, 487, 184, '#33415e', 3);
    line(ctx, 487, 196, 497, 201, '#33415e', 3);
  } else {
    line(ctx, 487, 196, 478, 188, '#33415e', 3);
    line(ctx, 487, 196, 487, 208, '#33415e', 3);
  }
  circle(ctx, 487, 196, 2.6, '#d1495b');
  drawWindow(ctx, 479, 232, 16, 24, true);
  drawWindow(ctx, 479, 272, 16, 24, false);
  roundedRect(ctx, 477, 312, 20, 36, 9, '#5b3a2e');
}

function drawWater(ctx, variant) {
  verticalGradient(ctx, 0, 344, 600, 130, [[0, '#e9b87c'], [0.25, '#5f9ea6'], [1, '#2f6f7e']]);
  // Sun glitter path.
  const random = seededRandom(97);
  for (let i = 0; i < 46; i += 1) {
    const y = 352 + random() * 104;
    const spread = 18 + (y - 344) * 0.55;
    const x = 318 + (random() - 0.5) * 2 * spread;
    const w = 8 + random() * 26;
    ctx.save();
    ctx.globalAlpha = 0.35 + random() * 0.45;
    line(ctx, x - w / 2, y, x + w / 2, y, '#ffe3a1', 2.4);
    ctx.restore();
  }
  // Wavelets everywhere else.
  for (let i = 0; i < 90; i += 1) {
    const x = random() * 600;
    const y = 352 + random() * 112;
    const w = 10 + random() * 22;
    ctx.save();
    ctx.globalAlpha = 0.18 + random() * 0.3;
    curve(ctx, x - w / 2, y, x, y - 3, x + w / 2, y, '#dff3ee', 1.8);
    ctx.restore();
  }
  // Buoy bobbing left of the boats; its paint is difference #7.
  const buoyColour = variant === 1 ? '#f4c542' : '#d1495b';
  ellipse(ctx, 168, 458, 26, 6, 'rgba(20,60,70,.35)');
  polygon(ctx, [[152, 452], [158, 428], [178, 428], [184, 452]], buoyColour);
  fillRect(ctx, 156, 438, 24, 7, '#fff6e6');
  line(ctx, 168, 428, 168, 414, '#33415e', 3);
  circle(ctx, 168, 410, 5, buoyColour, '#33415e', 2);
  curve(ctx, 138, 460, 168, 468, 198, 460, 'rgba(230,250,245,.7)', 2.5);
}

function drawSailBoat(ctx, x, y, scale, hullColour, sailColour, emblem, variant) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 34, 62, 8, 'rgba(20,60,70,.35)');
  // Rigging behind the sails.
  line(ctx, 0, -118, -52, 8, 'rgba(51,65,94,.75)', 1.6);
  line(ctx, 0, -118, 54, 8, 'rgba(51,65,94,.75)', 1.6);
  // Main sail and jib.
  polygon(ctx, [[3, -112], [3, 2], [50, 2]], sailColour, 'rgba(120,90,60,.55)', 2);
  polygon(ctx, [[-3, -104], [-3, 2], [-44, 2]], '#fff8ea', 'rgba(120,90,60,.55)', 2);
  curve(ctx, 3, -70, 30, -46, 34, -8, 'rgba(160,120,80,.4)', 1.6);
  if (emblem === 'star-or-moon') {
    if (variant === 0) {
      drawStar(ctx, 22, -42, 13, '#d1495b');
    } else {
      circle(ctx, 22, -42, 12, '#4361a8');
      circle(ctx, 28, -46, 10, sailColour);
    }
  } else if (emblem === 'stripe') {
    polygon(ctx, [[6, -58], [30, -58], [40, -34], [6, -34]], '#2a9d8f');
  }
  line(ctx, 0, -122, 0, 12, '#6b4a3a', 4);
  // Hull with a painted stripe and portholes.
  polygon(ctx, [[-58, 4], [58, 4], [42, 30], [-38, 30]], hullColour);
  polygon(ctx, [[-58, 4], [58, 4], [54, 13], [-52, 13]], '#fff3d9');
  for (let i = 0; i < 4; i += 1) circle(ctx, -30 + i * 20, 20, 3.6, '#ffe6a3', '#33415e', 1.4);
  roundedRect(ctx, -16, -8, 32, 13, 3, '#8a5a44');
  ctx.restore();
}

function drawBoats(ctx, variant) {
  drawSailBoat(ctx, 238, 404, 0.72, '#43617a', '#f6e3c2', 'stripe', variant);
  drawSailBoat(ctx, 306, 386, 1.0, '#b5543f', '#fdf3dd', 'star-or-moon', variant);
  // Small fishing boat with crates and a lantern, right side.
  ctx.save();
  ctx.translate(492, 420);
  ellipse(ctx, 0, 30, 58, 7, 'rgba(20,60,70,.35)');
  polygon(ctx, [[-56, 0], [56, 0], [40, 26], [-40, 26]], '#2a7f76');
  polygon(ctx, [[-56, 0], [56, 0], [52, 9], [-50, 9]], '#f4a259');
  roundedRect(ctx, -34, -24, 30, 24, 3, '#c98a52', '#7a4a34', 2);
  line(ctx, -34, -12, -4, -12, '#7a4a34', 2);
  roundedRect(ctx, 2, -18, 26, 18, 3, '#e0aa6e', '#7a4a34', 2);
  line(ctx, 38, 0, 38, -44, '#6b4a3a', 3.5);
  circle(ctx, 38, -50, 7, '#ffe6a3', '#33415e', 2);
  ctx.save();
  ctx.globalAlpha = 0.3;
  circle(ctx, 38, -50, 15, '#ffe6a3');
  ctx.restore();
  ctx.restore();
  // Mast pennant on the middle boat's neighbour rig: difference #6.
  line(ctx, 392, 330, 392, 232, '#6b4a3a', 3.5);
  polygon(ctx, [[392, 232], [424, 240], [392, 250]], variant === 1 ? '#2a9d8f' : '#e56b8c');
  line(ctx, 392, 250, 352, 336, 'rgba(51,65,94,.6)', 1.4);
  line(ctx, 392, 250, 432, 336, 'rgba(51,65,94,.6)', 1.4);
  polygon(ctx, [[352, 336], [432, 336], [418, 358], [366, 358]], '#7a4a63');
  polygon(ctx, [[352, 336], [432, 336], [428, 344], [356, 344]], '#ffd98a');
}

function drawDock(ctx, variant) {
  // Foreground boardwalk.
  verticalGradient(ctx, 0, 466, 600, 94, [[0, '#9a6a48'], [1, '#6f4a32']]);
  for (let i = 0; i < 12; i += 1) {
    line(ctx, i * 52, 466, i * 52 - 14, 560, 'rgba(70,42,26,.55)', 3);
  }
  line(ctx, 0, 492, 600, 492, 'rgba(70,42,26,.4)', 2.5);
  line(ctx, 0, 524, 600, 524, 'rgba(70,42,26,.4)', 2.5);
  fillRect(ctx, 0, 460, 600, 10, '#7a5238');
  // Mooring posts with rope swags.
  for (const x of [36, 196, 356]) {
    roundedRect(ctx, x, 440, 14, 44, 5, '#5b3a2e');
    circle(ctx, x + 7, 440, 8, '#6f4a32');
  }
  curve(ctx, 50, 448, 116, 472, 196, 448, '#d9c39a', 3.5);
  curve(ctx, 210, 448, 282, 472, 356, 448, '#d9c39a', 3.5);
  // Crates, sacks and a coiled rope on the left.
  roundedRect(ctx, 58, 492, 54, 44, 4, '#c98a52', '#7a4a34', 2.5);
  line(ctx, 58, 514, 112, 514, '#7a4a34', 2.5);
  line(ctx, 85, 492, 85, 536, '#7a4a34', 2.5);
  roundedRect(ctx, 70, 458, 42, 36, 4, '#e0aa6e', '#7a4a34', 2.5);
  label(ctx, 'FISH', 91, 477, 13, '#7a4a34');
  ellipse(ctx, 140, 524, 24, 17, '#d9c39a');
  ellipse(ctx, 140, 508, 15, 11, '#e6d3ab');
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(252, 528, 26 - i * 6, 10 - i * 2.4, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // Lamp post with a warm globe.
  line(ctx, 318, 536, 318, 452, '#33415e', 5);
  curve(ctx, 318, 452, 318, 438, 334, 438, '#33415e', 4);
  circle(ctx, 340, 448, 11, '#ffe6a3', '#33415e', 2.5);
  ctx.save();
  ctx.globalAlpha = 0.28;
  circle(ctx, 340, 448, 24, '#ffe6a3');
  ctx.restore();
  // Bunting strung from the lamp toward the town.
  curve(ctx, 340, 442, 440, 478, 586, 440, 'rgba(51,65,94,.8)', 2);
  const flagColours = ['#d1495b', '#f4a259', '#2a9d8f', '#4361a8', '#e56b8c'];
  for (let i = 0; i < 9; i += 1) {
    const t = (i + 0.5) / 9;
    const x = 340 + (586 - 340) * t;
    const y = 442 + 30 * Math.sin(t * Math.PI) + (440 - 442) * t;
    polygon(ctx, [[x - 9, y], [x + 9, y], [x, y + 17]], flagColours[i % flagColours.length]);
  }
  // Barrels on the right; variant adds a third — difference #8.
  const drawBarrel = (x, y, colour) => {
    roundedRect(ctx, x, y, 34, 46, 9, colour, '#5b3a2e', 2.5);
    line(ctx, x + 2, y + 13, x + 32, y + 13, '#5b3a2e', 3);
    line(ctx, x + 2, y + 33, x + 32, y + 33, '#5b3a2e', 3);
    ellipse(ctx, x + 17, y + 3, 15, 5, '#e0aa6e');
  };
  drawBarrel(486, 494, '#a9713f');
  drawBarrel(522, 494, '#b57e47');
  if (variant === 1) drawBarrel(504, 452, '#c98a52');
  // A gull standing on a post, watching the harbour.
  ellipse(ctx, 43, 428, 13, 8, '#f6f1e7');
  circle(ctx, 54, 420, 6.5, '#f6f1e7');
  polygon(ctx, [[60, 420], [70, 423], [60, 425]], '#f4a259');
  circle(ctx, 56, 419, 1.6, '#274156');
  curve(ctx, 32, 426, 42, 420, 50, 428, '#c9d4dc', 3);
  line(ctx, 42, 436, 42, 442, '#f4a259', 2);
  line(ctx, 48, 436, 48, 442, '#f4a259', 2);
}

export function drawHarbourDawn(ctx, variant) {
  drawSkyAndSun(ctx, variant);
  drawHeadland(ctx);
  drawHarbourTown(ctx, variant);
  drawLighthouse(ctx, variant);
  drawWater(ctx, variant);
  drawBoats(ctx, variant);
  drawDock(ctx, variant);
}
