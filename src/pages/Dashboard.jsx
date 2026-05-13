import { motion } from 'framer-motion'
import ExpenseForm from '../components/ExpenseForm'
import SummaryPanel from '../components/SummaryPanel'

export default function Dashboard({ expenses, budget, total, saveBudget, addExpense, setPage, userName, recurring, addRecurring, deleteRecurring }) {
  return (
    <div style={{ width: '100%' }}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'Barlow Condensed', fontSize: '48px', fontWeight: 900, lineHeight: 1, letterSpacing: '-1px' }}>
          HEY, {userName ? userName.toUpperCase() : 'USER'}!
        </h1>
        <div style={{ width: '40px', height: '4px', background: '#f037a5', borderRadius: '999px', marginTop: '8px' }} />
        <p style={{ color: 'var(--muted)', fontSize: '14px', fontWeight: 600, marginTop: '12px' }}>
          Here's what your spending looks like today.
        </p>
      </motion.div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', width: '100%', alignItems: 'flex-start' }}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} style={{ flex: '1 1 100%', minWidth: 0 }}>
          <ExpenseForm onAdd={addExpense} addRecurring={addRecurring} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }} style={{ flex: '1 1 100%', minWidth: 0 }}>
          <SummaryPanel expenses={expenses} budget={budget} total={total} saveBudget={saveBudget} recurring={recurring} deleteRecurring={deleteRecurring} />
        </motion.div>
      </div>

      {expenses.length > 0 && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} whileTap={{ scale: 0.97 }} onClick={() => setPage('expenses')} style={{ marginTop: '24px', width: '100%', background: 'transparent', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px', color: 'var(--text)', fontSize: '14px', cursor: 'pointer', fontWeight: 700 }}>
          View all {expenses.length} expenses →
        </motion.button>
      )}
    </div>
  )
}