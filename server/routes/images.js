import { Router } from 'express';
import multer from 'multer';
import { getImageBucket } from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  deleteGridFSFile,
  safeObjectId,
  uploadBufferToGridFS,
} from '../utils/gridfs.js';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 4 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_IMAGE_TYPES.has(file.mimetype)) {
      const error = new Error('Only JPG, PNG, WebP, and GIF images are allowed.');
      error.statusCode = 400;
      return cb(error, false);
    }
    return cb(null, true);
  },
});

router.post('/', requireAuth, upload.array('images', 4), async (req, res) => {
  const files = req.files || [];
  if (files.length === 0) {
    return res.status(400).json({ error: 'Please select at least one image file.' });
  }

  const uploaded = await Promise.all(
    files.map((file) =>
      uploadBufferToGridFS({
        buffer: file.buffer,
        filename: `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`,
        contentType: file.mimetype,
        ownerId: req.user._id,
        purpose: 'listing',
      }),
    ),
  );

  return res.status(201).json({ images: uploaded });
});

router.get('/:id', async (req, res) => {
  const objectId = safeObjectId(req.params.id);
  if (!objectId) {
    return res.status(400).json({ error: 'Invalid image id.' });
  }

  const bucket = getImageBucket();
  const files = await bucket.find({ _id: objectId }).limit(1).toArray();
  const file = files[0];
  if (!file) {
    return res.status(404).json({ error: 'Image not found.' });
  }

  const contentType =
    file.contentType || file.metadata?.contentType || 'application/octet-stream';
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const downloadStream = bucket.openDownloadStream(objectId);
  downloadStream.on('error', () => {
    if (!res.headersSent) {
      res.status(404).end();
    } else {
      res.end();
    }
  });
  return downloadStream.pipe(res);
});

router.delete('/:id', requireAuth, async (req, res) => {
  const objectId = safeObjectId(req.params.id);
  if (!objectId) {
    return res.status(400).json({ error: 'Invalid image id.' });
  }

  const bucket = getImageBucket();
  const files = await bucket.find({ _id: objectId }).limit(1).toArray();
  const file = files[0];
  if (!file) {
    return res.status(404).json({ error: 'Image not found.' });
  }

  if (String(file.metadata?.ownerId) !== String(req.user._id)) {
    return res.status(403).json({ error: 'You cannot delete this image.' });
  }

  await deleteGridFSFile(objectId);
  return res.json({ ok: true });
});

export default router;
