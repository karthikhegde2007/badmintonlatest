require('dotenv').config();
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const db = require('./db');
const { probeVideo, generateThumbnail, generatePhotoThumbnail, smartTitle, isImageFile, probePhotoDate, IMAGE_EXT } = require('./lib/media');

const app = express();
const PORT = process.env.PORT || 3000;

const UPLOAD_DIR = path.join(__dirname, 'uploads');
const VIDEO_DIR = path.join(UPLOAD_DIR, 'videos');
const THUMB_DIR = path.join(UPLOAD_DIR, 'thumbnails');
const TMP_DIR = path.join(UPLOAD_DIR, 'tmp');
[UPLOAD_DIR, VIDEO_DIR, THUMB_DIR, TMP_DIR].forEach((d) => fs.existsSync(d) || fs.mkdirSync(d, { recursive: true }));

const VIDEO_EXT = ['.mp4', '.mov', '.avi', '.mkv', '.webm'];
const ALLOWED_EXT = [...VIDEO_EXT, ...IMAGE_EXT];

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
// No login system — every visitor can upload, edit, and delete. See README for why.

/* ---------------- Helpers ---------------- */
function rowToVideo(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    mediaType: row.media_type || 'video',
    videoUrl: `/media/video/${row.id}`, // kept for backwards compatibility — works for photos too
    thumbnailUrl: row.thumbnail_path ? `/media/thumb/${row.id}` : null,
    videoDate: row.video_date,
    uploadDate: row.upload_date,
    duration: row.duration,
    fileSize: row.file_size,
    format: row.format,
    resolution: row.resolution,
    fps: row.fps,
    location: row.location,
    type: row.video_type,
    players: row.players,
    opponent: row.opponent,
    notes: row.notes,
    visibility: row.visibility,
    views: row.views,
    youtubeVideoId: row.youtube_video_id,
    youtubeUrl: row.youtube_url,
    youtubeStatus: row.youtube_status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function canSee(row) {
  return row.visibility === 'Public' || row.visibility === 'Unlisted';
  // Unlisted: viewable via direct link. Excluded from the public listing below.
}

/* ---------------- Video listing / library ---------------- */
app.get('/api/videos', (req, res) => {
  const { type, search, sort } = req.query;
  let rows = db.prepare('SELECT * FROM videos').all();

  rows = rows.filter((r) => {
    if (r.visibility !== 'Public') return false; // library only shows Public — Unlisted needs a direct link
    if (type && type !== 'all' && r.video_type.toLowerCase() !== String(type).toLowerCase()) return false;
    if (search) {
      const hay = `${r.title} ${r.video_type} ${r.video_date} ${r.location}`.toLowerCase();
      if (!hay.includes(String(search).toLowerCase())) return false;
    }
    return true;
  });

  if (sort === 'duration') rows.sort((a, b) => b.duration - a.duration);
  else if (sort === 'uploaded') rows.sort((a, b) => new Date(b.upload_date) - new Date(a.upload_date));
  else rows.sort((a, b) => new Date(b.video_date) - new Date(a.video_date));

  res.json(rows.map(rowToVideo));
});

app.get('/api/videos/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM videos WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Video not found.' });
  if (!canSee(row)) return res.status(403).json({ error: 'This video is private.' });
  db.prepare('UPDATE videos SET views = views + 1 WHERE id = ?').run(row.id);
  res.json(rowToVideo({ ...row, views: row.views + 1 }));
});

app.get('/api/videos/date/:date', (req, res) => {
  let rows = db.prepare('SELECT * FROM videos WHERE video_date = ?').all(req.params.date);
  rows = rows.filter(canSee);
  res.json(rows.map(rowToVideo));
});

app.get('/api/calendar/:year/:month', (req, res) => {
  const { year, month } = req.params; // month = 1-12
  const prefix = `${year}-${String(month).padStart(2, '0')}`;
  let rows = db.prepare('SELECT video_date, id, visibility FROM videos WHERE video_date LIKE ?').all(`${prefix}%`);
  rows = rows.filter(canSee);
  const byDate = {};
  rows.forEach((r) => { byDate[r.video_date] = (byDate[r.video_date] || 0) + 1; });
  res.json(byDate);
});

app.get('/api/stats', (req, res) => {
  let rows = db.prepare('SELECT * FROM videos').all();
  rows = rows.filter(canSee);
  const totalDuration = rows.reduce((s, r) => s + r.duration, 0);
  const playingDays = new Set(rows.map((r) => r.video_date)).size;
  const totalMatches = rows.filter((r) => r.video_type === 'Match' || r.video_type === 'Tournament').length;
  const today = new Date();
  const monthPrefix = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const thisMonth = rows.filter((r) => r.upload_date.startsWith(monthPrefix)).length;
  res.json({
    totalVideos: rows.length,
    totalMatches,
    playingDays,
    totalDurationSeconds: totalDuration,
    uploadedThisMonth: thisMonth,
  });
});

