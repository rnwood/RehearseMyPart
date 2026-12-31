// Which phone the site shows: the visitor's last choice, or a guess from the device they're using.
// Loaded in <head>, before the page is drawn, so the right pictures appear straight away.
(() => {
  const root = document.documentElement, key = 'phone';
  let saved = null;
  try { saved = localStorage.getItem(key); } catch (e) { /* Storage can be turned off; the switch still works. */ }

  function show(phone) {
    root.dataset.phone = phone;
    document.querySelectorAll('[data-phone-choice]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.phoneChoice === phone)));
  }

  show(saved === 'android' || saved === 'iphone' ? saved : /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? 'iphone' : 'android');

  document.addEventListener('DOMContentLoaded', () => show(root.dataset.phone));
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-phone-choice]');
    if (!button) return;
    // Pictures differ in height, so keep what's being read where it is.
    const reading = [...document.querySelectorAll('main h2, main h3, main figure, main p')].find(el => el.getBoundingClientRect().top > 90);
    const before = reading && reading.getBoundingClientRect().top;
    root.style.overflowAnchor = 'none'; // Some browsers would correct it a second time.
    show(button.dataset.phoneChoice);
    if (reading) window.scrollBy({ top: reading.getBoundingClientRect().top - before, behavior: 'instant' });
    requestAnimationFrame(() => requestAnimationFrame(() => { root.style.overflowAnchor = ''; }));
    try { localStorage.setItem(key, button.dataset.phoneChoice); } catch (e) { /* As above. */ }
  });
  // Another tab changed it.
  window.addEventListener('storage', event => { if (event.key === key && event.newValue) show(event.newValue); });
})();
