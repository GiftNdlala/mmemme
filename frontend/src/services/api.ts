export const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/$/, '') || 'http://localhost:8000';
export const USE_REAL_API = (process.env.REACT_APP_USE_REAL_API || 'false') === 'true';

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE_URL}/api${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

export const realCategoriesApi = {
  getAll: () => request('/categories/'),
  create: (payload: unknown) => request('/categories/', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: string, payload: unknown) => request(`/categories/${id}/`, { method: 'PATCH', body: JSON.stringify(payload) }),
  delete: (id: string) => request(`/categories/${id}/`, { method: 'DELETE' }),
};

export const realProductsApi = {
  getAll: () => request('/products/'),
  create: (payload: unknown) => request('/products/', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: string, payload: unknown) => request(`/products/${id}/`, { method: 'PATCH', body: JSON.stringify(payload) }),
  delete: (id: string) => request(`/products/${id}/`, { method: 'DELETE' }),
};

export const realOrdersApi = {
  getAll: () => request('/orders/'),
  updateStatus: (id: string, statusVal: string) => request(`/orders/${id}/`, { method: 'PATCH', body: JSON.stringify({ status: statusVal }) }),
  checkout: (payload: unknown) => request('/orders/checkout/', { method: 'POST', body: JSON.stringify(payload) }),
};

export const realTransactionsApi = {
  getAll: () => request('/transactions/'),
};

export const authApi = {
  me: () => request('/auth/me/'),
  login: (payload: { email: string; password: string }) => request('/auth/login/', { method: 'POST', body: JSON.stringify(payload) }),
  refresh: () => request('/auth/token/refresh/'),
  logout: () => request('/auth/logout/', { method: 'POST' }),
};
