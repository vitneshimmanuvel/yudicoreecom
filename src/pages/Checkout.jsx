import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { CreditCard, Truck, ShoppingCart, ShieldCheck } from 'lucide-react'
import { initialProducts } from './Store'

export default function Checkout() {
  const navigate = useNavigate()
  const [cart, setCart] = useState([])
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '4111 2222 3333 4444',
    cardExpiry: '12/28',
    cardCvv: '123'
  })
  
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    try {
      const items = JSON.parse(localStorage.getItem('yudicore_cart') || '[]')
      setCart(items)
      if (items.length === 0) {
        navigate('/')
      }
    } catch (e) {
      navigate('/')
    }
  }, [navigate])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    setLoading(true)

    // Simulate network delay
    setTimeout(() => {
      try {
        const orderId = 'YC-' + Math.floor(10000000 + Math.random() * 90000000)
        
        // Load products to deduct stock
        const storedProducts = localStorage.getItem('yudicore_ecom_products')
        let products = storedProducts ? JSON.parse(storedProducts) : [...initialProducts]

        // Deduct inventory
        cart.forEach(cartItem => {
          const prodIdx = products.findIndex(p => p.id === cartItem.id)
          if (prodIdx > -1) {
            products[prodIdx].stock = Math.max(0, products[prodIdx].stock - cartItem.qty)
          }
        })
        localStorage.setItem('yudicore_ecom_products', JSON.stringify(products))

        // Create Order Object
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0)
        const tax = subtotal * 0.18 // 18% GST/Tax
        const total = subtotal + tax + 25.00 // $25 flat express shipping

        const order = {
          id: orderId,
          date: new Date().toISOString(),
          customer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: `${form.address}, ${form.city}, ${form.state} - ${form.zip}`
          },
          items: cart,
          pricing: {
            subtotal,
            tax,
            shipping: 25.00,
            total
          },
          status: 'Processing', // Processing, Shipped, Delivered, Cancelled
          carrier: 'FedEx Express',
          trackingNumber: 'FX-' + Math.floor(100000000 + Math.random() * 900000000),
          warrantyRegistered: false
        }

        // Save to orders array in localStorage
        const storedOrders = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
        storedOrders.push(order)
        localStorage.setItem('yudicore_orders', JSON.stringify(storedOrders))

        // Clear cart
        localStorage.removeItem('yudicore_cart')
        window.dispatchEvent(new Event('yudicore_cart_update'))

        // Redirect to order success confirmation
        navigate(`/confirmation/${orderId}`)
      } catch (err) {
        alert('Order placement failed. Please try again.')
      } finally {
        setLoading(false)
      }
    }, 1500)
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0)
  const tax = subtotal * 0.18
  const shipping = 25.00
  const total = subtotal + tax + shipping

  return (
    <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>Secure Checkout</h1>

      <form onSubmit={handlePlaceOrder} style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '3rem' }} className="checkout-grid">
        {/* Left Side: Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Shipping Details */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text)' }}>
              <Truck size={20} style={{ color: 'var(--color-primary)' }} /> Shipping & Delivery Information
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Full Name / Organization</label>
                <input required type="text" name="name" value={form.name} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="e.g. Yudi Technologies Corp" />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Email Address</label>
                  <input required type="email" name="email" value={form.email} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="procurement@organization.com" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Phone Number</label>
                  <input required type="tel" name="phone" value={form.phone} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="+91 90036 19777" />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Street Address</label>
                <input required type="text" name="address" value={form.address} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="Suite 404, Industrial Tech Park" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>City</label>
                  <input required type="text" name="city" value={form.city} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="Chennai" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>State / Province</label>
                  <input required type="text" name="state" value={form.state} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="Tamil Nadu" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Postal Code</label>
                  <input required type="text" name="zip" value={form.zip} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="600001" />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text)' }}>
              <CreditCard size={20} style={{ color: 'var(--color-primary)' }} /> Simulated Secure Payment
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Cardholder Name</label>
                <input required type="text" name="cardName" value={form.cardName} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} placeholder="Name on card" />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Card Number</label>
                <input required type="text" name="cardNumber" value={form.cardNumber} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Expiration Date</label>
                  <input required type="text" name="cardExpiry" value={form.cardExpiry} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)' }}>Security Code (CVV)</label>
                  <input required type="password" name="cardCvv" value={form.cardCvv} onChange={handleChange} style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} maxLength="3" />
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', marginTop: '1.5rem', color: '#10b981', fontSize: '0.825rem' }}>
              <ShieldCheck size={18} />
              <span>Simulated Payment Gateway. No real charges will be made.</span>
            </div>
          </div>

        </div>

        {/* Right Side: Order Summary Panel */}
        <div>
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem', position: 'sticky', top: '90px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.25rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShoppingCart size={18} style={{ color: 'var(--color-primary)' }} /> Order Summary
            </h3>

            {/* List items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', maxHeight: '220px', overflowY: 'auto' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <img src={item.image} alt={item.title} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '0.825rem', fontWeight: '600', margin: '0 0 0.15rem 0', color: 'var(--color-text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: 0 }}>Qty: {item.qty} × ${item.price.toLocaleString('en-US')}</p>
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text)' }}>
                    ${(item.price * item.qty).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ))}
            </div>

            {/* Pricings */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Estimated Tax (18% GST)</span>
                <span>${tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Express Courier Shipping</span>
                <span>${shipping.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '1.1rem', color: 'var(--color-text)', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem', marginTop: '0.25rem' }}>
                <span>Total Amount</span>
                <span>${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.95rem' }}
            >
              {loading ? 'Processing Hardware Order...' : `Authorize & Place Order`}
            </button>
            
            <Link to="/" style={{ display: 'block', textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-text-secondary)', textDecoration: 'none', marginTop: '1rem' }}>
              Cancel and return to store
            </Link>
          </div>
        </div>
      </form>
    </div>
  )
}
