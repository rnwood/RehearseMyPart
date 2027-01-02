// Which phone or computer the site shows, and at what size in the guide: the visitor's last choice, or a guess from the device they're using.
// People on a computer start with a phone, as that's where most will practise and it has every feature.
// Loaded in <head>, before the page is drawn, so the right pictures appear straight away.
(() => {
  const root = document.documentElement;
  const touch = matchMedia('(pointer: coarse)').matches;
  const choices = {
    phone: { all: ['android', 'iphone', 'windows', 'mac'], guess: () => /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? 'iphone' : 'android' },
    size: { all: ['phone', 'fold', 'tablet'], guess: () => touch && Math.min(screen.width, screen.height) >= 720 ? 'tablet' : 'phone' },
  };

  function show(kind, value) {
    root.dataset[kind] = value;
    document.querySelectorAll(`[data-${kind}-choice]`).forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset[`${kind}Choice`] === value)));
  }

  for (const [kind, { all, guess }] of Object.entries(choices)) {
    let saved = null;
    try { saved = localStorage.getItem(kind); } catch (e) { /* Storage can be turned off; the switches still work. */ }
    show(kind, all.includes(saved) ? saved : guess());
  }

  document.addEventListener('DOMContentLoaded', () => Object.keys(choices).forEach(kind => show(kind, root.dataset[kind])));
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-phone-choice], [data-size-choice]');
    if (!button) return;
    const kind = button.dataset.phoneChoice ? 'phone' : 'size', value = button.dataset[`${kind}Choice`];
    // Pictures differ in height, so keep what's being read, or the switch that was tapped, where it is.
    const reading = kind === 'size' ? button : [...document.querySelectorAll('main :is(h2, h3, figure, p):not(aside *)')].find(el => el.getBoundingClientRect().top > 90);
    const before = reading && reading.getBoundingClientRect().top;
    root.style.overflowAnchor = 'none'; // Some browsers would correct it a second time.
    show(kind, value);
    if (reading) window.scrollBy({ top: reading.getBoundingClientRect().top - before, behavior: 'instant' });
    requestAnimationFrame(() => requestAnimationFrame(() => { root.style.overflowAnchor = ''; }));
    try { localStorage.setItem(kind, value); } catch (e) { /* As above. */ }
  });
  // Another tab changed it.
  window.addEventListener('storage', event => { if (choices[event.key] && choices[event.key].all.includes(event.newValue)) show(event.key, event.newValue); });
})();
