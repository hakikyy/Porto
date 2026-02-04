// Scroll Animation with Intersection Observer
const scrollAnimationInit = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add animation class
        entry.target.classList.add('animate-in');
        // Optional: only animate once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Get all elements with animation attributes
  const animatedElements = document.querySelectorAll('[data-animate]');
  animatedElements.forEach(el => observer.observe(el));
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', scrollAnimationInit);
