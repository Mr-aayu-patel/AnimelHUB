import GoogleIcon from './GoogleIcon';

export default function SocialAuth({ isSignup, onSwitchTab, onGoogleClick }) {
  return (
    <>
      <div className="divider"><span>Or continue with</span></div>
      <button
        className="google-button"
        type="button"
        onClick={onGoogleClick}
      >
        <GoogleIcon /> Continue with Google
      </button>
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