/* ---------------- Upload pipeline (admin only) ---------------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, TMP_DIR),
  filename: (req, file, cb) => cb(null, crypto.randomUUID() + path.extname(file.originalname)),
});
const upload = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 * 1024 }, // 4GB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXT.includes(ext)) return cb(new Error(`Unsupported format ${ext}. Allowed: ${ALLOWED_EXT.join(', ')}`));
    cb(null, true);
  },
});

app.post('/api/videos/upload', (req, res) => {
  upload.single('video')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

    const tmpPath = req.file.path;
    const mediaType = isImageFile(req.file.originalname) ? 'photo' : 'video';
    try {
      const meta = await probeVideo(tmpPath); // ffprobe reads photos fine too (width/height, duration~0)

      // For photos, the meaningful "when was this taken" comes from EXIF, not container metadata.
      const photoDate = mediaType === 'photo' ? await probePhotoDate(tmpPath) : null;
      const creationTime = mediaType === 'photo' ? photoDate : meta.creationTime;

      const id = crypto.randomUUID();
      const ext = path.extname(req.file.originalname);
      const finalVideoPath = path.join(VIDEO_DIR, `${id}${ext}`);
      fs.renameSync(tmpPath, finalVideoPath);

      const thumbPath = path.join(THUMB_DIR, `${id}.jpg`);
      try {
        if (mediaType === 'photo') {
          await generatePhotoThumbnail(finalVideoPath, thumbPath);
        } else {
          await generateThumbnail(finalVideoPath, thumbPath, meta.duration || 1);
        }
      } catch (thumbErr) {
        console.warn('Thumbnail generation failed:', thumbErr.message);
      }

      const uploadDate = new Date().toISOString().slice(0, 10);
      // Date rule (same for photos and videos): use the file's own embedded date if present,
      // otherwise fall back to the upload date.
      const videoDate = creationTime ? creationTime.toISOString().slice(0, 10) : uploadDate;

      const now = new Date().toISOString();
      const title = smartTitle(req.file.originalname, videoDate, mediaType);
      const deleteToken = crypto.randomUUID();
      const duration = mediaType === 'photo' ? 0 : meta.duration;

      db.prepare(`
        INSERT INTO videos (id, title, description, video_path, thumbnail_path, video_date, upload_date,
          duration, file_size, format, resolution, fps, location, video_type, players, opponent, notes,
          visibility, views, delete_token, media_type, created_at, updated_at)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0,?,?,?,?)
      `).run(
        id, title, '', finalVideoPath, fs.existsSync(thumbPath) ? thumbPath : null,
        videoDate, uploadDate, duration, meta.fileSize, meta.format, meta.resolution, meta.fps,
        '', 'Practice', '', '', '', 'Public', deleteToken, mediaType, now, now
      );

      const row = db.prepare('SELECT * FROM videos WHERE id = ?').get(id);
      res.json({
        video: rowToVideo(row),
        deleteToken, // returned once, here only — the uploader's browser is responsible for remembering it
        dateSource: creationTime ? 'metadata' : 'upload-date',
      });
    } catch (e) {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      console.error(e);
      res.status(500).json({ error: 'Video processing failed. Please try uploading the video again.' });
    }
  });
});

app.patch('/api/videos/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM videos WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Video not found.' });
  const fields = ['title', 'video_date', 'location', 'video_type', 'players', 'opponent', 'notes', 'visibility', 'description'];
  const body = req.body || {};
  const updates = [];
  const values = [];
  fields.forEach((f) => {
    const camel = f.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
    if (body[camel] !== undefined) { updates.push(`${f} = ?`); values.push(body[camel]); }
  });
  if (!updates.length) return res.json({ video: rowToVideo(row) });
  updates.push('updated_at = ?');
  values.push(new Date().toISOString());
  values.push(req.params.id);
  db.prepare(`UPDATE videos SET ${updates.join(', ')} WHERE id = ?`).run(...values);
  res.json({ video: rowToVideo(db.prepare('SELECT * FROM videos WHERE id = ?').get(req.params.id)) });
});

app.delete('/api/videos/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM videos WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Video not found.' });
  [row.video_path, row.thumbnail_path].forEach((p) => { if (p && fs.existsSync(p)) fs.unlinkSync(p); });
  db.prepare('DELETE FROM videos WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

/* ---------------- Media streaming (respects visibility) ---------------- */
app.get('/media/video/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM videos WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).end();
  if (!canSee(row)) return res.status(403).send('This is private.');
  if (row.media_type === 'photo') {
    if (!fs.existsSync(row.video_path)) return res.status(404).end();
    return res.sendFile(row.video_path);
  }
  streamFile(req, res, row.video_path);
});

app.get('/media/thumb/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM videos WHERE id = ?').get(req.params.id);
  if (!row || !row.thumbnail_path || !fs.existsSync(row.thumbnail_path)) return res.status(404).end();
  if (!canSee(row)) return res.status(403).end();
  res.sendFile(row.thumbnail_path);
});

function streamFile(req, res, filePath) {
  if (!fs.existsSync(filePath)) return res.status(404).end();
  const stat = fs.statSync(filePath);
  const range = req.headers.range;
  if (!range) {
    res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': 'video/mp4' });
    return fs.createReadStream(filePath).pipe(res);
  }
  const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
  const start = parseInt(startStr, 10);
  const end = endStr ? parseInt(endStr, 10) : stat.size - 1;
  res.writeHead(206, {
    'Content-Range': `bytes ${start}-${end}/${stat.size}`,
    'Accept-Ranges': 'bytes',
    'Content-Length': end - start + 1,
    'Content-Type': 'video/mp4',
  });
  fs.createReadStream(filePath, { start, end }).pipe(res);
}

app.listen(PORT, () => {
  console.log(`Badminton Somanalli running at http://localhost:${PORT}`);
});
