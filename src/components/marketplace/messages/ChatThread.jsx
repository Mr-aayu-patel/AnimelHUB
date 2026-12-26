import { useEffect, useRef } from 'react';
import { FeedbackBanner } from '../shared';

export default function ChatThread({
  messages = [],
  scrollKey,
  draft,
  onDraftChange,
  onSubmit,
  placeholder = 'Write a message...',
  inputAriaLabel = 'Send message',
  submitLabel = 'Send',
  isMe = (msg) => msg.sender === 'me',
  renderTime = (msg) => msg.time,
  loading = false,
  loadingText = 'Loading messages…',
  disabled = false,
  submitDisabled = false,
  threadStyle,
  bubbleStyle,
  error = '',
  header = null,
  topContent = null,
  footer = null,
}) {
  const threadRef = useRef(null);
  const messageCount = messages.length;

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [scrollKey, messageCount]);

  return (
    <section className="ah-card ah-chat-panel">
      {header}
      {topContent}

      <div
        ref={threadRef}
        className="ah-chat-thread"
        style={threadStyle}
        aria-live="polite"
      >
        {loading ? (
          <p style={{ fontSize: 13, color: '#616b63' }}>{loadingText}</p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`ah-bubble ${isMe(message) ? 'ah-bubble--me' : 'ah-bubble--other'}`}
              style={bubbleStyle}
            >
              <span>{message.text}</span>
              <span className="ah-bubble__time">{renderTime(message)}</span>
            </div>
          ))
        )}
      </div>

      <FeedbackBanner message={error} />

      <form className="ah-chat-composer" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder={placeholder}
          aria-label={inputAriaLabel}
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          disabled={disabled}
        />
        <button
          type="submit"
          className="ah-btn ah-btn--primary ah-btn--sm"
          disabled={submitDisabled}
        >
          {submitLabel}
        </button>
      </form>

      {footer}
    </section>
  );
}
