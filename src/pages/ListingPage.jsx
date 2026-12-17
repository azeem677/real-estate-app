import { useState } from 'react'
import { Link } from 'react-router-dom'
import { propertyListings } from '../data/propertyListings.js'
import { toggleSavedProperty, useSavedProperties } from '../data/savedProperties.js'

const initialFilters = {
  keyword: '',
  minPrice: '0',
  maxPrice: '5000',
  area: 'Any',
  types: ['house', 'condo', 'plot'],
  verifiedOnly: false,
  possessionReady: false,
  cornerOrPark: false,
}

const typeOptions = [
  ['house', 'Houses & Bungalows'],
  ['condo', 'Apartments & Flats'],
  ['plot', 'Residential Plots'],
]

const featureOptions = [
  ['verifiedOnly', 'Photo & Phone Verified only'],
  ['possessionReady', 'Possession ready'],
  ['cornerOrPark', 'Corner or park facing'],
]

function ListingPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [toast, setToast] = useState('')
  const savedProperties = useSavedProperties()

  const saveProperty = (property) => {
    try {
      const saved = toggleSavedProperty(property)
      setToast(saved ? `${property.address} saved.` : `${property.address} removed from saved.`)
    } catch {
      setToast('Could not update saved properties. Check browser storage settings and try again.')
    }
  }

  const visibleListings = propertyListings.filter((property) => {
    const searchText = `${property.city} ${property.address} ${property.details}`.toLowerCase()
    const price = Number(property.price.match(/[\d.]+/)?.[0] || 0)
    const isCornerOrPark = `${property.status} ${property.badge}`.toLowerCase()
    const sizeMatches = filters.area === 'Any' || property.size.toLowerCase().includes(filters.area.toLowerCase())

    return (
      (!filters.keyword || searchText.includes(filters.keyword.trim().toLowerCase())) &&
      price >= Number(filters.minPrice) &&
      price <= Number(filters.maxPrice) &&
      sizeMatches &&
      filters.types.includes(property.category) &&
      (!filters.verifiedOnly || property.badge === 'Verified') &&
      (!filters.possessionReady || property.status.toLowerCase().includes('possession')) &&
      (!filters.cornerOrPark || /corner|park/i.test(isCornerOrPark))
    )
  })

  const setFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }))
  }

  const toggleType = (type) => {
    setFilters((current) => ({
      ...current,
      types: current.types.includes(type)
        ? current.types.filter((selectedType) => selectedType !== type)
        : [...current.types, type],
    }))
  }

  const toggleFeature = (feature) => {
    setFilters((current) => ({ ...current, [feature]: !current[feature] }))
  }

  const resetFilters = () => {
    setFilters(initialFilters)
    setToast('')
  }

  const cities = [...new Set(visibleListings.map((property) => property.city))]

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-900">
      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <aside className="flex flex-col gap-5 rounded border border-slate-300 bg-white p-5 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h1 className="text-xl font-bold">Search &amp; filter</h1>
            <button type="button" onClick={resetFilters} className="text-xs font-bold text-blue-700 hover:underline">Reset all</button>
          </div>

          <label className="flex flex-col gap-1.5 text-xs font-bold">
            City or society
            <div className="relative">
              <span className="material-symbols-outlined pointer-events-none absolute left-3 top-2.5 text-[18px] text-slate-500">search</span>
              <input
                type="search"
                value={filters.keyword}
                onChange={(event) => setFilter('keyword', event.target.value)}
                placeholder="DHA Lahore, F-7, Clifton, Bahria..."
                className="h-10 w-full rounded border border-slate-300 bg-white pl-10 pr-3 text-sm font-normal outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
              />
            </div>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5 text-xs font-bold">
              Min price (PKR Crore)
              <select value={filters.minPrice} onChange={(event) => setFilter('minPrice', event.target.value)} className="h-10 rounded border border-slate-300 bg-white px-2 text-sm font-normal">
                <option value="0">Any</option>
                <option value="2">2 Crore</option>
                <option value="4">4 Crore</option>
                <option value="7">7 Crore</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-bold">
              Max price (PKR Crore)
              <select value={filters.maxPrice} onChange={(event) => setFilter('maxPrice', event.target.value)} className="h-10 rounded border border-slate-300 bg-white px-2 text-sm font-normal">
                <option value="5000">Any</option>
                <option value="5">5 Crore</option>
                <option value="8">8 Crore</option>
                <option value="15">15 Crore</option>
              </select>
            </label>
          </div>

          <fieldset>
            <legend className="mb-2 text-xs font-bold">Area size (Marla / Kanal)</legend>
            <div className="grid grid-cols-4 gap-1.5">
              {['Any', '5 Marla', '10 Marla', '1 Kanal'].map((area) => (
                <button key={area} type="button" aria-pressed={filters.area === area} onClick={() => setFilter('area', area)} className={`rounded border px-1 py-2 text-xs font-bold ${filters.area === area ? 'border-blue-800 bg-blue-800 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-blue-700'}`}>
                  {area}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-xs font-bold">Property type</legend>
            {typeOptions.map(([type, label]) => (
              <label key={type} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={filters.types.includes(type)} onChange={() => toggleType(type)} className="rounded border-slate-300 text-blue-700 focus:ring-blue-700" />
                {label}
              </label>
            ))}
          </fieldset>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-xs font-bold">Verification &amp; features</legend>
            {featureOptions.map(([feature, label]) => (
              <label key={feature} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={filters[feature]} onChange={() => toggleFeature(feature)} className="rounded border-slate-300 text-blue-700 focus:ring-blue-700" />
                {label}
              </label>
            ))}
          </fieldset>

          <button type="button" onClick={() => setToast('Price alert created for your current filters.')} className="w-full rounded bg-sky-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-700">
            Create PKR price alert
          </button>
        </aside>

        <section className="flex min-w-0 flex-col gap-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-slate-300 bg-white p-4">
            <h2 className="text-sm font-bold tabular-nums">{visibleListings.length} matching {visibleListings.length === 1 ? 'property' : 'properties'}</h2>
            <div className="flex flex-wrap items-center gap-2">
              {cities.length > 0 && <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">{cities.join(' · ')}</span>}
              {filters.verifiedOnly && <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">Verified</span>}
              {filters.area !== 'Any' && <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">{filters.area}</span>}
            </div>
          </div>

          {visibleListings.length > 0 ? (
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
              {visibleListings.map((listing) => (
                <article key={listing.id} className="relative flex h-full flex-col overflow-hidden rounded border border-slate-300 bg-white transition-shadow hover:shadow-md">
                  <Link to={`/property/${listing.id}`} state={{ from: '/buy' }} className="flex h-full flex-col text-inherit no-underline">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img src={listing.image} alt={listing.address} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-lg font-bold tabular-nums">{listing.price}</h3>
                          <span className="text-xs font-bold text-sky-700">{listing.city}</span>
                        </div>
                        <p className="text-sm text-slate-600">{listing.details}</p>
                        <p className="mt-1 text-sm font-bold">{listing.address}</p>
                      </div>
                      <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                        <span className={`text-xs font-bold ${listing.badge === 'Verified' ? 'text-green-700' : 'text-slate-600'}`}>{listing.badge === 'Verified' ? 'Verified' : listing.status}</span>
                        <span className="text-xs font-bold text-blue-700">View details</span>
                      </div>
                    </div>
                  </Link>
                  <button type="button" aria-label={`${savedProperties.some((saved) => saved.id === listing.id) ? 'Remove' : 'Save'} ${listing.address}`} aria-pressed={savedProperties.some((saved) => saved.id === listing.id)} onClick={() => saveProperty(listing)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-slate-300 bg-white text-blue-700">
                    <span className="material-symbols-outlined text-[18px]">{savedProperties.some((saved) => saved.id === listing.id) ? 'bookmark' : 'bookmark_border'}</span>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded border border-slate-300 bg-white px-6 py-12 text-center">
              <h3 className="text-lg font-bold">No properties match these filters</h3>
              <p className="mt-2 text-sm text-slate-600">Try changing your search or resetting the filters.</p>
              <button type="button" onClick={resetFilters} className="mt-4 rounded bg-blue-800 px-4 py-2 text-sm font-bold text-white">Reset filters</button>
            </div>
          )}
        </section>
      </main>
      {toast && <div role="status" className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-4 rounded border border-slate-600 bg-slate-800 px-5 py-3 text-sm text-white shadow-xl"><span>{toast}</span><button type="button" onClick={() => setToast('')} className="font-bold text-blue-300">Dismiss</button></div>}
    </div>
  )
}

export default ListingPage
