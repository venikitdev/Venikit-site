// 배포 파일만 www/ 로 복사 (웹 업로드 & Capacitor webDir)
import { rm, mkdir, cp } from 'node:fs/promises';
process.chdir(new URL('..', import.meta.url).pathname);
await rm('www', { recursive: true, force: true });
await mkdir('www');
for (const f of ['index.html', 'styles.css', 'sw.js', 'manifest.webmanifest', 'privacy.html', 'js', 'icons']) await cp(f, `www/${f}`, { recursive: true });
console.log('www/ ready');
