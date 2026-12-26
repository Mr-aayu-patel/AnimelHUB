import { Router } from 'express';
import { getImageBucket } from '../config/db.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { Listing, serializeListing } from '../models/Listing.js';
import { Notification } from '../models/Notification.js';
import { User } from '../models/User.js';
import { deleteGridFSFile, safeObjectId } from '../utils/gridfs.js';

const router = Router();
const VALID_CATEGORIES = new Set(['livestock', 'pets', 'products']);
const VALID_STATUSES = new Set(['active', 'paused', 'sold']);

async function validateOwnedImageIds(rawIds, ownerId, existingIds = []) {
  if (!Array.isArray(rawIds)) return [];
  const existingSet = new Set(existingIds.map((id) => String(id)));
  const bucket = getImageBucket();
  const validated = [];

  for (const raw of rawIds.slice(0, 4)) {
    const objectId = safeObjectId(raw);
    if (!objectId) continue;
    const idStr = String(objectId);
    if (existingSet.has(idStr)) {
      validated.push(objectId);
      continue;
    }
    const files = await bucket.find({ _id: objectId }).limit(1).toArray();
    if (files[0] && String(files[0].metadata?.ownerId) === String(ownerId)) {
      validated.push(objectId);
    }
  }
  return validated;
}

router.get('/', optionalAuth, async (req, res) => {
  const { category, q, verified, maxPrice, minPrice, mine } = req.query;
  const filter = {};

  if (mine === 'true') {
    if (!req.user) {
      return res.status(401).json({ error: 'Please log in to view your listings.' });
    }
    filter.ownerId = req.user._id;
  } else {
    filter.status = { $in: ['active', 'paused', 'sold'] };
  }

  if (typeof category === 'string' && VALID_CATEGORIES.has(category)) {
    filter.category = category;
  }
  if (verified === 'true') {
    filter.verified = true;
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (Number.isFinite(Number(minPrice))) filter.price.$gte = Number(minPrice);
    if (Number.isFinite(Number(maxPrice))) filter.price.$lte = Number(maxPrice);
    if (Object.keys(filter.price).length === 0) delete filter.price;
  }
  if (typeof q === 'string' && q.trim()) {
    const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    filter.$or = [
      { title: regex },
      { subtitle: regex },
      { breed: regex },
      { location: regex },
      { subcategory: regex },
    ];
  }

  const docs = await Listing.find(filter).sort({ createdAt: -1 }).limit(100);
  return res.json({
    listings: docs.map((doc) => serializeListing(doc, req.user?._id)),
  });
});

router.get('/:id', optionalAuth, async (req, res) => {
  const listingId = safeObjectId(req.params.id);
  if (!listingId) {
    return res.status(400).json({ error: 'Invalid listing id.' });
  }
  const doc = await Listing.findById(listingId);
  if (!doc) {
    return res.status(404).json({ error: 'Listing not found.' });
  }
  return res.json({ listing: serializeListing(doc, req.user?._id) });
});

