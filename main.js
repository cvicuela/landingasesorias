/* ============================================
   GRUPO ARO - Landing Page JavaScript
   Vanilla JS, no dependencies
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ------------------------------------------
  // Google Tag Manager dataLayer initialization
  // ------------------------------------------
  window.dataLayer = window.dataLayer || [];

  /**
   * Push a tracking event to dataLayer (GTM-ready).
   * Also serves as the single hook for any future
   * analytics integration.
   */
  function trackEvent(eventName, eventParams) {
    var payload = Object.assign({ event: eventName }, eventParams || {});
    window.dataLayer.push(payload);

    // --------------------------------------------------
    // META PIXEL (Facebook) — uncomment & configure:
    // if (typeof fbq === 'function') {
    //   fbq('trackCustom', eventName, eventParams);
    // }
    // --------------------------------------------------

    // --------------------------------------------------
    // GOOGLE ANALYTICS 4 (gtag) — uncomment & configure:
    // if (typeof gtag === 'function') {
    //   gtag('event', eventName, eventParams);
    // }
    // --------------------------------------------------
  }

  // ==========================================================================
  // 1. NAVBAR SCROLL EFFECT
  // ==========================================================================
  var navbar = document.querySelector('.navbar');

  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  // Run once on load in case page is already scrolled
  handleNavbarScroll();

  // ==========================================================================
  // 2. MOBILE NAV TOGGLE
  // ==========================================================================
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  function openMobileNav() {
    if (navLinks) navLinks.classList.add('active');
    if (navToggle) navToggle.classList.add('active');
  }

  function closeMobileNav() {
    if (navLinks) navLinks.classList.remove('active');
    if (navToggle) navToggle.classList.remove('active');
  }

  if (navToggle) {
    navToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = navLinks && navLinks.classList.contains('active');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  // Close mobile menu when a nav link is clicked
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMobileNav();
      });
    });
  }

  // Close mobile menu when clicking outside (overlay behaviour)
  document.addEventListener('click', function (e) {
    if (!navLinks || !navLinks.classList.contains('active')) return;
    var clickedInsideNav = navLinks.contains(e.target);
    var clickedToggle = navToggle && navToggle.contains(e.target);
    if (!clickedInsideNav && !clickedToggle) {
      closeMobileNav();
    }
  });

  // ==========================================================================
  // 3. FAQ ACCORDION
  // ==========================================================================
  var faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function (question) {
    question.addEventListener('click', function () {
      var parentItem = this.closest('.faq-item');
      if (!parentItem) return;

      var isActive = parentItem.classList.contains('active');
      var answer = parentItem.querySelector('.faq-answer');

      // Close all other FAQ items first (only one open at a time)
      document.querySelectorAll('.faq-item.active').forEach(function (openItem) {
        if (openItem !== parentItem) {
          openItem.classList.remove('active');
          var openAnswer = openItem.querySelector('.faq-answer');
          if (openAnswer) openAnswer.style.maxHeight = null;
        }
      });

      // Toggle the clicked item
      if (isActive) {
        parentItem.classList.remove('active');
        if (answer) answer.style.maxHeight = null;
      } else {
        parentItem.classList.add('active');
        if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ==========================================================================
  // 4. SCROLL ANIMATIONS (IntersectionObserver)
  // ==========================================================================
  var fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    var fadeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // Fallback: make everything visible immediately
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ==========================================================================
  // 5. SMOOTH SCROLL FOR ANCHOR LINKS
  // ==========================================================================
  var NAVBAR_OFFSET = 80;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      var targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - NAVBAR_OFFSET;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  // ==========================================================================
  // 6. CONVERSION TRACKING
  // ==========================================================================

  // --- WhatsApp click tracking ---
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackEvent('whatsapp_click', {
        event_category: 'engagement',
        event_label: this.href
      });
    });
  });

  // --- CTA button click tracking ---
  document.querySelectorAll('.btn-primary').forEach(function (btn) {
    btn.addEventListener('click', function () {
      trackEvent('cta_click', {
        event_category: 'engagement',
        event_label: this.textContent.trim()
      });
    });
  });

  // --- Form submission tracking ---
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function () {
      var formId = this.id || this.getAttribute('name') || 'unknown_form';
      trackEvent('form_submit', {
        event_category: 'conversion',
        event_label: formId
      });
    });
  });

  // ==========================================================================
  // 7. FORM ENHANCEMENT — loading state on submit
  // ==========================================================================
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function () {
      var submitBtn = this.querySelector('[type="submit"], button:not([type="button"])');
      if (!submitBtn) return;

      var originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      // Restore button after a short delay in case submission stays on page
      setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 3000);
    });
  });

});
