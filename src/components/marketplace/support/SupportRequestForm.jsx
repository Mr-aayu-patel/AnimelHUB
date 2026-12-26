import { useState } from 'react';
import { api } from '../../../lib/api';
import { MessageIcon } from '../shared/Icons';
import { FeedbackBanner } from '../shared';

export const SUPPORT_EMAIL = 'animalhub.200211@gmail.com';

const SUPPORT_TOPICS = [
  'Account & Login',
  'Buying / Order Issue',
  'Selling / Listing Issue',
  'Payment & Refund',
  'Report Fraud / Safety',
  'Technical Bug',
  'Other',
];

export default function SupportRequestForm({ onOpenMessages, onShowInfo }) {
  const [topic, setTopic] = useState('Account & Login');
  const [orderId, setOrderId] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('success');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (message.trim().length < 10) {
      setFeedback('Please describe the support you need (at least 10 characters).');
      setFeedbackType('error');
      return;
    }

    setSending(true);
    setFeedback('');
    try {
      const res = await api.sendSupportRequest({
        topic,
        orderId: orderId.trim(),
        message: message.trim(),
      });
      setMessage('');
      setOrderId('');
      setFeedback(res.message);
      setFeedbackType('success');
      onShowInfo?.('Support email sent!');
    } catch (err) {
      setFeedback(err.message);
      setFeedbackType('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="ah-card">
      <h2>Contact support</h2>
      <p>
        Tell us which support you need and we will email{' '}
        <a
          href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Animal-Hub Support: ${topic}`)}`}
          style={{ color: '#1f7333', fontWeight: 600 }}
        >
          {SUPPORT_EMAIL}
        </a>{' '}
        directly with your details.
      </p>

      <form className="ah-form" onSubmit={handleSubmit} style={{ gap: 12 }}>
        <div className="ah-field">
          <label htmlFor="support-topic">Which support do you need?</label>
          <select
            id="support-topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            {SUPPORT_TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="ah-field">
          <label htmlFor="support-order">Order ID (optional)</label>
          <input
            id="support-order"
            type="text"
            placeholder="e.g. AH1024"
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            maxLength={40}
          />
        </div>

        <div className="ah-field">
          <label htmlFor="support-message">Describe your issue</label>
          <textarea
            id="support-message"
            rows={4}
            placeholder="Write details about the help you need..."
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setFeedback('');
            }}
            required
          />
        </div>

        <FeedbackBanner
          message={feedback}
          variant={feedbackType === 'success' ? 'green' : 'danger'}
        />

        <div className="ah-btn-row">
          <button type="submit" className="ah-btn ah-btn--primary" disabled={sending}>
            {sending ? 'Sending email…' : 'Email Support'}
          </button>
          <button
            type="button"
            className="ah-btn ah-btn--outline"
            onClick={onOpenMessages}
          >
            <MessageIcon size={16} /> Open Messages (Support Bot)
          </button>
        </div>
      </form>

      <div className="ah-divider-line" />
      <div className="ah-kv-row">
        <span>Support Email</span>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          style={{ color: '#1f7333', fontWeight: 600 }}
        >
          {SUPPORT_EMAIL}
        </a>
      </div>
      <div className="ah-kv-row">
        <span>Hours</span>
        <span>Daily, 9:00 AM – 8:00 PM IST</span>
      </div>
    </section>
  );
}
