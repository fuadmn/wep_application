import { useState } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'income-expense-transactions'

function readTransactions() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return { transactions: [], error: '' }

    const transactions = JSON.parse(saved)
    if (
      !Array.isArray(transactions) ||
      transactions.some(
        (transaction) =>
          typeof transaction.id !== 'string' ||
          !Number.isFinite(Number(transaction.amount)) ||
          !['Income', 'Expense'].includes(transaction.type) ||
          typeof transaction.description !== 'string',
      )
    ) {
      throw new Error('Invalid saved transaction data')
    }

    return { transactions, error: '' }
  } catch {
    return {
      transactions: [],
      error: 'Transaction data could not be read from this browser.',
    }
  }
}

function Dashboard() {
  const [data] = useState(readTransactions)
  const { transactions, error } = data
  const income = transactions
    .filter((transaction) => transaction.type === 'Income')
    .reduce((total, transaction) => total + Number(transaction.amount), 0)
  const expenses = transactions
    .filter((transaction) => transaction.type === 'Expense')
    .reduce((total, transaction) => total + Number(transaction.amount), 0)
  const balance = income - expenses
  const formatAmount = (amount) =>
    new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)

  return (
    <main className="dashboard-page">
      <style>{`
        .dashboard-page { min-height: 100vh; box-sizing: border-box; padding: 34px; background: #f5f7fb; color: #172033; }
        .dashboard-content { max-width: 1180px; margin: 0 auto; }
        .dashboard-heading { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 28px; }
        .dashboard-eyebrow { margin: 0 0 8px; color: #64748b; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
        .dashboard-heading h1 { margin: 0; font-size: clamp(26px, 4vw, 34px); letter-spacing: -.03em; }
        .dashboard-subtitle { margin: 8px 0 0; color: #64748b; }
        .dashboard-link { display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; padding: 11px 16px; background: #3157d5; color: #fff; font-weight: 600; text-decoration: none; transition: background .15s ease; }
        .dashboard-link:hover { background: #2445b5; color: #fff; }
        .dashboard-alert { margin: 0 0 20px; padding: 12px 15px; border: 1px solid #fed7aa; border-radius: 8px; background: #fff7ed; color: #9a3412; }
        .dashboard-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin-bottom: 22px; }
        .dashboard-stat { min-width: 0; padding: 22px; border: 1px solid #e8ecf3; border-radius: 12px; background: #fff; box-shadow: 0 5px 18px rgba(28, 42, 70, .04); }
        .dashboard-stat-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .dashboard-stat-label { color: #68758a; font-size: 14px; font-weight: 500; }
        .dashboard-stat-icon { display: grid; width: 36px; height: 36px; place-items: center; border-radius: 10px; font-size: 13px; font-weight: 700; }
        .dashboard-icon-balance { background: #e8edff; color: #3157d5; }
        .dashboard-icon-income { background: #e4f8ef; color: #13834b; }
        .dashboard-icon-expense { background: #fff0e8; color: #c45b25; }
        .dashboard-icon-count { background: #f0eafe; color: #7441c8; }
        .dashboard-stat-value { overflow: hidden; margin: 18px 0 0; font-size: clamp(21px, 2.4vw, 29px); font-weight: 700; letter-spacing: -.03em; text-overflow: ellipsis; white-space: nowrap; }
        .dashboard-stat-note { margin: 7px 0 0; color: #8791a2; font-size: 13px; }
        .dashboard-lower { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(240px, .8fr); gap: 18px; }
        .dashboard-panel { min-width: 0; border: 1px solid #e8ecf3; border-radius: 12px; background: #fff; box-shadow: 0 5px 18px rgba(28, 42, 70, .04); }
        .dashboard-panel-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 21px 22px; border-bottom: 1px solid #edf0f5; }
        .dashboard-panel-heading h2 { margin: 0; font-size: 17px; }
        .dashboard-panel-heading a { color: #3157d5; font-size: 13px; font-weight: 600; text-decoration: none; }
        .dashboard-list { margin: 0; padding: 0; list-style: none; }
        .dashboard-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 22px; border-bottom: 1px solid #f0f2f6; }
        .dashboard-row:last-child { border-bottom: 0; }
        .dashboard-row-main { display: flex; min-width: 0; align-items: center; gap: 13px; }
        .dashboard-row-icon { display: grid; width: 38px; height: 38px; flex: 0 0 auto; place-items: center; border-radius: 50%; font-weight: 700; }
        .dashboard-row-icon-income { background: #e4f8ef; color: #13834b; }
        .dashboard-row-icon-expense { background: #fff0e8; color: #c45b25; }
        .dashboard-row-description { overflow: hidden; font-size: 14px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
        .dashboard-row-type { margin-top: 4px; color: #8791a2; font-size: 12px; }
        .dashboard-row-amount { flex: 0 0 auto; font-size: 14px; font-weight: 700; }
        .dashboard-amount-income { color: #13834b; }
        .dashboard-amount-expense { color: #c45b25; }
        .dashboard-empty { padding: 34px 22px; color: #64748b; text-align: center; }
        .dashboard-empty p { margin: 0 0 16px; }
        .dashboard-quick { padding: 23px; }
        .dashboard-quick h2 { margin: 0 0 9px; font-size: 17px; }
        .dashboard-quick p { margin: 0 0 19px; color: #64748b; font-size: 14px; line-height: 1.6; }
        .dashboard-quick .dashboard-link { width: 100%; box-sizing: border-box; }
        @media (max-width: 1000px) { .dashboard-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 700px) {
          .dashboard-page { padding: 22px 16px; }
          .dashboard-heading { align-items: flex-start; flex-direction: column; }
          .dashboard-lower { grid-template-columns: 1fr; }
        }
        @media (max-width: 420px) { .dashboard-stats { grid-template-columns: 1fr; } }
      `}</style>

      <div className="dashboard-content">
        <header className="dashboard-heading">
          <div>
            <p className="dashboard-eyebrow">Overview</p>
            <h1>Financial dashboard</h1>
            <p className="dashboard-subtitle">A clear view of your income and expenses.</p>
          </div>
          <Link className="dashboard-link" to="/expense">+ Add transaction</Link>
        </header>

        {error && <p className="dashboard-alert" role="alert">{error}</p>}

        <section className="dashboard-stats" aria-label="Financial summary">
          <article className="dashboard-stat">
            <div className="dashboard-stat-top">
              <span className="dashboard-stat-label">Total balance</span>
              <span className="dashboard-stat-icon dashboard-icon-balance" aria-hidden="true">BAL</span>
            </div>
            <p className="dashboard-stat-value">{formatAmount(balance)}</p>
            <p className="dashboard-stat-note">Income minus expenses</p>
          </article>
          <article className="dashboard-stat">
            <div className="dashboard-stat-top">
              <span className="dashboard-stat-label">Total income</span>
              <span className="dashboard-stat-icon dashboard-icon-income" aria-hidden="true">IN</span>
            </div>
            <p className="dashboard-stat-value">{formatAmount(income)}</p>
            <p className="dashboard-stat-note">Across all transactions</p>
          </article>
          <article className="dashboard-stat">
            <div className="dashboard-stat-top">
              <span className="dashboard-stat-label">Total expenses</span>
              <span className="dashboard-stat-icon dashboard-icon-expense" aria-hidden="true">OUT</span>
            </div>
            <p className="dashboard-stat-value">{formatAmount(expenses)}</p>
            <p className="dashboard-stat-note">Across all transactions</p>
          </article>
          <article className="dashboard-stat">
            <div className="dashboard-stat-top">
              <span className="dashboard-stat-label">Transactions</span>
              <span className="dashboard-stat-icon dashboard-icon-count" aria-hidden="true">#</span>
            </div>
            <p className="dashboard-stat-value">{transactions.length}</p>
            <p className="dashboard-stat-note">Records saved in this browser</p>
          </article>
        </section>

        <section className="dashboard-lower">
          <article className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <h2>Recent transactions</h2>
              <Link to="/expense">View all</Link>
            </div>
            {transactions.length === 0 ? (
              <div className="dashboard-empty">
                <p>No transactions yet. Add your first one to see your summary here.</p>
                <Link className="dashboard-link" to="/expense">Add a transaction</Link>
              </div>
            ) : (
              <ul className="dashboard-list">
                {transactions.slice(0, 6).map((transaction) => {
                  const isIncome = transaction.type === 'Income'
                  return (
                    <li className="dashboard-row" key={transaction.id}>
                      <div className="dashboard-row-main">
                        <span
                          className={`dashboard-row-icon ${isIncome ? 'dashboard-row-icon-income' : 'dashboard-row-icon-expense'}`}
                          aria-hidden="true"
                        >
                          {isIncome ? '+' : '-'}
                        </span>
                        <div>
                          <div className="dashboard-row-description">{transaction.description}</div>
                          <div className="dashboard-row-type">{transaction.type}</div>
                        </div>
                      </div>
                      <span className={`dashboard-row-amount ${isIncome ? 'dashboard-amount-income' : 'dashboard-amount-expense'}`}>
                        {isIncome ? '+' : '-'}{formatAmount(Number(transaction.amount))}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </article>

          <aside className="dashboard-panel dashboard-quick">
            <h2>Quick action</h2>
            <p>Keep your balance up to date by recording income or an expense.</p>
            <Link className="dashboard-link" to="/expense">Manage transactions</Link>
          </aside>
        </section>
      </div>
    </main>
  )
}

export default Dashboard
