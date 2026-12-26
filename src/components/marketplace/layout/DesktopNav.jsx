export default function DesktopNav({ tabs, activeScreen, mode, onNavigate }) {
  const isActive = (tabId) => {
    if (activeScreen === tabId) return true;
    if (tabId === 'home' && activeScreen === 'listing-details') return mode === 'buyer';
    return false;
  };

  return (
    <nav className="ah-desktop-nav" aria-label="Desktop navigation">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`ah-desktop-nav__link ${isActive(tab.id) ? 'ah-desktop-nav__link--active' : ''}`}
          aria-current={isActive(tab.id) ? 'page' : undefined}
          onClick={() => onNavigate?.(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
