import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Shield, CheckCircle, Cpu, Award } from 'lucide-react'
import { initialProducts } from './Store'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load products list
    const stored = localStorage.getItem('yudicore_ecom_products')
    const products = stored ? JSON.parse(stored) : initialProducts
    
    const found = products.find(p => p.id === id)
    setProduct(found || null)
    setLoading(false)
  }, [id])

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return

    let cart = []
    try {
      cart = JSON.parse(localStorage.getItem('yudicore_cart') || '[]')
    } catch (err) {
      cart = []
    }

    const idx = cart.findIndex(item => item.id === product.id)
    if (idx > -1) {
      cart[idx].qty += 1
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1
      })
    }

    localStorage.setItem('yudicore_cart', JSON.stringify(cart))
    
    // Dispatch cart update event
    window.dispatchEvent(new Event('yudicore_cart_update'))
    // Trigger header drawer open custom event
    window.dispatchEvent(new Event('yudicore_cart_open'))
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-text-secondary)' }}>Loading equipment profiles...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Equipment Profile Not Found</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>The requested YudiCore hardware configuration could not be loaded.</p>
        <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeft size={16} /> Back to Store
        </Link>
      </div>
    )
  }

  return (
    <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Back Button */}
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', textDecoration: 'none', fontWeight: '500', marginBottom: '2rem', transition: 'color 0.2s' }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--color-primary)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
      >
        <ArrowLeft size={16} /> Back to Storefront
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start', marginBottom: '4rem' }} className="product-detail-grid">
        {/* Left Side: Product Image */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1rem', overflow: 'hidden' }}>
          <img src={product.image} alt={product.title} style={{ width: '100%', height: 'auto', maxHeight: '450px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
        </div>

        {/* Right Side: Product Details */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', tracking: '0.05em', color: 'var(--color-primary)', fontWeight: '700' }}>
              {product.category}
            </span>
            <span className="badge" style={{ fontSize: '0.7rem', background: product.stock > 0 ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)', color: product.stock > 0 ? '#10b981' : '#ef4444', border: product.stock > 0 ? '1px solid rgba(16,185,129,0.15)' : '1px solid rgba(239,68,68,0.15)' }}>
              {product.stock > 0 ? `${product.stock} Units In Stock` : 'Out of Stock'}
            </span>
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '1rem', lineHeight: '1.2' }}>{product.title}</h1>
          
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '1.5rem' }}>
            ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>

          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', marginBottom: '2rem', fontSize: '1rem' }}>
            {product.desc}
          </p>

          {/* Features Checklist */}
          <div style={{ background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-md)', padding: '1.5rem', border: '1px solid var(--color-border)', marginBottom: '2rem' }}>
            <h4 style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={18} style={{ color: 'var(--color-primary)' }} /> Key Specifications & Features
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem' }}>
              {product.features.map((feat, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text)' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-primary)' }} />
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          {/* Add to Cart Actions */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="btn btn-primary"
              style={{
                flex: 1,
                padding: '0.85rem 1.5rem',
                fontSize: '1rem',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                border: 'none',
                background: product.stock <= 0 ? 'var(--color-border)' : 'var(--color-primary)',
                cursor: product.stock <= 0 ? 'not-allowed' : 'pointer'
              }}
            >
              <ShoppingCart size={18} /> Add Hardware to Order
            </button>
          </div>

          {/* Certification / Warranty Assurances */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <Shield size={20} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              <div>
                <h5 style={{ fontSize: '0.85rem', fontWeight: '600', margin: '0 0 0.25rem 0' }}>YudiCore Protection</h5>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                  {product.specs.warranty} enterprise hardware warranty included.
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <Award size={20} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              <div>
                <h5 style={{ fontSize: '0.85rem', fontWeight: '600', margin: '0 0 0.25rem 0' }}>Compliance Certified</h5>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                  Certifications: {product.specs.certs}. Tested in industrial environments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications Section */}
      <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Detailed Equipment Profile</h2>
        <div style={{ overflowX: 'auto', background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--color-text)' }}>Technical Parameters</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--color-text)' }}>Specification Details</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-text-secondary)', width: '30%' }}>Model Designation</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--color-text)', fontFamily: 'monospace', fontWeight: '600' }}>{product.specs.model}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>System Architecture</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--color-text)' }}>{product.desc.split(',')[0]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Global Compliance Standards</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--color-text)' }}>{product.specs.certs}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Base Warranty Span</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--color-text)' }}>{product.specs.warranty}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Stock Availability</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--color-text)' }}>{product.stock} units ready for immediate shipping</td>
              </tr>
              <tr>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Operational Core</td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--color-text)' }}>
                  Integrated LDS antenna arrays, high-reliability housing, thermal dissipation engineering, and standard industrial bus modules.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
