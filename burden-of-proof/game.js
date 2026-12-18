/* Runs the cases written in case1.js, case2.js, and so on. */
"use strict";
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(k => k != null)); return n; };
const calmMotion = matchMedia("(prefers-reduced-motion: reduce)");
const LEVELS = ["Puny", "Puny", "Warming Up", "Solid", "Credible"];
/* The case being played. loadCase() fills these from CASES. */
let C, SOURCES, SPOTS, INTRO, NOOK, NOOK_DONE, WARMUP, WITNESSES, CLOSING_INTRO, CLOSING, VERDICT;
function loadCase(c) { C = c; ({ SOURCES, SPOTS, INTRO, NOOK, NOOK_DONE, WARMUP, WITNESSES, CLOSING_INTRO, CLOSING, VERDICT } = c); }
class Retry extends Error {}

const fresh = () => ({ step: 0, hp: C ? C.lives : 4, found: [], miss: {} });
let S = fresh();
const store = {
  key: () => "bulk-case" + C.id,
  get() { try { const s = JSON.parse(localStorage.getItem(this.key())); return s && s.step > 0 && s.step < 6 ? Object.assign(fresh(), s) : null; } catch { return null; } },
  set() { try { localStorage.setItem(this.key(), JSON.stringify(S)); } catch {} },
  clear() { try { localStorage.removeItem(this.key()); } catch {} }
};

/* ---------- sound (off until the player turns it on) ---------- */
let audio = null, soundOn = false;
function tone(freq, dur, type = "square", vol = 0.04, to = freq) {
  if (!soundOn) return;
  const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
}
const sfx = {
  next: () => tone(520, .06), boom: () => { tone(160, .5, "sawtooth", .16, 40); tone(880, .18, "square", .05, 440); },
  bad: () => tone(220, .3, "triangle", .12, 110), good: () => { tone(523, .12, "triangle", .1); setTimeout(() => tone(784, .22, "triangle", .1), 110); }
};

/* ---------- drawing the scene ---------- */
function setBg(name) { $("bg").className = name; }
function setSprite(who, pose, effect) {
  const img = $("sprite"), file = who && CAST[who].poses[pose];
  if (!file) { img.hidden = true; img.dataset.who = ""; return; }
  const changed = img.dataset.who !== who;
  img.src = `img/${file}.webp`; img.dataset.who = who; img.hidden = false; img.dataset.edge = (CAST[who].edge || {})[pose] || "";
  img.className = ""; void img.offsetWidth;
  img.className = effect || (changed ? "in" : "");
}
function drawMeter() {
  const word = LEVELS[S.hp + 4 - C.lives];
  $("meter-word").textContent = word;
  $("meter").setAttribute("aria-label", `Credibility: ${word}, ${S.hp} of ${C.lives}`);
  document.querySelectorAll(".meter-bars i").forEach((b, i) => { b.hidden = i >= C.lives; b.classList.toggle("off", i >= S.hp); });
}
let typing = null;
function typeLine(text) {
  clearInterval(typing); typing = null;
  const p = $("line"), done = document.createTextNode(""), todo = el("span", { className: "todo", textContent: text });
  p.replaceChildren(done, todo);
  if (calmMotion.matches) { finishLine(text); return; }
  let i = 0;
  typing = setInterval(() => {
    i += 2; done.data = text.slice(0, i); todo.textContent = text.slice(i);
    if (i >= text.length) finishLine(text);
  }, 28);
}
function finishLine(text) { clearInterval(typing); typing = null; $("line").textContent = text; }
function clearPanel() { $("panel").hidden = true; $("panel").replaceChildren(); }
function showPanel(...kids) { const p = $("panel"); p.replaceChildren(...kids); p.hidden = false; p.scrollTop = 0; }
function speak(who, text) { $("speaker").textContent = who ? CAST[who].name : ""; typeLine(text); $("live").textContent = `${who ? CAST[who].name + ": " : ""}${text}`; }

