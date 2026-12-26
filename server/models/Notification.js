import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    detail: { type: String, trim: true, default: '', maxlength: 300 },
    target: { type: String, trim: true, default: '' },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Notification =
  mongoose.models.Notification || mongoose.model('Notification', notificationSchema);

export function serializeNotification(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    detail: doc.detail,
    target: doc.target || '',
    read: Boolean(doc.read),
    time: doc.createdAt
      ? new Date(doc.createdAt).toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'Just now',
  };
}
