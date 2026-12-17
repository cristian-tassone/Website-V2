/* ============================================================
   SFX — Wii-style UI sounds, synthesized with WebAudio.
   No audio files: soft sine/triangle blips with fast envelopes,
   tuned to feel like the Wii Menu (hover tick, select "du-dunk",
   channel-open sweep, back whoosh, message-board pop).
   ============================================================ */

const SFX = (() => {
  let ctx = null, master = null, activeCue = null;
  let muted = false;
  try { muted = localStorage.wii_muted === "1"; } catch (e) {}

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  }

  /* one enveloped tone; f2 = pitch glide target */
  function cue(tones, hover = false) {
    if (muted || !ensure()) return;
    const now = ctx.currentTime;
    if (activeCue?.end > now) {
      if (hover) return;
      activeCue.bus.gain.setTargetAtTime(0, now, .004);
    }
    const bus = ctx.createGain();
    bus.connect(master);
    const end = now + Math.max(...tones.map(({ dur, delay = 0 }) => dur + delay)) + .03;
    activeCue = { bus, end };
    let remaining = tones.length;
    for (const spec of tones) tone(spec, bus, now, () => { if (--remaining === 0) bus.disconnect(); });
  }

  function tone({ f = 880, f2 = 0, type = "sine", dur = 0.1, vol = 0.25, delay = 0 }, bus, now, done) {
    const t0 = now + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(bus);
    o.onended = done;
    o.start(t0); o.stop(t0 + dur + 0.03);
  }

  function firework() {
    if (muted || !ensure()) return;
    const now = ctx.currentTime;
    const bus = ctx.createGain();
    bus.gain.value = 0.36;
    bus.connect(master);
    const whistle = ctx.createOscillator();
    const whistleGain = ctx.createGain();
    whistle.type = "sine";
    whistle.frequency.setValueAtTime(420, now);
    whistle.frequency.exponentialRampToValueAtTime(1480, now + .24);
    whistleGain.gain.setValueAtTime(.0001, now);
    whistleGain.gain.exponentialRampToValueAtTime(.17, now + .035);
    whistleGain.gain.exponentialRampToValueAtTime(.0001, now + .3);
    whistle.connect(whistleGain); whistleGain.connect(bus);
    whistle.onended = () => { whistleGain.disconnect(); whistle.disconnect(); };
    whistle.start(now); whistle.stop(now + .32);

    const length = Math.floor(ctx.sampleRate * .42);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
    const burst = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const burstGain = ctx.createGain();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(4200, now + .22);
    filter.frequency.exponentialRampToValueAtTime(650, now + .62);
    burstGain.gain.setValueAtTime(.0001, now + .22);
    burstGain.gain.exponentialRampToValueAtTime(.38, now + .25);
    burstGain.gain.exponentialRampToValueAtTime(.0001, now + .62);
    burst.buffer = buffer;
    burst.connect(filter); filter.connect(burstGain); burstGain.connect(bus);
    burst.onended = () => { filter.disconnect(); burstGain.disconnect(); bus.disconnect(); };
    burst.start(now + .22); burst.stop(now + .64);
  }

  return {
    /* cursor slides onto a channel */
    hover()  { cue([{ f: 1420, dur: 0.05, vol: 0.10 }], true); },
    /* button press — two quick rising notes */
    select() { cue([{ f: 659, dur: 0.09, vol: 0.22 },
                    { f: 988, dur: 0.14, vol: 0.20, delay: 0.07 }]); },
    /* channel zooms open — upward sweep + high chime */
    open()   { cue([{ f: 392, f2: 784, dur: 0.30, vol: 0.18 },
                    { f: 1319, dur: 0.30, vol: 0.10, delay: 0.16 }]); },
    /* zoom back out — downward sweep */
    back()   { cue([{ f: 784, f2: 392, dur: 0.24, vol: 0.16 },
                    { f: 523, dur: 0.16, vol: 0.10, delay: 0.10 }]); },
    /* message-board / overlay pop */
    pop()    { cue([{ f: 520, f2: 760, dur: 0.08, vol: 0.22, type: "triangle" },
                    { f: 1046, dur: 0.12, vol: 0.10, delay: 0.05 }]); },
    firework,

    get muted() { return muted; },
    toggle() {
      muted = !muted;
      try { localStorage.wii_muted = muted ? "1" : "0"; } catch (e) {}
      if (!muted) this.select();
      return muted;
    },
  };
})();
