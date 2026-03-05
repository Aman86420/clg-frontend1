import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  HiOutlineBookOpen,
  HiOutlineChartBar,
  HiOutlinePlayCircle,
  HiOutlineFire,
  HiOutlineSparkles,
} from 'react-icons/hi2'
import DashboardLayout from '../layout/DashboardLayout.jsx'
import Analytics from './Analytics.jsx'
import Predict from './Predict.jsx'

const modules = [
  {
    id: 1,
    title: 'Binary Search',
    notes:
      'Understand divide-and-conquer strategy, mid-point calculation, and time complexity O(log n).',
    bulletPoints: [
      'Search in a sorted array by repeatedly dividing the search interval in half.',
      'Compare the target with the middle element to decide which half to explore.',
      'Runs in O(log n) time, much faster than linear search for large inputs.',
    ],
    score: 82,
    watched: 65,
    remark:
      'Good grasp of binary search. Revisit edge cases for even/odd lengths and overflow-safe mid calculation.',
  },
  {
    id: 2,
    title: 'Dynamic Programming Basics',
    notes:
      'Identify overlapping subproblems, define states, and build bottom-up solutions from base cases.',
    bulletPoints: [
      'Break a problem into subproblems that share repeated structure.',
      'Define a DP state that captures the minimum information needed.',
      'Use memoization or tabulation to avoid recomputation.',
    ],
    score: 60,
    watched: 40,
    remark:
      'You have started DP but skipped some parts. Watch the examples on state definition and transition more carefully.',
  },
  {
    id: 3,
    title: 'Graph Traversal (BFS & DFS)',
    notes:
      'Traverse nodes level by level with BFS or depth-first with DFS, and know when each strategy is preferred.',
    bulletPoints: [
      'BFS explores neighbors level by level using a queue.',
      'DFS explores deeply along a path using a stack or recursion.',
      'Choose BFS for shortest path in unweighted graphs; DFS for exhaustive search.',
    ],
    score: 45,
    watched: 30,
    remark:
      'Early in this module. Focus on how BFS and DFS differ in traversal order and typical problem patterns.',
  },
]

const QUESTION_BANK = [
  {
    id: 1,
    question: 'Binary Search Complexity?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
  },
  {
    id: 2,
    question: 'Time complexity of Merge Sort?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n^2)'],
  },
  {
    id: 3,
    question: 'Best data structure for BFS traversal?',
    options: ['Stack', 'Queue', 'Priority Queue', 'Hash Map'],
  },
  {
    id: 4,
    question: 'Space complexity of recursive DFS on a tree with height h?',
    options: ['O(1)', 'O(log n)', 'O(h)', 'O(n^2)'],
  },
  {
    id: 5,
    question: 'Which technique avoids recomputing subproblems?',
    options: ['Greedy', 'Backtracking', 'Divide & Conquer', 'Dynamic Programming'],
  },
]

const MODULE_STATUS_BY_ID = {
  1: 'Completed',
  2: 'In Progress',
  3: 'Not Started',
}

const learningTrendData = [
  { week: 'Week 1', score: 45 },
  { week: 'Week 2', score: 52 },
  { week: 'Week 3', score: 60 },
  { week: 'Week 4', score: 66 },
  { week: 'Week 5', score: 72 },
]

