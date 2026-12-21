import { useEffect, useRef, useState } from 'react';
import { ChevronRightIcon } from './Icons';

export default function MessagesScreen({
  conversations,
  selectedConversationId,
  mode = 'buyer',
  onSelectConversation,
  onSendMessage,
  onShareListing,
  onReportConversation,
}) {
  const [draft, setDraft] = useState('');
  const threadRef = useRef(null);
  const activeConversation = conversations.find(
    (item) => item.id === selectedConversationId,
  );
  const messageCount = activeConversation?.messages.length || 0;

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [selectedConversationId, messageCount]);

  const handleSend = (event) => {
    event.preventDefault();
    if (!draft.trim() || !activeConversation) return;
    onSendMessage(activeConversation.id, draft.trim());
    setDraft('');
  };

  return (
    <>
      <div className="ah-page-intro">
        <h1>Messages</h1>
        <p>{mode === 'seller' ? 'Respond to buyers' : 'Chat with sellers'}</p>
      </div>

      <section className="ah-card">
        <h2>Conversations</h2>
        <div>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              type="button"
              className="ah-list-row"
              onClick={() => onSelectConversation(conv.id)}
              style={{
                background:
                  conv.id === selectedConversationId ? '#e6f4e9' : 'transparent',
                paddingInline: 8,
                borderRadius: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 22 }} aria-hidden="true">
                  {conv.emoji}
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: 13 }}>
                    {conv.role} • {conv.listingLabel}
                  </strong>
                  <span style={{ fontSize: 11.5, color: '#616b63' }}>
                    {conv.participant} • {conv.timeLabel}
                  </span>
                </div>
              </div>
              <ChevronRightIcon size={16} />
            </button>
          ))}
        </div>
      </section>

      {activeConversation && (
        <section className="ah-card">
          <div className="ah-card__header">
            <h2>{activeConversation.participant}</h2>
            {activeConversation.reported && (
              <span className="ah-badge ah-badge--danger">Reported</span>
            )}
          </div>

          <div ref={threadRef} className="ah-chat-thread" aria-live="polite">
            {activeConversation.messages.map((message) => (
              <div
                key={message.id}
                className={`ah-bubble ${
                  message.sender === 'me' ? 'ah-bubble--me' : 'ah-bubble--other'
                }`}
              >
                <span>{message.text}</span>
                <span className="ah-bubble__time">{message.time}</span>
              </div>
            ))}
          </div>

          <form className="ah-chat-composer" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Write a message..."
              aria-label="Send message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button type="submit" className="ah-btn ah-btn--primary ah-btn--sm">
              Send
            </button>
          </form>

          <div className="ah-btn-row">
            <button
              type="button"
              className="ah-btn ah-btn--outline ah-btn--sm"
              onClick={() => onShareListing(activeConversation)}
            >
              Share listing
            </button>
            <button
              type="button"
              className="ah-btn ah-btn--danger ah-btn--sm"
              onClick={() => onReportConversation(activeConversation.id)}
              disabled={activeConversation.reported}
            >
              {activeConversation.reported ? 'Reported' : 'Report'}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
