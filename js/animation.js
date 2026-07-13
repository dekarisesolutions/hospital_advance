/**
 * Shiva Ji Hospital — Animation Engine (ES6)
 * Handles animated number counters, scroll reveals, and typing effects
 */

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  initScrollReveal();
});

/* =========================================
   1. ANIMATED STATISTICS COUNTERS
========================================= */
function initCounters() {
  const counters = document.querySelectorAll('.counter-val');
  const speed = 60; // smaller = faster

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetEl = entry.target;
        const targetNum = +targetEl.getAttribute('data-target');
        let count = 0;
        const inc = Math.ceil(targetNum / speed);

        const updateCount = () => {
          if (count < targetNum) {
            count += inc;
            if (count > targetNum) count = targetNum;
            targetEl.innerText = count.toLocaleString();
            setTimeout(updateCount, 25);
          } else {
            targetEl.innerText = targetNum.toLocaleString();
          }
        };

        updateCount();
        obs.unobserve(targetEl);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(counter => observer.observe(counter));
}

/* =========================================
   2. SCROLL REVEAL (IntersectionObserver)
========================================= */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}
