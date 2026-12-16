// Scene 2 — The Fern Greenhouse. Sunlight through arched glass, three
// shelves of potted plants, and eight quiet changes in the right panel.

import {
  circle, curve, drawCat, drawFlower, drawLeaf, ellipse, fillRect,
  label, line, polygon, roundedRect, seededRandom, verticalGradient,
} from './drawing-helpers.js';

export const GREENHOUSE_DIFFERENCES = [
  { id: 'fern-sign', x: 300, y: 96, r: 44, label: 'the fern sign number changed' },
  { id: 'lantern-off', x: 112, y: 150, r: 40, label: 'a hanging lantern went out' },
  { id: 'butterfly', x: 470, y: 206, r: 40, label: 'the butterfly left the glasshouse' },
  { id: 'cactus-flower', x: 150, y: 300, r: 40, label: 'the cactus flower changed colour' },
  { id: 'pot-stripe', x: 392, y: 322, r: 40, label: 'a plant pot lost its stripe' },
  { id: 'watering-can', x: 508, y: 452, r: 44, label: 'the watering can was repainted' },
  { id: 'mushrooms', x: 96, y: 496, r: 42, label: 'a mushroom sprouted overnight' },
  { id: 'cat-tail', x: 318, y: 500, r: 46, label: 'the greenhouse cat lifted its tail' },
];

function drawGlasshouseShell(ctx) {
  verticalGradient(ctx, 0, 0, 600, 560, [[0, '#bfe3d0'], [0.55, '#e8f3d8'], [1, '#cfe0b8']]);
  // Distant garden shapes seen through the glass.
  ctx.save();
  ctx.globalAlpha = 0.5;
  ellipse(ctx, 90, 210, 110, 70, '#8fbf8f');
  ellipse(ctx, 520, 190, 120, 80, '#84b889');
  ellipse(ctx, 300, 150, 150, 64, '#a5cc9d');
  ctx.restore();
  circle(ctx, 512, 66, 30, '#fff3b0');
  ctx.save();
  ctx.globalAlpha = 0.3;
  circle(ctx, 512, 66, 48, '#fff3b0');
  ctx.restore();
  // Sunbeams slanting through the panes.
  ctx.save();
  ctx.globalAlpha = 0.16;
  polygon(ctx, [[380, 0], [470, 0], [300, 560], [170, 560]], '#fff7cc');
  polygon(ctx, [[520, 0], [580, 0], [470, 560], [380, 560]], '#fff7cc');
  ctx.restore();
  // Arched roof ribs and vertical mullions.
  ctx.strokeStyle = '#3f6b57';
  ctx.lineWidth = 5;
  for (const inset of [6, 70, 140]) {
    ctx.beginPath();
    ctx.arc(300, 300, 294 - inset, Math.PI, 0);
    ctx.stroke();
  }
  for (let i = 0; i <= 8; i += 1) {
    const angle = Math.PI + (i * Math.PI) / 8;
    line(ctx, 300 + Math.cos(angle) * 154, 300 + Math.sin(angle) * 154,
      300 + Math.cos(angle) * 294, 300 + Math.sin(angle) * 294, '#3f6b57', 3);
  }
  for (const x of [24, 124, 224, 376, 476, 576]) {
    line(ctx, x, 250, x, 470, 'rgba(63,107,87,.75)', 4);
  }
  line(ctx, 0, 300, 600, 300, 'rgba(63,107,87,.55)', 3);
  // Tiled floor in perspective.
  verticalGradient(ctx, 0, 466, 600, 94, [[0, '#d9c39a'], [1, '#b39468']]);
  for (let i = 0; i < 9; i += 1) line(ctx, i * 75, 466, i * 75 - 30, 560, 'rgba(120,90,55,.5)', 2.5);
  line(ctx, 0, 492, 600, 492, 'rgba(120,90,55,.45)', 2.5);
  line(ctx, 0, 524, 600, 524, 'rgba(120,90,55,.45)', 2.5);
  // Rug runner down the middle aisle.
  polygon(ctx, [[238, 560], [268, 470], [332, 470], [362, 560]], '#a85751');
  polygon(ctx, [[252, 560], [276, 478], [324, 478], [348, 560]], '#c06a5e');
  for (let i = 0; i < 4; i += 1) {
    const y = 492 + i * 19;
    polygon(ctx, [[300, y - 7], [312, y], [300, y + 7], [288, y]], '#f2d8a7');
  }
}