/* ---------- talking ---------- */
function say(who, pose, text, effect) {
  delete $("talk").dataset.testimony;
  setSprite(who, pose, effect); speak(who, text);
  return new Promise(done => {
    const next = el("button", { type: "button", className: "btn", textContent: "Next" });
    const go = () => {
      if (typing) { finishLine(text); return; }
      $("talk").onclick = null; sfx.next(); done();
    };
    $("actions").replaceChildren(next);
    $("talk").onclick = go;
    next.focus({ preventScroll: true });
  });
}
async function scene(lines) { for (const [who, pose, text] of lines) await say(who, pose, text); }

function cutin(word, pose) {
  const c = $("cutin");
  $("cutin-word").textContent = word; $("cutin-img").src = `img/${CAST.bulk.poses[pose]}.webp`;
  c.hidden = false; sfx.boom();
  return new Promise(done => setTimeout(() => { c.hidden = true; done(); }, 1150));
}

/* ---------- feedback and lives ---------- */
function refLine(key) { return key ? el("p", { className: "ref" }, "Review it: ", el("strong", { style: "display:inline", textContent: REFS[key] })) : null; }
function feedback(ok, text, ref) {
  const f = el("div", { className: `feedback ${ok ? "yes" : "no"}` },
    el("img", { src: `img/${ok ? "bulk-flex" : "bulk-worry"}.webp`, alt: "" }),
    el("div", {}, el("strong", { textContent: ok ? "Good lift!" : "Not yet" }), text, refLine(ref)));
  $("live").textContent = `${ok ? "Correct." : "Not yet."} ${text}${ref ? " Review it: " + REFS[ref] : ""}`;
  return f;
}
function loseCredibility(key) {
  S.miss[key] = (S.miss[key] || 0) + 1; S.hp--; sfx.bad(); drawMeter(); store.set();
  return S.hp <= 0;
}
async function knockedOut() {
  clearPanel();
  await say("judge", "calm", "Counsel, your credibility is gone. I’m calling a short recess.");
  await say("bulk", "calm", "Everybody misses a lift. Reset your form, reread the sources, and run this part again. I’ve got you.");
  S.hp = C.lives; drawMeter(); store.set();
  throw new Retry();
}

const shuffled = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

/* Ask a question until it's answered correctly. key = null means no penalty. */
function quiz({ heading, extra, q, key }) {
  $("actions").replaceChildren(); $("talk").onclick = null; delete $("talk").dataset.testimony;
  setSprite("bulk", "calm"); speak("bulk", key ? "Take your time. Think about what you can back up." : "No pressure. This one’s just a warm-up.");
  return new Promise(done => {
    const h = el("h2", { textContent: heading, tabIndex: -1 }), list = el("div", { className: "choices" }), slot = el("div");
    (C.shuffle ? shuffled(q.choices) : q.choices).forEach(c => {
      const b = el("button", { type: "button", textContent: c.text });
      b.onclick = () => {
        if (c.ok) {
          list.querySelectorAll("button").forEach(x => x.disabled = true); sfx.good();
          const go = el("button", { type: "button", className: "btn green", textContent: "Continue", style: "margin-top:1rem" });
          go.onclick = () => { clearPanel(); done(true); };
          slot.replaceChildren(feedback(true, q.win, q.ref), go); go.focus(); go.scrollIntoView({ block: "nearest" });
        } else {
          b.disabled = true;
          const out = key && loseCredibility(key);
          slot.replaceChildren(feedback(false, c.why, c.ref || q.ref));
          if (out) {
            list.querySelectorAll("button").forEach(x => x.disabled = true);
            const go = el("button", { type: "button", className: "btn green", textContent: "Continue", style: "margin-top:1rem" });
            go.onclick = () => done(false); slot.append(go); go.focus();
          } else (list.querySelector("button:not(:disabled)")).focus({ preventScroll: true });
          slot.lastElementChild.scrollIntoView({ block: "nearest" });
        }
      };
      list.append(b);
    });
    showPanel(el("div", { className: "card" }, h, extra, list, slot));
    h.focus({ preventScroll: true });
  });
}

