// Scene 4 — The Observatory Library. A domed window, brass telescope,
// tall bookcases and a star chart; ten small changes hide in the variant.

import {
  circle, curve, drawCat, drawStar, ellipse, fillRect, label, line,
  polygon, roundedRect, seededRandom, speckle, verticalGradient,
} from './drawing-helpers.js';

export const OBSERVATORY_DIFFERENCES = [
  { id: 'constellation-star', x: 300, y: 108, r: 42, label: 'a constellation star went missing' },
  { id: 'clock-hands', x: 96, y: 150, r: 40, label: 'the wall clock changed its mind' },
  { id: 'owl-eyes', x: 508, y: 158, r: 40, label: 'the owl opened its eyes' },
  { id: 'telescope-band', x: 232, y: 334, r: 44, label: 'the telescope band changed colour' },
  { id: 'book-order', x: 128, y: 332, r: 42, label: 'two books swapped places' },
  { id: 'globe-land', x: 452, y: 330, r: 44, label: 'a continent drifted on the globe' },
  { id: 'planet-colour', x: 356, y: 196, r: 38, label: 'the chart planet changed colour' },
  { id: 'candle-flame', x: 176, y: 408, r: 40, label: 'a candle blew out' },
  { id: 'rug-diamond', x: 300, y: 514, r: 44, label: 'the rug pattern changed' },
  { id: 'potion-bottle', x: 530, y: 446, r: 42, label: 'a potion bottle disappeared' },
];

function drawRoomAndDome(ctx, variant) {
  verticalGradient(ctx, 0, 0, 600, 560, [[0, '#3a2b52'], [0.6, '#4d3666'], [1, '#33244a']]);
  // Wooden floor boards.
  verticalGradient(ctx, 0, 468, 600, 92, [[0, '#7a5238'], [1, '#553722']]);
  for (let i = 0; i < 10; i += 1) line(ctx, i * 66, 468, i * 66 - 22, 560, 'rgba(50,30,18,.55)', 3);
  line(ctx, 0, 496, 600, 496, 'rgba(50,30,18,.4)', 2.5);
  line(ctx, 0, 528, 600, 528, 'rgba(50,30,18,.4)', 2.5);
  // Domed window with the night sky inside it.
  ctx.save();
  ctx.beginPath();
  ctx.arc(300, 238, 196, Math.PI, 0);
  ctx.lineTo(496, 238);
  ctx.lineTo(104, 238);
  ctx.closePath();
  ctx.clip();
  verticalGradient(ctx, 104, 42, 392, 196, [[0, '#141233'], [0.7, '#2a2560'], [1, '#43357e']]);
  speckle(ctx, 211, 110, 46, 380, 186, 110, '#fff3d9', 1.6);
  circle(ctx, 416, 96, 24, '#ffeec2');
  circle(ctx, 428, 88, 21, '#1d1a45');
  // The named constellation: a little kite of five stars joined by lines.
  // Its top star is difference #1.
  const kite = [[262, 150], [300, 108], [338, 142], [318, 186], [278, 184]];
  ctx.save();
  ctx.globalAlpha = 0.65;
  for (let i = 0; i < kite.length; i += 1) {
    const [x1, y1] = kite[i];
    const [x2, y2] = kite[(i + 1) % kite.length];
    line(ctx, x1, y1, x2, y2, '#a8c8ec', 1.8);
  }
  line(ctx, kite[1][0], kite[1][1], kite[3][0], kite[3][1], '#a8c8ec', 1.4);
  ctx.restore();
  kite.forEach(([x, y], index) => {
    if (index === 1 && variant === 1) return;
    drawStar(ctx, x, y, index === 1 ? 11 : 8, '#ffd166');
  });
  // Distant rooftops and a far tower through the glass.
  polygon(ctx, [[104, 238], [104, 206], [170, 188], [240, 208], [240, 238]], '#1d1a45');
  polygon(ctx, [[360, 238], [360, 212], [430, 194], [496, 214], [496, 238]], '#1d1a45');
  fillRect(ctx, 196, 158, 22, 54, '#1d1a45');
  polygon(ctx, [[192, 160], [207, 138], [222, 160]], '#141233');
  circle(ctx, 207, 176, 5, '#ffd98a');
  ctx.restore();
  // Dome frame: arch, ribs and sill.
  ctx.beginPath();
  ctx.arc(300, 238, 196, Math.PI, 0);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(300, 238, 150, Math.PI, 0);
  ctx.strokeStyle = 'rgba(201,168,106,.65)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  for (let i = 0; i <= 6; i += 1) {
    const angle = Math.PI + (i * Math.PI) / 6;
    line(ctx, 300 + Math.cos(angle) * 150, 238 + Math.sin(angle) * 150,
      300 + Math.cos(angle) * 196, 238 + Math.sin(angle) * 196, 'rgba(201,168,106,.8)', 3.5);
  }
  line(ctx, 300, 42, 300, 238, 'rgba(201,168,106,.5)', 3);
  fillRect(ctx, 92, 234, 416, 12, '#8a5a44');
  fillRect(ctx, 92, 234, 416, 4, '#c9a86a');
  // Wall panels and skirting.
  for (const x of [18, 540]) {
    roundedRect(ctx, x, 262, 42, 150, 6, null, 'rgba(201,168,106,.4)', 2.5);
  }
  fillRect(ctx, 0, 456, 600, 12, '#2b1e40');
}

