import { useNavigate } from 'react-router-dom';
import './App.css';
import { AuthFlow, useAuthSession } from './components/auth';
import { BootScreen } from './components/common';
import { AnimalHubApp } from './components/marketplace';

export default function App() {
  const routerNavigate = useNavigate();
  const {
    currentUser,
    setCurrentUser,
    authReady,
    sessionError,
    clearSessionError,
    googleClientId,
    restoreSession,
    logout,
    openAuthView,
  } = useAuthSession();

  if (!authReady) {
    return (
      <BootScreen
        role="status"
        ariaLive="polite"
        message="Loading your account…"
      />
    );
  }

  if (!currentUser && sessionError) {
    return (
      <BootScreen
        role="alert"
        message={sessionError}
        actions={
          <>
            <button
              type="button"
              className="submit-button"
              onClick={restoreSession}
            >
              Retry connection
            </button>
            <button
              type="button"
              className="google-button"
              onClick={() => {
                clearSessionError();
                routerNavigate('/login', { replace: true });
              }}
            >
              Continue to Login / Sign up
            </button>
          </>
        }
      />
    );
  }

  if (!currentUser) {
    return (
      <AuthFlow
        googleClientId={googleClientId}
        onAuthenticated={(user) => {
          setCurrentUser(user);
          clearSessionError();
        }}
      />
    );
  }

  return (
    <AnimalHubApp
      currentUser={currentUser}
      authReady={authReady}
      onUserChange={setCurrentUser}
      onOpenAuth={openAuthView}
      onLogout={logout}
    />
  );
}
