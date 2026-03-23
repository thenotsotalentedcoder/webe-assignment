import { useState } from 'react'
import { Link } from 'react-router-dom'

function Counter() {
  const [count, setCount] = useState(0)
  const [history, setHistory] = useState([])

  const updateCount = (newCount) => {
    setHistory([...history, count])
    setCount(newCount)
  }

  const reset = () => {
    setHistory([...history, count])
    setCount(0)
  }

  return (
    <div className="min-h-screen bg-emerald-50 px-6 py-10">
      <div className="max-w-md mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-emerald-900 mb-8">Counter with History</h1>

        <div className="bg-white border-2 border-emerald-200 rounded-2xl py-10 text-center mb-6 shadow-sm">
          <span className="text-8xl font-black text-emerald-500">{count}</span>
        </div>

        <div className="flex gap-3 justify-center mb-10">
          <button
            onClick={() => updateCount(count - 1)}
            className="px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition"
          >
            Decrement
          </button>
          <button
            onClick={reset}
            className="px-6 py-2.5 bg-slate-100 text-slate-600 font-semibold rounded-lg border border-slate-300 hover:bg-slate-200 transition"
          >
            Reset
          </button>
          <button
            onClick={() => updateCount(count + 1)}
            className="px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition"
          >
            Increment
          </button>
        </div>

        {history.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-emerald-800 uppercase tracking-wide mb-3">History</h2>
            <ul className="flex flex-col gap-2">
              {history.map((val, i) => (
                <li key={i} className="bg-emerald-100 border border-emerald-200 rounded-lg px-4 py-2 text-sm text-emerald-800">
                  Step {i + 1}: {val}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default Counter
