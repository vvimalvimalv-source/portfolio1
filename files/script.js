// Scroll-reveal for sections
const revealTargets = document.querySelectorAll('.section, .module, .project-card, .project-feature, .log-entry');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Respect reduced motion preference: skip animation setup entirely
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.style.transition = 'none';
  });
}

// Resume link placeholder notice
const resumeLink = document.getElementById('resume-link');
if (resumeLink) {
  resumeLink.addEventListener('click', (e) => {
    if (resumeLink.getAttribute('href') === '#') {
      e.preventDefault();
      alert('Add your résumé PDF to this folder and update the link in index.html (id="resume-link").');
    }
  });
}
