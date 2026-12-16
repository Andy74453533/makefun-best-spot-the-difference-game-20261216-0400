// Scene 3 — Lantern Night Market. String lights, two food stalls, a fruit
// cart and a scooter, with nine changes hidden in the right panel.

import {
  circle, curve, drawCat, drawStar, ellipse, fillRect, label, line,
  polygon, roundedRect, seededRandom, speckle, verticalGradient,
} from './drawing-helpers.js';

export const NIGHT_MARKET_DIFFERENCES = [
  { id: 'moon-star', x: 528, y: 74, r: 42, label: 'the star beside the moon vanished' },
  { id: 'noodle-price', x: 150, y: 222, r: 44, label: 'the noodle price went up' },
  { id: 'lantern-colour', x: 318, y: 128, r: 40, label: 'a round lantern changed colour' },
  { id: 'missing-balloon', x: 452, y: 196, r: 42, label: 'a balloon floated away' },
  { id: 'awning-stripe', x: 448, y: 268, r: 44, label: 'the tea stall awning changed' },
  { id: 'orange-pile', x: 118, y: 438, r: 44, label: 'the orange pile shrank' },
  { id: 'banner-icon', x: 300, y: 308, r: 40, label: 'the banner emblem changed' },
  { id: 'cat-collar', x: 500, y: 492, r: 44, label: 'the market cat lost its collar' },
  { id: 'bulb-out', x: 214, y: 104, r: 38, label: 'one string bulb went out' },
];

function drawNightSky(ctx, variant) {
  verticalGradient(ctx, 0, 0, 600, 360, [[0, '#1d1b3d'], [0.6, '#33265c'], [1, '#5b3a6e']]);
  speckle(ctx, 123, 0, 0, 600, 240, 130, '#fff3d9', 1.7);
  speckle(ctx, 124, 0, 0, 600, 180, 40, '#a8d8ff', 1.2);
  // Crescent moon; the bright star at its shoulder is difference #1.
  ctx.save();
  ctx.globalAlpha = 0.25;
  circle(ctx, 528, 74, 46, '#ffe9b0');
  ctx.restore();
  circle(ctx, 528, 74, 31, '#ffeec2');
  circle(ctx, 543, 64, 27, '#26204a');
  if (variant === 0) drawStar(ctx, 484, 52, 11, '#ffd166');
  drawStar(ctx, 84, 58, 7, '#fff3d9');
  drawStar(ctx, 392, 44, 6, '#fff3d9');
  // Rooftop silhouettes behind the stalls.
  polygon(ctx, [[0, 250], [0, 170], [70, 140], [140, 170], [140, 250]], '#2a2148');
  polygon(ctx, [[430, 250], [430, 160], [510, 128], [600, 168], [600, 250]], '#2a2148');
  polygon(ctx, [[150, 250], [150, 196], [230, 172], [310, 196], [310, 250]], '#241d42');
  const random = seededRandom(7);
  for (let i = 0; i < 22; i += 1) {
    const x = 14 + random() * 572;
    const y = 168 + random() * 66;
    ctx.save();
    ctx.globalAlpha = 0.55 + random() * 0.45;
    fillRect(ctx, x, y, 9, 12, '#ffd98a');
    ctx.restore();
  }
  // Antenna and a water tank on the roofs.
  line(ctx, 86, 142, 86, 104, '#17122e', 3);
  line(ctx, 70, 116, 102, 116, '#17122e', 2.5);
  line(ctx, 74, 128, 98, 128, '#17122e', 2.5);
  roundedRect(ctx, 522, 118, 40, 34, 6, '#241d42');
  polygon(ctx, [[518, 120], [542, 104], [566, 120]], '#17122e');
}

