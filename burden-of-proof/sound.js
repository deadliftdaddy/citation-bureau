/* All sound is made in the browser, so there are no audio files to load.
   sfx holds the effects. sound holds the music and the on/off setting.
   Sound stays off until the player turns it on. */
"use strict";
let audio = null, sfxOut, musicOut, duckOut;
const noteHz = n => { const [, l, s, o] = /^([A-G])(#?)(\d)$/.exec(n); return 440 * 2 ** (("C D EF G A B".indexOf(l) + (s ? 1 : 0) - 9) / 12 + (o - 4)); };

/* Volumes to adjust: effects, then music. */
const SFX_VOLUME = 0.9, MUSIC_VOLUME = 0.32;
function wireAudio(ctx) {
  audio = ctx;
  const limit = ctx.createDynamicsCompressor(); limit.connect(ctx.destination);
  sfxOut = ctx.createGain(); sfxOut.gain.value = SFX_VOLUME; sfxOut.connect(limit);
  duckOut = ctx.createGain(); duckOut.connect(limit);
  const soft = ctx.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 2200; soft.connect(duckOut);
  musicOut = ctx.createGain(); musicOut.gain.value = 0; musicOut.connect(soft);
}

/* One note. at = seconds from now. */
function tone(freq, dur, { type = "square", vol = 0.05, to = freq, at = 0, wobble = 0 } = {}) {
  const t = audio.currentTime + at, o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + dur);
  if (wobble) { const w = audio.createOscillator(), d = audio.createGain(); w.frequency.value = 22; d.gain.value = wobble; w.connect(d).connect(o.frequency); w.start(t); w.stop(t + dur); }
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(sfxOut); o.start(t); o.stop(t + dur);
}
/* A burst of static, for knocks, crashes and whooshes. */
function hiss(dur, { vol = 0.1, from = 1200, to = from, at = 0, swell = false } = {}) {
  const t = audio.currentTime + at, size = Math.ceil(audio.sampleRate * dur), buf = audio.createBuffer(1, size, audio.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < size; i++) d[i] = Math.random() * 2 - 1;
  const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
  s.buffer = buf; f.type = "bandpass"; f.Q.value = 0.8; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(swell ? 0.001 : vol, t); g.gain.exponentialRampToValueAtTime(swell ? vol : 0.0001, t + dur);
  s.connect(f).connect(g).connect(sfxOut); s.start(t);
}
const run = (notes, gap, opts) => notes.forEach((n, i) => tone(noteHz(n), opts.dur || gap * 1.6, { ...opts, at: (opts.at || 0) + i * gap }));
/* Turn the music down for a moment so a big effect stands out. */
function duck(secs) {
  const g = duckOut.gain, t = audio.currentTime;
  g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.2, t + 0.05); g.setValueAtTime(0.2, t + secs); g.linearRampToValueAtTime(1, t + secs + 0.6);
}
const VOICES = { bulk: 150, gainos: 115, judge: 190, goblin: 420, magnetbro: 210, doms: 170, bulktron: 260, mysteroid: 290, lowkey: 320, redswole: 135, octopecs: 240, kingpump: 165, apump: 90 };
const EFFECTS = {
  next: () => tone(520, .06, { vol: .07 }),
  talk: who => tone((VOICES[who] || 200) * (0.94 + Math.random() * .12), .045, { vol: .045 }),
  press: () => run(["E4", "B4"], .09, { vol: .09 }),
  /* "CITE IT!": a rising whoosh, then a low slam under a bright chord. */
  cite: () => { duck(1.1); hiss(.14, { vol: .2, from: 500, to: 5000, swell: true });
    tone(170, .55, { type: "sawtooth", vol: .24, to: 38, at: .13 }); hiss(.3, { vol: .26, from: 2400, to: 300, at: .13 });
    ["D4", "A4", "D5", "F#5"].forEach(n => tone(noteHz(n), .6, { vol: .055, at: .13 })); tone(noteHz("A5"), .4, { vol: .05, at: .27 }); },
  /* A villain cracks: a crash, a wobbling fall, and a last low thud. */
  shock: () => { duck(1.2); hiss(.22, { vol: .24, from: 3600, to: 700 }); tone(1250, .75, { vol: .13, to: 150, wobble: 60, at: .03 });
    tone(noteHz("D#5"), .28, { type: "sawtooth", vol: .05 }); tone(noteHz("A4"), .28, { type: "sawtooth", vol: .05 }); tone(95, .3, { type: "triangle", vol: .25, to: 45, at: .72 }); },
  /* A smaller surprise, for shocked lines outside the big moments. */
  gasp: () => { tone(380, .12, { vol: .12, to: 820 }); tone(820, .26, { vol: .11, to: 340, at: .12 }); },
  gavel: () => [0, .24].forEach(at => { hiss(.07, { vol: .3, from: 1500, to: 500, at }); tone(230, .11, { type: "triangle", vol: .26, to: 110, at }); }),
  bad: () => { tone(220, .16, { type: "triangle", vol: .15, to: 185 }); tone(165, .34, { type: "triangle", vol: .15, to: 98, at: .16 }); },
  good: () => run(["C5", "E5", "G5"], .085, { type: "triangle", vol: .12, dur: .2 }),
  found: () => run(["G4", "C5", "E5", "G5"], .07, { vol: .09, dur: .16 }),
  recess: () => run(["E4", "D#4", "D4", "C#4"], .2, { type: "triangle", vol: .13, dur: .3 }),
  win: () => { duck(1.7); run(["C5", "C5", "C5", "E5", "G5"], .12, { vol: .06, dur: .15 }); ["C5", "E5", "G5", "C6"].forEach(n => tone(noteHz(n), .9, { vol: .05, at: .62 })); tone(noteHz("C3"), .9, { type: "triangle", vol: .16, at: .62 }); hiss(.4, { vol: .09, from: 6000, to: 2500, at: .62 }); }
};

