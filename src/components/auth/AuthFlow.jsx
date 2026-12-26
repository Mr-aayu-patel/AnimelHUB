import { useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../../lib/api';
import { TermsScreen } from '../marketplace';
import AuthPage from './AuthPage';

const AUTH_PATHS = new Set(['/login', '/signup', '/forgot-password']);

export default function AuthFlow({ googleClientId = '', onAuthenticated }) {
  const location = useLocation();
  const routerNavigate = useNavigate();

  const [prefillEmail, setPrefillEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState({ text: '', type: 'error' });

  const setMessage = (text, type = 'error') => {
    setNotice((prev) =>
      prev.text === text && prev.type === type ? prev : { text, type },
    );
  };

  const getReturnDestination = () => {
    const from = location.state?.from;
    if (from && typeof from === 'string' && !AUTH_PATHS.has(from.split('?')[0])) {
      return from;
    }
    return '/';
  };

  const handleAuthenticated = (user) => {
    const destination = getReturnDestination();
    setNotice({ text: '', type: 'error' });
    setPrefillEmail('');
    routerNavigate(destination, { replace: true });
    onAuthenticated(user);
    window.scrollTo({ top: 0 });
  };

  const handleSwitchTab = (tab) => {
    setNotice({ text: '', type: 'error' });
    setPrefillEmail('');
    routerNavigate(tab === 'signup' ? '/signup' : '/login', {
      state: location.state,
    });
  };

  const handleForgotPassword = (email) => {
    setPrefillEmail(email || '');
    setNotice({ text: '', type: 'error' });
    routerNavigate('/forgot-password', { state: location.state });
  };

  const handleResetSuccess = (email, successMessage) => {
    setPrefillEmail(email);
    setNotice({ text: successMessage, type: 'success' });
    routerNavigate('/login', { replace: true, state: location.state });
  };

  const handleBackToLogin = () => {
    setNotice({ text: '', type: 'error' });
    routerNavigate('/login', { state: location.state });
  };

  const handleGoogleCredential = async (credential) => {
    setSubmitting(true);
    setNotice({ text: '', type: 'error' });
    try {
      const data = await api.googleLogin(credential);
      handleAuthenticated(data.user);
    } catch (error) {
      setMessage(error.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleClick = () => {
    setMessage(
      'To enable Continue with Google, add GOOGLE_CLIENT_ID to .env (and allow http://localhost:5173 in Google Cloud Console), then restart the server.',
      'error',
    );
  };

  const renderAuthPage = (mode) => (
    <AuthPage
      mode={mode}
      prefillEmail={prefillEmail}
      submitting={submitting}
      message={notice.text}
      messageType={notice.type}
      googleClientId={googleClientId}
      onMessage={setMessage}
      onSubmittingChange={setSubmitting}
      onSwitchTab={handleSwitchTab}
      onForgotPassword={handleForgotPassword}
      onResetSuccess={handleResetSuccess}
      onBackToLogin={handleBackToLogin}
      onAuthenticated={handleAuthenticated}
      onGoogleClick={handleGoogleClick}
      onGoogleCredential={handleGoogleCredential}
    />
  );

  const requested = `${location.pathname}${location.search}`;
  const redirectState = AUTH_PATHS.has(location.pathname)
    ? location.state
    : { from: requested };

  return (
    <Routes>
      <Route path="/login" element={renderAuthPage('login')} />
      <Route path="/signup" element={renderAuthPage('signup')} />
      <Route path="/forgot-password" element={renderAuthPage('forgot')} />
      <Route path="/terms" element={<TermsScreen onBack={() => routerNavigate('/signup')} />} />
      <Route path="*" element={<Navigate to="/login" replace state={redirectState} />} />
    </Routes>
  );
}