/* ---------- sources ---------- */
function sourceView(id, onPick) {
  const s = SOURCES[id];
  const row = l => [el("span", { className: "at", textContent: `${s.unit} ${l.at}` }), el("span", { textContent: l.text })];
  return el("div", {},
    el("h3", { textContent: s.title }), el("p", { className: "src-meta", textContent: `${s.kind}. ${s.by}. ${s.note}` }),
    el("ul", { className: "lines" }, ...s.lines.map(l => {
      if (!onPick) return el("li", {}, el("div", {}, ...row(l)));
      const b = el("button", { type: "button" }, ...row(l)); b.onclick = () => onPick(id, l.at); return el("li", {}, b);
    })));
}
function sourceBrowser(onPick) {
  const tabs = el("div", { className: "tabs" }), body = el("div");
  if (!S.found.length) return el("p", { textContent: "No sources yet. Search the library to collect some.", style: "margin-top:1rem" });
  const open = id => { [...tabs.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id)); body.replaceChildren(sourceView(id, onPick)); };
  S.found.forEach(id => { const b = el("button", { type: "button", textContent: SOURCES[id].short }); b.dataset.id = id; b.onclick = () => open(id); tabs.append(b); });
  open(S.found[0]);
  return el("div", {}, tabs, body);
}

/* Keep each search button on its object, however the 1344 by 756 picture is cropped. */
function placeSpots() {
  const g = $("game"), sc = $("scene"), k = Math.max(g.clientWidth / 1344, g.clientHeight / 756), left = (g.clientWidth - 1344 * k) / 2;
  [...$("spots").children].forEach((b, i) => {
    const s = SPOTS[i], hw = b.offsetWidth / 2 + 8;
    b.style.left = Math.min(g.clientWidth - hw, Math.max(hw, left + s.x / 100 * 1344 * k)) + "px";
    b.style.top = Math.min(sc.clientHeight - 40, Math.max(24, s.y / 100 * 756 * k - sc.offsetTop)) + "px";
  });
}
addEventListener("resize", placeSpots);

/* ---------- parts of the case ---------- */
async function investigate() {
  setBg(C.bg || "nook"); await scene(NOOK);
  while (S.found.length < SPOTS.length) {
    const spot = await new Promise(done => {
      setSprite(null); speak("bulk", `Where should we look? ${S.found.length} of ${SPOTS.length} sources found.`);
      $("actions").replaceChildren(); $("talk").onclick = null;
      $("spots").replaceChildren(...SPOTS.map(s => {
        const got = S.found.includes(s.id);
        const b = el("button", { type: "button", className: got ? "done" : "", textContent: got ? `${s.label}: found` : s.label });
        b.onclick = () => done(s); return b;
      }));
      placeSpots();
      ($("spots").querySelector("button:not(.done)")).focus({ preventScroll: true });
    });
    $("spots").replaceChildren();
    if (!S.found.includes(spot.id)) { S.found.push(spot.id); store.set(); sfx.good(); }
    await scene(spot.say);
    await new Promise(done => {
      setSprite(null); speak(null, `${SOURCES[spot.id].short} added to the Court Record.`);
      showPanel(el("div", { className: "card" }, sourceView(spot.id)));
      const b = el("button", { type: "button", className: "btn", textContent: "Got it" });
      b.onclick = () => { clearPanel(); done(); }; $("actions").replaceChildren(b); b.focus({ preventScroll: true });
    });
  }
  await scene(NOOK_DONE);
  await quiz({ heading: WARMUP.ask, q: WARMUP, key: null });
}

