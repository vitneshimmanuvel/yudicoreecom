import { useState, useEffect } from 'react'
import { Shield, Key, Eye, Clock, Save } from 'lucide-react'
import AdminLayout from './AdminLayout'

const defaultLogs = [
  { timestamp: '2026-06-11T10:15:22.000Z', user: 'Sarah Jenkins', role: 'Support Specialist', event: 'Audited support ticket TCK-30294' },
  { timestamp: '2026-06-11T09:44:10.000Z', user: 'System Agent', role: 'Logistics Officer', event: 'Marked order YC-84910283 to Shipped state' },
  { timestamp: '2026-06-11T07:20:05.000Z', user: 'Dr. Ramesh Kumar', role: 'Sourcing Specialist', event: 'Restocked +50 units of Defence-Grade 5G MiFi System' },
  { timestamp: '2026-06-10T16:12:45.000Z', user: 'System Admin', role: 'Systems Administrator', event: 'Saved dynamic announcements promotions bar configurations' },
  { timestamp: '2026-06-10T11:05:00.000Z', user: 'Sarah Jenkins', role: 'Support Specialist', event: 'Approved warranty claims certificate SN: YC-SN-19840A' }
]

export default function Access() {
  const [logs, setLogs] = useState([])
  
  // Roles and Permissions Toggles State
  const [roles, setRoles] = useState({
    admin: {
      catalogEdit: true,
      orderFulfill: true,
      promotionsEdit: true,
      systemConfig: true
    },
    sourcing: {
      catalogEdit: true,
      orderFulfill: false,
      promotionsEdit: false,
      systemConfig: false
    },
    logistics: {
      catalogEdit: false,
      orderFulfill: true,
      promotionsEdit: false,
      systemConfig: false
    },
    support: {
      catalogEdit: false,
      orderFulfill: false,
      promotionsEdit: false,
      systemConfig: false
    }
  })

  const [message, setMessage] = useState(null)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('yudicore_activity_logs')
      if (stored) {
        setLogs(JSON.parse(stored))
      } else {
        localStorage.setItem('yudicore_activity_logs', JSON.stringify(defaultLogs))
        setLogs(defaultLogs)
      }
    } catch (e) {
      setLogs(defaultLogs)
    }

    try {
      const storedRoles = localStorage.getItem('yudicore_user_roles')
      if (storedRoles) setRoles(JSON.parse(storedRoles))
    } catch (e) {}
  }, [])

  const handleToggle = (roleKey, permissionKey) => {
    const updated = {
      ...roles,
      [roleKey]: {
        ...roles[roleKey],
        [permissionKey]: !roles[roleKey][permissionKey]
      }
    }
    setRoles(updated)
  }

  const handleSave = (e) => {
    e.preventDefault()
    
    // Save to local storage
    localStorage.setItem('yudicore_user_roles', JSON.stringify(roles))
    
    // Log this event!
    const newLog = {
      timestamp: new Date().toISOString(),
      user: 'System Admin',
      role: 'Systems Administrator',
      event: 'Updated Role-Based Access Control (RBAC) permission parameters'
    }
    
    const updatedLogs = [newLog, ...logs]
    localStorage.setItem('yudicore_activity_logs', JSON.stringify(updatedLogs))
    setLogs(updatedLogs)
    
    setMessage('Permission levels updated and logged successfully!')
    
    window.dispatchEvent(new Event('storage'))
    setTimeout(() => setMessage(null), 3000)
  }

  return (
    <AdminLayout title="User Roles & Access" subtitle="Configure role-based access control (RBAC) scopes and audit system activity logs.">
      
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2.5rem' }} className="admin-access-grid">
        
        {/* Left Side: Role Toggles */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            <Key size={18} style={{ color: 'var(--color-primary)' }} /> Role-Based Permission Matrix
          </h3>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Systems Admin */}
            <div>
              <h4 style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>Systems Administrator</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.8rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.admin.catalogEdit} onChange={() => handleToggle('admin', 'catalogEdit')} /> Catalog Sourcing Edit
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.admin.orderFulfill} onChange={() => handleToggle('admin', 'orderFulfill')} /> Order Fulfillment
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.admin.promotionsEdit} onChange={() => handleToggle('admin', 'promotionsEdit')} /> Banners & Promos
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.admin.systemConfig} onChange={() => handleToggle('admin', 'systemConfig')} /> RBAC Scope Config
                </label>
              </div>
            </div>

            {/* Sourcing Specialist */}
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
              <h4 style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>Sourcing Specialist (Inventory)</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.8rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.sourcing.catalogEdit} onChange={() => handleToggle('sourcing', 'catalogEdit')} /> Catalog Sourcing Edit
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.sourcing.orderFulfill} onChange={() => handleToggle('sourcing', 'orderFulfill')} /> Order Fulfillment
                </label>
              </div>
            </div>

            {/* Logistics Officer */}
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
              <h4 style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>Logistics Officer (Shipping)</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.8rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.logistics.catalogEdit} onChange={() => handleToggle('logistics', 'catalogEdit')} /> Catalog Sourcing Edit
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.logistics.orderFulfill} onChange={() => handleToggle('logistics', 'orderFulfill')} /> Order Fulfillment
                </label>
              </div>
            </div>

            {/* Support Specialist */}
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
              <h4 style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>Support Specialist (Tickets)</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.8rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.support.catalogEdit} onChange={() => handleToggle('support', 'catalogEdit')} /> Catalog Sourcing Edit
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={roles.support.orderFulfill} onChange={() => handleToggle('support', 'orderFulfill')} /> Order Fulfillment
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.65rem' }}>
              Save Scopes Matrix
            </button>
          </form>
        </div>

        {/* Right Side: Activity Logs */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            <Clock size={18} style={{ color: 'var(--color-primary)' }} /> Live Audit Activity Logs
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '420px', overflowY: 'auto' }}>
            {logs.map((log, idx) => (
              <div key={idx} style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '0.75rem', fontSize: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)', marginBottom: '0.2rem', fontSize: '0.7rem' }}>
                  <span style={{ fontWeight: '600' }}>{log.user} ({log.role})</span>
                  <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
                <div style={{ color: 'var(--color-text)', fontWeight: '500', lineHeight: '1.4' }}>
                  {log.event}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </AdminLayout>
  )
}
