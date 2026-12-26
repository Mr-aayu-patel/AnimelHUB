import { useState } from 'react';

const FAQS = [
  {
    q: 'How do I verify a seller before buying?',
    a: 'Look for the green Verified badge, review health/vaccination details on the listing, and inspect the animal or product in person before making full payment.',
  },
  {
    q: 'How are my listing and profile photos stored?',
    a: 'Uploaded photos are stored securely inside MongoDB GridFS (JPG, PNG, WebP, or GIF, up to 5 MB each, up to 4 photos per listing).',
  },
  {
    q: 'Can I switch between buying and selling?',
    a: 'Yes. Use Seller Mode in the top navigation bar (desktop), navigation drawer (mobile), or Profile page to manage your listings and incoming orders.',
  },
  {
    q: 'How do I reset a forgotten password?',
    a: 'Log out and click "Forgot password?" on the login screen to receive a 6-digit OTP by email and set a new password.',
  },
];

export default function SupportFaqList() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="ah-card">
      <h2>Frequently asked questions</h2>
      {FAQS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.q}
            className="ah-list-row"
            style={{ flexDirection: 'column', alignItems: 'stretch' }}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : index)}
              style={{
                border: 0,
                background: 'transparent',
                padding: 0,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                textAlign: 'left',
                fontWeight: 600,
                color: '#171f1a',
                fontSize: 13.5,
              }}
            >
              <span>{item.q}</span>
              <span>{open ? '−' : '+'}</span>
            </button>
            {open && (
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: '#616b63' }}>
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </section>
  );
}