function drawBookcase(ctx, x, y, w, h, variant, swapShelf) {
  roundedRect(ctx, x, y, w, h, 6, '#5b3a2e', '#3f281e', 3);
  roundedRect(ctx, x + 8, y + 8, w - 16, h - 16, 4, '#4a2f24');
  const bookColours = ['#b5543f', '#2a7f76', '#4361a8', '#c9a227', '#7a4a9e', '#a85751', '#3e7d4e', '#d98a4b'];
  const shelves = 4;
  const shelfH = (h - 24) / shelves;
  for (let shelf = 0; shelf < shelves; shelf += 1) {
    const shelfY = y + 14 + shelf * shelfH;
    const random = seededRandom(300 + shelf * 17 + x);
    let bookX = x + 16;
    let bookIndex = 0;
    while (bookX < x + w - 30) {
      const bookW = 11 + random() * 8;
      const bookH = shelfH - 16 - random() * 10;
      let colour = bookColours[Math.floor(random() * bookColours.length)];
      // Difference #5: on the marked shelf, a red and a teal book swap.
      if (swapShelf === shelf && bookIndex === 2) colour = variant === 1 ? '#2a7f76' : '#b5543f';
      if (swapShelf === shelf && bookIndex === 3) colour = variant === 1 ? '#b5543f' : '#2a7f76';
      if (random() > 0.12) {
        roundedRect(ctx, bookX, shelfY + shelfH - 12 - bookH, bookW, bookH, 2, colour,
          'rgba(40,22,16,.55)', 1.2);
        line(ctx, bookX + 2, shelfY + shelfH - 18 - bookH + 8, bookX + bookW - 2,
          shelfY + shelfH - 18 - bookH + 8, 'rgba(255,227,161,.8)', 2);
        line(ctx, bookX + 2, shelfY + shelfH - 22, bookX + bookW - 2, shelfY + shelfH - 22,
          'rgba(255,227,161,.55)', 2);
      } else {
        // A leaning book with a gap beside it.
        ctx.save();
        ctx.translate(bookX + bookW / 2, shelfY + shelfH - 12);
        ctx.rotate(0.22);
        roundedRect(ctx, -bookW / 2, -bookH, bookW, bookH, 2, colour, 'rgba(40,22,16,.55)', 1.2);
        ctx.restore();
      }
      bookX += bookW + 2.5;
      bookIndex += 1;
    }
    fillRect(ctx, x + 10, shelfY + shelfH - 12, w - 20, 7, '#6f4633');
  }
  // Cornice and a small brass label.
  fillRect(ctx, x - 4, y - 8, w + 8, 12, '#6f4633');
  roundedRect(ctx, x + w / 2 - 22, y + 2, 44, 0.1, 1, '#c9a86a');
}

