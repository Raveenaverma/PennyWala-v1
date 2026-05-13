import { motion } from 'framer-motion'
import CurrencyConverter from '../components/CurrencyConverter'

export default function CurrencyPage({ total }) {
  return (
    <div style={{ width: '100%' }}>
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '42px', fontWeight: 800, color: 'var(--text)', letterSpacing: '-1px', lineHeight: 1 }}>
          Convert
        </h1>
        <div style={{ width: '40px', height: '4px', background: '#f037a5', borderRadius: '999px', marginTop: '6px' }} />
      </motion.div>
      
      {/* WRAPPING THE CONVERTER IN A RESPONSIVE GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', width: '100%' }}>
        <CurrencyConverter total={total} />
      </div>
    </div>
  )
}