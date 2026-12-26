export default function AuthTabs({ isSignup, onSwitchTab }) {
  return (
    <div className="tab-group" role="tablist" aria-label="Authentication mode">
      <button
        type="button"
        role="tab"
        aria-selected={!isSignup}
        className={`tab-button ${!isSignup ? 'tab-button--active' : ''}`}
        onClick={() => onSwitchTab('login')}
      >
        Log in
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={isSignup}
        className={`tab-button ${isSignup ? 'tab-button--active' : ''}`}
        onClick={() => onSwitchTab('signup')}
      >
        Create account
      </button>
    </div>
  );
}
