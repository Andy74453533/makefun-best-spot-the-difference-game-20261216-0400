// Tiny WebAudio synth: no audio files, every cue is a few oscillators.
// The context is created lazily on the first user gesture, as browsers require.

let audioContext = null;
let muted = false;

function ensureContext() {
  if (muted) return null;
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    audioContext = new AudioCtor();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone(frequency, startOffset, duration, type, volume, slideTo) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type || 'sine';
  oscillator.frequency.setValueAtTime(frequency, start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume || 0.12, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function setMuted(value) { muted = Boolean(value); }
export function isMuted() { return muted; }

export function playFound(streak) {
  const lift = Math.min(streak || 0, 6) * 40;
  tone(660 + lift, 0, 0.16, 'sine', 0.14);
  tone(990 + lift, 0.07, 0.22, 'sine', 0.12);
  tone(1320 + lift, 0.14, 0.26, 'triangle', 0.07);
}

export function playMiss() {
  tone(210, 0, 0.2, 'square', 0.045, 150);
  tone(140, 0.05, 0.22, 'triangle', 0.08, 105);
}

export function playHint() {
  tone(880, 0, 0.14, 'triangle', 0.09);
  tone(1174, 0.1, 0.18, 'triangle', 0.08);
  tone(1568, 0.2, 0.24, 'sine', 0.06);
}

export function playClick() { tone(520, 0, 0.07, 'triangle', 0.06); }

export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((note, index) => {
    tone(note, index * 0.11, 0.34, 'triangle', 0.11);
  });
  tone(1318, 0.68, 0.55, 'sine', 0.1);
}

export function playLose() {
  [392, 349, 311, 261].forEach((note, index) => {
    tone(note, index * 0.16, 0.32, 'triangle', 0.09);
  });
}

export function playTick() { tone(1180, 0, 0.05, 'sine', 0.035); }
