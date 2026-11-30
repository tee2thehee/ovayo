(() => {
  const tabs = Array.from(document.querySelectorAll('.pp-tab'));
  const panels = Array.from(document.querySelectorAll('.pp-panel'));
  if (!tabs.length) return;
  const bar = document.getElementById('ppTabbar');

  function select(key, focus) {
    tabs.forEach(t => {
      const on = t.dataset.tab === key;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (on) {
        if (focus) t.focus();
        t.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    });
    panels.forEach(p => { p.hidden = p.id !== 'panel-' + key; });
  }

  function fromHash(scroll) {
    const id = location.hash.slice(1);
    if (!id) return false;
    const aliases = { 'pricing-other': 'pricing-social', 'additional-services': 'pricing-social', 'one-time-pricing': 'pricing-launch', 'pricing': null };
    const target = document.getElementById(id in aliases ? (aliases[id] || '') : id);
    const panel = target && target.closest('.pp-panel');
    if (!panel) return false;
    select(panel.id.replace('panel-', ''));
    if (scroll) requestAnimationFrame(() => {
      const top = (target.matches('.pp-card') ? target.closest('.pp-group') : target).getBoundingClientRect().top + scrollY - 76 - (bar ? bar.offsetHeight : 0) - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
    return true;
  }

  tabs.forEach((t, i) => {
    t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
    t.addEventListener('click', () => {
      select(t.dataset.tab);
      history.replaceState(null, '', '#' + t.dataset.tab);
    });
    t.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!k) return;
      e.preventDefault();
      select(tabs[(i + k + tabs.length) % tabs.length].dataset.tab, true);
    });
  });

  fromHash(true);
  addEventListener('hashchange', () => fromHash(true));
})();
