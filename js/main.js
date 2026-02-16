/* ========================================
   KLIKNI.MA — Main JavaScript
   Navigation, scroll effects, animations
   ======================================== */

(function() {
  'use strict';

  // ========== Navigation ==========
  var navbar = document.getElementById('navbar');
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');
  var navOverlay = document.getElementById('navOverlay');

  // Scroll: add scrolled class to navbar
  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('open');
      if (navOverlay) navOverlay.classList.toggle('active');

      // Toggle hamburger / close icon
      var isOpen = navLinks.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.innerHTML = isOpen
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
    });
  }

  // Close menu on overlay click
  if (navOverlay) {
    navOverlay.addEventListener('click', function() {
      navLinks.classList.remove('open');
      navOverlay.classList.remove('active');
      menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
    });
  }

  // Close menu on link click (mobile)
  var links = navLinks ? navLinks.querySelectorAll('a') : [];
  links.forEach(function(link) {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
      if (navOverlay) navOverlay.classList.remove('active');
      menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
    });
  });

  // ========== Scroll Animations ==========
  var animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-up, .scale-in');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements
    animatedElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // ========== Smooth Scroll for Anchor Links ==========
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ========== Hero Parallax (subtle) ==========
  var heroShapes = document.querySelectorAll('.hero-shape');
  if (heroShapes.length > 0) {
    window.addEventListener('scroll', function() {
      var scrolled = window.scrollY;
      heroShapes.forEach(function(shape, i) {
        var speed = 0.03 + (i * 0.015);
        shape.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
      });
    }, { passive: true });
  }

  // ========== Testimonials Carousel Dots ==========
  var track = document.querySelector('.testimonials-track');
  var dots = document.querySelectorAll('.testimonials-dots .dot');

  if (track && dots.length > 0) {
    var cards = track.querySelectorAll('.testimonial-card');

    dots.forEach(function(dot, index) {
      dot.addEventListener('click', function() {
        if (cards[index]) {
          cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        dots.forEach(function(d) { d.classList.remove('active'); });
        dot.classList.add('active');
      });
    });

    // Update dots on scroll
    track.addEventListener('scroll', function() {
      var scrollLeft = track.scrollLeft;
      var cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 1;
      var activeIndex = Math.round(scrollLeft / cardWidth);
      dots.forEach(function(d, i) {
        d.classList.toggle('active', i === activeIndex);
      });
    }, { passive: true });
  }

  // ========== Pricing Toggle ==========
  var billingToggle = document.getElementById('billingToggle');
  if (billingToggle) {
    var monthlyLabel = document.querySelector('.toggle-label.monthly');
    var annualLabel = document.querySelector('.toggle-label.annual');
    var monthlyPrices = document.querySelectorAll('.price-monthly');
    var annualPrices = document.querySelectorAll('.price-annual');

    billingToggle.addEventListener('click', function() {
      billingToggle.classList.toggle('active');
      var isAnnual = billingToggle.classList.contains('active');

      if (monthlyLabel) monthlyLabel.classList.toggle('active', !isAnnual);
      if (annualLabel) annualLabel.classList.toggle('active', isAnnual);

      monthlyPrices.forEach(function(el) {
        el.style.display = isAnnual ? 'none' : '';
      });
      annualPrices.forEach(function(el) {
        el.style.display = isAnnual ? '' : 'none';
      });
    });
  }

})();
