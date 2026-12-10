import { cp, mkdir } from 'node:fs/promises';

await mkdir('dist/web', { recursive: true });
await cp('src/web/views', 'dist/web/views', { recursive: true });
await cp('src/web/public', 'dist/web/public', { recursive: true });
