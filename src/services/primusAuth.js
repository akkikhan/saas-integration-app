import axios from 'axios'
import { PRIMUS_CONFIG } from '../config/primus.config'

class PrimusAuthService {
  constructor() {
    this.apiUrl = PRIMUS_CONFIG.apiUrl
    this.tenantId = PRIMUS_CONFIG.tenantId
    this.accessToken = localStorage.getItem('primus_access_token')
    this.refreshToken = localStorage.getItem('primus_refresh_token')
  }

  createClient(includeAuth = false) {
    const headers = {
      'Content-Type': 'application/json',
      'x-primus-tenant': this.tenantId
    }

    if (includeAuth && this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`
    }

    return axios.create({
      baseURL: this.apiUrl,
      headers
    })
  }

  async login(email, password) {
    const client = this.createClient(false)
    const response = await client.post(PRIMUS_CONFIG.endpoints.auth.login, {
      email,
      password
    })

    this.accessToken = response.data.accessToken
    this.refreshToken = response.data.refreshToken
    localStorage.setItem('primus_access_token', this.accessToken)
    localStorage.setItem('primus_refresh_token', this.refreshToken)

    return response.data.user
  }

  async logout() {
    try {
      const client = this.createClient(true)
      await client.post(PRIMUS_CONFIG.endpoints.auth.logout)
    } finally {
      this.accessToken = null
      this.refreshToken = null
      localStorage.removeItem('primus_access_token')
      localStorage.removeItem('primus_refresh_token')
    }
  }

  async getCurrentUser() {
    const client = this.createClient(true)
    const response = await client.get(PRIMUS_CONFIG.endpoints.auth.me)
    return response.data.user
  }

  async refreshAccessToken() {
    const client = this.createClient(false)
    const response = await client.post(PRIMUS_CONFIG.endpoints.auth.refresh, {
      refreshToken: this.refreshToken
    })

    this.accessToken = response.data.accessToken
    localStorage.setItem('primus_access_token', this.accessToken)
    return this.accessToken
  }

  isAuthenticated() {
    return !!this.accessToken
  }

  initiateAzureLogin() {
    window.location.href = `${this.apiUrl}${PRIMUS_CONFIG.endpoints.auth.azureLogin}?tenant=${this.tenantId}`
  }
}

export default new PrimusAuthService()
