import { useState } from 'react'
import { Link } from 'react-router-dom'

function Todo() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    const text = input.trim()
    if (!text) return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInput('')
  }

  const toggleDone = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') addTodo()
  }

  return (
    <div className="min-h-screen bg-indigo-50 px-6 py-10">
      <div className="max-w-lg mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-indigo-900 mb-8">Todo App</h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            className="flex-1 px-4 py-2.5 border-2 border-indigo-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 bg-white"
          />
          <button
            onClick={addTodo}
            className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm"
          >
            Add
          </button>
        </div>

        {todos.length === 0 && (
          <p className="text-center text-indigo-300 text-sm py-8">No tasks yet. Add one above!</p>
        )}

        <ul className="flex flex-col gap-2">
          {todos.map(todo => (
            <li key={todo.id} className="flex items-center gap-3 bg-white border border-indigo-100 rounded-xl px-4 py-3">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleDone(todo.id)}
                className="w-4 h-4 accent-indigo-600 cursor-pointer flex-shrink-0"
              />
              <span className={`flex-1 text-sm ${todo.done ? 'line-through text-indigo-300' : 'text-slate-800'}`}>
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-xs px-3 py-1 bg-red-50 text-red-500 rounded-md hover:bg-red-100 font-semibold transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Todo
