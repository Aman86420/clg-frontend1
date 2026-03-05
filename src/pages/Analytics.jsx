import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
} from 'recharts'
import {
  FiBookOpen,
  FiTarget,
  FiClock,
  FiStar,
  FiCheckCircle,
  FiPlay,
  FiAward,
} from 'react-icons/fi'

const summaryCards = [
  {
    id: 1,
    title: 'Modules Completed',
    value: '12',
    trend: '+8 this week',
    icon: FiBookOpen,
    accent: 'bg-sky-500/10 text-sky-600',
  },
  {
    id: 2,
    title: 'Quiz Accuracy',
    value: '86%',
    trend: 'Up 5%',
    icon: FiTarget,
    accent: 'bg-emerald-500/10 text-emerald-600',
  },
  {
    id: 3,
    title: 'Study Hours',
    value: '14h 30m',
    trend: 'This week',
    icon: FiClock,
    accent: 'bg-amber-500/10 text-amber-600',
  },
  {
    id: 4,
    title: 'Topics Mastered',
    value: '8 / 12',
    trend: 'Almost there',
    icon: FiStar,
    accent: 'bg-violet-500/10 text-violet-600',
  },
]

const performanceData = [
  { week: 'Week 1', score: 20, hours: 1 },
  { week: 'Week 2', score: 40, hours: 2 },
  { week: 'Week 3', score: 60, hours: 3 },
  { week: 'Week 4', score: 50, hours: 4 },
  { week: 'Week 5', score: 80, hours: 5 },
  { week: 'Week 6', score: 90, hours: 6 },
]

const topicMasteryData = [
  { name: 'Algorithms', value: 45 },
  { name: 'Machine Learning', value: 30 },
  { name: 'Databases', value: 15 },
  { name: 'Python', value: 10 },
]

const radarData = [
  { topic: 'Binary Search', accuracy: 85 },
  { topic: 'Neural Networks', accuracy: 75 },
  { topic: 'Data Structures', accuracy: 80 },
  { topic: 'Statistics', accuracy: 70 },
  { topic: 'NLP', accuracy: 65 },
]

const timeSpentData = [
  { module: 'Binary Search', hours: 7 },
  { module: 'Neural Networks', hours: 6 },
  { module: 'Data Structures', hours: 5 },
  { module: 'Regression Analysis', hours: 4 },
]

const recentActivity = [
  {
    id: 1,
    icon: FiCheckCircle,
    label: 'Completed quiz on "Machine Learning"',
    time: 'Yesterday',
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    id: 2,
    icon: FiPlay,
    label: 'Watched "Sorting Algorithms"',
    time: '2 days ago',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    id: 3,
    icon: FiAward,
    label: 'Mastered "Binary Search"',
    time: '3 days ago',
    color: 'bg-violet-100 text-violet-600',
  },
]

const donutColors = ['#0ea5e9', '#22c55e', '#facc15', '#a855f7']

function Analytics() {
  return (
    <div className="space-y-8 rounded-2xl bg-gray-50 p-4 sm:p-6">
      {/* Page header */}
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-900">Learning Analytics</h1>
        <p className="text-sm text-gray-500">
          Track your learning progress and performance
        </p>
      </header>

      {/* Row 1 – summary metric cards */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <article
              key={card.id}
              className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-slate-500">{card.title}</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {card.value}
                  </p>
                </div>
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-lg ${card.accent}`}
                >
                  <Icon />
                </span>
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500">{card.trend}</p>
            </article>
          )
        })}
      </section>

      {/* Row 2 – line chart + donut chart */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <article className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Performance Over Time
          </h2>
          <p className="mb-4 mt-1 text-sm text-gray-500">
            Weekly quiz scores and study hours.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData} margin={{ top: 8, right: 16, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11 }}
                  stroke="#0f172a"
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 11 }}
                  stroke="#0f172a"
                  tickLine={false}
                />
                <Tooltip wrapperClassName="text-xs" />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="score"
                  name="Quiz Scores"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="hours"
                  name="Study Hours"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Topic Mastery</h2>
          <p className="mb-4 mt-1 text-sm text-gray-500">
            Distribution of mastery across key topics.
          </p>
          <div className="flex h-64 flex-col items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip wrapperClassName="text-xs" />
                <Pie
                  data={topicMasteryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="55%"
                  outerRadius="80%"
                  paddingAngle={3}
                >
                  {topicMasteryData.map((entry, index) => (
                    <Cell key={entry.name} fill={donutColors[index % donutColors.length]} />
                  ))}
                </Pie>
                <Legend
                  wrapperStyle={{ fontSize: 11 }}
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      {/* Row 3 – radar + bar + recent activity */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <article className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Quiz Accuracy by Topic
          </h2>
          <p className="mb-4 mt-1 text-sm text-gray-500">
            Relative accuracy across different concepts.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="70%">
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="topic" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar
                  name="Accuracy"
                  dataKey="accuracy"
                  stroke="#3b82f6"
                  fill="rgba(59,130,246,0.3)"
                  fillOpacity={0.3}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Tooltip wrapperClassName="text-xs" />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Time Spent on Modules
          </h2>
          <p className="mb-4 mt-1 text-sm text-gray-500">
            Total hours spent per module.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={timeSpentData}
                layout="vertical"
                margin={{ top: 8, right: 16, left: 24 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis
                  dataKey="module"
                  type="category"
                  tick={{ fontSize: 11 }}
                  width={100}
                />
                <Tooltip wrapperClassName="text-xs" />
                <Bar dataKey="hours" fill="#0ea5e9" radius={[4, 4, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
          <p className="mb-4 mt-1 text-sm text-gray-500">
            A quick snapshot of your latest learning actions.
          </p>
          <ul className="space-y-4 text-xs text-slate-600">
            {recentActivity.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id} className="flex items-start gap-3">
                  <span
                    className={`mt-[2px] inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${item.color}`}
                  >
                    <Icon className="text-sm" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="font-medium text-slate-800">{item.label}</p>
                    <p className="text-[11px] text-slate-500">{item.time}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </article>
      </section>
    </div>
  )
}

export default Analytics

