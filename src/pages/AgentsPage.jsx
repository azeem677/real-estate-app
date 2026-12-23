import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const cityFilters = [
  { city: 'All Cities', count: 142 },
  { city: 'Lahore', count: 58 },
  { city: 'Islamabad', count: 39 },
  { city: 'Karachi', count: 29 },
  { city: 'Rawalpindi', count: 16 },
]

const agents = [
  {
    name: 'Hamza Tariq',
    agency: 'DHA Estate',
    city: 'Lahore',
    specialties: 'DHA Phase 6 & 8',
    listings: 84,
    rating: '4.9',
    reviews: 112,
    initials: 'HT',
    color: 'bg-[#e4d7c9] text-[#633b22]',
  },
  {
    name: 'Zainab Raza',
    agency: 'Capital Homes',
    city: 'Islamabad',
    specialties: 'Sector F-7, F-10 & DHA 2',
    listings: 62,
    rating: '4.9',
    reviews: 88,
    initials: 'ZR',
    color: 'bg-[#d6e5e0] text-[#185943]',
  },
  {
    name: 'Salman Qureshi',
    agency: 'Clifton Realty',
    city: 'Karachi',
    specialties: 'Clifton Block 2 & DHA 8',
    listings: 51,
    rating: '4.8',
    reviews: 74,
    initials: 'SQ',
    color: 'bg-[#d7e3ed] text-[#244b6a]',
  },
  {
    name: 'Hira Mansoor',
    agency: 'Bahria Advisors',
    city: 'Rawalpindi',
    specialties: 'Bahria Town Phase 7 & 8',
    listings: 47,
    rating: '4.8',
    reviews: 65,
    initials: 'HM',
    color: 'bg-[#ede1d1] text-[#735033]',
  },
  {
    name: 'Sana Sheikh',
    agency: 'Gulberg Associates',
    city: 'Lahore',
    specialties: 'Gulberg III & Model Town',
    listings: 39,
    rating: '4.7',
    reviews: 53,
    initials: 'SS',
    color: 'bg-[#e6dce9] text-[#614369]',
  },
  {
    name: 'Kamran Siddiqui',
    agency: 'Margalla Property',
    city: 'Islamabad',
    specialties: 'Sector E-11 & B-17',
    listings: 34,
    rating: '4.8',
    reviews: 49,
    initials: 'KS',
    color: 'bg-[#dce4cb] text-[#465523]',
  },
]

function whatsappUrl(agent) {
  const message = `Assalam-o-Alaikum ${agent.name}, I found your profile on EstateHub and would like to know about ${agent.agency}.`
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}

export default function AgentsPage() {
  const [activeCity, setActiveCity] = useState('All Cities')
  const [search, setSearch] = useState('')
  const visibleAgents = useMemo(() => {
    const query = search.trim().toLowerCase()

    return agents.filter((agent) => {
      const matchesCity = activeCity === 'All Cities' || agent.city === activeCity
      const searchableText = `${agent.name} ${agent.agency} ${agent.city} ${agent.specialties}`.toLowerCase()
      return matchesCity && (!query || searchableText.includes(query))
    })
  }, [activeCity, search])

  const selectedCityCount = cityFilters.find(({ city }) => city === activeCity)?.count ?? 142

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6">
      <section className="flex flex-col gap-3 border-b border-[#c4c5d7] pb-4">
        <div className="flex flex-col gap-3 min-[720px]:flex-row min-[720px]:items-end min-[720px]:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[9px] font-semibold tracking-wide text-[#006399] sm:text-[10px]">
              Pakistan · 142 Verified Agencies · CNIC &amp; Email Checked
            </p>
            <h1 className="mt-1 text-[24px] font-semibold leading-tight tracking-tight sm:text-[30px]">
              Verified real estate agents &amp; dealers
            </h1>
          </div>
          <label className="w-full min-[720px]:w-72">
            <span className="sr-only">Search agents or societies</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search dealer, agency, or society (e.g. DHA)"
              className="min-h-9 w-full rounded border border-[#c4c5d7] bg-white px-3 text-[10px] outline-none focus:border-[#0037b0] focus:ring-1 focus:ring-[#0037b0]"
            />
          </label>
        </div>

        <div aria-label="Filter agents by city" className="flex flex-wrap gap-1.5">
          {cityFilters.map(({ city, count }) => (
            <button
              key={city}
              type="button"
              aria-pressed={activeCity === city}
              onClick={() => setActiveCity(city)}
              className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold transition-colors ${activeCity === city ? 'border-[#0037b0] bg-[#0037b0] text-white' : 'border-[#c4c5d7] bg-white text-[#1a1b23] hover:bg-[#f3f2fe]'}`}
            >
              {city} ({count})
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-agents-heading" className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="featured-agents-heading" className="text-[16px] font-medium leading-5 sm:text-[18px]">Featured verified dealers</h2>
          <span className="shrink-0 font-mono text-[9px] text-[#434655] sm:text-[10px]">
            Showing {visibleAgents.length} of {selectedCityCount}
          </span>
        </div>

        {visibleAgents.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-3 min-[720px]:grid-cols-3">
            {visibleAgents.map((agent) => (
              <article key={agent.name} className="flex h-full flex-col justify-between gap-3 rounded border border-[#c4c5d7] bg-white p-3.5">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-full text-[11px] font-bold ring-2 ring-white ${agent.color}`}>
                        {agent.initials}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-[11px] font-semibold">{agent.name}</h3>
                        <p className="truncate text-[9px] text-[#434655]">{agent.agency} · {agent.city}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-700 px-2 py-0.5 text-[8px] font-bold text-white">Verified</span>
                  </div>

                  <div className="flex flex-col gap-1 text-[9px] leading-4 text-[#434655]">
                    <p>Specializes in: <strong className="text-[#1a1b23]">{agent.specialties}</strong></p>
                    <p className="font-mono tabular-nums">{agent.listings} active listings · {agent.rating} ★ ({agent.reviews} reviews)</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 border-t border-[#e0e1f4] pt-2">
                  <a
                    href={whatsappUrl(agent)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center justify-center gap-1 rounded bg-[#0037b0] px-2 text-[9px] font-semibold text-white no-underline hover:bg-[#1d4ed8]"
                  >
                    <span className="material-symbols-outlined text-[12px]" aria-hidden="true">chat</span>
                    WhatsApp
                  </a>
                  <Link to="/buy" className="inline-flex min-h-8 items-center justify-center rounded border border-[#c4c5d7] bg-white px-2 text-[9px] font-semibold text-[#1a1b23] no-underline hover:bg-[#f3f2fe]">
                    View listings
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded border border-[#c4c5d7] bg-white px-4 py-8 text-center text-sm text-[#434655]">
            No verified agents match your search. Try another name, agency, or society.
          </p>
        )}
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded border border-[#c4c5d7] bg-white p-4 sm:flex-row sm:items-center sm:px-5">
        <div>
          <h2 className="text-[16px] font-medium sm:text-[18px]">Are you a real estate dealer in Pakistan?</h2>
          <p className="mt-1 max-w-2xl text-[9px] leading-4 text-[#434655] sm:text-[10px]">
            Register your agency with email and office verification to earn a Verified Dealer badge and receive direct WhatsApp and site-visit leads.
          </p>
        </div>
        <Link to="/agents/register-dealer" className="inline-flex min-h-9 shrink-0 items-center justify-center rounded bg-[#0037b0] px-4 text-[9px] font-bold text-white no-underline hover:bg-[#1d4ed8]">
          Register as verified dealer
        </Link>
      </section>
    </main>
  )
}