/* Show the sources and wait for a line to be picked. Returns null if the player backs out. */
async function present(heading, frame, line, canCancel) {
  const pick = await new Promise(done => {
    setSprite("bulk", "calm"); speak("bulk", line); delete $("talk").dataset.testimony; $("talk").onclick = null; $("actions").replaceChildren();
    if (canCancel) { const c = el("button", { type: "button", className: "btn", textContent: "Never mind" }); c.onclick = () => done(null); $("actions").append(c); }
    const h = el("h2", { textContent: heading, tabIndex: -1 });
    showPanel(el("div", { className: "card" }, h, el("p", { className: "frame", textContent: frame }), sourceBrowser((s, at) => done({ s, at }))));
    h.focus({ preventScroll: true });
  });
  clearPanel();
  return pick;
}
async function wrongEvidence(key, why, hint) {
  const out = loseCredibility(key);
  await say("gainos", "smug", C.taunt);
  await say("bulk", "worry", why);
  if (S.miss[key] >= C.hintAfter) await say("bulk", "calm", "Here’s a spot: " + hint);
  if (out) await knockedOut();
}
/* a.also lists other lines that answer the same claim equally well. */
const matches = (pick, a) => [a, ...(a.also || [])].some(x => pick.s === x.source && pick.at === x.at);

async function testimony(w) {
  const key = w.who + "-find", near = w.near || {}, lineNear = w.lineNear || {};
  let i = 0;
  for (;;) {
    const act = await new Promise(done => {
      setSprite(w.who, "smug"); speak(w.who, w.lines[i].text); $("talk").dataset.testimony = "1"; $("talk").onclick = null;
      const mk = (t, cls, v) => { const b = el("button", { type: "button", className: "btn " + cls, textContent: t }); b.onclick = () => done(v); return b; };
      const back = mk("Back", "", "back"); back.disabled = i === 0; back.hidden = i === 0;
      const fwd = mk(i === w.lines.length - 1 ? "Start over" : "Next statement", "", "next");
      $("actions").replaceChildren(el("span", { className: "count", textContent: `“${w.title}” statement ${i + 1} of ${w.lines.length}` }), back, fwd, mk("Press", "green", "press"), mk("CITE IT!", "cite", "cite"));
      fwd.focus({ preventScroll: true });
    });
    finishLine(w.lines[i].text);
    if (act === "back") i--;
    else if (act === "next") i = (i + 1) % w.lines.length;
    else if (act === "press") { await say("bulk", "calm", "Hold up. Tell us more about that."); await scene(w.lines[i].press); }
    else {
      const said = w.lines[i].text.replace(/\u201c/g, "\u2018").replace(/\u201d/g, "\u2019");
      const pick = await present("Present your evidence", `${CAST[w.who].name}: “${said}”`, "Which line in our sources answers that statement?", true);
      if (!pick) continue;
      const a = w.answer, lineOk = a.lines.includes(i);
      await cutin("CITE IT!", "point");
      if (lineOk && matches(pick, a)) break;
      await wrongEvidence(key, pick.s === C.adSource ? `${C.adWhy} Review ${REFS.par14_7}.`
        : !lineOk ? lineNear[i] || "That statement isn’t the weak spot. Look for one that claims more than the evidence shows."
        : near[pick.s + ":" + pick.at] ? near[pick.s + ":" + pick.at]
        : pick.s === a.source ? "Right source, wrong line. Read the other lines and find the one that answers this claim."
        : "That source is solid, but it doesn’t answer this claim. Try a different one.", w.hint);
    }
  }
  /* followUp is one more step, or a list of steps. */
  const steps = [].concat(w.followUp || []);
  for (const [n, f] of steps.entries()) {
   await scene(f.before);
   for (;;) {
    const last = n === steps.length - 1;
    const pick = await present(`Present a ${n ? "third" : "second"} piece of evidence`, f.ask, last ? "One more lift. Which line finishes the argument?" : "Good set. Which line answers that?", false);
    await cutin("CITE IT!", "point");
    if (matches(pick, f.answer)) break;
    await wrongEvidence(key, f.near[pick.s + ":" + pick.at] || "That line doesn’t answer the question. Read it again and check what it’s really asking.", f.hint);
   }
  }
}

async function examine(idx) {
  const w = WITNESSES[idx];
  setBg("court"); await scene(w.intro);
  for (;;) {
    try {
      await testimony(w);
      for (const [who, pose, text] of w.reveal) await say(who, pose, text, pose === "shock" ? "break" : "");
      const c = w.cite;
      const ok = await quiz({ heading: c.ask, extra: el("p", { className: "frame", textContent: c.frame }), key: w.who + "-cite",
        q: { choices: c.choices, win: c.win, ref: c.ref } });
      if (!ok) await knockedOut();
      await say("bulk", "flex", `One down! If you want to review this move, see ${REFS[w.ref]}.`);
      return;
    } catch (e) { if (!(e instanceof Retry)) throw e; }
  }
}

