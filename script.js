/**
 * Alwyn Roy — Portfolio Interactivity & Enhancements
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbarAndScrollTop();
  initMobileMenu();
  initScrollSpy();
  initRevealAnimations();
  initProjectFilters();
  initGitHubProfile();
  initContactForm();
  initCopyEmail();
});

/* --------------------------------------------------------------------------
   1. Dark / Light Theme Switcher (Dark primary)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const html = document.documentElement;
  const toggleBtns = document.querySelectorAll('[data-theme-toggle]');
  const STORAGE_KEY = 'alwyn-portfolio-theme';

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    html.classList.toggle('dark', isDark);
    localStorage.setItem(STORAGE_KEY, theme);

    toggleBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(!isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      const sunIcon = btn.querySelector('.icon-sun');
      const moonIcon = btn.querySelector('.icon-moon');
      if (sunIcon && moonIcon) {
        sunIcon.classList.toggle('hidden', !isDark);
        moonIcon.classList.toggle('hidden', isDark);
      }
    });
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTheme = html.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  });
}

/* --------------------------------------------------------------------------
   2. Navbar Scroll State & Scroll-to-Top Button
   -------------------------------------------------------------------------- */
function initNavbarAndScrollTop() {
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  function onScroll() {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', y > 24);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('show', y > 450);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   3. Responsive Mobile Navigation
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  const mobileLinks = mobileMenu.querySelectorAll('a');
  const iconOpen = menuBtn.querySelector('.menu-icon-open');
  const iconClose = menuBtn.querySelector('.menu-icon-close');

  function setMenuState(isOpen) {
    mobileMenu.classList.toggle('hidden', !isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
  }

  menuBtn.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
    setMenuState(!isCurrentlyOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenuState(false);
      menuBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Active Section Scroll Spy
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === activeId);
          });
        }
      });
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   5. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Interactive Project Filtering & Architecture Toggle
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-categories]');
  const countEl = document.getElementById('project-filter-count');

  if (!filterBtns.length || !projectCards.length) return;

  function applyFilter(category) {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const categories = (card.dataset.categories || '').split(',').map((c) => c.trim());
      const matches = category === 'all' || categories.includes(category);
      card.classList.toggle('hidden', !matches);
      if (matches) {
        visibleCount += 1;
        card.classList.add('visible');
      }
    });

    filterBtns.forEach((btn) => {
      const isActive = btn.dataset.filter === category;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (countEl) {
      countEl.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  });

  // Architecture / details toggle inside project cards
  document.querySelectorAll('[data-arch-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      panel.classList.toggle('hidden', isExpanded);
      const labelEl = btn.querySelector('.arch-toggle-label');
      if (labelEl) {
        labelEl.textContent = isExpanded ? 'View Architecture' : 'Hide Architecture';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. GitHub Profile Integration (with graceful fallback)
   -------------------------------------------------------------------------- */
async function initGitHubProfile() {
  const repoCountEl = document.getElementById('gh-repo-count');
  const reposListEl = document.getElementById('gh-repos-list');
  const statusEl = document.getElementById('gh-sync-status');

  if (!reposListEl) return;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/alwyn79', { headers: { Accept: 'application/vnd.github+json' } }),
      fetch('https://api.github.com/users/alwyn79/repos?per_page=10&sort=updated', {
        headers: { Accept: 'application/vnd.github+json' }
      })
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error('GitHub API unavailable');
    }

    const userData = await userRes.json();
    const reposData = await reposRes.json();

    if (repoCountEl && typeof userData.public_repos === 'number') {
      repoCountEl.textContent = `${userData.public_repos} Public Repositories`;
    }

    const highlightNames = ['myTerraformProjects', 'infopark-devops-scraper', 'php-watch-gitops', 'my-portfolio'];
    const sorted = Array.isArray(reposData)
      ? reposData
          .filter((r) => !r.fork)
          .sort((a, b) => {
            const aIdx = highlightNames.indexOf(a.name);
            const bIdx = highlightNames.indexOf(b.name);
            if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
            if (aIdx !== -1) return -1;
            if (bIdx !== -1) return 1;
            return new Date(b.updated_at) - new Date(a.updated_at);
          })
          .slice(0, 4)
      : [];

    if (sorted.length > 0) {
      reposListEl.innerHTML = sorted
        .map(
          (repo) => `
          <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer"
             class="elevated-card rounded-lg p-3.5 block hover:border-[var(--accent-primary-border)] transition-colors">
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="font-mono text-xs font-semibold text-[var(--accent-primary)] truncate">${escapeHtml(repo.name)}</span>
              ${repo.language ? `<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border-subtle)]">${escapeHtml(repo.language)}</span>` : ''}
            </div>
            <p class="text-xs text-[var(--text-secondary)] line-clamp-2">${escapeHtml(repo.description || 'Infrastructure & engineering repository on GitHub.')}</p>
          </a>
        `
        )
        .join('');
    }

    if (statusEl) {
      statusEl.textContent = 'Live via GitHub API';
    }
  } catch {
    // Keep static verified fallback already rendered in HTML
    if (statusEl) {
      statusEl.textContent = 'Verified Profile';
    }
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* --------------------------------------------------------------------------
   8. Contact Form Validation & Spam Protection
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const humanCheckInput = document.getElementById('contact-human');
  const honeypotInput = document.getElementById('contact-website');
  const statusBox = document.getElementById('contact-status');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (!input || !errEl) return;
    if (message) {
      input.classList.add('invalid');
      input.setAttribute('aria-invalid', 'true');
      errEl.textContent = message;
      errEl.classList.remove('hidden');
    } else {
      input.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
  }

  function validateForm() {
    let valid = true;

    const nameVal = (nameInput?.value || '').trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, 'err-name', 'Please enter your name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError(nameInput, 'err-name', '');
    }

    const emailVal = (emailInput?.value || '').trim();
    if (!emailRegex.test(emailVal)) {
      setFieldError(emailInput, 'err-email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, 'err-email', '');
    }

    const subjectVal = (subjectInput?.value || '').trim();
    if (subjectVal.length < 3) {
      setFieldError(subjectInput, 'err-subject', 'Please enter a brief subject.');
      valid = false;
    } else {
      setFieldError(subjectInput, 'err-subject', '');
    }

    const messageVal = (messageInput?.value || '').trim();
    if (messageVal.length < 15) {
      setFieldError(messageInput, 'err-message', 'Please enter a message (at least 15 characters).');
      valid = false;
    } else {
      setFieldError(messageInput, 'err-message', '');
    }

    const humanVal = (humanCheckInput?.value || '').trim();
    if (humanVal !== '7') {
      setFieldError(humanCheckInput, 'err-human', 'Please answer 3 + 4 = ? to verify you are human.');
      valid = false;
    } else {
      setFieldError(humanCheckInput, 'err-human', '');
    }

    return valid;
  }

  // Clear field errors on input
  [
    [nameInput, 'err-name'],
    [emailInput, 'err-email'],
    [subjectInput, 'err-subject'],
    [messageInput, 'err-message'],
    [humanCheckInput, 'err-human']
  ].forEach(([input, errId]) => {
    if (input) {
      input.addEventListener('input', () => setFieldError(input, errId, ''));
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Honeypot spam protection
    if (honeypotInput && honeypotInput.value.trim() !== '') {
      return;
    }

    if (!validateForm()) {
      if (statusBox) {
        statusBox.className = 'mt-4 p-3 rounded-lg text-xs font-mono bg-red-500/10 border border-red-500/30 text-red-400';
        statusBox.textContent = 'Please fix the highlighted fields before sending.';
        statusBox.classList.remove('hidden');
      }
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Open pre-filled mail client (reliable static-site delivery without exposing API keys)
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:alwynroy79@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    if (statusBox) {
      statusBox.className =
        'mt-4 p-3.5 rounded-lg text-xs font-mono bg-[var(--accent-primary-soft)] border border-[var(--accent-primary-border)] text-[var(--accent-primary)]';
      statusBox.textContent =
        'Validation passed! Your default email client has been opened with your message pre-filled. You can also email alwynroy79@gmail.com directly.';
      statusBox.classList.remove('hidden');
    }

    form.reset();
  });
}

/* --------------------------------------------------------------------------
   9. Copy Email Helper
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = 'alwynroy79@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      const label = copyBtn.querySelector('.copy-label');
      if (label) {
        const original = label.textContent;
        label.textContent = 'Copied!';
        setTimeout(() => {
          label.textContent = original;
        }, 2000);
      }
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  });
}
