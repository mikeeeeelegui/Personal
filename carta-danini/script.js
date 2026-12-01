/* =========================================================
   Carta para Daniela — lógica
   ========================================================= */
(() => {
  const C = window.CONFIG || {};
  const $ = (s) => document.querySelector(s);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Rellenar contenido desde config.js ---------- */
  document.querySelectorAll("[data-name]").forEach((el) => {
    el.textContent = C.nombreSobre || C.nombre || "Daniela";
    if (el.textContent.length > 8) el.classList.add("long");
  });
  $("#seal .seal-inner").textContent = (C.nombre || "D").charAt(0).toUpperCase();
  document.title = `Para ${C.nombre || "Daniela"} ♥`;
  $("#signature").textContent = C.firma || "";
  $("#finalName").textContent = C.nombreCompleto || C.nombre || "";
  $("#finalQuote").textContent = C.fraseFinal || "";

  const hoy = new Date();
  const fecha = hoy.toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
  $("#paperDate").textContent = fecha;

  const body = $("#letterBody");
  (C.carta || []).forEach((t) => {
    const p = document.createElement("p");
    p.className = "reveal";
    p.textContent = t;
    body.appendChild(p);
  });

  const cards = $("#cards");
  (C.razones || []).forEach((t, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.transitionDelay = `${(i % 4) * 0.12}s`;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Razón número ${i + 1}`);
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front"><span class="num">${i + 1}</span><span class="heart">♥</span></div>
        <div class="card-face card-back"></div>
      </div>`;
    card.querySelector(".card-back").textContent = t;
    const flip = (e) => {
      card.classList.toggle("flipped");
      if (card.classList.contains("flipped")) {
        const r = card.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 10);
      }
    };
    card.addEventListener("click", flip);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    cards.appendChild(card);
  });

  const promises = $("#promises");
  (C.promesas || []).forEach((t) => {
    const li = document.createElement("li");
    li.className = "reveal";
    li.textContent = t;
    promises.appendChild(li);
  });

  /* ---------- Estrellas de la intro ---------- */
  const stars = $(".stars");
  for (let i = 0; i < 90; i++) {
    const s = document.createElement("span");
    const size = Math.random() * 2 + 1;
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;--d:${3 + Math.random() * 5}s;--delay:${Math.random() * 5}s;--o:${0.3 + Math.random() * 0.7}`;
    stars.appendChild(s);
  }

  /* ---------- Pétalos y corazones flotando ---------- */
  const canvas = $("#petals");
  const ctx = canvas.getContext("2d");
  let W, H, DPR, particles = [];
  const COLORS = ["#ffb3c7", "#ff6f96", "#ffd6e2", "#e0245e", "#ff3d77"];

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = innerWidth * DPR;
    H = canvas.height = innerHeight * DPR;
  }
  function makeParticle(initial) {
    const heart = Math.random() < 0.28;
    return {
      x: Math.random() * W,
      y: initial ? Math.random() * H : -30 * DPR,
      s: (heart ? 7 + Math.random() * 7 : 6 + Math.random() * 9) * DPR,
      vy: (0.35 + Math.random() * 0.8) * DPR,
      vx: (Math.random() - 0.5) * 0.4 * DPR,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.02,
      sway: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.5,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      heart,
    };
  }
  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.a;
    ctx.fillStyle = p.c;
    ctx.beginPath();
    if (p.heart) {
      const s = p.s / 16;
      ctx.scale(s, s);
      ctx.moveTo(0, 5);
      ctx.bezierCurveTo(-9, -2, -7, -10, 0, -5);
      ctx.bezierCurveTo(7, -10, 9, -2, 0, 5);
    } else {
      ctx.moveTo(0, -p.s / 2);
      ctx.bezierCurveTo(p.s / 2, -p.s / 3, p.s / 2.2, p.s / 3, 0, p.s / 2);
      ctx.bezierCurveTo(-p.s / 2.2, p.s / 3, -p.s / 2, -p.s / 3, 0, -p.s / 2);
    }
    ctx.fill();
    ctx.restore();
  }
  let petalCount = 0;
  function setDensity(n) {
    petalCount = reduceMotion ? Math.min(n, 8) : n;
    while (particles.length < petalCount) particles.push(makeParticle(true));
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.sway += 0.015;
      p.x += p.vx + Math.sin(p.sway) * 0.5 * DPR;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > H + 40 * DPR) {
        if (particles.length > petalCount) particles.splice(i, 1);
        else particles[i] = makeParticle(false);
        continue;
      }
      drawPetal(p);
    }
    requestAnimationFrame(tick);
  }
  resize();
  addEventListener("resize", resize);
  setDensity(innerWidth < 600 ? 14 : 22);
  tick();

  /* ---------- Corazones al tocar ---------- */
  function burst(x, y, n = 6) {
    for (let i = 0; i < n; i++) {
      const h = document.createElement("span");
      h.className = "tap-heart";
      h.textContent = Math.random() < 0.8 ? "♥" : "❤";
      const ang = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 70;
      h.style.left = x + "px";
      h.style.top = y + "px";
      h.style.fontSize = 12 + Math.random() * 16 + "px";
      h.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      h.style.setProperty("--dy", Math.sin(ang) * dist - 30 + "px");
      h.style.setProperty("--r", (Math.random() - 0.5) * 60 + "deg");
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1300);
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".card, .envelope, .music-btn, .replay")) return;
    if (document.body.classList.contains("locked")) return;
    burst(e.clientX, e.clientY, 6);
  });

  /* ---------- Música (opcional: musica.mp3) ---------- */
  const music = $("#music");
  const musicBtn = $("#musicBtn");
  let musicAvailable = false;
  music.addEventListener("canplay", () => { musicAvailable = true; }, { once: true });
  music.addEventListener("error", () => { musicAvailable = false; }, { once: true });
  music.volume = 0.55;
  window.openLetterIntro = () => {
    intro.classList.remove("waiting");
    playMusic();
  };
  window.playLoveMusic = () => playMusic();

  function playMusic() {
    if (!musicAvailable) return;
    musicBtn.hidden = false;
    if (!music.paused) return;
    music.play().then(() => musicBtn.classList.add("playing")).catch(() => {});
  }
  musicBtn.addEventListener("click", () => {
    if (music.paused) { music.play(); musicBtn.classList.add("playing"); }
    else { music.pause(); musicBtn.classList.remove("playing"); }
  });

  /* ---------- Abrir el sobre ---------- */
  const envelope = $("#envelope");
  const intro = $("#intro");
  const main = $("#main");
  let opened = false;

  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    $("#hint").classList.add("hide");
    envelope.classList.add("open");
    const r = envelope.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height * 0.6, 16);
    playMusic();

    setTimeout(() => {
      intro.classList.add("gone");
      document.body.classList.remove("locked");
      main.classList.add("show");
      main.setAttribute("aria-hidden", "false");
      window.scrollTo(0, 0);
      setDensity(innerWidth < 600 ? 22 : 34);
      setTimeout(typeGreeting, 900);
    }, reduceMotion ? 400 : 2600);
  });

  /* ---------- Saludo escrito a mano ---------- */
  function typeGreeting() {
    const g = $("#greeting");
    const text = C.saludo || `Mi querida ${C.nombre || "Daniela"},`;
    if (reduceMotion) { g.textContent = text; startReveal(); return; }
    let i = 0;
    g.innerHTML = '<span class="txt"></span><span class="caret"></span>';
    const txt = g.querySelector(".txt");
    const step = () => {
      txt.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(step, 70 + Math.random() * 60);
      else setTimeout(() => { g.querySelector(".caret").remove(); startReveal(); }, 500);
    };
    step();
  }

  /* ---------- Aparecer al hacer scroll ---------- */
  let revealStarted = false;
  function startReveal() {
    if (revealStarted) return;
    revealStarted = true;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });

    // Los párrafos de la carta aparecen uno tras otro
    document.querySelectorAll(".letter-body p").forEach((p, i) => (p.style.transitionDelay = `${Math.min(i, 2) * 0.25}s`));
    document.querySelectorAll(".reveal, .card").forEach((el) => io.observe(el));

    const lip = document.querySelector(".lipstick");
    const lipIO = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { setTimeout(() => lip.classList.add("in"), 600); lipIO.disconnect(); }
    }, { threshold: 1 });
    lipIO.observe(lip);

    const heart = $("#bigHeart");
    const hIO = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        heart.classList.add("draw");
        setTimeout(() => {
          const r = heart.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height / 2, 24);
        }, 3300);
        hIO.disconnect();
      }
    }, { threshold: 0.6 });
    hIO.observe(heart);
  }

  /* ---------- Contador ---------- */
  if (C.fechaInicio) {
    const start = C.fechaInicio.includes("T")
      ? new Date(C.fechaInicio)
      : new Date(C.fechaInicio + "T00:00:00");
    if (!isNaN(start)) {
      $("#counterSection").hidden = false;
      const upd = () => {
        let diff = Math.max(0, Date.now() - start.getTime());
        const days = Math.floor(diff / 864e5); diff -= days * 864e5;
        const hrs = Math.floor(diff / 36e5); diff -= hrs * 36e5;
        const mins = Math.floor(diff / 6e4); diff -= mins * 6e4;
        const secs = Math.floor(diff / 1e3);
        $("#cDays").textContent = days.toLocaleString("es-CO");
        $("#cHours").textContent = hrs;
        $("#cMins").textContent = mins;
        $("#cSecs").textContent = secs;
      };
      upd();
      setInterval(upd, 1000);
    }
  }

  /* ---------- Volver a empezar ---------- */
  $("#replay").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const r = $("#replay").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 12);
  });
})();
