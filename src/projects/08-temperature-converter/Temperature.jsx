import { useState } from 'react'
import { Link } from 'react-router-dom'

function Temperature() {
  const [celsius, setCelsius] = useState('')
  const [fahrenheit, setFahrenheit] = useState('')
  const [history, setHistory] = useState([])

  const handleCelsius = (e) => {
    const val = e.target.value
    setCelsius(val)
    if (val === '' || isNaN(val)) { setFahrenheit(''); return }
    setFahrenheit(Math.round((parseFloat(val) * 9 / 5 + 32) * 100) / 100)
  }

  const handleFahrenheit = (e) => {
    const val = e.target.value
    setFahrenheit(val)
    if (val === '' || isNaN(val)) { setCelsius(''); return }
    setCelsius(Math.round(((parseFloat(val) - 32) * 5 / 9) * 100) / 100)
  }

  const recordCelsius = () => {
    if (celsius === '' || isNaN(celsius) || fahrenheit === '') return
    setHistory(prev => [`${celsius}°C = ${fahrenheit}°F`, ...prev])
  }

  const recordFahrenheit = () => {
    if (fahrenheit === '' || isNaN(fahrenheit) || celsius === '') return
    setHistory(prev => [`${fahrenheit}°F = ${celsius}°C`, ...prev])
  }

  return (
    <div className="min-h-screen bg-sky-50 px-6 py-10">
      <div className="max-w-lg mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-sky-900 mb-8">Temperature Converter</h1>

        <div className="bg-white border border-sky-200 rounded-2xl p-8 shadow-sm mb-8">
          <div className="flex items-end gap-4 mb-6">
            <div className="flex-1 min-w-0">
              <label className="block text-xs font-bold text-sky-700 uppercase tracking-wide mb-2">Celsius (°C)</label>
              <input
                type="number"
                value={celsius}
                onChange={handleCelsius}
                onBlur={recordCelsius}
                placeholder="Enter °C"
                className="w-full px-4 py-3 border-2 border-sky-200 rounded-xl text-center text-xl font-bold text-sky-900 focus:outline-none focus:border-sky-500 bg-sky-50"
              />
            </div>
            <span className="text-2xl text-sky-400 pb-3 flex-shrink-0">⇄</span>
            <div className="flex-1 min-w-0">
              <label className="block text-xs font-bold text-sky-700 uppercase tracking-wide mb-2">Fahrenheit (°F)</label>
              <input
                type="number"
                value={fahrenheit}
                onChange={handleFahrenheit}
                onBlur={recordFahrenheit}
                placeholder="Enter °F"
                className="w-full px-4 py-3 border-2 border-sky-200 rounded-xl text-center text-xl font-bold text-sky-900 focus:outline-none focus:border-sky-500 bg-sky-50"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {['Water freezes: 0°C / 32°F', 'Body temp: 37°C / 98.6°F', 'Water boils: 100°C / 212°F'].map(ref => (
              <span key={ref} className="text-xs bg-sky-50 border border-sky-200 text-sky-600 font-medium px-3 py-1 rounded-full">
                {ref}
              </span>
            ))}
          </div>
        </div>

        {history.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-sky-800 uppercase tracking-wide mb-3">Conversion History</h2>
            <ul className="flex flex-col gap-2 max-h-64 overflow-y-auto">
              {history.map((entry, i) => (
                <li key={i} className="bg-sky-100 border border-sky-200 rounded-lg px-4 py-2.5 text-sm text-sky-800 font-medium">
                  {entry}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default Temperature
