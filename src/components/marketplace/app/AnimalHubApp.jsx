import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../../../styles/marketplace.css';
import { api } from '../../../lib/api';
import AppHeader from '../layout/AppHeader';
import BottomNav from '../layout/BottomNav';
import { GUEST_PROFILE, HEADER_TITLES, ROOT_SCREENS } from './constants';
import { useMarketplaceData, useToast } from '../hooks';
import MarketplaceRoutes from '../routes/MarketplaceRoutes';
import NavigationDrawer from '../layout/NavigationDrawer';
import { pathToScreen, screenToPath } from '../routes/routes';
import Toast from '../shared/Toast';

export default function AnimalHubApp({
  currentUser,
  authReady = true,
  onUserChange,
  onOpenAuth,
  onLogout,
}) {
  const location = useLocation();
  const routerNavigate = useNavigate();

  const [mode, setMode] = useState(currentUser?.role === 'seller' ? 'seller' : 'buyer');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [homeSearchQuery, setHomeSearchQuery] = useState('');

  const { toast, showToast } = useToast();

  const isAuthenticated = Boolean(currentUser);
  const screen = pathToScreen(location.pathname);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const navigateToScreen = useCallback(
    (nextScreen, options = {}) => {
      const path = screenToPath(nextScreen, options.params);
      routerNavigate(path, { replace: Boolean(options.replace) });
    },
    [routerNavigate],
  );

  const data = useMarketplaceData({
    currentUser,
    authReady,
    onUserChange,
    showToast,
    navigateToScreen,
  });

  const handleBack = () => {
    if (window.history.length > 1) {
      routerNavigate(-1);
    } else {
      navigateToScreen(mode === 'seller' ? 'seller-dashboard' : 'home', {
        replace: true,
      });
    }
  };

  const handleSwitchMode = async (nextMode, options = {}) => {
    setMode(nextMode);
    if (options.navigateHome) {
      navigateToScreen('home');
      return;
    }
    if (isAuthenticated) {
      api
        .updateProfile({ role: nextMode })
        .then((res) => onUserChange?.(res.user))
        .catch(() => {});
    }
    if (nextMode === 'seller' && screen === 'home') {
      navigateToScreen('seller-dashboard');
    } else if (nextMode === 'buyer' && screen === 'seller-dashboard') {
      navigateToScreen('home');
    }
    showToast(`Switched to ${nextMode === 'seller' ? 'Seller' : 'Buyer'} mode`);
  };

  const handleLogoutWithReset = async () => {
    await onLogout();
    setMode('buyer');
    showToast('Logged out');
  };

  const unreadNotifications = data.notifications.filter((item) => !item.read).length;
  const showBack = !ROOT_SCREENS.has(screen);
  const resolvedProfile = currentUser || GUEST_PROFILE;

  return (
    <div className="ah-viewport">
      <div className="ah-shell">
        <AppHeader
          title={HEADER_TITLES[screen] || 'Animal-Hub'}
          activeScreen={screen}
          mode={mode}
          isAuthenticated={isAuthenticated}
          showBack={showBack}
          unreadNotifications={unreadNotifications}
          onBack={handleBack}
          onHome={() => navigateToScreen(mode === 'seller' ? 'seller-dashboard' : 'home')}
          onNavigate={navigateToScreen}
          onSwitchMode={handleSwitchMode}
          onOpenMessages={() => navigateToScreen('messages')}
          onOpenNotifications={() => navigateToScreen('notifications')}
          onOpenMenu={() => setDrawerOpen(true)}
          onOpenAuth={onOpenAuth}
        />

        {mode === 'seller' && (
          <div className="ah-mode-banner">
            <span>Seller management mode</span>
            <button type="button" onClick={() => handleSwitchMode('buyer')}>
              Switch to Buyer
            </button>
          </div>
        )}

        {data.dbError && (
          <div className="ah-status-banner" role="alert">
            <span>{data.dbError}</span>
            <button type="button" onClick={data.retryAll}>
              Retry
            </button>
          </div>
        )}

        <main className="ah-content">
          <MarketplaceRoutes
            data={data}
            mode={mode}
            isAuthenticated={isAuthenticated}
            resolvedProfile={resolvedProfile}
            homeSearchQuery={homeSearchQuery}
            onHomeSearchChange={setHomeSearchQuery}
            onSwitchMode={handleSwitchMode}
            onBack={handleBack}
            onUserChange={onUserChange}
            onOpenAuth={onOpenAuth}
            onLogoutWithReset={handleLogoutWithReset}
            navigateToScreen={navigateToScreen}
            showToast={showToast}
          />
        </main>

        <BottomNav
          activeScreen={screen}
          mode={mode}
          onNavigate={navigateToScreen}
        />

        <NavigationDrawer
          isOpen={drawerOpen}
          activeScreen={screen}
          mode={mode}
          onClose={() => setDrawerOpen(false)}
          onNavigate={navigateToScreen}
          onSwitchMode={handleSwitchMode}
          onOpenAuth={() => onOpenAuth('login')}
        />

        <Toast message={toast} />
      </div>
    </div>
  );
}