function drawClockAndOwl(ctx, variant) {
  // Wall clock top left; its hands are difference #2.
  circle(ctx, 96, 150, 38, '#fff3d9', '#8a5a2b', 6);
  circle(ctx, 96, 150, 31, null, 'rgba(138,90,43,.5)', 1.6);
  for (let i = 0; i < 12; i += 1) {
    const angle = (i * Math.PI) / 6;
    const inner = i % 3 === 0 ? 23 : 26;
    line(ctx, 96 + Math.cos(angle) * inner, 150 + Math.sin(angle) * inner,
      96 + Math.cos(angle) * 29, 150 + Math.sin(angle) * 29, '#5b3a2e', i % 3 === 0 ? 3 : 1.8);
  }
  if (variant === 0) {
    line(ctx, 96, 150, 96, 128, '#3a2b4d', 4);
    line(ctx, 96, 150, 112, 160, '#3a2b4d', 4);
  } else {
    line(ctx, 96, 150, 80, 138, '#3a2b4d', 4);
    line(ctx, 96, 150, 96, 172, '#3a2b4d', 4);
  }
  circle(ctx, 96, 150, 4, '#b5543f');
  // Pendulum below the clock face.
  line(ctx, 96, 188, 108, 224, '#c9a86a', 3);
  circle(ctx, 110, 230, 9, '#c9a86a', '#8a5a2b', 2);
  // Stuffed owl on a perch top right; its eyes are difference #3.
  line(ctx, 462, 214, 554, 214, '#6f4633', 7);
  line(ctx, 508, 214, 508, 238, '#6f4633', 6);
  ellipse(ctx, 508, 170, 34, 44, '#8a6a4a');
  ellipse(ctx, 508, 182, 23, 30, '#d9c39a');
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      curve(ctx, 494 + col * 14, 166 + row * 13, 501 + col * 14, 172 + row * 13,
        508 + col * 14, 166 + row * 13, 'rgba(120,85,50,.65)', 2);
    }
  }
  ellipse(ctx, 478, 172, 11, 30, '#75563c', 0.25);
  ellipse(ctx, 538, 172, 11, 30, '#75563c', -0.25);
  polygon(ctx, [[482, 132], [490, 112], [500, 130]], '#75563c');
  polygon(ctx, [[516, 130], [526, 112], [534, 132]], '#75563c');
  circle(ctx, 494, 150, 14, '#f2e3c2');
  circle(ctx, 522, 150, 14, '#f2e3c2');
  if (variant === 1) {
    circle(ctx, 494, 150, 7, '#f4c542');
    circle(ctx, 522, 150, 7, '#f4c542');
    circle(ctx, 494, 150, 3.4, '#2b2135');
    circle(ctx, 522, 150, 3.4, '#2b2135');
    circle(ctx, 496, 147, 1.4, '#ffffff');
    circle(ctx, 524, 147, 1.4, '#ffffff');
  } else {
    curve(ctx, 486, 150, 494, 156, 502, 150, '#5b3a2e', 3);
    curve(ctx, 514, 150, 522, 156, 530, 150, '#5b3a2e', 3);
  }
  polygon(ctx, [[502, 162], [514, 162], [508, 172]], '#e9a83a');
  line(ctx, 496, 212, 496, 220, '#e9a83a', 3.4);
  line(ctx, 520, 212, 520, 220, '#e9a83a', 3.4);
  label(ctx, 'z', 548, 122, 18, '#cbb8ec');
}

