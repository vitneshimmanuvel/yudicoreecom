import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'

export default function InitialPopup() {
  const [popupSettings, setPopupSettings] = useState({
    active: false,
    title: '',
    text: '',
    ctaText: '',
    ctaUrl: '',
    image: ''
  })
  const [show, setShow] = useState(false)

  useEffect(() => {
    const init = () => {
      const active = localStorage.getItem('yudicore_ecom_popup_active') !== 'false'
      const title = localStorage.getItem('yudicore_ecom_popup_title') || '⚡ Special Hardware Bundle Offer ⚡'
      const text = localStorage.getItem('yudicore_ecom_popup_text') || 'Purchase a YudiGate IoT Gateway and get an EdgeNode AI Module at 20% off. Secure your industrial infrastructure today.'
      const ctaText = localStorage.getItem('yudicore_ecom_popup_cta_text') || 'Order Bundle Now'
      const ctaUrl = localStorage.getItem('yudicore_ecom_popup_cta_url') || '/'
      const image = localStorage.getItem('yudicore_ecom_popup_image') || '/mifi_system.png'

      if (localStorage.getItem('yudicore_ecom_popup_active') === null) {
        localStorage.setItem('yudicore_ecom_popup_active', 'true')
        localStorage.setItem('yudicore_ecom_popup_title', title)
        localStorage.setItem('yudicore_ecom_popup_text', text)
        localStorage.setItem('yudicore_ecom_popup_cta_text', ctaText)
        localStorage.setItem('yudicore_ecom_popup_cta_url', ctaUrl)
        localStorage.setItem('yudicore_ecom_popup_image', image)
      }

      setPopupSettings({ active, title, text, ctaText, ctaUrl, image })
      
      const hasClosedInSession = sessionStorage.getItem('yudicore_ecom_popup_closed') === 'true'
      if (active && !hasClosedInSession) {
        const timer = setTimeout(() => setShow(true), 1500)
        return () => clearTimeout(timer)
      }
    }

    init()

    const handleStorageChange = (e) => {
      if (e.key && e.key.startsWith('yudicore_ecom_popup_')) {
        init()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('yudicore_ecom_settings_update', init)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('yudicore_ecom_settings_update', init)
    }
  }, [])

  const handleClose = () => {
    setShow(false)
    sessionStorage.setItem('yudicore_ecom_popup_closed', 'true')
  }

  if (!show) return null

  return (
    <div className="modal-overlay" style={{ zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={handleClose}>
      <div className="modal" style={{ maxWidth: '440px', width: '90%', position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', zIndex: 100, border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)' }} onClick={e => e.stopPropagation()}>
        
        {/* Close Button */}
        <button 
          onClick={handleClose} 
          style={{ 
            position: 'absolute', 
            top: '0.75rem', 
            right: '0.75rem', 
            background: 'rgba(0, 0, 0, 0.5)', 
            border: 'none', 
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            cursor: 'pointer',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            transition: 'background var(--transition-fast)'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.75)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.5)'}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Banner Image */}
        <div style={{ width: '100%', height: '200px', overflow: 'hidden', position: 'relative' }}>
          <img src={popupSettings.image} alt={popupSettings.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0))' }} />
        </div>
        
        <div className="modal-body" style={{ padding: '2rem 1.75rem 1.75rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--color-text)', lineHeight: '1.4' }}>
            {popupSettings.title}
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            {popupSettings.text}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link 
              to={popupSettings.ctaUrl} 
              onClick={handleClose}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.65rem 1rem', display: 'block', textDecoration: 'none', textAlign: 'center', fontWeight: '600', fontSize: '0.9rem' }}
            >
              {popupSettings.ctaText}
            </Link>
            <button 
              onClick={handleClose}
              className="btn btn-secondary"
              style={{ width: '100%', padding: '0.65rem 1rem', border: '1px solid var(--color-border)', fontSize: '0.9rem' }}
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
