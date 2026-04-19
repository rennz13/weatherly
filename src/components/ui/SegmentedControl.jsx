function SegmentedControl({
  options,
  value,
  onChange,
  ariaLabel = 'Segmented control',
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex rounded-full border border-white/60 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5"
    >
      {options.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option.value)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 sm:text-sm ${
              isActive
                ? 'bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-900'
                : 'text-slate-600 hover:bg-white dark:text-slate-200 dark:hover:bg-white/10'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default SegmentedControl
