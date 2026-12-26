import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import ChatThread from '../messages/ChatThread';
import { ListingThumb, PageIntro } from '../shared';
import { SUPPORT_EMAIL } from './SupportRequestForm';

const QUICK_REPLIES = [
  'OTP & Login help',
  'How to sell & upload photos',
  'Order / Delivery issue',
  'Report fraud or unsafe seller',
  'Contact human support',
];

export default function SupportChatScreen({ onOpenHelpEmail, onShowInfo }) {
  const [conversation, setConversation] = useState(null);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api
      .getSupportChat()
      .then((res) => {
        if (active) {
          setConversation(res.conversation);
          setError('');
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    setSending(true);
    setError('');
    try {
      const res = await api.sendSupportBotMessage(trimmed);
      setConversation(res.conversation);
      setDraft('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(draft);
  };

  const handleReset = async () => {
    setSending(true);
    setError('');
    try {
      const res = await api.resetSupportChat();
      setConversation(res.conversation);
      onShowInfo?.('Started a fresh support chat.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="ah-form">
      <PageIntro
        title="Customer Support Bot"
        subtitle="Chat instantly — saved in your Animal-Hub MongoDB support history"
      />

      <ChatThread
        messages={conversation?.messages || []}
        scrollKey="support-bot"
        draft={draft}
        onDraftChange={setDraft}
        onSubmit={handleSubmit}
        placeholder="Ask the Support Bot..."
        inputAriaLabel="Message customer support bot"
        submitLabel={sending ? 'Sending…' : 'Send'}
        isMe={(msg) => msg.sender === 'user'}
        renderTime={(msg) =>
          `${msg.sender === 'bot' ? 'Support Bot • ' : msg.sender === 'agent' ? 'Team • ' : ''}${msg.time}`
        }
        loading={loading}
        loadingText="Loading support chat…"
        disabled={loading || sending}
        submitDisabled={loading || sending || !draft.trim()}
        threadStyle={{ maxHeight: 420, minHeight: 240 }}
        bubbleStyle={{ whiteSpace: 'pre-line' }}
        error={error}
        header={
          <div className="ah-card__header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ListingThumb emoji="🤖" size={42} fontSize={22} round ariaHidden />
              <div>
                <h2>Animal-Hub Support Bot</h2>
                <span style={{ fontSize: 11.5, color: '#1f7333', fontWeight: 600 }}>
                  Online • Replies instantly
                </span>
              </div>
            </div>
            <button
              type="button"
              className="ah-link-btn"
              disabled={sending || loading}
              onClick={handleReset}
            >
              New chat
            </button>
          </div>
        }
        topContent={
          <div className="ah-chip-row" aria-label="Quick help topics">
            {QUICK_REPLIES.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="ah-chip"
                disabled={sending || loading}
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        }
        footer={
          <>
            <div className="ah-divider-line" />
            <div className="ah-kv-row">
              <span>Need a human reply?</span>
              <button type="button" className="ah-link-btn" onClick={onOpenHelpEmail}>
                Email {SUPPORT_EMAIL}
              </button>
            </div>
          </>
        }
      />
    </div>
  );
}
