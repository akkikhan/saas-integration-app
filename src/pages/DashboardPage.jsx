import React from 'react'
import { useNavigate } from 'react-router-dom'
import { usePrimus } from '../contexts/PrimusContext'

export const DashboardPage = () => {
  const { user, logout, hasPermission, permissions } = usePrimus()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const getRoleBadgeStyle = (role) => {
    const styles = {
      platform_admin: { bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', shadow: 'rgba(240, 147, 251, 0.4)' },
      tenant_admin: { bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', shadow: 'rgba(79, 172, 254, 0.4)' },
      user: { bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', shadow: 'rgba(67, 233, 123, 0.4)' }
    }
    return styles[role] || styles.user
  }

  const roleStyle = getRoleBadgeStyle(user?.role)

  return (
    <div style={{ 
      minHeight: '100vh',
      padding: '40px 20px'
    }}>
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto'
      }}>
        {/* Header Card */}
        <div style={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          padding: '40px',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          marginBottom: '30px',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          animation: 'fadeIn 0.5s ease'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '12px' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  color: 'white',
                  fontWeight: 'bold',
                  boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)'
                }}>
                  {user?.email?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 style={{ 
                    fontSize: '32px',
                    fontWeight: '700',
                    marginBottom: '8px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    Welcome Back!
                  </h1>
                  <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '8px' }}>
                    {user?.email}
                  </p>
                  <span style={{ 
                    display: 'inline-block',
                    padding: '6px 16px',
                    background: roleStyle.bg,
                    color: 'white',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: '600',
                    boxShadow: `0 4px 12px ${roleStyle.shadow}`,
                    textTransform: 'capitalize'
                  }}>
                    {user?.role?.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              style={{ 
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: '600',
                boxShadow: '0 4px 15px rgba(245, 87, 108, 0.4)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 6px 20px rgba(245, 87, 108, 0.6)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 4px 15px rgba(245, 87, 108, 0.4)'
              }}
            >
              🚪 Sign Out
            </button>
          </div>
        </div>

        {/* Permissions Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '24px',
          marginBottom: '30px'
        }}>
          {hasPermission('read', 'users') && (
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              padding: '32px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)'
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}
            >
              <div style={{ 
                width: '50px',
                height: '50px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                marginBottom: '16px',
                boxShadow: '0 6px 15px rgba(102, 126, 234, 0.4)'
              }}>
                👥
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '10px', color: '#1e293b' }}>
                Users Management
              </h3>
              <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>
                View and manage user accounts, profiles, and access controls across your organization.
              </p>
            </div>
          )}

          {hasPermission('write', 'users') && (
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              padding: '32px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)'
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}
            >
              <div style={{ 
                width: '50px',
                height: '50px',
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                marginBottom: '16px',
                boxShadow: '0 6px 15px rgba(79, 172, 254, 0.4)'
              }}>
                ✏️
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '10px', color: '#1e293b' }}>
                Create Users
              </h3>
              <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>
                Full access to create, modify, and delete user accounts with advanced permissions.
              </p>
            </div>
          )}

          {hasPermission('read', 'roles') && (
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              padding: '32px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)'
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}
            >
              <div style={{ 
                width: '50px',
                height: '50px',
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                marginBottom: '16px',
                boxShadow: '0 6px 15px rgba(250, 112, 154, 0.4)'
              }}>
                🔐
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '10px', color: '#1e293b' }}>
                Roles & Permissions
              </h3>
              <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>
                Configure and manage role-based access controls and permission matrices.
              </p>
            </div>
          )}

          {hasPermission('read', 'logs') && (
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              padding: '32px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)'
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}
            >
              <div style={{ 
                width: '50px',
                height: '50px',
                background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                marginBottom: '16px',
                boxShadow: '0 6px 15px rgba(168, 237, 234, 0.4)'
              }}>
                📊
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '10px', color: '#1e293b' }}>
                Audit Logs
              </h3>
              <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>
                Monitor system activity and view comprehensive audit trails for compliance.
              </p>
            </div>
          )}
        </div>

        {/* Integration Status Card */}
        <div style={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          padding: '40px',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              boxShadow: '0 4px 12px rgba(67, 233, 123, 0.4)'
            }}>
              ⚡
            </div>
            <h3 style={{ 
              fontSize: '24px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Integration Status
            </h3>
          </div>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px'
          }}>
            {[
              { icon: '🔑', label: 'Authentication', status: 'Active', color: '#43e97b' },
              { icon: '🛡️', label: 'RBAC', status: 'Configured', color: '#667eea' },
              { icon: '📝', label: 'Logging', status: 'Enabled', color: '#4facfe' },
              { icon: '🎫', label: 'Token Management', status: 'Working', color: '#f093fb' }
            ].map((item, i) => (
              <div key={i} style={{
                padding: '20px',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,240,240,0.9) 100%)',
                borderRadius: '16px',
                border: '1px solid rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>{item.icon}</div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b', marginBottom: '6px' }}>
                  {item.label}
                </div>
                <div style={{ 
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: item.color
                }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: item.color,
                    boxShadow: `0 0 8px ${item.color}`
                  }}></span>
                  {item.status}
                </div>
              </div>
            ))}
          </div>
          <div style={{ 
            marginTop: '24px',
            padding: '16px',
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
            borderRadius: '12px',
            fontSize: '14px',
            color: '#64748b'
          }}>
            <strong style={{ color: '#667eea' }}>💡 Tip:</strong> You have <strong>{permissions.length}</strong> active permission{permissions.length !== 1 ? 's' : ''} based on your role.
          </div>
        </div>
      </div>
    </div>
  )
}
