import { motion } from 'framer-motion'
import { RiDashboardLine, RiListCheck2, RiExchangeDollarLine, RiSettings3Line } from 'react-icons/ri'

export default function BottomNav({ page, setPage }) {
  const tabs = [
    { id: 'dashboard', icon: RiDashboardLine, label: 'Home' },
    { id: 'expenses', icon: RiListCheck2, label: 'Expenses' },
    { id: 'currency', icon: RiExchangeDollarLine, label: 'Convert' },
    { id: 'settings', icon: RiSettings3Line, label: 'Settings' },
  ]

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => {
        const Icon = tab.icon
        const isActive = page === tab.id
        return (
          <motion.button 
            key={tab.id} 
            whileTap={{ scale: 0.85 }}
            onClick={() => setPage(tab.id)}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '3px', 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: isActive ? '#f037a5' : 'var(--muted)', 
              fontSize: '10px', 
              fontWeight: 600, 
              transition: 'color 0.2s', 
              fontFamily: 'DM Sans, sans-serif' 
            }}
          >
            <Icon size={24} />
            {tab.label}
          </motion.button>
        )
      })}
    </nav>
  )
}