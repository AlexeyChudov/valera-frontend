const API_URL = import.meta.env.VITE_API_URL;
let refreshInProgress = null;

async function request(url, options = {}, mayRefresh = true) {
  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (response.status === 401) {
    if (mayRefresh) {
      if (!refreshInProgress) {
        refreshInProgress = fetch(`${API_URL}/api/auth/refresh`, {
          method: 'POST', credentials: 'include',
        }).then(result => result.ok).catch(() => false).finally(() => {
          refreshInProgress = null;
        });
      }
      if (await refreshInProgress) return request(url, options, false);
    }
    window.dispatchEvent(new Event('valera-auth-expired'));
  }

  if (!response.ok) {
    const message = await response.text();
    let detail = message;
    try {
      const parsed = JSON.parse(message);
      detail = parsed.error || parsed.title || Object.values(parsed.errors || {}).flat().join(' ') || message;
    } catch { /* server may return plain text */ }
    throw new Error(detail || `Ошибка запроса: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getValeras(role = 'User') {
  return request(role === 'Admin' ? '/api/valera' : '/api/valera/my');
}

export function registerUser(payload) {
  return request('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) }, false);
}

export function loginUser(payload) {
  return request('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }, false);
}

export function logoutUser() {
  return request('/api/auth/logout', { method: 'POST' }, false);
}

export function getCurrentUser() {
  return request('/api/auth/me');
}

export function getValera(id) {
  return request(`/api/valera/${id}`);
}

export function createValera(valera) {
  return request('/api/valera', {
    method: 'POST',
    body: JSON.stringify(valera),
  });
}

export function updateValera(id, valera) {
  return request(`/api/valera/${id}`, { method: 'PUT', body: JSON.stringify(valera) });
}

export function deleteValera(id) {
  return request(`/api/valera/${id}`, { method: 'DELETE' });
}

export function doValeraAction(id, action) {
  return request(`/api/valera/${id}/${action}`, {
    method: 'POST',
  });
}
