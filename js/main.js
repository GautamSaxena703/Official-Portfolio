// main.js
// Central initialization for the portfolio site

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

  // Contact form validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const formMsg = document.getElementById('formMessage');
      if (!name || !email || !message) {
        formMsg.textContent = 'Please fill in all fields.';
        formMsg.style.color = '#d32f2f';
        return;
      }
      // Simple email format check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formMsg.textContent = 'Please enter a valid email address.';
        formMsg.style.color = '#d32f2f';
        return;
      }
      // Simulate successful submission
      formMsg.textContent = 'Thank you for your message!';
      formMsg.style.color = '#00b894';
      contactForm.reset();
    });
  }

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
