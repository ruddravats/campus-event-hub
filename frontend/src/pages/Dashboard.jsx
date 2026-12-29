/**
 * Placeholder shell for student registrations and organizer event management.
 */
function Dashboard() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Student &amp; Organizer Workspace
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Event Management Dashboard
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          This dashboard will provide role-based views where students track their active event
          registrations and organizers create events, draft descriptions with AI assistance, and
          manage attendee lists.
        </p>
      </div>
    </section>
  )
}

export default Dashboard
