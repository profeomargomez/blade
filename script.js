// ============================================
// BLADE — Script de interactividad
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- SCROLL REVEAL ----
  const revealEls = document.querySelectorAll(
    '.ability-card, .video-card, .enemy-item, .ally-card, .weapon-item, .timeline-era, .comic-entry, .gallery-item'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ---- NAV SCROLL EFFECT ----
  const nav = document.querySelector('.main-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(3,0,0,0.97)';
      nav.style.borderBottomColor = 'rgba(204,0,0,0.5)';
    } else {
      nav.style.background = 'rgba(5,5,5,0.92)';
      nav.style.borderBottomColor = 'rgba(204,0,0,0.3)';
    }
  });

  // ---- GALLERY FILTER ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = '';
          setTimeout(() => item.style.opacity = '1', 10);
        } else {
          item.style.opacity = '0';
          setTimeout(() => item.style.display = 'none', 300);
        }
      });
    });
  });

  // ---- CURSOR GLOW (desktop) ----
  if (window.innerWidth > 768) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed; pointer-events: none; z-index: 9999;
      width: 300px; height: 300px; border-radius: 50%;
      background: radial-gradient(circle, rgba(180,0,0,0.06) 0%, transparent 70%);
      transform: translate(-50%, -50%); transition: opacity 0.4s;
      top: -200px; left: -200px;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  // ---- HERO PARALLAX ----
  const heroGrid = document.querySelector('.hero-grid');
  if (heroGrid) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroGrid.style.transform = `translateY(${y * 0.3}px)`;
    });
  }

  // ---- BLOOD DRIP EFFECT on title hover ----
  const heroTitle = document.querySelector('.title-line1');
  if (heroTitle) {
    heroTitle.addEventListener('mouseenter', () => {
      heroTitle.style.textShadow = '0 0 80px rgba(204,0,0,0.8), 4px 4px 0 #8b0000, 0 20px 40px rgba(204,0,0,0.3)';
    });
    heroTitle.addEventListener('mouseleave', () => {
      heroTitle.style.textShadow = '0 0 60px rgba(204,0,0,0.4), 4px 4px 0 #8b0000';
    });
  }

  // ---- ABILITY CARD HOVER SOUND-LIKE EFFECT ----
  document.querySelectorAll('.ability-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
      card.style.transition = 'all 0.3s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // ---- ALLY CARD HOVER ----
  document.querySelectorAll('.ally-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.querySelector('.ally-initial').style.color = 'rgba(204,0,0,0.5)';
    });
    card.addEventListener('mouseleave', () => {
      card.querySelector('.ally-initial').style.color = 'rgba(204,0,0,0.2)';
    });
  });

  console.log('%c⚔️  BLADE — El Dhampiro Eterno ⚔️', 'color: #cc0000; font-family: monospace; font-size: 14px; font-weight: bold;');
  console.log('%cSitio de fans - Marvel Comics 1973', 'color: #555; font-family: monospace;');
});