function ProgressSection() {
  const getStatusVariant = (moduleId) => {
    const status = MODULE_STATUS_BY_ID[moduleId] || 'Not Started'

    if (status === 'Completed') {
      return {
        label: status,
        className: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
      }
    }

    if (status === 'In Progress') {
      return {
        label: status,
        className: 'bg-amber-50 text-amber-700 ring-amber-100',
      }
    }

    return {
      label: 'Not Started',
      className: 'bg-slate-100 text-slate-600 ring-slate-200',
    }
  }

  return (
    <div className="space-y-8 bg-gray-50">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Learning Progress</h2>
        <p className="mt-1 text-sm text-gray-500">
          See how you&apos;re progressing across modules, quizzes, and study streaks.
        </p>
      </div>

      {/* Top summary stats */}
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-sky-600">
            <HiOutlineBookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Modules Completed
            </p>
            <p className="text-xl font-semibold text-slate-900">3 / 10</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <HiOutlineChartBar className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Average Score
            </p>
            <p className="text-xl font-semibold text-slate-900">62%</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <HiOutlinePlayCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Videos Watched
            </p>
            <p className="text-xl font-semibold text-slate-900">4</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <HiOutlineFire className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Learning Streak
            </p>
            <p className="text-xl font-semibold text-slate-900">5 days</p>
          </div>
        </div>
      </section>

      {/* Overall course completion */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Overall Course Completion
            </p>
            <p className="mt-1 text-xs text-gray-500">You&apos;re making steady progress.</p>
          </div>
          <p className="text-sm font-semibold text-slate-900">35% completed</p>
        </div>

        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[35%] rounded-full bg-gradient-to-r from-sky-500 via-emerald-400 to-amber-300" />
        </div>
      </section>

      {/* Modules grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Modules</h3>
          <p className="text-xs text-gray-500">Personal scores across each module</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {modules.map((module) => {
            const status = getStatusVariant(module.id)

            return (
              <section
                key={module.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Module {module.id}
                    </p>
                    <h4 className="mt-1 text-sm font-semibold text-slate-900">
                      {module.title}
                    </h4>
                  </div>

                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ${status.className}`}
                  >
                    {status.label}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>Test Score</span>
                      <span className="font-medium text-slate-700">
                        {module.score}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-emerald-500"
                        style={{ width: `${module.score}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>Video Watched</span>
                      <span className="font-medium text-slate-700">
                        {module.watched}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-sky-500"
                        style={{ width: `${module.watched}%` }}
                      />
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-600 leading-relaxed">
                  {module.remark}
                </p>
              </section>
            )
          })}
        </div>
      </section>

      {/* Learning trend chart */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Learning Progress Over Time
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Quiz performance across the last few weeks.
            </p>
          </div>
        </div>

        <div className="mt-4 h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={learningTrendData} margin={{ left: -20, right: 10, top: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis
                tick={{ fontSize: 11 }}
                stroke="#9ca3af"
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                formatter={(value) => [`${value}%`, 'Quiz Score']}
                labelStyle={{ fontSize: 12 }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#0ea5e9"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Insight card */}
      <section className="rounded-2xl bg-blue-50 px-5 py-4 shadow-sm ring-1 ring-blue-100">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-sky-500 shadow-sm">
            <HiOutlineSparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">
              Learning Insight
            </h3>
            <p className="text-sm text-slate-700">
              Your performance in <span className="font-semibold">Binary Search</span> is
              strong. Focus more on <span className="font-semibold">Graph Traversal</span>{' '}
              to improve overall score.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function PdfSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: 'Hi! I’ll help you understand each module. Ask anything about the current topic.',
    },
  ])
  const [input, setInput] = useState('')

  const currentModule = modules[currentIndex]

  const handleNextModule = () => {
    const nextIndex = (currentIndex + 1) % modules.length
    setCurrentIndex(nextIndex)
    console.log('Switched to next module:', modules[nextIndex].title)
  }

  const handleSend = (event) => {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    const nextMessages = [
      ...messages,
      { id: messages.length + 1, role: 'user', text: trimmed },
      {
        id: messages.length + 2,
        role: 'assistant',
        text: `Great question about "${currentModule.title}". In the full app, I would analyze your PDFs to answer in detail.`,
      },
    ]
    setMessages(nextMessages)
    console.log('Chat message sent:', trimmed)
    setInput('')
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Generated Learning Modules
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          These modules are generated from your uploaded PDFs. Move through modules,
          watch the video, check quick notes, chat with the assistant, and take a quick
          MCQ test.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2.2fr)_minmax(280px,1fr)] xl:grid-cols-[minmax(0,2.5fr)_minmax(320px,1fr)]">
        {/* Middle column: current module video + notes + actions */}
        <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="border-b border-slate-200 px-4 py-3">
            <h3 className="text-sm font-semibold text-slate-900">
              {currentModule.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Module {currentIndex + 1} of {modules.length} · Auto-generated micro-lesson
            </p>
          </div>

          <div className="aspect-video bg-slate-100">
            <iframe
              title={currentModule.title}
              className="h-full w-full border-0"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className="flex flex-1 flex-col gap-3 px-4 py-3">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Quick notes
              </h4>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {currentModule.notes}
              </p>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-[11px] text-slate-400">
                Generated from uploaded PDFs · v0.1
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => console.log('Start quiz')}
                  className="inline-flex items-center rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
                >
                  MCQ Test
                </button>
                <button
                  type="button"
                  onClick={handleNextModule}
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  Next module
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Right column: chatbot */}
        <section className="flex h-full flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <header className="border-b border-slate-200 px-4 py-3">
            <p className="text-xs font-semibold text-slate-900">AI Study Assistant</p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Ask questions about the current module to deepen your understanding.
            </p>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 ${
                    message.role === 'user'
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="border-t border-slate-200 px-3 py-2 text-xs"
          >
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-2 py-1.5">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask a question about this module..."
                className="flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                Send
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Bottom notes container with bullet points for the active module */}
      <section className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Module summary
            </p>
            <h3 className="text-sm font-semibold text-slate-900">
              {currentModule.title}
            </h3>
          </div>
          <p className="text-[11px] text-slate-400">
            Updates automatically when you click&nbsp;
            <span className="font-semibold text-slate-600">Next module</span>.
          </p>
        </div>

        <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
          {currentModule.bulletPoints?.map((point, index) => (
            <li key={index} className="flex gap-2">
              <span className="mt-[3px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function PlaceholderSection({ label }) {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      <p className="text-sm font-semibold text-slate-700">
        {label} page under construction
      </p>
      <p className="mt-1 text-xs text-slate-500 max-w-sm">
        This area will soon show richer analytics and progress insights generated from
        your learning activity.
      </p>
    </div>
  )
}

function GameSection({ onBackToDashboard }) {
  const [questionSet] = useState(() => {
    const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3)
  })
  const [currentIndex, setCurrentIndex] = useState(0)

  const currentQuestion = questionSet[currentIndex]

  const handlePlayAgain = () => {
    setCurrentIndex((prev) => (prev + 1) % questionSet.length)
  }

  return (
    <div className="flex h-full items-center justify-center py-6">
      <div className="w-full max-w-xl rounded-3xl bg-white shadow-lg ring-1 ring-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-sm">
              <span className="text-amber-500">⚡</span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Concept Speed Challenge
              </p>
              <p className="text-[11px] text-slate-400">
                Answer quickly to keep your streak alive
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Score:</span>
            <span className="font-semibold text-slate-900">0</span>
            <div className="ml-1 flex h-2 w-14 overflow-hidden rounded-full bg-slate-100">
              <span className="h-2 w-1/3 bg-emerald-400" />
              <span className="h-2 w-1/3 bg-amber-300" />
              <span className="h-2 w-1/3 bg-rose-300" />
            </div>
          </div>
        </div>

        {/* Question + options */}
        <div className="px-6 py-5">
          <p className="text-center text-lg font-semibold text-slate-900">
            {currentQuestion.question}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((option, index) => (
              <button
                // eslint-disable-next-line react/no-array-index-key
                key={index}
                type="button"
                className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-100 transition hover:bg-slate-100"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Result panel */}
        <div className="border-t border-slate-100 bg-slate-50/60 px-6 py-5">
          <div className="rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-slate-100">
            <p className="text-center text-xs font-semibold tracking-wide text-slate-500">
              GAME COMPLETE
            </p>
            <p className="mt-2 text-center text-sm text-slate-700">
              Score:{' '}
              <span className="text-base font-semibold text-sky-600">
                0
              </span>
            </p>

            <div className="mt-2 space-y-1 text-center text-xs text-slate-600">
              <p>
                Accuracy: <span className="font-semibold">0 / 0</span>
              </p>
              <p className="flex items-center justify-center gap-1 text-[11px]">
                <span className="text-lg leading-none">🔥</span>
                <span className="font-medium text-amber-600">
                  Streak Bonus: +0
                </span>
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handlePlayAgain}
                className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
              >
                Play Again
              </button>
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  const [section, setSection] = useState('pdf')

  return (
    <DashboardLayout
      activeSection={section}
      onSectionChange={setSection}
    >
      {(section) => {
        if (section === 'pdf') {
          return <PdfSection />
        }

        if (section === 'progress') {
          return <ProgressSection />
        }

        if (section === 'analytics') {
          return <Analytics />
        }

        if (section === 'predict') {
          return <Predict onStartModule={() => setSection('pdf')} />
        }

        if (section === 'game') {
          return <GameSection onBackToDashboard={() => setSection('pdf')} />
        }

        if (section === 'new-session') {
          return <PlaceholderSection label="New session" />
        }

        return null
      }}
    </DashboardLayout>
  )
}

export default Dashboard

