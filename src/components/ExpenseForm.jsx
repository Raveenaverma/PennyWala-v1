import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiCheckLine, RiRepeatLine } from 'react-icons/ri'

export const CATEGORIES = [
  { value: 'Food', color: '#f037a5' },
  { value: 'Travel', color: '#cdff56' },
  { value: 'Non-Utilities', color: '#a78bfa' },
  { value: 'Utilities', color: '#fb923c' },
  { value: 'Shopping', color: '#34d399' },
  { value: 'Other', color: '#94a3b8' },
]

export default function ExpenseForm({ onAdd, addRecurring }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [isRecurring, setIsRecurring] = useState(false)
  const [frequency, setFrequency] = useState('monthly')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const handleAdd = () => {
    if (!name.trim()) return setError('Please enter a name')
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) return setError('Please enter a valid amount')
    setError('')

    const expenseData = { 
      name: name.trim(), 
      amount: parseFloat(amount), 
      category, 
      isRecurring,
      date: new Date().toLocaleDateString()
    }

    if (isRecurring && addRecurring) {
      addRecurring({ ...expenseData, frequency, nextDate: new Date().toISOString() })
    }

    onAdd(expenseData)
    setDone(true)
    
    setTimeout(() => { 
      setDone(false); 
      setName(''); 
      setAmount(''); 
      setCategory('Food'); 
      setIsRecurring(false) 
    }, 1200)
  }

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="section-label" style={{ marginBottom: '-5px' }}>Add Expense</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '8px', fontWeight: 700 }}>ITEM NAME</label>
          <input 
            className="input" 
            placeholder="What did you spend on?" 
            value={name}
            onChange={e => { setName(e.target.value); setError('') }} 
          />
        </div>

        <div>
          <label style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '8px', fontWeight: 700 }}>AMOUNT (₹)</label>
          <input 
            className="input" 
            type="number"
            style={{ fontSize: '24px', fontWeight: 800, color: 'var(--fuchsia)' }}
            placeholder="0" 
            value={amount}
            onChange={e => { setAmount(e.target.value); setError('') }} 
          />
        </div>
      </div>

      <div>
        <div className="section-label" style={{ marginBottom: '12px' }}>Category</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {CATEGORIES.map(cat => (
            <motion.button 
              key={cat.value} 
              whileTap={{ scale: 0.92 }}
              onClick={() => setCategory(cat.value)}
              style={{
                padding: '8px 16px', borderRadius: '14px', fontSize: '13px', fontWeight: 600,
                border: `2px solid ${category === cat.value ? cat.color : 'var(--border)'}`,
                background: category === cat.value ? cat.color + '22' : 'transparent',
                color: category === cat.value ? cat.color : 'var(--muted)',
                cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              {cat.value}
            </motion.button>
          ))}
        </div>
      </div>

      <div style={{ 
        display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', 
        background: 'var(--card2)', borderRadius: '18px', border: '1px solid var(--border)' 
      }}>
        <RiRepeatLine size={18} style={{ color: isRecurring ? 'var(--fuchsia)' : 'var(--muted)' }} />
        <span style={{ flex: 1, fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>Recurring Payment</span>
        <motion.button 
          onClick={() => setIsRecurring(!isRecurring)}
          style={{
            width: '44px', height: '24px', borderRadius: '999px', border: 'none', cursor: 'pointer',
            background: isRecurring ? 'var(--fuchsia)' : 'var(--border)',
            position: 'relative', transition: 'background 0.3s'
          }}
        >
          <motion.div 
            animate={{ x: isRecurring ? 22 : 2 }}
            style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'white', position: 'absolute', top: '2px' }} 
          />
        </motion.button>
      </div>

      {isRecurring && (
        <select className="input" style={{ fontWeight: 600 }} value={frequency} onChange={e => setFrequency(e.target.value)}>
          <option value="daily">Every Day</option>
          <option value="weekly">Every Week</option>
          <option value="monthly">Every Month</option>
          <option value="yearly">Every Year</option>
        </select>
      )}

      {error && <div style={{ color: '#ef4444', fontSize: '13px', fontWeight: 600, textAlign: 'center' }}>{error}</div>}

      <motion.button 
        whileTap={{ scale: 0.97 }} 
        className="btn-primary"
        onClick={handleAdd}
        style={{ 
          background: done ? '#22c55e' : 'var(--fuchsia)',
          height: '60px', fontSize: '16px'
        }}
      >
        {done
          ? <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><RiCheckLine size={22} /> Added Successfully!</span>
          : 'Add Expense'}
      </motion.button>
    </div>
  )
}