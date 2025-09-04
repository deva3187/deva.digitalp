// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form demo
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();
  formStatus.textContent = "✅ Message sent successfully! (Demo)";
  form.reset();
});