async function closing() {
  setBg("court"); await scene(CLOSING_INTRO);
  for (;;) {
    try {
      const built = [];
      for (let i = 0; i < CLOSING.length; i++) {
        const q = CLOSING[i];
        const extra = built.length ? el("p", { className: "built", textContent: built.join(" ") }) : null;
        if (!await quiz({ heading: `${q.part}: ${q.ask}`, extra, q, key: "close-" + i })) await knockedOut();
        built.push(q.choices.find(c => c.ok).text);
      }
      await cutin("CASE MADE!", "flex");
      return;
    } catch (e) { if (!(e instanceof Retry)) throw e; }
  }
}

/* ---------- leaderboard (Google Sheet, see Code.gs) ---------- */
const BOARD_URL = "https://script.google.com/macros/s/AKfycbyWI4voTFsL777xgL0UmY0d9_RHQyAM3hiIzrHfJwfKXaw57I_YWa_6brXQcZyA1I2DAA/exec";
const boardName = () => "bulk" + C.id;
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ""; localStorage.setItem(k, v); } catch {} return v || ""; };
let player = keep("bulk-player");
if (!/^p[a-f0-9]{32}$/.test(player)) player = keep("bulk-player", "p" + [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, "0")).join(""));
/* text/plain keeps this a simple request, which Apps Script needs. */
async function askBoard(data) {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
  try {
    const r = await fetch(BOARD_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ id: player, ...data }), signal: stop.signal });
    return await r.json();
  } finally { clearTimeout(t); }
}
function boardTable(rows) {
  if (!rows.length) return el("p", { className: "src-meta", textContent: "No scores yet. Yours could be first." });
  return el("table", {}, el("caption", { className: "sr", textContent: `Top 10 scores for Case ${C.id}` }),
    el("thead", {}, el("tr", {}, ...["Rank", "Nickname", "Score"].map(t => el("th", { scope: "col", textContent: t })))),
    el("tbody", {}, ...rows.map((x, i) => el("tr", { className: x.me ? "me" : "" }, el("td", { textContent: i + 1 }), el("td", { textContent: x.name + (x.me ? " (you)" : "") }), el("td", { textContent: `${x.score} / 20` })))));
}
async function fillBoard(box) {
  box.replaceChildren(el("p", { className: "src-meta", textContent: "Loading scores…" }));
  const name = boardName();
  let out;
  try { out = boardTable((await askBoard({ action: "list" })).boards[name]); }
  catch { out = el("p", { className: "src-meta", textContent: "The leaderboard could not be loaded. You can still play." }); }
  if (!box.dataset.posted) box.replaceChildren(out);
}
function boardCard(total) {
  const nick = el("input", { type: "text", id: "nick", autocomplete: "off", maxLength: 20, value: keep("bulk-nick") });
  const post = el("button", { type: "submit", className: "btn green", textContent: "Post score" });
  const msg = el("p", { className: "board-msg" }), box = el("div");
  msg.setAttribute("role", "status");
  const form = el("form", { className: "post-row" }, nick, post);
  form.onsubmit = async e => {
    e.preventDefault();
    const name = nick.value.trim();
    if (post.disabled) return;
    if (!name) { msg.textContent = "Enter a nickname first."; nick.focus(); return; }
    keep("bulk-nick", name); post.disabled = true; msg.textContent = "Posting…";
    try {
      const r = await askBoard({ action: "post", name, mode: boardName(), score: total });
      if (r.error) msg.textContent = r.error + ".";
      else { box.dataset.posted = "1"; box.replaceChildren(boardTable(r.boards[boardName()])); msg.textContent = r.kept ? "Your earlier, higher score stays on the board." : "Your score is on the board."; }
    } catch { msg.textContent = "The score did not post. Check your connection and try again."; }
    post.disabled = false;
  };
  fillBoard(box);
  return el("div", { className: "card" }, el("h2", { textContent: "Leaderboard" }),
    el("label", { htmlFor: "nick", textContent: "Nickname", style: "margin-top:.75rem" }), form,
    el("p", { className: "src-meta", textContent: "Posting is optional. Anyone with the game link can see the nickname, so don’t use your real name." }), msg, box);
}
function openBoard() {
  const tabs = el("div", { className: "tabs" }), holder = el("div"), shut = el("button", { type: "button", textContent: "Close" });
  const d = el("dialog", {}, el("div", { className: "record-head" }, el("h2", { textContent: "Leaderboard", id: "board-h" }), shut), tabs, holder);
  const open = c => { loadCase(c); [...tabs.children].forEach((b, i) => b.setAttribute("aria-pressed", CASES[i] === c)); const box = el("div"); holder.replaceChildren(box); fillBoard(box); };
  CASES.forEach(c => { const b = el("button", { type: "button", textContent: `Case ${c.id}` }); b.onclick = () => open(c); tabs.append(b); });
  d.setAttribute("aria-labelledby", "board-h"); shut.onclick = () => d.close(); d.onclose = () => d.remove();
  document.body.append(d); d.showModal(); open(CASES[0]);
}

