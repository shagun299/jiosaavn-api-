# SONORA Music Player

SONORA is a browser-based music player UI served by this JioSaavn API project.

## Run locally

Requirements: Bun 1.0.29+ or Node.js 20+.

```sh
bun install
bun run dev
```

Open the local server root to use SONORA. The API documentation remains at `/docs`, and the original API landing page is available at `/api-info/`.

## Current first release

- Responsive desktop sidebar and mobile bottom navigation.
- JioSaavn song, album, artist, and playlist search.
- Song playback through fresh song-detail responses from `/api/songs/:id`.
- Play/pause, previous/next, seeking, volume, shuffle, repeat, and stream-quality selection when multiple qualities are returned.
- Up-next queue, add-to-queue, and queue clearing.
- Local liked songs, playlists, and recently played history.
- Dark/light theme and English/Hindi interface preference.
- Media Session metadata and supported hardware/lock-screen playback controls.
- Installable PWA shell where the browser supports service workers.

Personal library data is stored in the current browser's local storage. There is no account or cloud sync.

## Provider and browser limitations

The JioSaavn API in this repository is unofficial. Stream playback depends on the upstream service, the returned stream URLs, network availability, and browser compatibility.

This first release does not save JioSaavn streams as offline downloads. The API's current upstream changelog records removal of its lyrics endpoint, so synced/static lyrics are not presented as working features. Crossfade, equalizer processing, and true audio-reactive visual analysis are not advertised as implemented because those depend on stream and browser capabilities that have not yet been verified. The visualizer shown in this release is an ambient animation, not a claim of beat detection.

Do not use this unofficial integration to bypass provider restrictions or licensing requirements.
