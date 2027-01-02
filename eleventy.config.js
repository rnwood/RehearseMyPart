// Builds the website from src/ into _site/. Addresses stay as they've always been, such as docs/music.html.
import fs from 'node:fs';

const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** The width and height of a PNG, so that pages don't jump as pictures load. */
function size(file) { const b = Buffer.alloc(24), f = fs.openSync(file); fs.readSync(f, b, 0, 24, 0); fs.closeSync(f); return `width="${b.readUInt32BE(16)}" height="${b.readUInt32BE(20)}"`; }
const SIZES = [['phone', '', 'Phone', ''], ['fold', '-fold', 'Folding phone', ', on a half-open folding phone'], ['tablet', '-tablet', 'Tablet', ', on a tablet']];

export default function (config) {
  for (const copy of ['src/assets', 'src/docs/images', 'src/**/*.css', 'src/*.js', 'src/robots.txt', 'src/.nojekyll']) config.addPassthroughCopy(copy);
  config.addFilter('attr', esc);
  config.addFilter('find', (list, key, value) => list.find(x => x[key] === value));
  // A numbered screenshot: its id, picture, heading and description. Inside go the caption, a line with ---, and the <li> for each number.
  // The same picture is needed in all six folders of docs/images.
  config.addPairedShortcode('figure', (inside, id, picture, heading, alt) => {
    const [caption, legend] = inside.split(/^---$/m).map(x => x.trim());
    const shots = ['android', 'ios'].flatMap(phone => SIZES.map(([name, folder, , extra]) => {
      const src = `images/${phone}${folder}/${picture}.png`;
      return `  <a class="figure-shot on-${phone === 'ios' ? 'iphone' : phone} size-${name}" href="${src}" target="_blank" rel="noopener" title="Open full-size screenshot"><img loading="lazy" src="${src}" alt="${esc(alt + extra)}" ${size('src/docs/' + src)}></a>`;
    }));
    return `<figure class="figure-card" id="${id}">
  <div class="figure-head"><span class="figure-state">${esc(heading)}</span><div class="phone-switch size-switch" role="group" aria-label="Show the app on a">${SIZES.map(([name, , label], i) => `<button type="button" data-size-choice="${name}" aria-pressed="${!i}">${label}</button>`).join('')}</div></div>
${shots.join('\n')}
  <p class="figure-caption">${caption}</p>
  <ol class="figure-legend">
${legend}
  </ol>
</figure>`;
  });
  return { dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' }, templateFormats: ['njk'], htmlTemplateEngine: 'njk' };
}
