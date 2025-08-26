// navbar.js
// Sticky navbar, active link highlighting, and responsive menu

document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links li a');

  // Sticky navbar effect (add .sticky class if needed for CSS)
  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }
  });

  // Highlight active nav link on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(section => {
      const sectionTop = section.offsetTop - (navbar.offsetHeight || 0) - 10;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // (Optional) Responsive hamburger menu logic can be added here if you implement a hamburger icon for mobile
});
