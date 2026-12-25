
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [expenses, setExpenses] = useState([])
  useEffect(() => {
  fetch(`${import.meta.env.VITE_API_URL}/api/expenses`)
    .then(response => response.json())
    .then(data => setExpenses(data))
    .catch(error => console.error('Error:', error))
}, [])
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')

  async function addExpense(e) {
  e.preventDefault()

  if (name === '' || amount === '') {
    alert('Please enter all details')
    return
  }

  const newExpense = {
    name: name,
    amount: Number(amount)
  }

  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/expenses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newExpense)
  })

  const savedExpense = await response.json()

  setExpenses([...expenses, savedExpense])
  setName('')
  setAmount('')
}
async function deleteExpense(id) {

  await fetch(`${import.meta.env.VITE_API_URL}/api/expenses/${id}`, {
    method: 'DELETE'
  })

  setExpenses(expenses.filter(expense => expense.id !== id))
}

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount, 0
  )

  return (
    <div className="container">

      <h1>My Expense Tracker</h1>
      <h2>Total Expenses: ₹{total}</h2>

      <form onSubmit={addExpense}>

        <input
          type="text"
          placeholder="Expense name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">Add Expense</button>

      </form>

      <h2>Expense List</h2>

      {expenses.map((expense) => (
        <div className="expense" key={expense.id}>

          <span>{expense.name} - ₹{expense.amount}</span>

          <button onClick={() => deleteExpense(expense.id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  )
}

export default App
