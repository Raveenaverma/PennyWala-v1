import { motion } from 'framer-motion'
import ExpenseList from '../components/ExpenseList'

export default function ExpensesPage({ expenses, onDelete, currency }) {
  return (
    <div style={{ width: '100%' }}>
      {/* Title Section - Updated to match new theme spacing and weight */}
      <motion.div 
        initial={{ opacity: 0, y: -8 }} 
        animate={{ opacity: 1, y: 0 }} 
        style={{ marginBottom: '32px' }}
      >
        <h1 style={{ 
          fontFamily: 'Barlow Condensed, sans-serif', 
          fontSize: '48px', 
          fontWeight: 900, 
          color: 'var(--text)', 
          letterSpacing: '-1px', 
          lineHeight: 1 
        }}>
          Expenses
        </h1>
        <div style={{ 
          width: '40px', 
          height: '4px', 
          background: '#cdff56', 
          borderRadius: '999px', 
          marginTop: '8px' 
        }} />
      </motion.div>

      {/* Your original ExpenseList component */}
      <div className="animate-in">
        <ExpenseList 
          expenses={expenses} 
          onDelete={onDelete} 
          currency={currency} 
        />
      </div>
    </div>
  )
}