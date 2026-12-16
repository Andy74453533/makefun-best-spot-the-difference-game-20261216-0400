// Shared procedural drawing helpers. Every scene is painted with these
// small primitives, so the two panels share exactly the same artwork code
// and a difference is always an explicit variant toggle in a scene file.

export function seededRandom(seed) {
  let value = seed >>> 0;
  return function nextRandom() {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fillRect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundedRectPath(ctx, x, y, w, h, radius) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function roundedRect(ctx, x, y, w, h, radius, colour, strokeColour, lineWidth) {
  roundedRectPath(ctx, x, y, w, h, radius);
  if (colour) { ctx.fillStyle = colour; ctx.fill(); }
  if (strokeColour) {
    ctx.strokeStyle = strokeColour;
    ctx.lineWidth = lineWidth || 2;
    ctx.stroke();
  }
}

export function circle(ctx, x, y, radius, colour, strokeColour, lineWidth) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  if (colour) { ctx.fillStyle = colour; ctx.fill(); }
  if (strokeColour) {
    ctx.strokeStyle = strokeColour;
    ctx.lineWidth = lineWidth || 2;
    ctx.stroke();
  }
}

export function ellipse(ctx, x, y, rx, ry, colour, rotation) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function polygon(ctx, points, colour, strokeColour, lineWidth) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (colour) { ctx.fillStyle = colour; ctx.fill(); }
  if (strokeColour) {
    ctx.strokeStyle = strokeColour;
    ctx.lineWidth = lineWidth || 2;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

export function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width || 2;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, colour, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width || 2;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function label(ctx, text, x, y, size, colour, align, weight, fontFamily) {
  ctx.fillStyle = colour;
  ctx.font = `${weight || 700} ${size}px ${fontFamily || 'Georgia, serif'}`;
  ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const gradient = ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, colour] of stops) gradient.addColorStop(offset, colour);
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
  return gradient;
}

export function drawCloud(ctx, x, y, scale, colour, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha === undefined ? 0.92 : alpha;
  ellipse(ctx, x, y, 42 * scale, 17 * scale, colour);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 30 * scale, 13 * scale, colour);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 32 * scale, 14 * scale, colour);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 28 * scale, 16 * scale, colour);
  ctx.restore();
}

export function drawStar(ctx, x, y, radius, colour, rotation) {
  const points = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = (rotation || -Math.PI / 2) + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? radius : radius * 0.45;
    points.push([x + Math.cos(angle) * r, y + Math.sin(angle) * r]);
  }
  polygon(ctx, points, colour);
}

export function drawHeart(ctx, x, y, size, colour) {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.85);
  ctx.bezierCurveTo(x - size * 1.25, y, x - size * 0.72, y - size, x, y - size * 0.28);
  ctx.bezierCurveTo(x + size * 0.72, y - size, x + size * 1.25, y, x, y + size * 0.85);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function drawLeaf(ctx, x, y, length, angle, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.45, -length * 0.34, length, 0);
  ctx.quadraticCurveTo(length * 0.45, length * 0.34, 0, 0);
  ctx.fillStyle = colour;
  ctx.fill();
  line(ctx, 2, 0, length - 3, 0, 'rgba(20,70,40,.35)', 1.4);
  ctx.restore();
}

export function drawFlower(ctx, x, y, radius, petalColour, centreColour) {
  for (let i = 0; i < 6; i += 1) {
    const angle = (i * Math.PI) / 3;
    ellipse(ctx, x + Math.cos(angle) * radius * 0.72, y + Math.sin(angle) * radius * 0.72,
      radius * 0.62, radius * 0.42, petalColour, angle);
  }
  circle(ctx, x, y, radius * 0.42, centreColour);
}

export function drawWindow(ctx, x, y, w, h, lit, frameColour) {
  roundedRect(ctx, x, y, w, h, 3, lit ? '#ffd98a' : '#33415e', frameColour || '#5b3a2e', 2);
  line(ctx, x + w / 2, y + 2, x + w / 2, y + h - 2, frameColour || '#5b3a2e', 1.6);
  line(ctx, x + 2, y + h / 2, x + w - 2, y + h / 2, frameColour || '#5b3a2e', 1.6);
  if (lit) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    fillRect(ctx, x + 3, y + 3, w - 6, 5, '#fff3c4');
    ctx.restore();
  }
}

export function drawCat(ctx, x, y, scale, bodyColour, options) {
  const opts = options || {};
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Tail curls around the body; a variant can lift it.
  curve(ctx, 28, 16, 52, opts.tailUp ? -18 : 22, 34, opts.tailUp ? -34 : 8, bodyColour, 9);
  ellipse(ctx, 0, 12, 34, 20, bodyColour);
  circle(ctx, -24, -4, 17, bodyColour);
  polygon(ctx, [[-38, -14], [-34, -30], [-24, -18]], bodyColour);
  polygon(ctx, [[-16, -18], [-8, -31], [-4, -15]], bodyColour);
  polygon(ctx, [[-35, -17], [-33, -25], [-27, -18]], '#f2a7a7');
  polygon(ctx, [[-13, -19], [-9, -26], [-6, -17]], '#f2a7a7');
  if (opts.eyesClosed) {
    curve(ctx, -34, -4, -30, -1, -26, -4, '#2b2135', 2);
    curve(ctx, -20, -4, -16, -1, -12, -4, '#2b2135', 2);
  } else {
    circle(ctx, -30, -5, 2.6, '#2b2135');
    circle(ctx, -16, -5, 2.6, '#2b2135');
  }
  polygon(ctx, [[-25, 1], [-21, 1], [-23, 4]], '#d96c7b');
  line(ctx, -38, 2, -48, 0, 'rgba(43,33,53,.55)', 1.2);
  line(ctx, -38, 5, -48, 7, 'rgba(43,33,53,.55)', 1.2);
  line(ctx, -8, 2, 2, 0, 'rgba(43,33,53,.55)', 1.2);
  if (opts.collar) {
    curve(ctx, -36, 8, -23, 15, -10, 8, opts.collar, 5);
    circle(ctx, -23, 13, 3.5, '#ffd166');
  }
  ellipse(ctx, -12, 29, 11, 5, bodyColour);
  ellipse(ctx, 14, 29, 11, 5, bodyColour);
  ctx.restore();
}

export function drawBird(ctx, x, y, scale, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  curve(ctx, -16, 0, -7, -9, 0, 0, colour, 3);
  curve(ctx, 0, 0, 8, -9, 17, -1, colour, 3);
  ctx.restore();
}

export function speckle(ctx, seed, x, y, w, h, count, colour, maxRadius) {
  const random = seededRandom(seed);
  ctx.save();
  ctx.fillStyle = colour;
  for (let i = 0; i < count; i += 1) {
    ctx.globalAlpha = 0.25 + random() * 0.65;
    ctx.beginPath();
    ctx.arc(x + random() * w, y + random() * h, 0.7 + random() * (maxRadius || 1.8), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
