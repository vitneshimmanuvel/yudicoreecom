import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, TrendingDown, DollarSign, Calendar, ArrowUpRight, ArrowDownRight, Download } from 'lucide-react'
import AdminLayout from './AdminLayout'

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('monthly') // weekly, monthly, income-expense
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [ordersCount, setOrdersCount] = useState(0)

  useEffect(() => {
    try {
      const storedOrders = JSON.parse(localStorage.getItem('yudicore_orders') || '[]')
      const active = storedOrders.filter(o => o.status !== 'Cancelled')
      const totalRev = active.reduce((sum, o) => sum + o.pricing.total, 0)
      setTotalRevenue(totalRev)
      setOrdersCount(storedOrders.length)
    } catch (e) {}
  }, [])

  // Simulated data for Weekly Report
  const weeklyData = [
    { label: 'Mon', incoming: 4800, outgoing: 2900 },
    { label: 'Tue', incoming: 6200, outgoing: 3100 },
    { label: 'Wed', incoming: 3100, outgoing: 1800 },
    { label: 'Thu', incoming: 12500, outgoing: 5600 },
    { label: 'Fri', incoming: 8900, outgoing: 4400 },
    { label: 'Sat', incoming: 2100, outgoing: 1200 },
    { label: 'Sun', incoming: 3500, outgoing: 1900 }
  ]

  // Simulated data for Monthly Report
  const monthlyData = [
    { label: 'Jan', incoming: 22000, outgoing: 14000 },
    { label: 'Feb', incoming: 35000, outgoing: 18500 },
    { label: 'Mar', incoming: 41000, outgoing: 22000 },
    { label: 'Apr', incoming: 29000, outgoing: 16000 },
    { label: 'May', incoming: 58000, outgoing: 31000 },
    { label: 'Jun', incoming: 72000, outgoing: 38000 },
    { label: 'Jul', incoming: 61000, outgoing: 34000 },
    { label: 'Aug', incoming: 45000, outgoing: 25000 },
    { label: 'Sep', incoming: 52000, outgoing: 28000 },
    { label: 'Oct', incoming: 68000, outgoing: 36000 },
    { label: 'Nov', incoming: 84000, outgoing: 42000 },
    { label: 'Dec', incoming: 95000, outgoing: 49000 }
  ]

  // Summary Metrics calculations
  const totalIncomingSim = activeTab === 'weekly' 
    ? weeklyData.reduce((sum, d) => sum + d.incoming, 0)
    : monthlyData.reduce((sum, d) => sum + d.incoming, 0)

  const totalOutgoingSim = activeTab === 'weekly'
    ? weeklyData.reduce((sum, d) => sum + d.outgoing, 0)
    : monthlyData.reduce((sum, d) => sum + d.outgoing, 0)

  const totalNetProfitSim = totalIncomingSim - totalOutgoingSim
  const profitMarginPercent = totalIncomingSim > 0 
    ? ((totalNetProfitSim / totalIncomingSim) * 100).toFixed(1) 
    : 0

  const handleExport = () => {
    alert('Exporting simulated financial report spreadsheet to CSV format...')
  }

  return (
    <AdminLayout title="Analytics Reports" subtitle="Analyze weekly and monthly financial telemetry, incoming procurement revenue, and outgoing component logistics.">
      
      {/* Toggles and Export Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', background: 'var(--color-bg-alt)', padding: '0.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
          <button 
            onClick={() => setActiveTab('weekly')}
            style={{
              padding: '0.45rem 1.25rem',
              border: 'none',
              background: activeTab === 'weekly' ? '#ffffff' : 'transparent',
              color: activeTab === 'weekly' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: '600',
              borderRadius: 'var(--radius-xs)',
              cursor: 'pointer',
              fontSize: '0.85rem',
              boxShadow: activeTab === 'weekly' ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Weekly Review
          </button>
          <button 
            onClick={() => setActiveTab('monthly')}
            style={{
              padding: '0.45rem 1.25rem',
              border: 'none',
              background: activeTab === 'monthly' ? '#ffffff' : 'transparent',
              color: activeTab === 'monthly' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: '600',
              borderRadius: 'var(--radius-xs)',
              cursor: 'pointer',
              fontSize: '0.85rem',
              boxShadow: activeTab === 'monthly' ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Monthly Ledger
          </button>
          <button 
            onClick={() => setActiveTab('income-expense')}
            style={{
              padding: '0.45rem 1.25rem',
              border: 'none',
              background: activeTab === 'income-expense' ? '#ffffff' : 'transparent',
              color: activeTab === 'income-expense' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: '600',
              borderRadius: 'var(--radius-xs)',
              cursor: 'pointer',
              fontSize: '0.85rem',
              boxShadow: activeTab === 'income-expense' ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Incoming vs Outgoing
          </button>
        </div>

        <button 
          onClick={handleExport}
          className="btn btn-secondary btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
        >
          <Download size={14} /> Export CSV Report
        </button>
      </div>

      {/* KPI Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }} className="grid grid-3">
        {/* KPI 1: Incoming Cash Flow */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Incoming Cash Flow <ArrowUpRight size={14} style={{ color: '#10b981' }} />
            </span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '0.25rem 0 0 0', color: 'var(--color-text)' }}>
              ${totalIncomingSim.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
          </div>
          <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: 'rgba(16,185,129,0.06)', color: '#10b981' }}>
            <DollarSign size={20} />
          </div>
        </div>

        {/* KPI 2: Outgoing Expenses */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Outgoing Expenses <ArrowDownRight size={14} style={{ color: '#ef4444' }} />
            </span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '0.25rem 0 0 0', color: 'var(--color-text)' }}>
              ${totalOutgoingSim.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
          </div>
          <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: 'rgba(239,68,68,0.06)', color: '#ef4444' }}>
            <DollarSign size={20} />
          </div>
        </div>

        {/* KPI 3: Net Margin Yield */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Net Margin Yield <TrendingUp size={14} style={{ color: 'var(--color-primary)' }} />
            </span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '0.25rem 0 0 0', color: 'var(--color-primary)' }}>
              ${totalNetProfitSim.toLocaleString('en-US', { minimumFractionDigits: 2 })} ({profitMarginPercent}%)
            </h3>
          </div>
          <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: 'rgba(204,27,27,0.06)', color: 'var(--color-primary)' }}>
            <BarChart3 size={20} />
          </div>
        </div>
      </div>

      {/* Main Charts & Table Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2.5rem' }} className="admin-analytics-split">
        
        {/* Left Side: Dynamic Visual Charts */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} style={{ color: 'var(--color-primary)' }} />
            {activeTab === 'weekly' && 'Weekly Telemetry (Incoming vs Outgoing)'}
            {activeTab === 'monthly' && 'Monthly Fiscal Summary'}
            {activeTab === 'income-expense' && 'Cost Breakdown Analysis'}
          </h3>

          {activeTab === 'weekly' && (
            <div style={{ display: 'flex', height: '240px', alignItems: 'flex-end', gap: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
              {weeklyData.map(day => {
                const max = Math.max(...weeklyData.map(d => d.incoming))
                const incomingH = (day.incoming / max) * 100
                const outgoingH = (day.outgoing / max) * 100
                return (
                  <div key={day.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', width: '100%', height: '80%' }}>
                      <div style={{ flex: 1, height: `${incomingH}%`, background: '#10b981', borderRadius: '2px 2px 0 0' }} title={`Incoming: $${day.incoming}`} />
                      <div style={{ flex: 1, height: `${outgoingH}%`, background: '#ef4444', borderRadius: '2px 2px 0 0' }} title={`Outgoing: $${day.outgoing}`} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-text)', marginTop: '0.5rem' }}>{day.label}</span>
                  </div>
                )
              })}
            </div>
          )}

          {activeTab === 'monthly' && (
            <div style={{ display: 'flex', height: '240px', alignItems: 'flex-end', gap: '0.65rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
              {monthlyData.map(month => {
                const max = Math.max(...monthlyData.map(d => d.incoming))
                const incomingH = (month.incoming / max) * 100
                const outgoingH = (month.outgoing / max) * 100
                return (
                  <div key={month.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', width: '100%', height: '80%' }}>
                      <div style={{ flex: 1, height: `${incomingH}%`, background: 'var(--color-primary)', borderRadius: '1px 1px 0 0' }} title={`Incoming: $${month.incoming}`} />
                      <div style={{ flex: 1, height: `${outgoingH}%`, background: '#94a3b8', borderRadius: '1px 1px 0 0' }} title={`Outgoing: $${month.outgoing}`} />
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--color-text)', marginTop: '0.5rem' }}>{month.label}</span>
                  </div>
                )
              })}
            </div>
          )}

          {activeTab === 'income-expense' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '1rem 0' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  <span>Incoming: Procurement Revenue (100%)</span>
                  <span>${totalIncomingSim.toLocaleString()}</span>
                </div>
                <div style={{ height: '20px', background: '#10b981', borderRadius: 'var(--radius-sm)' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  <span>Outgoing: Manufacturing & Component Sourcing (45%)</span>
                  <span>${(totalIncomingSim * 0.45).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div style={{ height: '20px', background: '#ef4444', borderRadius: 'var(--radius-sm)', width: '45%' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  <span>Outgoing: Express Priority Logistics & Shipping (10%)</span>
                  <span>${(totalIncomingSim * 0.10).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div style={{ height: '20px', background: '#f59e0b', borderRadius: 'var(--radius-sm)', width: '10%' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  <span>Outgoing: Research & Development Lab Overheads (15%)</span>
                  <span>${(totalIncomingSim * 0.15).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div style={{ height: '20px', background: '#3b82f6', borderRadius: 'var(--radius-sm)', width: '15%' }} />
              </div>
            </div>
          )}

          {/* Legend */}
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem', justifyContent: 'center', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '10px', height: '10px', background: activeTab === 'weekly' ? '#10b981' : 'var(--color-primary)', borderRadius: '2px' }} />
              Incoming Sells Revenue
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '10px', height: '10px', background: activeTab === 'weekly' ? '#ef4444' : '#94a3b8', borderRadius: '2px' }} />
              Outgoing Expenditure Costs
            </div>
          </div>
        </div>

        {/* Right Side: Ledger breakdown table */}
        <div style={{ background: '#ffffff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem' }}>Detailed Ledger</h3>
          
          <div style={{ overflowY: 'auto', maxHeight: '280px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', fontWeight: '600' }}>
                  <th style={{ padding: '0.5rem' }}>Timeline</th>
                  <th style={{ padding: '0.5rem', textAlign: 'right' }}>Incoming</th>
                  <th style={{ padding: '0.5rem', textAlign: 'right' }}>Outgoing</th>
                  <th style={{ padding: '0.5rem', textAlign: 'right' }}>Profit</th>
                </tr>
              </thead>
              <tbody>
                {(activeTab === 'weekly' ? weeklyData : monthlyData).map(row => (
                  <tr key={row.label} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <td style={{ padding: '0.6rem 0.5rem', fontWeight: '600' }}>{row.label}</td>
                    <td style={{ padding: '0.6rem 0.5rem', textAlign: 'right', color: '#10b981' }}>${row.incoming.toLocaleString()}</td>
                    <td style={{ padding: '0.6rem 0.5rem', textAlign: 'right', color: '#ef4444' }}>${row.outgoing.toLocaleString()}</td>
                    <td style={{ padding: '0.6rem 0.5rem', textAlign: 'right', fontWeight: '700' }}>${(row.incoming - row.outgoing).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </AdminLayout>
  )
}
