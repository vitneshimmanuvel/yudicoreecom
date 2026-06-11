import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle, Package, ArrowRight, ShieldCheck, Mail } from 'lucide-react'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)

  useEffect(() => {
    try {
      const storedOrders = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      const found = storedOrders.find(o => o.id === orderId)
      setOrder(found || null)
    } catch (e) {
      setOrder(null)
    }
  }, [orderId])

  if (!order) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Order Information Not Found</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>We were unable to locate an order with the tracking ID {orderId}.</p>
        <Link to="/" className="btn btn-primary">
          Back to Store
        </Link>
      </div>
    )
  }

  // Calculate delivery date (approx 4 days from now)
  const deliveryDate = new Date(new Date(order.date).getTime() + 4 * 24 * 60 * 60 * 1000)

  return (
    <div className="container" style={{ maxWidth: '750px', margin: '0 auto', padding: '4rem 1.5rem', textAlign: 'center' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(16,185,129,0.08)', border: '2px solid #10b981', color: '#10b981', marginBottom: '1.5rem' }}>
        <CheckCircle size={36} />
      </div>

      <h1 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '0.5rem' }}>Order Placed Successfully!</h1>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', marginBottom: '2.5rem' }}>
        Thank you for choosing YudiCore Technologies. Your purchase of defence-grade hardware is processing.
      </p>

      {/* Order Info Card */}
      <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem', textAlign: 'left', marginBottom: '2.5rem', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontWeight: '600' }}>Order Tracking ID</span>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--color-text)', fontFamily: 'monospace', margin: '0.15rem 0 0 0' }}>{order.id}</h3>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontWeight: '600' }}>Simulated Carrier</span>
            <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--color-text)', margin: '0.15rem 0 0 0' }}>{order.carrier}</h3>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '1.5rem' }}>
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>Shipping Destination</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text)', margin: 0, fontWeight: '600' }}>{order.customer.name}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0 0', lineHeight: '1.4' }}>{order.customer.address}</p>
          </div>
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>Estimated Arrival</h4>
            <p style={{ fontSize: '0.9rem', color: '#10b981', margin: 0, fontWeight: '700' }}>
              {deliveryDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0 0' }}>Express priority transit</p>
          </div>
        </div>

        {/* Short list of items */}
        <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>Hardware Included</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {order.items.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--color-text)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Package size={14} style={{ color: 'var(--color-primary)' }} />
                <strong>{item.qty}×</strong> {item.title}
              </span>
              <span style={{ fontWeight: '600' }}>${(item.price * item.qty).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--color-border)', marginTop: '1.25rem', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--color-text)' }}>Total Paid</span>
          <span style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--color-primary)' }}>
            ${order.pricing.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Helpful Next Steps */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'left' }}>
          <ShieldCheck size={24} style={{ color: 'var(--color-primary)', marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.35rem' }}>Register Warranty</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', marginBottom: '1rem' }}>
            Register your hardware serial numbers online to secure up to 3 years of enterprise warranty support.
          </p>
          <Link to="/warranty" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
            Register Now <ArrowRight size={14} />
          </Link>
        </div>
        <div style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'left' }}>
          <Mail size={24} style={{ color: 'var(--color-primary)', marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.35rem' }}>Procurement Receipts</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', marginBottom: '1rem' }}>
            Visit the customer portal to download mock invoices, track shipping states, or print procurement paperwork.
          </p>
          <Link to="/account" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
            Go to Customer Portal <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <Link to="/" className="btn btn-secondary">
        Return to Shop Storefront
      </Link>
    </div>
  )
}
