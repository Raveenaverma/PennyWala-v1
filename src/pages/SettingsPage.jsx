import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiDeleteBinLine, RiUserLine, RiWalletLine, RiLightbulbLine } from 'react-icons/ri'

const TIPS = [
  { tip: 'Follow the 50/30/20 rule — 50% needs, 30% wants, 20% savings.' },
  { tip: 'Track every expense, no matter how small. Small spends add up fast.' },
  { tip: 'Review your subscriptions every 3 months and cancel unused ones.' },
  { tip: 'Use the 24-hour rule before any non-essential purchase over ₹1000.' },
  { tip: 'Automate your savings so you pay yourself first every month.' },
]

export default function SettingsPage({ onClearAll, budget, saveBudget, onUpdateName }) {
  const [name, setName] = useState(() => localStorage.getItem('pw-name') || '')
  const [nameSaved, setNameSaved] = useState(false)
  const [newBudget, setNewBudget] = useState('')
  const [budgetSaved, setBudgetSaved] = useState(false)

  const handleSaveName = () => {
    localStorage.setItem('pw-name', name)
    if(onUpdateName) onUpdateName(name)
    setNameSaved(true)
    setTimeout(() => setNameSaved(false), 1500)
  }

  const handleSaveBudget = () => {
    if (!newBudget || isNaN(newBudget)) return
    saveBudget(newBudget)
    setNewBudget('')
    setBudgetSaved(true)
    setTimeout(() => setBudgetSaved(false), 1500)
  }

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '48px', fontWeight: 900, color: 'var(--text)', letterSpacing: '-1px', lineHeight: 1 }}>
          Settings
        </h1>
        <div style={{ width: '40px', height: '4px', background: '#cdff56', borderRadius: '999px', marginTop: '8px' }} />
      </motion.div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', width: '100%', alignItems: 'flex-start' }}>
        
        {/* LEFT COLUMN: FIXED TO 100% FOR MOBILE */}
        <div style={{ flex: '1 1 100%', display: 'flex', flexDirection: 'column', gap: '32px', minWidth: 0 }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '44px', height: '44px', background: 'rgba(240,55,165,0.12)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <RiUserLine size={20} color="#f037a5" />
              </div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', fontFamily: 'Barlow Condensed, sans-serif' }}>USER PROFILE</div>
                <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Change how you appear in the app</div>
              </div>
            </div>
            <div className="section-label" style={{ marginBottom: '12px' }}>Your Name</div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Enter name..." style={{ flex: 1 }} />
              <button className="btn-citric" style={{ minWidth: '80px' }} onClick={handleSaveName}>
                {nameSaved ? 'Saved!' : 'Save'}
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '44px', height: '44px', background: 'rgba(205,255,86,0.12)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <RiWalletLine size={20} color="#cdff56" />
              </div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', fontFamily: 'Barlow Condensed, sans-serif' }}>MONTHLY BUDGET</div>
                <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Update your spending limit</div>
              </div>
            </div>
            <div style={{ padding: '14px 18px', background: 'rgba(205,255,86,0.08)', borderRadius: '14px', marginBottom: '20px', fontSize: '14px', fontWeight: 700, color: '#cdff56' }}>
              Current Limit: ₹{parseFloat(budget || 0).toLocaleString('en-IN')}
            </div>
            <div className="section-label" style={{ marginBottom: '12px' }}>New Limit</div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input className="input" type="number" placeholder="₹..." value={newBudget} onChange={e => setNewBudget(e.target.value)} style={{ flex: 1 }} />
              <button className="btn-primary" style={{ width: 'auto', padding: '0 24px' }} onClick={handleSaveBudget}>
                {budgetSaved ? 'Updated!' : 'Update'}
              </button>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: FIXED TO 100% FOR MOBILE */}
        <div style={{ flex: '1 1 100%', display: 'flex', flexDirection: 'column', gap: '32px', minWidth: 0 }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <RiLightbulbLine size={24} color="#cdff56" />
              <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', fontFamily: 'Barlow Condensed, sans-serif' }}>SMART TIPS</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {TIPS.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: '14px', padding: '14px 18px', background: 'var(--card2)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: i % 2 === 0 ? '#f037a5' : '#cdff56', flexShrink: 0, marginTop: '6px' }} />
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 500, lineHeight: 1.5 }}>{t.tip}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card" style={{ border: '1px solid rgba(239,68,68,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <RiDeleteBinLine size={24} color="#ef4444" />
              <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', fontFamily: 'Barlow Condensed, sans-serif' }}>DATA MANAGEMENT</div>
            </div>
            <div style={{ padding: '16px', background: 'rgba(239,68,68,0.06)', borderRadius: '14px', fontSize: '13px', color: '#ef4444', marginBottom: '20px', fontWeight: 500 }}>
              This will permanently delete all your data. This cannot be undone.
            </div>
            <button onClick={() => onClearAll()} style={{ width: '100%', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '14px', padding: '16px', color: '#ef4444', fontSize: '15px', fontWeight: 800, cursor: 'pointer' }}>
              Clear All Data
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}