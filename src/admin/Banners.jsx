import { useState, useEffect } from 'react'
import { Image, Save, Eye, EyeOff, Sparkles, RefreshCw } from 'lucide-react'
import AdminLayout from './AdminLayout'

export default function Banners() {
  // Banner state
  const [banner, setBanner] = useState({
    active: true,
    text: '',
    ctaText: '',
    ctaUrl: ''
  })

  // Popup state
  const [popup, setPopup] = useState({
    active: true,
    title: '',
    text: '',
    ctaText: '',
    ctaUrl: '',
    image: ''
  })

  const [message, setMessage] = useState(null)

  useEffect(() => {
    // Load Banner Settings
    const bActive = localStorage.getItem('yudicore_ecom_banner_active') !== 'false'
    const bText = localStorage.getItem('yudicore_ecom_banner_text') || '⚡ Launch Sale: Get 10% off on YudiGate IoT Gateways & SensorHub Pro modules!'
    const bCtaText = localStorage.getItem('yudicore_ecom_banner_cta_text') || 'Shop Now'
    const bCtaUrl = localStorage.getItem('yudicore_ecom_banner_cta_url') || '/'
    
    setBanner({ active: bActive, text: bText, ctaText: bCtaText, ctaUrl: bCtaUrl })

    // Load Popup Settings
    const pActive = localStorage.getItem('yudicore_ecom_popup_active') !== 'false'
    const pTitle = localStorage.getItem('yudicore_ecom_popup_title') || '⚡ Special Hardware Bundle Offer ⚡'
    const pText = localStorage.getItem('yudicore_ecom_popup_text') || 'Purchase a YudiGate IoT Gateway and get an EdgeNode AI Module at 20% off. Secure your industrial infrastructure today.'
    const pCtaText = localStorage.getItem('yudicore_ecom_popup_cta_text') || 'Order Bundle Now'
    const pCtaUrl = localStorage.getItem('yudicore_ecom_popup_cta_url') || '/'
    const pImage = localStorage.getItem('yudicore_ecom_popup_image') || '/mifi_system.png'

    setPopup({ active: pActive, title: pTitle, text: pText, ctaText: pCtaText, ctaUrl: pCtaUrl, image: pImage })
  }, [])

  const handleSave = (e) => {
    e.preventDefault()

    // Save banner
    localStorage.setItem('yudicore_ecom_banner_active', banner.active ? 'true' : 'false')
    localStorage.setItem('yudicore_ecom_banner_text', banner.text)
    localStorage.setItem('yudicore_ecom_banner_cta_text', banner.ctaText)
    localStorage.setItem('yudicore_ecom_banner_cta_url', banner.ctaUrl)

    // Save popup
    localStorage.setItem('yudicore_ecom_popup_active', popup.active ? 'true' : 'false')
    localStorage.setItem('yudicore_ecom_popup_title', popup.title)
    localStorage.setItem('yudicore_ecom_popup_text', popup.text)
    localStorage.setItem('yudicore_ecom_popup_cta_text', popup.ctaText)
    localStorage.setItem('yudicore_ecom_popup_cta_url', popup.ctaUrl)
    localStorage.setItem('yudicore_ecom_popup_image', popup.image)

    // Dispatch update triggers
    window.dispatchEvent(new Event('yudicore_ecom_settings_update'))
    window.dispatchEvent(new Event('storage'))

    setMessage('Promotional settings saved successfully!')
    setTimeout(() => setMessage(null), 3000)
  }

  const resetDefaults = () => {
    if (window.confirm('Reset promotional banner and welcome popups to factory defaults?')) {
      // Clear specific storage keys
      const keys = [
        'yudicore_ecom_banner_active', 'yudicore_ecom_banner_text', 'yudicore_ecom_banner_cta_text', 'yudicore_ecom_banner_cta_url',
        'yudicore_ecom_popup_active', 'yudicore_ecom_popup_title', 'yudicore_ecom_popup_text', 'yudicore_ecom_popup_cta_text', 'yudicore_ecom_popup_cta_url', 'yudicore_ecom_popup_image'
      ]
      keys.forEach(k => localStorage.removeItem(k))
      
      // Reload page state
      window.location.reload()
    }
  }

  // Available images in /public directory
  const availableImages = [
    { label: 'Defence MiFi System', value: '/mifi_system.png' },
    { label: 'Edge AI System Box', value: '/edge_ai_system.png' },
    { label: 'IoT Gateway Hub', value: '/iot_gateway.png' },
    { label: 'Autopilot Drone Computer', value: '/drone_compute.png' },
    { label: 'Deception Detection Platform', value: '/deception_detection.png' },
    { label: 'Automotive DMS System', value: '/dms_system.png' },
    { label: 'IoT Hero Banner Image', value: '/hero_iot.png' }
  ]

  return (
    <AdminLayout title="Banners & Popups" subtitle="Manage dynamic advertisement banners and modal popups. Modifications synchronize across storefront views instantly.">
      
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2.5rem' }} className="admin-banners-grid">
        
        {/* Left Side: Config Editor */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* Card 1: Announcement Banner */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} style={{ color: 'var(--color-primary)' }} /> Store Announcement Bar
              </h3>
              
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600' }}>
                <input 
                  type="checkbox" 
                  checked={banner.active} 
                  onChange={e => setBanner({...banner, active: e.target.checked})}
                />
                Active
              </label>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Banner Text Content</label>
                <textarea 
                  required 
                  rows="2"
                  value={banner.text}
                  onChange={e => setBanner({...banner, text: e.target.value})}
                  placeholder="Describe your promotion or launch sale..."
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', resize: 'vertical' }} 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>CTA Button Label</label>
                  <input 
                    type="text" 
                    value={banner.ctaText}
                    onChange={e => setBanner({...banner, ctaText: e.target.value})}
                    placeholder="e.g. Shop Now"
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>CTA Redirection URL</label>
                  <input 
                    type="text" 
                    value={banner.ctaUrl}
                    onChange={e => setBanner({...banner, ctaUrl: e.target.value})}
                    placeholder="e.g. /product/gateway"
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Initial Popup Modal */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Image size={18} style={{ color: 'var(--color-primary)' }} /> Welcome Splash Modal
              </h3>
              
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600' }}>
                <input 
                  type="checkbox" 
                  checked={popup.active} 
                  onChange={e => setPopup({...popup, active: e.target.checked})}
                />
                Active
              </label>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Popup Heading Title</label>
                <input 
                  required 
                  type="text" 
                  value={popup.title}
                  onChange={e => setPopup({...popup, title: e.target.value})}
                  placeholder="e.g. Special Hardware Bundle Offer"
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Body Text Description</label>
                <textarea 
                  required 
                  rows="3"
                  value={popup.text}
                  onChange={e => setPopup({...popup, text: e.target.value})}
                  placeholder="Describe details of the popup invitation..."
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', resize: 'vertical' }} 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>CTA Button Label</label>
                  <input 
                    type="text" 
                    value={popup.ctaText}
                    onChange={e => setPopup({...popup, ctaText: e.target.value})}
                    placeholder="e.g. Claim Discount"
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>CTA Redirection URL</label>
                  <input 
                    type="text" 
                    value={popup.ctaUrl}
                    onChange={e => setPopup({...popup, ctaUrl: e.target.value})}
                    placeholder="e.g. /"
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Popup Header Image</label>
                <select 
                  value={popup.image} 
                  onChange={e => setPopup({...popup, image: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                >
                  {availableImages.map(img => (
                    <option key={img.value} value={img.value}>{img.label} ({img.value})</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Save size={16} /> Save Promotions Configuration
            </button>
            <button type="button" onClick={resetDefaults} className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', color: '#ef4444', border: '1px solid rgba(239,68,68,0.15)', background: 'transparent' }}>
              Reset to Defaults
            </button>
          </div>

        </div>

        {/* Right Side: Visual Live Preview */}
        <div>
          <div style={{ position: 'sticky', top: '90px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Eye size={18} style={{ color: 'var(--color-primary)' }} /> Live Mock Previews
            </h3>

            {/* Announcement Banner Preview */}
            <div style={{ background: '#f8fafc', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>Announcement Bar Preview</h4>
              
              {banner.active ? (
                <div style={{ background: 'var(--color-primary)', color: '#ffffff', padding: '0.5rem 1rem', fontSize: '0.75rem', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContext: 'center', justifyContent: 'center', gap: '0.5rem', textAlign: 'center' }}>
                  <span>{banner.text || '[Write banner description above]'}</span>
                  {banner.ctaText && (
                    <span style={{ background: '#ffffff', color: 'var(--color-primary)', padding: '1px 4px', fontSize: '0.65rem', borderRadius: '2px', fontWeight: '700' }}>
                      {banner.ctaText}
                    </span>
                  )}
                </div>
              ) : (
                <div style={{ border: '1px dashed var(--color-border)', color: 'var(--color-text-secondary)', fontSize: '0.8rem', padding: '1rem', textAlign: 'center', borderRadius: 'var(--radius-sm)' }}>
                  <EyeOff size={16} style={{ display: 'inline', marginRight: '0.25rem' }} /> Banner display disabled
                </div>
              )}
            </div>

            {/* Welcome Splash Modal Preview */}
            <div style={{ background: '#f8fafc', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
              <h4 style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>Modal Splash Preview</h4>
              
              {popup.active ? (
                <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', maxWidth: '320px', margin: '0 auto' }}>
                  <div style={{ height: '110px', background: 'var(--color-bg-alt)', overflow: 'hidden' }}>
                    <img src={popup.image || '/mifi_system.png'} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <h5 style={{ fontSize: '0.9rem', fontWeight: '700', margin: '0 0 0.5rem 0', color: 'var(--color-text)' }}>{popup.title || '[Heading Title]'}</h5>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '0 0 1rem 0', lineHeight: '1.4' }}>{popup.text || '[Description details]'}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <span style={{ background: 'var(--color-primary)', color: '#ffffff', padding: '0.4rem', fontSize: '0.75rem', borderRadius: 'var(--radius-sm)', fontWeight: '600', cursor: 'default' }}>
                        {popup.ctaText || 'CTA Label'}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ border: '1px dashed var(--color-border)', color: 'var(--color-text-secondary)', fontSize: '0.8rem', padding: '1rem', textAlign: 'center', borderRadius: 'var(--radius-sm)' }}>
                  <EyeOff size={16} style={{ display: 'inline', marginRight: '0.25rem' }} /> Modal splash display disabled
                </div>
              )}
            </div>

          </div>
        </div>

      </form>
    </AdminLayout>
  )
}
