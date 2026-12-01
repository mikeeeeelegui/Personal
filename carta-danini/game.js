/* =========================================================
   El juego — 5 niveles para desbloquear la carta
   ========================================================= */
(() => {
  const C = window.CONFIG || {};
  const G = C.juego || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pick = (a) => a[(Math.random() * a.length) | 0];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const norm = (s) => (s || "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

  const game = $("#game");
  const stage = $("#stage");
  const hud = $("#hud");
  const TOTAL = 5;

  /* ---------- Progreso guardado ---------- */
  const KEY = "carta-dani-progreso";
  const store = {
    get() { try { return parseInt(localStorage.getItem(KEY), 10) || 0; } catch (e) { return 0; } },
    set(v) { try { localStorage.setItem(KEY, String(v)); } catch (e) {} },
  };

  /* ---------- Sonidos (sintetizados, sin archivos) ---------- */
  let AC = null;
  let soundOn = true;
  try { soundOn = localStorage.getItem("carta-dani-sonido") !== "off"; } catch (e) {}
  function ac() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (AC.state === "suspended") AC.resume();
    return AC;
  }
  function tone(f, delay = 0, dur = .2, type = "sine", vol = .1, slide = 0) {
    if (!soundOn) return;
    const a = ac(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    const t = a.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + dur + .05);
  }
  const sfx = {
    tap() { tone(880, 0, .07, "triangle", .045); },
    key() { tone(520 + Math.random() * 200, 0, .05, "triangle", .035); },
    good() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .085, .32, "triangle", .08)); },
    bad() { tone(240, 0, .16, "square", .035, .8); tone(180, .13, .28, "square", .035, .8); },
    whoosh() { tone(180, 0, .7, "sine", .06, 4); tone(90, 0, .7, "triangle", .04, 3); },
    win() { [523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => { tone(f, i * .07, .7, "sine", .07); tone(f / 2, i * .07, .5, "triangle", .03); }); },
    unlock() { tone(1200, 0, .08, "square", .05); tone(1600, .08, .1, "square", .05); [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, .25 + i * .12, 1.4, "sine", .06)); },
    boing() { tone(300, 0, .25, "sine", .08, 2.2); },
  };
  const soundBtn = $("#soundBtn");
  const paintSound = () => soundBtn.classList.toggle("off", !soundOn);
  paintSound();
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn; paintSound();
    try { localStorage.setItem("carta-dani-sonido", soundOn ? "on" : "off"); } catch (e) {}
    if (soundOn) sfx.tap();
  });

  /* ---------- Confeti / partículas ---------- */
  const fx = $("#fx"), fctx = fx.getContext("2d");
  let FW, FH, FD; const parts = []; let running = false;
  const PAL = ["#ff8fab", "#ff3d77", "#ffdbe5", "#e0103a", "#ff6f96", "#c8103f", "#ffffff"];
  function fxResize() { FD = Math.min(devicePixelRatio || 1, 2); FW = fx.width = innerWidth * FD; FH = fx.height = innerHeight * FD; }
  fxResize(); addEventListener("resize", fxResize);

  function confetti({ x = innerWidth / 2, y = innerHeight / 2, n = 90, power = 1, emoji = null } = {}) {
    if (reduceMotion) n = Math.min(n, 20);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (3 + Math.random() * 10) * power;
      parts.push({
        x: x * FD, y: y * FD, vx: Math.cos(a) * v * FD, vy: (Math.sin(a) * v - 7 * power) * FD,
        g: .26 * FD, drag: .985, rot: Math.random() * 6, vr: (Math.random() - .5) * .35,
        s: (emoji ? 18 + Math.random() * 14 : 6 + Math.random() * 8) * FD,
        c: PAL[i % PAL.length], shape: emoji ? "e" : ["h", "r", "c", "h"][i % 4], e: emoji,
        life: 0, max: 120 + Math.random() * 70,
      });
    }
    run();
  }
  function rain(emoji, n = 36) {
    if (reduceMotion) n = 10;
    for (let i = 0; i < n; i++) {
      parts.push({
        x: Math.random() * FW, y: (-40 - Math.random() * innerHeight * .9) * FD,
        vx: (Math.random() - .5) * FD, vy: (2 + Math.random() * 3) * FD, g: .06 * FD, drag: 1,
        rot: Math.random() * 6, vr: (Math.random() - .5) * .06,
        s: (22 + Math.random() * 18) * FD, shape: "e", e: Array.isArray(emoji) ? pick(emoji) : emoji,
        life: 0, max: 600,
      });
    }
    run();
  }
  function run() { if (!running) { running = true; requestAnimationFrame(step); } }
  function step() {
    fctx.clearRect(0, 0, FW, FH);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life++; p.vy += p.g; p.vx *= p.drag; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      if (p.life > p.max || p.y > FH + 80 * FD) { parts.splice(i, 1); continue; }
      const fade = p.max - p.life < 30 ? (p.max - p.life) / 30 : 1;
      fctx.save(); fctx.globalAlpha = fade; fctx.translate(p.x, p.y); fctx.rotate(p.rot);
      if (p.shape === "e") {
        fctx.font = `${p.s}px serif`; fctx.textAlign = "center"; fctx.textBaseline = "middle";
        fctx.fillText(p.e, 0, 0);
      } else {
        fctx.fillStyle = p.c;
        if (p.shape === "r") fctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        else if (p.shape === "c") { fctx.beginPath(); fctx.arc(0, 0, p.s / 3, 0, 7); fctx.fill(); }
        else {
          const k = p.s / 14; fctx.scale(k, k); fctx.beginPath();
          fctx.moveTo(0, 5); fctx.bezierCurveTo(-9, -2, -7, -10, 0, -5); fctx.bezierCurveTo(7, -10, 9, -2, 0, 5); fctx.fill();
        }
      }
      fctx.restore();
    }
    if (parts.length) requestAnimationFrame(step);
    else { running = false; fctx.clearRect(0, 0, FW, FH); }
  }
  const centerOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

  /* ---------- Fondo: estrellas + elementos flotantes ---------- */
  const gStars = $("#gStars");
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("span"), z = Math.random() * 2 + 1;
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${z}px;height:${z}px;--d:${3 + Math.random() * 5}s;--delay:${Math.random() * 5}s;--o:${.3 + Math.random() * .6}`;
    gStars.appendChild(s);
  }
  const floaters = $("#floaters");
  function setFloaters(items, n = 16) {
    floaters.innerHTML = "";
    if (reduceMotion) n = 5;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.textContent = pick(items);
      s.style.cssText = `--x:${Math.random() * 100}%;--s:${18 + Math.random() * 26}px;--dur:${12 + Math.random() * 14}s;--del:${-Math.random() * 20}s;--sway:${(Math.random() - .5) * 120}px;--rot:${(Math.random() - .5) * 70}deg;--o:${.35 + Math.random() * .45}`;
      floaters.appendChild(s);
    }
  }

  /* ---------- HUD de corazones ---------- */
  const HEART = "M12 21 C 5 15.5, 1 12, 1 7.5 C 1 4.4, 3.4 2, 6.4 2 C 8.6 2, 10.6 3.3, 12 5.3 C 13.4 3.3, 15.4 2, 17.6 2 C 20.6 2, 23 4.4, 23 7.5 C 23 12, 19 15.5, 12 21 Z";
  const hudHearts = $("#hudHearts");
  hudHearts.innerHTML = Array.from({ length: TOTAL }, () => `<svg viewBox="0 0 24 23"><path d="${HEART}"/></svg>`).join("");
  function updateHud(done, current, popIdx) {
    $$("svg", hudHearts).forEach((s, i) => {
      s.classList.toggle("full", i < done);
      s.classList.toggle("current", i === current - 1 && i >= done);
      if (i === popIdx) { s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop"); }
    });
  }

  /* ---------- Cambio de pantalla ---------- */
  let current = null;
  async function render(html, delay = 60) {
    if (current) {
      current.classList.add("leave");
      await wait(420);
      current.remove();
    }
    $$(".btn.no.run").forEach((b) => b.remove());
    stage.insertAdjacentHTML("beforeend", html);
    const el = current = stage.lastElementChild;
    game.scrollTop = 0;
    setTimeout(() => requestAnimationFrame(() => el.classList.add("show")), delay);
    return el;
  }

  /* ---------- Transición "NIVEL N" ---------- */
  const lvlT = $("#lvlT");
  function levelIntro(n, title) {
    return new Promise((res) => {
      $(".lt-num", lvlT).textContent = n;
      $(".lt-title", lvlT).textContent = title;
      $(".lt-dots", lvlT).innerHTML = Array.from({ length: TOTAL }, (_, i) =>
        `<i class="${i < n - 1 ? "done" : i === n - 1 ? "now" : ""}"></i>`).join("");
      lvlT.classList.remove("play"); void lvlT.offsetWidth; lvlT.classList.add("play");
      sfx.whoosh();
      setTimeout(res, 760);
    });
  }

  /* ---------- Mensajes, fallos y pistas ---------- */
  const WRONG = [
    "Respuesta incorrecta 🙈 inténtalo otra vez",
    "Casi… pero no 😅 ¡otra vez!",
    "Nop 🙃 vuelve a intentarlo",
    "Incorrecto 💔 pero yo sé que tú puedes",
    "Mmm, no es eso… piénsalo bien 🤔",
  ];
  function showMsg(el, text, type) {
    el.className = "msg"; void el.offsetWidth;
    el.classList.add(type); el.textContent = text;
  }
  function levelCtx(card, hint) {
    let fails = 0;
    const msg = $(".msg", card), hw = $(".hint-wrap", card);
    return {
      fail(text) {
        fails++;
        showMsg(msg, text || pick(WRONG), "bad");
        sfx.bad();
        card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
        if (navigator.vibrate) navigator.vibrate([40, 40, 40]);
        if (fails === 2 && hint && !hw.children.length) {
          const b = document.createElement("button");
          b.className = "hint-btn"; b.type = "button"; b.textContent = "💡 " + (hint.label || "¿Quieres una pista?");
          b.onclick = () => {
            sfx.tap();
            if (hint.action) { hint.action(b); return; }
            const p = document.createElement("p"); p.className = "hint-text"; p.textContent = hint.text;
            hw.replaceChildren(p);
          };
          hw.appendChild(b);
        }
      },
      say(text, type = "good") { showMsg(msg, text, type); },
    };
  }

  const shell = (n, title, sub, body) => `
    <section class="screen level lv${n}">
      <div class="gcard">
        <div class="card-body">
          <div class="badge">Nivel ${n} <span>/ ${TOTAL}</span></div>
          <h2 class="lv-title">${title}</h2>
          <p class="lv-sub">${sub}</p>
          ${body}
          <p class="msg" aria-live="polite"></p>
          <div class="hint-wrap"></div>
        </div>
      </div>
    </section>`;

  /* ---------- Pantalla de éxito ---------- */
  async function levelDone(n, card, { title, sub, customHtml, button = "Siguiente nivel  →", onNext } = {}) {
    store.set(Math.max(store.get(), n));
    updateHud(n, n + 1, n - 1);
    sfx.good();
    confetti({ ...centerOf(card), n: 110 });
    if (navigator.vibrate) navigator.vibrate(80);
    const body = $(".card-body", card);
    await wait(900);
    body.classList.add("swap");
    await wait(350);
    body.innerHTML = customHtml || `
      <div class="success">
        <div class="ok-badge">
          <svg viewBox="0 0 120 120">
            <circle class="ring-c" cx="60" cy="60" r="48"/>
            <circle class="ring-p" cx="60" cy="60" r="48"/>
            <g transform="translate(36 37) scale(2)"><path class="heart-p" d="${HEART}"/></g>
          </svg>
        </div>
        <h3 class="succ-title">¡Nivel ${n} superado!</h3>
        <p class="succ-sub"></p>
        <button class="btn primary next" type="button"></button>
      </div>`;
    if (!customHtml) {
      $(".succ-sub", body).textContent = sub || "";
      $(".next", body).textContent = button;
    }
    body.classList.remove("swap");
    const next = $(".next", body);
    next.addEventListener("click", () => { sfx.tap(); (onNext || (() => goLevel(n + 1)))(); }, { once: true });
    return body;
  }

  /* =========================================================
     INICIO
     ========================================================= */
  const LOCKED_ENV = `
    <svg class="locked-env" viewBox="0 0 220 160" aria-hidden="true">
      <defs>
        <linearGradient id="envG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dfd8"/><stop offset="1" stop-color="#d9a39a"/></linearGradient>
        <linearGradient id="goldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe1ea"/><stop offset="1" stop-color="#e0245e"/></linearGradient>
      </defs>
      <rect x="10" y="22" width="200" height="128" rx="10" fill="url(#envG)"/>
      <path d="M10 150 L88 86 M210 150 L132 86" stroke="rgba(110,20,48,.16)" stroke-width="2"/>
      <path d="M12 26 L110 98 L208 26" fill="#e7bdb4" stroke="rgba(110,20,48,.18)" stroke-width="2" stroke-linejoin="round"/>
      <g transform="translate(110 96)"><g class="lock-g">
        <path d="M-15 -4 V-17 a15 15 0 0 1 30 0 V-4" fill="none" stroke="url(#goldG)" stroke-width="7" stroke-linecap="round"/>
        <rect x="-24" y="-7" width="48" height="38" rx="8" fill="url(#goldG)"/>
        <circle cy="8" r="5" fill="#8a0a2a"/><rect x="-2.2" y="9" width="4.4" height="12" rx="2" fill="#8a0a2a"/>
      </g></g>
    </svg>`;

  async function showStart() {
    hud.classList.remove("on");
    setFloaters(["♥", "♡", "💌", "✨", "💗"], 18);
    const done = store.get();
    let btns;
    if (done >= TOTAL) {
      btns = `<button class="btn primary" id="goLetter" type="button">Abrir la carta otra vez 💌</button>
              <button class="link-btn" id="restart" type="button">jugar de nuevo desde el nivel 1</button>`;
    } else if (done > 0) {
      btns = `<button class="btn primary" id="play" type="button">Continuar en el nivel ${done + 1}  ▶</button>
              <button class="link-btn" id="restart" type="button">empezar de nuevo</button>`;
    } else {
      btns = `<button class="btn primary" id="play" type="button">Empezar a jugar  ▶</button>`;
    }
    const scr = await render(`
      <section class="screen start">
        <p class="kicker">hola, mi amor</p>
        <h1 class="g-title">Un juego<br>para ti</h1>
        ${LOCKED_ENV}
        <p class="g-sub">Escribí algo solo para ti, pero está bajo llave. Supera los <b>5 niveles</b> para desbloquearlo.</p>
        <div class="start-btns">${btns}</div>
        <div class="key-zone">
          <button class="link-btn" id="keyToggle" type="button">🔑 ¿Tienes la llave secreta?</button>
          <div class="key-form" id="keyForm"><div>
            <form class="answer" id="keyF" autocomplete="off">
              <input type="password" id="keyIn" placeholder="escribe la contraseña" aria-label="Contraseña" autocomplete="off" autocapitalize="off" spellcheck="false">
              <button class="btn ghost" type="submit">Abrir 🔓</button>
            </form>
            <p class="msg" id="keyMsg" aria-live="polite"></p>
          </div></div>
        </div>
      </section>`);

    const startPlay = () => { sfx.tap(); ac(); window.playLoveMusic && window.playLoveMusic(); goLevel(store.get() + 1); };
    $("#play", scr)?.addEventListener("click", startPlay);
    $("#goLetter", scr)?.addEventListener("click", () => { sfx.tap(); unlock(true); });
    $("#restart", scr)?.addEventListener("click", () => { sfx.tap(); store.set(0); showStart(); });

    const kf = $("#keyForm", scr), kin = $("#keyIn", scr), kmsg = $("#keyMsg", scr);
    $("#keyToggle", scr).addEventListener("click", () => {
      sfx.tap(); kf.classList.toggle("open");
      if (kf.classList.contains("open")) setTimeout(() => kin.focus(), 300);
    });
    $("#keyF", scr).addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = norm(kin.value).replace(/ /g, "") === norm(G.contrasena || "Daniniteamo").replace(/ /g, "");
      if (ok) {
        kin.blur();
        showMsg(kmsg, "Esa es la llave 💖", "good");
        ac(); store.set(TOTAL);
        unlock(true);
      } else {
        showMsg(kmsg, pick(["Esa no es la llave 🙈", "Nop, esa no abre 🔒", "Contraseña incorrecta 💔"]), "bad");
        sfx.bad();
        kin.classList.remove("shake"); void kin.offsetWidth;
        kin.animate([{ transform: "translateX(0)" }, { transform: "translateX(-10px)" }, { transform: "translateX(10px)" }, { transform: "translateX(-6px)" }, { transform: "translateX(0)" }], { duration: 420 });
        kin.select();
      }
    });
  }

  /* =========================================================
     NIVELES
     ========================================================= */
  const LEVELS = {
    1: { title: "¿Quién eres?", float: ["D", "V", "M", "♥", "✨", "♡"] },
    2: { title: "El día que todo empezó", float: ["📅", "💌", "⏳", "💬", "♥"] },
    3: { title: "Algo delicioso", float: ["🍣", "🍙", "🥢", "🍱", "🍤", "🥟"] },
    4: { title: "Nuestro primer lugar", float: ["📍", "🗺️", "☕", "🌙", "♥"] },
    5: { title: "La pregunta final", float: ["💘", "💖", "💗", "💞", "💕"] },
  };

  async function goLevel(n) {
    if (n > TOTAL) return unlock(false);
    await levelIntro(n, LEVELS[n].title);
    hud.classList.add("on");
    updateHud(n - 1, n);
    setFloaters(LEVELS[n].float, 18);
    await ({ 1: lv1, 2: lv2, 3: lv3, 4: lv4, 5: lv5 })[n]();
  }

  /* ---------- NIVEL 1 · El nombre ---------- */
  async function lv1() {
    const full = G.nombreCompleto || "Daniela Velandia Medina";
    const mask = G.mascaraNombre || "D__ie__ V_l__d_a _e_in_";
    const fw = full.split(/\s+/), mw = mask.split(/\s+/);
    let idx = 0, grid = '<div class="name-grid">';
    fw.forEach((w, wi) => {
      grid += '<div class="word">';
      [...w].forEach((ch, ci) => {
        const m = (mw[wi] || "")[ci];
        if (m && m !== "_") grid += `<span class="tile fixed" style="--i:${idx}">${ch}</span>`;
        else grid += `<input class="tile slot" style="--i:${idx}" maxlength="2" data-ans="${ch}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" inputmode="text" aria-label="letra ${idx + 1}">`;
        idx++;
      });
      grid += "</div>";
    });
    grid += "</div>";

    const scr = await render(shell(1, "¿Quién eres?", "Completa tu nombre, letra por letra ✍️", grid), 1300);
    const card = $(".gcard", scr);
    const slots = $$(".slot", scr);
    $$(".tile", scr).forEach((t) => t.addEventListener("animationend", (e) => { if (e.animationName === "tileIn") t.classList.add("in"); }));
    let locked = false;

    const ctx = levelCtx(card, {
      label: "Revelar una letra",
      action: (btn) => {
        const empty = slots.filter((s) => !s.classList.contains("ok"));
        if (!empty.length) return;
        const s = pick(empty);
        s.value = s.dataset.ans.toUpperCase(); s.classList.add("ok"); s.readOnly = true;
        sfx.boing();
        if (empty.length === 1) { btn.remove(); check(); }
        else focusNext(-1);
      },
    });

    function focusNext(from) {
      const nxt = slots.find((s, i) => i > from && !s.classList.contains("ok") && !s.value)
        || slots.find((s) => !s.classList.contains("ok") && !s.value);
      if (nxt) nxt.focus();
      return nxt;
    }

    function check() {
      if (locked) return;
      const wrong = [];
      slots.forEach((s) => {
        if (s.classList.contains("ok")) return;
        if (norm(s.value) === norm(s.dataset.ans)) { s.classList.add("ok"); s.readOnly = true; }
        else wrong.push(s);
      });
      if (!wrong.length) {
        locked = true;
        slots.forEach((s, i) => s.style.setProperty("--okd", i * 40 + "ms"));
        document.activeElement?.blur();
        ctx.say("¡Daniela Velandia Medina! 💖");
        levelDone(1, card, { sub: "Obvio te sabes tu nombre… pero no sabes lo bonito que suena cuando yo lo digo 😌" });
        return;
      }
      ctx.fail(pick(["Respuesta incorrecta 🙈 ¿no te sabes tu propio nombre? 😂", "Hay letras que no van ahí 😅 inténtalo otra vez", "Casi… revisa las rojitas 💔"]));
      wrong.forEach((s) => s.classList.add("bad"));
      setTimeout(() => {
        wrong.forEach((s) => { s.classList.remove("bad"); s.value = ""; });
        wrong[0].focus();
      }, 650);
    }

    slots.forEach((s, i) => {
      s.addEventListener("input", () => {
        const v = (s.value || "").replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/g, "");
        s.value = v ? v.slice(-1).toUpperCase() : "";
        if (s.value) {
          sfx.key();
          if (slots.every((x) => x.value)) setTimeout(check, 250);
          else focusNext(i);
        }
      });
      s.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !s.value) {
          e.preventDefault();
          for (let j = i - 1; j >= 0; j--) if (!slots[j].classList.contains("ok")) { slots[j].value = ""; slots[j].focus(); break; }
        } else if (e.key === "ArrowLeft" && i > 0) slots[i - 1].focus();
        else if (e.key === "ArrowRight" && i < slots.length - 1) slots[i + 1].focus();
        else if (e.key === "Enter" && slots.every((x) => x.value)) check();
      });
      s.addEventListener("focus", () => setTimeout(() => s.select(), 0));
    });
    setTimeout(() => { if (!slots.includes(document.activeElement)) slots[0]?.focus({ preventScroll: true }); }, 1400);
  }

  /* ---------- NIVEL 2 · El día ---------- */
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function parseStart() {
    const iso = G.inicioHablar || "2026-02-18T11:45:00-05:00";
    const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
    return { date: new Date(iso), y: +m[1], mo: +m[2] - 1, d: +m[3], h: +(m[4] || 0), mi: +(m[5] || 0) };
  }
  async function lv2() {
    const S = parseStart();
    const now = new Date();
    let vy = now.getFullYear(), vm = now.getMonth();

    const scr = await render(shell(2, "El día que todo empezó", "¿Qué día empezamos a hablar? Búscalo en el calendario 📅", `
      <div class="cal">
        <div class="cal-year">
          <button class="cal-arrow" data-y="-1" type="button" aria-label="Año anterior">‹</button>
          <b id="calY"></b>
          <button class="cal-arrow" data-y="1" type="button" aria-label="Año siguiente">›</button>
        </div>
        <div class="cal-months" id="calM"></div>
        <div class="cal-grid" id="calD"></div>
      </div>`), 1300);
    const card = $(".gcard", scr);
    const ctx = levelCtx(card, { text: `Pista: fue en ${MESES[S.mo]}, hace no tanto… 💌` });
    let done = false;

    const calY = $("#calY", scr), calM = $("#calM", scr), calD = $("#calD", scr);
    function draw() {
      calY.textContent = vy;
      calM.innerHTML = MESES.map((m, i) => `<button type="button" class="${i === vm ? "on" : ""}" data-m="${i}">${m.slice(0, 3)}</button>`).join("");
      const first = (new Date(vy, vm, 1).getDay() + 6) % 7;
      const days = new Date(vy, vm + 1, 0).getDate();
      let h = ["L", "M", "M", "J", "V", "S", "D"].map((d) => `<span class="wd">${d}</span>`).join("");
      for (let i = 0; i < first; i++) h += "<span></span>";
      for (let d = 1; d <= days; d++) h += `<button type="button" class="day" data-d="${d}" style="--i:${d}">${d}</button>`;
      calD.innerHTML = h;
    }
    draw();
    $$(".cal-arrow", scr).forEach((b) => b.addEventListener("click", () => { if (done) return; sfx.tap(); vy += +b.dataset.y; draw(); }));
    calM.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || done) return; sfx.tap(); vm = +b.dataset.m; draw(); });
    calD.addEventListener("click", (e) => {
      const b = e.target.closest(".day"); if (!b || done) return;
      const d = +b.dataset.d;
      if (vy === S.y && vm === S.mo && d === S.d) {
        done = true;
        b.classList.add("ok"); b.textContent = "♥";
        ctx.say(`¡Sí! El ${S.d} de ${MESES[S.mo]} 💖`);
        showMemory(card, S);
      } else {
        b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad");
        ctx.fail(pick(["Ese día no fue 🙈 inténtalo otra vez", "Nop, ese no fue 😅", "Respuesta incorrecta 💔 ¿no te acuerdas? 🥺", "Frío, frío… 🧊"]));
      }
    });
  }

  function diffParts(start, now) {
    let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    const add = (k) => { const d = new Date(start); d.setMonth(d.getMonth() + k); return d; };
    let anchor = add(months);
    if (anchor > now) { months--; anchor = add(months); }
    let rest = Math.max(0, now - anchor);
    const days = Math.floor(rest / 864e5); rest -= days * 864e5;
    const hours = Math.floor(rest / 36e5); rest -= hours * 36e5;
    const mins = Math.floor(rest / 6e4); rest -= mins * 6e4;
    const secs = Math.floor(rest / 1e3);
    return { months: Math.max(0, months), days, hours, mins, secs };
  }

  async function showMemory(card, S) {
    const hh = S.h % 12 || 12, ampm = S.h < 12 ? "a.m." : "p.m.";
    const time = `${hh}:${String(S.mi).padStart(2, "0")} ${ampm}`;
    const body = await levelDone(2, card, {
      customHtml: `
        <div class="memory">
          <p class="mem-kicker">nivel 2 superado · nuestro comienzo</p>
          <p class="mem-date">${S.d} de ${MESES[S.mo]} de ${S.y}</p>
          <span class="mem-time">🕚 ${time}</span>
          <p class="mem-text">Ese día, a esa hora exacta, llegó nuestro primer mensaje. Y desde ese momento llevamos…</p>
          <div class="tick-grid">
            <div class="tick" style="--i:0"><b data-k="months">0</b><small>meses</small></div>
            <div class="tick" style="--i:1"><b data-k="days">0</b><small>días</small></div>
            <div class="tick" style="--i:2"><b data-k="hours">0</b><small>horas</small></div>
            <div class="tick" style="--i:3"><b data-k="mins">0</b><small>min</small></div>
            <div class="tick sec" style="--i:4"><b data-k="secs">0</b><small>seg</small></div>
          </div>
          <p class="mem-total" id="memTotal"></p>
          <button class="btn primary next" type="button">Siguiente nivel  →</button>
        </div>`,
    });
    const els = Object.fromEntries($$("[data-k]", body).map((b) => [b.dataset.k, b]));
    const total = $("#memTotal", body);
    const t0 = performance.now(), DUR = reduceMotion ? 1 : 1800;
    let iv = null;
    function paint(frac) {
      const p = diffParts(S.date, new Date());
      const e = 1 - Math.pow(1 - frac, 3);
      for (const k in els) els[k].textContent = Math.floor(p[k] * e);
      const totalMin = Math.floor((Date.now() - S.date) / 6e4);
      const totalDays = Math.floor((Date.now() - S.date) / 864e5);
      total.innerHTML = `Son <b>${totalDays.toLocaleString("es-CO")}</b> días, o <b>${Math.floor(totalMin * e).toLocaleString("es-CO")}</b> minutos de nosotros 💞`;
    }
    const anim = (t) => {
      const f = Math.min(1, (t - t0) / DUR); paint(f);
      if (f < 1) requestAnimationFrame(anim); else iv = setInterval(() => { if (!document.body.contains(body)) return clearInterval(iv); paint(1); }, 1000);
    };
    requestAnimationFrame(anim);
  }

  /* ---------- NIVEL 3 · Comida favorita ---------- */
  const FOODS = {
    pizza: "🍕", hamburguesa: "🍔", hamburguesas: "🍔", tacos: "🌮", taco: "🌮", pasta: "🍝", spaghetti: "🍝", espagueti: "🍝",
    helado: "🍦", pollo: "🍗", arepa: "🫓", arepas: "🫓", ramen: "🍜", sopa: "🍲", ensalada: "🥗", papas: "🍟", "papas fritas": "🍟",
    chocolate: "🍫", empanada: "🥟", empanadas: "🥟", carne: "🥩", burrito: "🌯", donas: "🍩", torta: "🍰", pastel: "🍰", ajiaco: "🍲", bandeja: "🍛",
    "bandeja paisa": "🍛", lasagna: "🍝", lasana: "🍝", hotdog: "🌭", perro: "🌭", "perro caliente": "🌭", salchipapa: "🍟", fresas: "🍓",
  };
  async function lv3() {
    const ring = ["🍕", "🍔", "🌮", "🍝", "🍩", "🍜", "🥗", "🍦"]
      .map((e, i, a) => `<div class="f" style="--a:${(360 / a.length) * i}deg"><span>${e}</span></div>`).join("");
    const scr = await render(shell(3, "Algo delicioso", "¿Cuál es tu comida favorita? 😋", `
      <div class="orbit" id="orbit"><div class="ring">${ring}</div><div class="plate" id="plate">🍽️</div></div>
      <form class="answer" autocomplete="off">
        <input type="text" placeholder="escribe tu comida favorita…" aria-label="Tu comida favorita" autocapitalize="off" spellcheck="false">
        <button class="btn primary" type="submit">Probar 🍴</button>
      </form>`), 1300);
    const card = $(".gcard", scr), orbit = $("#orbit", scr), plate = $("#plate", scr);
    const form = $("form", scr), input = $("input", scr);
    const ctx = levelCtx(card, { text: "Pista: viene en rollitos y se come con palillos 🥢" });
    const answers = (G.comidaFavorita || ["sushi"]).map(norm);
    let done = false;

    input.addEventListener("input", () => { orbit.classList.toggle("peek", !!input.value); });
    form.addEventListener("submit", (e) => {
      e.preventDefault(); if (done) return;
      const v = norm(input.value);
      if (!v) return;
      if (answers.includes(v) || answers.some((a) => a.length > 3 && v.split(" ").includes(a))) {
        done = true; input.blur();
        orbit.classList.add("won"); plate.textContent = "🍣";
        ctx.say("¡SUSHI! 🍣 Obvio, mi amor");
        rain(["🍣", "🍣", "🍙", "🥢", "💖"], 42);
        setTimeout(() => levelDone(3, card, { sub: "¡Sushi, obvio! Y por pasar este nivel… te debo una cita de sushi 🍣😉" }), 600);
      } else {
        const emoji = FOODS[v];
        plate.textContent = emoji || "🤨";
        orbit.classList.remove("nope"); void orbit.offsetWidth; orbit.classList.add("nope");
        setTimeout(() => { if (!done) plate.textContent = "🍽️"; }, 1500);
        ctx.fail(emoji
          ? `Mmm, ${input.value.trim()} ${emoji} es rico… pero no es tu favorita 😏`
          : pick(["Respuesta incorrecta 🙈 ¡otra vez!", "Eso no es lo que más te gusta 😅", "Nop 🙃 piensa en lo que siempre se te antoja"]));
        input.select();
      }
    });
    setTimeout(() => { if (document.activeElement === document.body) input.focus({ preventScroll: true }); }, 1500);
  }

  /* ---------- NIVEL 4 · Primera cita ---------- */
  async function lv4() {
    const scr = await render(shell(4, "Nuestro primer lugar", "¿Dónde fue nuestra primera cita? 📍", `
      <div class="map" id="map">
        <svg viewBox="0 0 320 180" aria-hidden="true">
          <g class="streets">
            <path d="M0 40 H320"/><path d="M0 120 H320"/><path d="M60 0 V180"/><path d="M180 0 V180"/>
            <path d="M260 0 V180"/><path d="M0 170 L120 0" opacity=".6"/><path d="M200 180 L320 70" opacity=".6"/>
          </g>
          <path class="route" d="M40 150 C 80 150, 70 90, 120 90 S 190 120, 210 70 S 250 40, 262 52"/>
          <circle class="start-dot" cx="40" cy="150" r="6"/>
          <circle class="pulse" cx="262" cy="56" r="10"/>
          <circle class="pulse b" cx="262" cy="56" r="10"/>
          <g class="pin">
            <path d="M262 58 C 250 42, 246 34, 246 26 a16 16 0 0 1 32 0 C 278 34, 274 42, 262 58 Z" fill="#ff6b88" stroke="#ffd0d8" stroke-width="2"/>
            <circle cx="262" cy="26" r="6" fill="#fff"/>
          </g>
          <g transform="translate(246 20) scale(1.35)"><path class="pin-heart" d="${HEART}" fill="#ff6b88"/></g>
        </svg>
      </div>
      <form class="answer" autocomplete="off">
        <input type="text" placeholder="escribe el lugar…" aria-label="Lugar de la primera cita" autocapitalize="off" spellcheck="false">
        <button class="btn primary" type="submit">Ir 📍</button>
      </form>`), 1300);
    const card = $(".gcard", scr), map = $("#map", scr), form = $("form", scr), input = $("input", scr);
    const ctx = levelCtx(card, { text: G.pistaPrimeraCita || "Piensa en la primera vez que nos vimos…" });
    const answers = (G.primeraCita || []).map(norm).filter(Boolean);
    let done = false;
    form.addEventListener("submit", (e) => {
      e.preventDefault(); if (done) return;
      const v = norm(input.value);
      if (!v) return;
      const ok = answers.length === 0 || answers.some((a) => v === a || (a.length >= 4 && v.includes(a)) || (v.length >= 5 && a.includes(v)));
      if (ok) {
        done = true; input.blur();
        map.classList.add("won");
        ctx.say("¡Ahí fue! 📍💖");
        confetti({ ...centerOf(map), n: 50 });
        setTimeout(() => levelDone(4, card, { sub: "Ese lugar ahora es uno de mis favoritos en el mundo, porque ahí empezó todo 📍" }), 500);
      } else {
        ctx.fail(pick(["Respuesta incorrecta 🙈 ahí no fue", "Mmm, no fue ahí 😅 ¡otra vez!", "Nop 🗺️ piensa bien…"]));
        input.select();
      }
    });
    setTimeout(() => { if (document.activeElement === document.body) input.focus({ preventScroll: true }); }, 1500);
  }

  /* ---------- NIVEL 5 · ¿Me amas? ---------- */
  async function lv5() {
    const scr = await render(shell(5, "La pregunta final", "Piénsalo muy bien antes de responder…", `
      <div class="q5-heart">💘</div>
      <p class="q5-q">¿Me amas?</p>
      <div class="yn">
        <button class="btn primary yes" type="button">Sí 💖</button>
        <button class="btn no" type="button">No</button>
      </div>`), 1300);
    const card = $(".gcard", scr), yes = $(".yes", scr), no = $(".no", scr);
    const ctx = levelCtx(card, null);
    const NO_TXT = ["No", "¿Segura? 🤨", "Piénsalo bien", "¿De verdad?", "Último chance 🥺", "Te vas a arrepentir", "No hay escapatoria 😈", "Ya, dale al Sí 💖", "Nop, no te dejo", "Jajaja intenta 😂"];
    const TAUNT = ["", "Ese botón no funciona 😌", "Se te escapó jajaja", "El único botón que sirve es el otro 👀", "¿Ves? Hasta el botón sabe la respuesta", "Ya ríndete y dale al Sí 💘"];
    let tries = 0, done = false, last = 0;

    function runAway(e) {
      if (done) return;
      if (e && e.cancelable) e.preventDefault();
      if (e) e.stopPropagation();
      const t = performance.now();
      if (t - last < 350) return;
      last = t;
      tries++;
      sfx.boing();
      if (!no.classList.contains("run")) {
        const r = no.getBoundingClientRect();
        no.style.left = r.left + "px"; no.style.top = r.top + "px";
        document.body.appendChild(no);
        no.classList.add("run");
        void no.offsetWidth;
      }
      const bw = no.offsetWidth, bh = no.offsetHeight, pad = 16;
      const yr = yes.getBoundingClientRect();
      let x, y, guard = 0;
      do {
        x = pad + Math.random() * (innerWidth - bw - pad * 2);
        y = 70 + Math.random() * (innerHeight - bh - 70 - pad);
        guard++;
      } while (guard < 30 && x < yr.right + 20 && x + bw > yr.left - 20 && y < yr.bottom + 20 && y + bh > yr.top - 20);
      no.style.left = x + "px"; no.style.top = y + "px";
      no.textContent = NO_TXT[Math.min(tries, NO_TXT.length - 1)];
      no.style.setProperty("--shrink", Math.max(.55, 1 - tries * .05));
      yes.style.setProperty("--grow", Math.min(1.9, 1 + tries * .1));
      if (tries > 1 && tries % 2 === 0) ctx.say(TAUNT[Math.min(tries / 2, TAUNT.length - 1)], "bad");
    }
    no.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") runAway(); });
    no.addEventListener("touchstart", runAway, { passive: false });
    no.addEventListener("touchend", (e) => e.cancelable && e.preventDefault(), { passive: false });
    no.addEventListener("pointerdown", runAway);
    no.addEventListener("click", runAway);
    no.addEventListener("focus", () => runAway());

    yes.addEventListener("click", async () => {
      if (done) return;
      done = true;
      no.remove();
      sfx.win();
      ctx.say("¡LO SABÍA! 💞");
      const c = centerOf(yes);
      confetti({ ...c, n: 160, power: 1.3 });
      setTimeout(() => confetti({ x: innerWidth * .2, y: innerHeight * .4, n: 80 }), 300);
      setTimeout(() => confetti({ x: innerWidth * .8, y: innerHeight * .4, n: 80 }), 550);
      rain(["💖", "💘", "💗", "💕"], 40);
      store.set(TOTAL);
      updateHud(TOTAL, 0, TOTAL - 1);
      await wait(2200);
      unlock(false);
    });
  }

  /* =========================================================
     DESBLOQUEO DE LA CARTA
     ========================================================= */
  async function unlock(fromKey) {
    store.set(TOTAL);
    updateHud(TOTAL, 0);
    hud.classList.add("on");
    setFloaters(["💌", "♥", "✨", "💖"], 20);
    const scr = await render(`
      <section class="screen unlock">
        <div class="rays"></div>
        <svg class="big-lock" viewBox="0 0 120 150" aria-hidden="true">
          <defs><linearGradient id="goldL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0f4"/><stop offset=".5" stop-color="#ffc4d4"/><stop offset="1" stop-color="#c8103f"/></linearGradient></defs>
          <path class="shackle" d="M30 66 V40 a30 30 0 0 1 60 0 V66" fill="none" stroke="url(#goldL)" stroke-width="12" stroke-linecap="round"/>
          <rect x="10" y="60" width="100" height="84" rx="16" fill="url(#goldL)"/>
          <rect x="10" y="60" width="100" height="84" rx="16" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2"/>
          <path transform="translate(48 86)" d="${HEART}" fill="#e8245a"/>
        </svg>
        <p class="unlock-text">Carta desbloqueada</p>
        <p class="unlock-sub">${fromKey ? "Con la llave secreta 🔑" : "Lo lograste, mi amor 💖"}</p>
      </section>`);
    await wait(900);
    scr.classList.add("open");
    sfx.unlock();
    await wait(500);
    confetti({ ...centerOf($(".big-lock", scr)), n: 150, power: 1.2 });
    await wait(2800);
    game.classList.add("gone");
    window.openLetterIntro && window.openLetterIntro();
    setTimeout(() => { game.style.display = "none"; }, 1500);
  }

  /* ---------- ¡A jugar! ---------- */
  showStart();
})();