function drawStringLights(ctx, variant) {
  const swag = (x1, y1, x2, y2, sag, count, darkIndex) => {
    curve(ctx, x1, y1, (x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2, 'rgba(20,16,40,.85)', 2.4);
    const colours = ['#ffd166', '#f2a7a7', '#a8d8b9', '#a8c8ec', '#f6c177'];
    for (let i = 0; i < count; i += 1) {
      const t = (i + 0.5) / count;
      const x = x1 + (x2 - x1) * t;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
      const dark = i === darkIndex && variant === 1;
      line(ctx, x, y, x, y + 7, '#17122e', 2);
      if (!dark) {
        ctx.save();
        ctx.globalAlpha = 0.32;
        circle(ctx, x, y + 14, 14, colours[i % colours.length]);
        ctx.restore();
      }
      circle(ctx, x, y + 14, 6.5, dark ? '#5a5570' : colours[i % colours.length], 'rgba(20,16,40,.6)', 1.4);
    }
  };
  // The bulb near x=214 on the top swag is difference #9.
  swag(6, 78, 300, 66, 34, 11, 7);
  swag(300, 66, 594, 84, 34, 11, -1);
  swag(30, 150, 300, 140, 26, 10, -1);
  swag(300, 140, 570, 152, 26, 10, -1);
  // Big round paper lantern in the centre; its colour is difference #3.
  line(ctx, 318, 96, 318, 108, '#17122e', 3);
  ctx.save();
  ctx.globalAlpha = 0.3;
  circle(ctx, 318, 138, 46, variant === 1 ? '#a8c8ec' : '#f2a7a7');
  ctx.restore();
  ellipse(ctx, 318, 138, 30, 34, variant === 1 ? '#7fb0dd' : '#e56b8c');
  for (const offset of [-18, -9, 0, 9, 18]) {
    curve(ctx, 318 + offset, 106, 318 + offset * 1.3, 138, 318 + offset, 170,
      'rgba(90,30,60,.4)', 1.8);
  }
  fillRect(ctx, 306, 100, 24, 8, '#8a5a2b');
  fillRect(ctx, 306, 168, 24, 8, '#8a5a2b');
  label(ctx, 'FEST', 318, 139, 17, '#fff3d9');
  line(ctx, 318, 176, 318, 196, '#d1495b', 3);
  circle(ctx, 318, 200, 4.5, '#ffd166');
}

function drawStall(ctx, x, y, w, awningA, awningB, signText, signSub, variant, options) {
  const opts = options || {};
  // Counter and side posts.
  fillRect(ctx, x + 8, y + 96, w - 16, 92, '#6f4a32');
  fillRect(ctx, x + 8, y + 96, w - 16, 12, '#8a5a44');
  for (let i = 0; i < 6; i += 1) line(ctx, x + 22 + i * ((w - 44) / 5), y + 112, x + 22 + i * ((w - 44) / 5), y + 184, 'rgba(50,30,18,.5)', 2.4);
  line(ctx, x + 14, y + 30, x + 14, y + 188, '#5b3a2e', 7);
  line(ctx, x + w - 14, y + 30, x + w - 14, y + 188, '#5b3a2e', 7);
  // Warm interior glow and back shelf.
  verticalGradient(ctx, x + 18, y + 34, w - 36, 66, [[0, '#7a4a3a'], [1, '#a8663f']]);
  fillRect(ctx, x + 24, y + 66, w - 48, 6, '#5b3a2e');
  const random = seededRandom(opts.seed || 5);
  for (let i = 0; i < 7; i += 1) {
    const jarX = x + 34 + i * ((w - 72) / 6);
    const jarH = 18 + random() * 12;
    roundedRect(ctx, jarX, y + 66 - jarH, 15, jarH, 3,
      ['#d1495b', '#f4a259', '#2a9d8f', '#e9c46a'][i % 4], 'rgba(60,35,25,.5)', 1.4);
    fillRect(ctx, jarX + 2, y + 62 - jarH, 11, 5, '#5b3a2e');
  }
  // Striped awning with a scalloped edge.
  const stripeW = w / 8;
  for (let i = 0; i < 8; i += 1) {
    const flipped = opts.awningFlip && variant === 1 && i % 2 === 0;
    polygon(ctx, [
      [x - 6 + i * stripeW, y + 34],
      [x - 6 + (i + 1) * stripeW, y + 34],
      [x + 4 + (i + 1) * stripeW, y - 6],
      [x + 4 + i * stripeW, y - 6],
    ], flipped ? '#2a9d8f' : (i % 2 === 0 ? awningA : awningB));
    ctx.beginPath();
    ctx.arc(x - 6 + (i + 0.5) * stripeW, y + 34, stripeW / 2, 0, Math.PI);
    ctx.fillStyle = flipped ? '#2a9d8f' : (i % 2 === 0 ? awningA : awningB);
    ctx.fill();
  }
  line(ctx, x - 6, y + 34, x + w + 6, y + 34, 'rgba(60,35,25,.45)', 2.5);
  // Hanging sign board.
  roundedRect(ctx, x + w / 2 - 62, y - 52, 124, 42, 8, '#fff3d9', '#8a5a2b', 3);
  label(ctx, signText, x + w / 2, y - 38, 21, '#7a3b2e');
  label(ctx, signSub, x + w / 2, y - 19, 15, '#a8663f');
  line(ctx, x + w / 2 - 44, y - 52, x + w / 2 - 30, y - 8, '#5b3a2e', 2.4);
  line(ctx, x + w / 2 + 44, y - 52, x + w / 2 + 30, y - 8, '#5b3a2e', 2.4);
}

function drawStalls(ctx, variant) {
  // Noodle stall, left. Its price is difference #2.
  drawStall(ctx, 36, 274, 228, '#d1495b', '#fff3d9',
    'NOODLES', variant === 1 ? 'only 9 coins' : 'only 8 coins', variant, { seed: 17 });
  // Steaming pots and bowls on the noodle counter.
  for (const [px, pr] of [[92, 26], [150, 20]]) {
    ellipse(ctx, px, 372, pr, 8, '#9aa5a1');
    roundedRect(ctx, px - pr, 372, pr * 2, 24, 6, '#6b7a80');
    ellipse(ctx, px, 374, pr - 5, 6, '#f6c177');
    for (let s = 0; s < 3; s += 1) {
      curve(ctx, px - 12 + s * 12, 362, px - 18 + s * 12, 344, px - 10 + s * 12, 328,
        'rgba(255,243,217,.75)', 3);
    }
  }
  for (let i = 0; i < 4; i += 1) {
    const bx = 196 + i * 17;
    ctx.beginPath();
    ctx.arc(bx, 392, 10, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = ['#4361a8', '#2a9d8f', '#e56b8c', '#f4a259'][i];
    ctx.fill();
    ellipse(ctx, bx, 392, 10, 3.4, '#fff3d9');
  }
  // Menu slips pinned beside the pots.
  for (let i = 0; i < 3; i += 1) {
    ctx.save();
    ctx.translate(56 + i * 4, 330 + i * 26);
    ctx.rotate(-0.06 + i * 0.05);
    roundedRect(ctx, -13, -11, 26, 22, 2, '#fff8ea');
    line(ctx, -8, -4, 8, -4, '#b5543f', 2.4);
    line(ctx, -8, 3, 5, 3, '#8a5a44', 2);
    ctx.restore();
  }
  // Tea stall, right. Its awning stripes are difference #5.
  drawStall(ctx, 336, 274, 228, '#7a4a9e', '#f2d8f7', 'MOON TEA', 'hot · sweet · spiced',
    variant, { seed: 29, awningFlip: true });
  // Teapots and cups on the tea counter.
  const teapot = (x, y, colour) => {
    ellipse(ctx, x, y, 24, 17, colour);
    polygon(ctx, [[x - 20, y - 4], [x - 36, y - 14], [x - 30, y + 2]], colour);
    curve(ctx, x + 20, y - 8, x + 38, y, x + 20, y + 10, colour, 6);
    circle(ctx, x, y - 18, 5, '#5b3a2e');
    curve(ctx, x - 34, y - 18, x - 40, y - 30, x - 32, y - 40, 'rgba(255,243,217,.7)', 2.6);
  };
  teapot(404, 382, '#2a9d8f');
  teapot(486, 386, '#b5543f');
  for (let i = 0; i < 3; i += 1) {
    roundedRect(ctx, 436 + i * 20, 392, 14, 12, 3, '#fff3d9', '#a8663f', 1.6);
    ellipse(ctx, 443 + i * 20, 393, 6, 2.4, '#c98a52');
  }
  // Centre banner between the stalls; its emblem is difference #7.
  curve(ctx, 264, 288, 300, 306, 336, 288, 'rgba(20,16,40,.85)', 2.6);
  polygon(ctx, [[272, 296], [328, 296], [322, 352], [300, 338], [278, 352]], '#f4a259', '#b5543f', 2.5);
  if (variant === 0) {
    // Little fish emblem.
    ellipse(ctx, 298, 318, 17, 9, '#fff3d9');
    polygon(ctx, [[313, 318], [324, 309], [324, 327]], '#fff3d9');
    circle(ctx, 288, 316, 2.4, '#7a3b2e');
    curve(ctx, 296, 310, 300, 318, 296, 326, '#e9a05b', 2);
  } else {
    drawStar(ctx, 300, 318, 15, '#fff3d9');
  }
}

function drawPeopleAndBalloons(ctx, variant) {
  const person = (x, y, scale, coat, skin, hat) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ellipse(ctx, 0, 58, 24, 6, 'rgba(10,8,30,.4)');
    polygon(ctx, [[-15, 56], [-11, 4], [11, 4], [15, 56]], coat);
    line(ctx, -11, 14, -24, 34, coat, 8);
    line(ctx, 11, 14, 24, 30, coat, 8);
    circle(ctx, 0, -10, 12, skin);
    if (hat === 'cap') {
      ctx.beginPath();
      ctx.arc(0, -13, 13, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = '#d1495b';
      ctx.fill();
      fillRect(ctx, 8, -15, 15, 4, '#d1495b');
    } else if (hat === 'bun') {
      circle(ctx, 0, -24, 7, '#3a2b4d');
      ctx.beginPath();
      ctx.arc(0, -12, 12.5, Math.PI * 1.05, Math.PI * 1.95);
      ctx.lineTo(12, -8);
      ctx.lineTo(-12, -8);
      ctx.closePath();
      ctx.fillStyle = '#3a2b4d';
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, -12, 12.5, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = '#2b2135';
      ctx.fill();
    }
    circle(ctx, -4, -10, 1.7, '#2b2135');
    circle(ctx, 4, -10, 1.7, '#2b2135');
    curve(ctx, -4, -4, 0, -1, 4, -4, '#2b2135', 1.8);
    ctx.restore();
  };
  person(286, 420, 0.92, '#4361a8', '#f2c49b', 'cap');
  person(330, 428, 0.86, '#e56b8c', '#c98a5e', 'bun');
  // The child between them holds a cup with both hands.
  person(308, 452, 0.58, '#f4c542', '#f2c49b', 'hair');
  roundedRect(ctx, 300, 472, 16, 18, 3, '#fff3d9', '#a8663f', 1.6);
  line(ctx, 308, 472, 314, 458, '#d1495b', 2.6);
  // Balloon bunch held at the tea stall corner; one balloon is difference #4.
  const balloons = [
    [452, 196, '#e56b8c'], [486, 176, '#f4c542'], [420, 172, '#2a9d8f'], [468, 146, '#7fb0dd'],
  ];
  balloons.forEach(([bx, by, colour], index) => {
    if (index === 0 && variant === 1) return;
    curve(ctx, 452, 300, bx + 8, by + 60, bx, by + 30, 'rgba(255,243,217,.65)', 1.6);
    ellipse(ctx, bx, by, 21, 26, colour);
    ellipse(ctx, bx - 7, by - 9, 6, 10, 'rgba(255,255,255,.45)', -0.4);
    polygon(ctx, [[bx - 4, by + 26], [bx + 4, by + 26], [bx, by + 33]], colour);
  });
}

function drawStreetAndCarts(ctx, variant) {
  verticalGradient(ctx, 0, 458, 600, 102, [[0, '#4a3566'], [1, '#2e2148']]);
  // Cobble hints and puddle reflections of the lights.
  const random = seededRandom(53);
  for (let i = 0; i < 70; i += 1) {
    const x = random() * 600;
    const y = 466 + random() * 88;
    ctx.save();
    ctx.globalAlpha = 0.12 + random() * 0.2;
    ellipse(ctx, x, y, 14 + random() * 18, 4.5, '#cbb8ec');
    ctx.restore();
  }
  for (const [x, colour] of [[110, '#f2a7a7'], [300, '#ffd166'], [470, '#a8c8ec']]) {
    ctx.save();
    ctx.globalAlpha = 0.22;
    ellipse(ctx, x, 520, 54, 10, colour);
    ellipse(ctx, x, 538, 38, 7, colour);
    ctx.restore();
  }
  // Fruit cart bottom left; the orange pyramid is difference #6.
  ctx.save();
  ctx.translate(118, 470);
  ellipse(ctx, 0, 66, 86, 9, 'rgba(10,8,30,.45)');
  roundedRect(ctx, -82, -6, 164, 40, 6, '#8a5a44', '#5b3a2e', 2.5);
  for (let i = 0; i < 5; i += 1) line(ctx, -70 + i * 35, -2, -70 + i * 35, 30, 'rgba(60,35,25,.55)', 2.4);
  circle(ctx, -52, 48, 17, '#3a2b4d', '#cbb8ec', 3);
  circle(ctx, 52, 48, 17, '#3a2b4d', '#cbb8ec', 3);
  circle(ctx, -52, 48, 5, '#cbb8ec');
  circle(ctx, 52, 48, 5, '#cbb8ec');
  line(ctx, 82, 8, 104, -16, '#5b3a2e', 5);
  // Orange pyramid: full in the original, top row gone in the variant.
  const orangeRows = variant === 1 ? [5, 4] : [5, 4, 3];
  orangeRows.forEach((count, row) => {
    for (let i = 0; i < count; i += 1) {
      const ox = -58 + i * 21 + row * 10;
      const oy = -16 - row * 17;
      circle(ctx, ox, oy, 11.5, '#f28c28', '#c96a1b', 1.6);
      circle(ctx, ox - 4, oy - 4, 3, 'rgba(255,255,255,.5)');
    }
  });
  drawStar(ctx, -28, -62, 0.1, '#00000000');
  // Apples and mangoes beside the oranges.
  for (let i = 0; i < 4; i += 1) {
    circle(ctx, 34 + (i % 2) * 22, -16 - Math.floor(i / 2) * 18, 11, '#d1495b', '#9e2f42', 1.6);
    line(ctx, 34 + (i % 2) * 22, -26 - Math.floor(i / 2) * 18, 37 + (i % 2) * 22, -33 - Math.floor(i / 2) * 18, '#5b3a2e', 2.4);
  }
  ellipse(ctx, 68, -20, 13, 10, '#f4c542', -0.4);
  ellipse(ctx, 60, -36, 12, 9, '#e9a83a', 0.3);
  // Little price flag.
  line(ctx, -6, -8, -6, -52, '#5b3a2e', 2.6);
  polygon(ctx, [[-6, -52], [26, -46], [-6, -38]], '#fff3d9');
  label(ctx, '3', 6, -45, 14, '#b5543f');
  ctx.restore();
  // Scooter parked bottom centre-right.
  ctx.save();
  ctx.translate(408, 508);
  ellipse(ctx, 0, 38, 62, 8, 'rgba(10,8,30,.45)');
  circle(ctx, -40, 26, 16, '#2b2135', '#cbb8ec', 3.5);
  circle(ctx, 44, 26, 16, '#2b2135', '#cbb8ec', 3.5);
  curve(ctx, -40, 26, -10, -6, 30, 6, '#2a9d8f', 11);
  polygon(ctx, [[28, 8], [48, -26], [58, -22], [46, 14]], '#2a9d8f');
  roundedRect(ctx, -34, -22, 46, 13, 6, '#5b3a2e');
  line(ctx, 50, -26, 62, -40, '#cbb8ec', 4);
  circle(ctx, 66, -43, 6, '#cbb8ec', '#5a5570', 2);
  circle(ctx, 55, -16, 7, '#ffe6a3', '#5a5570', 2);
  roundedRect(ctx, -58, -34, 30, 24, 5, '#f4a259', '#b5543f', 2.5);
  label(ctx, 'GO', -43, -22, 13, '#7a3b2e');
  ctx.restore();
  // Market cat on a crate; its collar is difference #8.
  roundedRect(ctx, 462, 512, 76, 40, 5, '#8a5a44', '#5b3a2e', 2.5);
  line(ctx, 462, 532, 538, 532, '#5b3a2e', 2.5);
  drawCat(ctx, 500, 484, 0.95, '#8d99ae', {
    collar: variant === 1 ? null : '#d1495b',
  });
  // Stacked stools and a bucket near the noodle stall.
  for (let i = 0; i < 3; i += 1) {
    roundedRect(ctx, 226, 512 - i * 15, 40, 11, 4, ['#e56b8c', '#2a9d8f', '#f4c542'][i]);
    line(ctx, 232, 523 - i * 15, 230, 536 - i * 15, '#5a5570', 3);
    line(ctx, 260, 523 - i * 15, 262, 536 - i * 15, '#5a5570', 3);
  }
  polygon(ctx, [[278, 516], [306, 516], [301, 546], [283, 546]], '#4361a8');
  ellipse(ctx, 292, 516, 14, 4.5, '#7fb0dd');
}

export function drawNightMarket(ctx, variant) {
  drawNightSky(ctx, variant);
  drawStringLights(ctx, variant);
  drawStalls(ctx, variant);
  drawPeopleAndBalloons(ctx, variant);
  drawStreetAndCarts(ctx, variant);
}
