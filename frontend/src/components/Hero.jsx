import { Link } from 'react-router-dom'

/**
 * Landing hero banner with headline, subheadline, primary CTA, and optional visual.
 */
function Hero({ headline, subheadline, ctaLabel, ctaTo = '/events', image, imageAlt = '' }) {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-slate-50">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:py-12">
        <div className="min-w-0">
          <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Campus Event Discovery
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {headline}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {subheadline}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={ctaTo}
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              {ctaLabel}
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Organizer Dashboard
            </Link>
          </div>
        </div>

        {image && (
          <div className="min-w-0 w-full overflow-hidden rounded-2xl border border-indigo-100 bg-white p-2 shadow-sm">
            <img
              src={image}
              alt={imageAlt}
              className="block h-auto w-full max-w-full rounded-xl object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default Hero
