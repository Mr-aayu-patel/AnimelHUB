import { Router } from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/auth.js';
import { Listing } from '../models/Listing.js';
import { toPublicUser } from '../models/User.js';
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  deleteGridFSFile,
  safeObjectId,
  uploadBufferToGridFS,
} from '../utils/gridfs.js';

const router = Router();

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_IMAGE_TYPES.has(file.mimetype)) {
      const error = new Error('Only JPG, PNG, WebP, and GIF images are allowed.');
      error.statusCode = 400;
      return cb(error, false);
    }
    return cb(null, true);
  },
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({ user: toPublicUser(req.user) });
});

router.patch('/me', requireAuth, async (req, res) => {
  const { fullName, phone, location, storeName, role } = req.body || {};
  if (typeof fullName === 'string' && fullName.trim().length >= 2) {
    req.user.fullName = fullName.trim().slice(0, 100);
  }
  if (typeof phone === 'string') {
    req.user.phone = phone.trim().slice(0, 30);
  }
  if (typeof location === 'string' && location.trim()) {
    req.user.location = location.trim().slice(0, 120);
  }
  if (typeof storeName === 'string') {
    req.user.storeName = storeName.trim().slice(0, 120);
  }
  if (role === 'buyer' || role === 'seller') {
    req.user.role = role;
  }

  await req.user.save();
  return res.json({ user: toPublicUser(req.user) });
});

router.post('/me/avatar', requireAuth, avatarUpload.single('avatar'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Please select an image file.' });
  }

  const previousAvatarId = req.user.avatarImageId;
  const uploaded = await uploadBufferToGridFS({
    buffer: req.file.buffer,
    filename: `avatar-${req.user._id}-${Date.now()}`,
    contentType: req.file.mimetype,
    ownerId: req.user._id,
    purpose: 'avatar',
  });

  req.user.avatarImageId = safeObjectId(uploaded.id);
  await req.user.save();

  if (previousAvatarId) {
    await deleteGridFSFile(previousAvatarId);
  }

  return res.json({ user: toPublicUser(req.user), avatar: uploaded });
});

router.put('/me/saved/:listingId', requireAuth, async (req, res) => {
  const listingId = safeObjectId(req.params.listingId);
  if (!listingId) {
    return res.status(400).json({ error: 'Invalid listing id.' });
  }

  const listingExists = await Listing.exists({ _id: listingId });
  if (!listingExists) {
    return res.status(404).json({ error: 'Listing not found.' });
  }

  const target = String(listingId);
  const current = (req.user.savedListingIds || []).map((id) => String(id));
  const exists = current.includes(target);

  req.user.savedListingIds = exists
    ? req.user.savedListingIds.filter((id) => String(id) !== target)
    : [...req.user.savedListingIds, listingId];

  await req.user.save();
  return res.json({
    saved: !exists,
    savedListingIds: req.user.savedListingIds.map((id) => String(id)),
  });
});

router.patch('/me/preferences', requireAuth, async (req, res) => {
  const { priceAlerts, newListingAlerts, orderUpdates } = req.body || {};
  req.user.notificationPrefs = {
    priceAlerts:
      typeof priceAlerts === 'boolean'
        ? priceAlerts
        : req.user.notificationPrefs?.priceAlerts ?? true,
    newListingAlerts:
      typeof newListingAlerts === 'boolean'
        ? newListingAlerts
        : req.user.notificationPrefs?.newListingAlerts ?? true,
    orderUpdates:
      typeof orderUpdates === 'boolean'
        ? orderUpdates
        : req.user.notificationPrefs?.orderUpdates ?? true,
  };
  await req.user.save();
  return res.json({ notificationPrefs: req.user.notificationPrefs });
});

export default router;
