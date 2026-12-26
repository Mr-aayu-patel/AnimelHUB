import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Conversation, serializeConversation } from '../models/Conversation.js';
import { Listing } from '../models/Listing.js';
import { Notification } from '../models/Notification.js';
import { safeObjectId } from '../utils/gridfs.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  const docs = await Conversation.find({
    $or: [{ buyerId: req.user._id }, { sellerId: req.user._id }],
  })
    .sort({ lastMessageAt: -1 })
    .limit(50);

  return res.json({
    conversations: docs.map((doc) => serializeConversation(doc, req.user._id)),
  });
});

router.post('/', requireAuth, async (req, res) => {
  const listingId = safeObjectId(req.body?.listingId);
  if (!listingId) {
    return res.status(400).json({ error: 'Invalid listing id.' });
  }

  const listing = await Listing.findById(listingId);
  if (!listing) {
    return res.status(404).json({ error: 'Listing not found.' });
  }

  let conversation = await Conversation.findOne({
    listingId: listing._id,
    buyerId: req.user._id,
    sellerId: listing.ownerId,
  });

  if (!conversation) {
    conversation = await Conversation.create({
      listingId: listing._id,
      listingLabel: listing.title,
      emoji: listing.emoji,
      buyerId: req.user._id,
      sellerId: listing.ownerId,
      buyerName: req.user.fullName,
      sellerName: listing.sellerName,
      sellerRole: listing.kind === 'product' ? 'Product seller' : 'Seller',
      messages: [
        {
          senderId: req.user._id,
          senderName: req.user.fullName,
          text: `Hi, I'm interested in your ${listing.title} (₹${listing.price.toLocaleString('en-IN')}).`,
        },
      ],
      lastMessageAt: new Date(),
    });
  }

  return res.status(201).json({
    conversation: serializeConversation(conversation, req.user._id),
  });
});

router.post('/:id/messages', requireAuth, async (req, res) => {
  const convId = safeObjectId(req.params.id);
  const text = String(req.body?.text || '').trim();
  if (!convId || !text) {
    return res.status(400).json({ error: 'Message text is required.' });
  }

  const conversation = await Conversation.findById(convId);
  if (!conversation) {
    return res.status(404).json({ error: 'Conversation not found.' });
  }

  const uid = String(req.user._id);
  const isBuyer = String(conversation.buyerId) === uid;
  const isSeller = String(conversation.sellerId) === uid;
  if (!isBuyer && !isSeller) {
    return res.status(403).json({ error: 'You are not a participant in this chat.' });
  }

  conversation.messages.push({
    senderId: req.user._id,
    senderName: req.user.fullName,
    text: text.slice(0, 1000),
  });
  conversation.lastMessageAt = new Date();
  await conversation.save();

  const recipientId = isBuyer ? conversation.sellerId : conversation.buyerId;
  if (String(recipientId) !== uid) {
    await Notification.create({
      userId: recipientId,
      title: 'New message received',
      detail: `${req.user.fullName} messaged about ${conversation.listingLabel}.`,
      target: 'messages',
    });
  }

  return res.status(201).json({
    conversation: serializeConversation(conversation, req.user._id),
  });
});

router.post('/:id/report', requireAuth, async (req, res) => {
  const convId = safeObjectId(req.params.id);
  if (!convId) {
    return res.status(400).json({ error: 'Invalid conversation id.' });
  }

  const conversation = await Conversation.findById(convId);
  if (!conversation) {
    return res.status(404).json({ error: 'Conversation not found.' });
  }

  const uid = String(req.user._id);
  if (String(conversation.buyerId) !== uid && String(conversation.sellerId) !== uid) {
    return res.status(403).json({ error: 'You are not a participant in this chat.' });
  }

  if (!conversation.reportedBy.some((id) => String(id) === uid)) {
    conversation.reportedBy.push(req.user._id);
    await conversation.save();
  }

  return res.json({
    conversation: serializeConversation(conversation, req.user._id),
  });
});

export default router;
