// game/src/audio.js — WebAudio-synthesized sounds for Twin Lanterns.

const AudioSys = (() => {
  let ctx = null;
  let muted = false;

  const ensure = () => {
    if (muted) return null;
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch (e) { return null; }
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };

  /** One enveloped oscillator note. */
  const tone = (freq, t0, dur, { type = "sine", gain = 0.22, slide = 0 } = {}) => {
    const c = ensure();
    if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  };

  /** Short noise burst with bandpass filter. */
  const noise = (t0, dur, { gain = 0.15, freq = 1800, q = 1 } = {}) => {
    const c = ensure();
    if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = freq;
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(c.destination);
    src.start(t0);
  };

  const found = () => {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + 0.01;
    [659.25, 830.61, 987.77, 1318.5].forEach((f, i) =>
      tone(f, t + i * 0.07, 0.22, { type: "triangle", gain: 0.18 })
    );
    tone(220, t, 0.5, { type: "sine", gain: 0.1 });
  };

  const wrong = () => {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + 0.01;
    tone(160, t, 0.16, { type: "square", gain: 0.12, slide: -60 });
    noise(t, 0.12, { gain: 0.08, freq: 900 });
  };

  const hint = () => {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + 0.01;
    [1244.5, 1567.98, 2093].forEach((f, i) =>
      tone(f, t + i * 0.05, 0.14, { type: "sine", gain: 0.12 })
    );
  };

  const levelComplete = () => {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + 0.02;
    const seq = [
      [523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.5, 0.36],
      [783.99, 0.52], [1046.5, 0.64], [1318.5, 0.78],
    ];
    seq.forEach(([f, dt]) => tone(f, t + dt, 0.26, { type: "triangle", gain: 0.2 }));
    tone(131.8, t, 1.1, { type: "sine", gain: 0.09 });
    noise(t + 0.1, 0.5, { gain: 0.04, freq: 5000, q: 0.6 });
  };

  const click = () => {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + 0.005;
    tone(660, t, 0.05, { type: "square", gain: 0.06 });
  };

  return {
    found, wrong, hint, levelComplete, click,
    get muted() { return muted; },
    setMuted(m) { muted = m; },
    /** Call on first gesture so autoplay policy is satisfied. */
    unlock() { ensure(); },
  };
})();

window.AudioSys = AudioSys;
