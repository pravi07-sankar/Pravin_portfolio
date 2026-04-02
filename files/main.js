/* ===========================
   PORTFOLIO — main.js
   Pravinkumar S Portfolio
   =========================== */

// ========================
// NAV SCROLL BEHAVIOR
// ========================
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

// ========================
// MOBILE MENU
// ========================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Animate bars to X
    const bars = hamburger.querySelectorAll('span');
    bars[0].style.transform = 'translateY(7px) rotate(45deg)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    closeMobileMenu();
  }
});

function closeMobileMenu() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
  const bars = hamburger.querySelectorAll('span');
  bars[0].style.transform = '';
  bars[1].style.opacity = '';
  bars[2].style.transform = '';
}

// ========================
// SCROLL REVEAL
// ========================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
      const index = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 120);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ========================
// SKILL BAR ANIMATION
// ========================
const skillFills = document.querySelectorAll('.skill-pill__fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Trigger width animation
      setTimeout(() => {
        entry.target.classList.add('animated');
      }, 200);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ========================
// SMOOTH ACTIVE NAV HIGHLIGHT
// ========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
}, { passive: true });

// ========================
// CONTACT FORM
// ========================
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate sending
  setTimeout(() => {
    btn.style.display = 'none';
    success.classList.add('show');
    e.target.reset();
    // Reset after 5s
    setTimeout(() => {
      success.classList.remove('show');
      btn.style.display = '';
      btn.textContent = 'Send Message →';
      btn.disabled = false;
    }, 5000);
  }, 1200);
}

// ========================
// RESUME DOWNLOAD
// ========================
function downloadResume() {
  // Create a simple placeholder PDF download
  const link = document.createElement('a');
  link.href = 'assets/Pravinkumar_S_Resume.pdf';
  link.download = 'Pravinkumar_S_Resume.pdf';
  link.click();
  // Show a toast notification
  showToast('Resume download started! 📄');
}

// ========================
// TOAST NOTIFICATION
// ========================
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    right: 32px;
    background: var(--bg-card);
    border: 1px solid var(--accent);
    color: var(--accent);
    padding: 12px 20px;
    border-radius: 8px;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    z-index: 999;
    animation: slideInToast 0.4s cubic-bezier(0.22,1,0.36,1) forwards;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  `;

  // Inject animation
  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `
      @keyframes slideInToast {
        from { opacity:0; transform:translateY(20px); }
        to { opacity:1; transform:translateY(0); }
      }
      @keyframes slideOutToast {
        from { opacity:1; transform:translateY(0); }
        to { opacity:0; transform:translateY(20px); }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutToast 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ========================
// CODE CARD TYPEWRITER EFFECT
// ========================
// Subtle cursor blink on code card
const codeCard = document.querySelector('.code-card__body pre code');
if (codeCard) {
  const cursor = document.createElement('span');
  cursor.style.cssText = `
    display: inline-block;
    width: 8px;
    height: 1.1em;
    background: var(--accent);
    margin-left: 2px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  `;

  const blinkStyle = document.createElement('style');
  blinkStyle.textContent = `
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
  `;
  document.head.appendChild(blinkStyle);
  codeCard.appendChild(cursor);
}

// ========================
// INIT: Trigger scroll once to set initial state
// ========================
window.dispatchEvent(new Event('scroll'));
