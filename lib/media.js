const { execFile } = require('child_process');
const util = require('util');
const path = require('path');
const exifr = require('exifr');
const execFileP = util.promisify(execFile);

const IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.webp'];
function isImageFile(filenameOrPath) {
  return IMAGE_EXT.includes(path.extname(filenameOrPath).toLowerCase());
}

// Run ffprobe and return parsed JSON metadata for a video (or image) file.
// ffprobe happily reads still images too, reporting width/height with duration ~0.
async function probeVideo(filePath) {
  const { stdout } = await execFileP('ffprobe', [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    filePath,
  ]);
  const data = JSON.parse(stdout);
  const videoStream = (data.streams || []).find((s) => s.codec_type === 'video') || {};
  const format = data.format || {};

  const duration = Math.round(parseFloat(format.duration || videoStream.duration || 0));
  const width = videoStream.width || null;
  const height = videoStream.height || null;
  let fps = null;
  if (videoStream.r_frame_rate) {
    const [n, d] = videoStream.r_frame_rate.split('/').map(Number);
    if (d) fps = Math.round((n / d) * 100) / 100;
  }
  const fileSize = parseInt(format.size || 0, 10);
  const formatName = (format.format_name || '').split(',')[0];

  // Try to find a creation_time in container or stream tags (real camera/phone metadata).
  let creationTime = null;
  const tagSources = [format.tags, videoStream.tags];
  for (const tags of tagSources) {
    if (tags && tags.creation_time) {
      const d = new Date(tags.creation_time);
      if (!isNaN(d.getTime())) { creationTime = d; break; }
    }
  }

  return {
    duration: isNaN(duration) ? 0 : duration,
    width, height,
    resolution: width && height ? `${width}x${height}` : null,
    fps,
    fileSize: isNaN(fileSize) ? 0 : fileSize,
    format: formatName || path.extname(filePath).replace('.', '').toUpperCase(),
    creationTime, // Date object or null
  };
}

// Read the EXIF "date taken" from a photo (what phone/camera cameras embed),
// mirroring the same role probeVideo()'s creation_time plays for videos.
async function probePhotoDate(filePath) {
  try {
    const data = await exifr.parse(filePath, ['DateTimeOriginal', 'CreateDate']);
    const raw = data && (data.DateTimeOriginal || data.CreateDate);
    if (!raw) return null;
    const d = new Date(raw);
    return isNaN(d.getTime()) ? null : d;
  } catch (e) {
    return null; // no EXIF, or an unreadable/stripped file — caller falls back to upload date
  }
}

// Extract a frame from the video as a JPEG thumbnail, taken from ~15% into the clip
// so we usually avoid a black opening frame.
async function generateThumbnail(videoPath, outputPath, durationSeconds) {
  const seekTo = Math.max(0.5, Math.min(durationSeconds * 0.15, durationSeconds - 0.5, 30));
  await execFileP('ffmpeg', [
    '-y',
    '-ss', String(seekTo),
    '-i', videoPath,
    '-frames:v', '1',
    '-vf', 'scale=640:-1',
    '-q:v', '3',
    outputPath,
  ]);
  return outputPath;
}

// Resize a photo down to a thumbnail. No -ss seeking here — a still image only has
// one frame at time zero, so seeking into it (like generateThumbnail does for video)
// produces an empty file.
async function generatePhotoThumbnail(imagePath, outputPath) {
  await execFileP('ffmpeg', [
    '-y',
    '-i', imagePath,
    '-frames:v', '1',
    '-vf', 'scale=640:-1',
    '-q:v', '3',
    outputPath,
  ]);
  return outputPath;
}

// Build a clean human title from a filename + resolved date, e.g.
// "VID_20260808_1730.mp4" -> "Badminton Session – 08 August 2026"
function smartTitle(originalFilename, videoDateISO, mediaType) {
  const d = new Date(videoDateISO + 'T00:00:00');
  const dateStr = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  const noun = mediaType === 'photo' ? 'Photo' : 'Session';
  return `Badminton ${noun} – ${dateStr}`;
}

module.exports = { probeVideo, generateThumbnail, generatePhotoThumbnail, smartTitle, isImageFile, probePhotoDate, IMAGE_EXT };
