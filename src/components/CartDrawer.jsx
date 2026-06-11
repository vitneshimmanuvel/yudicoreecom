import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

export default function CartDrawer({ isOpen, onClose }) {
  const [cartItems, setCartItems] = useState([])
  const navigate = useNavigate()

  const loadCart = () => {
    try {
      const items = JSON.parse(localStorage.getItem('yudicore_cart') || '[]')
      setCartItems(items)
    } catch (e) {
      setCartItems([])
    }
  }

  useEffect(() => {
    loadCart()
    
    // Listen to custom event for cart updates
    window.addEventListener('yudicore_cart_update', loadCart)
    window.addEventListener('yudicore_cart_open', loadCart)
    
    return () => {
      window.removeEventListener('yudicore_cart_update', loadCart)
      window.removeEventListener('yudicore_cart_open', loadCart)
    }
  }, [])

  const updateQuantity = (id, delta) => {
    const updated = cartItems.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta
        return { ...item, qty: Math.max(1, newQty) }
      }
      return item
    })
    
    localStorage.setItem('yudicore_cart', JSON.stringify(updated))
    setCartItems(updated)
    window.dispatchEvent(new Event('yudicore_cart_update'))
  }

  const removeItem = (id) => {
    const updated = cartItems.filter(item => item.id !== id)
    localStorage.setItem('yudicore_cart', JSON.stringify(updated))
    setCartItems(updated)
    window.dispatchEvent(new Event('yudicore_cart_update'))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0)

  if (!isOpen) return null

  return (
    <div 
      className="modal-overlay" 
      style={{ 
        zIndex: 2500, 
        display: 'flex', 
        justifyContent: 'flex-end',
        alignItems: 'stretch'
      }} 
      onClick={onClose}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '420px',
          background: '#ffffff',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-4px 0 25px rgba(0,0,0,0.15)',
          animation: 'slideInRight 0.3s ease-out'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Cart Drawer Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={20} style={{ color: 'var(--color-primary)' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', margin: 0, color: 'var(--color-text)' }}>Your Shopping Cart</h3>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-secondary)',
              padding: '0.25rem',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Drawer Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          {cartItems.length === 0 ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              gap: '1rem'
            }}>
              <ShoppingBag size={48} strokeWidth={1} style={{ color: 'var(--color-border)' }} />
              <div>
                <p style={{ fontWeight: '600', margin: '0 0 0.25rem 0', color: 'var(--color-text)' }}>Your cart is empty</p>
                <p style={{ fontSize: '0.85rem', margin: 0 }}>Add high-performance hardware modules to get started.</p>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '1rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--color-border)' }}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                  />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '0.925rem', fontWeight: '600', margin: '0 0 0.25rem 0', color: 'var(--color-text)', lineHeight: '1.3' }}>
                        {item.title}
                      </h4>
                      <p style={{ fontSize: '0.9rem', fontWeight: '600', margin: 0, color: 'var(--color-primary)' }}>
                        ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          style={{ background: 'transparent', border: 'none', padding: '0.25rem 0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.875rem', fontWeight: '600', width: '24px', textAlign: 'center' }}>
                          {item.qty}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          style={{ background: 'transparent', border: 'none', padding: '0.25rem 0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeItem(item.id)}
                        style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.25rem', display: 'flex', alignItems: 'center' }}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Drawer Footer */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--color-border)',
            background: 'var(--color-bg-alt)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <span style={{ fontSize: '0.95rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Subtotal</span>
              <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-text)' }}>
                ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '0 0 1.25rem 0' }}>
              Shipping and taxes calculated at checkout. Defence-grade warranties included.
            </p>

            <button 
              onClick={() => {
                onClose()
                navigate('/checkout')
              }}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.75rem',
                textAlign: 'center',
                fontWeight: '600',
                fontSize: '0.95rem',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
