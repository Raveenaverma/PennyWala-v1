import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiRefreshLine, RiLoader4Line } from 'react-icons/ri'

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
]

const FALLBACK = { USD: 0.01199, EUR: 0.01104, GBP: 0.00942, AED: 0.04402, SGD: 0.01603, JPY: 1.784, CAD: 0.01658, AUD: 0.01876 }

export default function CurrencyConverter({ total }) {
  const [target, setTarget] = useState('USD')
  const [rate, setRate] = useState(null)
  const [loading, setLoading] = useState(false)
  const [usingFallback, setUsingFallback] = useState(false)
  const [updated, setUpdated] = useState(null)
  const [customAmount, setCustomAmount] = useState('')

  const fetchRate = async () => {
    setLoading(true)
    setUsingFallback(false)
    try {
      const controller = new AbortController()
      setTimeout(() => controller.abort(), 5000)
      const res = await fetch(`https://api.frankfurter.app/latest?from=INR&to=${target}`, { signal: controller.signal })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setRate(data.rates[target])
      setUpdated(new Date().toLocaleTimeString('en-IN'))
    } catch {
      setUsingFallback(true)
      setRate(FALLBACK[target])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchRate() }, [target])

  const selected = CURRENCIES.find(c => c.code === target)
  const displayAmount = customAmount && !isNaN(customAmount) ? parseFloat(customAmount) : total
  const converted = rate ? displayAmount * rate : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card card-fuchsia" style={{ textAlign: 'center', background: '#f037a5' }}>
        <div style={{ fontSize: '11px', letterSpacing: '2px', fontFamily: 'Barlow Condensed, sans-serif', marginBottom: '8px', opacity: 0.8 }}>
          {displayAmount.toLocaleString('en-IN')} INR IN {target}
        </div>
        {loading ? (
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} style={{ display: 'inline-block', marginBottom: '8px' }}>
            <RiLoader4Line size={36} />
          </motion.div>
        ) : (
          <motion.div key={`${converted}-${target}`} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ fontSize: '56px', fontWeight: 800, fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '-2px', lineHeight: 1, marginBottom: '8px' }}>
            {selected?.symbol} {converted.toFixed(2)}
          </motion.div>
        )}
        <div style={{ fontSize: '11px', opacity: 0.7 }}>
          {rate && `1 INR = ${rate.toFixed(5)} ${target}`} | {updated && !usingFallback ? updated : usingFallback ? 'Approximate rate' : ''}
        </div>
      </div>

      <div className="card">
        <div className="section-label">Custom Amount</div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input className="input" type="number" placeholder={`Default: ${total.toLocaleString('en-IN')}`} value={customAmount} onChange={e => setCustomAmount(e.target.value)} style={{ flex: 1, fontSize: '16px', fontWeight: 600 }} />
          {customAmount && <button onClick={() => setCustomAmount('')} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '18px' }}>x</button>}
        </div>
      </div>

      <div className="card">
        <div className="section-label">Select Currency</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {CURRENCIES.map(cur => (
            <motion.button key={cur.code} whileTap={{ scale: 0.95 }} onClick={() => setTarget(cur.code)} style={{ padding: '12px 14px', borderRadius: '12px', cursor: 'pointer', textAlign: 'left', border: `1px solid ${target === cur.code ? '#f037a5' : 'var(--border)'}`, background: target === cur.code ? 'rgba(240,55,165,0.1)' : 'var(--card2)', transition: 'all 0.2s' }}>
              <div style={{ fontSize: '15px', fontWeight: 700, color: target === cur.code ? '#f037a5' : 'var(--text)', fontFamily: 'Barlow Condensed, sans-serif' }}>{cur.code}</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{cur.name}</div>
            </motion.button>
          ))}
        </div>
      </div>

      <motion.button whileTap={{ scale: 0.97 }} onClick={fetchRate} className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <RiRefreshLine size={18}/> Refresh Live Rate
      </motion.button>
    </div>
  )
}