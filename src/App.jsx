import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/SideBar'
import BottomNav from './components/BottomNav'
import Dashboard from './pages/Dashboard'
import ExpensesPage from './pages/ExpensesPage'
import CurrencyPage from './pages/CurrencyPage'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)
  const [expenses, setExpenses] = useState(() => JSON.parse(localStorage.getItem('pw-expenses') || '[]'))
  const [budget, setBudget] = useState(() => localStorage.getItem('pw-budget') || '0')
  const [userName, setUserName] = useState(() => localStorage.getItem('pw-name') || 'USER')

  useEffect(() => {
    localStorage.setItem('pw-expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (newEx) => {
    const expenseWithId = { ...newEx, id: Date.now() };
    setExpenses(prev => [expenseWithId, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(ex => ex.id !== id));
  };

  const saveBudget = (val) => {
    setBudget(val);
    localStorage.setItem('pw-budget', val);
  };

  const clearAll = () => {
    setExpenses([]);
    setBudget('0');
    localStorage.clear();
    setPage('dashboard');
    setUserName('USER');
  };

  const renderPage = () => {
    const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
    switch (page) {
      case 'dashboard':
        return <Dashboard expenses={expenses} budget={budget} total={totalSpent} saveBudget={saveBudget} addExpense={addExpense} setPage={setPage} userName={userName} />
      case 'expenses':
        return <ExpensesPage expenses={expenses} onDelete={deleteExpense} />
      case 'currency':
        return <CurrencyPage total={totalSpent} />
      case 'settings':
        return <SettingsPage onClearAll={clearAll} budget={budget} saveBudget={saveBudget} onUpdateName={(newName) => setUserName(newName)} />
      default: return null
    }
  }

  return (
    <div className="app-layout" style={{ display: 'flex', background: 'var(--bg)' }}>
      <Sidebar userName={userName} page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`main-content ${collapsed ? 'collapsed' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} style={{ width: '100%' }}>
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav page={page} setPage={setPage} />
    </div>
  )
}