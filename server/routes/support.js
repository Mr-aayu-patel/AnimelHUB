import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Notification } from '../models/Notification.js';
import {
  SupportConversation,
  serializeSupportConversation,
} from '../models/SupportConversation.js';
import { sendSupportEmail } from '../utils/mailer.js';
import { WELCOME_MESSAGE, generateSupportBotReply } from '../utils/supportBot.js';

const router = Router();

const ALLOWED_TOPICS = new Set([
  'Account & Login',
  'Buying / Order Issue',
  'Selling / Listing Issue',
  'Payment & Refund',
  'Report Fraud / Safety',
  'Technical Bug',
  'Other',
]);

router.post('/', requireAuth, async (req, res) => {
  const topic = ALLOWED_TOPICS.has(req.body?.topic) ? req.body.topic : 'Other';
  const orderId = String(req.body?.orderId || '').trim().slice(0, 40);
  const message = String(req.body?.message || '').trim();

  if (message.length < 10) {
    return res.status(400).json({
      error: 'Please describe your issue in at least 10 characters.',
    });
  }
  if (message.length > 2000) {
    return res.status(400).json({
      error: 'Please keep your message under 2,000 characters.',
    });
  }

  await sendSupportEmail({
    userName: req.user.fullName,
    userEmail: req.user.email,
    userPhone: req.user.phone || '',
    topic,
    orderId,
    message,
  });

  await Notification.create({
    userId: req.user._id,
    title: 'Support request sent',
    detail: `Topic: ${topic}. Our team will reply to ${req.user.email}.`,
    target: 'help',
  });

  return res.status(201).json({
    ok: true,
    message: `Your support request was emailed to animalhub.200211@gmail.com. We will reply to ${req.user.email}.`,
  });
});

// ==================================
// CUSTOMER SUPPORT BOT CHAT (saved in MongoDB `supportconversations`)
// ==================================
async function getOrCreateSupportConversation(user) {
  let conversation = await SupportConversation.findOne({ userId: user._id }).sort({
    updatedAt: -1,
  });

  if (!conversation) {
    conversation = await SupportConversation.create({
      userId: user._id,
      userName: user.fullName,
      userEmail: user.email,
      channel: 'support-bot',
      status: 'open',
      messages: [{ sender: 'bot', text: WELCOME_MESSAGE }],
      lastMessageAt: new Date(),
    });
  }

  return conversation;
}

router.get('/chat', requireAuth, async (req, res) => {
  const conversation = await getOrCreateSupportConversation(req.user);
  return res.json({ conversation: serializeSupportConversation(conversation) });
});

router.post('/chat/messages', requireAuth, async (req, res) => {
  const text = String(req.body?.text || '').trim();
  if (!text) {
    return res.status(400).json({ error: 'Please enter a message.' });
  }
  if (text.length > 1500) {
    return res.status(400).json({ error: 'Message must be under 1,500 characters.' });
  }

  const conversation = await getOrCreateSupportConversation(req.user);
  const botReply = generateSupportBotReply(text);

  conversation.userName = req.user.fullName;
  conversation.userEmail = req.user.email;
  conversation.status = 'open';
  conversation.messages.push({ sender: 'user', text });
  conversation.messages.push({ sender: 'bot', text: botReply });
  conversation.lastMessageAt = new Date();
  await conversation.save();

  return res.status(201).json({
    conversation: serializeSupportConversation(conversation),
  });
});

router.post('/chat/reset', requireAuth, async (req, res) => {
  const conversation = await getOrCreateSupportConversation(req.user);
  conversation.messages = [{ sender: 'bot', text: WELCOME_MESSAGE }];
  conversation.status = 'open';
  conversation.lastMessageAt = new Date();
  await conversation.save();

  return res.json({ conversation: serializeSupportConversation(conversation) });
});

export default router;