function drawPottedPlant(ctx, x, y, scale, potColour, leafColour, style, seed) {
  const random = seededRandom(seed);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (style === 'fern') {
    for (let i = 0; i < 9; i += 1) {
      const angle = -Math.PI / 2 + (i - 4) * 0.34;
      const length = 44 + random() * 22;
      curve(ctx, 0, -14, Math.cos(angle) * length * 0.55, -14 + Math.sin(angle) * length * 0.8,
        Math.cos(angle) * length, -14 + Math.sin(angle) * length + 12, leafColour, 3.4);
      for (let j = 1; j <= 4; j += 1) {
        const t = j / 5;
        drawLeaf(ctx, Math.cos(angle) * length * t, -14 + Math.sin(angle) * length * t,
          13 * (1 - t * 0.5), angle + 0.7, leafColour);
      }
    }
  } else if (style === 'round') {
    for (let i = 0; i < 11; i += 1) {
      const angle = random() * Math.PI * 2;
      const dist = 8 + random() * 24;
      circle(ctx, Math.cos(angle) * dist, -34 + Math.sin(angle) * dist * 0.72,
        11 + random() * 9, leafColour);
    }
    circle(ctx, -8, -42, 5, 'rgba(255,255,255,.28)');
  } else if (style === 'spiky') {
    for (let i = 0; i < 8; i += 1) {
      const angle = -Math.PI / 2 + (i - 3.5) * 0.3;
      polygon(ctx, [[-4, -14], [Math.cos(angle) * 52, -14 + Math.sin(angle) * 52], [4, -14]], leafColour);
    }
  } else if (style === 'flowers') {
    for (let i = 0; i < 7; i += 1) {
      const angle = -Math.PI / 2 + (i - 3) * 0.38;
      const length = 36 + random() * 16;
      const tipX = Math.cos(angle) * length;
      const tipY = -14 + Math.sin(angle) * length;
      line(ctx, 0, -14, tipX, tipY, '#3e7d4e', 2.6);
      drawLeaf(ctx, tipX * 0.55, -14 + (tipY + 14) * 0.55, 15, angle + 0.8, leafColour);
      drawFlower(ctx, tipX, tipY, 8.5, ['#e56b8c', '#f4a259', '#b388eb'][i % 3], '#ffe6a3');
    }
  }
  // Terracotta pot with a rim and a saucer shadow.
  ellipse(ctx, 0, 22, 27, 6, 'rgba(90,60,35,.3)');
  polygon(ctx, [[-22, -16], [22, -16], [16, 20], [-16, 20]], potColour);
  roundedRect(ctx, -25, -22, 50, 10, 3, potColour, 'rgba(90,50,30,.45)', 1.6);
  ctx.save();
  ctx.globalAlpha = 0.18;
  polygon(ctx, [[8, -16], [22, -16], [16, 20], [6, 20]], '#5b3a2e');
  ctx.restore();
  ctx.restore();
}

function drawShelf(ctx, x, y, w) {
  fillRect(ctx, x, y, w, 10, '#8a5a44');
  fillRect(ctx, x, y + 8, w, 4, '#6f4633');
  for (const bx of [x + 14, x + w - 20]) {
    polygon(ctx, [[bx, y + 12], [bx + 8, y + 12], [bx, y + 30]], '#5b3a2e');
  }
}

