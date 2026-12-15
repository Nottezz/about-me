(() => {
  const site = document.querySelector('.site[data-ny-season="new-year"]');
  if (!site) return;

  const toggle = site.querySelector('.ny-snow-toggle');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = true;

  function updateSnowfall() {
    const active = enabled && !motion.matches;
    site.dataset.snow = active ? 'on' : 'off';
    toggle.hidden = motion.matches;
    toggle.setAttribute('aria-pressed', String(active));
    toggle.title = active ? 'Остановить снегопад' : 'Включить снегопад';
  }

  toggle.addEventListener('click', () => {
    enabled = !enabled;
    updateSnowfall();
  });
  motion.addEventListener('change', updateSnowfall);
  updateSnowfall();
})();
