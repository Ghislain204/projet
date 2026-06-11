const API = {
  BASE: '/api',
  TOKEN_KEY: 'ml_token',
  REFRESH_KEY: 'ml_refresh',
  USER_KEY: 'ml_user',

  getToken() { return localStorage.getItem(this.TOKEN_KEY); },
  setToken(t) { localStorage.setItem(this.TOKEN_KEY, t); },
  getRefresh() { return localStorage.getItem(this.REFRESH_KEY); },
  setRefresh(r) { localStorage.setItem(this.REFRESH_KEY, r); },
  setUser(u) { localStorage.setItem(this.USER_KEY, JSON.stringify(u)); },
  getUser() { try { return JSON.parse(localStorage.getItem(this.USER_KEY)) || null; } catch { return null; } },
  clearAuth() { localStorage.removeItem(this.TOKEN_KEY); localStorage.removeItem(this.REFRESH_KEY); localStorage.removeItem(this.USER_KEY); },
  isAuthenticated() { return !!this.getToken(); },

  async request(method, path, body, _retried) {
    const headers = { 'Content-Type': 'application/json' };
    const token = this.getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const opts = { method, headers };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(`${this.BASE}${path}`, opts);
    if (res.status === 401 && !_retried && await this.refreshToken()) {
      return this.request(method, path, body, true);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { detail: text }; }
    if (!res.ok) throw { status: res.status, ...data };
    return data;
  },

  get(path) { return this.request('GET', path); },
  post(path, body) { return this.request('POST', path, body); },
  patch(path, body) { return this.request('PATCH', path, body); },
  del(path) { return this.request('DELETE', path); },

  async login(email, password) {
    const data = await this.post('/accounts/login/', { email, password });
    this.setToken(data.access);
    this.setRefresh(data.refresh);
    const profile = await this.get('/accounts/profile/');
    this.setUser(profile);
    return profile;
  },

  async register(payload) {
    const data = await this.post('/accounts/register/', payload);
    if (data.access) {
      this.setToken(data.access);
      this.setRefresh(data.refresh);
      try { const profile = await this.get('/accounts/profile/'); this.setUser(profile); } catch {}
    }
    return data;
  },

  async refreshToken() {
    const refresh = this.getRefresh();
    if (!refresh) return false;
    try {
      const res = await fetch(`${this.BASE}/accounts/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh }),
      });
      if (!res.ok) { this.clearAuth(); return false; }
      const data = await res.json();
      this.setToken(data.access);
      return true;
    } catch { this.clearAuth(); return false; }
  },

  logout() { this.clearAuth(); window.location.href = '/'; },

  async profileUpdate(payload) {
    const data = await this.patch('/accounts/profile/', payload);
    const user = this.getUser();
    if (user) this.setUser({ ...user, ...payload });
    return data;
  },

  users: { list: () => API.get('/accounts/users/') },
  filieres: { list: () => API.get('/matching/filieres/') },
  niveaux: { list: () => API.get('/matching/niveaux/') },
  matieres: { list: () => API.get('/matching/matieres/') },
  skills: { list: () => API.get('/matching/skills/'), create: (p) => API.post('/matching/skills/', p), delete: (id) => API.del(`/matching/skills/${id}/`) },
  timeslots: { list: () => API.get('/matching/timeslots/'), create: (p) => API.post('/matching/timeslots/', p), delete: (id) => API.del(`/matching/timeslots/${id}/`) },
  mentorats: { list: () => API.get('/matching/mentorats/'), create: (p) => API.post('/matching/mentorats/', p), update: (id, p) => API.patch(`/matching/mentorats/${id}/`, p) },
  matches: { list: () => API.get('/matching/matches/') },
  conversations: { list: () => API.get('/messaging/conversations/') },
  messages: { list: (id) => API.get(`/messaging/conversations/${id}/messages/`), send: (id, p) => API.post(`/messaging/conversations/${id}/messages/`, p) },
};

window.API = API;

// Utility: theme management
(function() {
  const theme = localStorage.getItem('ml_theme') || 'dark';
  document.documentElement.classList.toggle('dark', theme === 'dark');
})();
