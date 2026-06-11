import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Package, Truck, Printer, FileText, X, ShieldAlert, Award, MessageSquare, AlertCircle, Send, CheckCircle2 } from 'lucide-react'
import { initialProducts } from './Store'

export default function Account() {
  const [activeTab, setActiveTab] = useState('orders') // orders, support
  const [orders, setOrders] = useState([])
  const [activeOrder, setActiveOrder] = useState(null) // for Invoice Modal
  const [warranties, setWarranties] = useState([])
  const [tickets, setTickets] = useState([])
  
  // New Ticket Form
  const [ticketForm, setTicketForm] = useState({
    productId: '',
    subject: '',
    priority: 'Medium'
  })
  
  const [message, setMessage] = useState(null)

  const loadData = () => {
    // Load orders
    try {
      const storedOrders = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      storedOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      setOrders(storedOrders)
    } catch (e) {
      setOrders([])
    }

    // Load registered warranties
    try {
      const storedWarranties = JSON.parse(localStorage.getItem('yudicore_warranties') || '[]')
      setWarranties(storedWarranties)
    } catch (e) {
      setWarranties([])
    }

    // Load support tickets
    try {
      const stored = JSON.parse(localStorage.getItem('yudicore_support_tickets') || '[]')
      setTickets(stored)
    } catch (e) {
      setTickets([])
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handlePrintInvoice = () => {
    window.print()
  }

  const handleCreateTicket = (e) => {
    e.preventDefault()
    
    // Determine product name
    const prod = initialProducts.find(p => p.id === ticketForm.productId)
    const productName = prod ? prod.title : 'General Hardware Module'

    // Determine customer email from last order or use default
    const clientEmail = orders.length > 0 ? orders[0].customer.email : 'procurement@client.com'

    const newTicket = {
      id: 'TCK-' + Math.floor(10000 + Math.random() * 90000),
      customerEmail: clientEmail,
      productName,
      subject: ticketForm.subject,
      priority: ticketForm.priority,
      status: 'Open',
      assignedTo: 'Unassigned',
      resolution: '',
      dateCreated: new Date().toISOString()
    }

    const updated = [newTicket, ...tickets]
    localStorage.setItem('yudicore_support_tickets', JSON.stringify(updated))
    setTickets(updated)
    
    // Log in activity logs
    try {
      const logs = JSON.parse(localStorage.getItem('yudicore_activity_logs') || '[]')
      logs.unshift({
        timestamp: new Date().toISOString(),
        user: 'Customer Portal',
        role: 'Client Account',
        event: `Filed new support ticket ${newTicket.id} for ${productName}`
      })
      localStorage.setItem('yudicore_activity_logs', JSON.stringify(logs))
    } catch (err) {}

    setMessage(`Support ticket ${newTicket.id} successfully created. Technical staff will review shortly.`)
    setTicketForm({
      productId: '',
      subject: '',
      priority: 'Medium'
    })
    
    window.dispatchEvent(new Event('storage'))
    setTimeout(() => setMessage(null), 4000)
  }

  // Get color for order status
  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Processing':
        return { background: 'rgba(59, 130, 246, 0.08)', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.15)' }
      case 'Shipped':
        return { background: 'rgba(245, 158, 11, 0.08)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.15)' }
      case 'Delivered':
        return { background: 'rgba(16, 185, 129, 0.08)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.15)' }
      case 'Cancelled':
        return { background: 'rgba(239, 68, 68, 0.08)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.15)' }
      default:
        return { background: 'var(--color-bg-alt)', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }
    }
  }

  return (
    <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      
      {/* Printable Area Hack styling */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-invoice-modal, #printable-invoice-modal * {
            visibility: visible;
          }
          #printable-invoice-modal {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>Customer Account Portal</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Track hardware shipments, file support tickets, print invoices, and register warranties.</p>
      </div>

      {message && (
        <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)', color: '#10b981', borderRadius: 'var(--radius-sm)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          <CheckCircle2 size={18} />
          <span>{message}</span>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--color-border)', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('orders')}
          style={{
            padding: '0.75rem 1.5rem',
            border: 'none',
            background: 'transparent',
            borderBottom: activeTab === 'orders' ? '3px solid var(--color-primary)' : '3px solid transparent',
            color: activeTab === 'orders' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '0.95rem',
            transition: 'all 0.2s'
          }}
        >
          Purchase Orders
        </button>
        <button 
          onClick={() => setActiveTab('support')}
          style={{
            padding: '0.75rem 1.5rem',
            border: 'none',
            background: 'transparent',
            borderBottom: activeTab === 'support' ? '3px solid var(--color-primary)' : '3px solid transparent',
            color: activeTab === 'support' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '0.95rem',
            transition: 'all 0.2s'
          }}
        >
          Technical Support Tickets
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr', gap: '3rem' }} className="account-grid">
        
        {/* Left Side: Dynamic Tab Contents */}
        <div>
          
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Package size={20} style={{ color: 'var(--color-primary)' }} /> Order History & Status
              </h2>

              {orders.length === 0 ? (
                <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '4rem 2rem', textAlign: 'center' }}>
                  <Package size={48} strokeWidth={1} style={{ color: 'var(--color-border)', marginBottom: '1rem' }} />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>No orders found</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                    You have not placed any hardware orders yet.
                  </p>
                  <Link to="/" className="btn btn-primary btn-sm">
                    Shop Products
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {orders.map(order => (
                    <div key={order.id} style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                      
                      {/* Order header row */}
                      <div style={{ padding: '1.25rem 1.5rem', background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                          <div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', display: 'block', fontWeight: '500' }}>Date Placed</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text)' }}>
                              {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                          <div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', display: 'block', fontWeight: '500' }}>Order ID</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text)', fontFamily: 'monospace' }}>
                              {order.id}
                            </span>
                          </div>
                          <div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', display: 'block', fontWeight: '500' }}>Total Cost</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                              ${order.pricing.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span className="badge" style={{ ...getStatusBadgeStyle(order.status), fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                            {order.status}
                          </span>
                          
                          <button 
                            onClick={() => setActiveOrder(order)}
                            className="btn btn-secondary btn-sm"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.35rem 0.65rem' }}
                          >
                            <FileText size={14} /> View Invoice
                          </button>
                        </div>
                      </div>

                      {/* Order Body Details */}
                      <div style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '2rem' }} className="order-item-grid">
                          {/* Products */}
                          <div>
                            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '700', marginBottom: '0.75rem' }}>Equipment Specifications</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                              {order.items.map(item => (
                                <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                  <img src={item.image} alt={item.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                                  <div>
                                    <h5 style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text)', margin: 0 }}>{item.title}</h5>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '0.1rem 0 0 0' }}>Qty: {item.qty} × ${item.price.toLocaleString('en-US')}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Shipping Info */}
                          <div style={{ borderLeft: '1px solid var(--color-border)', paddingLeft: '1.5rem' }} className="shipping-border-left">
                            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '700', marginBottom: '0.75rem' }}>Logistics Tracker</h4>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.825rem' }}>
                              <div>
                                <span style={{ color: 'var(--color-text-secondary)' }}>Carrier:</span>
                                <span style={{ fontWeight: '600', marginLeft: '0.25rem' }}>{order.carrier}</span>
                              </div>
                              <div>
                                <span style={{ color: 'var(--color-text-secondary)' }}>Tracking Code:</span>
                                <span style={{ fontWeight: '600', marginLeft: '0.25rem', fontFamily: 'monospace' }}>{order.trackingNumber}</span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.5rem', background: 'var(--color-bg-alt)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                                <Truck size={16} style={{ color: 'var(--color-primary)' }} />
                                <span>
                                  {order.status === 'Processing' && 'Preparing shipment for dispatch.'}
                                  {order.status === 'Shipped' && 'In transit with priority courier.'}
                                  {order.status === 'Delivered' && 'Delivered successfully at loading dock.'}
                                  {order.status === 'Cancelled' && 'This shipment order has been cancelled.'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* TAB 2: SUPPORT TICKETS */}
          {activeTab === 'support' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1.6fr', gap: '2rem' }} className="customer-tickets-grid">
                
                {/* Form to Create Ticket */}
                <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MessageSquare size={18} style={{ color: 'var(--color-primary)' }} /> File Support Ticket
                  </h3>
                  
                  <form onSubmit={handleCreateTicket} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Select Hardware System</label>
                      <select 
                        required
                        value={ticketForm.productId}
                        onChange={e => setTicketForm({...ticketForm, productId: e.target.value})}
                        style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                      >
                        <option value="">-- Select Product --</option>
                        {initialProducts.map(p => (
                          <option key={p.id} value={p.id}>{p.title}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Priority Level</label>
                      <select 
                        value={ticketForm.priority}
                        onChange={e => setTicketForm({...ticketForm, priority: e.target.value})}
                        style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                      >
                        <option value="Low">Low (Non-critical request)</option>
                        <option value="Medium">Medium (General support)</option>
                        <option value="High">High (Development blocking)</option>
                        <option value="Critical">Critical (Production system failure)</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>Problem Description / Diagnostics logs</label>
                      <textarea 
                        required
                        rows="4"
                        value={ticketForm.subject}
                        onChange={e => setTicketForm({...ticketForm, subject: e.target.value})}
                        placeholder="Provide details about the issue or sync failure..."
                        style={{ width: '100%', padding: '0.5rem 0.65rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', resize: 'vertical' }}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ padding: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', fontSize: '0.9rem' }}>
                      <Send size={14} /> Submit Support Request
                    </button>
                  </form>
                </div>

                {/* Active Support Tickets */}
                <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem' }}>Your Technical Inquiries ({tickets.length})</h3>
                  
                  {tickets.length === 0 ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', padding: '1rem 0' }}>No active support requests registered in this session.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '380px', overflowY: 'auto' }}>
                      {tickets.map(ticket => (
                        <div key={ticket.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '1rem', background: 'var(--color-bg-alt)', fontSize: '0.8rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', marginBottom: '0.25rem' }}>
                            <span style={{ fontFamily: 'monospace' }}>{ticket.id}</span>
                            <span className="badge" style={{
                              fontSize: '0.65rem',
                              padding: '0.1rem 0.35rem',
                              background: ticket.status === 'Open' ? 'rgba(239,68,68,0.06)' : ticket.status === 'In Progress' ? 'rgba(245,158,11,0.06)' : 'rgba(16,185,129,0.06)',
                              color: ticket.status === 'Open' ? '#ef4444' : ticket.status === 'In Progress' ? '#f59e0b' : '#10b981',
                              border: '1px solid currentColor',
                              borderRadius: 'var(--radius-sm)'
                            }}>{ticket.status}</span>
                          </div>
                          
                          <div style={{ fontWeight: '600', color: 'var(--color-text)', marginTop: '0.25rem' }}>{ticket.productName}</div>
                          <p style={{ color: 'var(--color-text-secondary)', margin: '0.25rem 0 0.5rem 0', fontStyle: 'italic', lineHeight: '1.3' }}>"{ticket.subject}"</p>
                          
                          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)', fontSize: '0.725rem', borderTop: '1px dashed var(--color-border)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
                            <span>Priority: <strong>{ticket.priority}</strong></span>
                            <span>Assigned: {ticket.assignedTo}</span>
                          </div>
                          
                          {ticket.resolution && (
                            <div style={{ marginTop: '0.5rem', background: 'rgba(16,185,129,0.04)', border: '1px solid rgba(16,185,129,0.15)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: 'var(--color-text)' }}>
                              <strong>Technician Resolution:</strong> {ticket.resolution}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Right Side: Account Actions Sidebar */}
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Warranties Quick view */}
            <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={18} style={{ color: 'var(--color-primary)' }} /> Warranty Log
              </h3>
              
              {warranties.length === 0 ? (
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', marginBottom: '1rem' }}>
                    No hardware warranties registered under this browser profile.
                  </p>
                  <Link to="/warranty" className="btn btn-primary btn-sm" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                    Register Serial No.
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: '0 0 0.5rem 0' }}>
                    You have <strong>{warranties.length}</strong> active device certificates:
                  </p>
                  {warranties.slice(0, 3).map(w => (
                    <div key={w.serialNumber} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem', fontSize: '0.75rem' }}>
                      <div style={{ fontWeight: '600', color: 'var(--color-text)' }}>{w.productName}</div>
                      <div style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>SN: {w.serialNumber}</div>
                    </div>
                  ))}
                  <Link to="/warranty" style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-primary)', textDecoration: 'none', marginTop: '0.5rem', display: 'block' }}>
                    Manage Warranties & Claims →
                  </Link>
                </div>
              )}
            </div>

            {/* Quick Contact Help */}
            <div style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem' }}>Support Assistance</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', margin: 0 }}>
                Need enterprise procurement documents, bulk ordering discounts, or custom aerospace integrations?
              </p>
              <p style={{ fontSize: '0.8rem', fontWeight: '600', marginTop: '0.75rem', color: 'var(--color-text)' }}>
                Email: support@yudicore.com<br />
                Hotline: +91 90036 19777
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Modal Overlay */}
      {activeOrder && (
        <div className="modal-overlay no-print" style={{ zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setActiveOrder(null)}>
          <div 
            id="printable-invoice-modal"
            className="modal" 
            style={{ 
              maxWidth: '800px', 
              width: '95%', 
              background: '#ffffff', 
              borderRadius: 'var(--radius-lg)', 
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', 
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.75rem', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg-alt)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Procurement Invoice</h3>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <button 
                  onClick={handlePrintInvoice}
                  className="btn btn-primary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <Printer size={14} /> Print Invoice
                </button>
                <button 
                  onClick={() => setActiveOrder(null)}
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Invoice Printable Sheet */}
            <div style={{ padding: '3rem', overflowY: 'auto', flex: 1 }} id="invoice-sheet">
              {/* Invoice Top Branding */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid var(--color-primary)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <img src="/logo.png" alt="YudiCore" style={{ height: '48px', width: 'auto', marginBottom: '0.75rem' }} />
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: '1.4' }}>
                    <strong>YudiCore Technologies Private Limited</strong><br />
                    Industrial IoT & High-Reliability Autopilot Systems<br />
                    Chennai, Tamil Nadu, India
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--color-text)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 0.5rem 0' }}>INVOICE</h2>
                  <p style={{ fontSize: '0.85rem', margin: '0 0 0.25rem 0' }}>
                    <strong>Invoice ID:</strong> <span style={{ fontFamily: 'monospace' }}>INV-{activeOrder.id.split('-')[1]}</span>
                  </p>
                  <p style={{ fontSize: '0.85rem', margin: 0 }}>
                    <strong>Date:</strong> {new Date(activeOrder.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>

              {/* Bill To & Details */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '2.5rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '700', marginBottom: '0.5rem' }}>Bill / Ship To</h4>
                  <p style={{ fontSize: '0.925rem', fontWeight: '700', color: 'var(--color-text)', margin: '0 0 0.25rem 0' }}>{activeOrder.customer.name}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: '1.4', whiteSpace: 'pre-wrap' }}>
                    {activeOrder.customer.address}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.5rem 0 0 0' }}>
                    <strong>Phone:</strong> {activeOrder.customer.phone}<br />
                    <strong>Email:</strong> {activeOrder.customer.email}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '700', marginBottom: '0.5rem' }}>Payment Status</h4>
                  <div style={{ display: 'inline-block', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '0.35rem 1rem', borderRadius: 'var(--radius-sm)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    PAID IN FULL
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                    <strong>Payment Method:</strong> Credit Card (Simulated)<br />
                    <strong>Transaction Reference:</strong> TXN-{Math.floor(10000000 + Math.random() * 90000000)}
                  </p>
                </div>
              </div>

              {/* Items Breakdown Table */}
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem', marginBottom: '2.5rem' }}>
                <thead>
                  <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '2px solid var(--color-border)', borderTop: '1px solid var(--color-border)' }}>
                    <th style={{ padding: '0.75rem 1rem', fontWeight: '600', width: '50%' }}>Description of Equipment</th>
                    <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'center', width: '15%' }}>Unit Price</th>
                    <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'center', width: '15%' }}>Quantity</th>
                    <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'right', width: '20%' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {activeOrder.items.map(item => (
                    <tr key={item.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <strong style={{ color: 'var(--color-text)' }}>{item.title}</strong>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '0.15rem 0 0 0' }}>Defence/Industrial System Pack</p>
                      </td>
                      <td style={{ padding: '0.75rem 1rem', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                        ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                      <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontWeight: '500' }}>
                        {item.qty}
                      </td>
                      <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontWeight: '600', color: 'var(--color-text)' }}>
                        ${(item.price * item.qty).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Summary Calculations */}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ width: '300px', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>Subtotal</span>
                    <span style={{ fontWeight: '500' }}>${activeOrder.pricing.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>GST / Tax (18%)</span>
                    <span style={{ fontWeight: '500' }}>${activeOrder.pricing.tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>Shipping & Handling</span>
                    <span style={{ fontWeight: '500' }}>${activeOrder.pricing.shipping.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between', fontWeight: '700', fontSize: '1.05rem', borderTop: '2px solid var(--color-border)', paddingTop: '0.75rem', marginTop: '0.25rem', color: 'var(--color-primary)' }}>
                    <span>Total Amount</span>
                    <span>${activeOrder.pricing.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              {/* Legal Terms Footer */}
              <div style={{ marginTop: '4rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', textAlign: 'center', fontSize: '0.75rem', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                This is a computer-generated transaction receipt representing a mock purchase validation invoice.<br />
                YudiCore Technologies Private Limited. All Rights Reserved. LDS Antenna Systems Division.
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}
