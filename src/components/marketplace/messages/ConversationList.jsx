import { ChevronRightIcon } from '../shared/Icons';

export default function ConversationList({
  conversations,
  selectedConversationId,
  onSelectConversation,
  onOpenSupportBot,
}) {
  return (
    <section className="ah-card">
      <h2>Conversations</h2>
      <div>
        {onOpenSupportBot && (
          <button
            type="button"
            className="ah-list-row"
            onClick={onOpenSupportBot}
            style={{
              background: '#e6f4e9',
              paddingInline: 8,
              borderRadius: 10,
              marginBottom: 6,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 22 }} aria-hidden="true">🤖</span>
              <div>
                <strong style={{ display: 'block', fontSize: 13 }}>
                  Customer Support Bot
                </strong>
                <span style={{ fontSize: 11.5, color: '#1f7333' }}>
                  Instant help • 24/7
                </span>
              </div>
            </div>
            <ChevronRightIcon size={16} />
          </button>
        )}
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
  );
}
