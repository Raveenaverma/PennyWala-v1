import { useState } from 'react'
import { motion } from 'framer-motion'
import { CATEGORIES } from './ExpenseForm'

function DonutChart({ expenses }) {
  const [hovered, setHovered] = useState(null)
  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  if (total === 0) return (
    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)', fontSize: '13px' }}>
      Add an expense to see breakdown
    </div>
  )

  const cats = {}
  expenses.forEach(e => { cats[e.category] = (cats[e.category] || 0) + e.amount })

  // INCREASED RADIUS AND CIRCUMFERENCE
  const r = 90, circ = 2 * Math.PI * r
  let cum = 0
  const segments = Object.entries(cats).map(([cat, amt]) => {
    const pct = amt / total
    const dash = pct * circ
    const offset = -(cum * circ)
    cum += pct
    const color = CATEGORIES.find(c => c.value === cat)?.color || '#f037a5'
    return { cat, amt, pct, dash, offset, color }
  })

  return (
    <div style={{ display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        {/* INCREASED SVG DIMENSIONS */}
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r={r} fill="none" stroke="var(--card2)" strokeWidth="24" />
          {segments.map((seg, i) => (
            <circle key={i} cx="110" cy="110" r={r} fill="none"
              stroke={seg.color}
              strokeWidth={hovered === seg.cat ? 32 : 24}
              strokeDasharray={`${seg.dash} ${circ - seg.dash}`}
              transform="rotate(-90 110 110)"
              style={{ strokeDashoffset: seg.offset, transition: 'stroke-width 0.2s, opacity 0.2s', cursor: 'pointer', opacity: hovered && hovered !== seg.cat ? 0.3 : 1 }}
              onMouseEnter={() => setHovered(seg.cat)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
          <text x="110" y="102" textAnchor="middle" fill="var(--muted)" fontSize="12" fontFamily="DM Sans" fontWeight="600">
            {hovered || 'TOTAL'}
          </text>
          <text x="110" y="124" textAnchor="middle" fill="var(--text)" fontSize="20" fontWeight="800" fontFamily="Barlow Condensed">
            ₹{hovered ? cats[hovered]?.toLocaleString('en-IN') : total.toLocaleString('en-IN')}
          </text>
        </svg>
      </div>
      <div style={{ flex: 1, minWidth: '150px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {segments.map((seg, i) => (
          <motion.div key={i} whileHover={{ x: 4 }}
            onMouseEnter={() => setHovered(seg.cat)}
            onMouseLeave={() => setHovered(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', opacity: hovered && hovered !== seg.cat ? 0.3 : 1, transition: 'opacity 0.2s' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: seg.color, flexShrink: 0 }} />
            <span style={{ flex: 1, fontSize: '14px', color: 'var(--muted)', fontWeight: 500 }}>{seg.cat}</span>
            <span style={{ fontSize: '16px', fontWeight: 800, color: seg.color, fontFamily: 'Barlow Condensed, sans-serif' }}>
              ₹{seg.amt.toLocaleString('en-IN')}
            </span>
            <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 700 }}>{Math.round(seg.pct * 100)}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function SummaryPanel({ expenses, budget, total, saveBudget, recurring, deleteRecurring }) {
  const budgetNum = parseFloat(budget)
  const pct = budget ? Math.min((total / budgetNum) * 100, 100) : 0
  const isOver = budget && total > budgetNum
  const remaining = budget ? budgetNum - total : 0
  const celebrate = budget && !isOver && expenses.length > 0

  const avgPerTransaction = expenses.length > 0 ? total / expenses.length : 0
  const topCategory = expenses.length > 0
    ? Object.entries(expenses.reduce((acc, e) => { acc[e.category] = (acc[e.category] || 0) + e.amount; return acc }, {}))
        .sort((a, b) => b[1] - a[1])[0]?.[0]
    : 'N/A'

  const thisMonth = new Date().getMonth()
  const thisMonthTotal = expenses
    .filter(e => new Date(e.date).getMonth() === thisMonth)
    .reduce((s, e) => s + e.amount, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {celebrate && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'rgba(205,255,86,0.12)', border: '1px solid rgba(205,255,86,0.3)', borderRadius: '14px', padding: '10px 16px', textAlign: 'center', fontSize: '13px', fontWeight: 600, color: '#cdff56' }}>
          Within budget — great job!
        </motion.div>
      )}

      {isOver && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '14px', padding: '10px 16px', textAlign: 'center', fontSize: '13px', fontWeight: 600, color: '#ef4444' }}>
          Over budget by ₹{Math.abs(remaining).toLocaleString('en-IN')}
        </motion.div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="card card-fuchsia">
          <div style={{ fontSize: '10px', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '2px', marginBottom: '6px', opacity: 0.8 }}>TOTAL SPENT</div>
          <motion.div key={total} initial={{ scale: 0.9 }} animate={{ scale: 1 }}
            style={{ fontSize: '28px', fontWeight: 800, fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '-1px', lineHeight: 1 }}>
            ₹{total.toLocaleString('en-IN')}
          </motion.div>
          <div style={{ fontSize: '11px', opacity: 0.7, marginTop: '4px' }}>{expenses.length} expense{expenses.length !== 1 ? 's' : ''}</div>
        </div>
        <div className="card card-citric">
          <div style={{ fontSize: '10px', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '2px', marginBottom: '6px', opacity: 0.7 }}>BUDGET LEFT</div>
          <div style={{ fontSize: '28px', fontWeight: 800, fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '-1px', lineHeight: 1 }}>
            {budget ? `₹${Math.abs(remaining).toLocaleString('en-IN')}` : '—'}
          </div>
          <div style={{ fontSize: '11px', opacity: 0.6, marginTop: '4px' }}>{isOver ? 'over limit' : 'remaining'}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {[
          { label: 'AVG/TXN', value: `₹${Math.round(avgPerTransaction).toLocaleString('en-IN')}` },
          { label: 'THIS MONTH', value: `₹${thisMonthTotal.toLocaleString('en-IN')}` },
          { label: 'TOP CATEGORY', value: topCategory },
        ].map((stat, i) => (
          <div key={i} style={{ background: 'var(--card2)', border: '1px solid var(--border)', borderRadius: '14px', padding: '14px' }}>
            <div style={{ fontSize: '9px', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '1.5px', color: 'var(--muted)', marginBottom: '6px' }}>{stat.label}</div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)', fontFamily: 'Barlow Condensed, sans-serif' }}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="section-label">Budget</div>
        {budget ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>
              <span>₹{total.toLocaleString('en-IN')} spent</span>
              <span style={{ color: isOver ? '#ef4444' : '#cdff56', fontWeight: 600 }}>{Math.round(pct)}%</span>
            </div>
            <div className="progress-track">
              <motion.div className={`progress-fill ${isOver ? 'over' : ''}`}
                initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                transition={{ duration: 0.7, ease: 'easeOut' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '11px', color: 'var(--muted)' }}>
              <span>of ₹{budgetNum.toLocaleString('en-IN')}</span>
              <button onClick={() => saveBudget('')}
                style={{ background: 'none', border: 'none', color: '#f037a5', fontSize: '11px', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
                Change
              </button>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <input className="input" type="number" placeholder="Set monthly budget (₹)..." style={{ flex: 1 }} id="budget-input" />
            <button className="btn-citric"
              onClick={() => { const v = document.getElementById('budget-input').value; if (v) saveBudget(v) }}>
              Set
            </button>
          </div>
        )}
      </div>

      <div className="card">
        <div className="section-label" style={{ marginBottom: '24px' }}>Summary</div>
        <DonutChart expenses={expenses} />
      </div>

      {recurring && recurring.length > 0 && (
        <div className="card">
          <div className="section-label">Recurring</div>
          {recurring.map(r => (
            <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'var(--card2)', borderRadius: '12px', marginBottom: '8px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>{r.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{r.frequency} · ₹{r.amount.toLocaleString('en-IN')}</div>
              </div>
              <button onClick={() => deleteRecurring(r.id)}
                style={{ background: 'rgba(239,68,68,0.1)', border: 'none', borderRadius: '8px', padding: '4px 8px', color: '#ef4444', cursor: 'pointer', fontSize: '11px', fontFamily: 'DM Sans, sans-serif' }}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}