function drawShelvesAndPlants(ctx, variant) {
  // Left shelf unit, two tiers.
  drawShelf(ctx, 28, 356, 196);
  drawShelf(ctx, 28, 452, 196);
  line(ctx, 36, 300, 36, 466, '#6f4633', 6);
  line(ctx, 216, 300, 216, 466, '#6f4633', 6);
  drawPottedPlant(ctx, 72, 334, 0.82, '#c96f4a', '#3e7d4e', 'fern', 11);
  // Cactus with a single bloom — difference #4 is the bloom colour.
  ctx.save();
  ctx.translate(150, 356);
  roundedRect(ctx, -13, -58, 26, 46, 13, '#4c956c');
  line(ctx, -5, -54, -5, -16, 'rgba(30,80,50,.5)', 2);
  line(ctx, 5, -54, 5, -16, 'rgba(30,80,50,.5)', 2);
  roundedRect(ctx, -30, -40, 13, 26, 6, '#4c956c');
  roundedRect(ctx, 17, -48, 13, 32, 6, '#57a878');
  drawFlower(ctx, 0, -64, 10, variant === 1 ? '#b388eb' : '#e56b8c', '#ffe6a3');
  polygon(ctx, [[-20, -14], [20, -14], [15, 0], [-15, 0]], '#b5543f');
  roundedRect(ctx, -23, -19, 46, 8, 3, '#c96f4a');
  ctx.restore();
  drawPottedPlant(ctx, 196, 336, 0.7, '#7a8b5a', '#57a878', 'round', 23);
  drawPottedPlant(ctx, 66, 430, 0.78, '#43617a', '#3e7d4e', 'flowers', 31);
  drawPottedPlant(ctx, 132, 432, 0.72, '#c96f4a', '#6ab04c', 'spiky', 37);
  drawPottedPlant(ctx, 192, 428, 0.8, '#a85751', '#3e7d4e', 'fern', 43);
  // Right shelf unit, two tiers.
  drawShelf(ctx, 376, 356, 196);
  drawShelf(ctx, 376, 452, 196);
  line(ctx, 384, 300, 384, 466, '#6f4633', 6);
  line(ctx, 564, 300, 564, 466, '#6f4633', 6);
  // Striped pot — difference #5 removes the cream stripe.
  drawPottedPlant(ctx, 392, 340, 0.78, '#c96f4a', '#57a878', 'round', 53);
  if (variant === 0) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(376, 330);
    ctx.lineTo(408, 330);
    ctx.lineTo(405, 344);
    ctx.lineTo(379, 344);
    ctx.closePath();
    ctx.fillStyle = '#fff3d9';
    ctx.fill();
    ctx.restore();
  }
  drawPottedPlant(ctx, 462, 334, 0.84, '#7a4a63', '#3e7d4e', 'fern', 59);
  drawPottedPlant(ctx, 532, 336, 0.74, '#c98a52', '#6ab04c', 'flowers', 61);
  drawPottedPlant(ctx, 414, 430, 0.76, '#c96f4a', '#3e7d4e', 'spiky', 67);
  drawPottedPlant(ctx, 478, 428, 0.8, '#43617a', '#57a878', 'round', 71);
  // Seed packets leaning on the lower right shelf.
  const packetColours = ['#e56b8c', '#f4a259', '#2a9d8f'];
  packetColours.forEach((colour, i) => {
    ctx.save();
    ctx.translate(528 + i * 17, 436);
    ctx.rotate(-0.1 + i * 0.09);
    roundedRect(ctx, -11, -17, 22, 32, 2, '#fff8ea', '#b39468', 1.6);
    circle(ctx, 0, -5, 6, colour);
    line(ctx, -7, 6, 7, 6, '#b39468', 2);
    line(ctx, -7, 11, 4, 11, '#b39468', 2);
    ctx.restore();
  });
}

