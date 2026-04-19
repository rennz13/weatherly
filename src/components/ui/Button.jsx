function Button({
  children,
  type = 'button',
  variant = 'secondary',
  size = 'md',
  className = '',
  ...props
}) {
  const variantClass = {
    primary:
      'bg-slate-900 text-white hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-900 dark:hover:bg-sky-300',
    secondary:
      'border border-white/60 bg-white/70 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10',
    subtle:
      'text-slate-600 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10',
    danger:
      'border border-red-300/50 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/15',
  }

  const sizeClass = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-3 text-sm',
    icon: 'p-2.5 text-sm',
  }

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${variantClass[variant]} ${sizeClass[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
