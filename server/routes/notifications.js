import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Notification, serializeNotification } from '../models/Notification.js';
import { safeObjectId } from '../utils/gridfs.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  const docs = await Notification.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .limit(50);

  return res.json({
    notifications: docs.map(serializeNotification),
  });
});

router.post('/read-all', requireAuth, async (req, res) => {
  await Notification.updateMany(
    { userId: req.user._id, read: false },
    { $set: { read: true } },
  );
  return res.json({ ok: true });
});

router.patch('/:id/read', requireAuth, async (req, res) => {
  const id = safeObjectId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid notification id.' });
  }

  const updated = await Notification.findOneAndUpdate(
    { _id: id, userId: req.user._id },
    { $set: { read: true } },
    { new: true },
  );

  if (!updated) {
    return res.status(404).json({ error: 'Notification not found.' });
  }

  return res.json({ notification: serializeNotification(updated) });
});

export default router;
