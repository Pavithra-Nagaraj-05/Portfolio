// Intersection Observer for smooth reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('section, .about-content, .project-card, .contact-section p')
  .forEach((el) => observer.observe(el));