function drawHangingGarden(ctx, variant) {
  // Painted sign at the apex; its number is difference #1.
  line(ctx, 252, 34, 262, 66, '#5b3a2e', 3);
  line(ctx, 348, 34, 338, 66, '#5b3a2e', 3);
  roundedRect(ctx, 222, 64, 156, 58, 10, '#3f6b57', '#2c4a3c', 3);
  roundedRect(ctx, 230, 71, 140, 44, 7, null, 'rgba(255,243,217,.75)', 2);
  label(ctx, variant === 1 ? 'FERNS · 21' : 'FERNS · 12', 300, 94, 27, '#fff3d9');
  drawLeaf(ctx, 236, 112, 17, -0.35, '#9fd08a');
  drawLeaf(ctx, 364, 112, 17, Math.PI + 0.35, '#9fd08a');
  // Hanging baskets with trailing vines.
  const basket = (x, y, seed) => {
    line(ctx, x, y - 74, x, y - 12, '#5b3a2e', 2.5);
    const random = seededRandom(seed);
    for (let i = 0; i < 7; i += 1) {
      const vineX = x - 26 + i * 9;
      const drop = 30 + random() * 34;
      curve(ctx, vineX, y, vineX - 6, y + drop * 0.6, vineX + (random() - 0.5) * 14, y + drop, '#3e7d4e', 2.4);
      drawLeaf(ctx, vineX, y + drop * 0.55, 13, 0.8, '#57a878');
      drawLeaf(ctx, vineX + 3, y + drop, 12, 2.4, '#6ab04c');
    }
    for (let i = 0; i < 8; i += 1) {
      circle(ctx, x - 24 + random() * 48, y - 16 + random() * 14, 10 + random() * 7, '#4c956c');
    }
    polygon(ctx, [[x - 30, y - 8], [x + 30, y - 8], [x + 18, y + 16], [x - 18, y + 16]], '#a9713f');
    line(ctx, x - 28, y + 1, x + 28, y + 1, '#7a4a34', 2.5);
  };
  basket(196, 176, 83);
  basket(404, 176, 89);
  // Paper lanterns; the left one goes dark — difference #2.
  const lantern = (x, y, lit, colour) => {
    line(ctx, x, y - 58, x, y - 20, '#5b3a2e', 2.5);
    if (lit) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      circle(ctx, x, y, 34, '#ffe6a3');
      ctx.restore();
    }
    ellipse(ctx, x, y, 21, 25, lit ? colour : '#9aa5a1');
    for (const offset of [-12, -6, 0, 6, 12]) {
      curve(ctx, x + offset, y - 23, x + offset * 1.25, y, x + offset, y + 23,
        lit ? 'rgba(120,60,40,.45)' : 'rgba(70,80,78,.5)', 1.6);
    }
    fillRect(ctx, x - 8, y - 29, 16, 6, '#5b3a2e');
    fillRect(ctx, x - 8, y + 23, 16, 6, '#5b3a2e');
    line(ctx, x, y + 29, x, y + 42, '#d1495b', 2.5);
    circle(ctx, x, y + 45, 3.5, '#d1495b');
  };
  lantern(112, 150, variant === 0, '#f6c177');
  lantern(300, 196, true, '#f2a7a7');
  lantern(488, 150, true, '#a8d8b9');
  // Butterfly near the right lantern — difference #3 removes it.
  if (variant === 0) {
    ctx.save();
    ctx.translate(470, 206);
    ctx.rotate(-0.35);
    ellipse(ctx, -13, -8, 15, 10, '#b388eb', -0.6);
    ellipse(ctx, 13, -8, 15, 10, '#b388eb', 0.6);
    ellipse(ctx, -11, 8, 12, 8, '#e56b8c', 0.5);
    ellipse(ctx, 11, 8, 12, 8, '#e56b8c', -0.5);
    circle(ctx, -14, -9, 3, '#fff3d9');
    circle(ctx, 14, -9, 3, '#fff3d9');
    ellipse(ctx, 0, 0, 3.4, 13, '#3a2b4d');
    curve(ctx, 0, -12, -8, -22, -14, -24, '#3a2b4d', 1.8);
    curve(ctx, 0, -12, 8, -22, 14, -24, '#3a2b4d', 1.8);
    ctx.restore();
    // Dotted flight trail.
    ctx.save();
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 5; i += 1) circle(ctx, 432 + i * 8, 232 - i * 5, 2, '#7a4a63');
    ctx.restore();
  }
}

