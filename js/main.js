(() => {
  // Sticky nav scroll effect
  const topbar = document.querySelector('.topbar');
  const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Dropdown navigation
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(drop => {
    const trigger = drop.querySelector('.dropdown-trigger');
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = drop.classList.contains('open');
      dropdowns.forEach(d => d.classList.remove('open'));
      if (!isOpen) drop.classList.add('open');
    });
  });
  document.addEventListener('click', () => dropdowns.forEach(d => d.classList.remove('open')));
})();