/* ---------- score ---------- */
function score() {
  const m = k => S.miss[k] || 0, rows = [];
  WITNESSES.forEach(w => {
    rows.push([`Found the flaw: ${CAST[w.who].name}`, w.ref, Math.max(1, 3 - m(w.who + "-find")), 3]);
    rows.push([`Cited it: ${SOURCES[w.answer.source].short}`, w.cite.ref, Math.max(0, 2 - m(w.who + "-cite")), 2]);
  });
  CLOSING.forEach((q, i) => rows.push([`Closing argument: ${q.part}`, q.ref, m("close-" + i) ? 0 : 1, 1]));
  return { rows, total: rows.reduce((t, r) => t + r[2], 0), max: rows.reduce((t, r) => t + r[3], 0) };
}
function results() {
  store.clear(); $("game").dataset.mode = "title";
  const r = score(); bestScore(r.total);
  const pct = r.total / r.max, level = pct >= .9 ? "Credible" : pct >= .75 ? "Solid" : pct >= .5 ? "Warming Up" : "Puny";
  const name = el("input", { type: "text", id: "who", autocomplete: "off", maxLength: 60 });
  const again = el("button", { type: "button", className: "btn green", textContent: "Play again" });
  again.onclick = () => begin(C);
  const after = CASES[CASES.indexOf(C) + 1], home = el("button", { type: "button", className: "btn line", textContent: "All cases" }); home.onclick = cover;
  const next = after && el("button", { type: "button", className: "btn line", textContent: `Try Case ${after.id}` }); if (next) next.onclick = () => begin(after);
  const para = CLOSING.map(q => q.choices.find(c => c.ok).text).join(" ");
  const h = el("h1", { textContent: `Case closed: ${C.title}`, tabIndex: -1 });
  const wc = el("div", { className: "wc" }, el("h3", { textContent: "Works Cited" }));
  C.works.forEach(k => wc.append(el("p", { innerHTML: SOURCES[k].cited })));
  $("title").replaceChildren(el("div", { className: "results" },
    el("div", { className: "banner" }, el("div", {}, h, el("p", { className: "score", textContent: `${r.total} / ${r.max}` }), el("p", { textContent: `Credibility: ${level}. ${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}` })), el("img", { src: "img/bulk-flex.webp", alt: "" })),
    el("div", { className: "card" }, el("label", { htmlFor: "who", textContent: "Your name, for a screenshot" }), name, el("p", { className: "src-meta", textContent: "Your name stays on this screen. It isn’t saved or sent anywhere." })),
    boardCard(r.total),
    el("div", { className: "card" }, el("table", {}, el("caption", { textContent: "How you scored" }),
      el("thead", {}, el("tr", {}, ...["Skill", "Review it in", "Points"].map(t => el("th", { scope: "col", textContent: t })))),
      el("tbody", {}, ...r.rows.map(x => el("tr", {}, el("td", { textContent: x[0] }), el("td", { textContent: REFS[x[1]] }), el("td", { textContent: `${x[2]} / ${x[3]}` }))))), el("div", { className: "btns" }, next, again, home)),
    el("div", { className: "card" }, el("h2", { textContent: "Your closing argument" }), el("p", { className: "src-meta", textContent: "The Works Cited list includes every source you cited in court." }), el("p", { className: "built", textContent: para }), wc,
      el("p", { className: "src-meta", style: "margin-top:1rem" }, el("strong", { textContent: "Evidence check: " }), C.fiction))));
  $("title").scrollTop = 0; h.focus({ preventScroll: true });
}

