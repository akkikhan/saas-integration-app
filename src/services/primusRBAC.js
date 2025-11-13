import axios from 'axios'
import { PRIMUS_CONFIG } from '../config/primus.config'
import primusAuth from './primusAuth'

class PrimusRBACService {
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

  async getUserRoles(userId) {
    const client = this.createClient()
    const response = await client.get(PRIMUS_CONFIG.endpoints.rbac.userRoles(userId))
    return response.data.roles
  }

  async checkPermission(action, resource) {
    try {
      const client = this.createClient()
      const response = await client.post(PRIMUS_CONFIG.endpoints.rbac.checkPermission, {
        action,
        resource
      })
      return response.data.allowed
    } catch (error) {
      console.error('Permission check failed:', error)
      return false
    }
  }

  hasPermission(permissions, action, resource) {
    return permissions.some(p => 
      (p.action === '*' || p.action === action) &&
      (p.resource === '*' || p.resource === resource)
    )
  }
}

export default new PrimusRBACService()
