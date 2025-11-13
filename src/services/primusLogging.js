import axios from 'axios'
import { PRIMUS_CONFIG } from '../config/primus.config'
import primusAuth from './primusAuth'

class PrimusLoggingService {
  createClient() {
    return axios.create({
      baseURL: PRIMUS_CONFIG.apiUrl,
      headers: {
        'Content-Type': 'application/json',
        'x-primus-tenant': PRIMUS_CONFIG.tenantId,
        'Authorization': `Bearer ${primusAuth.accessToken}`
      }
    })
  }

  async log(level, message, action, metadata = {}) {
    try {
      const client = this.createClient()
      const logEntry = {
        level,
        message,
        action,
        metadata: {
          ...metadata,
          userAgent: navigator.userAgent,
          url: window.location.href
        },
        timestamp: new Date().toISOString()
      }

      await client.post(PRIMUS_CONFIG.endpoints.logs.create, logEntry)
    } catch (error) {
      console.error('Failed to send log:', error)
    }
  }

  async info(message, action, metadata = {}) {
    await this.log('info', message, action, metadata)
  }

  async error(message, action, metadata = {}) {
    await this.log('error', message, action, metadata)
  }

  async logUserLogin(userId, email) {
    await this.info('User login', 'user.login', { userId, email })
  }

  async logUserLogout(userId) {
    await this.info('User logout', 'user.logout', { userId })
  }
}

export default new PrimusLoggingService()