router.post('/', requireAuth, async (req, res) => {
  const body = req.body || {};
  const kind = body.kind === 'product' ? 'product' : 'animal';
  const category =
    kind === 'product'
      ? 'products'
      : VALID_CATEGORIES.has(body.category)
        ? body.category
        : 'livestock';
  const title = String(body.title || '').trim();
  const price = Number(body.price);
  const location = String(body.location || '').trim();

  if (!title) {
    return res.status(400).json({ error: 'Listing title is required.' });
  }
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: 'Price must be greater than 0.' });
  }
  if (!location) {
    return res.status(400).json({ error: 'Location is required.' });
  }

  const imageIds = await validateOwnedImageIds(body.imageIds, req.user._id);

  const listing = await Listing.create({
    ownerId: req.user._id,
    kind,
    category,
    subcategory: String(body.subcategory || '').trim(),
    title,
    subtitle: String(
      body.subtitle || (kind === 'product' ? body.quantity || 'Fresh stock' : 'Verified seller'),
    ).trim(),
    emoji: String(body.emoji || (kind === 'product' ? '🌾' : '🐄')).trim(),
    imageIds,
    price,
    location,
    distanceKm: 1.5,
    verified: Boolean(req.user.verified),
    availability: String(
      body.availability || (kind === 'product' ? `${body.quantity || 'Stock'} available` : 'Available now'),
    ).trim(),
    status: 'active',
    breed: kind === 'animal' ? String(body.breed || 'Local breed').trim() : undefined,
    age: kind === 'animal' ? String(body.age || 'N/A').trim() : undefined,
    gender: kind === 'animal' ? String(body.gender || 'Female').trim() : undefined,
    quantity: kind === 'product' ? String(body.quantity || 'Standard pack').trim() : undefined,
    condition: String(body.condition || 'Healthy').trim(),
    delivery: String(body.delivery || 'Pickup & local delivery').trim(),
    healthInfo: String(
      body.healthInfo ||
        (kind === 'product'
          ? 'Fresh quality animal product stored safely.'
          : 'Seller confirmed good health and active feeding.'),
    ).trim(),
    description: String(body.description || '').trim(),
    sellerName: String(body.sellerName || req.user.storeName || req.user.fullName).trim(),
    sellerSince: String(new Date().getFullYear()),
  });

  await Notification.create({
    userId: req.user._id,
    title: 'Your listing was published',
    detail: `${listing.title} • ₹${listing.price.toLocaleString('en-IN')}`,
    target: 'my-listings',
  });

  return res.status(201).json({ listing: serializeListing(listing, req.user._id) });
});

router.patch('/:id', requireAuth, async (req, res) => {
  const listingId = safeObjectId(req.params.id);
  if (!listingId) {
    return res.status(400).json({ error: 'Invalid listing id.' });
  }

  const listing = await Listing.findById(listingId);
  if (!listing) {
    return res.status(404).json({ error: 'Listing not found.' });
  }
  if (String(listing.ownerId) !== String(req.user._id)) {
    return res.status(403).json({ error: 'You can only edit your own listings.' });
  }

  const body = req.body || {};
  if (typeof body.title === 'string' && body.title.trim()) {
    listing.title = body.title.trim();
  }
  if (body.price !== undefined) {
    const nextPrice = Number(body.price);
    if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
      return res.status(400).json({ error: 'Price must be greater than 0.' });
    }
    listing.price = nextPrice;
  }
  if (typeof body.status === 'string' && VALID_STATUSES.has(body.status)) {
    listing.status = body.status;
  }
  for (const field of [
    'subtitle',
    'emoji',
    'subcategory',
    'location',
    'breed',
    'age',
    'gender',
    'quantity',
    'condition',
    'delivery',
    'healthInfo',
    'description',
    'sellerName',
    'availability',
  ]) {
    if (typeof body[field] === 'string') {
      listing[field] = body[field].trim();
    }
  }
  if (typeof body.category === 'string' && VALID_CATEGORIES.has(body.category)) {
    listing.category = body.category;
  }

  if (Array.isArray(body.imageIds)) {
    const prevIds = (listing.imageIds || []).map((id) => String(id));
    const nextIds = await validateOwnedImageIds(body.imageIds, req.user._id, listing.imageIds);
    const nextSet = new Set(nextIds.map((id) => String(id)));
    listing.imageIds = nextIds;

    const removed = prevIds.filter((id) => !nextSet.has(id));
    await Promise.all(removed.map((id) => deleteGridFSFile(id)));
  }

  await listing.save();
  return res.json({ listing: serializeListing(listing, req.user._id) });
});

router.delete('/:id', requireAuth, async (req, res) => {
  const listingId = safeObjectId(req.params.id);
  if (!listingId) {
    return res.status(400).json({ error: 'Invalid listing id.' });
  }

  const listing = await Listing.findById(listingId);
  if (!listing) {
    return res.status(404).json({ error: 'Listing not found.' });
  }
  if (String(listing.ownerId) !== String(req.user._id)) {
    return res.status(403).json({ error: 'You can only delete your own listings.' });
  }

  await Promise.all((listing.imageIds || []).map((id) => deleteGridFSFile(id)));
  await User.updateMany(
    { savedListingIds: listing._id },
    { $pull: { savedListingIds: listing._id } },
  );
  await Listing.deleteOne({ _id: listing._id });

  return res.json({ ok: true });
});

export default router;
