// Builds the website from src/ into _site/. Addresses stay as they've always been, such as docs/music.html.
import fs from 'node:fs';

const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** The width and height of a PNG, so that pages don't jump as pictures load. */
function size(file) { const b = Buffer.alloc(24), f = fs.openSync(file); fs.readSync(f, b, 0, 24, 0); fs.closeSync(f); return `width="${b.readUInt32BE(16)}" height="${b.readUInt32BE(20)}"`; }
const json = file => JSON.parse(fs.readFileSync(`src/_data/${file}.json`, 'utf8'));
const DEVICES = ['android', 'ios', 'windows', 'mac'];
/** What shows one device's things and hides the others'. Something with no version for computers shows them a phone's. */
const showOn = (device, onComputers = true) => device === 'windows' || device === 'mac' ? `on-${device}` : `on-${device === 'ios' ? 'iphone' : device}${onComputers ? ' on-phone' : ''}`;
const clock = seconds => `${Math.floor(Math.round(seconds) / 60)}:${String(Math.round(seconds) % 60).padStart(2, '0')}`;
const SIZES = [['phone', '', 'Phone', ''], ['fold', '-fold', 'Folding phone', ', on a half-open folding phone'], ['tablet', '-tablet', 'Tablet', ', on a tablet']];

export default function (config) {
  for (const copy of ['src/assets', 'src/docs/images', 'src/docs/videos', 'src/**/*.css', 'src/{films,join,phone,script}.js', 'src/robots.txt', 'src/.nojekyll']) config.addPassthroughCopy(copy);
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
  // The tutorial videos. Their titles and steps are in _data/videos.json, and when each step starts is in _data/videoTimes.json.
  config.addWatchTarget('src/_data/');
  const find = id => { const v = json('videos').flatMap(g => g.videos).find(x => x.id === id); if (!v) throw Error(`No video called ${id}`); return v; };
  const rootOf = page => page.filePathStem.startsWith('/docs/') ? '../' : '';
  // Every version of a video, of which one shows. The picture behind it is what's there until it plays.
  const screens = (page, v, { only = null } = {}) => {
    const times = json('videoTimes'), devices = only === 'computer' ? ['windows', 'mac'] : v.phonesOnly || only === 'phone' ? ['android', 'ios'] : DEVICES;
    return devices.map(device => {
      const src = `${rootOf(page)}docs/videos/${device}/${v.id}`, [w, h] = device === 'android' || device === 'ios' ? [600, 1200] : [1280, 850], t = times[device][v.id];
      const show = devices.length === 4 ? showOn(device) : `on-${device === 'ios' || device === 'mac' ? 'iphone' : 'android'}`;
      return `<div class="film-screen ${w < h ? 'tall' : 'wide'} ${show}"><img loading="lazy" src="${src}.jpg" alt="" width="${w}" height="${h}"><video src="${src}.mp4" width="${w}" height="${h}" preload="none" muted playsinline controls data-steps="${t.steps.join(' ')}" aria-label="Video: ${esc(v.title)}"></video></div>`;
    }).join('');
  };
  // For the guide: a video with its steps beside it. Each is used once, straight after the heading it belongs to.
  config.addShortcode('video', function (id) {
    const v = find(id);
    return `<figure class="film${v.phonesOnly ? ' film-phone' : ''}" id="video-${id}" data-film>
  <div class="film-screens">${screens(this.page, v)}</div>
  <div class="film-words"><p class="film-label">Watch: ${esc(v.title)}</p>
  <ol class="film-steps">
${v.steps.map(([what, how]) => `    <li><div class="film-step"><strong>${what}</strong> <span>${how}</span></div></li>`).join('\n')}
  </ol>${v.phonesOnly ? '\n  <p class="film-note on-computer">This one is only on phones and tablets, so the video shows a phone.</p>' : ''}</div>
</figure>`;
  });
  // For the website: just the video. `only` is 'phone' or 'computer' to always show one of those.
  config.addShortcode('clip', function (id, options) { return `<div class="film-screens" data-film>${screens(this.page, find(id), options)}</div>`; });
  // A still that goes to the video in the guide.
  config.addShortcode('videoCard', function (id, heading = 'h3') {
    const v = find(id), times = json('videoTimes'), devices = v.phonesOnly ? ['android', 'ios'] : DEVICES;
    const stills = devices.map(device => `<img class="${showOn(device, !v.phonesOnly)}" loading="lazy" src="${rootOf(this.page)}docs/videos/${device}/${id}.jpg" alt="" ${device === 'android' || device === 'ios' ? 'width="600" height="1200"' : 'width="1280" height="850"'}>`).join('');
    return `<a class="video-card" href="${this.page.filePathStem.startsWith('/docs/') ? '' : 'docs/'}${v.page}.html#video-${id}"><span class="video-still">${stills}<span class="video-play" aria-hidden="true"></span><span class="video-time">${clock(times.android[id].seconds)}</span></span><${heading}>${esc(v.title)}</${heading}></a>`;
  });
  // Numbered pictures that a video has mostly covered, tucked away for anyone who wants every button.
  config.addPairedShortcode('more', (inside, label = 'Every button on this screen') => `<details class="every-button"><summary>${esc(label)}</summary>\n${inside}\n</details>`);
  return { dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' }, templateFormats: ['njk'], htmlTemplateEngine: 'njk' };
}
