'use strict';

// Navigation menu mobile toggle
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');

  navToggle.addEventListener('click', function() {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !expanded);
    navList.classList.toggle('open');
  });
  // close mobile nav when clicking outside
  document.body.addEventListener('click', function(e) {
    if (!navToggle.contains(e.target) && !navList.contains(e.target)) {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    }
  });
  // close mobile nav on link click
  navList.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    });
  });

  // Smooth-scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      const target = document.getElementById(link.getAttribute('href').replace('#',''));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth'});
        target.tabIndex = -1;
        target.focus({preventScroll:true});
      }
    });
  });

  // IntersectionObserver: fade-in animations on scroll
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    document.querySelectorAll('.fadein').forEach(section => {
      observer.observe(section);
    });
  } else {
    document.querySelectorAll('.fadein').forEach(e => e.classList.add('visible'));
  }

  // FAQ accordion accessible toggle
  const faqs = document.querySelectorAll('.faq__q');
  faqs.forEach(btn => {
    btn.addEventListener('click', function() {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      faqs.forEach(f => f !== btn ? f.setAttribute('aria-expanded', false) : null); // collapse others
      btn.setAttribute('aria-expanded', !expanded);
    });
  });

  // Contact form: basic validation, feedback (no submit to server)
  const form = document.querySelector('.kontakt__form');
  if (form) {
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      if (!name || !email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/)) {
        msg.textContent = 'Bitte Name und gültige E-Mail angeben.';
        msg.style.color = '#ab352f';
        return;
      }
      msg.textContent = 'Danke für deine Nachricht! Wir melden uns schnellstmöglich.';
      msg.style.color = '#2a8450';
      form.reset();
      setTimeout(() => msg.textContent = '', 4600);
    });
  }

  // Lang toggle placeholder (multi-language UX)
  const langToggles = document.querySelectorAll('.lang-toggle');
  langToggles.forEach(btn => btn.addEventListener('click', function(e){
    e.preventDefault();
    alert('English version coming soon!');
  }));

  // Hero background gentle gradient animation (if not reduced motion)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const hero = document.querySelector('.hero');
    let step = 0;
    setInterval(() => {
      step += 1;
      let hue1 = (40 + step/8)%360, hue2 = (58+step/13)%360;
      hero.style.background = `linear-gradient(120deg, hsl(${hue1}, 55%, 94%) 0%, hsl(${hue2},91%,96%) 90%)`;
    }, 220);
  }
});
