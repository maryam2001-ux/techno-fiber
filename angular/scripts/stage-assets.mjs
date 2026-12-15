import { cp, mkdir } from 'node:fs/promises';

const publicFiles = new URL('../.site-assets/', import.meta.url);
await mkdir(publicFiles, { recursive: true });
await cp(new URL('../../public/', import.meta.url), publicFiles, {
  recursive: true,
  filter: source => !source.endsWith('.zip'),
});
for (const filename of ['robots.txt', 'sitemap.xml']) {
  await cp(new URL('../../src/app/' + filename, import.meta.url), new URL(filename, publicFiles));
}
