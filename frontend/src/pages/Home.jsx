import Hero from '../components/Hero'
import Card from '../components/Card'
import heroCampusImg from '../assets/hero-campus.svg'
import eventWorkshopImg from '../assets/event-workshop.svg'
import eventHackathonImg from '../assets/event-hackathon.svg'
import eventDesignImg from '../assets/event-design.svg'

const FEATURED_EVENTS = [
  {
    id: 'fullstack-workshop',
    title: 'Full-Stack Web Development Workshop',
    description:
      'Hands-on session covering React components, REST APIs, and live deployment fundamentals for student builders.',
    image: eventWorkshopImg,
    action: { label: 'View Event', to: '/events' },
  },
  {
    id: 'campus-hackathon',
    title: 'Winter Campus Hackathon Kickoff',
    description:
      'Form teams, explore problem statements across campus tracks, and register your spot before seats fill up.',
    image: eventHackathonImg,
    action: { label: 'View Event', to: '/events' },
  },
  {
    id: 'ui-design-jam',
    title: 'UI/UX & Wireframing Design Jam',
    description:
      'Learn lo-fi wireframing, component thinking, and responsive layout workflows with student design leads.',
    image: eventDesignImg,
    action: { label: 'View Event', to: '/events' },
  },
]

/**
 * Landing page displaying the hero banner and featured campus events grid.
 */
function Home() {
  return (
    <div>
      <Hero
        headline="Discover every campus event in one reliable hub."
        subheadline="Explore workshops, club meetups, and hackathons across departments—or publish events, manage registrations, and prepare attendance lists as an organizer."
        ctaLabel="Browse Events"
        ctaTo="/events"
        image={heroCampusImg}
        imageAlt="Campus Event Hub event overview preview"
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Upcoming Campus Events
            </h2>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Preview upcoming activities hosted by student clubs and academic departments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_EVENTS.map((event) => (
            <Card
              key={event.id}
              title={event.title}
              description={event.description}
              image={event.image}
              action={event.action}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
