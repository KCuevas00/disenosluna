/**
 * ═════════════════════════════════════════════════════════════════════
 * PRIMERA COMUNIÓN — ALEX Y JESSICA RIVERA
 * Controlador interactivo (Español únicamente · Sin RSVP)
 * ═════════════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {
  // Asegurar inicio limpio desde arriba
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);

  if (new URLSearchParams(window.location.search).get('og') === 'true') {
    document.documentElement.classList.add('og-mode');
  }

  // Bloquear scroll mientras el sobre está cerrado
  const blockScrollUntilEntered = (e) => {
    if (!document.body.classList.contains('site-entered')) {
      e.preventDefault();
    }
  };
  const blockKeysUntilEntered = (e) => {
    if (!document.body.classList.contains('site-entered')) {
      const blocked = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' ', 'Home', 'End'];
      if (blocked.includes(e.key)) {
        e.preventDefault();
      }
    }
  };
  window.addEventListener('wheel', blockScrollUntilEntered, { passive: false });
  window.addEventListener('touchmove', blockScrollUntilEntered, { passive: false });
  window.addEventListener('keydown', blockKeysUntilEntered, { passive: false });

  /* ─────────────────────────────────────────────────────────────
     1. ENLACES INTELIGENTES DE MAPAS (Apple Maps en iOS)
     ───────────────────────────────────────────────────────────── */
  const isAppleDevice = /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);
  if (isAppleDevice) {
    document.querySelectorAll('[data-apple-url]').forEach((el) => {
      const appleUrl = el.getAttribute('data-apple-url');
      if (appleUrl) el.setAttribute('href', appleUrl);
    });
  }

  /* ─────────────────────────────────────────────────────────────
     2. AUDIO DE FONDO (Ave María · Instrumental)
     ───────────────────────────────────────────────────────────── */
  const bgAudio = document.getElementById('bg-audio');
  const audioBar = document.getElementById('audio-control-bar');
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const audioPlayIcon = document.getElementById('audio-play-icon');
  const audioPauseIcon = document.getElementById('audio-pause-icon');
  const audioCollapseToggle = document.getElementById('audio-collapse-toggle');

  let isPlaying = false;

  function updateAudioUI(playing) {
    isPlaying = playing;
    if (audioPlayIcon && audioPauseIcon) {
      audioPlayIcon.style.display = playing ? 'none' : 'inline';
      audioPauseIcon.style.display = playing ? 'inline' : 'none';
    }
  }

  function startAudioWithFade() {
    if (!bgAudio) return;
    bgAudio.volume = 0;
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          updateAudioUI(true);
          let vol = 0;
          const fadeTimer = setInterval(() => {
            vol = Math.min(vol + 0.05, 0.55);
            bgAudio.volume = vol;
            if (vol >= 0.55) clearInterval(fadeTimer);
          }, 90);
        })
        .catch(() => {
          updateAudioUI(false);
        });
    }
  }

  if (audioToggleBtn && bgAudio) {
    audioToggleBtn.addEventListener('click', () => {
      if (isPlaying) {
        bgAudio.pause();
        updateAudioUI(false);
      } else {
        bgAudio.play().then(() => updateAudioUI(true)).catch(() => updateAudioUI(false));
      }
    });
  }

  if (audioCollapseToggle && audioBar) {
    audioCollapseToggle.addEventListener('click', () => {
      const collapsed = audioBar.classList.toggle('collapsed');
      audioCollapseToggle.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  /* ─────────────────────────────────────────────────────────────
     3. APERTURA DEL SOBRE 3D Y DESBLOQUEO DE PÁGINA
     ───────────────────────────────────────────────────────────── */
  const overlay = document.getElementById('entry-popup-overlay');
  const envelope = document.getElementById('luxury-envelope');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  const openInviteBtn = document.getElementById('open-invite-btn');
  let hasOpened = false;

  function openInvitation() {
    if (hasOpened) return;
    hasOpened = true;

    startAudioWithFade();

    if (overlay) {
      overlay.classList.add('opening');
      setTimeout(() => {
        overlay.classList.add('fade-out');
        document.documentElement.classList.add('site-entered');
        document.body.classList.add('site-entered');
        document.documentElement.style.scrollBehavior = 'smooth';
        window.scrollTo(0, 0);
        startPetalsCascade();
        revealVisibleElements();
      }, 650);

      setTimeout(() => {
        overlay.style.display = 'none';
      }, 1600);
    }
  }

  [openInviteBtn, waxSealBtn, envelope].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openInvitation();
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openInvitation();
      }
    });
  });

  /* ─────────────────────────────────────────────────────────────
     4. CUENTA REGRESIVA EN VIVO (9 de enero de 2027 · 4:00 PM)
     ───────────────────────────────────────────────────────────── */
  const cdSection = document.querySelector('.pure-countdown-section');
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  const targetDate = new Date(2027, 0, 9, 16, 0, 0); // Mes 0 = enero

  function updateCountdown() {
    if (!cdDays || !cdHours || !cdMins || !cdSecs) return;
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
      const sameDay =
        now.getFullYear() === targetDate.getFullYear() &&
        now.getMonth() === targetDate.getMonth() &&
        now.getDate() === targetDate.getDate();
      if (cdSection) {
        cdSection.innerHTML = sameDay
          ? '<p class="countdown-done-msg">¡Hoy es el gran día!</p>'
          : '<p class="countdown-done-msg">¡Gracias por acompañarnos en este día tan especial!</p>';
      }
      return;
    }

    const totalSecs = Math.floor(diff / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    cdDays.textContent = String(days).padStart(2, '0');
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMins.textContent = String(mins).padStart(2, '0');
    cdSecs.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ─────────────────────────────────────────────────────────────
     5. ANIMACIONES SUAVES AL HACER SCROLL
     ───────────────────────────────────────────────────────────── */
  const animatedEls = Array.from(
    document.querySelectorAll('.scroll-fade-in, .scroll-fade-scale')
  );

  function revealVisibleElements() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    animatedEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    animatedEls.forEach((el) => observer.observe(el));
  } else {
    animatedEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ─────────────────────────────────────────────────────────────
     6. CASCADA SUTIL DE PÉTALOS BLANCOS, EUCALIPTO Y DESTELLOS
     ───────────────────────────────────────────────────────────── */
  const canvas = document.getElementById('petals-canvas');
  let petalsRunning = false;

  function startPetalsCascade() {
    if (!canvas || petalsRunning) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    petalsRunning = true;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const palette = [
      { type: 'leaf', color: 'rgba(138, 160, 141, 0.34)' },   // eucalipto salvia
      { type: 'petal', color: 'rgba(255, 254, 250, 0.65)' },  // pétalo marfil
      { type: 'speck', color: 'rgba(202, 166, 86, 0.50)' },   // destello dorado
      { type: 'speck', color: 'rgba(176, 186, 194, 0.45)' }   // destello plateado
    ];

    const count = Math.min(28, Math.max(16, Math.floor(window.innerWidth / 40)));
    const particles = Array.from({ length: count }, () => makeParticle(true));

    function makeParticle(randomY) {
      const style = palette[Math.floor(Math.random() * palette.length)];
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        size: style.type === 'speck' ? 1.8 + Math.random() * 2.2 : 5 + Math.random() * 6,
        vy: 0.38 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.35,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.018,
        swayAmp: 0.35 + Math.random() * 0.6,
        swayFreq: 0.008 + Math.random() * 0.01,
        tick: Math.random() * 1000,
        style
      };
    }

    function drawParticle(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.style.color;

      if (p.style.type === 'speck') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.style.type === 'leaf') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.48, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.6, p.size * 0.8, p.size * 0.6, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.6, -p.size * 0.8, -p.size * 0.6, 0, -p.size);
        ctx.fill();
      }
      ctx.restore();
    }

    function loop() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.tick += 1;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.tick * p.swayFreq) * p.swayAmp;
        p.rot += p.vrot;
        if (p.y > height + 24 || p.x < -30 || p.x > width + 30) {
          particles[idx] = makeParticle(false);
        }
        drawParticle(p);
      });
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }
});
