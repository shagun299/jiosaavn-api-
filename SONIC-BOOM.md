# Sonic Boom Music Player

Sonic Boom is a browser-based music player served by this repository. Its music catalogue and stream metadata are provided directly by the separately deployed Cloudflare Worker API.

## Live services

- Music player: https://sonora-music-player.onrender.com/
- JioSaavn Worker API base: https://jiosaavn-api.shagunchauhan299.workers.dev
- API reference: https://jiosaavn-api.shagunchauhan299.workers.dev/docs
- OpenAPI document: https://jiosaavn-api.shagunchauhan299.workers.dev/swagger

The browser player calls the Worker API directly. The Worker currently responds with permissive CORS headers, so Sonic Boom does not need a same-origin API proxy.

## API integration

The interface is built around the Worker’s documented response shapes:

- `GET /api/search` powers mixed search and catalogue discovery across songs, albums, artists, and playlists.
- `GET /api/search/songs`, `/api/search/albums`, `/api/search/artists`, and `/api/search/playlists` power category-filtered search.
- `GET /api/songs/{id}` retrieves fresh stream URLs before playback starts.
- `GET /api/albums?id={id}` loads album details and its tracks.
- `GET /api/artists/{id}`, `/api/artists/{id}/songs`, and `/api/artists/{id}/albums` load artist details, popular tracks, and albums.
- `GET /api/playlists?id={id}` loads playlist details and its tracklist.

The Worker also documents `GET /api/songs?ids=...` for multi-song lookup, `GET /api/artists?id=...` for artist lookup by query, and `GET /api/songs/{id}/suggestions` for similar tracks. Sonic Boom does not currently call the suggestions endpoint because live tests return HTTP 500 with `Cannot read properties of undefined (reading 'id')` for both the documented sample ID and a live search result.

## Interface and design

The redesign follows the Apple Design Skill’s web-build and improvement workflow, using Apple HIG principles as guidance while keeping Sonic Boom an independent product.

- Desktop uses a persistent navigation sidebar and top search toolbar.
- Compact layouts use a five-destination bottom tab bar, safe-area spacing, and a floating mini-player.
- The home screen uses live catalogue artwork in an editorial vinyl-record motif.
- Mixed search groups songs, albums, artists, and playlists; category filters refine the same query.
- Album, artist, and playlist detail views are populated from their corresponding Worker endpoints.
- Dark and light appearances use semantic color roles and contrast-checked text colors.
- Typography uses the platform system font stack; icons are inline SVG, with no third-party font or icon CDN dependency.
- Reduced-motion and reduced-transparency preferences are respected.

## Playback and library

- Play/pause, previous/next, seeking, volume, shuffle, repeat, and stream-quality selection when multiple qualities are returned.
- Playback speed and sleep timer.
- Up-next queue, add-to-queue, and queue clearing.
- Local liked songs, playlists, and recently played history.
- Media Session metadata and supported hardware/lock-screen playback controls.
- Installable PWA shell where the browser supports service workers.

Personal library data is stored in the current browser's local storage. There is no account or cloud sync.

## Run locally

Requirements: Bun 1.0.29+ or Node.js 20+.

```sh
bun install
bun run dev
```

Open the local server root to use Sonic Boom. The API documentation for the local API remains at `/docs`, and the original API landing page is available at `/api-info/`.

## Provider and browser limitations

The JioSaavn API in this repository and the external Worker API are unofficial. Stream playback depends on the upstream service, returned stream URLs, network availability, and browser compatibility.

This release does not save JioSaavn streams as offline downloads. The upstream lyrics endpoint has been removed, so synced/static lyrics are not presented as a working feature. The browser player now includes a 10-band equalizer with presets, a generated Concert Hall reverb mode, and an Atmos-style stereo-widening mode. The Dolby Atmos control is a browser-side spatial simulation, not Dolby-certified Atmos decoding; true Atmos playback requires compatible Atmos-encoded content and hardware. The visualizer remains an ambient animation, not beat detection.

Do not use this unofficial integration to bypass provider restrictions or licensing requirements.
