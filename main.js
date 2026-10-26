// Import basic styles
import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // Header shadow on scroll
  const navbar = document.querySelector('.navbar');

  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Trigger on load

  // Scroll reveal (falls back to visible if motion is reduced or observer unsupported)
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  // Mobile menu
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const menuOverlay = document.querySelector('.menu-overlay');

  const setMenu = (open) => {
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    navLinks.classList.toggle('active', open);
    menuOverlay.classList.toggle('active', open);

    const icon = mobileMenuBtn.querySelector('i');
    icon.classList.toggle('ph-x', open);
    icon.classList.toggle('ph-list', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (mobileMenuBtn && navLinks && menuOverlay) {
    const isOpen = () => mobileMenuBtn.getAttribute('aria-expanded') === 'true';

    mobileMenuBtn.addEventListener('click', () => setMenu(!isOpen()));
    menuOverlay.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) {
        setMenu(false);
        mobileMenuBtn.focus();
      }
    });

    // Close menu when clicking any navigation link
    navLinks.querySelectorAll('a').forEach(item => {
      item.addEventListener('click', () => {
        if (isOpen()) setMenu(false);
      });
    });
  }

  // FAQ: keep only one answer open at a time
  const faqItems = document.querySelectorAll('.faq-list details');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach(other => { if (other !== item) other.open = false; });
      }
    });
  });
});
