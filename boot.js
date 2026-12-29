// Keep every freshly opened page at its beginning, including restored tabs.
try { history.scrollRestoration = 'manual'; } catch (_) {}
try {
  if (sessionStorage.getItem('david-portfolio-intro-seen') === 'yes') {
    document.documentElement.classList.add('returning');
  }
} catch (_) {}
window.addEventListener('pageshow', () => {
  window.scrollTo(0, 0);
  requestAnimationFrame(() => window.scrollTo(0, 0));
});
