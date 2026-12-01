/* ==========================================================================
   Francis Xavier Mutyaba — Portfolio interactions
   Vanilla ES6+, zero dependencies.
   --------------------------------------------------------------------------
   1. Bootstrap & helpers
   2. Sticky header shadow
   3. Mobile navigation drawer
   4. Scroll-spy (active nav link)
   5. Reveal-on-scroll (cards, skill bars, timeline, milestones)
   6. Timeline scroll progress
   7. Project filters
   8. Copy-to-clipboard + toast
   9. Contact form validation
   10. Portrait fallback & footer year
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Bootstrap & helpers ------------------------------------------------ */
  // Flag JS so CSS only hides "reveal" content when it can be revealed again.
  document.documentElement.classList.add('js');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery = window.matchMedia('(max-width: 900px)');

  /* 2. Sticky header shadow ---------------------------------------------- */
  const header = $('.site-header');
  const onScrollHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* 3. Mobile navigation drawer ------------------------------------------ */
  const navToggle = $('.nav-toggle');
  const navMenu = $('#nav-menu');
  const navBackdrop = $('.nav-backdrop');
  const navLinks = $$('.nav-link');

  const setNav = (open, { returnFocus = false } = {}) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navMenu.classList.toggle('is-open', open);
    navBackdrop.hidden = !open;
    document.documentElement.classList.toggle('nav-open', open);

    if (open) {
      // Move focus into the drawer for keyboard users.
      navLinks[0]?.focus({ preventScroll: true });
    } else if (returnFocus) {
      navToggle.focus();
    }
  };
  const isNavOpen = () => navToggle.getAttribute('aria-expanded') === 'true';

  navToggle.addEventListener('click', () => setNav(!isNavOpen()));
  navBackdrop.addEventListener('click', () => setNav(false));
  navLinks.forEach((link) => link.addEventListener('click', () => { if (isNavOpen()) setNav(false); }));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isNavOpen()) setNav(false, { returnFocus: true });

    // Simple focus trap while the drawer is open.
    if (e.key === 'Tab' && isNavOpen()) {
      const focusables = [navToggle, ...navLinks];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Close the drawer if the viewport grows back to desktop.
  mobileQuery.addEventListener('change', (e) => { if (!e.matches && isNavOpen()) setNav(false); });

  /* 4. Scroll-spy -------------------------------------------------------- */
  const spySections = navLinks
    .map((link) => $(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const updateSpy = () => {
    const marker = window.scrollY + window.innerHeight * 0.35;
    let current = '';
    spySections.forEach((section) => {
      if (section.offsetTop <= marker) current = section.id;
    });
    // At the very bottom, highlight the last section (Contact).
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = spySections[spySections.length - 1]?.id ?? current;
    }
    setActiveLink(current);
  };

  let spyTicking = false;
  window.addEventListener('scroll', () => {
    if (spyTicking) return;
    spyTicking = true;
    requestAnimationFrame(() => { updateSpy(); spyTicking = false; });
  }, { passive: true });
  updateSpy();

  /* 5. Reveal-on-scroll -------------------------------------------------- */
  const revealTargets = $$('.reveal, .timeline-item');

  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* 6. Timeline scroll progress ----------------------------------------- */
  const timeline = $('#timeline');
  const timelineFill = $('.timeline-progress-fill');

  const updateTimeline = () => {
    if (!timeline || !timelineFill) return;
    const rect = timeline.getBoundingClientRect();
    const start = window.innerHeight * 0.75;        // fill begins when the top hits 75% of viewport
    const progressed = start - rect.top;
    const ratio = Math.min(Math.max(progressed / rect.height, 0), 1);
    timelineFill.style.setProperty('--progress', ratio.toFixed(3));
  };

  if (!prefersReducedMotion.matches) {
    let tlTicking = false;
    const onTimelineScroll = () => {
      if (tlTicking) return;
      tlTicking = true;
      requestAnimationFrame(() => { updateTimeline(); tlTicking = false; });
    };
    window.addEventListener('scroll', onTimelineScroll, { passive: true });
    window.addEventListener('resize', onTimelineScroll);
    updateTimeline();
  } else {
    timelineFill?.style.setProperty('--progress', '1');
  }

  /* 7. Project filters --------------------------------------------------- */
  const filterButtons = $$('.filter-btn');
  const projectCards = $$('.project-card');
  const filterStatus = $('#filter-status');
  const FADE_MS = prefersReducedMotion.matches ? 0 : 300;

  const applyFilter = (filter) => {
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    let visibleCount = 0;
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      if (show) visibleCount += 1;

      if (show) {
        card.classList.remove('is-hidden');
        // Next frame: fade/scale back in.
        requestAnimationFrame(() => card.classList.remove('is-hiding'));
      } else {
        card.classList.add('is-hiding');
        window.setTimeout(() => {
          // Only hide if it is still meant to be hidden (user may have re-clicked).
          if (card.classList.contains('is-hiding')) card.classList.add('is-hidden');
        }, FADE_MS);
      }
    });

    if (filterStatus) {
      filterStatus.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? '' : 's'}.`;
    }
  };

  filterButtons.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

  /* 8. Copy-to-clipboard + toast ---------------------------------------- */
  const toast = $('#toast');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };

  // Fallback for browsers/contexts without the async Clipboard API (e.g. http://).
  const legacyCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch { /* fall through */ }
    }
    return legacyCopy(text);
  };

  $$('.copy-btn').forEach((btn) => {
    const original = btn.textContent;
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy);
      if (ok) {
        btn.textContent = 'Copied!';
        btn.classList.add('is-copied');
        showToast('Email address copied to clipboard');
        window.setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('is-copied');
        }, 2000);
      } else {
        showToast('Copy failed. Please copy the address manually.');
      }
    });
  });

  /* 9. Contact form validation ------------------------------------------ */
  const form = $('#contact-form');
  const formStatus = $('#form-status');

  /*
   * To use a form service instead of mailto:, set FORM_ENDPOINT to your
   * Formspree / Web3Forms URL (e.g. 'https://formspree.io/f/xxxxxx').
   * When empty, the form opens the visitor's email app with the message prefilled.
   */
  const FORM_ENDPOINT = '';
  const RECIPIENT = 'Francisavier11@gmail.com';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'),
    email: (v) => {
      if (!v.trim()) return 'Please enter your email address.';
      return EMAIL_RE.test(v.trim()) ? '' : 'Please enter a valid email address, e.g. name@example.com.';
    },
    message: (v) => (v.trim().length >= 10 ? '' : 'Please add a few details (at least 10 characters).'),
  };

  const validateField = (field) => {
    const error = rules[field.name]?.(field.value) ?? '';
    const wrapper = field.closest('.field');
    const errorEl = $(`#${field.id}-err`);
    wrapper.classList.toggle('has-error', Boolean(error));
    field.setAttribute('aria-invalid', String(Boolean(error)));
    if (errorEl) errorEl.textContent = error;
    return !error;
  };

  const setStatus = (msg, type = '') => {
    formStatus.textContent = msg;
    formStatus.className = `form-status${type ? ` is-${type}` : ''}`;
  };

  if (form) {
    const fields = $$('input, textarea', form);

    // Validate on blur, and re-validate live once a field has shown an error.
    fields.forEach((field) => {
      field.addEventListener('blur', () => { if (field.value) validateField(field); });
      field.addEventListener('input', () => {
        if (field.closest('.field').classList.contains('has-error')) validateField(field);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const results = fields.map(validateField);
      if (results.includes(false)) {
        setStatus('Please fix the highlighted fields and try again.', 'error');
        fields[results.indexOf(false)].focus();
        return;
      }

      const data = Object.fromEntries(new FormData(form));
      const submitBtn = $('button[type="submit"]', form);

      if (FORM_ENDPOINT) {
        submitBtn.disabled = true;
        setStatus('Sending…');
        try {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          form.reset();
          setStatus('Thank you! Your message has been sent. I’ll reply soon.', 'success');
        } catch {
          setStatus(`Something went wrong. Please email me directly at ${RECIPIENT}.`, 'error');
        } finally {
          submitBtn.disabled = false;
        }
        return;
      }

      // mailto: fallback
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.name.trim()}`);
      const body = encodeURIComponent(
        `${data.message.trim()}\n\n— ${data.name.trim()}\n${data.email.trim()}`
      );
      window.location.href = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`;
      setStatus('Opening your email app… If nothing happens, email me directly at ' + RECIPIENT + '.', 'success');
      form.reset();
      fields.forEach((f) => f.removeAttribute('aria-invalid'));
    });
  }

  /* 10. Portrait fallback & footer year --------------------------------- */
  const portrait = $('#portrait-img');
  const markMissing = () => portrait.closest('.portrait-frame').classList.add('img-missing');
  if (portrait) {
    if (portrait.complete && portrait.naturalWidth === 0) markMissing();
    portrait.addEventListener('error', markMissing, { once: true });
  }

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
