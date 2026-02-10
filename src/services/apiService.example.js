// Frontend API Service Example
// File: src/services/apiService.js

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';

class APIService {
  // Auth endpoints
  async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('church_token', data.data.token);
        localStorage.setItem('church_user', JSON.stringify(data.data.user));
      }
      return data;
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async logout() {
    try {
      const token = localStorage.getItem('church_token');
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      localStorage.removeItem('church_token');
      localStorage.removeItem('church_user');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  // Members endpoints
  async getMembers() {
    return this._fetch(`${API_BASE_URL}/members`);
  }

  async createMember(memberData) {
    return this._fetch(`${API_BASE_URL}/members`, 'POST', memberData);
  }

  async updateMember(memberId, memberData) {
    return this._fetch(`${API_BASE_URL}/members/${memberId}`, 'PUT', memberData);
  }

  async deleteMember(memberId) {
    return this._fetch(`${API_BASE_URL}/members/${memberId}`, 'DELETE');
  }

  // Finance/Matoleo endpoints
  async getMatoleo() {
    return this._fetch(`${API_BASE_URL}/finance/matoleo`);
  }

  async recordMatoleo(matoleoData) {
    return this._fetch(`${API_BASE_URL}/finance/matoleo`, 'POST', matoleoData);
  }

  async updateMatoleo(matoleoId, matoleoData) {
    return this._fetch(`${API_BASE_URL}/finance/matoleo/${matoleoId}`, 'PUT', matoleoData);
  }

  async deleteMatoleo(matoleoId) {
    return this._fetch(`${API_BASE_URL}/finance/matoleo/${matoleoId}`, 'DELETE');
  }

  // Reports endpoints
  async getMatoleoReports() {
    return this._fetch(`${API_BASE_URL}/reports/matoleo`);
  }

  async getMatoleoMonthlyReport() {
    return this._fetch(`${API_BASE_URL}/reports/matoleo/monthly`);
  }

  // Generic fetch method with token
  async _fetch(url, method = 'GET', body = null) {
    try {
      const token = localStorage.getItem('church_token');
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        ...(body && { body: JSON.stringify(body) })
      };

      const response = await fetch(url, options);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
}

export default new APIService();
