const TOKEN_KEY = 'ah_session_token';

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors (private mode / quota).
  }
}

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = { ...options.headers };
  const token = getStoredToken();
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (options.body && !isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  let response;
  try {
    response = await fetch(path, {
      credentials: 'include',
      ...options,
      headers,
      body:
        options.body && !isFormData && typeof options.body !== 'string'
          ? JSON.stringify(options.body)
          : options.body,
    });
  } catch {
    const error = new Error('Cannot reach the API server. Start MongoDB and run npm run server.');
    error.isNetworkError = true;
    throw error;
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => ({}))
    : {};

  if (!response.ok) {
    if (response.status === 401 && path === '/api/auth/me') {
      setStoredToken('');
    }
    const fallback =
      response.status >= 502 || (response.status === 500 && !data.error)
        ? 'Database API is unreachable. Set MONGODB_URI in .env and run npm run server.'
        : `Request failed (${response.status})`;
    const error = new Error(data.error || fallback);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  health: () => request('/api/health'),

  // Auth & Email OTP
  getAuthConfig: () => request('/api/auth/config', { cache: 'no-store' }),
  googleLogin: async (credential) => {
    const data = await request('/api/auth/google', { method: 'POST', body: { credential } });
    if (data.token) setStoredToken(data.token);
    return data;
  },
  sendOtp: (email, name = '') =>
    request('/api/auth/send-otp', { method: 'POST', body: { email, name } }),
  verifyOtp: (email, otp) =>
    request('/api/auth/verify-otp', { method: 'POST', body: { email, otp } }),
  signup: async (payload) => {
    const data = await request('/api/auth/signup', { method: 'POST', body: payload });
    if (data.token) setStoredToken(data.token);
    return data;
  },
  login: async (payload) => {
    const data = await request('/api/auth/login', { method: 'POST', body: payload });
    if (data.token) setStoredToken(data.token);
    return data;
  },
  sendForgotPasswordOtp: (email) =>
    request('/api/auth/forgot-password/send-otp', { method: 'POST', body: { email } }),
  resetPassword: (payload) =>
    request('/api/auth/forgot-password/reset', { method: 'POST', body: payload }),
  changePassword: (payload) =>
    request('/api/auth/change-password', { method: 'POST', body: payload }),
  logout: async () => {
    try {
      return await request('/api/auth/logout', { method: 'POST' });
    } finally {
      setStoredToken('');
    }
  },
  getMe: () => request('/api/auth/me', { cache: 'no-store' }),

  // Users
  updateProfile: (payload) =>
    request('/api/users/me', { method: 'PATCH', body: payload }),
  uploadAvatar: (file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return request('/api/users/me/avatar', { method: 'POST', body: formData });
  },
  toggleSaved: (listingId) =>
    request(`/api/users/me/saved/${encodeURIComponent(listingId)}`, {
      method: 'PUT',
    }),
  updatePreferences: (prefs) =>
    request('/api/users/me/preferences', { method: 'PATCH', body: prefs }),

  // Images (MongoDB GridFS)
  uploadImages: (files) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('images', file));
    return request('/api/images', { method: 'POST', body: formData });
  },

  // Listings
  getListings: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== ''),
    ).toString();
    return request(`/api/listings${qs ? `?${qs}` : ''}`);
  },
  createListing: (payload) =>
    request('/api/listings', { method: 'POST', body: payload }),
  updateListing: (id, payload) =>
    request(`/api/listings/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: payload,
    }),
  deleteListing: (id) =>
    request(`/api/listings/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  // Orders
  getOrders: () => request('/api/orders'),
  createOrder: (payload) =>
    request('/api/orders', { method: 'POST', body: payload }),
  updateOrderStatus: (orderCode, status) =>
    request(`/api/orders/${encodeURIComponent(orderCode)}/status`, {
      method: 'PATCH',
      body: { status },
    }),

  // Conversations & Messages
  getConversations: () => request('/api/conversations'),
  startConversation: (listingId) =>
    request('/api/conversations', { method: 'POST', body: { listingId } }),
  sendMessage: (conversationId, text) =>
    request(`/api/conversations/${encodeURIComponent(conversationId)}/messages`, {
      method: 'POST',
      body: { text },
    }),
  reportConversation: (conversationId) =>
    request(`/api/conversations/${encodeURIComponent(conversationId)}/report`, {
      method: 'POST',
    }),

  // Notifications
  getNotifications: () => request('/api/notifications'),
  markAllNotificationsRead: () =>
    request('/api/notifications/read-all', { method: 'POST' }),
  markNotificationRead: (id) =>
    request(`/api/notifications/${encodeURIComponent(id)}/read`, {
      method: 'PATCH',
    }),

  // Support email & Customer Support Bot chat (MongoDB `supportconversations`)
  sendSupportRequest: (payload) =>
    request('/api/support', { method: 'POST', body: payload }),
  getSupportChat: () => request('/api/support/chat'),
  sendSupportBotMessage: (text) =>
    request('/api/support/chat/messages', { method: 'POST', body: { text } }),
  resetSupportChat: () =>
    request('/api/support/chat/reset', { method: 'POST' }),
};
