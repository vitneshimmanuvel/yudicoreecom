import { useState, useEffect } from 'react'
import { FolderOpen, FileDown, Plus, Trash2, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { initialProducts } from '../pages/Store'

const defaultDocs = [
  {
    id: 'DOC-01',
    title: '5G MiFi System Integration Manual',
    productId: 'mifi',
    productName: 'Defence-Grade 5G MiFi System',
    version: 'v3.2.1',
    fileSize: '4.8 MB',
    fileUrl: '/docs/mifi-integration-v3.2.pdf'
  },
  {
    id: 'DOC-02',
    title: 'Edge AI Camera Module Datasheet',
    productId: 'edge-ai',
    productName: 'Multi-Camera Edge AI System',
    version: 'v1.4.0',
    fileSize: '2.1 MB',
    fileUrl: '/docs/edge-ai-datasheet-v1.4.pdf'
  },
  {
    id: 'DOC-03',
    title: 'IIoT Gateway DIN-Rail Sourcing Schematics',
    productId: 'gateway',
    productName: 'Turnkey IoT Gateway & Sensor Hub',
    version: 'v2.0.2',
    fileSize: '12.4 MB',
    fileUrl: '/docs/iiot-gateway-schematics.pdf'
  }
]

export default function Documents() {
  const [documents, setDocuments] = useState([])
  const [products, setProducts] = useState(initialProducts)
  
  // Form State
  const [newDoc, setNewDoc] = useState({
    title: '',
    productId: '',
    version: 'v1.0.0',
    fileSize: '1.5 MB',
    fileUrl: ''
  })

  const [message, setMessage] = useState(null)

  const loadData = () => {
    try {
      const storedProducts = localStorage.getItem('yudicore_ecom_products')
      if (storedProducts) setProducts(JSON.parse(storedProducts))
    } catch (e) {}

    try {
      const stored = localStorage.getItem('yudicore_documents')
      if (stored) {
        setDocuments(JSON.parse(stored))
      } else {
        localStorage.setItem('yudicore_documents', JSON.stringify(defaultDocs))
        setDocuments(defaultDocs)
      }
    } catch (e) {
      setDocuments(defaultDocs)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleAddDoc = (e) => {
    e.preventDefault()
    
    const selectedProd = products.find(p => p.id === newDoc.productId)
    const productName = selectedProd ? selectedProd.title : 'General System Manual'

    const docItem = {
      id: 'DOC-' + Math.floor(10 + Math.random() * 90),
      title: newDoc.title,
      productId: newDoc.productId,
      productName,
      version: newDoc.version,
      fileSize: newDoc.fileSize,
      fileUrl: newDoc.fileUrl || `/docs/${newDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`
    }

    const updated = [...documents, docItem]
    localStorage.setItem('yudicore_documents', JSON.stringify(updated))
    setDocuments(updated)

    setMessage(`Document "${newDoc.title}" successfully catalogued!`)
    setNewDoc({
      title: '',
      productId: '',
      version: 'v1.0.0',
      fileSize: '1.5 MB',
      fileUrl: ''
    })

    window.dispatchEvent(new Event('storage'))
    setTimeout(() => setMessage(null), 3000)
  }

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete the technical manual "${title}"?`)) {
      const updated = documents.filter(doc => doc.id !== id)
      localStorage.setItem('yudicore_documents', JSON.stringify(updated))
      setDocuments(updated)
      setMessage(`Successfully deleted ${title}.`)
      window.dispatchEvent(new Event('storage'))
      setTimeout(() => setMessage(null), 3000)
    }
  }

  return (
    <AdminLayout title="Document Repository" subtitle="Catalogue equipment datasheets, system manuals, software APIs, and compliance certificates.">
      
      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }} className="admin-documents-split">
        
        {/* Left Side: Documents List */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', overflowX: 'auto', height: 'fit-content' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.825rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Document ID</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Manual Title</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Associated Hardware</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Version</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Size</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map(doc => (
                <tr key={doc.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '0.75rem 0.5rem', fontWeight: '700', fontFamily: 'monospace' }}>{doc.id}</td>
                  <td style={{ padding: '0.75rem 0.5rem', fontWeight: '600', color: 'var(--color-text)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <FileDown size={14} style={{ color: 'var(--color-primary)' }} />
                      <span>{doc.title}</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', color: 'var(--color-text-secondary)' }}>{doc.productName}</td>
                  <td style={{ padding: '0.75rem 0.5rem', fontFamily: 'monospace' }}>{doc.version}</td>
                  <td style={{ padding: '0.75rem 0.5rem', color: 'var(--color-text-secondary)' }}>{doc.fileSize}</td>
                  <td style={{ padding: '0.75rem 0.5rem', textAlign: 'center' }}>
                    <button 
                      onClick={() => handleDelete(doc.id, doc.title)}
                      style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.15)', color: '#ef4444', padding: '0.2rem 0.4rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Side: Add Document Form */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            <Plus size={18} style={{ color: 'var(--color-primary)' }} /> Upload Technical File
          </h3>

          <form onSubmit={handleAddDoc} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Document Title</label>
              <input 
                required 
                type="text" 
                value={newDoc.title}
                onChange={e => setNewDoc({...newDoc, title: e.target.value})}
                placeholder="e.g. 5G LDS Antenna Calibration Report"
                style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Associated Product</label>
              <select 
                required
                value={newDoc.productId}
                onChange={e => setNewDoc({...newDoc, productId: e.target.value})}
                style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
              >
                <option value="">-- Select Product --</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.title} ({p.specs.model})</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Revision Version</label>
                <input 
                  required 
                  type="text" 
                  value={newDoc.version}
                  onChange={e => setNewDoc({...newDoc, version: e.target.value})}
                  placeholder="v1.0.0"
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>File Size (Mock)</label>
                <input 
                  required 
                  type="text" 
                  value={newDoc.fileSize}
                  onChange={e => setNewDoc({...newDoc, fileSize: e.target.value})}
                  placeholder="2.5 MB"
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>File Download URL (Simulated)</label>
              <input 
                type="text" 
                value={newDoc.fileUrl}
                onChange={e => setNewDoc({...newDoc, fileUrl: e.target.value})}
                placeholder="e.g. /docs/calibration.pdf (auto-generated if blank)"
                style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.6rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
              <ArrowUpRight size={14} /> Catalog Technical Manual
            </button>
          </form>
        </div>

      </div>

    </AdminLayout>
  )
}
