import { Link } from 'react-router-dom'

/**
 * Reusable content card displaying an image, title, description, and optional action.
 */
function Card({ title, description, image, imageAlt, action }) {
  const renderAction = () => {
    if (!action) return null
    if (typeof action === 'object' && 'label' in action) {
      if (action.to) {
        return (
          <Link
            to={action.to}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            {action.label}
          </Link>
        )
      }
      return (
        <button
          type="button"
          onClick={action.onClick}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          {action.label}
        </button>
      )
    }
    return action
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {image && (
        <div className="aspect-video w-full overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={imageAlt || title}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
        {action && <div className="mt-5 pt-2">{renderAction()}</div>}
      </div>
    </article>
  )
}

export default Card
