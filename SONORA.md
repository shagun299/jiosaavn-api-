# SONORA Music Player

SONORA is a browser-based music player UI served by this repository. The player uses the separately deployed Cloudflare Worker API as its music-data provider.

## Live services

- Music player: https://sonora-music-player.onrender.com/
- JioSaavn Worker API base: https://jiosaavn-api.shagunchauhan299.workers.dev
- API reference: https://jiosaavn-api.shagunchauhan299.workers.dev/docs
- OpenAPI document: https://jiosaavn-api.shagunchauhan299.workers.dev/swagger

The browser player calls the Worker API directly. The Worker responds with permissive CORS headers, so the player does not need a same-origin API proxy.

## API integration

The current player UI uses these documented GET endpoints:

- `/api/search/songs`, `/api/search/albums`, `/api/search/artists`, and `/api/search/playlists` for category search.
- `/api/songs/{id}` to retrieve fresh stream URLs before playback.
- `/api/albums?id={id}` to load an album and its tracks.
- `/api/artists/{id}` to load artist information and top songs.
- `/api/playlists?id={id}` to load a playlist and its tracks.

The Worker also documents global search (`/api/search`), multi-song lookup (`/api/songs?ids=...`), song suggestions (`/api/songs/{id}/suggestions`), artist lookup by query (`/api/artists?id=...`), and paginated artist songs/albums (`/api/artists/{id}/songs`, `/api/artists/{id}/albums`). These additional endpoints are available in the API but are not all exposed as separate player screens in this first release.

**Known API issue:** the documented song-suggestions endpoint currently responds with HTTP 500 and `Cannot read properties of undefined (reading 'id')` for both the example song ID and a live search result. SONORA does not rely on this endpoint until the Worker endpoint is fixed.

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
- Song playback through fresh song-detail responses from the Worker API's `/api/songs/:id` endpoint.
- Play/pause, previous/next, seeking, volume, shuffle, repeat, and stream-quality selection when multiple qualities are returned.
- Up-next queue, add-to-queue, and queue clearing.
- Local liked songs, playlists, and recently played history.
- Dark/light theme and English/Hindi interface preference.
- Media Session metadata and supported hardware/lock-screen playback controls.
- Installable PWA shell where the browser supports service workers.

Personal library data is stored in the current browser's local storage. There is no account or cloud sync.

## Provider and browser limitations

The JioSaavn API in this repository and the external Worker API are unofficial. Stream playback depends on the upstream service, the returned stream URLs, network availability, and browser compatibility.

This first release does not save JioSaavn streams as offline downloads. The API's current upstream changelog records removal of its lyrics endpoint, so synced/static lyrics are not presented as working features. Crossfade, equalizer processing, and true audio-reactive visual analysis are not advertised as implemented because those depend on stream and browser capabilities that have not yet been verified. The visualizer shown in this release is an ambient animation, not a claim of beat detection.

Do not use this unofficial integration to bypass provider restrictions or licensing requirements.
