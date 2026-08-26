import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await cp('spa/index.html', 'dist/index.html');
await cp('spa/app.css', 'dist/assets/app.css');
await cp('spa/app.js', 'dist/assets/app.js');
console.log('Built Cloudflare SPA static assets in dist/');
