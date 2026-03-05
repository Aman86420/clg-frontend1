import { useNavigate } from 'react-router-dom'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  BarChart,
  Bar,
} from 'recharts'
import {
  FiTarget,
  FiAlertTriangle,
  FiBookOpen,
  FiTrendingUp,
  FiActivity,
  FiCpu,
} from 'react-icons/fi'

const examPredictionData = [{ name: 'Predicted Score', value: 78, fill: '#22c55e' }]

const weakTopics = [
  { name: 'Neural Networks', accuracy: 62 },
  { name: 'Regression Analysis', accuracy: 58 },
  { name: 'NLP', accuracy: 60 },
]

const trendData = [
  { week: 'Week 1', actual: 30, predicted: 35 },
  { week: 'Week 2', actual: 40, predicted: 45 },
  { week: 'Week 3', actual: 50, predicted: 55 },
  { week: 'Week 4', actual: 55, predicted: 62 },
  { week: 'Week 5', actual: 65, predicted: 72 },
  { week: 'Week 6', actual: 70, predicted: 78 },
  { week: 'Week 7', actual: 0, predicted: 82 },
  { week: 'Week 8', actual: 0, predicted: 86 },
]

const studyPaceData = [
  { label: 'You', hours: 14 },
  { label: 'Top learners', hours: 18 },
]

function Predict({ onStartModule }) {
  const navigate = useNavigate()
  const predictedScore = 78
  const status =
    predictedScore >= 85 ? 'Excellent' : predictedScore >= 70 ? 'Good' : 'Needs improvement'
  const statusColor =
    predictedScore >= 85
      ? 'text-emerald-600 bg-emerald-50'
      : predictedScore >= 70
        ? 'text-amber-600 bg-amber-50'
        : 'text-rose-600 bg-rose-50'

  return (
    <div className="rounded-2xl bg-gray-50 py-6">
      <div className="mx-auto max-w-7xl px-6 space-y-6">
        {/* Page header */}
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-slate-900">
            AI Learning Predictions
          </h1>
          <p className="text-sm text-gray-500">
            Insights generated from your learning progress and performance
          </p>
        </header>

        {/* Grid layout */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Row 1 – predicted exam score */}
          <article className="col-span-12 flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between lg:col-span-6">
          <div className="max-w-md space-y-2">
            <h2 className="text-lg font-semibold text-slate-900">
              Predicted Exam Performance
            </h2>
            <p className="text-sm text-gray-500">
              Based on your recent quiz performance, study hours, and module completion, your
              predicted exam score is{' '}
              <span className="font-semibold text-slate-900">{predictedScore}%</span>.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-xs font-medium">
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm ${statusColor}`}
              >
                <FiTarget className="text-sm" />
              </span>
              <span className={`capitalize ${statusColor.replace('bg-', 'text-')}`}>
                {status}
              </span>
            </div>
          </div>

          <div className="mt-6 w-full max-w-xs sm:mt-0 sm:w-1/3">
            <div className="w-full h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  innerRadius="70%"
                  outerRadius="100%"
                  data={examPredictionData}
                  startAngle={180}
                  endAngle={0}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={999}
                    background
                    clockWise
                    fill="#22c55e"
                  />
                  <Tooltip wrapperClassName="text-xs" />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="pointer-events-none -mt-24 flex flex-col items-center justify-center text-center">
              <p className="text-xs text-gray-500">Predicted score</p>
              <p className="text-3xl font-bold text-slate-900">{predictedScore}%</p>
            </div>
          </div>
        </article>

          {/* Row 1 – weak topics */}
          <article className="col-span-12 flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Topics That Need Improvement
            </h2>
            <p className="mb-4 mt-1 text-sm text-gray-500">
              Areas where your accuracy is below your overall average.
            </p>
            <ul className="space-y-4 text-sm text-slate-800">
              {weakTopics.map((topic) => (
                <li key={topic.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>{topic.name}</span>
                    <span className="text-xs font-medium text-slate-500">
                      {topic.accuracy}% accuracy
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div
                      className={`h-2 rounded-full ${
                        topic.accuracy >= 70
                          ? 'bg-emerald-500'
                          : topic.accuracy >= 60
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${topic.accuracy}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-xs text-amber-600">
              <FiAlertTriangle className="text-sm" />
              Focus on <span className="font-semibold">Neural Networks</span> to improve
              overall performance.
            </p>
          </article>

          {/* Row 2 – learning trend prediction */}
          <article className="col-span-12 flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Projected Learning Progress
            </h2>
            <p className="mb-4 mt-1 text-sm text-gray-500">
              Comparison of your current performance with AI-predicted trajectory.
            </p>
            <div className="w-full h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 8, right: 16, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip wrapperClassName="text-xs" />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Actual Performance"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  name="Predicted Performance"
                  stroke="#22c55e"
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

          {/* Row 2 – recommended module */}
          <article className="col-span-12 flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Recommended Next Module
            </h2>
            <p className="mb-4 mt-1 text-sm text-gray-500">
              The AI recommends your next best learning step based on weak areas and
              progress history.
            </p>
            <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-4">
              <span className="mt-1 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                <FiBookOpen className="text-lg" />
              </span>
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Module
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  Backpropagation in Neural Networks
                </p>
                <p className="text-xs text-gray-500">
                  This topic will strengthen your weakest area and improve your ability to
                  train deep models effectively.
                </p>
              </div>
            </div>
            <div className="mt-auto pt-4">
              <button
                type="button"
                onClick={() => {
                  if (onStartModule) {
                    onStartModule()
                  } else {
                    navigate('/dashboard')
                  }
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-600"
              >
                <FiTrendingUp className="text-sm" />
                <span>Start Module</span>
              </button>
            </div>
          </article>

          {/* Row 3 – study pace */}
          <article className="col-span-12 flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Study Pace Compared to Top Students
            </h2>
            <p className="mb-4 mt-1 text-sm text-gray-500">
              See how your weekly study time compares to top performers.
            </p>
            <div className="w-full h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={studyPaceData}
                  layout="vertical"
                  margin={{ top: 8, right: 16, left: 24 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis
                    dataKey="label"
                    type="category"
                    tick={{ fontSize: 11 }}
                    width={100}
                  />
                  <Tooltip
                    formatter={(value) => `${value} hours/week`}
                    wrapperClassName="text-xs"
                  />
                  <Bar dataKey="hours" fill="#0ea5e9" radius={[4, 4, 4, 4]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
              <FiActivity className="text-sm text-sky-600" />
              You currently study about{' '}
              <span className="font-semibold text-slate-900">14 hours/week</span>, while top
              learners average{' '}
              <span className="font-semibold text-slate-900">18 hours/week</span>.
            </p>
          </article>

          {/* Row 3 – AI insight panel */}
          <article className="col-span-12 flex h-full flex-col gap-3 rounded-xl bg-sky-50 p-6 text-sm text-slate-800 shadow-sm ring-1 ring-sky-100 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                <FiCpu className="text-lg" />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">AI Insight</h2>
                <p className="text-xs text-sky-700/80">
                  Generated from your recent activity, quiz results, and topic mastery.
                </p>
              </div>
            </div>
            <p>
              You perform best when studying{' '}
              <span className="font-semibold text-slate-900">Data Structures</span> topics.
              Increasing your weekly study time by{' '}
              <span className="font-semibold text-slate-900">2 hours</span> may improve your
              predicted exam score to about{' '}
              <span className="font-semibold text-slate-900">85%</span>.
            </p>
          </article>
        </section>
      </div>
    </div>
  )
}

export default Predict

