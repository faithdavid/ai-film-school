// ==========================================
// AI FILM SCHOOL - Main JavaScript
// Complete rewrite with search, progress tracking,
// keyboard shortcuts, toast system, and more.
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initFilterTabs();
  initSearch();
  initProgressTracking();
  initLessonBadges();
  initKeyboardShortcuts();
  initScrollAnimations();
  initContactForm();
  initSmoothScroll();
});

// ==========================================
// TOAST NOTIFICATION SYSTEM
// Shows a brief message at bottom-right
// and auto-dismisses after 2 seconds.
// Uses emerald theme.
// ==========================================
function showToast(message) {
  // Remove any existing toast
  const existing = document.getElementById('toast-notification');
  if (existing) existing.remove();

  // Create toast container if needed
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 10000;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    `;
    document.body.appendChild(container);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.id = 'toast-notification';
  toast.textContent = message;
  toast.style.cssText = `
    background: linear-gradient(135deg, #00b894, #008e72);
    color: #fff;
    padding: 12px 20px;
    border-radius: 10px;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 8px 32px rgba(0, 184, 148, 0.35), 0 2px 8px rgba(0, 0, 0, 0.3);
    pointer-events: auto;
    transform: translateY(20px);
    opacity: 0;
    transition: transform 0.3s ease, opacity 0.3s ease;
    max-width: 360px;
    line-height: 1.4;
  `;
  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  // Auto-dismiss after 2s
  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// ==========================================
// NAVBAR SCROLL EFFECT
// Glass nav effect on scroll
// ==========================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ==========================================
// MOBILE MENU TOGGLE
// With active nav item marking
// ==========================================
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
  });

  // Close menu when clicking a link
  menu.querySelectorAll('.nav-link, a[href]').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      toggle.classList.remove('open');
      menu.classList.remove('open');
    }
  });

  // Mark active nav item based on current page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  menu.querySelectorAll('.nav-link, a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === currentPath) {
      link.classList.add('active');
    }
  });
}

// ==========================================
// COURSE/ARTICLE FILTER TABS
// With smooth transitions
// ==========================================
function initFilterTabs() {
  const filterContainer = document.getElementById('filterTabs');
  if (!filterContainer) return;

  const tabs = filterContainer.querySelectorAll('.filter-tab');
  const grid = document.getElementById('courseGrid') || document.getElementById('articleGrid');
  if (!grid) return;

  const items = grid.querySelectorAll('[data-category]');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      items.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          // Show with smooth animation
          item.style.display = '';
          item.style.opacity = '0';
          item.style.transform = 'translateY(10px)';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          });
        } else {
          // Hide with smooth fade-out
          item.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
          item.style.opacity = '0';
          item.style.transform = 'translateY(5px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

// ==========================================
// SEARCH FUNCTIONALITY
// Filters course cards by title/description match
// ==========================================
function initSearch() {
  const searchInput = document.getElementById('courseSearch');
  if (!searchInput) return;

  // Find the relevant grid
  const grid = document.getElementById('courseGrid') || document.getElementById('articleGrid');
  if (!grid) return;

  const items = grid.querySelectorAll('[data-category]');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    items.forEach(item => {
      // Get the card title and description text
      const titleEl = item.querySelector('h3');
      const descEl = item.querySelector('p');
      const title = titleEl ? titleEl.textContent.toLowerCase() : '';
      const desc = descEl ? descEl.textContent.toLowerCase() : '';

      const matches = !query || title.includes(query) || desc.includes(query);

      if (matches) {
        item.style.display = '';
        item.style.opacity = '0';
        item.style.transform = 'translateY(10px)';
        requestAnimationFrame(() => {
          item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        });
      } else {
        item.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
        item.style.opacity = '0';
        item.style.transform = 'translateY(5px)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 200);
      }
    });

    // Update active filter tab to "all" when searching
    const activeTab = document.querySelector('#filterTabs .filter-tab.active');
    if (activeTab && activeTab.getAttribute('data-filter') !== 'all') {
      const allTab = document.querySelector('#filterTabs .filter-tab[data-filter="all"]');
      if (allTab) {
        document.querySelectorAll('#filterTabs .filter-tab').forEach(t => t.classList.remove('active'));
        allTab.classList.add('active');
      }
    }
  });
}

// ==========================================
// PROGRESS TRACKING VIA LOCALSTORAGE
// Mark current lesson page as visited
// Show completed status on lesson nav items
// ==========================================
function initProgressTracking() {
  // Get current page path relative to project root
  const pathParts = window.location.pathname.split('/');
  const currentPage = pathParts[pathParts.length - 1] || 'index.html';
  const currentDir = pathParts.length > 1 ? pathParts[pathParts.length - 2] : '';

  // Only track lesson pages (in /lessons/ directory)
  if (!currentPage.endsWith('.html') || currentDir !== 'lessons') return;

  // Get or initialize the visited lessons array
  let visited = [];
  try {
    const stored = localStorage.getItem('lessons_visited');
    visited = stored ? JSON.parse(stored) : [];
  } catch (e) {
    visited = [];
  }

  // Add current page if not already visited
  if (!visited.includes(currentPage)) {
    visited.push(currentPage);
    try {
      localStorage.setItem('lessons_visited', JSON.stringify(visited));
    } catch (e) {
      // localStorage may be full or unavailable
    }
  }

  // Update the sidebar lesson nav items with completion badges
  const navItems = document.querySelectorAll('.lesson-nav-item');
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (!href) return;

    // Extract the lesson page filename from href
    const lessonPage = href.split('/').pop();

    if (visited.includes(lessonPage)) {
      // Mark as completed
      item.classList.add('completed');

      // Add a "Completed" badge if the number span exists and isn't already a checkmark
      const numSpan = item.querySelector('.lesson-nav-number');
      if (numSpan && numSpan.textContent.trim() !== '\u2713') {
        // Keep the original number but add a small completed badge
        const existingBadge = item.querySelector('.completed-badge');
        if (!existingBadge) {
          const badge = document.createElement('span');
          badge.className = 'completed-badge';
          badge.textContent = '\u2713';
          badge.style.cssText = `
            color: #00b894;
            font-size: 12px;
            margin-left: auto;
            font-weight: 700;
          `;
          item.appendChild(badge);
        }
      }
    }
  });

  // Update progress bar if it exists
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    const totalItems = navItems.length;
    const completedCount = navItems.length - document.querySelectorAll('.lesson-nav-item:not(.completed)').length;
    if (totalItems > 0) {
      const pct = (completedCount / totalItems) * 100;
      progressBar.style.width = pct + '%';
    }
  }
}

// ==========================================
// LESSON BADGES (alt approach via DOM scan)
// Add "Completed" badge on any lesson nav items
// for pages in the visited list
// ==========================================
function initLessonBadges() {
  // Get visited lessons
  let visited = [];
  try {
    const stored = localStorage.getItem('lessons_visited');
    visited = stored ? JSON.parse(stored) : [];
  } catch (e) {
    return;
  }

  if (!visited.length) return;

  // Look for lesson nav items anywhere on the page
  document.querySelectorAll('.lesson-nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (!href) return;

    const lessonPage = href.split('/').pop();
    if (visited.includes(lessonPage)) {
      item.classList.add('completed');

      // Add completed badge if not the active item
      // (active item already has visual distinction)
      if (!item.classList.contains('active')) {
        const existingBadge = item.querySelector('.completed-badge');
        if (!existingBadge) {
          const badge = document.createElement('span');
          badge.className = 'completed-badge';
          badge.textContent = '\u2713';
          badge.style.cssText = `
            color: #00b894;
            font-size: 12px;
            margin-left: auto;
            font-weight: 700;
          `;
          item.appendChild(badge);
        }
      }
    }
  });
}

// ==========================================
// KEYBOARD SHORTCUTS
// '/' focuses search, 'n' next lesson,
// 'p' previous lesson, '?' shows help overlay
// ==========================================
function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ignore if user is typing in an input/textarea
    const tag = e.target.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) {
      // Allow '/' to focus search even from inputs
      if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        const searchInput = document.getElementById('courseSearch');
        if (searchInput) {
          e.preventDefault();
          searchInput.focus();
        }
      }
      return;
    }

    switch (e.key) {
      case '/':
        // Focus search bar
        e.preventDefault();
        const searchInput = document.getElementById('courseSearch');
        if (searchInput) {
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        break;

      case 'n':
        // Go to next lesson (find the "Next" link on a lesson page)
        e.preventDefault();
        const nextLinks = document.querySelectorAll('a[href*="lesson"]');
        // Find the most likely "next" link - look for Next button first
        const nextBtn = document.querySelector('.btn-emerald[href*="lesson"]');
        if (nextBtn) {
          window.location.href = nextBtn.getAttribute('href');
        } else {
          // Fallback: find lesson nav item after active one
          const activeItem = document.querySelector('.lesson-nav-item.active');
          if (activeItem) {
            const nextItem = activeItem.nextElementSibling;
            if (nextItem && nextItem.classList.contains('lesson-nav-item')) {
              window.location.href = nextItem.getAttribute('href');
            }
          }
        }
        break;

      case 'p':
        // Go to previous lesson
        e.preventDefault();
        const prevBtn = document.querySelector('.btn-outline[href*="lesson"]');
        if (prevBtn) {
          window.location.href = prevBtn.getAttribute('href');
        } else {
          // Fallback: find lesson nav item before active one
          const activeItem = document.querySelector('.lesson-nav-item.active');
          if (activeItem) {
            const prevItem = activeItem.previousElementSibling;
            if (prevItem && prevItem.classList.contains('lesson-nav-item')) {
              window.location.href = prevItem.getAttribute('href');
            }
          }
        }
        break;

      case '?':
        // Show shortcut help overlay
        e.preventDefault();
        showShortcutHelp();
        break;
    }
  });
}

// ==========================================
// SHORTCUT HELP OVERLAY
// Displays available keyboard shortcuts
// ==========================================
function showShortcutHelp() {
  // Remove existing overlay
  const existing = document.getElementById('shortcut-help-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'shortcut-help-overlay';
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.2s ease;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  `;

  const panel = document.createElement('div');
  panel.style.cssText = `
    background: #13131e;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 32px;
    max-width: 420px;
    width: 90%;
    box-shadow: 0 24px 80px rgba(0,0,0,0.6);
    color: #f0f0f5;
  `;

  panel.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <h2 style="font-size:18px;font-weight:700;margin:0;">Keyboard Shortcuts</h2>
      <button id="shortcut-help-close" style="background:none;border:none;color:#8888a0;cursor:pointer;font-size:20px;padding:4px;">✕</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:rgba(255,255,255,0.04);border-radius:8px;">
        <span style="font-size:14px;color:#8888a0;">Search courses</span>
        <kbd style="background:#0d0d15;border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:4px 10px;font-size:13px;font-weight:600;color:#00b894;">/</kbd>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:rgba(255,255,255,0.04);border-radius:8px;">
        <span style="font-size:14px;color:#8888a0;">Next lesson</span>
        <kbd style="background:#0d0d15;border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:4px 10px;font-size:13px;font-weight:600;color:#00b894;">n</kbd>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:rgba(255,255,255,0.04);border-radius:8px;">
        <span style="font-size:14px;color:#8888a0;">Previous lesson</span>
        <kbd style="background:#0d0d15;border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:4px 10px;font-size:13px;font-weight:600;color:#00b894;">p</kbd>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:rgba(255,255,255,0.04);border-radius:8px;">
        <span style="font-size:14px;color:#8888a0;">This help overlay</span>
        <kbd style="background:#0d0d15;border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:4px 10px;font-size:13px;font-weight:600;color:#00b894;">?</kbd>
      </div>
    </div>
    <p style="margin-top:20px;font-size:12px;color:#6b6b7a;text-align:center;">Press <kbd style="background:#0d0d15;border:1px solid rgba(255,255,255,0.1);border-radius:4px;padding:2px 6px;font-size:11px;">?</kbd> or click outside to close</p>
  `;

  overlay.appendChild(panel);
  document.body.appendChild(overlay);

  // Add fade-in animation
  const style = document.createElement('style');
  style.textContent = `@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`;
  document.head.appendChild(style);

  // Close handlers
  const closeBtn = document.getElementById('shortcut-help-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => overlay.remove());
  }
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  // Close on Escape
  const escHandler = (e) => {
    if (e.key === 'Escape') {
      overlay.remove();
      document.removeEventListener('keydown', escHandler);
    }
  };
  document.addEventListener('keydown', escHandler);
}

// ==========================================
// SCROLL ANIMATIONS (Intersection Observer)
// ==========================================
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger animation
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ==========================================
// CONTACT FORM HANDLING
// ==========================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      successMsg.style.display = 'block';
      form.reset();
      showToast('Message sent successfully!');
    }, 1500);
  });
}

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
