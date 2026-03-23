import { useState } from 'react'
import { Link } from 'react-router-dom'

const questions = [
  {
    id: 1,
    question: 'What does HTML stand for?',
    options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'],
    answer: 'Hyper Text Markup Language',
  },
  {
    id: 2,
    question: 'Which hook is used to manage state in React?',
    options: ['useEffect', 'useState', 'useRef', 'useContext'],
    answer: 'useState',
  },
  {
    id: 3,
    question: 'What does CSS stand for?',
    options: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style Syntax', 'Colorful Style Sheets'],
    answer: 'Cascading Style Sheets',
  },
  {
    id: 4,
    question: 'Which method converts a JavaScript object to a JSON string?',
    options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.toString()'],
    answer: 'JSON.stringify()',
  },
  {
    id: 5,
    question: 'What is the correct file extension for React components?',
    options: ['.react', '.js only', '.jsx or .js', '.html'],
    answer: '.jsx or .js',
  },
]

function Quiz() {
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState([])

  const q = questions[currentQ]

  const handleSelect = (option) => {
    if (selected !== null) return
    const correct = option === q.answer
    setSelected(option)
    if (correct) setScore(score + 1)
    setAnswers([...answers, { question: q.question, selected: option, correct, answer: q.answer }])
  }

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const handlePrev = () => {
    if (currentQ > 0) {
      const prevIndex = currentQ - 1
      const trimmed = answers.slice(0, prevIndex)
      setCurrentQ(prevIndex)
      setSelected(answers[prevIndex]?.selected ?? null)
      setAnswers(trimmed)
      setScore(trimmed.filter(a => a.correct).length)
    }
  }

  const restart = () => {
    setCurrentQ(0)
    setScore(0)
    setSelected(null)
    setFinished(false)
    setAnswers([])
  }

  if (finished) {
    return (
      <div className="min-h-screen bg-violet-50 px-6 py-10">
        <div className="max-w-lg mx-auto text-center">
          <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
          <h1 className="text-3xl font-extrabold text-violet-900 mb-4">Quiz Complete!</h1>
          <div className="text-7xl font-black text-violet-600 mb-3">{score}/{questions.length}</div>
          <p className="text-violet-700 font-semibold mb-8">
            {score === questions.length ? 'Perfect score!' : score >= 3 ? 'Good job!' : 'Keep practicing!'}
          </p>
          <div className="flex flex-col gap-3 mb-8 text-left">
            {answers.map((a, i) => (
              <div key={i} className={`bg-white rounded-xl px-4 py-3 border-l-4 text-sm ${a.correct ? 'border-green-500' : 'border-red-400'}`}>
                <p className="font-bold text-slate-800 mb-1">Q{i + 1}: {a.question}</p>
                <p className="text-slate-600">Your answer: <strong>{a.selected}</strong></p>
                {!a.correct && <p className="text-green-700">Correct: <strong>{a.answer}</strong></p>}
              </div>
            ))}
          </div>
          <button onClick={restart} className="px-8 py-3 bg-violet-600 text-white font-bold rounded-lg hover:bg-violet-700 transition">
            Restart Quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-violet-50 px-6 py-10">
      <div className="max-w-lg mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-violet-900 mb-5">Quiz App</h1>

        <div className="text-xs font-semibold text-violet-600 mb-2">Question {currentQ + 1} of {questions.length}</div>
        <div className="w-full h-1.5 bg-violet-200 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-violet-500 rounded-full transition-all duration-300"
            style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
          ></div>
        </div>

        <div className="bg-white border border-violet-100 rounded-2xl p-6 mb-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 mb-5 leading-relaxed">{q.question}</h2>
          <ul className="flex flex-col gap-3">
            {q.options.map(opt => {
              let cls = 'w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition'
              if (selected === null) {
                cls += ' border-violet-200 bg-violet-50 hover:border-violet-500 hover:bg-violet-100 text-slate-800'
              } else if (opt === q.answer) {
                cls += ' border-green-500 bg-green-50 text-green-800 font-bold'
              } else if (opt === selected) {
                cls += ' border-red-400 bg-red-50 text-red-700 font-bold'
              } else {
                cls += ' border-violet-100 bg-white text-slate-400'
              }
              return (
                <li key={opt}>
                  <button className={cls} onClick={() => handleSelect(opt)} disabled={selected !== null}>
                    {opt}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentQ === 0}
            className="px-5 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-lg border border-slate-300 hover:bg-slate-200 transition text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          <span className="text-sm font-bold text-violet-600">Score: {score}</span>
          <button
            onClick={handleNext}
            disabled={selected === null}
            className="px-5 py-2.5 bg-violet-600 text-white font-bold rounded-lg hover:bg-violet-700 transition text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {currentQ === questions.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Quiz
