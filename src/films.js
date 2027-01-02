// The tutorial videos: each plays by itself, without sound, while it's the one being looked at, and its steps light up as it goes.
// Tap a step to go to that moment. Without this script they're ordinary videos with a play button.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const films = [...document.querySelectorAll('[data-film]')].map(box => {
    const film = { box, screens: [...box.querySelectorAll('.film-screen')], seen: 0, stopped: still.matches, relay: box.closest('[data-relay]') };
    film.steps = [...box.querySelectorAll('.film-step')].map((step, i) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'film-step'; button.append(...step.childNodes); step.replaceWith(button);
      button.addEventListener('click', () => { const v = video(film); film.stopped = false; choose(film); seek(v, starts(v)[i]); const at = film.box.querySelector('.film-screens').getBoundingClientRect(); if (at.top < 0 || at.bottom > innerHeight + 60) box.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' }); });
      return button;
    });
    const controls = document.createElement('div'); controls.className = 'film-controls';
    const play = document.createElement('button'), big = document.createElement('button');
    play.type = big.type = 'button'; play.className = 'film-play'; big.className = 'film-big'; big.setAttribute('aria-label', 'Full screen');
    play.addEventListener('click', () => toggle(film));
    big.addEventListener('click', () => { const v = video(film); film.stopped = false; choose(film); if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); });
    controls.append(play, big);
    film.play = play;
    // Beside the steps in the guide. On the website they go under the phone or window, so that they never cover the app.
    const label = box.querySelector('.film-label'), frame = box.closest('.mini-phone, .phone, .window');
    if (label) label.append(controls); else (frame || box).after(controls);
    for (const screen of film.screens) {
      const v = screen.querySelector('video');
      v.controls = false; v.muted = true; v.loop = !film.relay;
      v.addEventListener('click', () => { if (!document.fullscreenElement) toggle(film); });
      for (const e of ['play', 'pause', 'timeupdate', 'seeked']) v.addEventListener(e, () => draw(film));
      v.addEventListener('playing', () => screen.classList.add('started'));
      v.addEventListener('ended', () => { const group = films.filter(f => f.relay === film.relay && f.seen >= .6 && !f.stopped); choose(group[(group.indexOf(film) + 1) % group.length] || film, true); });
    }
    draw(film);
    return film;
  });
  if (!films.length) return;
  let current = null;

  /** The version for the device being shown. */
  function video(film) { return (film.screens.find(s => s.getClientRects().length) || film.screens[0]).querySelector('video'); }
  function starts(v) { return v.dataset.steps.split(' ').map(Number); }
  function seek(v, to) { if (v.readyState) v.currentTime = to; else v.addEventListener('loadedmetadata', () => { v.currentTime = to; }, { once: true }); }

  function choose(film, again) {
    for (const f of films) for (const s of f.screens) { const v = s.querySelector('video'); if ((f !== film || v !== video(film)) && !v.paused) v.pause(); }
    current = film;
    if (!film || film.stopped) return;
    const v = video(film);
    if (again) seek(v, 0);
    if (v.paused) v.play().catch(error => { if (error.name === 'NotAllowedError') { film.stopped = true; draw(film); } }); // Some phones don't let videos play by themselves when saving power.
  }

  function toggle(film) {
    const v = video(film);
    film.stopped = !v.paused;
    // Pausing one of a set pauses them all.
    if (film.relay) for (const f of films) if (f.relay === film.relay) f.stopped = film.stopped;
    if (film.stopped) v.pause(); else choose(film);
  }

  function draw(film) {
    const v = video(film), playing = !v.paused;
    film.box.classList.toggle('playing', playing);
    film.play.classList.toggle('pause', playing);
    film.play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    const at = starts(v), now = v.currentTime + .05, began = playing || now > .1;
    film.steps.forEach((step, i) => {
      const end = at[i + 1] || v.duration || at[i] + 5, on = began && now >= at[i] && now < end;
      step.classList.toggle('now', on);
      if (on) step.setAttribute('aria-current', 'step'); else step.removeAttribute('aria-current');
      step.style.setProperty('--done', on ? Math.min(1, (now - at[i]) / (end - at[i])).toFixed(3) : 0);
    });
  }

  /** Plays whichever is most in view, and nearest the middle if there's a tie. */
  function look() {
    if (document.fullscreenElement) return;
    const middle = innerHeight / 2;
    const score = f => { const r = f.box.getBoundingClientRect(); return Math.round(f.seen * 10) * 1e4 - Math.abs((r.top + r.bottom) / 2 - middle); };
    const inView = films.filter(f => f.seen >= .5 && !f.stopped);
    if (current && inView.includes(current) && (current.relay || current.seen > .9) && !video(current).paused) return;
    choose(inView.sort((a, b) => score(b) - score(a))[0] || null);
  }

  const watcher = new IntersectionObserver(entries => {
    for (const e of entries) {
      const film = films.find(f => f.box.querySelector('.film-screens') === e.target || f.box === e.target);
      // A tall one on a short screen can't all be in view, so filling most of the screen will do.
      film.seen = Math.max(e.intersectionRatio, e.intersectionRect.height / innerHeight > .7 ? 1 : 0);
    }
    look();
  }, { threshold: [0, .25, .5, .6, .75, .9, 1] });
  for (const f of films) watcher.observe(f.box.matches('.film-screens') ? f.box : f.box.querySelector('.film-screens'));

  // The switch at the top of the page shows another device's version.
  new MutationObserver(() => { if (current) { const film = current; film.screens.forEach(s => s.querySelector('video').pause()); choose(film); draw(film); } else films.forEach(draw); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-phone'] });
  still.addEventListener('change', () => { for (const f of films) f.stopped = still.matches; choose(null); look(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (current) video(current).pause(); } else look(); });
})();

// A link to a picture that's tucked away opens what it's in.
(() => {
  const open = () => {
    const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))), box = target && target.closest('details');
    if (box && !box.open) { box.open = true; target.scrollIntoView(); }
  };
  addEventListener('hashchange', open);
  open();
})();
