/* ============================================================
   main.js — Gracia-Khen Website Scripts
   Sections:
     1. Custom Cursor
     2. Navbar Scroll Effect
     3. Mobile Menu
     4. Counter Animation
     5. Scroll Reveal
     6. Testimonial Carousel
   ============================================================ */


/* ─── 1. CUSTOM CURSOR ─── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    setTimeout(() => {
      ring.style.left = e.clientX + 'px';
      ring.style.top  = e.clientY + 'px';
    }, 60);
  });

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '18px';
      cursor.style.height = '18px';
      ring.style.width    = '52px';
      ring.style.height   = '52px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '10px';
      cursor.style.height = '10px';
      ring.style.width    = '36px';
      ring.style.height   = '36px';
    });
  });
})();


/* ─── 2. NAVBAR SCROLL EFFECT ─── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
})();


/* ─── 3. MOBILE MENU ─── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Expose globally so inline onclick="closeMobile()" works
  window.closeMobile = function () {
    mobileMenu.classList.remove('open');
  };
})();


/* ─── 4. COUNTER ANIMATION ─── */
(function initCounters() {
  const counters = [
    { id: 'count1', target: 200, duration: 1800 },
    { id: 'count2', target: 50,  duration: 1400 },
    { id: 'count3', target: 15,  duration: 1600 },
  ];

  function animateCounter(el, target, duration) {
    let current = 0;
    const step  = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
        return;
      }
      el.textContent = Math.floor(current);
    }, 16);
  }

  const hero = document.getElementById('home');
  if (!hero) return;

  let started = false;
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      counters.forEach(({ id, target, duration }) => {
        const el = document.getElementById(id);
        if (el) animateCounter(el, target, duration);
      });
    }
  }, { threshold: 0.3 });

  observer.observe(hero);
})();


/* ─── 5. SCROLL REVEAL ─── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
})();


/* ─── 6. TESTIMONIAL CAROUSEL ─── */
(function initCarousel() {
  const track = document.getElementById('testimonialTrack');
  const btnPrev = document.getElementById('tPrev');
  const btnNext = document.getElementById('tNext');
  if (!track || !btnPrev || !btnNext) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total  = cards.length;
  let current  = 0;

  function getCardWidth() {
    // card width + gap (2rem = 32px)
    return cards[0].offsetWidth + 32;
  }

  function updateCarousel() {
    track.style.transform = `translateX(-${current * getCardWidth()}px)`;
  }

  btnNext.addEventListener('click', () => {
    current = (current + 1) % (total - 1);
    updateCarousel();
  });

  btnPrev.addEventListener('click', () => {
    current = Math.max(0, current - 1);
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
})();