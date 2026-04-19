function LoadingSkeleton() {
  return (
    <div className="glass-card animate-pulse p-6 md:p-8">
      <div className="h-4 w-28 rounded bg-slate-300/70 dark:bg-slate-700/70" />
      <div className="mt-4 h-16 w-40 rounded bg-slate-300/70 dark:bg-slate-700/70" />
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-16 rounded-xl bg-slate-300/60 dark:bg-slate-700/70"
          />
        ))}
      </div>
    </div>
  )
}

export default LoadingSkeleton
