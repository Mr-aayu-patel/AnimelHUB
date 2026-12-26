import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api';

export function useAuthSession() {
  const routerNavigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [sessionError, setSessionError] = useState('');
  const [googleClientId, setGoogleClientId] = useState('');

  const restoreSession = useCallback(async () => {
    setSessionError('');
    try {
      const [meRes, cfgRes] = await Promise.allSettled([
        api.getMe(),
        api.getAuthConfig(),
      ]);

      if (cfgRes.status === 'fulfilled') {
        setGoogleClientId(cfgRes.value.googleClientId || '');
      }

      if (meRes.status === 'fulfilled') {
        setCurrentUser(meRes.value.user || null);
      } else if (meRes.reason?.status === 401) {
        setCurrentUser(null);
      } else {
        setSessionError(meRes.reason?.message || 'Unable to connect to the server.');
      }
    } finally {
      setAuthReady(true);
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // Clear client session even if network disconnects.
    }
    setCurrentUser(null);
    routerNavigate('/login', { replace: true });
    window.scrollTo({ top: 0 });
  }, [routerNavigate]);

  const openAuthView = useCallback(
    (tab = 'login') => {
      setCurrentUser(null);
      routerNavigate(tab === 'signup' ? '/signup' : '/login', { replace: true });
      window.scrollTo({ top: 0 });
    },
    [routerNavigate],
  );

  const clearSessionError = useCallback(() => {
    setSessionError('');
  }, []);

  return {
    currentUser,
    setCurrentUser,
    authReady,
    sessionError,
    clearSessionError,
    googleClientId,
    restoreSession,
    logout,
    openAuthView,
  };
}
