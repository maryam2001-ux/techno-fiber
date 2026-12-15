import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const publicFiles = new URL('../.site-assets/', import.meta.url);
await mkdir(publicFiles, { recursive: true });
await cp(new URL('../../public/', import.meta.url), publicFiles, {
  recursive: true,
  filter: source => !source.endsWith('.zip'),
});
for (const filename of ['robots.txt', 'sitemap.xml']) {
  await cp(new URL('../../src/app/' + filename, import.meta.url), new URL(filename, publicFiles));
}
await cp(new URL('../public/brand/', import.meta.url), new URL('brand/', publicFiles), { recursive: true });

const sitemap = new URL('sitemap.xml', publicFiles);
const entries = await readFile(sitemap, 'utf8');
await writeFile(sitemap, entries.replace('</urlset>',
  '  <url><loc>https://www.technofiberegypt.com/about</loc></url>\n</urlset>',
));
