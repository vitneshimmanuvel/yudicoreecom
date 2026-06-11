import { useState, useEffect } from 'react'
import { Award, ShieldAlert, Check, X, Shield, Calendar, Mail } from 'lucide-react'
import AdminLayout from './AdminLayout'

export default function Warranties() {
  const [warranties, setWarranties] = useState([])
  const [claims, setClaims] = useState([])
  const [message, setMessage] = useState(null)

  const loadData = () => {
    try {
      const storedWarranties = JSON.parse(localStorage.getItem('yudicore_warranties') || '[]')
      setWarranties(storedWarranties)
      
      const storedClaims = JSON.parse(localStorage.getItem('yudicore_warranty_claims') || '[]')
      // Sort claims descending by date
      storedClaims.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      setClaims(storedClaims)
    } catch (e) {}
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleClaimStatus = (claimId, newStatus) => {
    try {
      const storedClaims = JSON.parse(localStorage.getItem('yudicore_warranty_claims') || '[]')
      const idx = storedClaims.findIndex(c => c.id === claimId)
      
      if (idx > -1) {
        storedClaims[idx].status = newStatus
        localStorage.setItem('yudicore_warranty_claims', JSON.stringify(storedClaims))
        
        loadData()
        setMessage(`Claim ticket ${claimId} has been successfully ${newStatus}!`)
        
        // Notify client tabs
        window.dispatchEvent(new Event('storage'))
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (e) {
      alert('Failed to update claim.')
    }
  }

  return (
    <AdminLayout title="Warranties & Serial Nos" subtitle="Audit active hardware certificates and inspect filed repair ticket requests.">
      
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2.5rem' }} className="admin-warranties-grid">
        
        {/* Claims Audit Section */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldAlert size={18} style={{ color: 'var(--color-primary)' }} /> Filed Support Claim Tickets
          </h3>

          {claims.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0, padding: '1rem 0' }}>No customer support claims have been filed.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {claims.map(claim => (
                <div key={claim.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
                  
                  {/* Claim Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <span style={{ fontWeight: '700', color: 'var(--color-text)', fontSize: '0.9rem' }}>{claim.id}</span>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{claim.productName}</div>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--color-primary)', marginTop: '0.15rem' }}>S/N: {claim.serialNumber}</div>
                    </div>
                    <span className="badge" style={{
                      fontSize: '0.65rem',
                      padding: '0.15rem 0.4rem',
                      background: claim.status === 'Pending' ? 'rgba(245,158,11,0.06)' : claim.status === 'Approved' ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                      color: claim.status === 'Pending' ? '#f59e0b' : claim.status === 'Approved' ? '#10b981' : '#ef4444',
                      border: '1px solid currentColor',
                      borderRadius: 'var(--radius-sm)'
                    }}>
                      {claim.status}
                    </span>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: '0.825rem', color: 'var(--color-text)', lineHeight: '1.4', margin: '0 0 1rem 0', background: 'var(--color-bg-alt)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                    <strong>Customer Reported Issue:</strong><br />
                    {claim.description}
                  </p>

                  {/* Customer details */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                    <div>
                      <div>Client Contact: {claim.contactPhone}</div>
                      <div>Email: {claim.email}</div>
                    </div>
                    
                    {/* Action buttons if Pending */}
                    {claim.status === 'Pending' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          onClick={() => handleClaimStatus(claim.id, 'Approved')}
                          className="btn btn-primary btn-sm" 
                          style={{ background: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
                        >
                          <Check size={12} /> Approve
                        </button>
                        <button 
                          onClick={() => handleClaimStatus(claim.id, 'Rejected')}
                          className="btn btn-secondary btn-sm" 
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', padding: '0.3rem 0.6rem', fontSize: '0.75rem', color: '#ef4444', border: '1px solid rgba(239,68,68,0.15)' }}
                        >
                          <X size={12} /> Reject
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Registered Warranties List */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={18} style={{ color: 'var(--color-primary)' }} /> Active Certificates
          </h3>

          {warranties.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0, padding: '1rem 0' }}>No registered serial numbers found.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '480px', overflowY: 'auto' }}>
              {warranties.map((w, idx) => (
                <div key={idx} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', fontSize: '0.8rem' }}>
                  <div style={{ fontWeight: '600', color: 'var(--color-text)' }}>{w.productName}</div>
                  <div style={{ fontFamily: 'monospace', color: 'var(--color-primary)', fontSize: '0.75rem', marginTop: '0.15rem' }}>S/N: {w.serialNumber}</div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', color: 'var(--color-text-secondary)', fontSize: '0.725rem', marginTop: '0.35rem' }}>
                    <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between' }}>
                      <span>Purchased: {new Date(w.purchaseDate).toLocaleDateString('en-US')}</span>
                      <span>Span: {w.warrantyPeriod}</span>
                    </div>
                    <div>Registered Email: {w.customerEmail}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </AdminLayout>
  )
}
