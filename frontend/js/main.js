document.getElementById('footer-year').textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fades in cards as they scroll into view. Called again after projects/skills
// are injected dynamically, since they don't exist in the DOM at page load.
function observeReveal(selector) {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;

  if (prefersReducedMotion) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  els.forEach((el) => observer.observe(el));
}

window.observeReveal = observeReveal;

// Escapes text pulled from the API before it's dropped into innerHTML.
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}
window.escapeHtml = escapeHtml;
