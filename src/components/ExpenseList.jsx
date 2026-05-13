import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiDeleteBinLine, RiSearchLine, RiFilterLine } from 'react-icons/ri'
import { CATEGORIES } from './ExpenseForm'

export default function ExpenseList({ expenses, onDelete, currency }) {
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const getSymbol = (code) => {
    const symbols = { 
      USD: '$', EUR: '€', GBP: '£', INR: '₹', 
      AED: 'د.إ', SGD: 'S$', JPY: '¥', CAD: 'C$', AUD: 'A$' 
    };
    return symbols[code] || '';
  };

  const cats = ['All', ...new Set(expenses.map(e => e.category))]
  
  const filtered = expenses.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = catFilter === 'All' || e.category === catFilter
    const expDate = new Date(e.date)
    const matchFrom = dateFrom ? expDate >= new Date(dateFrom) : true
    const matchTo = dateTo ? expDate <= new Date(dateTo + 'T23:59:59') : true
    return matchSearch && matchCat && matchFrom && matchTo
  })

  const filteredTotal = filtered.reduce((s, e) => s + e.amount, 0)

  if (expenses.length === 0) return (
    <div className="card" style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--muted)' }}>
      <div style={{ fontSize: '12px', fontWeight: 800, fontFamily: 'Barlow Condensed', letterSpacing: '2px', marginBottom: '8px' }}>NO EXPENSES RECORDED</div>
      <div style={{ fontSize: '14px', fontWeight: 500 }}>Add your first spend from the dashboard!</div>
    </div>
  )

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', gap: '12px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <RiSearchLine size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input className="input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search transactions..." style={{ paddingLeft: '48px', height: '56px' }} />
        </div>
        <motion.button whileTap={{ scale: 0.92 }} onClick={() => setShowFilters(!showFilters)} style={{ width: '56px', height: '56px', background: showFilters ? 'var(--fuchsia)' : 'var(--card2)', border: '1px solid var(--border)', borderRadius: '16px', cursor: 'pointer', color: showFilters ? 'white' : 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <RiFilterLine size={20} />
        </motion.button>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginBottom: '24px' }}>
                <div>
                  <div className="section-label" style={{ marginBottom: '8px' }}>FROM DATE</div>
                  <input type="date" className="input" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
                </div>
                <div>
                  <div className="section-label" style={{ marginBottom: '8px' }}>TO DATE</div>
                  <input type="date" className="input" value={dateTo} onChange={e => setDateTo(e.target.value)} />
                </div>
              </div>
              <div className="section-label" style={{ marginBottom: '12px' }}>CATEGORY</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {cats.map(cat => (
                  <motion.button key={cat} whileTap={{ scale: 0.95 }} onClick={() => setCatFilter(cat)} style={{ border: '1px solid var(--border)', padding: '8px 16px', borderRadius: '999px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', background: catFilter === cat ? 'var(--fuchsia)' : 'var(--card2)', color: catFilter === cat ? 'white' : 'var(--muted)', transition: 'all 0.2s' }}>
                    {cat}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '0 8px' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--muted)' }}>
          {filtered.length} TRANSACTION{filtered.length !== 1 ? 'S' : ''} FOUND
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--muted)', letterSpacing: '1px' }}>TOTAL FOR VIEW</div>
          <div style={{ color: 'var(--fuchsia)', fontWeight: 900, fontFamily: 'Barlow Condensed', fontSize: '28px', lineHeight: 1 }}>
            {getSymbol(currency)}{filteredTotal.toLocaleString()}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <AnimatePresence>
          {filtered.map((exp) => {
            const cat = CATEGORIES.find(c => c.value === exp.category)
            return (
              <motion.div key={exp.id} layout initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="card" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', flexShrink: 0, background: `${cat?.color || 'var(--fuchsia)'}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: cat?.color || 'var(--fuchsia)' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)' }}>{exp.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 600 }}>{exp.category} • {exp.date}</div>
                </div>
                <div style={{ fontSize: '22px', fontWeight: 900, color: 'var(--text)', fontFamily: 'Barlow Condensed', marginRight: '10px' }}>
                  {getSymbol(currency)}{exp.amount.toLocaleString()}
                </div>
                <motion.button whileTap={{ scale: 0.85 }} onClick={() => onDelete(exp.id)} style={{ background: 'rgba(239,68,68,0.1)', border: 'none', borderRadius: '12px', width: '40px', height: '40px', cursor: 'pointer', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <RiDeleteBinLine size={18} />
                </motion.button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}