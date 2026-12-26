import { useState } from 'react';
import { api } from '../../lib/api';
import { FormField } from '../common';
import AuthMessage from './AuthMessage';

export default function LoginForm({
  initialEmail = '',
  submitting = false,
  message = '',
  messageType = 'error',
  onMessage,
  onSubmittingChange,
  onForgotPassword,
  onAuthenticated,
}) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = async (event) => {
    event.preventDefault();
    onSubmittingChange(true);
    try {
      const data = await api.login({ email, password });
      onMessage('', 'error');
      onAuthenticated(data.user);
    } catch (error) {
      onMessage(error.message, 'error');
    } finally {
      onSubmittingChange(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <FormField
        id="email"
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          onMessage('');
        }}
        required
      />

      <FormField
        id="password"
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Enter your password"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
          onMessage('');
        }}
        required
      />

      <div className="form-options">
        <label className="check-label">
          <input
            type="checkbox"
            name="rememberMe"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />
          <span>Remember me</span>
        </label>
        <a
          href="#forgot-password"
          onClick={(event) => {
            event.preventDefault();
            onForgotPassword?.(email);
          }}
        >
          Forgot password?
        </a>
      </div>

      <AuthMessage message={message} type={messageType} />

      <button className="submit-button" type="submit" disabled={submitting}>
        {submitting ? 'Logging in…' : 'Log in'} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
