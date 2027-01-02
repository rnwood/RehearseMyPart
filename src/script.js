(() => {
  const dialog = document.getElementById('store-dialog');
  const title = document.getElementById('store-dialog-title');
  const text = document.getElementById('store-dialog-text');
  if (!dialog) return;

  const messages = {
    'App Store': 'RehearseMyPart isn’t in the App Store yet, but it’s nearly ready. Check back soon!',
    'Google Play': 'RehearseMyPart isn’t on Google Play yet, but it’s nearly ready. Check back soon!',
    'Microsoft Store': 'RehearseMyPart isn’t in the Microsoft Store yet, but it’s nearly ready. Check back soon!',
    'Mac App Store': 'RehearseMyPart isn’t in the Mac App Store yet, but it’s nearly ready. Check back soon!'
  };

  function showComingSoon(store) {
    title.textContent = 'Coming soon';
    text.textContent = messages[store] || 'RehearseMyPart isn’t out yet, but it’s nearly ready. Check back soon!';
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialog() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  document.querySelectorAll('[data-store]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      showComingSoon(button.dataset.store);
    });
  });

  dialog.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', closeDialog);
  });

  // Click on the dimmed area outside the card closes the dialog.
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeDialog();
  });
})();
