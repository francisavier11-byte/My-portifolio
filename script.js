/* ==========================================================================
   Francis Xavier Mutyaba — Portfolio interactions (shared by every page)
   Vanilla ES6+, zero dependencies. Every feature checks that its elements
   exist, so the same file runs safely on all six pages.
   --------------------------------------------------------------------------
   1. Bootstrap & helpers
   2. Sticky header shadow
   3. Mobile navigation drawer
   4. Current-page link highlighting
   5. Reveal-on-scroll (cards, skill bars, timeline, milestones)
   6. Timeline scroll progress            (education.html)
   7. Project filters                     (projects.html)
   8. Copy-to-clipboard + toast           (contact.html)
   9. Contact form validation             (contact.html)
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
  if (header) {
    const onScrollHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScrollHeader();
    window.addEventListener('scroll', onScrollHeader, { passive: true });
  }

  /* 3. Mobile navigation drawer ------------------------------------------ */
  const navToggle = $('.nav-toggle');
  const navMenu = $('#nav-menu');
  const navBackdrop = $('.nav-backdrop');
  const navLinks = $$('.nav-link');

  if (navToggle && navMenu) {
    const isNavOpen = () => navToggle.getAttribute('aria-expanded') === 'true';

    const setNav = (open, { returnFocus = false } = {}) => {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      navMenu.classList.toggle('is-open', open);
      if (navBackdrop) navBackdrop.hidden = !open;
      // Lock page scroll on <html> (locking <body> would break position: sticky).
      document.documentElement.classList.toggle('nav-open', open);

      if (open) navLinks[0]?.focus({ preventScroll: true });
      else if (returnFocus) navToggle.focus();
    };

    navToggle.addEventListener('click', () => setNav(!isNavOpen()));
    navBackdrop?.addEventListener('click', () => setNav(false));
    // Links navigate to another page; close the drawer so it is not left open
    // when the browser restores this page from the back/forward cache.
    navLinks.forEach((link) => link.addEventListener('click', () => { if (isNavOpen()) setNav(false); }));
    window.addEventListener('pageshow', () => { if (isNavOpen()) setNav(false); });

    document.addEventListener('keydown', (e) => {
      if (!isNavOpen()) return;
      if (e.key === 'Escape') { setNav(false, { returnFocus: true }); return; }

      // Keep keyboard focus inside the open drawer.
      if (e.key === 'Tab') {
        const focusables = [navToggle, ...navLinks];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Close the drawer if the viewport grows back to desktop.
    mobileQuery.addEventListener('change', (e) => { if (!e.matches && isNavOpen()) setNav(false); });
  }

  /* 4. Current-page link highlighting ------------------------------------ */
  // Each page already marks its own link with aria-current="page" in the HTML.
  // This fallback covers URLs such as "/" or "/My-portifolio/" (no filename).
  if (!$('.nav-link[aria-current="page"]')) {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach((link) => {
      if (link.getAttribute('href') === file) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* 5. Reveal-on-scroll -------------------------------------------------- */
  const revealTargets = $$('.reveal, .timeline-item');

  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // If the page opens on a #hash (e.g. projects.html#cs50), reveal that target at once.
  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.classList.add('is-visible');
  }

  /* 6. Timeline scroll progress ----------------------------------------- */
  const timeline = $('#timeline');
  const timelineFill = $('.timeline-progress-fill');

  if (timeline && timelineFill) {
    const updateTimeline = () => {
      const rect = timeline.getBoundingClientRect();
      const start = window.innerHeight * 0.75; // fill starts when the top reaches 75% of the viewport
      const ratio = Math.min(Math.max((start - rect.top) / rect.height, 0), 1);
      timelineFill.style.setProperty('--progress', ratio.toFixed(3));
    };

    if (prefersReducedMotion.matches) {
      timelineFill.style.setProperty('--progress', '1');
    } else {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { updateTimeline(); ticking = false; });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      updateTimeline();
    }
  }

  /* 7. Project filters --------------------------------------------------- */
  const filterButtons = $$('.filter-btn');
  const filterableCards = $$('.project-card[data-category]');
  const filterStatus = $('#filter-status');

  if (filterButtons.length && filterableCards.length) {
    const FADE_MS = prefersReducedMotion.matches ? 0 : 300;

    const applyFilter = (filter) => {
      filterButtons.forEach((btn) => {
        const active = btn.dataset.filter === filter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      let visibleCount = 0;
      filterableCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category.split(' ').includes(filter);
        if (show) {
          visibleCount += 1;
          card.classList.remove('is-hidden');
          requestAnimationFrame(() => card.classList.remove('is-hiding'));
        } else {
          card.classList.add('is-hiding');
          window.setTimeout(() => {
            // Only hide if it is still meant to be hidden (user may have clicked again).
            if (card.classList.contains('is-hiding')) card.classList.add('is-hidden');
          }, FADE_MS);
        }
      });

      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? '' : 's'}.`;
      }
    };

    filterButtons.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));
  }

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

  // Fallback for contexts without the async Clipboard API (e.g. file:// or http://).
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

  if (form && formStatus) {
    const fields = $$('input, textarea', form);

    const validateField = (field) => {
      const error = rules[field.name]?.(field.value) ?? '';
      const errorEl = $(`#${field.id}-err`);
      field.closest('.field').classList.toggle('has-error', Boolean(error));
      field.setAttribute('aria-invalid', String(Boolean(error)));
      if (errorEl) errorEl.textContent = error;
      return !error;
    };

    const setStatus = (msg, type = '') => {
      formStatus.textContent = msg;
      formStatus.className = `form-status${type ? ` is-${type}` : ''}`;
    };

    // Validate on blur; re-validate live once a field has shown an error.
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
      const body = encodeURIComponent(`${data.message.trim()}\n\n— ${data.name.trim()}\n${data.email.trim()}`);
      window.location.href = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`;
      setStatus(`Opening your email app… If nothing happens, email me directly at ${RECIPIENT}.`, 'success');
      form.reset();
      fields.forEach((f) => f.removeAttribute('aria-invalid'));
    });
  }

  /* 10. Portrait fallback & footer year --------------------------------- */
  // Show the "FX" monogram if the portrait photo is missing.
  $$('.portrait-img').forEach((img) => {
    const markMissing = () => img.closest('.portrait-frame')?.classList.add('img-missing');
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener('error', markMissing, { once: true });
  });

  $$('.js-year').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
