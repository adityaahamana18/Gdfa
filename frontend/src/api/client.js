const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').trim().replace(/\/+$/, '');
const API_BASE_URL = rawBaseUrl.endsWith('/api') ? rawBaseUrl : `${rawBaseUrl}/api`;

class ApiClient {
  constructor() {
    this.token = localStorage.getItem('gdfa_auth_token') || null;
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('gdfa_auth_token', token);
    } else {
      localStorage.removeItem('gdfa_auth_token');
    }
  }

  getHeaders(isMultipart = false) {
    const headers = {};
    if (!isMultipart) {
      headers['Content-Type'] = 'application/json';
    }
    if (this.token) {
      headers['Authorization'] = `Token ${this.token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    const isMultipart = options.body instanceof FormData;
    const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
    
    const config = {
      ...options,
      headers: {
        ...this.getHeaders(isMultipart),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);

      if (response.status === 204) {
        return null;
      }

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorMsg = data.error || data.detail || (typeof data === 'object' ? Object.entries(data).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' ') : v}`).join(' | ') : 'Request failed');
        const err = new Error(errorMsg);
        err.status = response.status;
        err.data = data;
        throw err;
      }

      return data;
    } catch (error) {
      console.error(`API Error [${options.method || 'GET'} ${endpoint}]:`, error);
      throw error;
    }
  }

  get(endpoint, params = {}) {
    const query = new URLSearchParams(params).toString();
    const url = query ? `${endpoint}?${query}` : endpoint;
    return this.request(url, { method: 'GET' });
  }

  post(endpoint, body) {
    const isMultipart = body instanceof FormData;
    return this.request(endpoint, {
      method: 'POST',
      body: isMultipart ? body : JSON.stringify(body),
    });
  }

  put(endpoint, body) {
    const isMultipart = body instanceof FormData;
    return this.request(endpoint, {
      method: 'PUT',
      body: isMultipart ? body : JSON.stringify(body),
    });
  }

  patch(endpoint, body) {
    const isMultipart = body instanceof FormData;
    return this.request(endpoint, {
      method: 'PATCH',
      body: isMultipart ? body : JSON.stringify(body),
    });
  }

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

export const api = new ApiClient();

// Named API service endpoints
export const authService = {
  login: (username, password) => api.post('/auth/login/', { username, email: username, password }),
  getMe: () => api.get('/auth/me/'),
  logout: () => api.post('/auth/logout/'),
  resetPassword: (payload) => api.post('/auth/reset-password/', payload),
  changePassword: (payload) => api.post('/auth/change-password/', payload),
  requestOtp: (username) => api.post('/auth/request-otp/', { username, email: username }),
  verifyOtpReset: (payload) => api.post('/auth/verify-otp-reset/', payload),
};

export const siteService = {
  getSettings: () => api.get('/settings/'),
  updateSettings: (data) => api.put('/settings/', data),
  getStats: () => api.get('/dashboard-stats/'),
};

export const contentService = {
  getHeroSlides: (admin = false) => api.get('/hero-slides/'),
  createHeroSlide: (data) => api.post('/hero-slides/', data),
  updateHeroSlide: (id, data) => api.patch(`/hero-slides/${id}/`, data),
  deleteHeroSlide: (id) => api.delete(`/hero-slides/${id}/`),

  getNews: (params) => api.get('/news/', params),
  getNewsDetail: (slug) => api.get(`/news/${slug}/`),
  createNews: (data) => api.post('/news/', data),
  updateNews: (slug, data) => api.patch(`/news/${slug}/`, data),
  deleteNews: (slug) => api.delete(`/news/${slug}/`),
  publishNews: (slug) => api.post(`/news/${slug}/publish/`),
  unpublishNews: (slug) => api.post(`/news/${slug}/unpublish/`),

  getCategories: () => api.get('/news-categories/'),
  getTags: () => api.get('/news-tags/'),

  getAlbums: (params) => api.get('/gallery-albums/', params),
  getAlbumDetail: (slug) => api.get(`/gallery-albums/${slug}/`),
  createAlbum: (data) => api.post('/gallery-albums/', data),
  updateAlbum: (slug, data) => api.patch(`/gallery-albums/${slug}/`, data),
  deleteAlbum: (slug) => api.delete(`/gallery-albums/${slug}/`),

  getMediaAssets: (albumId) => api.get('/media-assets/', { album: albumId }),
  createMediaAsset: (data) => api.post('/media-assets/', data),
  deleteMediaAsset: (id) => api.delete(`/media-assets/${id}/`),

  getDocuments: (params) => api.get('/documents/', params),
  createDocument: (data) => api.post('/documents/', data),
  updateDocument: (slug, data) => api.patch(`/documents/${slug}/`, data),
  deleteDocument: (slug) => api.delete(`/documents/${slug}/`),

  getSponsors: () => api.get('/sponsors/'),
  createSponsor: (data) => api.post('/sponsors/', data),
  updateSponsor: (id, data) => api.patch(`/sponsors/${id}/`, data),
  deleteSponsor: (id) => api.delete(`/sponsors/${id}/`),

  getPages: () => api.get('/pages/'),
  getPage: (slug) => api.get(`/pages/${slug}/`),
  updatePage: (slug, data) => api.patch(`/pages/${slug}/`, data),
};

