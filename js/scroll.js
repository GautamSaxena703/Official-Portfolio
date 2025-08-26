// scroll.js
// Handles smooth scrolling and section fade-in animation

document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll for anchor links (with offset for sticky navbar)
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        e.preventDefault();
        const navbarHeight = document.getElementById('navbar').offsetHeight || 0;
        const sectionTop = targetSection.getBoundingClientRect().top + window.scrollY - navbarHeight + 1;
        window.scrollTo({ top: sectionTop, behavior: 'smooth' });
      }
    });
  });

  // Section fade-in on scroll (if you use .section.visible in CSS)
  const sections = document.querySelectorAll('.section');
  function revealSections() {
    const triggerBottom = window.innerHeight * 0.92;
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < triggerBottom) {
        section.classList.add('visible');
      }
    });
  }
  revealSections();
  window.addEventListener('scroll', revealSections);
});
