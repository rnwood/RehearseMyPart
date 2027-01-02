// Hands a director's invite to the app. The code comes after the # so it never reaches a server, and this page sends it nowhere.
(() => {
  function show() {
    const code = location.hash.slice(1), whole = /^[\w-]{40,4000}$/.test(code);
    document.getElementById('join-ready').hidden = !whole;
    document.getElementById('join-missing').hidden = whole;
    if (whole) document.getElementById('join-open').href = `rehearsemypart://join#${code}`;
  }
  show();
  window.addEventListener('hashchange', show);
  document.getElementById('join-copy').addEventListener('click', async () => {
    const said = document.getElementById('join-copied');
    try { await navigator.clipboard.writeText(location.href); said.textContent = 'Copied. Now paste it into the app.'; }
    catch (e) { said.textContent = 'Your browser didn’t allow that. Copy the address at the top of this page instead.'; }
  });
})();
