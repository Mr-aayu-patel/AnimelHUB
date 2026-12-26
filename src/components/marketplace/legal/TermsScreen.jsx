export default function TermsScreen({ onBack }) {
  return (
    <main className="ah-boot-screen">
      <div className="ah-boot-card" style={{ maxWidth: 680, textAlign: 'left' }}>
        <h1 style={{ textAlign: 'left', marginBottom: 4 }}>Terms &amp; Conditions</h1>
        <p style={{ marginBottom: 16 }}>Animal-Hub Marketplace • Effective 2026</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13, color: '#404a45', lineHeight: 1.6 }}>
          <section>
            <strong style={{ color: '#171f1a' }}>1. Accurate &amp; humane listings</strong>
            <p style={{ margin: '4px 0 0' }}>
              Sellers must only list healthy animals and legal animal-related products with honest descriptions, age/breed details, and pricing.
            </p>
          </section>
          <section>
            <strong style={{ color: '#171f1a' }}>2. Account verification &amp; security</strong>
            <p style={{ margin: '4px 0 0' }}>
              Users are responsible for keeping their login credentials secure. Email accounts require OTP verification before registration.
            </p>
          </section>
          <section>
            <strong style={{ color: '#171f1a' }}>3. Safe transactions</strong>
            <p style={{ margin: '4px 0 0' }}>
              Buyers and sellers should verify animal health records and agree on delivery/pickup terms directly before finalizing payments.
            </p>
          </section>
          <section>
            <strong style={{ color: '#171f1a' }}>4. Uploaded photos &amp; content</strong>
            <p style={{ margin: '4px 0 0' }}>
              By uploading photos to Animal-Hub, you confirm you own or have permission to display them for your listing or profile.
            </p>
          </section>
        </div>

        <button
          type="button"
          className="submit-button"
          style={{ marginTop: 22 }}
          onClick={onBack}
        >
          ← Back
        </button>
      </div>
    </main>
  );
}
