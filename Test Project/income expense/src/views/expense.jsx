import { useState } from 'react'

const STORAGE_KEY = 'income-expense-transactions'
const EMPTY_FORM = { amount: '', type: 'Income', description: '' }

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
      error: 'Saved transactions could not be loaded. Adding a transaction will replace the damaged saved data.',
    }
  }
}

function Expense() {
  const [initialData] = useState(readTransactions)
  const [transactions, setTransactions] = useState(initialData.transactions)
  const [storageError, setStorageError] = useState(initialData.error)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [formError, setFormError] = useState('')

  const saveTransactions = (nextTransactions) => {
    setTransactions(nextTransactions)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTransactions))
      setStorageError('')
    } catch {
      setStorageError('Could not save transactions in this browser. Check your browser storage settings.')
    }
  }

  const openNewTransaction = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setFormError('')
    setIsModalOpen(true)
  }

  const openEditTransaction = (transaction) => {
    setEditingId(transaction.id)
    setForm({
      amount: String(transaction.amount),
      type: transaction.type,
      description: transaction.description,
    })
    setFormError('')
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingId(null)
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const amount = Number(form.amount)

    if (!Number.isFinite(amount) || amount <= 0) {
      setFormError('Enter an amount greater than zero.')
      return
    }

    const transaction = {
      id: editingId ?? window.crypto.randomUUID(),
      amount,
      type: form.type,
      description: form.description.trim(),
    }

    const nextTransactions = editingId
      ? transactions.map((item) => (item.id === editingId ? transaction : item))
      : [transaction, ...transactions]

    saveTransactions(nextTransactions)
    closeModal()
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this transaction?')) return
    saveTransactions(transactions.filter((transaction) => transaction.id !== id))
  }

  const formatAmount = (amount) =>
    new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)

  return (
    <main className="expense-page">
      <style>{`
        .expense-page { padding: 32px; color: #202938; }
        .expense-card { max-width: 1050px; margin: 0 auto; padding: 28px; background: #fff; border: 1px solid #e6eaf0; border-radius: 12px; box-shadow: 0 6px 24px rgba(27, 39, 57, .06); }
        .expense-heading { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; }
        .expense-heading h1 { margin: 0 0 6px; font-size: 24px; }
        .expense-heading p { margin: 0; color: #6b7280; }
        .expense-button { border: 0; border-radius: 6px; padding: 10px 16px; font: inherit; font-weight: 600; cursor: pointer; }
        .expense-button-primary { background: #2563eb; color: #fff; }
        .expense-button-secondary { background: #eef2f7; color: #374151; }
        .expense-button-danger { padding: 6px 10px; background: #fff1f2; color: #be123c; }
        .expense-alert { margin: 0 0 16px; padding: 12px 14px; border-radius: 6px; background: #fff7ed; color: #9a3412; }
        .expense-table-wrap { overflow-x: auto; }
        .expense-table { width: 100%; border-collapse: collapse; text-align: left; }
        .expense-table th, .expense-table td { padding: 13px 12px; border-bottom: 1px solid #e9edf2; }
        .expense-table th { color: #596579; font-size: 13px; font-weight: 600; }
        .expense-table td:last-child, .expense-table th:last-child { text-align: right; }
        .expense-type { display: inline-block; padding: 4px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; }
        .expense-type-income { background: #dcfce7; color: #166534; }
        .expense-type-outgoing { background: #fee2e2; color: #991b1b; }
        .expense-empty { padding: 32px 12px !important; color: #6b7280; text-align: center; }
        .expense-modal-backdrop { position: fixed; z-index: 1000; inset: 0; display: grid; place-items: center; padding: 20px; background: rgba(15, 23, 42, .55); }
        .expense-modal { width: min(100%, 480px); padding: 24px; background: #fff; border-radius: 12px; box-shadow: 0 20px 60px rgba(0, 0, 0, .2); }
        .expense-modal h2 { margin: 0 0 20px; font-size: 20px; }
        .expense-field { display: grid; gap: 7px; margin-bottom: 16px; }
        .expense-field label { font-weight: 600; }
        .expense-field input, .expense-field select { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font: inherit; }
        .expense-form-error { margin: 0 0 14px; color: #b91c1c; }
        .expense-modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 22px; }
        @media (max-width: 600px) {
          .expense-page { padding: 16px; }
          .expense-card { padding: 18px; }
          .expense-heading { align-items: flex-start; flex-direction: column; }
        }
      `}</style>

      <section className="expense-card" aria-labelledby="expense-title">
        <div className="expense-heading">
          <div>
            <h1 id="expense-title">Transactions</h1>
            <p>Manage your income and expenses.</p>
          </div>
          <button className="expense-button expense-button-primary" onClick={openNewTransaction}>
            Add New Transaction
          </button>
        </div>

        {storageError && <p className="expense-alert" role="alert">{storageError}</p>}

        <div className="expense-table-wrap">
          <table className="expense-table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Amount</th>
                <th scope="col">Type</th>
                <th scope="col">Description</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td className="expense-empty" colSpan="5">No transactions yet. Add one to get started.</td>
                </tr>
              ) : (
                transactions.map((transaction, index) => (
                  <tr key={transaction.id}>
                    <td>{index + 1}</td>
                    <td>{formatAmount(Number(transaction.amount))}</td>
                    <td>
                      <span className={`expense-type ${transaction.type === 'Income' ? 'expense-type-income' : 'expense-type-outgoing'}`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td>{transaction.description}</td>
                    <td>
                      <button
                        className="expense-button expense-button-secondary"
                        onClick={() => openEditTransaction(transaction)}
                        aria-label={`Edit transaction ${index + 1}`}
                      >
                        Edit
                      </button>{' '}
                      <button
                        className="expense-button expense-button-danger"
                        onClick={() => handleDelete(transaction.id)}
                        aria-label={`Delete transaction ${index + 1}`}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {isModalOpen && (
        <div className="expense-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeModal()
        }}>
          <section className="expense-modal" role="dialog" aria-modal="true" aria-labelledby="expense-modal-title">
            <h2 id="expense-modal-title">{editingId ? 'Edit Transaction' : 'Add Transaction'}</h2>
            <form onSubmit={handleSubmit}>
              <label className="expense-field" htmlFor="transaction-amount">
                Amount
                <input
                  id="transaction-amount"
                  name="amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.amount}
                  onChange={(event) => setForm({ ...form, amount: event.target.value })}
                  required
                />
              </label>
              <label className="expense-field" htmlFor="transaction-type">
                Type
                <select
                  id="transaction-type"
                  name="type"
                  value={form.type}
                  onChange={(event) => setForm({ ...form, type: event.target.value })}
                >
                  <option value="Income">Income</option>
                  <option value="Expense">Expense</option>
                </select>
              </label>
              <label className="expense-field" htmlFor="transaction-description">
                Description
                <input
                  id="transaction-description"
                  name="description"
                  type="text"
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  required
                />
              </label>
              {formError && <p className="expense-form-error" role="alert">{formError}</p>}
              <div className="expense-modal-actions">
                <button type="button" className="expense-button expense-button-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="expense-button expense-button-primary">
                  Save Transaction
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

export default Expense
