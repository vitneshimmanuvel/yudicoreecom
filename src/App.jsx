import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Store from './pages/Store'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import Account from './pages/Account'
import Warranty from './pages/Warranty'

// Admin pages
import Dashboard from './admin/Dashboard'
import Orders from './admin/Orders'
import Inventory from './admin/Inventory'
import Shipping from './admin/Shipping'
import Warranties from './admin/Warranties'
import Banners from './admin/Banners'
import Analytics from './admin/Analytics'
import Customers from './admin/Customers'
import Tickets from './admin/Tickets'
import Documents from './admin/Documents'
import Access from './admin/Access'

// Global components
import PromoBanner from './components/PromoBanner'
import InitialPopup from './components/InitialPopup'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'

// Conditional Layout Wrapper
function StorefrontLayout({ 
  children, 
  onCartClick, 
  searchQuery, 
  setSearchQuery, 
  categoryFilter, 
  setCategoryFilter 
}) {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  if (isAdmin) {
    return <>{children}</>
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--color-bg)' }}>
      <PromoBanner />
      <InitialPopup />
      <Header 
        onCartClick={onCartClick} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
      />
      <main style={{ flex: '1 0 auto' }}>
        {children}
      </main>
      <Footer />
    </div>
  )
}

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  useEffect(() => {
    const handleCartOpenEvent = () => setCartOpen(true)
    window.addEventListener('yudicore_cart_open', handleCartOpenEvent)
    return () => window.removeEventListener('yudicore_cart_open', handleCartOpenEvent)
  }, [])

  return (
    <BrowserRouter>
      <StorefrontLayout 
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
      >
        <Routes>
          {/* Storefront Routes */}
          <Route 
            path="/" 
            element={
              <Store 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery} 
                categoryFilter={categoryFilter} 
                setCategoryFilter={setCategoryFilter} 
              />
            } 
          />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation/:orderId" element={<OrderConfirmation />} />
          <Route path="/account" element={<Account />} />
          <Route path="/warranty" element={<Warranty />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/orders" element={<Orders />} />
          <Route path="/admin/inventory" element={<Inventory />} />
          <Route path="/admin/shipping" element={<Shipping />} />
          <Route path="/admin/warranties" element={<Warranties />} />
          <Route path="/admin/banners" element={<Banners />} />
          <Route path="/admin/analytics" element={<Analytics />} />
          <Route path="/admin/customers" element={<Customers />} />
          <Route path="/admin/tickets" element={<Tickets />} />
          <Route path="/admin/documents" element={<Documents />} />
          <Route path="/admin/access" element={<Access />} />
        </Routes>
      </StorefrontLayout>

      {/* Slideout Cart Overlay */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </BrowserRouter>
  )
}

export default App