export const governanceService = {
  getCategories: () => api.get('/committee-categories/'),
  getMembers: (params) => api.get('/committee-members/', params),
  createMember: (data) => api.post('/committee-members/', data),
  updateMember: (id, data) => api.patch(`/committee-members/${id}/`, data),
  deleteMember: (id) => api.delete(`/committee-members/${id}/`),
  toggleArchiveMember: (id) => api.post(`/committee-members/${id}/toggle_archive/`),
};

export const footballService = {
  getVenues: () => api.get('/venues/'),
  createVenue: (data) => api.post('/venues/', data),
  updateVenue: (id, data) => api.patch(`/venues/${id}/`, data),
  deleteVenue: (id) => api.delete(`/venues/${id}/`),

  getClubs: (params) => api.get('/clubs/', params),
  getClubDetail: (id) => api.get(`/clubs/${id}/`),
  createClub: (data) => api.post('/clubs/', data),
  updateClub: (id, data) => api.patch(`/clubs/${id}/`, data),
  deleteClub: (id) => api.delete(`/clubs/${id}/`),

  getOfficials: (params) => api.get('/officials/', params),
  createOfficial: (data) => api.post('/officials/', data),
  updateOfficial: (id, data) => api.patch(`/officials/${id}/`, data),
  deleteOfficial: (id) => api.delete(`/officials/${id}/`),

  getCompetitions: (params) => api.get('/competitions/', params),
  getCompetitionOverview: (slug) => api.get(`/competitions/${slug}/full_overview/`),
  createCompetition: (data) => api.post('/competitions/', data),
  updateCompetition: (slug, data) => api.patch(`/competitions/${slug}/`, data),
  deleteCompetition: (slug) => api.delete(`/competitions/${slug}/`),
  recalculateStandings: (slug) => api.post(`/competitions/${slug}/recalculate_standings/`),

  getMatches: (params) => api.get('/matches/', params),
  createMatch: (data) => api.post('/matches/', data),
  updateMatch: (id, data) => api.patch(`/matches/${id}/`, data),
  deleteMatch: (id) => api.delete(`/matches/${id}/`),
  recordScore: (id, data) => api.post(`/matches/${id}/record_score/`, data),

  getStandings: (params) => api.get('/standings/', params),
  getEntries: (params) => api.get('/competition-entries/', params),
  addEntry: (data) => api.post('/competition-entries/', data),
  removeEntry: (id) => api.delete(`/competition-entries/${id}/`),
};

export const enquiryService = {
  submitEnquiry: (data) => api.post('/enquiries/', data),
  getEnquiries: (params) => api.get('/enquiries/', params),
  updateEnquiry: (id, data) => api.patch(`/enquiries/${id}/`, data),
  deleteEnquiry: (id) => api.delete(`/enquiries/${id}/`),
};

export const adminUserService = {
  getUsers: () => api.get('/users/'),
  createUser: (data) => api.post('/users/', data),
  updateUser: (id, data) => api.patch(`/users/${id}/`, data),
  deleteUser: (id) => api.delete(`/users/${id}/`),
  getAuditLogs: (params) => api.get('/audit-logs/', params),
};