function drawCentreTableAndFloor(ctx, variant) {
  // Potting bench in the middle distance.
  fillRect(ctx, 244, 404, 112, 12, '#8a5a44');
  fillRect(ctx, 252, 416, 10, 48, '#6f4633');
  fillRect(ctx, 338, 416, 10, 48, '#6f4633');
  fillRect(ctx, 252, 446, 96, 8, '#7a5238');
  drawPottedPlant(ctx, 276, 388, 0.58, '#c96f4a', '#6ab04c', 'flowers', 97);
  drawPottedPlant(ctx, 326, 390, 0.52, '#43617a', '#3e7d4e', 'fern', 101);
  // Hand tools and a small stack of spare pots under the bench.
  line(ctx, 292, 402, 306, 386, '#8a5a44', 4);
  polygon(ctx, [[306, 386], [314, 378], [310, 392]], '#9aa5a1');
  polygon(ctx, [[262, 446], [286, 446], [281, 464], [267, 464]], '#c96f4a');
  polygon(ctx, [[266, 434], [284, 434], [280, 448], [270, 448]], '#b5543f');
  // Watering can on the right; its paint is difference #6.
  const canColour = variant === 1 ? '#4361a8' : '#2a9d8f';
  ctx.save();
  ctx.translate(508, 500);
  ellipse(ctx, 0, 30, 44, 7, 'rgba(90,60,35,.3)');
  roundedRect(ctx, -26, -26, 52, 54, 9, canColour, 'rgba(30,60,70,.4)', 2);
  ellipse(ctx, 0, -26, 26, 8, canColour);
  circle(ctx, 0, -27, 9, '#dff3ee');
  polygon(ctx, [[-24, -8], [-58, -30], [-50, -40], [-18, -20]], canColour);
  ellipse(ctx, -55, -36, 10, 6, '#33415e', -0.7);
  curve(ctx, 26, -18, 52, -8, 30, 16, canColour, 7);
  curve(ctx, -14, -30, 0, -48, 16, -30, canColour, 6);
  for (let i = 0; i < 5; i += 1) {
    line(ctx, -60 - i * 2, -30 + i * 3, -70 - i * 3, -14 + i * 4, 'rgba(90,160,200,.75)', 2);
  }
  ctx.restore();
  // Hose coil beside the can.
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(432, 522, 30 - i * 7, 13 - i * 3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#4c956c';
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  // Mushroom cluster bottom left; variant sprouts a third — difference #7.
  const mushroom = (x, y, s, cap) => {
    roundedRect(ctx, x - 5 * s, y - 16 * s, 10 * s, 18 * s, 4 * s, '#fff3d9');
    ctx.beginPath();
    ctx.arc(x, y - 14 * s, 17 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = cap;
    ctx.fill();
    circle(ctx, x - 7 * s, y - 22 * s, 3 * s, '#fff8ea');
    circle(ctx, x + 6 * s, y - 18 * s, 2.4 * s, '#fff8ea');
  };
  ellipse(ctx, 96, 528, 52, 12, '#7fae6d');
  mushroom(76, 524, 1.0, '#d1495b');
  mushroom(112, 528, 0.75, '#e56b8c');
  if (variant === 1) mushroom(94, 512, 0.85, '#f4a259');
  drawLeaf(ctx, 52, 530, 22, -0.4, '#57a878');
  drawLeaf(ctx, 132, 532, 20, Math.PI + 0.4, '#57a878');
  // The greenhouse cat asleep on the rug; its tail is difference #8.
  ellipse(ctx, 318, 534, 58, 13, 'rgba(90,40,40,.28)');
  drawCat(ctx, 318, 504, 1.05, '#e8a15c', { eyesClosed: true, tailUp: variant === 1 });
  label(ctx, 'z', 272, 478, 20, '#7a4a63');
  label(ctx, 'z', 258, 460, 15, '#7a4a63');
  // A watering schedule chalkboard by the door.
  roundedRect(ctx, 150, 478, 62, 52, 5, '#33413c', '#8a5a44', 4);
  label(ctx, 'WATER', 181, 492, 13, '#fff3d9');
  line(ctx, 162, 504, 200, 504, 'rgba(255,243,217,.7)', 2);
  line(ctx, 162, 514, 192, 514, 'rgba(255,243,217,.7)', 2);
  drawLeaf(ctx, 196, 520, 13, -0.6, '#9fd08a');
}

export function drawGreenhouse(ctx, variant) {
  drawGlasshouseShell(ctx);
  drawShelvesAndPlants(ctx, variant);
  drawHangingGarden(ctx, variant);
  drawCentreTableAndFloor(ctx, variant);
}
