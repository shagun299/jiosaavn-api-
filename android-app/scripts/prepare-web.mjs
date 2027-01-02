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

// Android 15+ uses edge-to-edge system bars. Capacitor's SystemBars plugin injects
// these CSS variables when insetsHandling is set to "css". Replace env() reads so
// older Android System WebView versions also reserve the status/navigation bar area.
for (const edge of ['top', 'right', 'bottom', 'left']) {
  html = html.replaceAll(
    `env(safe-area-inset-${edge})`,
    `var(--safe-area-inset-${edge}, env(safe-area-inset-${edge}, 0px))`
  );
}

const androidSafeAreaStyles = `<style id="sonic-boom-android-safe-area">
  :root {
    --sb-android-safe-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
    --sb-android-safe-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
  }
  @media (max-width: 900px) {
    .topbar {
      box-sizing: border-box;
      height: calc(68px + var(--sb-android-safe-top));
      flex-basis: calc(68px + var(--sb-android-safe-top));
      padding-top: var(--sb-android-safe-top);
    }
    .mobile-nav {
      height: calc(68px + var(--sb-android-safe-bottom));
      padding-bottom: var(--sb-android-safe-bottom);
    }
    .player-dock {
      bottom: calc(68px + var(--sb-android-safe-bottom));
    }
    .np-top {
      padding-top: calc(16px + var(--sb-android-safe-top));
    }
  }
  @media (max-width: 540px) {
    .topbar {
      padding: var(--sb-android-safe-top) 10px 0;
    }
  }
  @media (max-width: 900px) and (max-height: 560px) and (orientation: landscape) {
    .topbar {
      height: calc(54px + var(--sb-android-safe-top));
      flex-basis: calc(54px + var(--sb-android-safe-top));
    }
    .mobile-nav {
      height: calc(54px + var(--sb-android-safe-bottom));
    }
    .player-dock {
      bottom: calc(54px + var(--sb-android-safe-bottom));
    }
  }
</style>`;

if (!html.includes('</head>')) {
  throw new Error('Could not find the document head to install Android safe-area styles.');
}
html = html.replace('</head>', androidSafeAreaStyles + '\n</head>');

const nativePlayerMotionStyles = `<style id="sonic-boom-native-motion">
  /* Keep the view mounted so opacity and transform can animate instead of display:none -> block. */
  .now-playing {
    display: block !important;
    visibility: hidden;
    opacity: 0;
    pointer-events: none;
    transform: translate3d(0, 24px, 0) scale(.985);
    transform-origin: 50% 50%;
    transition:
      opacity 300ms ease,
      transform 460ms cubic-bezier(.16, 1, .3, 1),
      visibility 0s linear 460ms;
    will-change: opacity, transform;
    backface-visibility: hidden;
  }
  .now-playing.open {
    display: block !important;
    visibility: visible;
    opacity: 1;
    pointer-events: auto;
    transform: translate3d(0, 0, 0) scale(1);
    animation: none !important;
    transition:
      opacity 340ms ease,
      transform 500ms cubic-bezier(.16, 1, .3, 1),
      visibility 0s;
  }
  #nowPlaying .np-bg {
    opacity: 0;
    transform: scale(1.035);
    transition: opacity 560ms ease, transform 760ms cubic-bezier(.16, 1, .3, 1);
  }
  #nowPlaying.open .np-bg {
    opacity: 1;
    transform: scale(1);
  }
  #nowPlaying.open .np-top {
    animation: sonicNpHeaderIn 480ms cubic-bezier(.16, 1, .3, 1) both;
  }
  #nowPlaying.open .np-art-wrap {
    animation: sonicNpArtworkIn 620ms cubic-bezier(.16, 1, .3, 1) 35ms both;
  }
  #nowPlaying.open .np-info {
    animation: sonicNpInfoIn 560ms cubic-bezier(.16, 1, .3, 1) 105ms both;
  }
  @keyframes sonicNpHeaderIn {
    from { opacity: 0; transform: translate3d(0, -12px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }
  @keyframes sonicNpArtworkIn {
    from { opacity: 0; transform: translate3d(0, 22px, 0) scale(.94); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }
  @keyframes sonicNpInfoIn {
    from { opacity: 0; transform: translate3d(0, 18px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .now-playing,
    .now-playing.open,
    #nowPlaying .np-bg,
    #nowPlaying.open .np-top,
    #nowPlaying.open .np-art-wrap,
    #nowPlaying.open .np-info {
      animation: none !important;
      transition: none !important;
      transform: none !important;
    }
  }
</style>`;

if (!html.includes('</head>')) {
  throw new Error('Could not find the document head to install native motion styles.');
}
html = html.replace('</head>', nativePlayerMotionStyles + String.fromCharCode(10) + '</head>');


await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, html, 'utf8');
console.log(`Prepared ${outputPath} from ${sourcePath} (${Buffer.byteLength(html)} bytes).`);
