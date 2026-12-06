// ============================================================================
// Math Course ISIP 09.02.07 — Main JavaScript
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initScrollEffects();
  initActiveSidebar();
  initBackToTop();
});

// --- Mobile menu toggle ---
function initMobileMenu() {
  const btn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (!btn || !navLinks) return;

  btn.addEventListener('click', function() {
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? 'none' : 'flex';
    if (isOpen) {
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = '#ffffff';
      navLinks.style.padding = '1rem';
      navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      navLinks.style.gap = '1rem';
    }
  });

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(function(link) {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
      }
    });
  });
}

// --- Scroll effects: reveal on scroll ---
function initScrollEffects() {
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.course-card, .timeline-item, .section-title').forEach(function(el) {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// --- Active sidebar link highlighting ---
function initActiveSidebar() {
  const links = document.querySelectorAll('.sidebar a');
  if (!links.length) return;

  links.forEach(function(link) {
    link.addEventListener('click', function() {
      links.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

}

// Highlight active link based on current page URL
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
links.forEach(function(link) {
  const linkPage = link.getAttribute('href').split('/').pop() || 'index.html';
  if (currentPage === linkPage) {
    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  }
});

// Handle click to active link
links.forEach(function(link) {
  link.addEventListener('click', function() {
    links.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});
// --- Back to top button ---
function initBackToTop() {
  const btn = document.createElement('button');
  btn.innerHTML = '↑';
  btn.className = 'back-to-top';
  btn.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem; width: 48px; height: 48px;
    background: #2563eb; color: #fff; border: none; border-radius: 50%;
    font-size: 1.5rem; cursor: pointer; display: none; z-index: 100;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', function() {
    btn.style.display = window.scrollY > 300 ? 'flex' : 'none';
    btn.style.alignItems = 'center';
    btn.style.justifyContent = 'center';
  });

  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}