/* ═══════════════════════════════════════════════════════════
   PORTFOLIO — js.js
   Ahmed Mohammed Baz
═══════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── NAV: scroll shadow ──────────────────────────────── */
  const navHeader = document.getElementById("nav-header");

  function handleNavScroll() {
    navHeader.classList.toggle("scrolled", window.scrollY > 20);
  }

  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll();

  /* ── NAV: mobile burger ──────────────────────────────── */
  const burger = document.getElementById("nav-burger");
  const navLinks = document.getElementById("nav-links");

  burger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* ── NAV: active link highlight on scroll ────────────── */
  const sections = document.querySelectorAll("section[id]");
  const allNavLinks = document.querySelectorAll(".nav-link");

  function setActiveLink() {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    allNavLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`,
      );
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });

  /* ── REVEAL ON SCROLL (IntersectionObserver) ─────────── */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything immediately
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ── FOOTER YEAR ─────────────────────────────────────── */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── CONTACT FORM (demo handler) ─────────────────────── */
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  const submit = document.getElementById("form-submit");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showNote("Please fill in all fields.", "error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNote("Please enter a valid email address.", "error");
        return;
      }

      // Simulate async submit
      submit.disabled = true;
      submit.querySelector(".btn-text").textContent = "Sending…";

      setTimeout(() => {
        showNote("Message received! I'll get back to you soon.", "success");
        form.reset();
        submit.disabled = false;
        submit.querySelector(".btn-text").textContent = "Send Message";
      }, 1200);
    });
  }

  function showNote(msg, type) {
    note.textContent = msg;
    note.className = `form-note ${type}`;
    setTimeout(() => {
      note.textContent = "";
      note.className = "form-note";
    }, 5000);
  }

  /* ── SMOOTH SCROLL: offset for fixed nav ─────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      e.preventDefault();

      const navH =
        parseInt(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--nav-h",
          ),
        ) || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();

/* ═══════════════════════════════════════════════════════════
   TYPING TERMINAL
═══════════════════════════════════════════════════════════ */
(function initTypingTerminal() {
  const body = document.getElementById("terminal-body");
  if (!body) return;

  /* Sequence of steps — cmd lines type at human speed,
     output lines type fast like real log output. */
  const STEPS = [
    { kind: "cmd", text: "./cloud-init.sh", charMs: 72, afterMs: 420 },
    { kind: "out", text: "Initializing...", charMs: 16, afterMs: 260 },
    { kind: "out", text: "Deploying systems...", charMs: 16, afterMs: 780 },
    { kind: "status", text: "Status: scalable ", charMs: 26, afterMs: 160 },
    /* ✔ is appended as a coloured span after the status line finishes */
  ];

  var timer = null;

  function wait(ms, fn) {
    timer = setTimeout(fn, ms);
  }

  /* Type text into el one character at a time with slight jitter. */
  function typeInto(el, text, charMs, done) {
    var i = 0;
    function tick() {
      if (i < text.length) {
        el.textContent += text[i++];
        timer = setTimeout(tick, charMs * (0.75 + Math.random() * 0.5));
      } else {
        done();
      }
    }
    tick();
  }

  function run() {
    if (timer) clearTimeout(timer);
    body.innerHTML = "";
    var stepIdx = 0;

    function nextStep() {
      if (stepIdx >= STEPS.length) {
        /* Append the green check to the status line */
        var statusEl = body.querySelector(".t-status");
        if (statusEl) {
          var check = document.createElement("span");
          check.className = "t-check";
          check.textContent = "✔";
          statusEl.appendChild(check);
        }
        /* Show idle cursor then loop */
        wait(200, showIdleCursor);
        return;
      }

      var step = STEPS[stepIdx++];
      var p = document.createElement("p");
      p.className = "t-line";
      var typeTarget;

      if (step.kind === "cmd") {
        p.innerHTML =
          '<span class="t-prompt">~$</span> <span class="t-cmd"></span>';
        typeTarget = p.querySelector(".t-cmd");
      } else if (step.kind === "out") {
        p.classList.add("t-out");
        typeTarget = p;
      } else {
        p.classList.add("t-status");
        typeTarget = p;
      }

      body.appendChild(p);
      typeInto(typeTarget, step.text, step.charMs, function () {
        wait(step.afterMs, nextStep);
      });
    }

    /* Small boot pause before first keystroke */
    wait(500, nextStep);
  }

  function showIdleCursor() {
    var cursor = document.createElement("p");
    cursor.className = "t-line t-cursor";
    cursor.innerHTML =
      '<span class="t-prompt">~$</span> <span class="t-blink">█</span>';
    body.appendChild(cursor);
    /* Restart the whole sequence after idle pause */
    wait(3200, run);
  }

  run();
})();

/* ═══════════════════════════════════════════════════════════
   BACKGROUND CANVAS — Stripe-style ambient motion
═══════════════════════════════════════════════════════════ */
(function initBgCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let W = 0,
    H = 0;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  let mouseX = 0.5,
    mouseY = 0.4;
  document.addEventListener(
    "mousemove",
    function (e) {
      mouseX = e.clientX / W;
      mouseY = e.clientY / H;
    },
    { passive: true },
  );

  const dotGrid = document.getElementById("dot-grid");
  let dotX = 0,
    dotY = 0;

  /* Three soft radial orbs — each targets a different region
     relative to the cursor, creating a parallax-like depth. */
  const orbs = [
    {
      x: 0.5,
      y: 0.5,
      color: "79,142,247",
      alpha: 0.15,
      radiusPx: 320,
      speed: 0.1,
    },
    {
      x: 0.5,
      y: 0.5,
      color: "124,94,245",
      alpha: 0.11,
      radiusPx: 210,
      speed: 0.065,
    },
    {
      x: 0.5,
      y: 0.5,
      color: "45,212,191",
      alpha: 0.07,
      radiusPx: 120,
      speed: 0.038,
    },
  ];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    /* Dot grid 3D parallax — shift ±18px from center */
    dotX = lerp(dotX, (mouseX - 0.5) * 36, 0.05);
    dotY = lerp(dotY, (mouseY - 0.5) * 36, 0.05);
    if (dotGrid) {
      dotGrid.style.transform = "translate(" + dotX + "px," + dotY + "px)";
    }

    orbs.forEach(function (orb) {
      orb.x = lerp(orb.x, mouseX, orb.speed);
      orb.y = lerp(orb.y, mouseY, orb.speed);

      const cx = orb.x * W;
      const cy = orb.y * H;
      const r = orb.radiusPx;

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, "rgba(" + orb.color + "," + orb.alpha + ")");
      grad.addColorStop(0.5, "rgba(" + orb.color + "," + orb.alpha * 0.2 + ")");
      grad.addColorStop(1, "rgba(" + orb.color + ",0)");

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();
})();

/* ═══════════════════════════════════════════════════════════
   INFRA DIAGRAM — animated particles along connections
═══════════════════════════════════════════════════════════ */
(function initInfraDiagram() {
  const svg = document.getElementById("infra-svg");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";

  /* Endpoints match the SVG viewBox coordinates */
  const paths = [
    { x1: 66, y1: 38, x2: 98, y2: 38 }, // User → LB
    { x1: 196, y1: 38, x2: 230, y2: 38 }, // LB   → API
    { x1: 326, y1: 38, x2: 355, y2: 38 }, // API  → DB
    { x1: 278, y1: 56, x2: 278, y2: 108 }, // API  → Cache
  ];

  const particles = [];

  paths.forEach(function (path) {
    /* Two particles per path, offset in phase so they stagger */
    [0, 0.52].forEach(function (phase) {
      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("r", "2");
      dot.setAttribute("fill", "#4f8ef7");
      dot.setAttribute("opacity", "0");
      svg.appendChild(dot);
      particles.push({
        el: dot,
        path: path,
        t: phase,
        speed: 0.006 + Math.random() * 0.003,
      });
    });
  });

  (function tick() {
    particles.forEach(function (p) {
      p.t += p.speed;
      if (p.t > 1) p.t -= 1;

      const cx = p.path.x1 + (p.path.x2 - p.path.x1) * p.t;
      const cy = p.path.y1 + (p.path.y2 - p.path.y1) * p.t;

      /* Fade in/out at the ends of each connection */
      const fade = p.t < 0.12 ? p.t / 0.12 : p.t > 0.88 ? (1 - p.t) / 0.12 : 1;

      p.el.setAttribute("cx", cx.toFixed(1));
      p.el.setAttribute("cy", cy.toFixed(1));
      p.el.setAttribute("opacity", (fade * 0.9).toFixed(2));
    });
    requestAnimationFrame(tick);
  })();
})();
