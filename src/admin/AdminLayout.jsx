import AdminSidebar from './AdminSidebar'

export default function AdminLayout({ children, title, subtitle }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-bg)' }}>
      {/* Fixed sidebar container spacer to prevent overlapping main content */}
      <div style={{ width: '260px', flexShrink: 0 }}>
        <AdminSidebar />
      </div>

      {/* Main content container taking all remaining width */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--color-bg)', minWidth: 0 }}>
        <header className="admin-header" style={{ background: '#ffffff', borderBottom: '1px solid var(--color-border)', padding: '1.5rem 2.5rem', margin: 0 }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-text)' }}>{title}</h2>
            {subtitle && <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>{subtitle}</p>}
          </div>
        </header>
        <main className="admin-content" style={{ padding: '2.5rem', flex: 1 }}>
          {children}
        </main>
      </div>
    </div>
  )
}
