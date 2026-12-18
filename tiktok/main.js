/**
 * ═════════════════════════════════════════════════════════════════════
 * QUINCEAÑERA INVITATION — YATZIRI ZAMUDIO
 * Interactive Controller & RSVP
 * ═════════════════════════════════════════════════════════════════════
 */

/* ═════════════════════════════════════════════════════════════════════
 * 1. GOOGLE SHEETS RSVP ENDPOINT CONFIGURATION
 * ═════════════════════════════════════════════════════════════════════
 */
const GOOGLE_SHEETS_RSVP_URL = 'https://script.google.com/macros/s/AKfycbw-sijLfCAhh7jIMivx0ru1eMGB5on5PS6N1NCoOfSbM4tnGo-ESCpsQJ4uaK8pNIPL/exec';
const EVENT_SLUG = 'tiktok';
const CLIENT_NAME = "Yatziri Zamudio's Quinceañera (Mockup)";
const CLIENT_EMAIL = 'mockup@disenosluna.com';

document.addEventListener('DOMContentLoaded', () => {
  // Prevent browser from restoring a previous scroll position
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  if (new URLSearchParams(window.location.search).get('og') === 'true') {
    document.documentElement.classList.add('og-mode');
  }

  // Strictly block any scrolling, wheeling or touchmove while envelope is unopened
  const blockScrollUntilEntered = (e) => {
    if (!document.body.classList.contains('site-entered')) {
      e.preventDefault();
      return false;
    }
  };

  const blockKeysUntilEntered = (e) => {
    if (!document.body.classList.contains('site-entered')) {
      const blockedKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' ', 'Home', 'End'];
      if (blockedKeys.includes(e.key)) {
        e.preventDefault();
      }
    }
  };

  window.addEventListener('wheel', blockScrollUntilEntered, { passive: false });
  window.addEventListener('touchmove', blockScrollUntilEntered, { passive: false });
  window.addEventListener('keydown', blockKeysUntilEntered, { passive: false });

  /* ─────────────────────────────────────────────────────────────
     1. BILINGUAL TRANSLATION DICTIONARY (EN / ES)
     ───────────────────────────────────────────────────────────── */
  const translations = {
    en: {
      'entry-invited': "You're Invited!",
      'entry-subtitle': "YATZIRI ZAMUDIO'S QUINCEAÑERA",
      'seal-hint-desktop': '✦ CLICK TO OPEN ✦',
      'seal-hint-mobile': '✦ TAP TO OPEN ✦',
      'card-quince': 'XV Años',
      'invite-parents': 'THE ZAMUDIO &amp; OROZCO FAMILY',
      'invite-preamble': 'CORDIALLY INVITES YOU TO CELEBRATE THE',
      'invite-quince': 'Quinceañera',
      'invite-daughter': 'OF THEIR BELOVED DAUGHTER',
      'invite-celebrant': 'Yatziri<br>Zamudio',
      'invite-date-month': 'DEC',
      'invite-date-day': 'SATURDAY',
      'invite-date-time': 'AT 3:00 PM',
      'countdown-title': 'COUNTING DOWN TO THE QUINCEAÑERA',
      'countdown-today': '🎉 Today Is the Big Day! 🎉',
      'countdown-thankyou': 'Thank you for celebrating with us! 🎊',
      'cd-days': 'Days',
      'cd-hours': 'Hours',
      'cd-mins': 'Minutes',
      'cd-secs': 'Seconds',
      'invite-venue': 'CYPRESS VENUE • HOUSTON, TEXAS',
      'venue-section-title': 'CEREMONY &amp; RECEPTION',
      'badge-ceremony': 'Ceremony &amp; Mass',
      'ceremony-time-desc': '3:00 PM (Mass at 4:00 PM)',
      'badge-reception': 'Reception Venue',
      'reception-time-desc': '4:00 PM – 2:30 AM',
      'venue-btn-open-maps': 'OPEN IN MAPS',
      'program-title': 'SCHEDULE OF EVENTS',
      'itin-mass': 'Religious Mass',
      'itin-mass-desc': 'St. Michael Catholic Church • 1801 Sage Rd, Houston, TX',
      'itin-entrance': 'Grand Entrance',
      'itin-entrance-desc': 'Welcoming the Quinceañera Yatziri',
      'itin-dinner': 'Dinner',
      'itin-dinner-desc': 'Delicious banquet dinner shared together',
      'itin-waltz': 'Traditional Waltzes',
      'itin-waltz-desc': 'Yatziri’s honorary dances with father &amp; chambelanes',
      'itin-party': 'Party &amp; Open Dance Floor',
      'itin-party-desc': 'Music, celebration &amp; dancing',
      'itin-banda': 'Live Banda',
      'itin-banda-desc': 'Live regional banda music celebration',
      'itin-end': 'End of Celebration',
      'itin-end-desc': 'Thank you for celebrating this unforgettable night!',
      'tl-btn-location': 'DIRECTIONS',
      'tl-btn-directions': 'DIRECTIONS',
      'tl-btn-copy': 'COPY ADDRESS',
      'court-title': 'COURT OF HONOR',
      'court-chambelanes-title': 'CHAMBELANES',
      'dresscode-title': 'DRESS CODE',
      'dresscode-subtitle': 'FORMAL ATTIRE',
      'dresscode-script': 'Formal Attire',
      'dresscode-desc': 'We invite our guests to wear formal attire for Yatziri’s special celebration.',
      'dinner-title': 'DINNER &amp; BANQUET',
      'dinner-subtitle': 'RECEPTION BANQUET',
      'dinner-script': 'Dinner &amp; Banquet',
      'dinner-desc': 'Reception begins at 4:00 PM followed by dinner at 6:10 PM, traditional waltzes, party, and live banda.',
      'contact-title': 'QUESTIONS &amp; INFORMATION',
      'contact-subtitle': 'CONTACT',
      'contact-script': 'Questions &amp; Info',
      'contact-desc': 'For any questions or more information regarding the celebration, please contact:<br /><strong style="font-family: var(--font-serif); font-size: 1.15rem; color: var(--text-dark); display: block; margin-top: 0.35rem;">Familia Zamudio Orozco: (832) 492-7518</strong>',
      'photos-title': 'PHOTOS &amp; MEMORIES',
      'photos-subtitle': 'CAPTURE THE NIGHT',
      'photos-script': 'Photos &amp; Memories',
      'photos-desc': 'We invite you to take photos throughout the evening and share your favorite moments with Yatziri!',
      'registry-title': 'A NOTE ON GIFTS',
      'registry-subtitle': 'YOUR PRESENCE IS OUR GIFT',
      'registry-script': 'A Note on Gifts',
      'registry-desc': 'Your presence is the greatest gift I could ask for. However, if you wish to honor me with a gift, a monetary contribution would be greatly appreciated as I begin this new chapter of my life. Thank you for being part of my special day!',
      'message-quote': 'With great joy and gratitude, I invite you to celebrate one of the most special moments of my life, my Quinceañera. As I begin this new chapter, I would love to share this unforgettable day surrounded by the people who mean the most to me. Your presence would make this celebration even more meaningful. I hope to celebrate this special day with you!',
      'message-signature': 'Yatziri Zamudio',
      'rsvp-deadline': 'PLEASE CONFIRM YOUR ATTENDANCE BEFORE NOVEMBER 20, 2027',
      'rsvp-btn': 'CONFIRM ATTENDANCE',
      'rsvp-instruction': 'CLICK THE BUTTON BELOW TO<br />CONFIRM YOUR ATTENDANCE',
      'rsvp-thankyou': 'Thank You!',
      'btn-accept': 'Joyfully Accept',
      'btn-decline': 'Regretfully Decline',
      'label-fullname': 'Full Name',
      'label-party': 'Total Guests (including you)',
      'label-phone': 'Phone / WhatsApp',
      'opt-party-1': '1 Guest',
      'opt-party-2': '2 Guests',
      'opt-party-3': '3 Guests',
      'opt-party-4': '4 Guests',
      'opt-party-5': '5 Guests',
      'modal-title': 'RSVP',
      'modal-subtitle': "YATZIRI ZAMUDIO'S QUINCEAÑERA",
      'modal-success-title': 'RSVP Received!',
      'modal-success-desc': 'Thank you for confirming your attendance. We look forward to celebrating with you!',
      'modal-decline-desc': 'Thank you for letting us know. You will be missed on this special evening!',
      'footer-date': 'Saturday, December 18, 2027 • Houston, Texas'
    },
    es: {
      'entry-invited': '¡Estás Invitado!',
      'entry-subtitle': 'XV AÑOS DE YATZIRI ZAMUDIO',
      'seal-hint-desktop': '✦ CLIC PARA ABRIR ✦',
      'seal-hint-mobile': '✦ TOCA PARA ABRIR ✦',
      'card-quince': 'XV Años',
      'invite-parents': 'LA FAMILIA ZAMUDIO Y OROZCO',
      'invite-preamble': 'TIENEN EL HONOR DE INVITARLE A LA CELEBRACIÓN DE LOS',
      'invite-quince': 'XV Años',
      'invite-daughter': 'DE SU QUERIDA HIJA',
      'invite-celebrant': 'Yatziri<br>Zamudio',
      'invite-date-month': 'DIC',
      'invite-date-day': 'SÁBADO',
      'invite-date-time': 'A LAS 3:00 PM',
      'countdown-title': 'CUENTA REGRESIVA PARA LOS XV AÑOS',
      'countdown-today': '🎉 ¡Hoy es el gran día! 🎉',
      'countdown-thankyou': '¡Gracias por celebrar con nosotros! 🎊',
      'cd-days': 'Días',
      'cd-hours': 'Horas',
      'cd-mins': 'Minutos',
      'cd-secs': 'Segundos',
      'invite-venue': 'CYPRESS VENUE • HOUSTON, TEXAS',
      'venue-section-title': 'CEREMONIA Y RECEPCIÓN',
      'badge-ceremony': 'Ceremonia y Misa',
      'ceremony-time-desc': '3:00 PM (Misa a las 4:00 PM)',
      'badge-reception': 'Salón de Recepción',
      'reception-time-desc': '4:00 PM – 2:30 AM',
      'venue-btn-open-maps': 'ABRIR EN MAPAS',
      'program-title': 'ITINERARIO DEL EVENTO',
      'itin-mass': 'Misa Religiosa',
      'itin-mass-desc': 'St. Michael Catholic Church • 1801 Sage Rd, Houston, TX',
      'itin-entrance': 'Entrada Triunfal',
      'itin-entrance-desc': 'Bienvenida a Yatziri en sus XV Años',
      'itin-dinner': 'Cena de Gala',
      'itin-dinner-desc': 'Delicioso banquete para compartir juntos',
      'itin-waltz': 'Valses Tradicionales',
      'itin-waltz-desc': 'Los emotivos valses de honor con su padre y chambelanes',
      'itin-party': 'Fiesta y Pista Abierta',
      'itin-party-desc': 'Música, alegría y baile para todos',
      'itin-banda': 'Música de Banda en Vivo',
      'itin-banda-desc': 'Gran celebración con música de banda sinaloense en vivo',
      'itin-end': 'Fin de la Celebración',
      'itin-end-desc': '¡Gracias por celebrar esta noche inolvidable con nosotros!',
      'tl-btn-location': 'DIRECCIÓN',
      'tl-btn-directions': 'CÓMO LLEGAR',
      'tl-btn-copy': 'COPIAR DIRECCIÓN',
      'court-title': 'CORTE DE HONOR',
      'court-chambelanes-title': 'CHAMBELANES',
      'dresscode-title': 'CÓDIGO DE VESTIMENTA',
      'dresscode-subtitle': 'VESTIMENTA FORMAL',
      'dresscode-script': 'Vestimenta Formal',
      'dresscode-desc': 'Invitamos cordialmente a nuestros invitados a vestir atuendo formal para la celebración de Yatziri.',
      'dinner-title': 'CENA Y BANQUETE',
      'dinner-subtitle': 'BANQUETE DE RECEPCIÓN',
      'dinner-script': 'Cena y Banquete',
      'dinner-desc': 'La recepción comienza a las 4:00 PM seguida de la cena a las 6:10 PM, valses de honor, fiesta y música de banda en vivo.',
      'contact-title': 'PREGUNTAS E INFORMACIÓN',
      'contact-subtitle': 'CONTACTO',
      'contact-script': 'Preguntas e Información',
      'contact-desc': 'Para cualquier pregunta o mayor información sobre la celebración, por favor contacte a:<br /><strong style="font-family: var(--font-serif); font-size: 1.15rem; color: var(--text-dark); display: block; margin-top: 0.35rem;">Familia Zamudio Orozco: (832) 492-7518</strong>',
      'photos-title': 'FOTOS Y RECUERDOS',
      'photos-subtitle': 'CAPTURA LA NOCHE',
      'photos-script': 'Fotos y Recuerdos',
      'photos-desc': '¡Te invitamos a tomar fotos durante toda la noche y compartir tus momentos favoritos con Yatziri!',
      'registry-title': 'NOTA SOBRE REGALOS',
      'registry-subtitle': 'SU PRESENCIA ES NUESTRO MEJOR REGALO',
      'registry-script': 'Nota sobre Regalos',
      'registry-desc': 'Su presencia es el mayor regalo que podría pedir. Sin embargo, si desean honrarme con un detalle, una contribución monetaria será muy apreciada al iniciar este nuevo capítulo de mi vida. ¡Gracias por ser parte de mi día especial!',
      'message-quote': 'Con gran alegría y gratitud, los invito a celebrar uno de los momentos más especiales de mi vida, mis XV Años. Al comenzar este nuevo capítulo, me encantaría compartir este día inolvidable rodeada de las personas que más significan para mí. Su presencia hará que esta celebración sea aún más significativa. ¡Espero celebrar este día tan especial con ustedes!',
      'message-signature': 'Yatziri Zamudio',
      'rsvp-deadline': 'FAVOR DE CONFIRMAR SU ASISTENCIA ANTES DEL 20 DE NOVIEMBRE DE 2027',
      'rsvp-btn': 'CONFIRMAR ASISTENCIA',
      'rsvp-instruction': 'HAGA CLIC EN EL BOTÓN PARA<br />CONFIRMAR SU ASISTENCIA',
      'rsvp-thankyou': '¡Muchas Gracias!',
      'btn-accept': 'Acepto con gusto',
      'btn-decline': 'Declino con pesar',
      'label-fullname': 'Nombre Completo',
      'label-party': 'Número de Personas (incluyéndote)',
      'label-phone': 'Teléfono / WhatsApp',
      'opt-party-1': '1 Persona',
      'opt-party-2': '2 Personas',
      'opt-party-3': '3 Personas',
      'opt-party-4': '4 Personas',
      'opt-party-5': '5 Personas',
      'modal-title': 'CONFIRMAR ASISTENCIA',
      'modal-subtitle': 'XV AÑOS DE YATZIRI ZAMUDIO',
      'modal-success-title': '¡Confirmación Recibida!',
      'modal-success-desc': '¡Gracias por confirmar su asistencia! Esperamos celebrar este día tan especial con usted.',
      'modal-decline-desc': 'Gracias por avisarnos. ¡Lo extrañaremos en esta noche tan especial!',
      'footer-date': 'Sábado, 18 de Diciembre de 2027 • Houston, Texas'
    }
  };

  let currentLang = 'en';
  let userSelectedLang = false;

  function applyLanguage(lang = 'en') {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang] || translations.en;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    const btnEs = document.getElementById('btn-lang-es');
    const btnEn = document.getElementById('btn-lang-en');
    if (btnEs && btnEn) {
      btnEs.classList.toggle('active', lang === 'es');
      btnEn.classList.toggle('active', lang === 'en');
    }

    document.querySelectorAll('.entry-lang-btn').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  const btnEs = document.getElementById('btn-lang-es');
  const btnEn = document.getElementById('btn-lang-en');
  if (btnEs) btnEs.addEventListener('click', () => { userSelectedLang = true; applyLanguage('es'); });
  if (btnEn) btnEn.addEventListener('click', () => { userSelectedLang = true; applyLanguage('en'); });

  // Language picker under the envelope (before the invitation is opened)
  document.querySelectorAll('.entry-lang-btn').forEach(b => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      userSelectedLang = true;
      applyLanguage(b.dataset.lang);
    });
  });

  // Default to English on startup unless specified by ?lang=
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = urlParams.get('lang');
  if (urlParams.has('og_preview')) {
    document.body.classList.add('og-preview-mode');
  }
  applyLanguage(urlLang === 'es' ? 'es' : 'en');

  // Collapsible utility tabs (Language bar top-left, audio bar top-right)
  let expandAudioBarFn = null;

  function initControlToggles() {
    const langBar = document.getElementById('lang-control-bar');
    const langToggle = document.getElementById('lang-collapse-toggle');
    const audioBar = document.getElementById('audio-control-bar');
    const audioToggle = document.getElementById('audio-collapse-toggle');

    function setCollapsed(bar, btn, collapsed, hiddenLabel, shownLabel) {
      if (!bar || !btn) return;
      bar.classList.toggle('collapsed', collapsed);
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.setAttribute('aria-label', collapsed ? shownLabel : hiddenLabel);
    }

    expandAudioBarFn = () => {
      setCollapsed(audioBar, audioToggle, false, 'Hide music player', 'Show music player');
      setTimeout(updateSongTickerOffset, 60);
      setTimeout(updateSongTickerOffset, 420);
    };

    function bindToggle(bar, btn, hiddenLabel, shownLabel) {
      if (!bar || !btn) return;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        bar.dataset.userToggled = 'true';
        setCollapsed(bar, btn, !bar.classList.contains('collapsed'), hiddenLabel, shownLabel);
        if (bar === audioBar) {
          setTimeout(updateSongTickerOffset, 60);
          setTimeout(updateSongTickerOffset, 420);
        }
      });
    }

    bindToggle(langBar, langToggle, 'Hide language selector', 'Show language selector');
    bindToggle(audioBar, audioToggle, 'Hide music player', 'Show music player');

    if (langBar && langToggle && langBar.dataset.userToggled !== 'true') {
      setCollapsed(langBar, langToggle, true, 'Hide language selector', 'Show language selector');
    }
    if (audioBar && audioToggle && audioBar.dataset.userToggled !== 'true') {
      setCollapsed(audioBar, audioToggle, true, 'Hide music player', 'Show music player');
    }
  }

  initControlToggles();

  /* ─────────────────────────────────────────────────────────────
     2. AUDIO CONTROLLER & SONG PREVIEW TICKER (Laufey - Winter Wonderland)
     ───────────────────────────────────────────────────────────── */
  const bgAudio = document.getElementById('bg-audio');
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const audioPlayIcon = document.getElementById('audio-play-icon');
  const audioPauseIcon = document.getElementById('audio-pause-icon');

  let isAudioPlaying = false;
  let wasAudioPlayingBeforeHide = false;

  function updatePlayState(playing) {
    isAudioPlaying = playing;
    if (audioToggleBtn) {
      if (playing) {
        audioToggleBtn.classList.add('playing');
        if (audioPlayIcon) audioPlayIcon.style.display = 'none';
        if (audioPauseIcon) audioPauseIcon.style.display = 'inline';
        audioToggleBtn.setAttribute('aria-label', 'Pause music');
      } else {
        audioToggleBtn.classList.remove('playing');
        if (audioPlayIcon) audioPlayIcon.style.display = 'inline';
        if (audioPauseIcon) audioPauseIcon.style.display = 'none';
        audioToggleBtn.setAttribute('aria-label', 'Play music');
      }
    }
  }

  function playAudio() {
    if (!bgAudio) return;
    bgAudio.volume = 0.85;
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          updatePlayState(true);
        })
        .catch((err) => {
          console.warn('[Audio autoplay notice]:', err);
          updatePlayState(false);
        });
    }
  }

  function pauseAudio() {
    if (!bgAudio) return;
    bgAudio.pause();
    updatePlayState(false);
  }

  if (bgAudio) {
    bgAudio.addEventListener('play', () => updatePlayState(true));
    bgAudio.addEventListener('playing', () => updatePlayState(true));
    bgAudio.addEventListener('pause', () => updatePlayState(false));
    bgAudio.addEventListener('ended', () => {
      try {
        bgAudio.currentTime = 0;
        bgAudio.play().catch(() => {});
      } catch (e) {}
      updatePlayState(false);
    });

    bgAudio.addEventListener('error', (e) => {
      console.warn('[Audio element error]:', bgAudio.error || e);
      updatePlayState(false);
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (isAudioPlaying) {
        wasAudioPlayingBeforeHide = true;
        pauseAudio();
      }
    } else {
      if (wasAudioPlayingBeforeHide) {
        playAudio();
        wasAudioPlayingBeforeHide = false;
      }
    }
  });

  window.addEventListener('pagehide', () => {
    wasAudioPlayingBeforeHide = false;
    pauseAudio();
  });

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      if (isAudioPlaying) {
        wasAudioPlayingBeforeHide = false;
        pauseAudio();
      } else {
        playAudio();
      }
    });
  }

  function updateSongTickerOffset() {
    const ticker = document.querySelector('.song-title-ticker');
    const viewport = document.querySelector('.song-marquee-viewport');
    if (!ticker || !viewport) return;

    const overflow = ticker.scrollWidth - viewport.clientWidth;
    if (overflow > 1) {
      ticker.style.setProperty('--scroll-offset', `-${Math.ceil(overflow) + 8}px`);
    } else {
      ticker.style.setProperty('--scroll-offset', '0px');
    }
  }

  updateSongTickerOffset();
  window.addEventListener('resize', updateSongTickerOffset);

  /* ─────────────────────────────────────────────────────────────
     3. BESPOKE LUXURY ENVELOPE ENTRY CONTROLLER, CONFETTI & PETALS ENGINE
     ───────────────────────────────────────────────────────────── */

  // Canvas Falling Crystalline Snowflake Confetti Engine (Winter Wonderland Theme)
  function drawCrystallineSnowflake(ctx, radius, variant = 0) {
    ctx.beginPath();
    if (variant === 2) {
      // Soft delicate 6-petal rosette flake
      for (let arm = 0; arm < 6; arm++) {
        ctx.save();
        ctx.rotate((arm * Math.PI) / 3);
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(radius * 0.28, -radius * 0.45, 0, -radius);
        ctx.quadraticCurveTo(-radius * 0.28, -radius * 0.45, 0, 0);
        ctx.restore();
      }
      ctx.fill();
    } else if (variant === 1) {
      // Geometric 6-point winter crystal star
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI) / 6;
        const r = i % 2 === 0 ? radius : radius * 0.36;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      // Classic branching 6-arm crystalline snowflake
      ctx.lineWidth = Math.max(1.05, radius * 0.13);
      ctx.lineCap = 'round';
      for (let arm = 0; arm < 6; arm++) {
        const angle = (arm * Math.PI) / 3;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const px = -sin;
        const py = cos;
        // Main stem
        ctx.moveTo(0, 0);
        ctx.lineTo(cos * radius, sin * radius);
        // Outer V-branch at 65% length
        const b1 = radius * 0.62;
        const b1Len = radius * 0.28;
        ctx.moveTo(cos * b1, sin * b1);
        ctx.lineTo(cos * (b1 + b1Len * 0.72) + px * b1Len * 0.72, sin * (b1 + b1Len * 0.72) + py * b1Len * 0.72);
        ctx.moveTo(cos * b1, sin * b1);
        ctx.lineTo(cos * (b1 + b1Len * 0.72) - px * b1Len * 0.72, sin * (b1 + b1Len * 0.72) - py * b1Len * 0.72);
        // Inner V-branch at 36% length
        const b2 = radius * 0.34;
        const b2Len = radius * 0.18;
        ctx.moveTo(cos * b2, sin * b2);
        ctx.lineTo(cos * (b2 + b2Len * 0.72) + px * b2Len * 0.72, sin * (b2 + b2Len * 0.72) + py * b2Len * 0.72);
        ctx.moveTo(cos * b2, sin * b2);
        ctx.lineTo(cos * (b2 + b2Len * 0.72) - px * b2Len * 0.72, sin * (b2 + b2Len * 0.72) - py * b2Len * 0.72);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.2, radius * 0.14), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  class WinterSnowflakeEngine {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.isRunning = false;
      this.hasTriggeredBurst = false;

      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      if (!this.canvas) return;
      this.width = (this.canvas.width = window.innerWidth);
      this.height = (this.canvas.height = window.innerHeight);
    }

    createParticle(initialY = -28) {
      const isMobile = this.width < 600;
      const variants = [0, 0, 1, 2];
      const variant = variants[Math.floor(Math.random() * variants.length)];

      const colors = [
        'rgba(255, 255, 255, 0.96)', // Crisp snow white
        'rgba(224, 242, 254, 0.95)', // Ice mist white-blue
        'rgba(173, 214, 247, 0.94)', // Frost powder blue
        'rgba(122, 181, 232, 0.90)', // Sky winter blue
        'rgba(219, 238, 252, 0.95)', // Pale glacier blue
        'rgba(244, 226, 178, 0.85)', // Soft starlight champagne glint
      ];

      return {
        x: Math.random() * this.width,
        y: initialY,
        variant: variant,
        size: isMobile ? (Math.random() * 6 + 6) : (Math.random() * 8 + 7),
        speedY: Math.random() * 1.4 + 0.85,
        speedX: Math.sin(Math.random() * Math.PI * 2) * 0.85,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 1.6,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayAmplitude: Math.random() * 28 + 14,
        time: Math.random() * 100,
        opacity: Math.random() * 0.3 + 0.7,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    }

    triggerCelebratoryBurst() {
      if (this.hasTriggeredBurst) return;
      this.hasTriggeredBurst = true;
      const isMobile = this.width < 600;

      // 1. Snowfall shower across viewport
      const topCount = isMobile ? 52 : 84;
      for (let i = 0; i < topCount; i++) {
        const startY = (Math.random() * -0.65 * this.height) - 10;
        const p = this.createParticle(startY);
        p.speedY = Math.random() * 2.4 + 1.4;
        p.speedX = (Math.random() - 0.5) * 2.2;
        p.rotationSpeed = (Math.random() - 0.5) * 3.2;
        this.particles.push(p);
      }

      // 2. 360-degree radial snowflake flurry bursting from the wax seal
      const seal = document.getElementById('wax-seal-btn');
      let originX = this.width / 2;
      let originY = this.height / 2;
      if (seal) {
        const rect = seal.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          originX = rect.left + rect.width / 2;
          originY = rect.top + rect.height / 2;
        }
      }

      const ringCount = isMobile ? 34 : 54;
      for (let j = 0; j < ringCount; j++) {
        const p = this.createParticle(originY);
        p.x = originX + (Math.random() - 0.5) * 60;
        p.y = originY + (Math.random() - 0.5) * 45;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4.2 + 1.8;
        p.speedX = Math.cos(angle) * speed;
        p.speedY = Math.sin(angle) * speed - 1.1;
        p.rotationSpeed = (Math.random() - 0.5) * 4.5;
        this.particles.push(p);
      }
    }

    start() {
      if (!this.canvas || !this.ctx || this.isRunning) return;
      this.isRunning = true;
      this.triggerCelebratoryBurst();
      this.animate();
    }

    animate() {
      if (!this.isRunning || !this.canvas || !this.ctx) return;
      this.ctx.clearRect(0, 0, this.width, this.height);
      const isMobile = this.width < 600;

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.time += p.swaySpeed;
        p.x += Math.sin(p.time) * (p.swayAmplitude * 0.036) + p.speedX * 0.45;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);

        this.ctx.fillStyle = p.color;
        this.ctx.strokeStyle = p.color;
        this.ctx.globalAlpha = p.opacity;
        this.ctx.shadowBlur = 7;
        this.ctx.shadowColor = 'rgba(72, 138, 199, 0.45)';

        drawCrystallineSnowflake(this.ctx, p.size, p.variant);

        this.ctx.restore();

        if (p.y > this.height + 30 || p.x < -40 || p.x > this.width + 40) {
          const targetContinuousCount = isMobile ? 34 : 56;
          if (this.particles.length > targetContinuousCount) {
            this.particles.splice(i, 1);
            i--;
          } else {
            this.particles[i] = this.createParticle(-25);
          }
        }
      }

      requestAnimationFrame(() => this.animate());
    }
  }

  const confettiPetalEngine = new WinterSnowflakeEngine('entry-canvas');

  // Helper to build a crisp inline SVG snowflake DOM element for bursts
  function createDomSnowflake(size, color) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.style.display = 'block';
    svg.style.filter = 'drop-shadow(0 2px 5px rgba(59, 119, 171, 0.42))';

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M12 1v22M4.2 5.5l15.6 13M19.8 5.5L4.2 18.5M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3.8 8.8l3.3-.6-.9-3.3M20.2 15.2l-3.3.6.9 3.3M20.2 8.8l-3.3-.6.9-3.3M3.8 15.2l3.3.6-.9 3.3');
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', '1.85');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('fill', 'none');
    svg.appendChild(path);
    return svg;
  }

  // DOM Snowflake Burst from Wax Seal
  function triggerSealConfetti() {
    const snowflakeColors = [
      '#ffffff', '#e3f1fc', '#9cc9ee', '#67a6db', '#dceefa', '#f5e4bd'
    ];
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;
    const seal = document.getElementById('wax-seal-btn');
    if (seal) {
      const rect = seal.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        originX = rect.left + rect.width / 2;
        originY = rect.top + rect.height / 2;
      }
    }

    const count = window.innerWidth < 600 ? 46 : 70;
    for (let i = 0; i < count; i++) {
      const size = Math.round(14 + Math.random() * 14);
      const color = snowflakeColors[Math.floor(Math.random() * snowflakeColors.length)];
      const conf = createDomSnowflake(size, color);
      conf.setAttribute('class', 'luxury-confetti-particle snowflake-confetti');
      conf.style.position = 'fixed';
      conf.style.zIndex = '99999';
      conf.style.left = (originX - size / 2) + 'px';
      conf.style.top = (originY - size / 2) + 'px';
      conf.style.pointerEvents = 'none';

      const angle = Math.random() * Math.PI * 2;
      const velocity = 6 + Math.random() * 15;
      let vx = Math.cos(angle) * velocity;
      let vy = Math.sin(angle) * velocity - 2.4;
      let rotation = Math.random() * 360;
      let rotSpeed = (Math.random() - 0.5) * 10;

      document.body.appendChild(conf);

      let posX = 0;
      let posY = 0;
      let opacity = 1;

      const startTime = performance.now();
      function stepAnim(now) {
        const elapsed = (now - startTime) / 1000;
        posX += vx * 0.985 + Math.sin(elapsed * 4 + i) * 0.35;
        posY += vy;
        vy += 0.24; // gentle winter snow float
        rotation += rotSpeed;
        opacity -= 0.011;

        conf.style.transform = `translate(${posX}px, ${posY}px) rotate(${rotation}deg) scale(${Math.max(0.2, 1 - elapsed * 0.16)})`;
        conf.style.opacity = Math.max(0, opacity);

        if (opacity > 0 && posY < window.innerHeight + 100) {
          requestAnimationFrame(stepAnim);
        } else {
          conf.remove();
        }
      }
      requestAnimationFrame(stepAnim);
    }
  }

  const overlay = document.getElementById('entry-popup-overlay');
  const envelope = document.getElementById('luxury-envelope');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  let envelopeOpened = false;

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    // Default to English upon opening the invite unless Spanish was explicitly chosen
    if (!userSelectedLang || currentLang !== 'es') {
      applyLanguage('en');
    }

    // 1. Open envelope flap and glide up invitation card
    if (overlay) {
      overlay.classList.add('is-opened');
    }
    if (envelope) {
      envelope.classList.add('is-opened');
    }

    // 2. Trigger rich celebratory confetti & petals explosion
    try {
      if (confettiPetalEngine && typeof confettiPetalEngine.start === 'function') {
        confettiPetalEngine.start();
      }
      triggerSealConfetti();
    } catch (err) {
      console.warn('[Confetti notice]:', err);
    }

    // 3. Start background music if available
    try {
      playAudio();
      if (expandAudioBarFn) {
        expandAudioBarFn();
      }
    } catch (err) {}

    // 4. Smoothly fade out envelope overlay and unveil main site (1500ms)
    setTimeout(() => {
      if (overlay) {
        overlay.classList.add('fade-out');
      }
      document.body.classList.add('site-entered');
      const themeMeta = document.getElementById('theme-color-meta') || document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', '#edf5fc');
      }
      document.documentElement.classList.add('site-entered');
      if (expandAudioBarFn) {
        expandAudioBarFn();
      }
      window.removeEventListener('wheel', blockScrollUntilEntered);
      window.removeEventListener('touchmove', blockScrollUntilEntered);
      window.removeEventListener('keydown', blockKeysUntilEntered);
      triggerScrollReveals();
    }, 1500);

    // 5. Final cleanup of overlay (2350ms)
    setTimeout(() => {
      if (overlay) {
        overlay.style.display = 'none';
        overlay.style.pointerEvents = 'none';
        overlay.setAttribute('aria-hidden', 'true');
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }
      void document.body.offsetHeight;
      window.dispatchEvent(new Event('resize'));
      setTimeout(() => {
        document.documentElement.style.scrollBehavior = '';
      }, 50);
    }, 2350);

    triggerScrollReveals();
  }

  if (waxSealBtn) {
    const handleSealOpen = (e) => {
      e.stopPropagation();
      openEnvelope();
    };
    waxSealBtn.addEventListener('click', handleSealOpen);
    waxSealBtn.addEventListener('touchend', (e) => {
      e.preventDefault();
      handleSealOpen(e);
    }, { passive: false });
  }

  if (envelope) {
    envelope.addEventListener('click', openEnvelope);
    envelope.addEventListener('touchend', (e) => {
      if (!envelopeOpened) {
        openEnvelope();
      }
    }, { passive: true });
    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────
     4. COUNTDOWN TIMER ENGINE (SATURDAY, DECEMBER 18, 2027 AT 3:00 PM)
     ───────────────────────────────────────────────────────────── */
  // JavaScript Date: Month is 0-indexed (0 = January)
  const TARGET_DATE = new Date(2027, 11, 18, 15, 0, 0).getTime();
  const AFTER_EVENT_MS = 10 * 60 * 60 * 1000;

  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');
  const numbersRow = document.querySelector('.pt-numbers-row');

  // Create message element once
  let cdMsgEl = document.getElementById('cd-message');
  if (!cdMsgEl) {
    cdMsgEl = document.createElement('p');
    cdMsgEl.id = 'cd-message';
    cdMsgEl.className = 'cd-special-message';
    cdMsgEl.style.display = 'none';
    if (numbersRow) numbersRow.parentNode.insertBefore(cdMsgEl, numbersRow);
  }

  function showNumbers() {
    if (numbersRow) numbersRow.style.display = '';
    cdMsgEl.style.display = 'none';
  }

  function showMessage(key) {
    if (numbersRow) numbersRow.style.display = 'none';
    const dict = translations[currentLang] || translations.es;
    cdMsgEl.textContent = dict[key] || '';
    cdMsgEl.style.display = '';
  }

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = TARGET_DATE - now;
    const days = diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;

    if (diff > 0 && days > 0) {
      showNumbers();
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs  = Math.floor((diff % (1000 * 60)) / 1000);
      if (elDays)  elDays.textContent  = String(days).padStart(2, '0');
      if (elHours) elHours.textContent = String(hours).padStart(2, '0');
      if (elMins)  elMins.textContent  = String(mins).padStart(2, '0');
      if (elSecs)  elSecs.textContent  = String(secs).padStart(2, '0');
    } else if (diff > 0 || -diff < AFTER_EVENT_MS) {
      showMessage('countdown-today');
    } else {
      showMessage('countdown-thankyou');
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ─────────────────────────────────────────────────────────────
     5. SCROLL REVEAL OBSERVER
     ───────────────────────────────────────────────────────────── */
  let scrollObserver = null;
  function triggerScrollReveals() {
    if (scrollObserver) {
      scrollObserver.disconnect();
    }
    scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.scroll-fade-in, .scroll-fade-scale').forEach(el => {
      scrollObserver.observe(el);
    });
  }

  if (document.body.classList.contains('site-entered')) {
    triggerScrollReveals();
  }

  /* ─────────────────────────────────────────────────────────────
     6. AMBIENT BOKEH BACKGROUND CANVAS
     ───────────────────────────────────────────────────────────── */
  const ambCanvas = document.getElementById('ambient-canvas');
  if (ambCanvas) {
    const ambCtx = ambCanvas.getContext('2d');
    let ambWidth = (ambCanvas.width = window.innerWidth);
    let ambHeight = (ambCanvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      ambWidth = ambCanvas.width = window.innerWidth;
      ambHeight = ambCanvas.height = window.innerHeight;
    });

    const snowflakes = [];
    const count = window.innerWidth < 600 ? 22 : 38;

    for (let i = 0; i < count; i++) {
      const r = Math.random();
      const particleColor = r > 0.4 ? '255, 255, 255' : (r > 0.15 ? '173, 214, 247' : '116, 174, 224');
      snowflakes.push({
        x: Math.random() * ambWidth,
        y: Math.random() * ambHeight,
        radius: Math.random() * 6 + 4.5,
        speedY: Math.random() * 0.42 + 0.22,
        speedX: (Math.random() - 0.5) * 0.22,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 0.8,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.018 + 0.008,
        variant: Math.floor(Math.random() * 3),
        baseAlpha: Math.random() * 0.35 + 0.45,
        color: particleColor
      });
    }

    function renderAmbientSnow() {
      if (!ambCanvas.isConnected) return;
      ambCtx.clearRect(0, 0, ambWidth, ambHeight);

      for (let i = 0; i < snowflakes.length; i++) {
        const s = snowflakes[i];
        s.swayPhase += s.swaySpeed;
        s.y += s.speedY;
        s.x += s.speedX + Math.sin(s.swayPhase) * 0.35;
        s.rotation += s.rotSpeed;

        if (s.y > ambHeight + 25) s.y = -25;
        if (s.x > ambWidth + 25) s.x = -25;
        if (s.x < -25) s.x = ambWidth + 25;

        const alpha = Math.max(0.25, Math.min(0.88, s.baseAlpha + Math.sin(s.swayPhase) * 0.12));

        ambCtx.save();
        ambCtx.translate(s.x, s.y);
        ambCtx.rotate((s.rotation * Math.PI) / 180);
        ambCtx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ambCtx.strokeStyle = `rgba(${s.color}, ${alpha})`;
        ambCtx.shadowBlur = 6;
        ambCtx.shadowColor = 'rgba(72, 138, 199, 0.38)';
        drawCrystallineSnowflake(ambCtx, s.radius, s.variant);
        ambCtx.restore();
      }

      requestAnimationFrame(renderAmbientSnow);
    }

    renderAmbientSnow();
  }

  /* ─────────────────────────────────────────────────────────────
     7. RSVP MODAL & SUBMISSION SYSTEM
     ───────────────────────────────────────────────────────────── */
  const rsvpModal = document.getElementById('rsvp-modal');
  const openModalBtn = document.getElementById('open-rsvp-modal-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const rsvpForm = document.getElementById('rsvp-form');
  const btnAccept = document.getElementById('btn-rsvp-accept');
  const btnDecline = document.getElementById('btn-rsvp-decline');
  const successAlert = document.getElementById('modal-success-alert');

  function openRsvpModal() {
    if (!rsvpModal) return;
    rsvpModal.classList.add('is-active');
    rsvpModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (successAlert) successAlert.hidden = true;
    const nameInput = document.getElementById('guest-fullname');
    if (nameInput) setTimeout(() => nameInput.focus(), 200);
  }

  function closeRsvpModal() {
    if (!rsvpModal) return;
    rsvpModal.classList.remove('is-active');
    rsvpModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  if (openModalBtn) openModalBtn.addEventListener('click', openRsvpModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeRsvpModal);

  if (rsvpModal) {
    rsvpModal.addEventListener('click', (e) => {
      if (e.target === rsvpModal) closeRsvpModal();
    });
  }

  async function processRsvp(isAttending) {
    const nameInput = document.getElementById('guest-fullname');
    const phoneInput = document.getElementById('guest-phone');
    const partySelect = document.getElementById('guest-party-size');

    const nameVal = nameInput ? nameInput.value.trim() : '';
    const phoneVal = phoneInput ? phoneInput.value.trim() : '';
    const partyVal = partySelect ? partySelect.value : (isAttending ? '1' : '0');

    if (!nameVal) {
      if (nameInput) {
        nameInput.focus();
        nameInput.classList.add('input-error');
        setTimeout(() => nameInput.classList.remove('input-error'), 1200);
      }
      return;
    }

    const payload = {
      eventSlug: EVENT_SLUG,
      clientName: CLIENT_NAME,
      clientEmail: CLIENT_EMAIL,
      submittedAt: new Date().toISOString(),
      fullname: nameVal,
      contact: phoneVal || 'Confirmed via Web',
      phone: phoneVal,
      email: '',
      attendance: isAttending ? 'Joyfully Accept' : 'Regretfully Decline',
      partySize: isAttending ? partyVal : '0',
      guests: isAttending ? partyVal : '0',
      notes: isAttending ? '' : 'Cannot attend',
      guestName: nameVal,
      name: nameVal,
      attendance_es: isAttending ? 'Sí, Asistirá' : 'No Podrá Asistir',
      attending: isAttending ? 'Yes' : 'No',
      wishes: '',
      song: '',
      message: ''
    };

    const targetBtn = isAttending ? btnAccept : btnDecline;
    const originalText = targetBtn ? targetBtn.innerHTML : '';

    if (btnAccept) btnAccept.disabled = true;
    if (btnDecline) btnDecline.disabled = true;

    if (targetBtn) {
      targetBtn.innerHTML = currentLang === 'en' ? '<span>Saving...</span>' : '<span>Guardando...</span>';
    }

    try {
      if (GOOGLE_SHEETS_RSVP_URL && GOOGLE_SHEETS_RSVP_URL.trim() !== '') {
        await fetch(GOOGLE_SHEETS_RSVP_URL.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify(payload)
        });
      }

      // Confetti celebration if attending
      if (isAttending) {
        triggerRsvpConfetti();
      }

      // Tailored feedback display
      if (successAlert) {
        const dict = translations[currentLang] || translations.es;
        const descP = successAlert.querySelector('p');
        if (descP) {
          descP.textContent = isAttending ? dict['modal-success-desc'] : dict['modal-decline-desc'];
        }
        if (isAttending) {
          successAlert.classList.remove('is-decline');
        } else {
          successAlert.classList.add('is-decline');
        }
        successAlert.hidden = false;
        if (rsvpForm) rsvpForm.reset();
      }

      if (targetBtn) {
        targetBtn.innerHTML = currentLang === 'en' ? '<span>✓ Saved!</span>' : '<span>✓ ¡Guardado!</span>';
      }
    } catch (err) {
      console.error('[RSVP Error]:', err);
      alert(currentLang === 'en'
        ? 'There was an issue saving your response. Please check your connection and try again.'
        : 'Hubo un problema al guardar su respuesta. Por favor verifique su conexión e intente nuevamente.');
      if (btnAccept) {
        btnAccept.disabled = false;
        if (!isAttending && originalText) btnAccept.innerHTML = translations[currentLang]?.['btn-accept'] || translations.es['btn-accept'];
      }
      if (btnDecline) {
        btnDecline.disabled = false;
        if (isAttending && originalText) btnDecline.innerHTML = translations[currentLang]?.['btn-decline'] || translations.es['btn-decline'];
      }
      if (targetBtn && originalText) {
        targetBtn.innerHTML = originalText;
      }
    }
  }

  if (btnAccept) {
    btnAccept.addEventListener('click', () => processRsvp(true));
  }

  if (btnDecline) {
    btnDecline.addEventListener('click', () => processRsvp(false));
  }

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      processRsvp(true);
    });
  }

  function triggerRsvpConfetti() {
    const snowflakeColors = [
      '#ffffff', '#e3f1fc', '#9cc9ee', '#5b9bd5', '#dceefa', '#f5e4bd'
    ];
    const count = window.innerWidth < 600 ? 48 : 72;
    for (let i = 0; i < count; i++) {
      const size = Math.round(14 + Math.random() * 14);
      const color = snowflakeColors[Math.floor(Math.random() * snowflakeColors.length)];
      const conf = createDomSnowflake(size, color);
      conf.setAttribute('class', 'luxury-confetti-particle snowflake-confetti');
      conf.style.position = 'fixed';
      conf.style.zIndex = '99999';
      conf.style.left = '50%';
      conf.style.top = '50%';
      conf.style.pointerEvents = 'none';

      const angle = Math.random() * Math.PI * 2;
      const velocity = 7 + Math.random() * 15;
      let vx = Math.cos(angle) * velocity;
      let vy = Math.sin(angle) * velocity - 2.2;
      let rotation = Math.random() * 360;
      const rotSpeed = (Math.random() - 0.5) * 9;

      document.body.appendChild(conf);

      let posX = 0;
      let posY = 0;
      let opacity = 1;

      const anim = setInterval(() => {
        posX += vx * 0.98;
        posY += vy;
        vy += 0.28; // gentle snow gravity
        rotation += rotSpeed;
        opacity -= 0.012;

        conf.style.transform = `translate(${posX}px, ${posY}px) rotate(${rotation}deg)`;
        conf.style.opacity = Math.max(0, opacity);

        if (opacity <= 0 || posY > window.innerHeight + 100) {
          clearInterval(anim);
          conf.remove();
        }
      }, 16);
    }
  }

  /* ─────────────────────────────────────────────────────────────
     COPY VENUE ADDRESS FUNCTIONALITY
     ───────────────────────────────────────────────────────────── */
  const copyBtn = document.getElementById('copy-address-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const address = copyBtn.getAttribute('data-address') || '3905 Club Rancho Dr, Palmdale, CA 93551';
      const textSpan = copyBtn.querySelector('.copy-btn-text');
      const isEs = document.documentElement.lang === 'es';

      const showSuccess = () => {
        copyBtn.classList.add('copied');
        if (textSpan) textSpan.textContent = isEs ? '¡COPIADO! ✓' : 'COPIED! ✓';
        setTimeout(() => {
          copyBtn.classList.remove('copied');
          if (textSpan) textSpan.textContent = isEs ? 'COPIAR DIRECCIÓN' : 'COPY ADDRESS';
        }, 2200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(showSuccess).catch(() => {
          // Fallback via textarea
          fallbackCopy(address, showSuccess);
        });
      } else {
        fallbackCopy(address, showSuccess);
      }
    });

    function fallbackCopy(text, cb) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
        cb();
      } catch (e) {}
      document.body.removeChild(ta);
    }
  }

});
