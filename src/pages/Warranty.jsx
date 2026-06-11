import { useState, useEffect } from 'react'
import { ShieldAlert, Award, FileText, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react'
import { initialProducts } from './Store'

export default function Warranty() {
  const [products, setProducts] = useState(initialProducts)
  const [warranties, setWarranties] = useState([])
  const [claims, setClaims] = useState([])
  
  // Registration Form State
  const [regForm, setRegForm] = useState({
    productId: '',
    serialNumber: '',
    purchaseDate: '',
    customerEmail: ''
  })
  
  // Claim Form State
  const [claimForm, setClaimForm] = useState({
    serialNumber: '',
    description: '',
    contactPhone: ''
  })

  const [message, setMessage] = useState(null)
  const [errorMsg, setErrorMsg] = useState(null)

  useEffect(() => {
    // Load products
    try {
      const storedProducts = localStorage.getItem('yudicore_ecom_products')
      if (storedProducts) setProducts(JSON.parse(storedProducts))
    } catch (e) {}

    // Load registered warranties
    try {
      const stored = JSON.parse(localStorage.getItem('yudicore_warranties') || '[]')
      setWarranties(stored)
    } catch (e) {
      setWarranties([])
    }

    // Load claims
    try {
      const stored = JSON.parse(localStorage.getItem('yudicore_warranty_claims') || '[]')
      setClaims(stored)
    } catch (e) {
      setClaims([])
    }
  }, [])

  const handleRegister = (e) => {
    e.preventDefault()
    setMessage(null)
    setErrorMsg(null)

    // Check if Serial Number is already registered
    const exists = warranties.some(w => w.serialNumber.trim().toUpperCase() === regForm.serialNumber.trim().toUpperCase())
    if (exists) {
      setErrorMsg('This hardware serial number is already registered.')
      return
    }

    // Find the product title
    const selectedProd = products.find(p => p.id === regForm.productId)
    if (!selectedProd) {
      setErrorMsg('Please select a valid hardware product.')
      return
    }

    // Create warranty certificate
    const newWarranty = {
      serialNumber: regForm.serialNumber.trim().toUpperCase(),
      productId: regForm.productId,
      productName: selectedProd.title,
      purchaseDate: regForm.purchaseDate,
      customerEmail: regForm.customerEmail,
      warrantyPeriod: selectedProd.specs.warranty,
      registrationDate: new Date().toISOString()
    }

    const updated = [...warranties, newWarranty]
    localStorage.setItem('yudicore_warranties', JSON.stringify(updated))
    setWarranties(updated)

    setMessage(`Successfully registered warranty certificate for ${selectedProd.title}!`)
    setRegForm({
      productId: '',
      serialNumber: '',
      purchaseDate: '',
      customerEmail: ''
    })
  }

  const handleFileClaim = (e) => {
    e.preventDefault()
    setMessage(null)
    setErrorMsg(null)

    // Verify if Serial Number is registered
    const warranty = warranties.find(w => w.serialNumber.trim().toUpperCase() === claimForm.serialNumber.trim().toUpperCase())
    if (!warranty) {
      setErrorMsg('We cannot find a registered warranty for this serial number. Please register the product first.')
      return
    }

    // Create claim request
    const newClaim = {
      id: 'CLM-' + Math.floor(10000 + Math.random() * 90000),
      serialNumber: claimForm.serialNumber.trim().toUpperCase(),
      productName: warranty.productName,
      description: claimForm.description,
      contactPhone: claimForm.contactPhone,
      email: warranty.customerEmail,
      status: 'Pending', // Pending, Approved, Rejected
      date: new Date().toISOString()
    }

    const updatedClaims = [...claims, newClaim]
    localStorage.setItem('yudicore_warranty_claims', JSON.stringify(updatedClaims))
    setClaims(updatedClaims)

    setMessage(`Warranty claim request ${newClaim.id} successfully submitted. Our defense lab engineers will review it.`)
    setClaimForm({
      serialNumber: '',
      description: '',
      contactPhone: ''
    })
  }

  return (
    <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>Warranty & Support Registration</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Validate hardware serial numbers, activate enterprise coverages, and request repair support.</p>
      </div>

      {/* Alert Notices */}
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          <CheckCircle2 size={18} />
          <span>{message}</span>
        </div>
      )}
      {errorMsg && (
        <div style={{ padding: '1rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)', color: '#ef4444', borderRadius: 'var(--radius-sm)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          <AlertCircle size={18} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3rem' }} className="warranty-grid">
        
        {/* Left Side: Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* Form 1: Registration */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={20} style={{ color: 'var(--color-primary)' }} /> Register New Hardware
            </h3>

            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Hardware Product Model</label>
                <select 
                  required 
                  value={regForm.productId} 
                  onChange={e => setRegForm({...regForm, productId: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                >
                  <option value="">-- Select Product --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.title} ({p.specs.model})</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>System Serial Number (S/N)</label>
                <input 
                  required 
                  type="text" 
                  value={regForm.serialNumber}
                  onChange={e => setRegForm({...regForm, serialNumber: e.target.value})}
                  placeholder="e.g. YC-SN-7840192A"
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Purchase Date</label>
                  <input 
                    required 
                    type="date" 
                    value={regForm.purchaseDate}
                    onChange={e => setRegForm({...regForm, purchaseDate: e.target.value})}
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Registered Contact Email</label>
                  <input 
                    required 
                    type="email" 
                    value={regForm.customerEmail}
                    onChange={e => setRegForm({...regForm, customerEmail: e.target.value})}
                    placeholder="procurement@firm.com"
                    style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '0.75rem', padding: '0.7rem' }}>
                Activate Warranty Certificate
              </button>
            </form>
          </div>

          {/* Form 2: Claims */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldAlert size={20} style={{ color: 'var(--color-primary)' }} /> File a Warranty Support Request
            </h3>

            <form onSubmit={handleFileClaim} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Registered Serial Number</label>
                <input 
                  required 
                  type="text" 
                  value={claimForm.serialNumber}
                  onChange={e => setClaimForm({...claimForm, serialNumber: e.target.value})}
                  placeholder="Verify registered S/N"
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Contact Phone</label>
                <input 
                  required 
                  type="tel" 
                  value={claimForm.contactPhone}
                  onChange={e => setClaimForm({...claimForm, contactPhone: e.target.value})}
                  placeholder="e.g. +91 98765 43210"
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.35rem' }}>Issue / Breakdown Symptoms Description</label>
                <textarea 
                  required 
                  rows="3"
                  value={claimForm.description}
                  onChange={e => setClaimForm({...claimForm, description: e.target.value})}
                  placeholder="Provide technical logs or system behavior details"
                  style={{ width: '100%', padding: '0.65rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', resize: 'vertical' }} 
                />
              </div>

              <button type="submit" className="btn btn-secondary" style={{ marginTop: '0.5rem', padding: '0.7rem', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}>
                Submit Support Claim Ticket
              </button>
            </form>
          </div>

        </div>

        {/* Right Side: Active Registrations & Support Logs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* Active Registrations */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={18} style={{ color: 'var(--color-primary)' }} /> Registered Certificates ({warranties.length})
            </h3>

            {warranties.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', margin: 0, padding: '1rem 0' }}>
                No active device serial numbers registered in this session.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto' }}>
                {warranties.map((w, i) => (
                  <div key={i} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', fontSize: '0.825rem' }}>
                    <div style={{ fontWeight: '600', color: 'var(--color-text)' }}>{w.productName}</div>
                    <div style={{ fontFamily: 'monospace', color: 'var(--color-primary)', fontSize: '0.75rem', marginTop: '0.15rem' }}>S/N: {w.serialNumber}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)', fontSize: '0.725rem', marginTop: '0.35rem' }}>
                      <span>Purchased: {new Date(w.purchaseDate).toLocaleDateString('en-US')}</span>
                      <span>Span: {w.warrantyPeriod}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Filed Claim Tickets */}
          <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} style={{ color: 'var(--color-primary)' }} /> Claim Logs & Statuses ({claims.length})
            </h3>

            {claims.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', margin: 0, padding: '1rem 0' }}>
                No filed warranty claim requests found.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto' }}>
                {claims.map((c, i) => (
                  <div key={i} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', fontSize: '0.825rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <span style={{ fontWeight: '700', color: 'var(--color-text)' }}>{c.id}</span>
                        <div style={{ fontSize: '0.725rem', color: 'var(--color-text-secondary)' }}>{c.productName}</div>
                      </div>
                      <span className="badge" style={{
                        fontSize: '0.65rem',
                        padding: '0.15rem 0.4rem',
                        background: c.status === 'Pending' ? 'rgba(245,158,11,0.06)' : c.status === 'Approved' ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                        color: c.status === 'Pending' ? '#f59e0b' : c.status === 'Approved' ? '#10b981' : '#ef4444',
                        border: '1px solid currentColor',
                        borderRadius: 'var(--radius-sm)'
                      }}>
                        {c.status}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '0.5rem 0 0 0', lineHeight: '1.4' }}>
                      <strong>Issue:</strong> {c.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  )
}
