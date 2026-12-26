import crypto from 'node:crypto';
import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Listing } from '../models/Listing.js';
import { Notification } from '../models/Notification.js';
import { Order, serializeOrder } from '../models/Order.js';
import { safeObjectId } from '../utils/gridfs.js';

const router = Router();
const VALID_STATUSES = new Set([
  'Confirmed',
  'Awaiting seller',
  'Accepted',
  'Ready for pickup',
  'Completed',
  'Cancelled',
]);
const VALID_PAYMENTS = new Set(['UPI', 'Cash on delivery', 'Card / NetBanking']);

function generateOrderCode() {
  return `AH${crypto.randomInt(1000, 9999)}${crypto.randomInt(10, 99)}`;
}

router.get('/', requireAuth, async (req, res) => {
  const docs = await Order.find({
    $or: [{ buyerId: req.user._id }, { sellerId: req.user._id }],
  })
    .sort({ createdAt: -1 })
    .limit(100);

  return res.json({
    orders: docs.map((doc) => serializeOrder(doc, req.user._id)),
  });
});

router.post('/', requireAuth, async (req, res) => {
  const listingId = safeObjectId(req.body?.listingId);
  const quantity = Math.max(1, Math.min(100, Math.floor(Number(req.body?.quantity) || 1)));
  const fulfillment = req.body?.fulfillment === 'Delivery' ? 'Delivery' : 'Pickup';
  const address = String(req.body?.address || '').trim();
  const contact = String(req.body?.contact || '').trim();
  const paymentMethod = VALID_PAYMENTS.has(req.body?.paymentMethod)
    ? req.body.paymentMethod
    : 'UPI';

  if (!listingId) {
    return res.status(400).json({ error: 'Invalid listing selected.' });
  }
  if (!address || !contact) {
    return res.status(400).json({ error: 'Address and contact details are required.' });
  }

  const listing = await Listing.findById(listingId);
  if (!listing) {
    return res.status(404).json({ error: 'Listing not found.' });
  }
  if (listing.status !== 'active') {
    return res.status(400).json({ error: 'This listing is no longer available.' });
  }

  const deliveryFee = fulfillment === 'Delivery' ? 350 : 0;
  const total = listing.price * quantity + deliveryFee;
  const firstImage = listing.imageIds?.[0] ? `/api/images/${listing.imageIds[0]}` : null;

  const order = await Order.create({
    orderCode: generateOrderCode(),
    buyerId: req.user._id,
    sellerId: listing.ownerId,
    listingId: listing._id,
    title: listing.title,
    emoji: listing.emoji,
    imageUrl: firstImage,
    unitPrice: listing.price,
    quantity,
    deliveryFee,
    total,
    status: 'Awaiting seller',
    group: 'active',
    fulfillment,
    address,
    contact,
    paymentMethod,
    sellerName: listing.sellerName,
    buyerName: req.user.fullName,
  });

  await Promise.all([
    Notification.create({
      userId: req.user._id,
      title: 'Order placed successfully',
      detail: `Order #${order.orderCode} for ${listing.title} (${quantity}x).`,
      target: 'orders',
    }),
    String(listing.ownerId) !== String(req.user._id)
      ? Notification.create({
          userId: listing.ownerId,
          title: 'New order received',
          detail: `${req.user.fullName} ordered ${listing.title} (#${order.orderCode}).`,
          target: 'orders',
        })
      : Promise.resolve(),
  ]);

  return res.status(201).json({ order: serializeOrder(order, req.user._id) });
});

router.patch('/:orderCode/status', requireAuth, async (req, res) => {
  const status = String(req.body?.status || '').trim();
  if (!VALID_STATUSES.has(status)) {
    return res.status(400).json({ error: 'Invalid order status.' });
  }

  const order = await Order.findOne({ orderCode: req.params.orderCode });
  if (!order) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  const uid = String(req.user._id);
  const isBuyer = String(order.buyerId) === uid;
  const isSeller = String(order.sellerId) === uid;

  if (!isBuyer && !isSeller) {
    return res.status(403).json({ error: 'You cannot update this order.' });
  }
  if (!isSeller && status !== 'Cancelled') {
    return res.status(403).json({ error: 'Only the seller can update fulfillment status.' });
  }

  order.status = status;
  order.group = status === 'Completed' || status === 'Cancelled' ? 'past' : 'active';
  await order.save();

  const notifyUserId = isSeller ? order.buyerId : order.sellerId;
  if (String(notifyUserId) !== uid) {
    await Notification.create({
      userId: notifyUserId,
      title: 'Order status updated',
      detail: `Order #${order.orderCode} is now ${status}.`,
      target: 'orders',
    });
  }

  return res.json({ order: serializeOrder(order, req.user._id) });
});

export default router;
