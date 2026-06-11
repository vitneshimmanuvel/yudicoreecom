import { useState, useEffect } from 'react'
import { Truck, Navigation, Box, Clipboard, Package } from 'lucide-react'
import AdminLayout from './AdminLayout'

export default function Shipping() {
  const [orders, setOrders] = useState([])
  const [logisticsStats, setLogisticsStats] = useState({
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0
  })

  const loadLogistics = () => {
    try {
      const storedOrders = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      setOrders(storedOrders)
      
      const stats = { processing: 0, shipped: 0, delivered: 0, cancelled: 0 }
      storedOrders.forEach(o => {
        if (o.status === 'Processing') stats.processing++
        else if (o.status === 'Shipped') stats.shipped++
        else if (o.status === 'Delivered') stats.delivered++
        else if (o.status === 'Cancelled') stats.cancelled++
      })
      setLogisticsStats(stats)
    } catch (e) {}
  }

  useEffect(() => {
    loadLogistics()
  }, [])

  const quickStatusUpdate = (orderId, newStatus) => {
    try {
      const storedOrders = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      const idx = storedOrders.findIndex(o => o.id === orderId)
      if (idx > -1) {
        storedOrders[idx].status = newStatus
        localStorage.setItem('yudicore_orders', JSON.stringify(storedOrders))
        loadLogistics()
        window.dispatchEvent(new Event('storage'))
      }
    } catch (e) {}
  }

  return (
    <AdminLayout title="Shipping & Logistics" subtitle="Monitor priority carrier states, check transit statistics, and update delivery signatures.">
      
      {/* Logistics Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.06)', color: '#3b82f6', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}><Box size={20} /></div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: '600' }}>Preparing Dispatch</div>
            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{logisticsStats.processing}</div>
          </div>
        </div>
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.06)', color: '#f59e0b', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}><Truck size={20} /></div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: '600' }}>In Transit</div>
            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{logisticsStats.shipped}</div>
          </div>
        </div>
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.06)', color: '#10b981', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}><Navigation size={20} /></div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: '600' }}>Delivered Cargo</div>
            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{logisticsStats.delivered}</div>
          </div>
        </div>
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'var(--color-bg-alt)', color: 'var(--color-text-secondary)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}><Clipboard size={20} /></div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: '600' }}>Total Shipments</div>
            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{orders.length}</div>
          </div>
        </div>
      </div>

      {/* Shipments List */}
      <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem' }}>Active Cargo Shipments</h3>
        
        {orders.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0, padding: '1rem 0' }}>No active shipments recorded.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {orders.map(order => (
              <div key={order.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', alignItems: 'center', gap: '1.5rem' }} className="shipping-list-row">
                
                {/* ID & Client */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span style={{ fontWeight: '700', fontFamily: 'monospace', color: 'var(--color-text)' }}>{order.id}</span>
                    <span className="badge" style={{
                      fontSize: '0.6rem',
                      padding: '0.1rem 0.35rem',
                      background: order.status === 'Processing' ? 'rgba(59,130,246,0.06)' : order.status === 'Shipped' ? 'rgba(245,158,11,0.06)' : order.status === 'Delivered' ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                      color: order.status === 'Processing' ? '#3b82f6' : order.status === 'Shipped' ? '#f59e0b' : order.status === 'Delivered' ? '#10b981' : '#ef4444',
                      border: '1px solid currentColor',
                      borderRadius: 'var(--radius-sm)'
                    }}>{order.status}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Destination: {order.customer.address}</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--color-text)', marginTop: '0.25rem' }}>
                    Items: {order.items.map(it => `${it.qty}x ${it.title}`).join(', ')}
                  </div>
                </div>

                {/* Carrier details */}
                <div style={{ fontSize: '0.8rem' }}>
                  <div style={{ color: 'var(--color-text-secondary)' }}>Carrier Company</div>
                  <div style={{ fontWeight: '600', color: 'var(--color-text)' }}>{order.carrier || 'Pending Assignment'}</div>
                  <div style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)', fontSize: '0.75rem', marginTop: '0.15rem' }}>
                    Tracking: {order.trackingNumber || 'N/A'}
                  </div>
                </div>

                {/* Quick actions status togglers */}
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                  {order.status === 'Processing' && (
                    <button 
                      onClick={() => quickStatusUpdate(order.id, 'Shipped')}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}
                    >
                      Mark as Shipped
                    </button>
                  )}
                  {order.status === 'Shipped' && (
                    <button 
                      onClick={() => quickStatusUpdate(order.id, 'Delivered')}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem', color: '#10b981', border: '1px solid rgba(16,185,129,0.15)', background: 'rgba(16,185,129,0.04)' }}
                    >
                      Mark as Delivered
                    </button>
                  )}
                  {order.status === 'Delivered' && (
                    <span style={{ fontSize: '0.75rem', color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontWeight: '600' }}>
                      ✓ Delivery Confirmed
                    </span>
                  )}
                  {order.status === 'Cancelled' && (
                    <span style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: '600' }}>
                      Cancelled
                    </span>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </AdminLayout>
  )
}
