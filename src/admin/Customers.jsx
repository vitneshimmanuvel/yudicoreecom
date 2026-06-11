import { useState, useEffect } from 'react'
import { Users, Mail, Phone, MapPin, Calendar, ShoppingBag, X, UserCheck, Briefcase, Plus, Save } from 'lucide-react'
import AdminLayout from './AdminLayout'

// Mock default customers if no orders are in database
const defaultCustomers = [
  {
    name: 'SpaceX Autopilot Sourcing',
    email: 'avionics-procure@spacex.com',
    phone: '+1 (310) 363-6000',
    address: 'Rocket Rd, Hawthorne, CA 90250, USA',
    dateJoined: '2025-08-14T08:00:00.000Z',
    orders: [],
    totalSpent: 0
  },
  {
    name: 'Lockheed Sourcing Lab',
    email: 'procurement@lockheedmartin.com',
    phone: '+1 (301) 897-6000',
    address: '6801 Rockledge Dr, Bethesda, MD 20817, USA',
    dateJoined: '2025-11-20T08:00:00.000Z',
    orders: [],
    totalSpent: 0
  },
  {
    name: 'Bharat Drone Aerospace',
    email: 'sourcing@bharatdrone.in',
    phone: '+91 90000 12345',
    address: 'Phase-2, Electronic City, Bengaluru, Karnataka 560100, India',
    dateJoined: '2026-02-05T08:00:00.000Z',
    orders: [],
    totalSpent: 0
  }
]

