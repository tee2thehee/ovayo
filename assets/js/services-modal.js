(() => {
  const dialogs = document.querySelectorAll('.service-dialog');
  if (!dialogs.length) return;

  function openDialog(id) {
    const dlg = document.getElementById(id);
    if (!dlg || dlg.open) return;
    dlg.showModal();
    document.documentElement.classList.add('modal-open');
  }

  document.querySelectorAll('[data-service-open]').forEach(card => {
    const open = () => openDialog(card.dataset.serviceOpen);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  dialogs.forEach(dlg => {
    dlg.addEventListener('click', e => {
      if (e.target === dlg || e.target.closest('[data-service-close]')) dlg.close();
    });
    dlg.addEventListener('close', () => {
      if (!document.querySelector('.service-dialog[open]')) {
        document.documentElement.classList.remove('modal-open');
      }
    });
  });
})();
