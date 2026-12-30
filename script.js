(() => {
  const dialog = document.getElementById('store-dialog');
  const title = document.getElementById('store-dialog-title');
  const text = document.getElementById('store-dialog-text');
  if (!dialog) return;

  const messages = {
    'App Store': 'RehearseMyPart for iPhone isn’t in the App Store yet. We’re finishing the app — check back soon for the launch link.',
    'Google Play': 'RehearseMyPart for Android isn’t on Google Play yet. We’re putting the finishing touches on it — check back soon for the launch link.'
  };

  function showComingSoon(store) {
    title.textContent = 'Coming soon';
    text.textContent = messages[store] || 'RehearseMyPart isn’t available in the app stores yet. Check back soon!';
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
