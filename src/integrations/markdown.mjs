// After each build, writes a Markdown copy (index.md) next to every page, made from the finished page itself,
// so the two can never differ. public/.htaccess serves it to AI agents that ask for "text/markdown".
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import TurndownService from 'turndown';

const pick = (html, re, what, file) => {
  const m = html.match(re);
  if (!m) throw new Error(`markdown: no ${what} found in ${file}`);
  return m[1];
};

export default function markdown() {
  let site;
  return {
    name: 'markdown-copies',
    hooks: {
      'astro:config:done': ({ config }) => { site = config.site; },
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.split(sep).pop() === 'index.html');
        for (const f of files) {
          const file = join(root, f);
          const html = await readFile(file, 'utf8');
          const folder = relative(root, dirname(file)).split(sep).join('/');
          const url = new URL(folder ? `/${folder}/` : '/', site).href;
          const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*' });
          td.remove(['iframe', 'script', 'style']);
          td.addRule('photos', { filter: (n) => n.nodeName === 'IMG' || n.className === 'flyers-title', replacement: () => '' });
          td.addRule('times', { filter: (n) => n.nodeName === 'SPAN' && n.className === 'time', replacement: (t) => `${t}: ` });
          td.addRule('links', {
            filter: (n) => n.nodeName === 'A' && !!n.getAttribute('href'),
            replacement: (t, n) => (t.trim() ? `[${t.trim()}](${new URL(n.getAttribute('href'), url).href})` : ''),
          });
          const main = td.turndown(pick(html, /<main[^>]*>([\s\S]*)<\/main>/, '<main>', f));
          const footer = td.turndown(pick(html, /<nav class="footer-links"[^>]*>([\s\S]*?)<\/nav>/, 'footer links', f));
          const spaced = (s) => s.replace(/(\]\([^)\s]+\))(?=\[)/g, '$1 · '); // links side by side on the page
          await writeFile(join(dirname(file), 'index.md'), `${spaced(main)}\n\n---\n\n${spaced(footer)}\n\n[llms.txt](${new URL('/llms.txt', site).href}) · ${url}\n`);
        }
        logger.info(`${files.length} Markdown copies written`);
      },
    },
  };
}
