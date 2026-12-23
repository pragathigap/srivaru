/* ==========================================================================
   Sri Varu & Co. — Construction & Preconstruction Estimating (CSI Div 03–33)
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
    const sections = ['why-us', 'divisions', 'services', 'platforms', 'workflow', 'engagement', 'sample-project']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    // Only run single-page scrollspy when multiple sections are present on one page
    if (sections.length < 2 || !('IntersectionObserver' in window)) return;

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

    if (attachBtn) {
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
        if (notesField && contactSection) {
          const existing = notesField.value.trim();
          if (!existing.includes('Available materials:')) {
            notesField.value = existing ? `${existing}\n\n${block}` : block;
          } else {
            notesField.value = existing.replace(/Available materials:[\s\S]*$/, block);
          }
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => notesField.focus(), 450);
        } else {
          try {
            sessionStorage.setItem('srivaru_checklist', block);
          } catch (_err) {
            // Ignore storage errors in restricted contexts
          }
          window.location.href = 'sample-project.html#contact';
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Engagement Model Selector -> Syncs with Sample Request Form
     ------------------------------------------------------------------------ */
  function initEngagementSelector() {
    const cards = Array.from(document.querySelectorAll('.engagement-card[data-engagement]'));
    const engagementSelect = document.getElementById('req-engagement');
    if (!cards.length) return;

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

    try {
      const saved = sessionStorage.getItem('srivaru_engagement');
      if (saved) syncCards(saved);
    } catch (_err) {
      // Ignore storage errors
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const model = card.getAttribute('data-engagement');
        const alreadySelected = card.classList.contains('is-selected');
        const nextVal = alreadySelected ? 'Start with Free Sample Project' : model;
        if (engagementSelect) engagementSelect.value = nextVal;
        try {
          sessionStorage.setItem('srivaru_engagement', nextVal);
        } catch (_err) {
          // Ignore storage errors
        }
        syncCards(nextVal);
      });
    });

    if (engagementSelect) {
      engagementSelect.addEventListener('change', () => {
        syncCards(engagementSelect.value);
      });
    }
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

    const sampleOnlyFields = Array.from(form.querySelectorAll('[data-mode="sample"]'));
    const callOnlyFields = Array.from(form.querySelectorAll('[data-mode="call"]'));

    function setInquiryType(type) {
      typeInput.value = type;
      const isCall = type === 'Discovery Call';
      toggleBtns.forEach((btn) => {
        const active = btn.getAttribute('data-inquiry-type') === type;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      sampleOnlyFields.forEach((el) => {
        el.hidden = isCall;
      });
      callOnlyFields.forEach((el) => {
        el.hidden = !isCall;
      });
      if (submitBtn) {
        submitBtn.textContent = isCall ? 'Prepare Call Request' : 'Prepare Sample Request';
      }
    }

    setInquiryType(typeInput.value || 'Free Sample Project');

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
    const phoneEl = document.getElementById('req-phone');
    const dueEl = document.getElementById('req-due');
    const callDateEl = document.getElementById('req-call-date');
    const filesEl = document.getElementById('req-files');
    const filePreviewEl = document.getElementById('file-list-preview');
    const scopeEl = document.getElementById('req-scope');
    const platformEl = document.getElementById('req-platform');
    const engagementEl = document.getElementById('req-engagement');
    const notesEl = document.getElementById('req-notes');

    if (filesEl && filePreviewEl) {
      filesEl.addEventListener('change', () => {
        const files = Array.from(filesEl.files || []);
        filePreviewEl.textContent = files.length
          ? `Selected (${files.length}): ${files.map((f) => f.name).join(', ')}`
          : '';
      });
    }

    // Hydrate checklist items or engagement model carried over from other pages
    try {
      const savedEngagement = sessionStorage.getItem('srivaru_engagement');
      if (savedEngagement && engagementEl) {
        engagementEl.value = savedEngagement;
      }
      const savedService = sessionStorage.getItem('srivaru_service_note');
      if (savedService && notesEl && !notesEl.value.includes(savedService)) {
        notesEl.value = notesEl.value.trim()
          ? `${savedService}\n\n${notesEl.value.trim()}`
          : savedService;
        sessionStorage.removeItem('srivaru_service_note');
      }
      const savedChecklist = sessionStorage.getItem('srivaru_checklist');
      if (savedChecklist && notesEl && !notesEl.value.includes('Available materials:')) {
        notesEl.value = notesEl.value.trim()
          ? `${notesEl.value.trim()}\n\n${savedChecklist}`
          : savedChecklist;
      }
    } catch (_err) {
      // Ignore storage errors
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const inquiryType = typeInput.value;
      const isCall = inquiryType === 'Discovery Call';

      const okName = validateField(nameEl, 'err-name', (v) => v.length > 0);
      const okCompany = validateField(companyEl, 'err-company', (v) => v.length > 0);
      const okEmail = validateField(emailEl, 'err-email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      const okPhone = phoneEl ? validateField(phoneEl, 'err-phone', (v) => v.length >= 7) : true;
      const okCallDate = isCall && callDateEl ? validateField(callDateEl, 'err-call-date', (v) => v.length > 0) : true;

      if (!okName || !okCompany || !okEmail || !okPhone || !okCallDate) {
        return;
      }

      const engagement = engagementEl ? engagementEl.value : 'Start with Free Sample Project';
      const phoneVal = phoneEl ? phoneEl.value.trim() : 'Not provided';

      const lines = [
        `Sri Varu & Co. — ${inquiryType}`,
        `----------------------------------------`,
        `Attention: ${SITE_CONFIG.contactName} (${SITE_CONFIG.contactRole})`,
        `From: ${nameEl.value.trim()} — ${companyEl.value.trim()}`,
        `Work Email: ${emailEl.value.trim()}`,
        `Mobile Number: ${phoneVal}`,
        `Primary CSI Division: ${scopeEl.value}`,
        `Preferred Platform: ${platformEl.value}`,
        `Engagement Preference: ${engagement}`
      ];

      if (isCall) {
        lines.push(`Preferred Call Date: ${callDateEl && callDateEl.value ? callDateEl.value : 'Not specified'}`);
      } else {
        const dueDate = dueEl && dueEl.value ? dueEl.value : 'Not specified';
        const selectedFiles = filesEl && filesEl.files && filesEl.files.length
          ? Array.from(filesEl.files).map((f) => f.name).join(', ')
          : 'None selected';
        const notes = notesEl && notesEl.value.trim() ? notesEl.value.trim() : 'None provided';
        lines.push(`Bid Due Date: ${dueDate}`);
        lines.push(`Attached Files (attach when sending): ${selectedFiles}`);
        lines.push('', 'Project Notes:', notes);
      }

      const summary = lines.join('\n');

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
     10. Hero 5-Photo Seamless Auto-Scrolling Background Slider
     ------------------------------------------------------------------------ */
  function initHeroSlider() {
    const hero = document.getElementById('top');
    const slider = document.getElementById('hero-bg-slider');
    const track = document.getElementById('hero-bg-track');
    if (!hero || !track) return;

    const totalRealSlides = 5; // 5 photos + 1 cloned first slide for seamless loop
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Smooth GPU scroll-linked parallax + subtle zoom on hero background images
    if (slider) {
      let scrollTicking = false;
      const updateParallax = () => {
        const heroHeight = hero.offsetHeight || 1;
        const y = window.scrollY;
        if (y <= heroHeight + 80) {
          const progress = Math.min(1, Math.max(0, y / heroHeight));
          const offsetY = y * 0.26;
          const scale = 1 + progress * 0.08;
          slider.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        }
        scrollTicking = false;
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!scrollTicking) {
            requestAnimationFrame(updateParallax);
            scrollTicking = true;
          }
        },
        { passive: true }
      );
      updateParallax();
    }

    let index = 0;
    let timerId = null;
    let isHeroVisible = true;

    function goToNext() {
      index += 1;
      track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    }

    track.addEventListener('transitionend', () => {
      if (index >= totalRealSlides) {
        track.classList.add('is-resetting');
        index = 0;
        track.style.transform = 'translate3d(0, 0, 0)';
        void track.offsetWidth;
        track.classList.remove('is-resetting');
      }
    });

    function start() {
      if (timerId || !isHeroVisible || document.hidden) return;
      timerId = setInterval(goToNext, 4200);
    }

    function stop() {
      if (!timerId) return;
      clearInterval(timerId);
      timerId = null;
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isHeroVisible = entry.isIntersecting;
            if (isHeroVisible) start();
            else stop();
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(hero);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    start();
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
    initHeroSlider();
    initKpiCountUp();
  });
})();

