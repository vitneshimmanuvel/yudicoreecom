import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingBag, Package, Image,
  ShieldAlert, ChevronLeft, Users, BarChart3,
  MessageSquare, FolderOpen, Shield
} from 'lucide-react'

const menuItems = [
  { section: 'Overview', items: [
    { icon: LayoutDashboard, label: 'Store Dashboard', path: '/admin' },
    { icon: BarChart3, label: 'Analytics Reports', path: '/admin/analytics' },
  ]},
  { section: 'Sales & Inventory', items: [
    { icon: ShoppingBag, label: 'Order Fulfillment', path: '/admin/orders' },
    { icon: Package, label: 'Inventory Control', path: '/admin/inventory' },
  ]},
  { section: 'Customer & Operations', items: [
    { icon: Users, label: 'CRM & Leads Directory', path: '/admin/customers' },
    { icon: ShieldAlert, label: 'Warranties & Serials', path: '/admin/warranties' },
    { icon: MessageSquare, label: 'Support Tickets', path: '/admin/tickets' },
  ]},
  { section: 'Document & System', items: [
    { icon: FolderOpen, label: 'Document Repository', path: '/admin/documents' },
    { icon: Shield, label: 'User Roles & Access', path: '/admin/access' },
  ]},
  { section: 'Promotions', items: [
    { icon: Image, label: 'Banners & Popups', path: '/admin/banners' },
  ]}
]

export default function AdminSidebar() {
  const location = useLocation()

  return (
    <aside className="admin-sidebar" style={{ minHeight: '100vh' }}>
      <div style={{ padding: '0 1rem 1.5rem', borderBottom: '1px solid var(--color-dark-border)', marginBottom: '1rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary-light)', fontSize: '0.85rem', fontWeight: '500' }}>
          <ChevronLeft size={16} /> Back to Storefront
        </Link>
      </div>
      <nav className="admin-sidebar-nav">
        {menuItems.map((section, i) => (
          <div key={i} className="admin-sidebar-section">
            <div className="admin-sidebar-section-title">{section.section}</div>
            {section.items.map((item, j) => (
              <Link
                key={j}
                to={item.path}
                className={location.pathname === item.path ? 'active' : ''}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
