export const PRIMUS_CONFIG = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  tenantId: import.meta.env.VITE_PRIMUS_TENANT_ID,
  projectId: import.meta.env.VITE_PRIMUS_PROJECT_ID,
  apiKey: import.meta.env.VITE_PRIMUS_API_KEY,

  // API Endpoints
  endpoints: {
    auth: {
      login: '/auth/login',
      logout: '/auth/logout',
      me: '/auth/me',
      refresh: '/auth/refresh',
      azureLogin: '/auth/azure/login'
    },
    rbac: {
      roles: '/rbac/roles',
      permissions: '/rbac/permissions',
      checkPermission: '/rbac/check',
      userRoles: (userId) => `/rbac/users/${userId}/roles`
    },
    logs: {
      create: '/logs',
      query: '/logs'
    }
  }
};

// Validate configuration
if (!PRIMUS_CONFIG.tenantId || !PRIMUS_CONFIG.apiKey) {
  console.warn('⚠️ Primus configuration missing! Check your .env file.');
}
