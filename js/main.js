/* ==========================================================================
   Sri Varu & Co. — Landscape, Sitework & Utility Estimating (CSI Div 32 & 33)
   Interactive Behavior & Site Configuration
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Single-source contact configuration matching Page 8 of the Capability Statement.
   * Replace the bracketed placeholders with live contact details before publishing.
   */
  const SITE_CONFIG = {
    contactName: 'Durkesh',
    contactRole: 'Preconstruction Estimator',
    email: '[Insert email]',
    phone: '[Insert phone]',
    website: '[Insert website]'
  };

  function isConfigured(value) {
    return Boolean(value && !/^\[.*\]$/.test(value.trim()));
  }

  /* ------------------------------------------------------------------------
     1. Contact Config Binding
     ------------------------------------------------------------------------ */
  function applyContactConfig() {
    document.querySelectorAll('[data-config]').forEach((el) => {
      const key = el.getAttribute('data-config');
      const val = SITE_CONFIG[key];
      if (!val) return;

      if (key === 'email' && isConfigured(val)) {
        el.innerHTML = '';
        const link = document.createElement('a');
        link.className = 'contact-meta__link';
        link.href = `mailto:${val}`;
        link.textContent = val;
        el.appendChild(link);
      } else if (key === 'phone' && isConfigured(val)) {
        el.innerHTML = '';
        const link = document.createElement('a');
        link.className = 'contact-meta__link';
        link.href = `tel:${val.replace(/[^+\d]/g, '')}`;
        link.textContent = val;
        el.appendChild(link);
      } else if (key === 'website' && isConfigured(val)) {
        el.innerHTML = '';
        const link = document.createElement('a');
        link.className = 'contact-meta__link';
        link.href = val.startsWith('http') ? val : `https://${val}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = val;
        el.appendChild(link);
      } else {
        el.textContent = val;
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Scroll Progress Bar & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initHeaderAndNav() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!header || !toggle || !drawer) return;

    let ticking = false;
    const updateScrollUI = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      if (backToTop) {
        backToTop.classList.toggle('is-visible', window.scrollY > 420);
      }
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }
      ticking = false;
    };

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollUI);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScrollUI();

    function setDrawer(open) {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
      drawer.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setDrawer(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setDrawer(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        toggle.getAttribute('aria-expanded') === 'true' &&
        !header.contains(e.target)
      ) {
        setDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Scrollspy
     ------------------------------------------------------------------------ */
  function initScrollspy() {
    const navLinks = Array.from(
      document.querySelectorAll('.primary-nav__link, .mobile-drawer__link')
    );
    const sections = ['why-us', 'scope', 'services', 'platforms', 'workflow', 'engagement', 'sample-project']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Live US Central Time Overlap Indicator (2:30 AM – 11:30 AM CT)
     ------------------------------------------------------------------------ */
  function initCentralTimeStatus() {
    const badge = document.getElementById('ct-status-badge');
    const textEl = document.getElementById('ct-status-text');
    if (!badge || !textEl) return;

    function updateStatus() {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Chicago',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).formatToParts(now);

        const hour = parseInt(parts.find((p) => p.type === 'hour').value, 10) % 24;
        const minute = parseInt(parts.find((p) => p.type === 'minute').value, 10);
        const totalMinutes = hour * 60 + minute;

        const formattedCt = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Chicago',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(now);

        // Working hours from PDF: 2:30 AM (150 min) to 11:30 AM (690 min) US Central Time
        const isOverlap = totalMinutes >= 150 && totalMinutes < 690;

        if (isOverlap) {
          badge.classList.remove('is-standby');
          textEl.textContent = `Estimating team live now · ${formattedCt} CT (2:30 AM – 11:30 AM CT)`;
        } else {
          badge.classList.add('is-standby');
          textEl.textContent = `Now ${formattedCt} CT · 2:30 AM – 11:30 AM CT (adjustable morning to evening)`;
        }
      } catch (_err) {
        textEl.textContent = 'Team hours: 2:30 AM – 11:30 AM US Central Time';
      }
    }

    updateStatus();
    setInterval(updateStatus, 60000);
  }

  /* ------------------------------------------------------------------------
     5. Division 32 Scope Filter Tabs
     ------------------------------------------------------------------------ */
  function initScopeFilter() {
    const tabs = Array.from(document.querySelectorAll('.filter-tab[data-filter]'));
    const cards = Array.from(document.querySelectorAll('.scope-card[data-scope]'));
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-scope') === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.remove('is-entering');
            void card.offsetWidth;
            card.classList.add('is-entering');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive "What Helps Us Start Fast" Checklist + Progress Bar
     ------------------------------------------------------------------------ */
  function initReadinessChecklist() {
    const checklist = document.getElementById('readiness-checklist');
    const counter = document.getElementById('readiness-counter');
    const progressFill = document.getElementById('readiness-progress-fill');
    const attachBtn = document.getElementById('attach-checklist-btn');
    const notesField = document.getElementById('req-notes');
    const contactSection = document.getElementById('contact');
    if (!checklist || !counter) return;

    const boxes = Array.from(checklist.querySelectorAll('input[type="checkbox"]'));

    function refreshCounter() {
      const checkedCount = boxes.filter((b) => b.checked).length;
      const pct = boxes.length > 0 ? Math.round((checkedCount / boxes.length) * 100) : 0;
      counter.textContent = `${checkedCount} / ${boxes.length} items ready`;
      if (progressFill) {
        progressFill.style.width = `${pct}%`;
      }
      boxes.forEach((b) => {
        const label = b.closest('.check-option');
        if (label) label.classList.toggle('is-checked', b.checked);
      });
    }

    boxes.forEach((b) => b.addEventListener('change', refreshCounter));
    refreshCounter();

    if (attachBtn && notesField && contactSection) {
      attachBtn.addEventListener('click', () => {
        const selected = boxes.filter((b) => b.checked).map((b) => `- ${b.value}`);
        if (!selected.length) {
          attachBtn.textContent = 'Select at least 1 item above';
          setTimeout(() => {
            attachBtn.textContent = 'Include checked items in sample request';
          }, 2000);
          return;
        }

        const block = `Available materials:\n${selected.join('\n')}`;
        const existing = notesField.value.trim();
        if (!existing.includes('Available materials:')) {
          notesField.value = existing ? `${existing}\n\n${block}` : block;
        } else {
          notesField.value = existing.replace(/Available materials:[\s\S]*$/, block);
        }

        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => notesField.focus(), 450);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Engagement Model Selector -> Syncs with Sample Request Form
     ------------------------------------------------------------------------ */
  function initEngagementSelector() {
    const cards = Array.from(document.querySelectorAll('.engagement-card[data-engagement]'));
    const engagementSelect = document.getElementById('req-engagement');
    if (!cards.length || !engagementSelect) return;

    function syncCards(selectedValue) {
      cards.forEach((card) => {
        const val = card.getAttribute('data-engagement');
        const active = val === selectedValue;
        card.classList.toggle('is-selected', active);
        card.setAttribute('aria-pressed', String(active));
        const tag = card.querySelector('.engagement-card__tag');
        if (tag) {
          tag.textContent = active ? 'Selected for request ✓' : 'Select model →';
        }
      });
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const model = card.getAttribute('data-engagement');
        const alreadySelected = card.classList.contains('is-selected');
        const nextVal = alreadySelected ? 'Start with Free Sample Project' : model;
        engagementSelect.value = nextVal;
        syncCards(nextVal);
      });
    });

    engagementSelect.addEventListener('change', () => {
      syncCards(engagementSelect.value);
    });
  }

  /* ------------------------------------------------------------------------
     8. Sample Project / Discovery Call Form & Brief Generator
     ------------------------------------------------------------------------ */
  function initInquiryForm() {
    const form = document.getElementById('sample-request-form');
    const toggleBtns = Array.from(document.querySelectorAll('.inquiry-toggle__btn[data-inquiry-type]'));
    const typeInput = document.getElementById('inquiry-type');
    const submitBtn = document.getElementById('submit-inquiry-btn');
    const switchToCallBtn = document.getElementById('switch-to-call-btn');

    const briefBox = document.getElementById('brief-output');
    const briefText = document.getElementById('brief-output-text');
    const copyBtn = document.getElementById('copy-brief-btn');
    const mailtoBtn = document.getElementById('mailto-brief-btn');
    const editBtn = document.getElementById('edit-brief-btn');
    const noticeEl = document.getElementById('brief-output-notice');

    if (!form || !typeInput || !briefBox || !briefText) return;

    function setInquiryType(type) {
      typeInput.value = type;
      toggleBtns.forEach((btn) => {
        const active = btn.getAttribute('data-inquiry-type') === type;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (submitBtn) {
        submitBtn.textContent =
          type === 'Discovery Call' ? 'Prepare Call Request' : 'Prepare Sample Request';
      }
    }

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setInquiryType(btn.getAttribute('data-inquiry-type'));
      });
    });

    if (switchToCallBtn) {
      switchToCallBtn.addEventListener('click', () => {
        setInquiryType('Discovery Call');
        form.hidden = false;
        briefBox.classList.remove('is-visible');
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => document.getElementById('req-name')?.focus(), 450);
      });
    }

    function validateField(input, errId, checkFn) {
      const err = document.getElementById(errId);
      const valid = checkFn(input.value.trim());
      input.classList.toggle('is-invalid', !valid);
      if (err) err.classList.toggle('is-visible', !valid);
      return valid;
    }

    const nameEl = document.getElementById('req-name');
    const companyEl = document.getElementById('req-company');
    const emailEl = document.getElementById('req-email');
    const dueEl = document.getElementById('req-due');
    const scopeEl = document.getElementById('req-scope');
    const platformEl = document.getElementById('req-platform');
    const engagementEl = document.getElementById('req-engagement');
    const notesEl = document.getElementById('req-notes');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const okName = validateField(nameEl, 'err-name', (v) => v.length > 0);
      const okCompany = validateField(companyEl, 'err-company', (v) => v.length > 0);
      const okEmail = validateField(emailEl, 'err-email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));

      if (!okName || !okCompany || !okEmail) {
        return;
      }

      const inquiryType = typeInput.value;
      const dueDate = dueEl.value ? dueEl.value : 'Not specified';
      const engagement = engagementEl ? engagementEl.value : 'Start with Free Sample Project';
      const notes = notesEl.value.trim() || 'None provided';

      const summary = [
        `Sri Varu & Co. — ${inquiryType}`,
        `----------------------------------------`,
        `Attention: ${SITE_CONFIG.contactName} (${SITE_CONFIG.contactRole})`,
        `From: ${nameEl.value.trim()} — ${companyEl.value.trim()}`,
        `Work Email: ${emailEl.value.trim()}`,
        `Primary Division 32 & 33 Scope: ${scopeEl.value}`,
        `Preferred Platform: ${platformEl.value}`,
        `Engagement Preference: ${engagement}`,
        `Bid Due Date: ${dueDate}`,
        ``,
        `Project Notes:`,
        notes
      ].join('\n');

      briefText.value = summary;
      form.hidden = true;
      briefBox.classList.add('is-visible');

      const subject = encodeURIComponent(
        `[${inquiryType}] ${companyEl.value.trim()} — ${scopeEl.value}`
      );
      const body = encodeURIComponent(summary);

      if (mailtoBtn) {
        if (isConfigured(SITE_CONFIG.email)) {
          mailtoBtn.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
          if (noticeEl) {
            noticeEl.textContent = `Ready to send to ${SITE_CONFIG.contactName} at ${SITE_CONFIG.email}.`;
          }
        } else {
          mailtoBtn.href = `mailto:?subject=${subject}&body=${body}`;
          if (noticeEl) {
            noticeEl.textContent =
              'Direct email address is not configured yet. Copy the brief above or set SITE_CONFIG.email in js/main.js.';
          }
        }
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(briefText.value);
          copyBtn.textContent = 'Copied to Clipboard';
          setTimeout(() => {
            copyBtn.textContent = 'Copy Brief';
          }, 2200);
        } catch (_err) {
          briefText.select();
          document.execCommand('copy');
          copyBtn.textContent = 'Copied';
          setTimeout(() => {
            copyBtn.textContent = 'Copy Brief';
          }, 2200);
        }
      });
    }

    if (editBtn) {
      editBtn.addEventListener('click', () => {
        briefBox.classList.remove('is-visible');
        form.hidden = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Subtle sibling stagger for cards within the same container
    const siblingCounters = new Map();
    items.forEach((el) => {
      const parent = el.parentElement;
      const idx = siblingCounters.get(parent) || 0;
      siblingCounters.set(parent, idx + 1);
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 4) * 55}ms`);
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     10. Rising Lines Hero Background (Glowing Horizon + Rising Light Beams)
     ------------------------------------------------------------------------ */
  function initRisingLines() {
    const hero = document.getElementById('top');
    const canvas = document.getElementById('rising-lines-canvas');
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = [
      { r: 31, g: 104, b: 65 },   // Brand Emerald
      { r: 46, g: 133, b: 84 },   // Botanical Green
      { r: 74, g: 150, b: 102 },  // Sage Leaf
      { r: 155, g: 194, b: 80 }   // Soft Lime-Chartreuse Accent
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let beams = [];
    let tracks = [];
    let rafId = null;
    let isVisible = true;
    let lastTime = 0;
    let pointerX = -9999;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    function createBeam(randomStart) {
      const color = palette[Math.floor(Math.random() * palette.length)];
      const trackX = tracks.length
        ? tracks[Math.floor(Math.random() * tracks.length)]
        : Math.random() * width;
      const len = 70 + Math.random() * Math.min(180, height * 0.34);
      const speed = 42 + Math.random() * 88;
      const lineWidth = 1.2 + Math.random() * 1.4;
      const alpha = 0.28 + Math.random() * 0.42;
      const y = randomStart
        ? Math.random() * (height + len)
        : height + len * (0.2 + Math.random() * 0.9);
      return { x: trackX, y, len, speed, lineWidth, alpha, color };
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 640 ? 34 : 44;
      const count = Math.max(8, Math.floor(width / spacing));
      const offset = (width - (count - 1) * spacing) / 2;
      tracks = Array.from({ length: count }, (_, i) => offset + i * spacing);

      const beamCount = width < 640 ? 22 : 42;
      beams = Array.from({ length: beamCount }, () => createBeam(true));
    }

    function drawFrame(dt) {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural vertical guide tracks fading up from horizon
      const trackGrad = ctx.createLinearGradient(0, height, 0, 0);
      trackGrad.addColorStop(0, 'rgba(31, 104, 65, 0.14)');
      trackGrad.addColorStop(0.55, 'rgba(31, 104, 65, 0.045)');
      trackGrad.addColorStop(1, 'rgba(31, 104, 65, 0)');

      ctx.strokeStyle = trackGrad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < tracks.length; i += 1) {
        const tx = Math.round(tracks[i]) + 0.5;
        ctx.moveTo(tx, height);
        ctx.lineTo(tx, 0);
      }
      ctx.stroke();

      // Rising lines of light
      for (let i = 0; i < beams.length; i += 1) {
        const b = beams[i];
        if (dt > 0) {
          b.y -= b.speed * dt;
          if (b.y + b.len < -10) {
            beams[i] = createBeam(false);
            continue;
          }
        }

        const headY = b.y;
        const tailY = b.y + b.len;

        // Fade gently near top of hero and intensify slightly near pointer X
        const heightFade = Math.max(0, Math.min(1, headY / (height * 0.28)));
        const distX = Math.abs(b.x - pointerX);
        const pointerBoost = distX < 150 ? (1 - distX / 150) * 0.25 : 0;
        const peakAlpha = Math.min(0.85, (b.alpha + pointerBoost) * heightFade);
        if (peakAlpha <= 0.01) continue;

        const { r, g, b: bl } = b.color;
        const grad = ctx.createLinearGradient(b.x, headY, b.x, tailY);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${bl}, ${peakAlpha.toFixed(3)})`);
        grad.addColorStop(0.28, `rgba(${r}, ${g}, ${bl}, ${(peakAlpha * 0.55).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${bl}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = b.lineWidth;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.x, headY);
        ctx.lineTo(b.x, Math.min(height, tailY));
        ctx.stroke();

        // Subtle luminous head spark
        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${(peakAlpha * 0.95).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(b.x, headY, b.lineWidth * 0.95, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    resize();
    if (prefersReduced) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    let resizeTimer;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          resize();
          if (prefersReduced) drawFrame(0);
        }, 140);
      },
      { passive: true }
    );

    if ('IntersectionObserver' in window && !prefersReduced) {
      const visObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !rafId) {
              lastTime = 0;
              rafId = requestAnimationFrame(loop);
            }
          });
        },
        { threshold: 0.01 }
      );
      visObs.observe(hero);
    }

    if (finePointer && !prefersReduced) {
      hero.addEventListener(
        'pointermove',
        (e) => {
          const rect = hero.getBoundingClientRect();
          pointerX = e.clientX - rect.left;
        },
        { passive: true }
      );
      hero.addEventListener('pointerleave', () => {
        pointerX = -9999;
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. Subtle KPI Count-Up Animation
     ------------------------------------------------------------------------ */
  function initKpiCountUp() {
    const strip = document.querySelector('.kpi-strip');
    if (!strip || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cells = Array.from(strip.querySelectorAll('.kpi-cell__value'));
    const targets = cells
      .map((el) => {
        const raw = el.textContent.trim();
        const m = raw.match(/^(\$?)(\d+)(.*)$/);
        if (!m || raw.startsWith('ISO')) return null;
        return { el, prefix: m[1], end: parseInt(m[2], 10), suffix: m[3] };
      })
      .filter(Boolean);

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const duration = 680;
          const start = performance.now();

          function frame(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            targets.forEach((item) => {
              const current = Math.max(1, Math.round(item.end * eased));
              item.el.textContent = `${item.prefix}${current}${item.suffix}`;
            });
            if (t < 1) {
              requestAnimationFrame(frame);
            } else {
              targets.forEach((item) => {
                item.el.textContent = `${item.prefix}${item.end}${item.suffix}`;
              });
            }
          }

          requestAnimationFrame(frame);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(strip);
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    applyContactConfig();
    initHeaderAndNav();
    initScrollspy();
    initCentralTimeStatus();
    initScopeFilter();
    initReadinessChecklist();
    initEngagementSelector();
    initInquiryForm();
    initScrollReveal();
    initRisingLines();
    initKpiCountUp();
  });
})();

