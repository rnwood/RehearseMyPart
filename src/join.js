// Hands a director's invite to the app. The code comes after the # so it never reaches a server, and this page sends it nowhere.
(() => {
  function show() {
    const code = location.hash.slice(1), whole = /^[\w-]{40,4000}$/.test(code);
    document.getElementById('join-ready').hidden = !whole;
    document.getElementById('join-missing').hidden = whole;
    if (!whole) return;
    document.getElementById('join-open').href = `rehearsemypart://join#${code}`;
    // A message asking everyone to check their version has its number in it.
    let version = 0;
    try { version = JSON.parse(atob(code.replace(/-/g, '+').replace(/_/g, '/'))).n; } catch (e) { /* the app will say what's wrong with it */ }
    if (!Number.isInteger(version) || version < 1) return;
    document.getElementById('join-title').textContent = 'Check your version.';
    document.getElementById('join-about').textContent = `Your director is on version ${version} of the script. Open this in RehearseMyPart to see whether you have it, and to get it if you don’t.`;
  }
  show();
  window.addEventListener('hashchange', show);
  document.getElementById('join-copy').addEventListener('click', async () => {
    const said = document.getElementById('join-copied');
    try { await navigator.clipboard.writeText(location.href); said.textContent = 'Copied. Now paste it into the app.'; }
    catch (e) { said.textContent = 'Your browser didn’t allow that. Copy the address at the top of this page instead.'; }
  });
})();
