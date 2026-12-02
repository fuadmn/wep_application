import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './views/dashoard.jsx'
import Expense from './views/expense.jsx'
import Header from './views/header.jsx'
import Sidebar from './views/sidebar.jsx'
import UserStatement from './views/user_statemrnt.jsx'
import Users from './views/uses.jsx'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expense" element={<Expense />} />
        <Route path="/users" element={<Users />} />
        <Route path="/statement" element={<UserStatement />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
