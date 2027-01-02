// Every page keeps its .html address. `root` is the way back to the top of the site from it.
export default {
  permalink: data => data.page.filePathStem.slice(1) + '.html',
  eleventyComputed: {
    root: data => (data.page.filePathStem.startsWith('/docs/') ? '../' : ''),
    isHome: data => data.page.filePathStem === '/index',
    inGuide: data => data.page.filePathStem.startsWith('/docs/'),
    address: data => data.page.filePathStem.slice(1).replace(/^index$/, '') + (data.page.filePathStem === '/index' ? '' : '.html'),
  },
};
