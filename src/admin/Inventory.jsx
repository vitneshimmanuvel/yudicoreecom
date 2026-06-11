import { useState, useEffect } from 'react'
import { Edit2, Check, X, ShieldAlert, Package, RefreshCw, Trash2, Plus, ArrowUpRight } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { initialProducts } from '../pages/Store'

export default function Inventory() {
  const [products, setProducts] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({
    price: 0,
    stock: 0
  })

  // Add Product Form State
  const [newProduct, setNewProduct] = useState({
    title: '',
    category: 'IoT',
    price: '',
    stock: '',
    image: '/mifi_system.png',
    desc: '',
    model: '',
    certs: 'CE, FCC',
    warranty: '2 Years'
  })
  
  const [message, setMessage] = useState(null)

  const loadProducts = () => {
    try {
      const stored = localStorage.getItem('yudicore_ecom_products')
      if (stored) {
        setProducts(JSON.parse(stored))
      } else {
        localStorage.setItem('yudicore_ecom_products', JSON.stringify(initialProducts))
        setProducts(initialProducts)
      }
    } catch (e) {
      setProducts(initialProducts)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const startEdit = (prod) => {
    setEditingId(prod.id)
    setEditForm({
      price: prod.price,
      stock: prod.stock
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  const saveEdit = (id) => {
    try {
      const updated = products.map(p => {
        if (p.id === id) {
          return {
            ...p,
            price: parseFloat(editForm.price) || 0,
            stock: parseInt(editForm.stock, 10) || 0
          }
        }
        return p
      })
      
      saveProductsList(updated)
      setEditingId(null)
      setMessage('Hardware configuration updated successfully!')
      setTimeout(() => setMessage(null), 3000)
    } catch (err) {
      alert('Failed to save changes.')
    }
  }

  const saveProductsList = (updatedList) => {
    localStorage.setItem('yudicore_ecom_products', JSON.stringify(updatedList))
    setProducts(updatedList)
    
    // Dispatch update events
    window.dispatchEvent(new Event('yudicore_ecom_settings_update'))
    window.dispatchEvent(new Event('storage'))
  }

  // Quick Restock Function
  const handleQuickRestock = (id, amount) => {
    const updated = products.map(p => {
      if (p.id === id) {
        return { ...p, stock: p.stock + amount }
      }
      return p
    })
    saveProductsList(updated)
    setMessage(`Successfully restocked +${amount} units!`)
    setTimeout(() => setMessage(null), 3000)
  }

  // Delete Product Function
  const handleDeleteProduct = (id, title) => {
    if (window.confirm(`Are you sure you want to permanently delete the product "${title}" from the catalog?`)) {
      const updated = products.filter(p => p.id !== id)
      saveProductsList(updated)
      setMessage(`Successfully deleted ${title} from inventory.`)
      setTimeout(() => setMessage(null), 3000)
    }
  }

  // Add Product Function
  const handleAddProduct = (e) => {
    e.preventDefault()
    
    const generatedId = newProduct.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
    
    // Verify duplicate ID
    if (products.some(p => p.id === generatedId)) {
      alert('A product with this title or ID already exists.')
      return
    }

    const newProdItem = {
      id: generatedId,
      title: newProduct.title,
      category: newProduct.category,
      price: parseFloat(newProduct.price) || 0,
      stock: parseInt(newProduct.stock, 10) || 0,
      image: newProduct.image,
      desc: newProduct.desc,
      features: ['Enterprise Certified', 'Production-ready hardware'],
      specs: {
        model: newProduct.model || 'YC-CUSTOM-' + Math.floor(1000 + Math.random() * 9000),
        certs: newProduct.certs,
        warranty: newProduct.warranty
      }
    }

    const updated = [...products, newProdItem]
    saveProductsList(updated)
    setMessage(`Successfully added new product: ${newProduct.title}`)
    
    // Reset form
    setNewProduct({
      title: '',
      category: 'IoT',
      price: '',
      stock: '',
      image: '/mifi_system.png',
      desc: '',
      model: '',
      certs: 'CE, FCC',
      warranty: '2 Years'
    })
    
    setTimeout(() => setMessage(null), 3000)
  }

  const resetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset all stock counts and prices to catalog default specifications?')) {
      localStorage.setItem('yudicore_ecom_products', JSON.stringify(initialProducts))
      setProducts(initialProducts)
      setMessage('Restored catalog factory default specifications.')
      window.dispatchEvent(new Event('yudicore_ecom_settings_update'))
      window.dispatchEvent(new Event('storage'))
      setTimeout(() => setMessage(null), 3000)
    }
  }

  const availableImages = [
    { label: '5G MiFi Router', value: '/mifi_system.png' },
    { label: 'Edge AI System Box', value: '/edge_ai_system.png' },
    { label: 'IIoT Gateway Sensor Hub', value: '/iot_gateway.png' },
    { label: 'Autopilot Drone Compute', value: '/drone_compute.png' },
    { label: 'Deception Detection Device', value: '/deception_detection.png' },
    { label: 'Automotive DMS Vision VPU', value: '/dms_system.png' },
    { label: 'Industrial Robotics Board', value: '/robotics_dev.png' },
    { label: 'Telemetry Workspace Panel', value: '/workspace_lab.png' }
  ]

  return (
    <AdminLayout title="Inventory Control" subtitle="Oversee system stock levels, restock modules, add new hardware catalogs, and update prices.">
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          Manage your live hardware profiles buyable on the storefront.
        </span>
        <button 
          onClick={resetToDefaults}
          className="btn btn-secondary btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
        >
          <RefreshCw size={14} /> Restore Catalog Defaults
        </button>
      </div>

      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          {message}
        </div>
      )}

      {/* Split layout: Table left, Add form right */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }} className="admin-inventory-split">
        
        {/* Left Side: Inventory Table */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', overflowX: 'auto', height: 'fit-content' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.825rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Image</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Product</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Price</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>Stock</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600', textAlign: 'center' }}>Restock Quick</th>
                <th style={{ padding: '0.75rem 0.5rem', fontWeight: '600', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => {
                const isEditing = editingId === p.id
                const isLowStock = p.stock < 10

                return (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--color-border)', background: isLowStock ? 'rgba(239,68,68,0.01)' : 'transparent' }}>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      <img src={p.image} alt={p.title} style={{ width: '36px', height: '36px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      <div style={{ fontWeight: '600', color: 'var(--color-text)' }}>{p.title}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>Model: {p.specs.model}</div>
                    </td>
                    
                    {/* Price Cell */}
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      {isEditing ? (
                        <input 
                          type="number" 
                          value={editForm.price} 
                          onChange={e => setEditForm({...editForm, price: e.target.value})}
                          style={{ width: '70px', padding: '0.2rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                        />
                      ) : (
                        <span style={{ fontWeight: '600' }}>${p.price.toLocaleString()}</span>
                      )}
                    </td>

                    {/* Stock Cell */}
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      {isEditing ? (
                        <input 
                          type="number" 
                          value={editForm.stock} 
                          onChange={e => setEditForm({...editForm, stock: e.target.value})}
                          style={{ width: '55px', padding: '0.2rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                        />
                      ) : (
                        <span style={{ fontWeight: '600', color: isLowStock ? '#ef4444' : 'inherit' }}>
                          {p.stock}
                        </span>
                      )}
                    </td>

                    {/* Quick Restocks */}
                    <td style={{ padding: '0.75rem 0.5rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '0.25rem', justifyContent: 'center' }}>
                        <button 
                          onClick={() => handleQuickRestock(p.id, 10)}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.15rem 0.35rem', fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '1px', border: '1px solid var(--color-border)' }}
                        >
                          <Plus size={10} />10
                        </button>
                        <button 
                          onClick={() => handleQuickRestock(p.id, 50)}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.15rem 0.35rem', fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '1px', border: '1px solid var(--color-border)' }}
                        >
                          <Plus size={10} />50
                        </button>
                      </div>
                    </td>

                    {/* Actions */}
                    <td style={{ padding: '0.75rem 0.5rem', textAlign: 'center' }}>
                      {isEditing ? (
                        <div style={{ display: 'flex', gap: '0.25rem', justifyContent: 'center' }}>
                          <button 
                            onClick={() => saveEdit(p.id)}
                            style={{ background: '#10b981', color: '#ffffff', padding: '0.2rem 0.4rem', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                            title="Save"
                          >
                            <Check size={12} />
                          </button>
                          <button 
                            onClick={cancelEdit}
                            style={{ background: '#94a3b8', color: '#ffffff', padding: '0.2rem 0.4rem', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                            title="Cancel"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: '0.25rem', justifyContent: 'center' }}>
                          <button 
                            onClick={() => startEdit(p)}
                            style={{ background: 'transparent', border: '1px solid var(--color-border)', padding: '0.2rem 0.4rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                            title="Edit"
                          >
                            <Edit2 size={12} />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(p.id, p.title)}
                            style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.15)', color: '#ef4444', padding: '0.2rem 0.4rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                            title="Delete Product"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Right Side: Add New Product Form */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            <Plus size={18} style={{ color: 'var(--color-primary)' }} /> Catalog New Equipment
          </h3>

          <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>System Title</label>
              <input 
                required 
                type="text" 
                value={newProduct.title}
                onChange={e => setNewProduct({...newProduct, title: e.target.value})}
                placeholder="e.g. Tactical LiDAR Hub"
                style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Category</label>
                <select 
                  value={newProduct.category}
                  onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                >
                  <option value="Communication">Communication</option>
                  <option value="Edge AI">Edge AI</option>
                  <option value="IoT">IoT</option>
                  <option value="Robotics">Robotics</option>
                  <option value="Security">Security</option>
                  <option value="Automotive">Automotive</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Model Number</label>
                <input 
                  required 
                  type="text" 
                  value={newProduct.model}
                  onChange={e => setNewProduct({...newProduct, model: e.target.value})}
                  placeholder="YC-LIDAR-X2"
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Price (USD)</label>
                <input 
                  required 
                  type="number" 
                  value={newProduct.price}
                  onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                  placeholder="999.00"
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Stock Count</label>
                <input 
                  required 
                  type="number" 
                  value={newProduct.stock}
                  onChange={e => setNewProduct({...newProduct, stock: e.target.value})}
                  placeholder="25"
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Select Design Asset Image</label>
              <select 
                value={newProduct.image}
                onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
              >
                {availableImages.map(img => (
                  <option key={img.value} value={img.value}>{img.label} ({img.value})</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Short Specifications Description</label>
              <textarea 
                required 
                rows="2"
                value={newProduct.desc}
                onChange={e => setNewProduct({...newProduct, desc: e.target.value})}
                placeholder="Technical description of the module components..."
                style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Certs</label>
                <input 
                  type="text" 
                  value={newProduct.certs}
                  onChange={e => setNewProduct({...newProduct, certs: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Warranty Period</label>
                <input 
                  type="text" 
                  value={newProduct.warranty}
                  onChange={e => setNewProduct({...newProduct, warranty: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.6rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
              <ArrowUpRight size={14} /> Catalog System Module
            </button>
          </form>
        </div>

      </div>

    </AdminLayout>
  )
}
