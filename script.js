// ============================================
// TASTY BEANS — JAVASCRIPT
// ============================================

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.style.boxShadow = '0 4px 24px rgba(59,30,8,.12)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// Hamburger menu (mobile)
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    navLinks.style.cssText = `
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 68px; left: 0; right: 0;
      background: rgba(253,246,238,.98);
      backdrop-filter: blur(12px);
      padding: 28px 24px 36px;
      border-bottom: 1px solid #e8d8c4;
      gap: 20px;
      z-index: 999;
    `;
    hamburger.innerHTML = '✕';
  } else {
    navLinks.style.cssText = '';
    hamburger.innerHTML = '&#9776;';
  }
});

// Close menu on nav link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    navLinks.style.cssText = '';
    hamburger.innerHTML = '&#9776;';
  });
});

// Coffee filter tabs
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.coffee-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;
    cards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn .3s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Add to cart feedback
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const original = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.style.background = '#3d6b4f';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 1800);
  });
});

// Contact form
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const submitBtn = form.querySelector('[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.style.display = 'none';
    successMsg.style.display = 'block';
    form.reset();
  }, 1200);
});

// Intersection observer — fade-in on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

const animatedEls = document.querySelectorAll(
  '.feature, .coffee-card, .plan-card, .testimonial-card, .contact-item'
);
animatedEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
