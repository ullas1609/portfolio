(function(){
  'use strict';

  const THEME_KEY = 'pf_theme';
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('nav-list');
  const progressFills = document.querySelectorAll('.progress-fill');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const yearSpan = document.getElementById('currentYear');


  if(yearSpan) yearSpan.textContent = new Date().getFullYear();


  function applyTheme(theme){
    if(theme === 'light'){
      document.body.classList.remove('theme-dark');
      document.body.classList.add('theme-light');
      if(themeToggle) { themeToggle.textContent = '🌞'; themeToggle.setAttribute('aria-pressed','true'); }
    } else {
      document.body.classList.remove('theme-light');
      document.body.classList.add('theme-dark');
      if(themeToggle) { themeToggle.textContent = '🌙'; themeToggle.setAttribute('aria-pressed','false'); }
    }
  }
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(saved);
  if(themeToggle){
    themeToggle.addEventListener('click', function(){
      const next = (localStorage.getItem(THEME_KEY) === 'dark') ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }


  if(navToggle && navList){
    navToggle.addEventListener('click', function(){
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      if(expanded){
        navList.style.display = 'none';
      } else {
        navList.style.display = 'flex';
        navList.style.flexDirection = 'column';
      }
    });

    navList.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if(window.innerWidth <= 760){
        navList.style.display = 'none';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }));
  }


  function setProgressWidths(){
    progressFills.forEach(el => {
      const target = parseInt(el.dataset.target || el.getAttribute('aria-valuenow') || 0, 10);
      const value = Number.isFinite(target) ? Math.max(0, Math.min(100, target)) : 0;
      if(!el.style.transition) el.style.transition = 'width 1s cubic-bezier(.2,.9,.2,1)';
      requestAnimationFrame(() => { el.style.width = value + '%'; });
    });
  }

  function animateSkillsOnView(){
    if(!progressFills || progressFills.length === 0) return;
    if(!('IntersectionObserver' in window)){
      window.addEventListener('load', () => setTimeout(setProgressWidths, 300));
      return;
    }


    const skillsSection = document.getElementById('skills') || document.querySelector('.skills-grid');
    if(!skillsSection){
      window.addEventListener('load', () => setTimeout(setProgressWidths, 300));
      return;
    }

 
    const rect = skillsSection.getBoundingClientRect();
    if(rect.top < window.innerHeight && rect.bottom >= 0){
      setProgressWidths();
      return;
    }

  
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          setProgressWidths();
          observer.disconnect(); 
        }
      });
    }, { root: null, rootMargin: '0px', threshold: 0.15 });

    io.observe(skillsSection);
  }

  if(document.readyState === 'complete' || document.readyState === 'interactive'){
    animateSkillsOnView();
  } else {
    document.addEventListener('DOMContentLoaded', animateSkillsOnView);
  }

  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = (contactForm.name && contactForm.name.value || '').trim();
      const email = (contactForm.email && contactForm.email.value || '').trim();
      const message = (contactForm.message && contactForm.message.value || '').trim();
      if(!name || !email || !message){
        if(formStatus) formStatus.textContent = 'Please fill all fields.';
        return;
      }
      if(formStatus) formStatus.textContent = 'Sending...';
      setTimeout(() => {
        if(formStatus) formStatus.textContent = 'Message sent — thank you! (client-side demo)';
        contactForm.reset();
      }, 700);
    });
  }

})();
