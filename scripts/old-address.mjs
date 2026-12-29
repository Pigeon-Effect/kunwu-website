// The old address, https://pigeon-effect.github.io/kunwu-website/, as nothing but signposts to the new one:
// writes old-address/ with one small page per page of the site. GitHub Pages cannot answer with a real redirect; a
// canonical link and an immediate refresh are what Google takes as one. 404.html sends on everything else (the PDFs).
// Run by .github/workflows/old-address.yml – by hand, once the site is live on its own domain.
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const SITE = 'https://kunwukungfu.com';
const OLD_BASE = '/kunwu-website';
const out = new URL('../old-address/', import.meta.url).pathname;

const page = (path, script = '') => `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kunwu Kung Fu · 坤武功夫</title>
${script}<link rel="canonical" href="${SITE}${path}">
<meta http-equiv="refresh" content="0; url=${SITE}${path}">
<p><a href="${SITE}${path}">kunwukungfu.com</a></p>
</html>
`;

const slugs = (await readdir(new URL('../src/pages/[lang]/', import.meta.url)))
  .filter((f) => f.endsWith('.astro'))
  .map((f) => f.replace(/\.astro$/, ''))
  .map((s) => (s === 'index' ? '' : `${s}/`));
const paths = ['en', 'zh'].flatMap((lang) => slugs.map((s) => `/${lang}/${s}`));

for (const path of paths) {
  await mkdir(join(out, path), { recursive: true });
  await writeFile(join(out, path, 'index.html'), page(path));
}
await writeFile(join(out, 'index.html'), page('/en/'));
await writeFile(
  join(out, '404.html'),
  page('/en/', `<script>location.replace('${SITE}' + location.pathname.replace(/^\\${OLD_BASE}(?=\\/|$)/, '') + location.hash)</script>\n`),
);
console.log(`✓ old address: ${paths.length + 2} pages point to ${SITE}`);
