// Dynamic copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Scroll-reveal animations using IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// Resume Modal controls
const resumeModal = document.getElementById('resumeModal');
const openResumeBtn = document.getElementById('openResumeModal');
const closeResumeBtn = document.getElementById('closeResumeModal');
const modalBackdrop = document.getElementById('modalBackdrop');

function toggleModal(open) {
  resumeModal.classList.toggle('open', open);
  resumeModal.setAttribute('aria-hidden', String(!open));
}

openResumeBtn.addEventListener('click', () => toggleModal(true));
closeResumeBtn.addEventListener('click', () => toggleModal(false));
modalBackdrop.addEventListener('click', () => toggleModal(false));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && resumeModal.classList.contains('open')) {
    toggleModal(false);
  }
});

// Contact form feedback
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  formStatus.textContent = `Thanks, ${name}! Your message has been noted. You can also reach out directly via LinkedIn.`;
  contactForm.reset();
});
