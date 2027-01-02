// Builds the website from src/ into _site/. Addresses stay as they've always been, such as docs/music.html.
import fs from 'node:fs';

const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** The width and height of a PNG, so that pages don't jump as pictures load. */
function size(file) { const b = Buffer.alloc(24), f = fs.openSync(file); fs.readSync(f, b, 0, 24, 0); fs.closeSync(f); return `width="${b.readUInt32BE(16)}" height="${b.readUInt32BE(20)}"`; }
const SIZES = [['phone', '', 'Phone', ''], ['fold', '-fold', 'Folding phone', ', on a half-open folding phone'], ['tablet', '-tablet', 'Tablet', ', on a tablet']];

export default function (config) {
  for (const copy of ['src/assets', 'src/docs/images', 'src/**/*.css', 'src/{join,phone,script}.js', 'src/robots.txt', 'src/.nojekyll']) config.addPassthroughCopy(copy);
  config.addFilter('attr', esc);
  config.addFilter('find', (list, key, value) => list.find(x => x[key] === value));
  // A numbered screenshot: its id, picture, heading and description. Inside go the caption, a line with ---, and the <li> for each number.
  // The same picture is needed in all eight folders of docs/images. If there's none for computers, they show the phone's, with a note.
  // Mark the <li> of a number that isn't on the computer's picture with class="on-phone".
  config.addPairedShortcode('figure', (inside, id, picture, heading, alt) => {
    const [caption, legend] = inside.split(/^---$/m).map(x => x.trim());
    const onComputers = fs.existsSync(`src/docs/images/windows/${picture}.png`);
    const shots = ['android', 'ios'].flatMap(phone => SIZES.map(([name, folder, , extra]) => {
      const src = `images/${phone}${folder}/${picture}.png`;
      return `  <a class="figure-shot on-${phone === 'ios' ? 'iphone' : phone}${onComputers ? ' on-phone' : ''} size-${name}" href="${src}" target="_blank" rel="noopener" title="Open full-size screenshot"><img loading="lazy" src="${src}" alt="${esc(alt + extra)}" ${size('src/docs/' + src)}></a>`;
    }));
    if (onComputers) for (const [folder, name] of [['windows', 'Windows'], ['mac', 'a Mac']]) {
      const src = `images/${folder}/${picture}.png`;
      shots.push(`  <a class="figure-shot computer on-${folder}" href="${src}" target="_blank" rel="noopener" title="Open full-size screenshot"><img loading="lazy" src="${src}" alt="${esc(`${alt}, on ${name}`)}" ${size('src/docs/' + src)}></a>`);
    } else shots.push('  <p class="figure-note on-computer">This one is only on phones and tablets, so the picture shows a phone.</p>');
    return `<figure class="figure-card" id="${id}">
  <div class="figure-head"><span class="figure-state">${esc(heading)}</span><div class="phone-switch size-switch${onComputers ? ' on-phone' : ''}" role="group" aria-label="Show the app on a">${SIZES.map(([name, , label], i) => `<button type="button" data-size-choice="${name}" aria-pressed="${!i}">${label}</button>`).join('')}</div></div>
${shots.join('\n')}
  <p class="figure-caption">${caption}</p>
  <ol class="figure-legend">
${legend}
  </ol>
</figure>`;
  });
  // A screenshot for each kind of device, of which one shows. `guide` takes the numbered ones from the guide, and `computer` is another picture to use on computers.
  config.addShortcode('screen', function (picture, alt, { guide = false, computer = picture } = {}) {
    const root = this.page.filePathStem.startsWith('/docs/') ? '../' : '';
    return ['android', 'ios', 'windows', 'mac'].map(device => {
      const phone = device === 'android' || device === 'ios', name = phone ? picture : computer, src = guide ? `docs/images/${device}/${name}.png` : `assets/screenshots/${device}-${name}.png`;
      return `<img class="${phone ? `on-${device === 'ios' ? 'iphone' : device} on-phone` : `on-${device}`}" src="${root}${src}" alt="${esc(alt)}" ${size('src/' + src)}>`;
    }).join('');
  });
  return { dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' }, templateFormats: ['njk'], htmlTemplateEngine: 'njk' };
}
