import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Edit2, Save, X, Truck, Calendar, DollarSign, Package } from 'lucide-react'
import AdminLayout from './AdminLayout'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [editingOrder, setEditingOrder] = useState(null)
  const [editForm, setEditForm] = useState({
    status: '',
    carrier: '',
    trackingNumber: ''
  })
  
  const [message, setMessage] = useState(null)

  const loadOrders = () => {
    try {
      const stored = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      // Sort newest first
      stored.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      setOrders(stored)
    } catch (e) {
      setOrders([])
    }
  }

  useEffect(() => {
    loadOrders()
  }, [])

  const startEdit = (order) => {
    setEditingOrder(order)
    setEditForm({
      status: order.status,
      carrier: order.carrier || '',
      trackingNumber: order.trackingNumber || ''
    })
  }

  const saveEdit = (e) => {
    e.preventDefault()
    if (!editingOrder) return

    try {
      const stored = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      const idx = stored.findIndex(o => o.id === editingOrder.id)
      
      if (idx > -1) {
        stored[idx] = {
          ...stored[idx],
          status: editForm.status,
          carrier: editForm.carrier,
          trackingNumber: editForm.trackingNumber
        }
        
        localStorage.setItem('yudicore_orders', JSON.stringify(stored))
        setMessage(`Order ${editingOrder.id} successfully updated!`)
        setEditingOrder(null)
        loadOrders()
        
        // Notify client tabs
        window.dispatchEvent(new Event('storage'))
        
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (err) {
      alert('Failed to update order.')
    }
  }

  return (
    <AdminLayout title="Order Management" subtitle="Track customer shipments, modify delivery milestones, and insert carrier tracking credentials.">
      
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      {orders.length === 0 ? (
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '4rem 2rem', textAlign: 'center' }}>
          <Package size={48} strokeWidth={1} style={{ color: 'var(--color-border)', marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>No orders placed</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Store transactions will appear here as procurement takes place.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: editingOrder ? '1.5fr 1fr' : '1fr', gap: '2rem' }} className="admin-orders-split">
          
          {/* Orders Table */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Order ID</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Date</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Customer</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Total Cost</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Carrier Details</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Status</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--color-border)', background: editingOrder?.id === order.id ? 'rgba(204,27,27,0.02)' : 'transparent' }}>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: '700', fontFamily: 'monospace' }}>{order.id}</td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text-secondary)' }}>
                      {new Date(order.date).toLocaleDateString('en-US')}
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <div style={{ fontWeight: '600' }}>{order.customer.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{order.customer.email}</div>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: '700' }}>
                      ${order.pricing.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text-secondary)' }}>
                      <div>{order.carrier || 'Unspecified'}</div>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>{order.trackingNumber || 'No code'}</div>
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span className="badge" style={{
                        fontSize: '0.65rem',
                        padding: '0.15rem 0.4rem',
                        background: order.status === 'Processing' ? 'rgba(59,130,246,0.06)' : order.status === 'Shipped' ? 'rgba(245,158,11,0.06)' : order.status === 'Delivered' ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                        color: order.status === 'Processing' ? '#3b82f6' : order.status === 'Shipped' ? '#f59e0b' : order.status === 'Delivered' ? '#10b981' : '#ef4444',
                        border: '1px solid currentColor',
                        borderRadius: 'var(--radius-sm)'
                      }}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                      <button 
                        onClick={() => startEdit(order)}
                        className="btn btn-secondary btn-sm"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
                      >
                        <Edit2 size={12} /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Edit Panel (Drawer simulation) */}
          {editingOrder && (
            <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem', height: 'fit-content' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', margin: 0 }}>Logistics Update: {editingOrder.id}</h3>
                <button onClick={() => setEditingOrder(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={saveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Logistics Status</label>
                  <select 
                    value={editForm.status} 
                    onChange={e => setEditForm({...editForm, status: e.target.value})}
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                  >
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Shipping Carrier</label>
                  <input 
                    type="text" 
                    value={editForm.carrier}
                    onChange={e => setEditForm({...editForm, carrier: e.target.value})}
                    placeholder="e.g. DHL Priority Express"
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Carrier Tracking Number</label>
                  <input 
                    type="text" 
                    value={editForm.trackingNumber}
                    onChange={e => setEditForm({...editForm, trackingNumber: e.target.value})}
                    placeholder="e.g. DHL-84910283A"
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>

                {/* Items in order preview */}
                <div style={{ background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-md)', padding: '1rem', border: '1px solid var(--color-border)' }}>
                  <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '700', marginBottom: '0.5rem' }}>Purchased Hardware</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {editingOrder.items.map(it => (
                      <div key={it.id} style={{ fontSize: '0.75rem', display: 'flex', justifyContent: 'space-between', color: 'var(--color-text)' }}>
                        <span>{it.title}</span>
                        <strong>Qty: {it.qty}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1, padding: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
                    <Save size={16} /> Save Changes
                  </button>
                  <button type="button" onClick={() => setEditingOrder(null)} className="btn btn-secondary" style={{ flex: 1, padding: '0.65rem', border: '1px solid var(--color-border)' }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      )}

    </AdminLayout>
  )
}
