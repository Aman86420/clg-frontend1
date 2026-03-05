function UploadCard({ title, description }) {
  const handleDrop = (event) => {
    event.preventDefault()
    const file = event.dataTransfer.files?.[0]
    if (file) {
      console.log(`Dropped file for ${title}:`, file.name)
    }
  }

  const handleChange = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      console.log(`Selected file for ${title}:`, file.name)
    }
  }

  const preventDefault = (event) => {
    event.preventDefault()
  }

  return (
    <label
      onDrop={handleDrop}
      onDragOver={preventDefault}
      className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-8 text-center shadow-sm transition hover:border-sky-400 hover:bg-sky-50/40"
    >
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-sky-600 text-sm font-semibold">
        PDF
      </div>
      <p className="mt-1 text-sm font-semibold text-slate-900">{title}</p>
      {description && <p className="text-xs text-slate-500 max-w-xs">{description}</p>}
      <p className="mt-2 text-xs text-slate-500">
        Drag &amp; drop your PDF here, or{' '}
        <span className="font-medium text-sky-600">browse</span>
      </p>
      <input
        type="file"
        accept="application/pdf"
        onChange={handleChange}
        className="mt-3 text-xs text-slate-500"
      />
    </label>
  )
}

export default UploadCard