export default function Customers() {
  const [customers, setCustomers] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  
  // CRM state for selected customer
  const [crmForm, setCrmForm] = useState({
    leadStatus: 'Lead', // Lead, Contacted, Qualified, Opportunity, Customer
    pipelineStage: 'Initial Inquiry', // Initial Inquiry, Technical Review, Proposal, Negotiation, Closed Won
    estValue: '0',
    interactionNotes: ''
  })

  const [message, setMessage] = useState(null)

  const loadData = () => {
    try {
      const storedOrders = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      const clientMap = {}
      
      storedOrders.forEach(order => {
        const email = order.customer.email.trim().toLowerCase()
        if (!clientMap[email]) {
          clientMap[email] = {
            name: order.customer.name,
            email: order.customer.email,
            phone: order.customer.phone,
            address: order.customer.address,
            dateJoined: order.date,
            orders: [],
            totalSpent: 0
          }
        }
        clientMap[email].totalSpent += order.pricing.total
        clientMap[email].orders.push(order)
      })

      const combined = [...defaultCustomers]
      
      Object.keys(clientMap).forEach(email => {
        const idx = combined.findIndex(c => c.email.trim().toLowerCase() === email)
        if (idx > -1) {
          combined[idx].totalSpent += clientMap[email].totalSpent
          combined[idx].orders = [...combined[idx].orders, ...clientMap[email].orders]
        } else {
          combined.push(clientMap[email])
        }
      })

      // Attach CRM records from storage
      const crmRecords = JSON.parse(localStorage.getItem('yudicore_crm_records') || '{}')
      const loaded = combined.map(client => {
        const emailKey = client.email.trim().toLowerCase()
        const record = crmRecords[emailKey] || {
          leadStatus: client.orders.length > 0 ? 'Customer' : 'Lead',
          pipelineStage: client.orders.length > 0 ? 'Closed Won' : 'Initial Inquiry',
          estValue: client.orders.length > 0 ? client.totalSpent : 0,
          interactionNotes: ''
        }
        return { ...client, crm: record }
      })

      loaded.sort((a, b) => b.totalSpent - a.totalSpent)
      setCustomers(loaded)

      // Update active selection reference if it exists
      if (selectedCustomer) {
        const refreshedSelected = loaded.find(c => c.email === selectedCustomer.email)
        if (refreshedSelected) setSelectedCustomer(refreshedSelected)
      }
    } catch (e) {
      setCustomers(defaultCustomers)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    if (selectedCustomer && selectedCustomer.crm) {
      setCrmForm({
        leadStatus: selectedCustomer.crm.leadStatus,
        pipelineStage: selectedCustomer.crm.pipelineStage,
        estValue: selectedCustomer.crm.estValue.toString(),
        interactionNotes: selectedCustomer.crm.interactionNotes
      })
    }
  }, [selectedCustomer])

  const handleSaveCrm = (e) => {
    e.preventDefault()
    if (!selectedCustomer) return

    try {
      const crmRecords = JSON.parse(localStorage.getItem('yudicore_crm_records') || '{}')
      const emailKey = selectedCustomer.email.trim().toLowerCase()
      
      crmRecords[emailKey] = {
        leadStatus: crmForm.leadStatus,
        pipelineStage: crmForm.pipelineStage,
        estValue: parseFloat(crmForm.estValue) || 0,
        interactionNotes: crmForm.interactionNotes
      }

      localStorage.setItem('yudicore_crm_records', JSON.stringify(crmRecords))
      
      // Update logs in access
      const accessLogs = JSON.parse(localStorage.getItem('yudicore_activity_logs') || '[]')
      accessLogs.unshift({
        timestamp: new Date().toISOString(),
        user: 'System Admin',
        role: 'Systems Administrator',
        event: `Saved CRM parameters for ${selectedCustomer.name}`
      })
      localStorage.setItem('yudicore_activity_logs', JSON.stringify(accessLogs))

      setMessage('CRM records saved successfully!')
      loadData()

      setTimeout(() => setMessage(null), 3000)
    } catch (err) {
      alert('Failed to save CRM record.')
    }
  }

  return (
    <AdminLayout title="CRM & Leads Directory" subtitle="Manage prospective leads, track opportunity pipelines, record interactions, and qualify corporate accounts.">
      
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: selectedCustomer ? '1.4fr 1.6fr' : '1fr', gap: '2rem' }} className="admin-customers-layout">
        
        {/* Customers Table */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', overflowX: 'auto', height: 'fit-content' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.825rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Client</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Lead Status</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Est. Deal Value</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600', textAlign: 'center' }}>Orders</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600', textAlign: 'center' }}>Audit</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((client, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--color-border)', background: selectedCustomer?.email === client.email ? 'rgba(204,27,27,0.02)' : 'transparent' }}>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <div style={{ fontWeight: '600', color: 'var(--color-text)' }}>{client.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>{client.email}</div>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <span className="badge" style={{
                      fontSize: '0.65rem',
                      padding: '0.15rem 0.4rem',
                      background: client.crm?.leadStatus === 'Customer' ? 'rgba(16,185,129,0.06)' : client.crm?.leadStatus === 'Opportunity' ? 'rgba(59,130,246,0.06)' : 'rgba(245,158,11,0.06)',
                      color: client.crm?.leadStatus === 'Customer' ? '#10b981' : client.crm?.leadStatus === 'Opportunity' ? '#3b82f6' : '#f59e0b',
                      border: '1px solid currentColor',
                      borderRadius: 'var(--radius-sm)'
                    }}>{client.crm?.leadStatus || 'Lead'}</span>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', fontWeight: '700' }}>
                    ${(client.crm?.estValue || 0).toLocaleString()}
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', textAlign: 'center', fontWeight: '600' }}>{client.orders.length}</td>
                  <td style={{ padding: '0.75rem 0.5rem', textAlign: 'center' }}>
                    <button 
                      onClick={() => setSelectedCustomer(client)}
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                    >
                      CRM
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Customer Detail Drawer Sidebar */}
        {selectedCustomer && (
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <UserCheck size={18} style={{ color: 'var(--color-primary)' }} /> Client CRM & Leads Files
              </h3>
              <button onClick={() => setSelectedCustomer(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                <X size={18} />
              </button>
            </div>

            {/* Profile Info Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-text)', margin: '0 0 0.25rem 0' }}>{selectedCustomer.name}</h4>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>
                  Registered: {new Date(selectedCustomer.dateJoined).toLocaleDateString()}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text)', marginTop: '0.5rem' }}>
                  <Mail size={12} style={{ color: 'var(--color-primary)' }} />
                  <span>{selectedCustomer.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text)', marginTop: '0.25rem' }}>
                  <Phone size={12} style={{ color: 'var(--color-primary)' }} />
                  <span>{selectedCustomer.phone}</span>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.25rem', color: 'var(--color-text)' }}>
                  <MapPin size={12} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '0.1rem' }} />
                  <span style={{ lineHeight: '1.3', fontSize: '0.75rem' }}>{selectedCustomer.address}</span>
                </div>
              </div>
            </div>

            {/* CRM Form */}
            <form onSubmit={handleSaveCrm} style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text)' }}>
                <Briefcase size={14} style={{ color: 'var(--color-primary)' }} /> Pipeline Parameters
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Lead Status</label>
                  <select 
                    value={crmForm.leadStatus}
                    onChange={e => setCrmForm({...crmForm, leadStatus: e.target.value})}
                    style={{ width: '100%', padding: '0.45rem 0.6rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}
                  >
                    <option value="Lead">Lead</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Opportunity">Opportunity</option>
                    <option value="Customer">Customer</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Sales Pipeline Stage</label>
                  <select 
                    value={crmForm.pipelineStage}
                    onChange={e => setCrmForm({...crmForm, pipelineStage: e.target.value})}
                    style={{ width: '100%', padding: '0.45rem 0.6rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}
                  >
                    <option value="Initial Inquiry">Initial Inquiry</option>
                    <option value="Technical Review">Technical Review</option>
                    <option value="Proposal">Proposal</option>
                    <option value="Negotiation">Negotiation</option>
                    <option value="Closed Won">Closed Won</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Est. Deal Value (USD)</label>
                <input 
                  type="number"
                  value={crmForm.estValue}
                  onChange={e => setCrmForm({...crmForm, estValue: e.target.value})}
                  style={{ width: '100%', padding: '0.45rem 0.6rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Client Interactions & Call Notes</label>
                <textarea 
                  rows="3"
                  value={crmForm.interactionNotes}
                  onChange={e => setCrmForm({...crmForm, interactionNotes: e.target.value})}
                  placeholder="Record call summaries, bulk quoting discussions, or technical requests..."
                  style={{ width: '100%', padding: '0.45rem 0.6rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Save size={12} /> Save CRM Data
              </button>
            </form>

            {/* Past Transaction Orders */}
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem' }}>
              <h4 style={{ fontSize: '0.825rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '700', marginBottom: '0.75rem' }}>
                Purchase Orders made ({selectedCustomer.orders.length})
              </h4>

              {selectedCustomer.orders.length === 0 ? (
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: 0, padding: '0.5rem 0' }}>No purchase transactions completed.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '180px', overflowY: 'auto' }}>
                  {selectedCustomer.orders.map(order => (
                    <div key={order.id} style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '0.75rem', fontSize: '0.8rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', marginBottom: '0.25rem' }}>
                        <span style={{ fontFamily: 'monospace' }}>{order.id}</span>
                        <span style={{ color: 'var(--color-primary)' }}>${order.pricing.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div style={{ fontSize: '0.725rem', color: 'var(--color-text)' }}>
                        <strong>Items:</strong> {order.items.map(it => `${it.qty}x ${it.title}`).join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>

    </AdminLayout>
  )
}
