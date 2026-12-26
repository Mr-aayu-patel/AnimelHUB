import { useState } from 'react';
import ChatThread from './ChatThread';
import ConversationList from './ConversationList';
import { PageIntro, StatusBadge } from '../shared';

export default function MessagesScreen({
  conversations,
  selectedConversationId,
  mode = 'buyer',
  onSelectConversation,
  onSendMessage,
  onShareListing,
  onReportConversation,
  onOpenSupportBot,
}) {
  const [draft, setDraft] = useState('');
  const activeConversation = conversations.find(
    (item) => item.id === selectedConversationId,
  );

  const handleSend = (event) => {
    event.preventDefault();
    if (!draft.trim() || !activeConversation) return;
    onSendMessage(activeConversation.id, draft.trim());
    setDraft('');
  };

  return (
    <>
      <PageIntro
        title="Messages"
        subtitle={mode === 'seller' ? 'Respond to buyers' : 'Chat with sellers'}
      />

      <div className="ah-messages-layout">
        <ConversationList
          conversations={conversations}
          selectedConversationId={selectedConversationId}
          onSelectConversation={onSelectConversation}
          onOpenSupportBot={onOpenSupportBot}
        />

        {activeConversation && (
          <ChatThread
            messages={activeConversation.messages}
            scrollKey={selectedConversationId}
            draft={draft}
            onDraftChange={setDraft}
            onSubmit={handleSend}
            header={
              <div className="ah-card__header">
                <h2>{activeConversation.participant}</h2>
                {activeConversation.reported && (
                  <StatusBadge variant="danger">Reported</StatusBadge>
                )}
              </div>
            }
            footer={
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
            }
          />
        )}
      </div>
    </>
  );
}
