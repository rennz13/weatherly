function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <section className="glass-card flex min-h-[240px] flex-col items-center justify-center p-6 text-center">
      {Icon && (
        <div className="rounded-full bg-white/75 p-4 text-slate-700 dark:bg-white/10 dark:text-slate-100">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </div>
      )}
      <p className="mt-4 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
        {title}
      </p>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </section>
  )
}

export default EmptyState
