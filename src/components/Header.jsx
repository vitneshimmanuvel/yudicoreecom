import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, X, Search, ChevronDown } from 'lucide-react'

const categories = ['All', 'Communication', 'Edge AI', 'IoT', 'Robotics', 'Security', 'Automotive']

export default function Header({ 
  onCartClick, 
  searchQuery, 
  setSearchQuery, 
  categoryFilter, 
  setCategoryFilter 
}) {
  const [cartCount, setCartCount] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  
  const location = useLocation()
  const navigate = useNavigate()

  const updateCartCount = () => {
    try {
      const cartData = JSON.parse(localStorage.getItem('yudicore_cart') || '[]')
      const totalItems = cartData.reduce((sum, item) => sum + item.qty, 0)
      setCartCount(totalItems)
    } catch (e) {
      setCartCount(0)
    }
  }

  useEffect(() => {
    updateCartCount()
    window.addEventListener('yudicore_cart_update', updateCartCount)
    return () => window.removeEventListener('yudicore_cart_update', updateCartCount)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location])

  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
    if (location.pathname !== '/') {
      navigate('/')
    }
  }

  const handleCategorySelect = (cat) => {
    setCategoryFilter(cat)
    setDropdownOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
    }
  }

  return (
    <header className="header sticky" style={{ background: '#ffffff', borderBottom: '1px solid var(--color-border)', zIndex: 1100 }}>
      <div className="header-inner" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '72px', padding: '0 1.5rem' }}>
        
        {/* Left Side: Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" className="logo">
            <img src="/logo.png" alt="YudiCore Technologies" style={{ height: '44px', width: 'auto', display: 'block' }} />
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '280px', margin: '0 1rem' }} className="header-search-container">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={handleSearch}
            style={{
              width: '100%',
              padding: '0.45rem 0.75rem 0.45rem 2.25rem',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              outline: 'none',
              background: '#f8fafc',
              transition: 'all 0.2s ease'
            }}
            onFocus={e => {
              e.target.style.borderColor = 'var(--color-primary)'
              e.target.style.background = '#ffffff'
            }}
            onBlur={e => {
              e.target.style.borderColor = 'var(--color-border)'
              e.target.style.background = '#f8fafc'
            }}
          />
          <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'transparent',
                border: 'none',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* Right Side: Links & Cart */}
        <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          
          {/* Products Dropdown */}
          <div 
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
            style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
          >
            <button 
              style={{ 
                fontWeight: '500', 
                color: dropdownOpen || categoryFilter !== 'All' ? 'var(--color-primary)' : 'var(--color-text)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.925rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '0.5rem 0'
              }}
            >
              <span>Products</span>
              <ChevronDown size={14} style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>

            {dropdownOpen && (
              <div 
                style={{ 
                  position: 'absolute', 
                  top: '100%', 
                  left: 0, 
                  background: '#ffffff', 
                  border: '1px solid var(--color-border)', 
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: 'var(--shadow-lg)',
                  width: '180px',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '0.5rem 0',
                  zIndex: 100,
                  animation: 'fadeIn 0.15s ease'
                }}
              >
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    style={{
                      textAlign: 'left',
                      padding: '0.5rem 1rem',
                      border: 'none',
                      background: categoryFilter === cat ? 'rgba(204,27,27,0.06)' : 'transparent',
                      color: categoryFilter === cat ? 'var(--color-primary)' : 'var(--color-text)',
                      fontSize: '0.85rem',
                      fontWeight: categoryFilter === cat ? '600' : '400',
                      cursor: 'pointer',
                      width: '100%',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg-alt)'}
                    onMouseLeave={e => e.currentTarget.style.background = categoryFilter === cat ? 'rgba(204,27,27,0.06)' : 'transparent'}
                  >
                    {cat === 'All' ? 'All Products' : cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/warranty" className={location.pathname === '/warranty' ? 'active' : ''} style={{ fontWeight: '500', color: location.pathname === '/warranty' ? 'var(--color-primary)' : 'var(--color-text)', fontSize: '0.925rem' }}>Warranty Registration</Link>
          <Link to="/account" className={location.pathname === '/account' ? 'active' : ''} style={{ fontWeight: '500', color: location.pathname === '/account' ? 'var(--color-primary)' : 'var(--color-text)', fontSize: '0.925rem' }}>Customer Portal</Link>
          
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            {/* Cart Button */}
            <button 
              onClick={onCartClick} 
              style={{
                background: 'rgba(204,27,27,0.06)',
                border: '1px solid rgba(204,27,27,0.15)',
                color: 'var(--color-primary)',
                padding: '0.45rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                fontWeight: '600',
                position: 'relative'
              }}
            >
              <ShoppingCart size={16} />
              <span style={{ fontSize: '0.85rem' }}>Cart</span>
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'var(--color-primary)',
                  color: '#ffffff',
                  borderRadius: '50%',
                  minWidth: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  padding: '2px',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Admin Link */}
            <Link to="/admin" className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.45rem 0.75rem', fontSize: '0.85rem' }}>
              Admin Panel
            </Link>
          </div>
        </nav>

        <button 
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: 'none', border: 'none', background: 'transparent', cursor: 'pointer' }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
