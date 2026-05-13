import { motion, AnimatePresence } from 'framer-motion'
import { RiDashboardLine, RiListCheck2, RiExchangeDollarLine, RiSettings3Line, RiMenuFoldLine, RiMenuUnfoldLine, RiCoinLine } from 'react-icons/ri'

const tabs = [
  { id: 'dashboard', icon: RiDashboardLine, label: 'Dashboard' },
  { id: 'expenses', icon: RiListCheck2, label: 'Expenses' },
  { id: 'currency', icon: RiExchangeDollarLine, label: 'Convert' },
  { id: 'settings', icon: RiSettings3Line, label: 'Settings' },
]

export default function Sidebar({ page, setPage, collapsed, setCollapsed, userName }) {
  return (
    <motion.aside
      className="desktop-sidebar"
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      style={{
        height: '100vh', background: 'var(--card)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', padding: '24px 15px', position: 'fixed',
        top: 0, left: 0, zIndex: 100, overflow: 'hidden'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', marginBottom: '40px', padding: collapsed ? '0' : '0 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          {collapsed ? (
            <button onClick={() => setCollapsed(false)} style={{ width: '42px', height: '42px', background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <RiMenuUnfoldLine size={32} />
            </button>
          ) : (
            <div style={{ width: '42px', height: '42px', background: 'linear-gradient(135deg, #f037a5, #CCFF00)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <RiCoinLine size={24} color="#080808" />
            </div>
          )}

          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
                <div style={{ fontFamily: 'Barlow Condensed', fontSize: '24px', fontWeight: 900, color: 'var(--text)' }}>
                  {userName || 'PennyWala'}
                </div>
                <div style={{ fontSize: '9px', color: 'var(--muted)', letterSpacing: '1px', fontWeight: 700 }}>
                  MODERN SPENDING
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {!collapsed && (
          <button onClick={() => setCollapsed(true)} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}>
            <RiMenuFoldLine size={22} />
          </button>
        )}
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setPage(tab.id)} style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: collapsed ? 'center' : 'flex-start', padding: '12px', borderRadius: '14px', border: 'none', background: page === tab.id ? 'rgba(240,55,165,0.1)' : 'transparent', color: page === tab.id ? '#f037a5' : 'var(--muted)', cursor: 'pointer', width: '100%' }}>
            <tab.icon size={22} />
            {!collapsed && <span style={{ fontWeight: 600 }}>{tab.label}</span>}
          </button>
        ))}
      </nav>
    </motion.aside>
  )
}