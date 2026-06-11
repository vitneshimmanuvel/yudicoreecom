import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'

export default function PromoBanner() {
  const [bannerSettings, setBannerSettings] = useState({
    active: false,
    text: '',
    ctaText: '',
    ctaUrl: ''
  })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const init = () => {
      const active = localStorage.getItem('yudicore_ecom_banner_active') !== 'false'
      const text = localStorage.getItem('yudicore_ecom_banner_text') || '⚡ Launch Sale: Get 10% off on YudiGate IoT Gateways & SensorHub Pro modules!'
      const ctaText = localStorage.getItem('yudicore_ecom_banner_cta_text') || 'Shop Now'
      const ctaUrl = localStorage.getItem('yudicore_ecom_banner_cta_url') || '/'
      
      if (localStorage.getItem('yudicore_ecom_banner_active') === null) {
        localStorage.setItem('yudicore_ecom_banner_active', 'true')
        localStorage.setItem('yudicore_ecom_banner_text', text)
        localStorage.setItem('yudicore_ecom_banner_cta_text', ctaText)
        localStorage.setItem('yudicore_ecom_banner_cta_url', ctaUrl)
      }

      setBannerSettings({ active, text, ctaText, ctaUrl })
    }

    init()
    
    const handleStorageChange = (e) => {
      if (e.key && e.key.startsWith('yudicore_ecom_banner_')) {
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

  if (!bannerSettings.active || !visible) return null

  return (
    <div className="promo-banner" style={{
      background: 'var(--color-primary)',
      color: '#ffffff',
      padding: '0.65rem 1rem',
      fontSize: '0.85rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      position: 'relative',
      zIndex: 1001,
      fontWeight: '500',
      textAlign: 'center',
      borderBottom: '1px solid rgba(0,0,0,0.1)'
    }}>
      <span>{bannerSettings.text}</span>
      {bannerSettings.ctaText && (
        <Link 
          to={bannerSettings.ctaUrl} 
          className="btn btn-white btn-sm" 
          style={{ 
            padding: '0.15rem 0.5rem', 
            fontSize: '0.75rem', 
            color: 'var(--color-primary)',
            background: '#ffffff',
            fontWeight: '600',
            border: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.2rem',
            borderRadius: 'var(--radius-sm)'
          }}
        >
          {bannerSettings.ctaText} <ArrowRight size={12} />
        </Link>
      )}
      <button 
        onClick={() => setVisible(false)} 
        style={{ 
          background: 'transparent', 
          border: 'none', 
          color: 'rgba(255, 255, 255, 0.8)', 
          cursor: 'pointer',
          position: 'absolute',
          right: '1rem',
          display: 'flex',
          alignItems: 'center'
        }}
        aria-label="Dismiss banner"
      >
        <X size={16} />
      </button>
    </div>
  )
}