/* ---------- start ---------- */
async function play() {
  $("title").replaceChildren(); $("game").dataset.mode = "play"; clearPanel(); drawMeter();
  if (S.step === 0) { setBg("court"); await scene(INTRO); S.step = 1; store.set(); }
  if (S.step === 1) { await investigate(); S.step = 2; store.set(); }
  while (S.step < 5) { await examine(S.step - 2); S.step++; S.hp = C.lives; drawMeter(); store.set(); }
  await closing(); S.step = 6;
  for (const [who, pose, text] of VERDICT) await say(who, pose, text, pose === "shock" ? "break" : "");
  results();
}
function cover() {
  $("game").dataset.mode = "title";
  const cards = CASES.map(c => {
    loadCase(c);
    const saved = store.get(), best = bestScore();
    const start = el("button", { type: "button", className: "btn green", textContent: saved ? "Start over" : `Start Case ${c.id}` });
    start.onclick = () => begin(c);
    const cont = saved && el("button", { type: "button", className: "btn", textContent: "Continue" });
    if (cont) cont.onclick = () => { loadCase(c); S = saved; play(); };
    return el("section", { className: "case" },
      el("p", { className: "case-meta", textContent: `Case ${c.id}. ${c.level}. ${c.minutes}.${best === "" ? "" : ` Your best: ${best} / 20.`}` }),
      el("h2", { textContent: c.title }), el("p", { textContent: c.blurb }), el("div", { className: "btns" }, cont, start));
  });
  const top = el("button", { type: "button", className: "btn", textContent: "Leaderboard" }); top.onclick = openBoard;
  $("title").replaceChildren(el("div", { className: "cover" },
    el("div", { className: "cover-text" },
      el("h1", { textContent: "The Credible Bulk: Burden of Proof" }),
      el("p", { className: "what", textContent: "Collect sources, question the villains, and cite the evidence that proves them wrong. Each case gets harder." }),
      ...cards, top,
      el("p", { className: "fine", textContent: "The sources in these cases are fictional. The rules come from Joining the Conversation: Moves for Academic Writing by David Vonk (CC BY 4.0)." })),
    el("div", { className: "cover-art" }, el("img", { className: "hero", src: "img/bulk-point.webp", alt: "The Credible Bulk, a green-skinned, bald, goateed bodybuilder in glasses, a purple blazer, and a CITE IT tank top, pointing at you." }))));
  $("title").scrollTop = 0;
}
function begin(c) { loadCase(c); S = fresh(); store.clear(); play(); }
function bestScore(total) {
  const old = keep(`bulk-best${C.id}`);
  if (total === undefined) return old;
  if (old === "" || total > Number(old)) keep(`bulk-best${C.id}`, String(total));
}

$("record-btn").onclick = () => { $("record-body").replaceChildren(sourceBrowser(null)); $("record").showModal(); };
$("record-close").onclick = () => $("record").close();
$("sound-btn").onclick = e => {
  soundOn = !soundOn; if (soundOn && !audio) audio = new AudioContext();
  e.target.textContent = `Sound: ${soundOn ? "on" : "off"}`; e.target.setAttribute("aria-pressed", soundOn); sfx.next();
};
Object.values(CAST).forEach(c => Object.values(c.poses).forEach(f => { new Image().src = `img/${f}.webp`; }));
cover();
