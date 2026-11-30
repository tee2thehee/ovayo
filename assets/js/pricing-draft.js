(() => {
  const root = document.querySelector('.pricing-experience');
  if (!root) return;

  const categories = Array.from(root.querySelectorAll('.pricing-service-accordion'));
  const aliases = { '#one-time-pricing': 'pricing-launch', '#additional-services': 'pricing-other' };

  function openHashTarget() {
    const id = aliases[location.hash] || location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target || !root.contains(target)) return;
    const category = target.matches('.pricing-service-accordion')
      ? target : target.closest('.pricing-service-accordion');
    if (category) {
      categories.forEach(item => { item.open = item === category; });
      requestAnimationFrame(() => category.scrollIntoView({ block: 'start' }));
    } else if (aliases[location.hash]) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
  }

  // Keep the shared Home navigation accurate for the new pricing anchors.
  function syncPricingNavigation() {
    const pricingHash = location.hash === '#pricing' || location.hash.startsWith('#pricing-')
      || Object.hasOwn(aliases, location.hash);
    if (!pricingHash) return;
    const navigation = document.getElementById('navLinks');
    navigation?.querySelectorAll('a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === '#pricing' || href === 'index.html#pricing' || href === 'pricing.html') {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  openHashTarget();
  syncPricingNavigation();
  window.addEventListener('hashchange', () => {
    openHashTarget();
    syncPricingNavigation();
  });

  // Optional service context only when the existing inquiry has a compatible field.
  // No new fields, checkout actions, or submission endpoints are introduced.
  root.querySelectorAll('a[data-pricing-package]').forEach(link => {
    link.addEventListener('click', () => {
      const form = document.getElementById('leadForm');
      const field = form?.querySelector('[name="service"], [name="package"]');
      if (!field) return;
      const value = link.dataset.pricingPackage;
      if (field instanceof HTMLSelectElement) {
        const match = Array.from(field.options).find(option => option.value === value || option.text === value);
        if (match) field.value = match.value;
      } else if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.value = value;
      }
    });
  });
})();
