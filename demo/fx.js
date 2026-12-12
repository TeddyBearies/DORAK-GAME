'use strict';

// Small synthesised sounds and confetti, so the demo stays offline with no audio files.
const DorakFx = (() => {
  let context;
  const fx = { muted: false };

  function audio() {
    if (fx.muted || !window.AudioContext) return null;
    context ||= new AudioContext();
    context.resume();
    return context;
  }

  function swish(delay, length, pitch, volume) {
    const ctx = audio();
    if (!ctx) return;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.value = pitch;
    gain.gain.value = volume;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(ctx.currentTime + delay);
  }

  function tone(delay, frequency) {
    const ctx = audio();
    if (!ctx) return;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + delay;
    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.09, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.5);
  }

  fx.card = () => swish(0, 0.09, 2400, 0.5);
  fx.sweep = () => swish(0, 0.28, 1100, 0.45);
  fx.deal = () => { for (let i = 0; i < 9; i++) swish(i * 0.055, 0.05, 2800, 0.3); };
  fx.set = () => { tone(0, 659); tone(0.09, 880); };
  fx.win = () => {
    [523, 659, 784, 1047].forEach((note, i) => tone(i * 0.11, note));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layer = document.createElement('div');
    layer.className = 'confetti';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 90; i++) {
      const piece = document.createElement('i');
      piece.style.cssText = 'left:' + Math.random() * 100 + '%;background:' + ['#f4c677', '#c23b32', '#1f8a70', '#fff3da', '#6b4bb0'][i % 5] +
        ';animation-delay:' + Math.random() * 0.6 + 's;animation-duration:' + (1.8 + Math.random() * 1.4) + 's';
      layer.append(piece);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 4000);
  };

  return fx;
})();
