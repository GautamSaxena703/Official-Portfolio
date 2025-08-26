// contact.js
// Handles contact form validation and user feedback

document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMessage');

  // Email validation regex (RFC-compliant)
  function isValidEmail(email) {
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    return emailRegex.test(email);
  }

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      formMsg.textContent = 'Please fill in all fields.';
      formMsg.style.color = '#d32f2f';
      return;
    }
    if (!isValidEmail(email)) {
      formMsg.textContent = 'Please enter a valid email address.';
      formMsg.style.color = '#d32f2f';
      return;
    }

    // Simulate successful submission (replace with AJAX/backend as needed)
    formMsg.textContent = 'Thank you for your message!';
    formMsg.style.color = '#00b894';
    contactForm.reset();
  });
});
