import { copyFile } from 'node:fs/promises';

const output = new URL('../dist/techno-fiber/browser/', import.meta.url);
await copyFile(new URL('404/index.html', output), new URL('404.html', output));
