// main.js
// Interactions UI globales

document.addEventListener('DOMContentLoaded', () => {
  // --- Menu Hamburger ---
  const hamburgerBtn = document.getElementById('hamburger');
  const mainNav = document.getElementById('main-nav');

  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener('click', () => {
      mainNav.classList.toggle('nav-open');
      // Animation basique de la croix pour le hamburger
      hamburgerBtn.classList.toggle('open');
    });
  }

  // --- Header au Scroll ---
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 20px rgba(13,43,107,0.12)';
      header.style.padding = '0';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
  });

  // --- Animation d'apparition au scroll (simple fallback si pas de lib type AOS) ---
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const checkFade = () => {
    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= windowHeight * 0.8) {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }
    });
  };

  // Init fade styles
  fadeElements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
  });

  window.addEventListener('scroll', checkFade);
  checkFade(); // Trigger au chargement
});

// Initialisation AOS
AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
