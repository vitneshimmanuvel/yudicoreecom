import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { DollarSign, ShoppingBag, Package, AlertTriangle, ShieldCheck, Activity } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { initialProducts } from '../pages/Store'

export default function Dashboard() {
  const [stats, setStats] = useState({
    revenue: 0,
    ordersCount: 0,
    lowStockCount: 0,
    pendingClaimsCount: 0
  })
  
  const [recentOrders, setRecentOrders] = useState([])
  const [lowStockProducts, setLowStockProducts] = useState([])

  useEffect(() => {
    // 1. Calculate Revenue & Orders
    let orderList = []
    try {
      orderList = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
    } catch (e) {}
    
    // Sort descending
    const sortedOrders = [...orderList].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    setRecentOrders(sortedOrders.slice(0, 5))

    const activeOrders = orderList.filter(o => o.status !== 'Cancelled')
    const totalRev = activeOrders.reduce((sum, o) => sum + o.pricing.total, 0)

    // 2. Count low stock items
    let productList = []
    try {
      const stored = localStorage.getItem('yudicore_ecom_products')
      productList = stored ? JSON.parse(stored) : initialProducts
    } catch (e) {
      productList = initialProducts
    }
    
    const lowStock = productList.filter(p => p.stock < 10)
    setLowStockProducts(lowStock)

    // 3. Count pending claims
    let claimList = []
    try {
      claimList = JSON.parse(localStorage.getItem('yudicore_warranty_claims') || '[]')
    } catch (e) {}
    const pendingClaims = claimList.filter(c => c.status === 'Pending')

    setStats({
      revenue: totalRev,
      ordersCount: orderList.length,
      lowStockCount: lowStock.length,
      pendingClaimsCount: pendingClaims.length
    })
  }, [])

  // Mock revenue chart data representation
  const weeklySales = [
    { day: 'Mon', amount: 2400 },
    { day: 'Tue', amount: 4800 },
    { day: 'Wed', amount: 3100 },
    { day: 'Thu', amount: 8900 },
    { day: 'Fri', amount: 5600 },
    { day: 'Sat', amount: 1200 },
    { day: 'Sun', amount: 1900 }
  ]
  const maxSale = Math.max(...weeklySales.map(d => d.amount))

  return (
    <AdminLayout title="Store Dashboard" subtitle="Overview of YudiCore Technologies E-Store telemetry and system logistics.">
      
      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }} className="grid grid-4">
        
        {/* Card 1: Revenue */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600' }}>Simulated Revenue</span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', margin: '0.25rem 0 0 0', color: 'var(--color-text)' }}>
              ${stats.revenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </h3>
          </div>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'rgba(16,185,129,0.06)', color: '#10b981' }}>
            <DollarSign size={24} />
          </div>
        </div>

        {/* Card 2: Orders */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600' }}>Orders Received</span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', margin: '0.25rem 0 0 0', color: 'var(--color-text)' }}>{stats.ordersCount}</h3>
          </div>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'rgba(59,130,246,0.06)', color: '#3b82f6' }}>
            <ShoppingBag size={24} />
          </div>
        </div>

        {/* Card 3: Low Stock Warnings */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600' }}>Low Stock Modules</span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', margin: '0.25rem 0 0 0', color: stats.lowStockCount > 0 ? '#ef4444' : 'var(--color-text)' }}>
              {stats.lowStockCount}
            </h3>
          </div>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: stats.lowStockCount > 0 ? 'rgba(239,68,68,0.06)' : 'var(--color-bg-alt)', color: stats.lowStockCount > 0 ? '#ef4444' : 'var(--color-text-secondary)' }}>
            <AlertTriangle size={24} />
          </div>
        </div>

        {/* Card 4: Warranty Claims */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600' }}>Pending Claims</span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', margin: '0.25rem 0 0 0', color: stats.pendingClaimsCount > 0 ? '#f59e0b' : 'var(--color-text)' }}>
              {stats.pendingClaimsCount}
            </h3>
          </div>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: stats.pendingClaimsCount > 0 ? 'rgba(245,158,11,0.06)' : 'var(--color-bg-alt)', color: stats.pendingClaimsCount > 0 ? '#f59e0b' : 'var(--color-text-secondary)' }}>
            <ShieldCheck size={24} />
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.2fr', gap: '2rem', marginBottom: '2.5rem' }} className="admin-dashboard-layout">
        {/* Sales Chart Simulation */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={18} style={{ color: 'var(--color-primary)' }} /> Weekly Sales Output ($)
          </h3>
          
          <div style={{ display: 'flex', height: '220px', alignItems: 'flex-end', gap: '1.25rem', paddingTop: '1rem', borderBottom: '1px solid var(--color-border)' }}>
            {weeklySales.map(dayData => {
              const barHeightPercent = (dayData.amount / maxSale) * 100
              return (
                <div key={dayData.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>
                    ${dayData.amount}
                  </span>
                  <div 
                    style={{ 
                      width: '100%', 
                      height: `${barHeightPercent}%`, 
                      background: 'var(--color-primary)', 
                      borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
                      transition: 'height 0.3s ease'
                    }} 
                  />
                  <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-text)', marginTop: '0.5rem' }}>
                    {dayData.day}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Low Stock Alerts Box */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Package size={18} style={{ color: 'var(--color-primary)' }} /> Procurement & Reorder Warnings
          </h3>

          {lowStockProducts.length === 0 ? (
            <p style={{ color: '#10b981', fontSize: '0.85rem', margin: 0, padding: '1rem 0', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={16} /> All systems are fully stocked above safety thresholds.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {lowStockProducts.map(p => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
                  <div>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--color-text)', margin: 0 }}>{p.title}</h4>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>Model: {p.specs.model}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#ef4444' }}>{p.stock} units left</span>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>Threshold: 10</div>
                  </div>
                </div>
              ))}
              <Link to="/admin/inventory" className="btn btn-secondary btn-sm" style={{ width: '100%', textAlign: 'center', display: 'block', textDecoration: 'none' }}>
                Restock Inventory
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders table */}
      <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem' }}>Recent Hardware Procurement Orders</h3>
        
        {recentOrders.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0, padding: '1rem 0' }}>No purchase orders have been created yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Order ID</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Client</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Amount</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Carrier</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Tracking</th>
                  <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: '600', fontFamily: 'monospace' }}>
                      <Link to="/admin/orders" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>{order.id}</Link>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text)' }}>{order.customer.name}</td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>${order.pricing.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text-secondary)' }}>{order.carrier}</td>
                    <td style={{ padding: '0.75rem 1rem', fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>{order.trackingNumber}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span className="badge" style={{
                        fontSize: '0.65rem',
                        padding: '0.15rem 0.4rem',
                        background: order.status === 'Processing' ? 'rgba(59,130,246,0.06)' : order.status === 'Shipped' ? 'rgba(245,158,11,0.06)' : 'rgba(16,185,129,0.06)',
                        color: order.status === 'Processing' ? '#3b82f6' : order.status === 'Shipped' ? '#f59e0b' : '#10b981',
                        border: '1px solid currentColor',
                        borderRadius: 'var(--radius-sm)'
                      }}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </AdminLayout>
  )
}
