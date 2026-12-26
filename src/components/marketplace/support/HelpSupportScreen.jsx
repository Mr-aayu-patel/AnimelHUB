import { CheckIcon } from '../shared/Icons';
import { PageIntro } from '../shared';
import SupportFaqList from './SupportFaqList';
import SupportRequestForm from './SupportRequestForm';

const SAFETY_TIPS = [
  'Meet in a safe, daytime farm or public location.',
  'Ask for veterinary or vaccination records for animals.',
  'Report suspicious chats using the Report button in Messages.',
];

export default function HelpSupportScreen({ onOpenMessages, onShowInfo }) {
  return (
    <div className="ah-form">
      <PageIntro
        title="Help & support"
        subtitle="Safety tips, FAQs, and direct email support from Animal-Hub"
      />

      <SupportRequestForm
        onOpenMessages={onOpenMessages}
        onShowInfo={onShowInfo}
      />

      <section className="ah-card">
        <h2>Safe trading checklist</h2>
        {SAFETY_TIPS.map((tip) => (
          <div key={tip} className="ah-list-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <CheckIcon size={15} /> {tip}
            </span>
          </div>
        ))}
      </section>

      <SupportFaqList />
    </div>
  );
}
