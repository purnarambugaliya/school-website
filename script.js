/* =========================================
   GREEN VALLEY SECONDARY SCHOOL
   Main JavaScript
   ========================================= */
   console.log("Website working");

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ---- PRELOADER ---- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hide'), 800);
  });

  /* ---- AOS INIT ---- */
  AOS.init({ duration: 700, once: true, offset: 80, easing: 'ease-out-cubic' });

  /* ---- NAVBAR SCROLL ---- */
  const mainNav = document.getElementById('mainNav');
  const onScroll = () => {
    mainNav.classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- ACTIVE NAV LINK ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navMenu .nav-link');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`#navMenu .nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => observer.observe(s));

  /* ---- SMOOTH SCROLL (close mobile menu) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      // Close mobile menu
      const bsCollapse = document.getElementById('navMenu');
      if (bsCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(bsCollapse).hide();
      }
      const offset = mainNav.offsetHeight + 8;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });

  /* ---- SCROLL TO TOP ---- */
  document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- DARK MODE TOGGLE ---- */
  const darkBtn = document.getElementById('darkModeToggle');
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('gv-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  darkBtn.innerHTML = savedTheme === 'dark' ? '<i class="fa fa-sun"></i>' : '<i class="fa fa-moon"></i>';

  darkBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('gv-theme', next);
    darkBtn.innerHTML = next === 'dark' ? '<i class="fa fa-sun"></i>' : '<i class="fa fa-moon"></i>';
  });

  /* ---- COUNTER ANIMATION ---- */
  const counters = document.querySelectorAll('.stat-num[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      const duration = 1800;
      const step = Math.ceil(duration / target);
      let current = 0;
      const timer = setInterval(() => {
        current += Math.ceil(target / 60);
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current.toLocaleString();
      }, step);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => countObserver.observe(c));

  /* ---- GALLERY FILTER ---- */
  const filterBtns = document.querySelectorAll('.gfilter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
          item.style.opacity = '0';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity .35s';
            item.style.opacity = '1';
          });
        } else {
          item.style.opacity = '0';
          setTimeout(() => { item.style.display = 'none'; }, 350);
        }
      });
    });
  });

  /* ---- GLIGHTBOX ---- */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({ selector: '.glightbox', touchNavigation: true, loop: true, openEffect: 'zoom', closeEffect: 'fade' });
  }

  /* ---- ADMISSION FORM ---- */
  const admissionForm = document.getElementById('admissionForm');
  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!admissionForm.checkValidity()) {
        admissionForm.querySelectorAll(':invalid').forEach(el => el.classList.add('is-invalid'));
        return;
      }
      // Simulate submission
      admissionForm.style.display = 'none';
      document.getElementById('formSuccess').classList.remove('d-none');
    });
    admissionForm.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('input', () => el.classList.remove('is-invalid'));
    });
  }

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fa fa-check me-2"></i> Message Sent!';
      btn.disabled = true;
      btn.style.background = 'linear-gradient(135deg, #2e7d52, #4caf76)';
      setTimeout(() => {
        btn.innerHTML = '<i class="fa fa-paper-plane me-2"></i> Send Message';
        btn.disabled = false;
        btn.style.background = '';
        contactForm.reset();
      }, 3500);
    });
  }

  /* ---- NEWSLETTER ---- */
  const newsletter = document.querySelector('.newsletter');
  if (newsletter) {
    newsletter.querySelector('button').addEventListener('click', () => {
      const input = newsletter.querySelector('input');
      if (input.value.trim()) {
        input.value = '';
        input.placeholder = 'Thank you for subscribing! ✓';
        setTimeout(() => { input.placeholder = 'Your email for updates'; }, 3000);
      }
    });
  }

  /* ---- HERO PARALLAX ---- */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY * 0.35;
        document.querySelectorAll('.carousel-item').forEach(el => {
          el.style.backgroundPositionY = `calc(50% + ${y}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ---- NAVBAR COLLAPSE CLOSE ON OUTSIDE CLICK ---- */
  document.addEventListener('click', (e) => {
    const navMenu = document.getElementById('navMenu');
    const toggler = document.querySelector('.navbar-toggler');
    if (navMenu.classList.contains('show') && !navMenu.contains(e.target) && !toggler.contains(e.target)) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });

});