import { useNavigate } from 'react-router-dom'
import UploadCard from '../components/UploadCard.jsx'

function UploadPDF() {
  const navigate = useNavigate()

  const handleGenerate = () => {
    console.log('Generating modules...')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(circle_at_top,_#1e293b,_#020617)] px-4 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-col gap-2 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-sky-400/80">
            Step 1 · Upload
          </p>
          <h1 className="text-2xl font-semibold sm:text-3xl">
            Upload Learning Materials
          </h1>
          <p className="max-w-xl text-sm text-slate-300">
            Add previous year questions and your notes. We&apos;ll transform them into
            structured learning modules with videos, summaries, and quick assessments.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          <UploadCard
            title="Upload Previous Year Questions (PDF)"
            description="Help the AI understand exam patterns and frequently asked topics."
          />
          <UploadCard
            title="Upload Study Notes (PDF)"
            description="Provide your class notes or reference materials for personalization."
          />
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
          >
            <span>Generate Learning Modules</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default UploadPDF

