import { useEffect, useRef } from 'react';
import GoogleIcon from './GoogleIcon';

const GSI_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

export default function SocialAuth({
  isSignup,
  googleClientId = '',
  onSwitchTab,
  onGoogleClick,
  onGoogleCredential,
}) {
  const buttonContainerRef = useRef(null);
  const credentialHandlerRef = useRef(onGoogleCredential);

  useEffect(() => {
    credentialHandlerRef.current = onGoogleCredential;
  }, [onGoogleCredential]);

  useEffect(() => {
    if (!googleClientId || !buttonContainerRef.current) return undefined;

    let cancelled = false;

    const renderGoogleButton = () => {
      if (cancelled || !window.google?.accounts?.id || !buttonContainerRef.current) {
        return;
      }
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: (response) => {
          if (response?.credential) {
            credentialHandlerRef.current?.(response.credential);
          }
        },
      });
      buttonContainerRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(buttonContainerRef.current, {
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        text: isSignup ? 'signup_with' : 'continue_with',
        width: Math.min(380, buttonContainerRef.current.offsetWidth || 340),
      });
    };

    const existingScript = document.querySelector(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (window.google?.accounts?.id) {
      renderGoogleButton();
    } else if (existingScript) {
      existingScript.addEventListener('load', renderGoogleButton);
      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', renderGoogleButton);
      };
    } else {
      const script = document.createElement('script');
      script.src = GSI_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = renderGoogleButton;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
    };
  }, [googleClientId, isSignup]);

  return (
    <>
      <div className="divider"><span>Or continue with</span></div>

      {googleClientId ? (
        <div
          ref={buttonContainerRef}
          className="google-gsi-slot"
          aria-label="Continue with Google"
        />
      ) : (
        <button
          className="google-button"
          type="button"
          onClick={onGoogleClick}
        >
          <GoogleIcon /> Continue with Google
        </button>
      )}

      <p className="switch-prompt">
        {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button type="button" onClick={() => onSwitchTab(isSignup ? 'login' : 'signup')}>
          {isSignup ? 'Log in' : 'Sign up'}
        </button>
      </p>
      <p className="copyright">© {new Date().getFullYear()} Animal-Hub. All rights reserved.</p>
    </>
  );
}
