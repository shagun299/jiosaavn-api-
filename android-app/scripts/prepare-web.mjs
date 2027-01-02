import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appDir = resolve(scriptDir, '..');
const repoDir = resolve(appDir, '..');
const sourcePath = resolve(repoDir, 'src/pages/player.ts');
const outputDir = resolve(appDir, 'www');
const outputPath = resolve(outputDir, 'index.html');

const source = await readFile(sourcePath, 'utf8');
const startMarker = 'const page = String.raw`';
const endMarker = String.fromCharCode(96) + '\n\nMusicPlayer.get(\'/\', (c) => c.html(page))';

const start = source.indexOf(startMarker);
if (start < 0) {
  throw new Error('Could not find the Sonic Boom HTML template start in src/pages/player.ts.');
}

const htmlStart = start + startMarker.length;
const end = source.indexOf(endMarker, htmlStart);
if (end < 0) {
  throw new Error('Could not find the Sonic Boom HTML template end in src/pages/player.ts.');
}

let html = source.slice(htmlStart, end);
if (!html.trimStart().toLowerCase().startsWith('<!doctype html>') || !html.includes('</html>')) {
  throw new Error('Extracted Sonic Boom page does not look like a complete HTML document.');
}

// The native package uses the same UI, but requests the lyrics endpoint through the
// configured Cloudflare API origin instead of the website server's relative /api path.
const relativeLyricsFetch = 'fetch("/api/songs/"+';
if (!html.includes(relativeLyricsFetch)) {
  throw new Error('Expected native lyrics request was not found; review API routing before building.');
}
html = html.replace(relativeLyricsFetch, 'fetch(API_BASE+"/api/songs/"+');

// The app icon and install manifest are supplied by Android, not by the website PWA.
html = html.replace(/\s*<link rel="manifest" href="\/manifest\.webmanifest">\s*/i, '\n');
html = html.replace(/\s*<link rel="icon" href="\/icon\.svg" type="image\/svg\+xml">\s*/i, '\n');

// Capacitor owns the native app lifecycle; do not register the website's PWA service worker.
html = html.replace(
  /\s*if\("serviceWorker" in navigator&&location\.protocol==="https:"\)\{navigator\.serviceWorker\.register\("\/sw\.js"\)\.catch\(function\(\)\{\}\)\}/,
  '\n  // PWA service workers are disabled inside the native Capacitor shell.'
);
if (html.includes('navigator.serviceWorker.register("/sw.js")')) {
  throw new Error('PWA service-worker registration was not removed from the native app bundle.');
}

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, html, 'utf8');
console.log(`Prepared ${outputPath} from ${sourcePath} (${Buffer.byteLength(html)} bytes).`);
