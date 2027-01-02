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
  /* The view is mounted only while opening/closing, so hidden player content does not keep animating. */
  .now-playing {
    opacity: 0;
    pointer-events: none;
    transform: translate3d(0, 20px, 0);
    transform-origin: 50% 50%;
    transition:
      opacity 250ms ease,
      transform 360ms cubic-bezier(.16, 1, .3, 1);
  }
  .now-playing.open,
  .now-playing.closing {
    display: block !important;
    visibility: visible;
  }
  .now-playing.open {
    opacity: 1;
    pointer-events: auto;
    transform: translate3d(0, 0, 0);
    animation: none !important;
  }
  .now-playing.closing {
    opacity: 0;
    pointer-events: none;
    transform: translate3d(0, 20px, 0);
  }
  #nowPlaying .np-bg {
    opacity: 0;
    transition: opacity 320ms ease;
  }
  #nowPlaying.open .np-bg {
    opacity: 1;
  }
  #nowPlaying.open .np-top {
    animation: sonicNpHeaderIn 340ms cubic-bezier(.16, 1, .3, 1) both;
  }
  #nowPlaying.open .np-art-wrap {
    animation: sonicNpArtworkIn 440ms cubic-bezier(.16, 1, .3, 1) 25ms both;
  }
  #nowPlaying.open .np-info {
    animation: sonicNpInfoIn 390ms cubic-bezier(.16, 1, .3, 1) 65ms both;
  }
  @keyframes sonicNpHeaderIn {
    from { opacity: 0; transform: translate3d(0, -8px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }
  @keyframes sonicNpArtworkIn {
    from { opacity: 0; transform: translate3d(0, 14px, 0) scale(.97); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }
  @keyframes sonicNpInfoIn {
    from { opacity: 0; transform: translate3d(0, 10px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .now-playing,
    .now-playing.open,
    .now-playing.closing,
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

const nativePerformanceStyles = `<style id="sonic-boom-native-performance">
  @media (max-width: 900px) {
    /* Avoid repeatedly blurring large, full-width layers on mid-range phones. */
    .topbar,
    .mobile-nav,
    .player-dock,
    .np-top,
    .queue-drawer,
    .modal-backdrop,
    .modal,
    .status-toast,
    .search-suggestions {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    /* Keep the artwork colour treatment, but remove the large blurred glow layer. */
    .np-art-wrap:before {
      display: none !important;
      filter: none !important;
    }
    .profile-banner-image,
    .hero-headphones {
      filter: none !important;
    }
    .hero-record {
      animation: none !important;
    }
    .visualizer i {
      animation-duration: 1.45s !important;
      filter: none !important;
    }
    .timeline-wave.playing i,
    .timeline-wave.playing i.is-played {
      animation-duration: 1.45s !important;
      filter: none !important;
    }
    .entity-card,
    .quick-card,
    .made-card,
    .profile-now-card,
    .queue-drawer,
    .modal {
      box-shadow: 0 5px 16px rgba(0,0,0,.12) !important;
    }
    button {
      touch-action: manipulation;
    }
    .content,
    .now-playing,
    .queue-list {
      -webkit-overflow-scrolling: touch;
    }
  }
</style>`;

if (!html.includes('</head>')) {
  throw new Error('Could not find the document head to install native performance styles.');
}
html = html.replace('</head>', nativePerformanceStyles + String.fromCharCode(10) + '</head>');

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, html, 'utf8');
console.log(`Prepared ${outputPath} from ${sourcePath} (${Buffer.byteLength(html)} bytes).`);
