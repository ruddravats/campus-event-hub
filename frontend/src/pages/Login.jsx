/**
 * Placeholder shell for role-based student and organizer authentication.
 */
function Login() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          Account Access
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Login &amp; Sign Up
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Students and verified club organizers will sign in here using role-based accounts to
          register for events or publish and manage campus listings.
        </p>
      </div>
    </section>
  )
}

export default Login
