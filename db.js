const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(path.join(DATA_DIR, 'badminton.db'));
db.pragma('journal_mode = WAL');

db.exec(`
CREATE TABLE IF NOT EXISTS videos (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  video_path TEXT NOT NULL,
  thumbnail_path TEXT,
  video_date TEXT NOT NULL,
  upload_date TEXT NOT NULL,
  duration INTEGER DEFAULT 0,
  file_size INTEGER DEFAULT 0,
  format TEXT,
  resolution TEXT,
  fps REAL,
  location TEXT DEFAULT '',
  video_type TEXT DEFAULT 'Practice',
  players TEXT DEFAULT '',
  opponent TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  visibility TEXT DEFAULT 'Public',
  views INTEGER DEFAULT 0,
  youtube_video_id TEXT,
  youtube_url TEXT,
  youtube_status TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS youtube_tokens (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  access_token TEXT,
  refresh_token TEXT,
  expiry_date INTEGER,
  channel_id TEXT,
  channel_title TEXT,
  channel_thumb TEXT
);

CREATE INDEX IF NOT EXISTS idx_video_date ON videos(video_date);
CREATE INDEX IF NOT EXISTS idx_visibility ON videos(visibility);
`);

// Migration: add delete_token if this DB was created before this column existed.
const cols = db.prepare("PRAGMA table_info(videos)").all().map((c) => c.name);
if (!cols.includes('delete_token')) {
  db.exec('ALTER TABLE videos ADD COLUMN delete_token TEXT');
}
if (!cols.includes('media_type')) {
  // 'video' or 'photo'. Existing rows predate photos, so they're all videos.
  db.exec("ALTER TABLE videos ADD COLUMN media_type TEXT DEFAULT 'video'");
}

module.exports = db;
