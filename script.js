/**
 * ═════════════════════════════════════════════════════════════════════
 * DISEÑOS LUNA — DIGITAL INVITATIONS CONTROLLER
 * Transparent Navbar on Scroll & Ambient Hero Falling Petals
 * ═════════════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initFloatingChatMenu();
  initHeroPetals();
  initHeroFloatingShowcase();
  initScrollFadeIn();
});

/**
 * Transparent Navbar Controller:
 * Header is completely transparent at the top, and smoothly gains
 * solid background and border once scrolled past 30px.
 */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const updateHeader = () => {
    if (window.scrollY > 30) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader(); // Run on initial load
}

/**
 * Controls the Floating Expandable Contact Widget (Bottom Right)
 * Smoothly opens Instagram, Facebook, Email, and Close actions.
 */
function initFloatingChatMenu() {
  const wrapper = document.getElementById('floating-contact-menu');
  const bubble = document.getElementById('contact-fab-bubble');
  const dropdown = document.getElementById('contact-menu-dropdown');
  const backdrop = document.getElementById('contact-menu-backdrop');
  const closeBtnHeader = document.getElementById('contact-menu-close-btn');
  const closeBtnAction = document.getElementById('contact-action-close');

  if (!wrapper || !bubble) return;

  const openMenu = () => {
    wrapper.classList.add('is-open');
    bubble.setAttribute('aria-expanded', 'true');
    if (dropdown) dropdown.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('is-visible');
  };

  const closeMenu = () => {
    wrapper.classList.remove('is-open');
    bubble.setAttribute('aria-expanded', 'false');
    if (dropdown) dropdown.setAttribute('aria-hidden', 'true');
    if (backdrop) backdrop.classList.remove('is-visible');
  };

  const toggleMenu = (e) => {
    e.stopPropagation();
    if (wrapper.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  bubble.addEventListener('click', toggleMenu);
  if (closeBtnHeader) closeBtnHeader.addEventListener('click', closeMenu);
  if (closeBtnAction) closeBtnAction.addEventListener('click', closeMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wrapper.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/**
 * Falling Rose & Celebration Petals Engine for the Hero Section
 * Gentle, dreamy, romantic ambient falling petals.
 */
function initHeroPetals() {
  const canvas = document.getElementById('hero-petals-canvas');
  const heroSection = document.querySelector('.hero-section');
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = heroSection.offsetWidth);
  let height = (canvas.height = heroSection.offsetHeight);

  const resize = () => {
    width = canvas.width = heroSection.offsetWidth;
    height = canvas.height = heroSection.offsetHeight;
  };

  window.addEventListener('resize', resize);

  const colors = [
    'rgba(255, 255, 255, 0.90)', // crisp bridal white petal
    'rgba(247, 168, 190, 0.82)', // vibrant light pink petal
    'rgba(255, 190, 210, 0.75)', // delicate blush rose
    'rgba(254, 246, 248, 0.85)', // soft cream blossom
    'rgba(255, 220, 232, 0.70)'  // romantic pink flare
  ];

  const particles = [];
  const count = window.innerWidth < 600 ? 22 : 38;

  function createPetal(initialY = null) {
    return {
      x: Math.random() * width,
      y: initialY !== null ? initialY : Math.random() * height,
      size: Math.random() * 8 + 6,
      speedY: Math.random() * 1.1 + 0.6,
      speedX: Math.random() * 0.6 - 0.3,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      swayAngle: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.02 + 0.01,
      color: colors[Math.floor(Math.random() * colors.length)],
      flipSpeed: Math.random() * 0.025 + 0.01,
      flip: Math.random() * Math.PI
    };
  }

  for (let i = 0; i < count; i++) {
    particles.push(createPetal());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.y += p.speedY;
      p.swayAngle += p.swaySpeed;
      p.x += Math.sin(p.swayAngle) * 0.6 + p.speedX;
      p.rotation += p.rotSpeed;
      p.flip += p.flipSpeed;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(1, Math.cos(p.flip));

      ctx.fillStyle = p.color;
      ctx.beginPath();
      // Organic petal shape
      ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.85, 0, 0, Math.PI * 2);
      ctx.shadowBlur = 4;
      ctx.shadowColor = 'rgba(215, 165, 180, 0.2)';
      ctx.fill();

      ctx.restore();

      // Wrap around when reaching bottom of hero
      if (p.y > height + 20) {
        particles[i] = createPetal(-15);
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/**
 * Scroll-triggered fade-in animation controller.
 * Observes all elements with .scroll-fade-in and activates .is-visible
 * when scrolled into the viewport with smooth stagger timing.
 */
function initScrollFadeIn() {
  const fadeElements = document.querySelectorAll('.scroll-fade-in');
  if (!fadeElements.length) return;

  if (!('IntersectionObserver' in window)) {
    // Fallback if IntersectionObserver is not supported
    fadeElements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // Reveal once and keep visible
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  fadeElements.forEach(el => observer.observe(el));
}

/**
 * Floating Single-Focus Hero Showcase:
 * Smoothly crossfades between themed previews while floating gently.
 */
function initHeroFloatingShowcase() {
  const card = document.getElementById('hero-float-card');
  const slides = document.querySelectorAll('.hero-float-slide');
  const dots = document.querySelectorAll('.hero-float-dot');
  const labelEl = document.getElementById('hero-float-label');

  if (!card || !slides.length) return;

  let activeIndex = 0;
  let timer = null;

  const updateSlide = (idx) => {
    const nextIndex = (idx + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-leaving', i === activeIndex && nextIndex !== activeIndex);
      slide.classList.toggle('is-active', i === nextIndex);
    });
    activeIndex = nextIndex;
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeIndex));

    const currentSlide = slides[activeIndex];
    const href = currentSlide.getAttribute('data-href');
    const labelKey = currentSlide.getAttribute('data-label-key');
    const fallback = currentSlide.getAttribute('data-label-fallback') || '';

    if (href) card.setAttribute('href', href);
    if (labelEl) {
      if (labelKey) labelEl.setAttribute('data-i18n', labelKey);
      const translated = (window.DlTranslations && labelKey)
        ? window.DlTranslations.getTranslation(labelKey)
        : '';
      labelEl.textContent = translated || fallback;
    }
  };

  const startLoop = () => {
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
      updateSlide(activeIndex + 1);
    }, 4000);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-slide') || '0', 10);
      updateSlide(idx);
      startLoop();
    });
  });

  window.addEventListener('dl_language_changed', () => {
    updateSlide(activeIndex);
  });

  updateSlide(0);
  startLoop();
}

