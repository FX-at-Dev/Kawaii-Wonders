/* ──────────────────────────────────────────
   KAWAII WONDERS — Main JavaScript
────────────────────────────────────────── */

// ── Cart State (persisted via sessionStorage) ──
let cartCount = parseInt(sessionStorage.getItem('kawaii_cart') || '0');

function updateCartUI() {
  const badges = document.querySelectorAll('#cartCount');
  badges.forEach(b => {
    b.textContent = cartCount;
    b.style.display = cartCount > 0 ? 'flex' : 'none';
  });
  sessionStorage.setItem('kawaii_cart', cartCount);
}

window.addToCart = function (btn, productName) {
  cartCount++;
  updateCartUI();

  // Animate button
  const original = btn.innerHTML;
  btn.innerHTML = '✅ Added!';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.disabled = false;
  }, 1400);

  // Wishlist heart toggle
  const card = btn.closest('.product-card');
  if (card) {
    const img = card.querySelector('img');
    if (img) {
      img.style.transform = 'scale(1.1)';
      setTimeout(() => img.style.transform = '', 300);
    }
  }

  showToast(`🛒 "${productName}" added to your cart!`);
};

// ── Toast ──
window.showToast = function (message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
};

// ── Wishlist hearts ──
document.querySelectorAll('.product-wishlist').forEach(btn => {
  btn.addEventListener('click', () => {
    const isActive = btn.textContent.trim() === '❤️';
    btn.textContent = isActive ? '🤍' : '❤️';
    btn.style.transform = 'scale(1.4)';
    setTimeout(() => btn.style.transform = '', 200);
  });
});

// ── Hamburger Menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.style.display !== 'none';
    mobileMenu.style.display = isOpen ? 'none' : 'flex';
    hamburger.querySelectorAll('span').forEach((s, i) => {
      if (!isOpen) {
        if (i === 0) { s.style.transform = 'rotate(45deg) translate(5px, 5px)'; }
        if (i === 1) { s.style.opacity = '0'; }
        if (i === 2) { s.style.transform = 'rotate(-45deg) translate(5px, -5px)'; }
      } else {
        s.style.transform = '';
        s.style.opacity = '';
      }
    });
  });
  // Close menu on link click
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.style.display = 'none';
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });
}

// ── Navbar scroll shadow ──
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 30px rgba(200,150,180,0.15)';
    } else {
      navbar.style.boxShadow = '0 2px 20px rgba(200,150,180,0.08)';
    }
  }, { passive: true });
}

// ── Intersection Observer — fade-in-up animation ──
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('anim-visible');
      // Stagger children
      const children = entry.target.querySelectorAll('.product-card, .category-card, .faq-item, .contact-detail-item, .trust-item');
      children.forEach((child, i) => {
        setTimeout(() => child.classList.add('anim-visible'), i * 80);
      });
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add initial hidden state & observe
const animTargets = [
  '.categories-grid', '.best-sellers-grid', '.shop-grid',
  '.trust-items', '.contact-grid', '.faq-grid', '.wholesale-inner',
  '.hero-content', '.hero-image-wrap', '.banner-cta .container'
];

animTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('anim-init');
    observer.observe(el);
  });
});

// Inject animation CSS dynamically
const styleEl = document.createElement('style');
styleEl.textContent = `
  .anim-init {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .anim-visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  .product-card.anim-init,
  .category-card.anim-init,
  .faq-item.anim-init,
  .contact-detail-item.anim-init,
  .trust-item.anim-init {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
`;
document.head.appendChild(styleEl);

// ── Price range label ──
const priceRange = document.getElementById('priceRange');
const priceMax = document.getElementById('priceMax');
if (priceRange && priceMax) {
  priceRange.addEventListener('input', () => {
    priceMax.textContent = '₹' + priceRange.value;
  });
}

// ── Sort selector ──
const sortSelect = document.querySelector('.sort-select');
if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    showToast('🔄 Products sorted by: ' + sortSelect.value.replace('Sort by: ', ''));
  });
}

// ── Cart button bounce ──
const cartBtn = document.getElementById('cartBtn');
if (cartBtn) {
  cartBtn.addEventListener('click', () => {
    cartBtn.style.transform = 'scale(1.25)';
    setTimeout(() => cartBtn.style.transform = '', 200);
    if (cartCount === 0) {
      showToast('🛒 Your cart is empty — start shopping! 🌸');
    } else {
      showToast(`🛒 You have ${cartCount} item${cartCount > 1 ? 's' : ''} in your cart!`);
    }
  });
}

// ── Init ──
updateCartUI();
console.log('✨ Kawaii Wonders loaded — spreading cuteness since 2025!');
