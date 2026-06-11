import { useState, useEffect } from 'react'
import { MessageSquare, AlertCircle, Clock, User, CheckCircle, Save, X } from 'lucide-react'
import AdminLayout from './AdminLayout'

const defaultTickets = [
  {
    id: 'TCK-84091',
    customerEmail: 'avionics-procure@spacex.com',
    productName: 'Defence-Grade 5G MiFi System',
    subject: 'Carrier handshake timeout on private LTE network',
    priority: 'Critical', // Low, Medium, High, Critical
    status: 'In Progress', // Open, In Progress, Resolved, Closed
    assignedTo: 'Dr. Ramesh Kumar (Network Lab)',
    resolution: '',
    dateCreated: '2026-06-08T10:14:00.000Z'
  },
  {
    id: 'TCK-30294',
    customerEmail: 'procurement@lockheedmartin.com',
    productName: 'Multi-Camera Edge AI System',
    subject: 'FPS drops below 10 under low-light threshold detection',
    priority: 'High',
    status: 'Open',
    assignedTo: 'Sarah Jenkins (Computer Vision)',
    resolution: '',
    dateCreated: '2026-06-10T14:30:00.000Z'
  },
  {
    id: 'TCK-19840',
    customerEmail: 'sourcing@bharatdrone.in',
    productName: 'Autonomous Drone Compute Platform',
    subject: 'Autopilot serial bus protocol sync validation succeeded',
    priority: 'Medium',
    status: 'Resolved',
    assignedTo: 'Vikram Singh (Autopilot BSP)',
    resolution: 'Successfully adjusted serial baud rate to 115200 and updated firmware patch v2.4.',
    dateCreated: '2026-06-05T09:00:00.000Z'
  }
]

export default function Tickets() {
  const [tickets, setTickets] = useState([])
  const [editingTicket, setEditingTicket] = useState(null)
  const [editForm, setEditForm] = useState({
    status: '',
    priority: '',
    assignedTo: '',
    resolution: ''
  })
  
  const [message, setMessage] = useState(null)

  const loadTickets = () => {
    try {
      const stored = localStorage.getItem('yudicore_support_tickets')
      if (stored) {
        setTickets(JSON.parse(stored))
      } else {
        localStorage.setItem('yudicore_support_tickets', JSON.stringify(defaultTickets))
        setTickets(defaultTickets)
      }
    } catch (e) {
      setTickets(defaultTickets)
    }
  }

  useEffect(() => {
    loadTickets()
  }, [])

  const startEdit = (ticket) => {
    setEditingTicket(ticket)
    setEditForm({
      status: ticket.status,
      priority: ticket.priority,
      assignedTo: ticket.assignedTo || '',
      resolution: ticket.resolution || ''
    })
  }

  const saveTicket = (e) => {
    e.preventDefault()
    if (!editingTicket) return

    try {
      const updated = tickets.map(t => {
        if (t.id === editingTicket.id) {
          return {
            ...t,
            status: editForm.status,
            priority: editForm.priority,
            assignedTo: editForm.assignedTo,
            resolution: editForm.resolution
          }
        }
        return t
      })

      localStorage.setItem('yudicore_support_tickets', JSON.stringify(updated))
      setTickets(updated)
      setEditingTicket(null)
      setMessage(`Ticket ${editingTicket.id} updated successfully!`)
      
      // Dispatch storage update
      window.dispatchEvent(new Event('storage'))
      setTimeout(() => setMessage(null), 3000)
    } catch (err) {
      alert('Failed to update ticket.')
    }
  }

  const getPriorityColor = (prio) => {
    switch (prio) {
      case 'Critical': return '#ef4444'
      case 'High': return '#f97316'
      case 'Medium': return '#3b82f6'
      case 'Low': return '#64748b'
      default: return 'inherit'
    }
  }

  return (
    <AdminLayout title="Support Tickets" subtitle="Coordinate customer technical inquiries, allocate lab engineers, and track resolution timelines.">
      
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: editingTicket ? '1.5fr 1fr' : '1fr', gap: '2rem' }} className="admin-tickets-layout">
        
        {/* Tickets Table */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', overflowX: 'auto', height: 'fit-content' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Ticket ID</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Client Email</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>System Module</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Priority</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Assigned Agent</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t.id} style={{ borderBottom: '1px solid var(--color-border)', background: editingTicket?.id === t.id ? 'rgba(204,27,27,0.02)' : 'transparent' }}>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: '700', fontFamily: 'monospace' }}>{t.id}</td>
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text)' }}>{t.customerEmail}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ fontWeight: '500' }}>{t.productName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={t.subject}>
                      {t.subject}
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: getPriorityColor(t.priority) }}>
                      {t.priority}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text-secondary)' }}>{t.assignedTo || 'Unallocated'}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span className="badge" style={{
                      fontSize: '0.65rem',
                      padding: '0.15rem 0.4rem',
                      background: t.status === 'Open' ? 'rgba(239,68,68,0.06)' : t.status === 'In Progress' ? 'rgba(245,158,11,0.06)' : 'rgba(16,185,129,0.06)',
                      color: t.status === 'Open' ? '#ef4444' : t.status === 'In Progress' ? '#f59e0b' : '#10b981',
                      border: '1px solid currentColor',
                      borderRadius: 'var(--radius-sm)'
                    }}>{t.status}</span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <button 
                      onClick={() => startEdit(t)}
                      className="btn btn-secondary btn-sm"
                    >
                      Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Audit Details Panel */}
        {editingTicket && (
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', margin: 0 }}>Audit Ticket: {editingTicket.id}</h3>
              <button onClick={() => setEditingTicket(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={saveTicket} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', background: 'var(--color-bg-alt)', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', lineHeight: '1.5' }}>
                <div style={{ color: 'var(--color-text-secondary)', fontWeight: '600' }}>Subject/Description</div>
                <div style={{ fontWeight: '500', color: 'var(--color-text)', marginTop: '0.25rem' }}>"{editingTicket.subject}"</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                  Created: {new Date(editingTicket.dateCreated).toLocaleString()}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Priority</label>
                  <select 
                    value={editForm.priority}
                    onChange={e => setEditForm({...editForm, priority: e.target.value})}
                    style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Status</label>
                  <select 
                    value={editForm.status}
                    onChange={e => setEditForm({...editForm, status: e.target.value})}
                    style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Assigned Lab Engineer</label>
                <input 
                  type="text" 
                  value={editForm.assignedTo}
                  onChange={e => setEditForm({...editForm, assignedTo: e.target.value})}
                  placeholder="e.g. Dr. Ramesh Kumar"
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Resolution Summary Notes</label>
                <textarea 
                  rows="3"
                  value={editForm.resolution}
                  onChange={e => setEditForm({...editForm, resolution: e.target.value})}
                  placeholder="Summarize actions taken or technical diagnostics completed..."
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', resize: 'vertical' }} 
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, padding: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
                  <Save size={16} /> Save Ticket
                </button>
                <button type="button" onClick={() => setEditingTicket(null)} className="btn btn-secondary" style={{ flex: 1, padding: '0.65rem', border: '1px solid var(--color-border)' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

    </AdminLayout>
  )
}