function drawStarChart(ctx, variant) {
  // Parchment chart pinned right of the dome; the planet is difference #7.
  ctx.save();
  ctx.translate(356, 196);
  ctx.rotate(0.03);
  roundedRect(ctx, -52, -44, 104, 88, 5, '#f2e3c2', '#b39468', 2.5);
  circle(ctx, -44, -36, 4, '#b5543f');
  circle(ctx, 44, -36, 4, '#b5543f');
  // Orbit rings and a ringed planet.
  for (const r of [16, 26, 36]) {
    ctx.beginPath();
    ctx.ellipse(-8, 2, r, r * 0.62, -0.25, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(122,90,50,.6)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  circle(ctx, -8, 2, 9, '#e9a83a', '#b57e2b', 1.6);
  const planetColour = variant === 1 ? '#e56b8c' : '#2a9d8f';
  circle(ctx, 24, -18, 10, planetColour, 'rgba(60,40,60,.5)', 1.6);
  ctx.beginPath();
  ctx.ellipse(24, -18, 18, 5.5, -0.35, 0, Math.PI * 2);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.stroke();
  circle(ctx, -34, 24, 6, '#4361a8');
  drawStar(ctx, 36, 28, 6, '#c9a227');
  drawStar(ctx, -40, -26, 5, '#c9a227');
  label(ctx, 'ORBIT', 0, 36, 12, '#7a5a32');
  ctx.restore();
}

function drawTelescopeAndGlobe(ctx, variant) {
  // Brass telescope on a tripod, aimed at the dome. Its band is difference #4.
  ctx.save();
  ctx.translate(238, 330);
  ellipse(ctx, 0, 118, 74, 10, 'rgba(20,12,36,.45)');
  line(ctx, 0, 18, -52, 116, '#6f4633', 8);
  line(ctx, 0, 18, 52, 116, '#6f4633', 8);
  line(ctx, 0, 18, 2, 118, '#5b3a2e', 8);
  line(ctx, -34, 78, 36, 78, '#8a5a44', 5);
  ctx.save();
  ctx.rotate(-0.62);
  roundedRect(ctx, -96, -17, 192, 34, 15, '#c9a86a', '#8a5a2b', 2.5);
  roundedRect(ctx, -96, -17, 34, 34, 12, '#a87f42');
  fillRect(ctx, -20, -17, 20, 34, variant === 1 ? '#7a4a9e' : '#b5543f');
  fillRect(ctx, 44, -17, 14, 34, '#8a5a2b');
  ellipse(ctx, 96, 0, 9, 17, '#7fb0dd', 0);
  ellipse(ctx, 96, 0, 5, 11, '#dff3ff');
  roundedRect(ctx, -122, -8, 28, 16, 6, '#8a5a2b');
  circle(ctx, -126, 0, 7, '#5b3a2e');
  ctx.save();
  ctx.globalAlpha = 0.35;
  fillRect(ctx, -92, -14, 180, 8, '#fff3d9');
  ctx.restore();
  ctx.restore();
  circle(ctx, 0, 14, 13, '#8a5a2b', '#5b3a2e', 2.5);
  circle(ctx, 0, 14, 5, '#c9a86a');
  ctx.restore();
  // Globe on a stand; a continent drifts in the variant — difference #6.
  ctx.save();
  ctx.translate(452, 330);
  ellipse(ctx, 0, 104, 56, 9, 'rgba(20,12,36,.45)');
  polygon(ctx, [[-34, 102], [34, 102], [18, 78], [-18, 78]], '#6f4633');
  line(ctx, 0, 78, 0, 58, '#8a5a44', 8);
  ctx.beginPath();
  ctx.arc(0, 0, 56, Math.PI * 0.72, Math.PI * 1.85);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 5;
  ctx.stroke();
  circle(ctx, 0, 0, 52, '#3a7ca5', '#2c5a78', 2.5);
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.clip();
  // Continents as soft blobs; the middle one shifts in the variant.
  ellipse(ctx, -26, -22, 24, 15, '#7fae6d', -0.4);
  ellipse(ctx, -14, 8, 14, 22, '#6ab04c', 0.3);
  const drift = variant === 1 ? 16 : 0;
  ellipse(ctx, 16 + drift, -14, 20, 13, '#a8c686', 0.35);
  ellipse(ctx, 30, 20, 16, 11, '#7fae6d', -0.3);
  ellipse(ctx, 4, 36, 18, 8, '#e8f3d8');
  ellipse(ctx, -4, -44, 22, 8, '#e8f3d8');
  for (const offset of [-32, -16, 0, 16, 32]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.abs(offset) + 6, 50, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,243,217,.35)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  for (const offset of [-26, 0, 26]) {
    line(ctx, -50, offset, 50, offset, 'rgba(255,243,217,.3)', 1.4);
  }
  ctx.restore();
  circle(ctx, -18, -20, 12, 'rgba(255,255,255,.22)');
  ctx.restore();
}

function drawDeskCandlesAndPotions(ctx, variant) {
  // Reading desk bottom left with an open star atlas.
  fillRect(ctx, 58, 452, 196, 14, '#6f4633');
  fillRect(ctx, 68, 466, 12, 62, '#553722');
  fillRect(ctx, 232, 466, 12, 62, '#553722');
  fillRect(ctx, 68, 500, 176, 8, '#553722');
  ctx.save();
  ctx.translate(128, 438);
  polygon(ctx, [[-52, 12], [0, 2], [0, -26], [-52, -16]], '#fff8ea', '#b39468', 2);
  polygon(ctx, [[52, 12], [0, 2], [0, -26], [52, -16]], '#f2e3c2', '#b39468', 2);
  drawStar(ctx, -28, -10, 6, '#c9a227');
  drawStar(ctx, 26, -12, 5, '#4361a8');
  curve(ctx, -44, 2, -28, -4, -12, 0, 'rgba(122,90,50,.7)', 1.8);
  curve(ctx, 12, 0, 28, -6, 44, -2, 'rgba(122,90,50,.7)', 1.8);
  ctx.restore();
  // Magnifier resting on the desk.
  circle(ctx, 216, 440, 15, 'rgba(168,216,255,.35)', '#c9a86a', 3.5);
  line(ctx, 227, 451, 242, 466, '#8a5a2b', 5);
  // Candelabra: three candles, the middle flame is difference #8.
  const candle = (x, height, lit) => {
    roundedRect(ctx, x - 7, 452 - height, 14, height, 4, '#fff3d9', '#d9c39a', 1.6);
    ellipse(ctx, x, 452 - height, 7, 3, '#f2e3c2');
    line(ctx, x, 452 - height, x, 444 - height, '#3a2b4d', 2);
    if (lit) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      circle(ctx, x, 436 - height, 17, '#ffd98a');
      ctx.restore();
      ellipse(ctx, x, 436 - height, 5.5, 10, '#f4a259');
      ellipse(ctx, x, 439 - height, 2.8, 5.5, '#ffe6a3');
    } else {
      curve(ctx, x, 444 - height, x + 6, 434 - height, x + 2, 424 - height,
        'rgba(200,190,220,.8)', 2.2);
    }
  };
  line(ctx, 150, 452, 202, 452, '#c9a86a', 5);
  candle(156, 34, true);
  candle(176, 46, variant === 0);
  candle(196, 30, true);
  // Potion shelf bottom right; one bottle vanishes — difference #10.
  fillRect(ctx, 468, 468, 116, 10, '#6f4633');
  line(ctx, 478, 478, 478, 500, '#553722', 6);
  line(ctx, 574, 478, 574, 500, '#553722', 6);
  const bottle = (x, h, colour, round) => {
    if (round) {
      circle(ctx, x, 468 - h / 2, h / 2, colour, 'rgba(40,30,60,.5)', 2);
      roundedRect(ctx, x - 5, 468 - h - 12, 10, 16, 3, colour, 'rgba(40,30,60,.5)', 2);
    } else {
      roundedRect(ctx, x - 11, 468 - h, 22, h, 6, colour, 'rgba(40,30,60,.5)', 2);
      roundedRect(ctx, x - 4, 468 - h - 10, 8, 12, 3, colour, 'rgba(40,30,60,.5)', 2);
    }
    fillRect(ctx, x - 5, 468 - h - 16, 10, 7, '#c98a52');
    circle(ctx, x - 4, 468 - h / 2 - 4, 3, 'rgba(255,255,255,.65)');
    circle(ctx, x + 4, 468 - h / 2 + 6, 2.2, 'rgba(255,255,255,.5)');
    roundedRect(ctx, x - 7, 468 - 20, 14, 11, 2, '#fff3d9');
  };
  bottle(490, 44, '#2a9d8f', false);
  bottle(518, 56, '#7a4a9e', true);
  if (variant === 0) bottle(548, 48, '#e56b8c', false);
  bottle(572, 38, '#4361a8', true);
  // Armillary sphere on the floor beside the shelf.
  ctx.save();
  ctx.translate(420, 492);
  ellipse(ctx, 0, 44, 34, 7, 'rgba(20,12,36,.45)');
  line(ctx, 0, 18, 0, 42, '#8a5a2b', 6);
  for (const rotation of [0, 0.7, -0.7]) {
    ctx.beginPath();
    ctx.ellipse(0, -8, 30, 11, rotation, 0, Math.PI * 2);
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  circle(ctx, 0, -8, 9, '#e9a83a', '#b57e2b', 2);
  ctx.restore();
}

function drawRugAndCat(ctx, variant) {
  // Patterned rug; the centre diamond changes colour — difference #9.
  polygon(ctx, [[168, 560], [206, 478], [394, 478], [432, 560]], '#5b3a6e');
  polygon(ctx, [[188, 560], [218, 490], [382, 490], [412, 560]], '#6e4a82');
  const diamond = (x, y, s, colour) => polygon(ctx,
    [[x, y - s], [x + s * 1.5, y], [x, y + s], [x - s * 1.5, y]], colour);
  diamond(240, 522, 13, '#c9a86a');
  diamond(360, 522, 13, '#c9a86a');
  diamond(300, 514, 17, variant === 1 ? '#2a9d8f' : '#e56b8c');
  drawStar(ctx, 300, 514, 7, '#fff3d9');
  diamond(270, 544, 9, '#a8c8ec');
  diamond(330, 544, 9, '#a8c8ec');
  // Library cat curled by the telescope tripod.
  ellipse(ctx, 330, 462, 46, 10, 'rgba(20,12,36,.4)');
  drawCat(ctx, 330, 436, 0.92, '#5a5570', { eyesClosed: true, collar: '#c9a86a' });
  // Stack of atlases waiting to be shelved.
  const stackColours = ['#4361a8', '#b5543f', '#2a7f76'];
  stackColours.forEach((colour, i) => {
    ctx.save();
    ctx.translate(96, 536 - i * 17);
    ctx.rotate((i - 1) * 0.045);
    roundedRect(ctx, -42, -9, 84, 17, 3, colour, 'rgba(40,22,16,.55)', 1.6);
    fillRect(ctx, -38, -6, 76, 4, '#fff3d9');
    ctx.restore();
  });
  drawStar(ctx, 96, 492, 8, '#ffd166');
}

export function drawObservatory(ctx, variant) {
  drawRoomAndDome(ctx, variant);
  drawBookcase(ctx, 26, 252, 150, 204, variant, 1);
  drawBookcase(ctx, 424, 252, 150, 204, variant, -1);
  drawClockAndOwl(ctx, variant);
  drawStarChart(ctx, variant);
  drawTelescopeAndGlobe(ctx, variant);
  drawDeskCandlesAndPotions(ctx, variant);
  drawRugAndCat(ctx, variant);
}