/* ---------- music: slow, light, two loops ----------
   Each bar has eight steps. A dot holds the note and a dash is a rest. */
const TRACKS = {
  calm: { bpm: 72,
    chords: ["C4 E4 G4 B4", "A3 C4 E4 G4", "F3 A3 C4 E4", "G3 B3 D4 G4", "C4 E4 G4 B4", "E3 G3 B3 D4", "F3 A3 C4 E4", "G3 B3 D4 F4"],
    bass: ["C3", "A2", "F2", "G2", "C3", "E2", "F2", "G2"],
    lead: ["E5 . . . G5 . . .", "E5 . . . C5 . . -", "A4 . . . C5 . D5 .", "D5 . . . . . - -", "E5 . . . G5 . A5 .", "G5 . . . E5 . . -", "F5 . E5 . D5 . C5 .", "D5 . . . . . - -"] },
  court: { bpm: 76,
    chords: ["A3 C4 E4 A4", "F3 A3 C4 F4", "C4 E4 G4 C5", "G3 B3 D4 G4", "A3 C4 E4 A4", "F3 A3 C4 F4", "D4 F4 A4 D5", "E3 G#3 B3 E4"],
    bass: ["A2", "F2", "C3", "G2", "A2", "F2", "D3", "E2"],
    lead: ["A4 . . . C5 . E5 .", "F5 . . . E5 . C5 .", "G4 . . . C5 . E5 .", "D5 . . . . . - -", "E5 . . . A4 . C5 .", "F5 . . . A5 . . .", "F5 . E5 . D5 . F5 .", "E5 . . . B4 . - -"] }
};
for (const t of Object.values(TRACKS)) { t.chords = t.chords.map(c => c.split(" ")); t.steps = t.lead.join(" ").split(" "); }
const ARP = [0, 1, 2, 3, 2, 1, 2, 1];
function musicNote(name, t, dur, type, vol) {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.value = noteHz(name);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.setValueAtTime(vol, t + dur * .55); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(musicOut); o.start(t); o.stop(t + dur + .02);
}
/* The tune plays every other time through, so the loop does not get tiring. */
function playStep(track, n, t) {
  const len = 30 / track.bpm, i = n % 64, bar = i >> 3, beat = i & 7;
  musicNote(track.chords[bar][ARP[beat]], t, len * .9, "square", .022);
  if (beat === 0 || beat === 4) musicNote(track.bass[bar], t, len * 3.6, "triangle", .13);
  const note = track.steps[i];
  if (n % 128 < 64 && note !== "." && note !== "-") { let hold = 1; while (track.steps[i + hold] === ".") hold++; musicNote(note, t, len * hold * .95, "square", .038); }
  return len;
}

const sound = {
  modes: ["off", "all", "effects"], mode: "off", track: "calm", step: 0, next: 0, timer: null, swap: null,
  label() { return { off: "Sound: off", all: "Sound: on", effects: "Sound: effects" }[this.mode]; },
  /* Browsers only allow sound after a click or key press. */
  wake() {
    if (this.mode === "off") return;
    if (!audio) wireAudio(new AudioContext());
    if (audio.state === "suspended" && !document.hidden) audio.resume();
    this.mode === "all" ? this.start() : this.stop();
  },
  set(mode) {
    this.mode = this.modes.includes(mode) ? mode : "off";
    try { localStorage.setItem("bulk-sound", this.mode); } catch {}
    document.querySelectorAll("[data-sound]").forEach(b => b.textContent = this.label());
    if (this.mode === "off") { this.stop(); if (audio) audio.suspend(); } else this.wake();
  },
  cycle() { this.set(this.modes[(this.modes.indexOf(this.mode) + 1) % 3]); sfx.next(); },
  fade(to, secs) { const g = musicOut.gain, t = audio.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + secs); },
  start() {
    if (this.timer) return;
    this.step = 0; this.next = audio.currentTime + .1; this.fade(MUSIC_VOLUME, 1.5);
    this.timer = setInterval(() => {
      if (this.next < audio.currentTime) this.next = audio.currentTime + .05;
      while (this.next < audio.currentTime + .4) this.next += playStep(TRACKS[this.track], this.step++, this.next);
    }, 100);
  },
  stop() { clearInterval(this.timer); clearTimeout(this.swap); this.timer = this.swap = null; if (audio) this.fade(0, .3); },
  music(name) {
    if (name === this.track) return;
    this.track = name;
    if (!this.timer) return;
    this.stop(); this.swap = setTimeout(() => { this.swap = null; if (this.mode === "all") this.start(); }, 700);
  }
};
const sfx = Object.fromEntries(Object.entries(EFFECTS).map(([k, play]) => [k, (...a) => { if (sound.mode !== "off" && audio && audio.state === "running") play(...a); }]));

try { const m = localStorage.getItem("bulk-sound"); if (sound.modes.includes(m)) sound.mode = m; } catch {}
["pointerdown", "keydown"].forEach(e => addEventListener(e, () => { if (sound.mode !== "off" && (!audio || audio.state === "suspended")) sound.wake(); }, true));
/* Go quiet when the player switches to another tab. */
document.addEventListener("visibilitychange", () => { if (!audio || sound.mode === "off") return; document.hidden ? audio.suspend() : audio.resume(); });
