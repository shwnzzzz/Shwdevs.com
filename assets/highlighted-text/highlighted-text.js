(() => {
  const titles = [...document.querySelectorAll('[data-highlight-title]')];
  if (!titles.length) return;
  const show = title => title.classList.add('is-highlighted');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    titles.forEach(show);
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.intersectionRatio < .4) return;
      show(entry.target);
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: .4, rootMargin: '0px 0px -24px 0px' });
  titles.forEach(title => observer.observe(title));
})();
