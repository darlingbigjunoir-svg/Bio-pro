/* ===== ACCORDION ===== */
function toggleAccordion(header) {
  const item = header.closest('.accordion-item');
  const body = item.querySelector('.accordion-body');
  const isOpen = item.classList.contains('active');

  // Close all open items
  document.querySelectorAll('.accordion-item.active').forEach(openItem => {
    openItem.classList.remove('active');
    openItem.querySelector('.accordion-body').classList.remove('open');
  });

  // Open clicked item if it wasn't already open
  if (!isOpen) {
    item.classList.add('active');
    body.classList.add('open');
  }
}

/* ===== NAV ACTIVE STATE ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== CONTACT FORM SUBMISSION ===== */
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = 'Sent! ✓ <span class="btn-pill-icon">→</span>';
    btn.style.background = 'var(--accent)';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      btn.style.color = '';
      form.reset();
    }, 3000);
  });
}

/* ===== SKILL BAR ANIMATION ON SCROLL ===== */
const skillFills = document.querySelectorAll('.skill-fill');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.style.width;
      fill.style.width = '0';
      requestAnimationFrame(() => {
        fill.style.transition = 'width 1s ease';
        fill.style.width = width;
      });
      observer.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => observer.observe(fill));