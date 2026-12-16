"use strict";
(() => {
  // Contract with scenes.js: window.Scenes = [
  //   { name, paint(ctx, w, h, flags), diffs: [{x, y, r} × 7] }
  // ] — paint() draws ONE picture into local rect (0,0,w,h); flags[i]===true
  // renders the altered variant of difference i (right picture), false = original.
  // Picture coords: x,y in [0,w)×[0,h); r ≈ clickable radius.

  const $ = id => document.getElementById(id);
  const board = $("board"), ctx = board.getContext("2d");
  const el = {
    name: $("levelName"), found: $("foundText"),
    dots: [...document.querySelectorAll("#dots i")],
    timer: $("timer"), mist: $("mistakes"), score: $("score"),
    hint: $("hintBtn"), mute: $("muteBtn"),
    overlay: $("overlay"), panel: $("panel"), toast: $("toast"),
    pills: [...document.querySelectorAll(".pill")],
  };
  const SHORT = ["Harbor", "Garden", "Bakery"];
  const LS_KEY = "twin-lanterns.v1";
  const W = 1280, H = 560, PAD = 14, GAP = 22;
  const PW = (W - PAD * 2 - GAP) / 2, PH = H - PAD * 2;
  const L0 = { x: PAD, y: PAD }, R0 = { x: PAD + PW + GAP, y: PAD };

  const S = {
    level: 0, marks: [], mistakes: 0, hints: 3, penalty: 0,
    start: 0, done: false, total: 0, shot: null,
    flash: null, pulse: null, muted: false,
  };
  let best = { levels: [{}, {}, {}] };
  try { best = JSON.parse(localStorage.getItem(LS_KEY)) || best; } catch {}

  const level = () => window.Scenes[S.level];
  const elapsed = () => (Date.now() - S.start) / 1000 + S.penalty;
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const stars = sc => (sc >= 1100 ? 3 : sc >= 850 ? 2 : 1);

  const toastMsg = (t, ms = 1300) => {
    el.toast.textContent = t; el.toast.hidden = false;
    clearTimeout(toastMsg.t);
    toastMsg.t = setTimeout(() => (el.toast.hidden = true), ms);
  };

  const hud = () => {
    const n = S.marks.filter(Boolean).length;
    el.name.textContent = level().name;
    el.found.textContent = `${n} of 7 found`;
    el.dots.forEach((d, i) => d.classList.toggle("on", !!S.marks[i]));
    el.mist.textContent = S.mistakes;
    el.score.textContent = S.total;
    el.hint.textContent = `Hint ×${S.hints}`;
    el.hint.disabled = S.hints <= 0 || S.done;
    el.timer.textContent = fmt(elapsed());
    el.pills.forEach((p, i) => {
      p.classList.toggle("active", i === S.level);
      const b = best.levels[i] || {};
      p.innerHTML = `${i + 1} · ${SHORT[i]} <span class="stars">${"★".repeat(b.stars || 0)}</span>`;
    });
  };

  const drawPic = (o, flags) => {
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.beginPath(); ctx.rect(0, 0, PW, PH); ctx.clip();
    level().paint(ctx, PW, PH, flags);
    ctx.restore();
  };

  const ring = (d, mark) => {
    for (const o of [L0, R0]) {
      ctx.save();
      ctx.translate(o.x + d.x, o.y + d.y);
      ctx.strokeStyle = "#ffb347"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, 0, d.r + 6, 0, 7); ctx.stroke();
      if (mark) {
        ctx.strokeStyle = "#8fe388"; ctx.lineWidth = 4; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-7, 0); ctx.lineTo(-2, 6); ctx.lineTo(8, -7);
        ctx.stroke();
      }
      ctx.restore();
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    drawPic(L0, S.marks.map(() => false));
    drawPic(R0, S.marks.map(() => true));
    for (const o of [L0, R0]) {
      ctx.strokeStyle = "#5c4266"; ctx.lineWidth = 2;
      ctx.strokeRect(o.x - 1, o.y - 1, PW + 2, PH + 2);
    }
    level().diffs.forEach((d, i) => { if (S.marks[i]) ring(d, true); });
    if (S.pulse) {
      const t = Date.now() - S.pulse.t0;
      if (t < 2200) {
        const d = level().diffs[S.pulse.i];
        for (const o of [L0, R0]) {
          ctx.save();
          ctx.globalAlpha = 0.9 * (1 - t / 2200);
          ctx.strokeStyle = "#ff7e5f"; ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(o.x + d.x, o.y + d.y, d.r + 10 + Math.sin(t / 140) * 7, 0, 7);
          ctx.stroke(); ctx.restore();
        }
      } else S.pulse = null;
    }
    if (S.flash) {
      const t = Date.now() - S.flash.t0;
      if (t < 550) {
        const { x, y } = S.flash;
        ctx.save();
        ctx.globalAlpha = 1 - t / 550;
        ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 5; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x - 12, y - 12); ctx.lineTo(x + 12, y + 12);
        ctx.moveTo(x + 12, y - 12); ctx.lineTo(x - 12, y + 12);
        ctx.stroke(); ctx.restore();
      } else S.flash = null;
    }
  };

  const tick = () => { if (!S.shot && !S.done) el.timer.textContent = fmt(elapsed()); };

  const complete = () => {
    S.done = true;
    const t = Math.floor(elapsed());
    const sc = Math.max(50, Math.round(760 + Math.max(0, 480 - t * 4) + S.hints * 45 - S.mistakes * 35));
    const st = stars(sc);
    S.total += sc;
    const b = best.levels[S.level] || {};
    if (!b.stars || st > b.stars || sc > (b.score || 0))
      best.levels[S.level] = { stars: Math.max(st, b.stars || 0), score: Math.max(sc, b.score || 0) };
    try { localStorage.setItem(LS_KEY, JSON.stringify(best)); } catch {}
    window.AudioSys && AudioSys.levelComplete();
    const starStr = "★".repeat(st) + "☆".repeat(3 - st);
    if (S.level < 2) {
      el.panel.innerHTML = `<h2>Level Complete!</h2><div class="stars">${starStr}</div>
        <p class="big">Score: ${sc}</p>
        <p class="sub">Time ${fmt(t)} · Misses ${S.mistakes}</p>
        <button type="button">Next Level →</button>`;
      el.panel.querySelector("button").onclick = () => startLevel(S.level + 1);
    } else {
      const all = best.levels.map(l => "★".repeat((l && l.stars) || 0)).join(" · ");
      el.panel.innerHTML = `<h2>All Lanterns Found!</h2><div class="stars">${starStr}</div>
        <p class="big">Total Score: ${S.total}</p>
        <p class="sub">${SHORT[0]} ${all.split(" · ")[0]} · ${SHORT[1]} ${all.split(" · ")[1]} · ${SHORT[2]} ${all.split(" · ")[2]}</p>
        <button type="button">Play Again</button>`;
      el.panel.querySelector("button").onclick = () => { S.total = 0; startLevel(0); };
    }
    el.overlay.hidden = false;
    hud();
  };

  const startLevel = i => {
    S.level = Math.max(0, Math.min(2, i));
    S.marks = Array(7).fill(false);
    S.mistakes = 0; S.hints = 3; S.penalty = 0;
    S.start = Date.now(); S.done = false;
    S.flash = null; S.pulse = null;
    el.overlay.hidden = true;
    hud();
  };

  const hit = (lx, ly) =>
    level().diffs.findIndex((d, i) => !S.marks[i] && (lx - d.x) ** 2 + (ly - d.y) ** 2 <= (d.r + 12) ** 2);

  const onPick = e => {
    if (S.shot || S.done) return;
    const r = board.getBoundingClientRect();
    const x = (e.clientX - r.left) * W / r.width;
    const y = (e.clientY - r.top) * H / r.height;
    const o = x < L0.x + PW + GAP / 2 ? L0 : R0;
    const i = hit(x - o.x, y - o.y);
    if (i >= 0) {
      S.marks[i] = true;
      window.AudioSys && AudioSys.found();
      if (S.marks.every(Boolean)) { hud(); setTimeout(complete, 350); }
      else hud();
    } else {
      S.mistakes++; S.penalty += 5;
      S.flash = { x, y, t0: Date.now() };
      board.classList.remove("shake"); void board.offsetWidth; board.classList.add("shake");
      window.AudioSys && AudioSys.wrong();
      toastMsg("Miss! +5s penalty");
      hud();
    }
  };

  const hint = () => {
    if (S.shot || S.done || S.hints <= 0) return;
    const un = level().diffs.map((d, i) => (S.marks[i] ? -1 : i)).filter(i => i >= 0);
    if (!un.length) return;
    S.pulse = { i: un[Math.floor(Math.random() * un.length)], t0: Date.now() };
    S.hints--;
    window.AudioSys && AudioSys.hint();
    hud();
  };

  const setMuted = m => {
    S.muted = m;
    window.AudioSys && AudioSys.setMuted(m);
    el.mute.textContent = `Sound: ${m ? "off" : "on"}`;
    el.mute.setAttribute("aria-pressed", m);
  };

  const bind = () => {
    board.addEventListener("pointerdown", e => { onPick(e); });
    el.hint.addEventListener("click", hint);
    el.mute.addEventListener("click", () => setMuted(!S.muted));
    el.pills.forEach((p, i) => p.addEventListener("click", () => !S.shot && startLevel(i)));
    document.addEventListener("keydown", e => {
      if (S.shot) return;
      const k = e.key.toLowerCase();
      if (k === "h") hint();
      else if (k === "r") startLevel(S.level);
      else if (k === "m") setMuted(!S.muted);
      else if (k >= "1" && k <= "3") startLevel(+k - 1);
    });
  };

  // ---- screenshot modes (deterministic, no input, no audio) ----
  const shot = new URLSearchParams(location.search).get("shot");
  if (shot === "play" || shot === "garden") {
    S.level = shot === "play" ? 0 : 1;
    const n = shot === "play" ? 3 : 4;
    S.marks = Array.from({ length: 7 }, (_, i) => i < n);
    S.mistakes = shot === "play" ? 2 : 3;
    S.hints = 2; S.total = shot === "play" ? 380 : 460;
    S.start = Date.now() - (shot === "play" ? 74000 : 98000);
    hud(); draw();
    return;
  }
  if (shot === "win") {
    S.level = 2; S.marks = Array(7).fill(true);
    S.mistakes = 1; S.hints = 2; S.total = 1120;
    S.start = Date.now() - 123000; S.done = true;
    hud(); draw();
    el.panel.innerHTML = `<h2>Level Complete!</h2><div class="stars">★★★</div>
      <p class="big">Score: ${1120}</p>
      <p class="sub">Time 2:03 · Misses 1 · Hints left 2</p>
      <button type="button">Next Level →</button>`;
    el.overlay.hidden = false;
    return;
  }

  // ---- normal play ----
  if (!window.Scenes || window.Scenes.length !== 3) {
    el.panel.innerHTML = `<h2>Scenes missing</h2><p class="sub">game/src/scenes.js must define window.Scenes (3 scenes, 7 diffs each).</p>`;
    el.overlay.hidden = false;
    return;
  }
  bind();
  startLevel(0);
  setInterval(tick, 250);
  const loop = () => { draw(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
