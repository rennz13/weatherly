import { Link } from 'react-router-dom'
import PageWrapper from '../components/PageWrapper'

function NotFoundPage() {
  return (
    <PageWrapper mood="cloudy">
      <div className="glass-card mx-auto max-w-2xl p-8 text-center">
        <p className="font-display text-6xl font-semibold text-slate-900 dark:text-slate-100">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Forecast Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          The page you opened does not exist in this Weatherly UI demo.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-900 dark:hover:bg-sky-300"
        >
          Return Home
        </Link>
      </div>
    </PageWrapper>
  )
}

export default NotFoundPage
