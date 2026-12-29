const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const intro = document.querySelector('.intro');
if (intro) {
  const isReturningHome = intro.classList.contains('home-intro') && document.documentElement.classList.contains('returning');
  const skip = intro.querySelector('.intro-skip');
  let ended = false;
  function finishIntro(fromSkip = false) {
    if (ended) return;
    ended = true;
    intro.classList.add('is-hidden');
    document.documentElement.classList.remove('intro-open');
    if (intro.classList.contains('home-intro')) {
      try { sessionStorage.setItem('david-portfolio-intro-seen', 'yes'); } catch (_) {}
    }
    window.scrollTo(0, 0);
    if (fromSkip) {
      try { document.querySelector('main').focus({preventScroll:true}); } catch (_) {}
      window.scrollTo(0, 0);
    }
  }
  if (reducedMotion.matches || isReturningHome) {
    finishIntro();
  } else {
    document.documentElement.classList.add('intro-open');
    skip?.addEventListener('click', () => finishIntro(true));
    intro.addEventListener('animationend', e => {
      if (e.target === intro && e.animationName === 'intro-exit') finishIntro();
    });
    setTimeout(finishIntro, intro.classList.contains('case-intro') ? 3500 : 5600);
  }
}

const fadeBlocks = document.querySelectorAll('.fade-block');
if (fadeBlocks.length && !reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('visible', entry.isIntersecting));
  }, {rootMargin:'-6% 0px -6% 0px', threshold:0.05});
  fadeBlocks.forEach(block => observer.observe(block));
  document.documentElement.classList.add('motion-ready');
  reducedMotion.addEventListener?.('change', e => {
    if (e.matches) document.documentElement.classList.remove('motion-ready');
  });
}

const lightbox = document.querySelector('#lightbox');
if (lightbox) {
  const image = document.querySelector('#lightbox-image');
  const caption = document.querySelector('#caption');
  const close = document.querySelector('#close');
  let lastFocus;
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus({preventScroll:true});
  }
  document.querySelectorAll('.zoom').forEach(button => button.addEventListener('click', () => {
    lastFocus = button;
    const source = button.querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    caption.textContent = button.dataset.caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    close.focus({preventScroll:true});
  }));
  close.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'Tab') { e.preventDefault(); close.focus({preventScroll:true}); }
  });
}
