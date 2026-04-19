import { AnimatePresence, motion } from 'framer-motion'
import { Crosshair, Search } from 'lucide-react'

function SearchBar({
  query,
  onQueryChange,
  onSelectCity,
  onSubmitQuery,
  onUseCurrentLocation,
  recentSearches,
  suggestions,
  isSearching,
  isLocating,
  inputRef,
}) {
  const hasQuery = query.trim().length > 0
  const hasSuggestions = suggestions.length > 0

  return (
    <div className="glass-card p-4">
      <label htmlFor="weather-city-search" className="sr-only">
        Search city
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          id="weather-city-search"
          ref={inputRef}
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && onSubmitQuery) {
              onSubmitQuery(query)
            }
          }}
          placeholder="Search city, airport, or district"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={hasQuery}
          aria-controls="city-suggestions"
          className="w-full rounded-2xl border border-white/60 bg-white/65 py-3.5 pl-12 pr-36 text-sm text-slate-700 outline-none transition focus:border-sky-400 focus:bg-white focus-visible:ring-2 focus-visible:ring-sky-500/70 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:focus:bg-white/10 md:text-base"
        />
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onUseCurrentLocation}
          disabled={isLocating}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl border border-white/60 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15 md:text-sm"
          aria-label="Use current location"
        >
          <span className="inline-flex items-center gap-1.5">
            <Crosshair className="h-3.5 w-3.5" />
            {isLocating ? 'Detecting...' : 'Current Location'}
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {hasQuery && (
          <motion.div
            id="city-suggestions"
            role="listbox"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-3 overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-xl backdrop-blur-lg dark:border-white/10 dark:bg-[#13203f]/80"
          >
            {isSearching ? (
              <div className="px-4 py-3 text-sm text-slate-500 dark:text-slate-300">
                Searching cities...
              </div>
            ) : hasSuggestions ? (
              suggestions.slice(0, 5).map((city) => (
                <button
                  type="button"
                  role="option"
                  key={city}
                  onClick={() => onSelectCity(city)}
                  className="w-full border-b border-slate-200/70 px-4 py-2.5 text-left text-sm text-slate-700 transition hover:bg-slate-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 dark:border-slate-700/70 dark:text-slate-100 dark:hover:bg-white/10"
                >
                  {city}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-slate-500 dark:text-slate-300">
                No city matches found. Try a nearby location.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-300">
          Recent
        </span>
        {recentSearches.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => onSelectCity(city)}
            className="rounded-full border border-white/60 bg-white/65 px-3 py-1.5 text-xs text-slate-600 transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar
