# Badminton Somanalli

A real, working badminton video archive: upload a video, it gets auto-dated (from the
file's own metadata when a camera/phone embedded one, otherwise the upload date),
thumbnailed, and filed onto a calendar you can browse months or years later.

This is not a mockup — it's a running Node.js server with:
- **Real SQLite database** (`better-sqlite3`) — survives restarts, not browser storage
- **Real file storage on disk** — videos and thumbnails are actual files in `uploads/`
- **Real metadata extraction** via `ffprobe`/`ffmpeg` — duration, resolution, fps,
  format, and creation date read directly from the video file
- **Real admin authentication** — session-based login, upload/edit/delete are admin-only
- **Real visibility rules** — Private videos 403 for anyone without an admin session,
  enforced on both the API and the direct video/thumbnail file routes
I ran the full pipeline end-to-end while building this (upload → metadata extraction →
thumbnail generation → publish → calendar → public visibility → private-video 403 →
range-based video streaming → delete) against a real test video file, so this isn't
theoretical — it works.

## Requirements

- Node.js 18+
- `ffmpeg` / `ffprobe` installed and on your PATH
  - macOS: `brew install ffmpeg`
  - Ubuntu/Debian: `sudo apt install ffmpeg`
  - Windows: [ffmpeg.org/download.html](https://ffmpeg.org/download.html)

## Run it — the easy way

Double-click **`Start Website.bat`** (Windows) or **`Start Website.command`** (Mac).
It installs everything and opens your browser automatically. That's the whole process.

## Run it — manually

```bash
npm install
cp .env.example .env
npm run dev
```

Open **http://localhost:3000**. The first time it starts, it prints your admin
username/password to the console (from `.env`, or `admin` / `badminton123` by default —
change `ADMIN_PASSWORD` in `.env` before using this anywhere but your own machine).

Sign in via the account icon (top right) to upload, edit, delete, and manage visibility.
Everyone else — no account needed — can browse and watch Public videos, use the
calendar, and search.

## How the date logic works

On upload, the server runs `ffprobe` on the file and looks for a `creation_time` tag
in the container/stream metadata (this is what phones and most cameras embed). If
found, that date becomes the **Video Date**. If not, it falls back to the upload date.
Either way, you can correct it in the review form before publishing.

## Project layout

```
server.js            Express app: auth, video CRUD, streaming
db.js                SQLite schema + connection
lib/media.js         ffprobe metadata extraction, thumbnail generation, smart titles
public/              Frontend (vanilla JS, talks to the API — no build step)
uploads/videos/      Uploaded video files
uploads/thumbnails/  Generated thumbnails
data/badminton.db    SQLite database file
Start Website.bat        One-click launcher for Windows
Start Website.command    One-click launcher for Mac
```

## Deploying somewhere real

This runs fine as-is on a small VM (uploads and the DB live on local disk). For a
public-facing deployment you'd want to additionally:
- Put it behind HTTPS (e.g. a reverse proxy like Caddy or nginx)
- Move `SESSION_SECRET` to a real secret manager
- Point `uploads/` at a mounted volume or object storage (e.g. S3-compatible) if you
  need more space or multi-server scaling than local disk gives you
- Set a strong `ADMIN_PASSWORD`

None of that changes the application code — only where `uploads/` and `data/` point.
